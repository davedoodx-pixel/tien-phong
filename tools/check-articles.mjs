// Kiểm tra bài viết trước khi đăng:  node tools/build-pages.mjs && node tools/check-articles.mjs
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { ARTICLES, DAILY } from "./articles.mjs";
import { PAGES } from "./pages.mjs";

const root = new URL("../", import.meta.url);
const errors = [];
const need = (ok, where, msg) => { if (!ok) errors.push(`${where}: ${msg}`); };
const plain = (html) => html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
const words = (s) => s.toLowerCase().match(/[\p{L}\p{N}.]+/gu) || [];
const textOf = (a) => plain([a.lead, ...a.body.flat()].join(" "));
const shingles = (a) => { const w = words(textOf(a)); return new Set(w.slice(5).map((_, i) => w.slice(i, i + 6).join(" "))); };
const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Ho_Chi_Minh" }).format(new Date());

for (const f of readdirSync(new URL("tools/bai-viet/", root)).filter((x) => x.endsWith(".mjs"))) {
  need(/^\d{4}-\d{2}-\d{2}-[a-z0-9]+(-[a-z0-9]+)*\.mjs$/.test(f), f, "tên file phải là ngày-duong-dan-khong-dau.mjs");
}
for (const key of ["slug", "title", "h1", "name", "desc"]) {
  const seen = new Map();
  for (const a of ARTICLES) { need(!seen.has(a[key]), a.slug, `trùng ${key} với ${seen.get(a[key])}`); seen.set(a[key], a.slug); }
}
const MAX_PER_DAY = 2;
const days = DAILY.map((a) => a.date);
for (const d of new Set(days)) { const n = days.filter((x) => x === d).length; need(n <= MAX_PER_DAY, "bai-viet", `ngày ${d} có ${n} bài, tối đa ${MAX_PER_DAY}`); }

const sets = new Map(ARTICLES.map((a) => [a, shingles(a)]));
for (const a of DAILY) {
  const at = a.slug, text = textOf(a), html = a.body.flat().join(" "), n = words(text).length;
  need(a.date <= today, at, `ngày ${a.date} ở tương lai`);
  need(!PAGES.some((x) => x.slug === at) && !["index", "404", "bo-bien", "danh-sach-bien", "dich-bien-so", "bien-so-hop-menh", "bien-so-nam-sinh", "bien-thay-the", "tra-cuu-phat-nguoi", "kinh-nghiem", "ho-so-can-chuan-bi"].includes(at), at, "trùng địa chỉ trang có sẵn");
  need(a.title.endsWith(" | Tiên Phong") && a.title.length >= 40 && a.title.length <= 85, at, `title dài ${a.title.length}, cần 40–85 và kết thúc " | Tiên Phong"`);
  need(a.desc.length >= 90 && a.desc.length <= 165, at, `desc dài ${a.desc.length}, cần 90–165`);
  need(a.name.length <= 45, at, "name dài quá 45 ký tự");
  need(n >= 550 && n <= 1500, at, `${n} từ, cần 550–1500`);
  need(a.body.length >= 4 && a.body.length <= 8, at, `${a.body.length} mục, cần 4–8`);
  need(a.links?.length >= 2 && a.links.every((s) => PAGES.some((x) => x.slug === s)), at, "links phải là 2 địa chỉ trở lên trong tools/pages.mjs");
  need(a.car || a.art?.length, at, "thiếu biển minh hoạ (art hoặc car)");
  const inner = [...html.matchAll(/href="([^"]+)"/g)].map((m) => m[1]).filter((u) => !/^https:/.test(u));
  need(new Set(inner).size >= 2, at, "cần ít nhất 2 link tới trang trong website");
  for (const u of inner) need(existsSync(new URL(`${u.split(/[?#]/)[0]}.html`, root)), at, `link hỏng ${u}`);
  need(!/(0|\+?84)[\s.]?\d{2,3}[\s.]\d{3}[\s.]\d{3,4}/.test(text), at, "không ghi số điện thoại trong bài");
  need(!/<(script|iframe|img|style)|on\w+=/i.test(html), at, "chỉ dùng chữ, bảng, danh sách");
  const law = /nghị định|thông tư|mức phạt|phạt tiền|lệ phí|thuế/i.test(text);
  need(!law || (a.legal?.length && a.sources?.length >= 2), at, "bài có quy định hoặc phí: cần legal và ít nhất 2 sources");
  for (const [name, url] of a.sources || []) need(name && /^https:\/\//.test(url), at, `nguồn sai ${url}`);
  for (const b of ARTICLES) {
    if (b === a) continue;
    const mine = sets.get(a), same = [...mine].filter((x) => sets.get(b).has(x)).length / mine.size;
    need(same < 0.08, at, `trùng ${Math.round(same * 100)}% câu chữ với ${b.slug}`);
  }
  const file = new URL(`${at}.html`, root);
  need(existsSync(file) && readFileSync(file, "utf8").includes(a.h1), at, "chưa tạo trang, chạy node tools/build-pages.mjs");
  need(readFileSync(new URL("sitemap.xml", root), "utf8").includes(`/${at}<`), at, "chưa có trong sitemap.xml");
  need(readFileSync(new URL("kinh-nghiem.html", root), "utf8").includes(`href="${at}"`), at, "chưa có ở trang Cẩm nang");
}
need(!DAILY.length || readFileSync(new URL("index.html", root), "utf8").includes(`href="${DAILY[0].slug}"`), "index.html", "bài mới nhất chưa lên trang chủ");

if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
console.log(`Đạt: ${DAILY.length} bài hằng ngày, mới nhất ${DAILY[0]?.date} ${DAILY[0]?.slug}`);
