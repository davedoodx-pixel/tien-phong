// Lấy danh sách biển sắp đấu giá do Bộ Công an công bố (PDF) và ghi vào thư mục dau-gia/:
//   lich.json                 các phiên còn hạn đăng ký, kèm vài biển đẹp cho trang chủ
//   <ngày>-<o-to|xe-may>.json toàn bộ biển của phiên: {"99B": "07222a16111b…"}, mỗi biển 5 số và 1 chữ chỉ giờ đấu
// GitHub tự chạy mỗi ngày (.github/workflows/cap-nhat-dau-gia.yml). Chạy tay, cần có pdftotext (poppler-utils):
//   node tools/build-auction.mjs            xem thử một ngày khác: HOM_NAY=2026-12-25T09:00 node tools/build-auction.mjs
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";

const K = createRequire(import.meta.url)("../kho.js");
const dir = new URL("../dau-gia/", import.meta.url);
const SITE = "https://bocongan.gov.vn";
const SOURCES = [`${SITE}/sitemap.xml`, `${SITE}/chuyen-muc/dau-gia-bien-so-xe-oto-1753327130`];
// Giờ Việt Nam dạng 2026-12-25T09:00, so sánh được như chữ
const vn = (d) => new Date(d.getTime() + 252e5).toISOString().slice(0, 16);
const NOW = process.env.HOM_NAY || vn(new Date());
const MIN_ROWS = 1000; // mỗi phiên có 35.000 biển; ít hơn mức này là đọc hỏng

async function get(url, type = "text") {
  for (let i = 1; ; i++) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(60000) });
      if (!res.ok) throw new Error(`${res.status}`);
      return type === "text" ? await res.text() : Buffer.from(await res.arrayBuffer());
    } catch (err) {
      if (i === 3) throw new Error(`Không tải được ${url}: ${err.message}`);
      await new Promise((ok) => setTimeout(ok, i * 4000));
    }
  }
}

/* ====== TÌM THÔNG BÁO ====== */
// Cuối địa chỉ bài là giờ đăng tính bằng giây. Bài thường đăng trước ngày đấu 3 đến 7 ngày, lấy dư thành 30 ngày.
const pages = await Promise.allSettled(SOURCES.map((u) => get(u)));
if (pages.every((p) => p.status === "rejected")) throw pages[0].reason;
pages.forEach((p) => p.status === "rejected" && console.warn(p.reason.message));
const nowSec = Date.parse(`${NOW}:00+07:00`) / 1000;
const posts = [...new Set(pages.flatMap((p) => (p.value || "").match(/\/bai-viet\/thong-bao-dau-gia-truc-tuyen-bien-so-xe[a-z0-9-]*-\d{10}/g) || []))]
  .filter((s) => { const age = nowSec - Number(s.slice(-10)); return age > 0 && age < 30 * 86400; })
  .sort((a, b) => a.slice(-10) - b.slice(-10));

mkdirSync(dir, { recursive: true });
const old = existsSync(new URL("lich.json", dir)) ? JSON.parse(readFileSync(new URL("lich.json", dir), "utf8")) : [];
const plans = new Map(); // tên tệp -> { pdf, bài }; bài đăng sau thay bài trước
for (const post of posts) {
  const html = await get(SITE + post);
  for (const url of new Set(html.match(/https:\/\/bocongan\.gov\.vn\/media\/[^"'\\ <>]*dsbs-xe-[^"'\\ <>]*\.pdf/g) || [])) {
    const m = url.match(/dsbs-xe-(o-to|mo-to)[a-z-]*-ngay-(\d{1,2})-(\d{1,2})-(\d{4})/);
    if (!m) { console.warn(`Bỏ qua tệp tên lạ: ${url}`); continue; }
    const day = `${m[4]}-${m[3].padStart(2, "0")}-${m[2].padStart(2, "0")}`;
    if (day >= NOW.slice(0, 10)) plans.set(`${day}-${m[1] === "o-to" ? "o-to" : "xe-may"}`, { url, post, day, car: m[1] === "o-to" });
  }
}

/* ====== ĐỌC MỘT DANH SÁCH ====== */
function readPdf(buf, name, day) {
  const tmp = mkdtempSync(join(tmpdir(), "dau-gia-")), file = join(tmp, "a.pdf");
  let text;
  try {
    writeFileSync(file, buf);
    text = execFileSync("pdftotext", ["-layout", file, "-"], { maxBuffer: 1 << 28 }).toString();
  } finally { rmSync(tmp, { recursive: true }); }
  const dl = text.slice(0, 3000).match(/chậm nhất đến\s*(\d{1,2})h(\d{2})?p?\s*ngày\s*(\d{1,2})\/(\d{1,2})\/(\d{4})/i);
  if (!dl) throw new Error(`${name}: không thấy hạn nộp tiền`);
  const two = (s) => String(s || "0").padStart(2, "0");
  const due = `${dl[5]}-${two(dl[4])}-${two(dl[3])}T${two(dl[1])}:${two(dl[2])}`;
  if (due > `${day}T23:59`) throw new Error(`${name}: hạn nộp tiền ${due} sau ngày đấu`);
  const hours = [], heads = {}, all = new Map(), gold = new Set(); // gold: đầu biển nền vàng
  let last = 0;
  for (const m of text.matchAll(/(\d+)\s+(\d{2}[A-Z]{1,2}\d?)-(\d{3})\.(\d{2})\s+(Biển \S+)?[^\n]*?(\d{1,2})h(\d{2})' - \d{1,2}h\d{2}'/g)) {
    last = Math.max(last, Number(m[1]));
    const at = `${m[6]}h${m[7]}`;
    if (m[5] === "Biển vàng") gold.add(m[2]);
    if (!hours.includes(at)) hours.push(at);
    all.set(`${m[2]}-${m[3]}.${m[4]}`, at);
  }
  // Số thứ tự lớn nhất phải bằng số biển đọc được, tránh đăng danh sách thiếu
  if (all.size < MIN_ROWS || all.size !== last) throw new Error(`${name}: đọc được ${all.size} biển, số thứ tự cuối là ${last}`);
  hours.sort((a, b) => parseInt(a) - parseInt(b) || a.localeCompare(b));
  for (const [plate, at] of [...all].sort(([a], [b]) => (a < b ? -1 : 1))) {
    const [head, serial] = plate.split("-");
    heads[head] = (heads[head] || "") + serial.replace(".", "") + String.fromCharCode(97 + hours.indexOf(at));
  }
  return { due, data: { gio: hours, vang: [...gold].sort(), bien: heads }, size: all.size };
}

/* ====== GHI TỆP ====== */
const list = [];
for (const [name, plan] of [...plans].sort(([a], [b]) => (a < b ? -1 : 1))) {
  const file = new URL(`${name}.json`, dir);
  let item = old.find((x) => x.tep === name && x.pdf === plan.url && existsSync(file));
  if (!item) {
    const { due, data, size } = readPdf(await get(plan.url, "buffer"), name, plan.day);
    item = { tep: name, ngay: plan.day, xe: plan.car ? "Ô tô" : "Xe máy", han: due, so: size, dep: K.auctionBest(data, 12), bai: SITE + plan.post, pdf: plan.url };
    if (due > NOW) writeFileSync(file, `${JSON.stringify(data)}\n`);
    console.log(`${name}: ${size} biển, hạn nộp tiền ${due}`);
  }
  if (item.han > NOW) list.push(item); // quá hạn nộp tiền thì không đăng ký được nữa
}
const keep = new Set(["lich.json", ...list.map((x) => `${x.tep}.json`)]);
for (const f of readdirSync(dir)) if (!keep.has(f)) rmSync(new URL(f, dir));
writeFileSync(new URL("lich.json", dir), `${JSON.stringify(list, null, 1)}\n`);
console.log(`Có ${list.length} danh sách còn hạn đăng ký, đã xem ${posts.length} thông báo`);
