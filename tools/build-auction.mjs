// Lấy danh sách biển sắp đấu giá do Bộ Công an công bố (PDF) và ghi vào thư mục dau-gia/:
//   lich.json                 các phiên còn hạn đăng ký, kèm vài biển đẹp cho trang chủ
//   <ngày>-<o-to|xe-may>.json toàn bộ biển của một ngày đấu: {"99B": "07222a16111b…"}, mỗi biển 5 số và 1 chữ chỉ giờ đấu
//   phien-<số>-<o-to|xe-may>.json các biển của cả phiên chưa được xếp ngày đấu
// Bộ Công an công bố danh sách cả phiên (hơn 700.000 biển) trước khoảng một tháng, rồi mới đăng lịch từng ngày trước 3 đến 7 ngày.
// Mỗi khi có lịch một ngày, biển của ngày đó được rút khỏi danh sách phiên.
// GitHub tự chạy mỗi ngày (.github/workflows/cap-nhat-dau-gia.yml). Chạy tay, cần có pdftotext (poppler-utils):
//   node tools/build-auction.mjs            xem thử một ngày khác: HOM_NAY=2026-12-25T09:00 node tools/build-auction.mjs
import { execFile } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { promisify } from "node:util";

const run = promisify(execFile);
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

// Làm nhiều việc cùng lúc, mỗi lúc tối đa 5 việc để không dồn vào máy chủ của Bộ Công an
async function pool(list, job) {
  const out = [];
  let next = 0;
  await Promise.all(Array.from({ length: 5 }, async () => { for (let i; (i = next++) < list.length;) out[i] = await job(list[i]); }));
  return out;
}

/* ====== TÌM THÔNG BÁO ====== */
// Cuối địa chỉ bài là giờ đăng tính bằng giây
const stamp = (s) => Number(s.slice(-10));
const PLAN_DAYS = 130; // một phiên kéo dài khoảng 3 tháng kể từ ngày công bố danh sách
const pages = await Promise.allSettled(SOURCES.map((u) => get(u)));
if (pages.every((p) => p.status === "rejected")) throw pages[0].reason;
pages.forEach((p) => p.status === "rejected" && console.warn(p.reason.message));
const nowSec = Date.parse(`${NOW}:00+07:00`) / 1000;
const posts = [...new Set(pages.flatMap((p) => (p.value || "").match(/\/bai-viet\/[a-z0-9-]*dau-gia[a-z0-9-]*-\d{10}/g) || []))]
  .filter((s) => { const age = nowSec - stamp(s); return age > 0 && age < PLAN_DAYS * 86400; })
  .sort((a, b) => stamp(a) - stamp(b));
const daily = posts.filter((s) => s.includes("/thong-bao-dau-gia-truc-tuyen-bien-so-xe"));
const batches = posts.filter((s) => !daily.includes(s) && /bien-so.*phien-dau-gia-(thu|lan-thu|so)-\d+/.test(s)); // danh sách cả phiên

mkdirSync(dir, { recursive: true });
const old = existsSync(new URL("lich.json", dir)) ? JSON.parse(readFileSync(new URL("lich.json", dir), "utf8")) : [];
const MEDIA = /https:\/\/bocongan\.gov\.vn\/media\/[^"'\\ <>]*\.pdf/g;
// Các tệp danh sách theo ngày trong những bài đã cho: tên tệp -> { url, bài, ngày }; bài đăng sau thay bài trước
async function dailyPlans(list) {
  const plans = new Map(), html = await pool(list, (post) => get(SITE + post));
  for (const [i, post] of list.entries()) {
    for (const url of new Set(html[i].match(MEDIA) || [])) {
      if (!url.includes("dsbs-xe-")) continue;
      const m = url.match(/dsbs-xe-(o-to|mo-to)[a-z-]*-ngay-(\d{1,2})-(\d{1,2})-(\d{4})/);
      if (!m) { console.warn(`Bỏ qua tệp tên lạ: ${url}`); continue; }
      const day = `${m[4]}-${m[3].padStart(2, "0")}-${m[2].padStart(2, "0")}`;
      plans.set(`${day}-${m[1] === "o-to" ? "o-to" : "xe-may"}`, { url, post, day, car: m[1] === "o-to" });
    }
  }
  return plans;
}
const recent = await dailyPlans(daily.filter((s) => nowSec - stamp(s) < 30 * 86400));

/* ====== ĐỌC MỘT DANH SÁCH ====== */
async function pdfText(buf) {
  const tmp = mkdtempSync(join(tmpdir(), "dau-gia-")), file = join(tmp, "a.pdf");
  try {
    writeFileSync(file, buf);
    return (await run("pdftotext", ["-layout", file, "-"], { maxBuffer: 1 << 28 })).stdout;
  } finally { rmSync(tmp, { recursive: true }); }
}

async function readPdf(buf, name, day) {
  const text = await pdfText(buf);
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

// Danh sách cả phiên: biển viết liền (99B88888), chia ba phần ô tô nền trắng, ô tô nền vàng, xe máy
async function readBatch(buf, name) {
  const text = await pdfText(buf), parts = text.split(/Danh sách biển số xe (?=ô tô|mô tô)/).slice(1);
  const out = { "o-to": new Set(), "xe-may": new Set() }, gold = new Set();
  for (const part of parts) {
    const car = part.startsWith("ô tô"), yellow = part.slice(0, 80).includes("vàng");
    for (const [, head, d] of part.matchAll(/\b(\d{2}[A-Z]{1,2}\d?)(\d{5})\b/g)) {
      out[car ? "o-to" : "xe-may"].add(`${head}-${d}`);
      if (yellow) gold.add(head);
    }
  }
  const size = out["o-to"].size + out["xe-may"].size, odd = (text.match(/\b\d{2}[A-Z]{1,2}\d{3,}\b/g) || []).length - size;
  if (!out["o-to"].size || !out["xe-may"].size || size < 50000 || odd > size / 1000) throw new Error(`${name}: đọc được ${out["o-to"].size} ô tô, ${out["xe-may"].size} xe máy, ${odd} ô lạ`);
  return { ...out, gold: [...gold].sort() };
}
const platesOf = ({ bien }) => Object.entries(bien).flatMap(([head, s]) => s.match(/.{6}/g).map((x) => `${head}-${x.slice(0, 5)}`));

/* ====== GHI TỆP ====== */
const list = [], scheduled = new Set(), known = new Set(); // scheduled: biển đã có lịch ngày, known: các tệp lịch đã đọc ở lượt chạy này
for (const [name, plan] of [...recent].filter(([, p]) => p.day >= NOW.slice(0, 10)).sort(([a], [b]) => (a < b ? -1 : 1))) {
  const file = new URL(`${name}.json`, dir);
  let item = old.find((x) => x.tep === name && x.pdf === plan.url && existsSync(file));
  if (!item) {
    const { due, data, size } = await readPdf(await get(plan.url, "buffer"), name, plan.day);
    item = { tep: name, ngay: plan.day, xe: plan.car ? "Ô tô" : "Xe máy", han: due, so: size, dep: K.auctionBest(data, 12), bai: SITE + plan.post, pdf: plan.url };
    if (due > NOW) writeFileSync(file, `${JSON.stringify(data)}\n`);
    platesOf(data).forEach((p) => scheduled.add(p));
    known.add(plan.url);
    console.log(`${name}: ${size} biển, hạn nộp tiền ${due}`);
  }
  if (item.han > NOW) list.push(item); // quá hạn nộp tiền thì không đăng ký được nữa
}

/* ====== DANH SÁCH CẢ PHIÊN ====== */
// Lỗi ở phần này không được làm hỏng lịch từng ngày: giữ danh sách phiên đang có và báo lỗi khi chạy xong
// Phiên mới được công bố khi phiên trước còn đấu, nên theo dõi hai phiên gần nhất
for (const post of batches.slice(-2)) {
  const no = Number(post.match(/phien-dau-gia-\D*(\d+)/)[1]), cong = vn(new Date(stamp(post) * 1000)).slice(0, 10);
  const mine = (xe) => old.find((x) => x.tep === `phien-${no}-${xe}` && x.bai === SITE + post && (x.xong || existsSync(new URL(`${x.tep}.json`, dir))));
  try {
    let batch = null, pdf = "";
    if (!mine("o-to") || !mine("xe-may")) {
      for (const url of new Set((await get(SITE + post)).match(MEDIA) || [])) {
        try { batch = await readBatch(await get(url, "buffer"), `phien-${no}`); pdf = url; break; } catch (err) { console.warn(err.message); }
      }
      if (!batch) throw new Error(`Phiên ${no}: bài ${SITE + post} chưa có danh sách đọc được`);
    }
    // Rút biển của mọi ngày được đăng lịch sau lần xử lý trước ("toi"), hoặc từ khi công bố phiên nếu lập mới
    const from = batch ? stamp(post) : Math.min(...["o-to", "xe-may"].map((xe) => mine(xe).toi));
    const open = batch || !mine("o-to").xong || !mine("xe-may").xong;
    const more = open ? [...await dailyPlans(daily.filter((s) => stamp(s) > from))].filter(([, p]) => !known.has(p.url)) : [];
    const toi = Math.max(from, ...daily.map(stamp));
    await pool(more, async ([name, p]) => {
      try { platesOf((await readPdf(await get(p.url, "buffer"), name, p.day)).data).forEach((x) => scheduled.add(x)); } catch (err) { console.warn(err.message); }
    });
    for (const [xe, label] of [["o-to", "Ô tô"], ["xe-may", "Xe máy"]]) {
      const tep = `phien-${no}-${xe}`, file = new URL(`${tep}.json`, dir), had = mine(xe);
      if (had?.xong) { list.push(had); continue; }
      let all, vang;
      if (batch) [all, vang] = [[...batch[xe]], xe === "o-to" ? batch.gold : []];
      else {
        const data = JSON.parse(readFileSync(file, "utf8")), r = K.readAuction(data);
        [all, vang] = [r.pick().map((i) => { const p = r.at(i); return `${p.head}-${p.digits}`; }), data.vang];
      }
      const left = all.filter((p) => !scheduled.has(p)), tong = batch ? all.length : had.tong;
      const item = { tep, phien: no, xe: label, cong, tu: vn(new Date((stamp(post) + 30 * 86400) * 1000)).slice(0, 10), tong, so: left.length, toi, dep: [], bai: SITE + post, pdf: batch ? pdf : had.pdf };
      // Bộ Công an đôi khi đăng thiếu lịch một ngày, nên phần còn lại dưới 15% coi như đã đấu hết
      if (left.length < tong * 0.15) list.push({ ...item, so: 0, xong: true });
      else if (had && !batch && left.length === all.length) list.push({ ...had, toi });
      else {
        const data = { vang, gon: K.packAuction(left.map((p) => p.split("-"))) };
        writeFileSync(file, `${JSON.stringify(data)}\n`);
        list.push({ ...item, dep: K.auctionBest(data, 12) });
      }
      console.log(`${tep}: còn ${left.length} trong ${tong} biển chưa xếp ngày`);
    }
  } catch (err) {
    console.error(err.message);
    process.exitCode = 1;
    list.push(...old.filter((x) => x.phien === no && (x.xong || existsSync(new URL(`${x.tep}.json`, dir)))));
  }
}
const keep = new Set(["lich.json", ...list.filter((x) => !x.xong).map((x) => `${x.tep}.json`)]);
for (const f of readdirSync(dir)) if (!keep.has(f)) rmSync(new URL(f, dir));
writeFileSync(new URL("lich.json", dir), `${JSON.stringify(list, null, 1)}\n`);
console.log(`Có ${list.filter((x) => !x.xong).length} danh sách đang mở, đã xem ${posts.length} thông báo`);
