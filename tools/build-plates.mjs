// Tạo trang riêng và ảnh chia sẻ cho từng biển trong Google Sheet:
//   bien/<biển>.html, bien/anh/<biển>.jpg, danh-sach-bien.html, sitemap-bien.xml, bien-moi.json
// GitHub tự chạy mỗi giờ (.github/workflows/cap-nhat-bien.yml). Chạy tay:
//   npm install --no-save @napi-rs/canvas@1.2.1 && node tools/build-plates.mjs [file.csv]
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { createCanvas, GlobalFonts, loadImage } from "@napi-rs/canvas";
import { page, crumb, SITE_URL } from "./build-pages.mjs";
import { PAGES } from "./pages.mjs";
import { OWN } from "./dich-vu.mjs";

const require = createRequire(import.meta.url);
const K = require("../kho.js");
const { baiTho } = require("../tho.js");
const { DIGITS, soNut, hopMenh } = require("../y-nghia.js");
const root = new URL("../", import.meta.url);
const at = (path) => new URL(path, root);

/* ====== ĐỌC KHO ====== */
async function readCSV() {
  if (process.argv[2]) return readFileSync(process.argv[2], "utf8");
  for (let i = 1; ; i++) {
    try {
      const res = await fetch(K.SHEET_URL, { signal: AbortSignal.timeout(20000) });
      if (!res.ok) throw new Error(`Google Sheet trả về ${res.status}`);
      return await res.text();
    } catch (err) {
      if (i === 4) throw err;
      await new Promise((ok) => setTimeout(ok, i * 5000));
    }
  }
}
const stock = K.readStock(await readCSV());
mkdirSync(at("bien/anh/"), { recursive: true });
const old = readdirSync(at("bien/")).filter((f) => f.endsWith(".html"));
// Sheet lỗi hoặc đang sửa dở thì dừng, không xoá hàng loạt trang đang chạy
if (!stock.length || (stock.length < old.length / 2 && !process.env.CHO_PHEP_XOA)) {
  throw new Error(`Sheet chỉ còn ${stock.length} biển, trong khi website có ${old.length} trang. Kiểm tra lại Sheet.`);
}

/* ====== TRANG TỪNG BIỂN ====== */
const pageOf = (scope) => PAGES.find((x) => x.scope === scope);
const parentOf = (p) => pageOf(`beauty:${p.beauty}`) || pageOf(`kind:${K.LOOKS[p.beauty]?.[2]}`) || pageOf(`vehicle:${p.vehicle}`) || { slug: "danh-sach-bien", name: "Tất cả biển" };
const tailOf = (p) => pageOf(`tail:${p.digits.slice(-2)}`);
const kindOf = (p) => K.KINDS["nam-sinh"].test(p.digits) ? { slug: `bien-so-nam-sinh?nam=${p.digits.slice(-4)}`, name: `Biển năm ${p.digits.slice(-4)}` }
  : PAGES.find((x) => x.scope.startsWith("kind:") && K.KINDS[x.scope.slice(5)].test(p.digits));
const link = (p) => `bien/${K.plateSlug(p.plate)}`;
const GOI_LAI = readFileSync(at("index.html"), "utf8").match(/<!-- goi-lai:.*?-->\s*([\s\S]*?)\s*<!-- \/goi-lai -->/)[1].replace(/\n {4}/g, "\n        "); // form gọi lại, dùng chung với khung chi tiết
const lower = (s) => s.replace(/^(?!Thần|Ông)./, (c) => c.toLowerCase());
const card = (p) => `<a class="item item--link" href="${link(p)}" data-plate="${p.plate}"><span class="item__view">${K.plateHTML(p)}</span><span class="item__body"><span><b class="item__price">${K.priceText(p)}</b><small class="item__meta">${p.beauty}</small></span></span></a>`;

for (const p of stock) {
  const parent = parentOf(p), means = K.meaningsOf(p.digits), { sum, nut } = soNut(p.digits), menh = hopMenh(p.digits);
  const kind = p.vehicle === "Biển vàng" ? "Biển vàng" : `Biển ${lower(p.vehicle)}`;
  const place = p.region === "Khác" ? "" : ` ${p.region}`;
  const near = K.similarTo(p, stock, 1, 6);
  page({
    slug: link(p), name: p.plate, parent, skip: "bien", base: "../", js: "tho.js", attr: ` data-plate="${p.plate}"`,
    image: `bien/anh/${K.plateSlug(p.plate)}.jpg`,
    title: `Biển số ${p.plate}: ${lower(p.beauty)}${place && `,${place}`} | Tiên Phong`,
    desc: `${kind}${place} ${p.plate}, ${p.tags.map(lower).join(", ")}, ${nut} nút${menh.length ? `, hợp mệnh ${menh.join(", ")}` : ""}. Xem ý nghĩa con số và các biển tương tự tại Tiên Phong.`,
    main: `  <section class="lead-in own" id="bien">
    <div class="wrap lead-in__in">
      <div>
        ${crumb(p.plate, parent)}
        <div class="buyhead">
          <div><h1>Biển số ${p.plate}</h1><p class="own__price" id="pPrice">${K.priceText(p)}</p></div>
          <button type="button" class="btn btn--line heart" id="pSave" data-save="${p.plate}" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5 4.2 12.9a5.2 5.2 0 0 1 7.4-7.4l.4.5.4-.5a5.2 5.2 0 0 1 7.4 7.4z"/></svg><span>Lưu biển</span></button>
        </div>
        <p class="own__note" id="pOwn">${OWN}</p>
        <dl>${[["Dạng biển", p.tags.join(", ")], ["Loại biển", p.vehicle], place && ["Tỉnh thành", p.region], ["Số nút", `${nut} nút (tổng ${sum})`], menh.length && ["Hợp mệnh", menh.join(", ")]].filter(Boolean).map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("")}</dl>
        <p class="own__gone" id="pGone" role="status" hidden>Biển này không còn trong kho. Bạn xem các biển tương tự bên dưới, hoặc nhắn Zalo để chúng tôi tìm giúp.</p>
        <div class="own__btns">
          <b id="pBar">${K.priceText(p)}</b>
          <a class="btn btn--zalo" id="pZalo" data-zalo>Hỏi biển này qua Zalo</a>
          <a class="btn btn--gold btn--call" href="tel:0396298999" aria-label="Gọi 0396.298.999"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.500 3.500h3l1.500 4-2 1.500a11 11 0 0 0 6 6l1.500-2 4 1.500v3a2 2 0 0 1-2.200 2A17 17 0 0 1 4.500 5.700a2 2 0 0 1 2-2.200z"/></svg>Gọi</a>
        </div>
        ${GOI_LAI}
        <div class="own__more" id="pBuy">
          <button type="button" id="pShare">Tạo ảnh chia sẻ</button>
          <button type="button" id="pCopy">Sao chép link</button>
        </div>
      </div>
      <div class="stage">${p.vehicle === "Xe máy" ? K.bikeHTML(p) : K.carHTML(p)}<small>Hình minh hoạ biển trên xe</small></div>
    </div>
  </section>

  <section class="decoded">
    <div class="wrap decoded__in">
      <div>
        <h2>Ý nghĩa biển ${p.plate}</h2>
        <figure class="poem"><figcaption>Thơ theo biển</figcaption><p id="pPoem">${baiTho(p.digits).map((s) => `<span>${s}</span>`).join("")}</p><div><button type="button" id="pPoemNext">Bài khác</button><button type="button" id="pPoemCopy">Sao chép</button></div></figure>
        <ul class="mean">${K.meanHTML(means)}</ul>
        <p class="decoded__note">Ý nghĩa theo cách đọc dân gian, để tham khảo.</p>
      </div>
      <ol class="digits" aria-label="Ý nghĩa từng số">${[...p.digits].map((d) => `<li><b>${d}</b><span><strong>${DIGITS[d][0]}</strong>${DIGITS[d][1]}</span></li>`).join("")}</ol>
    </div>
    <div class="wrap decoded__stock">
      <h2>Biển tương tự trong kho</h2>
      <div class="list" id="pSimilar">${near.map(card).join("")}</div>
      <div class="decoded__btns"><a class="btn btn--line" href="${parent.slug}">Xem thêm ${lower(parent.name)}</a>${[tailOf(p), kindOf(p), pageOf(`budget:${p.band}`)].filter(Boolean).map((x) => `<a class="btn btn--line" href="${x.slug}">Xem ${lower(x.name)}</a>`).join("")}<a class="btn btn--line" href="quy-trinh-giao-dich-bien-so">Quy trình giao dịch</a><a class="btn btn--line" href="ho-so-can-chuan-bi">Hồ sơ cần chuẩn bị</a></div>
    </div>
  </section>`,
  });
}
const keep = new Set(stock.map((p) => K.plateSlug(p.plate)));
for (const f of [...old, ...readdirSync(at("bien/anh/")).map((x) => `anh/${x}`)]) {
  if (!keep.has(f.replace(/^anh\/|\.\w+$/g, ""))) rmSync(at(`bien/${f}`));
}

/* ====== BIỂN MỚI VỀ ====== */
// Ngày mỗi biển xuất hiện lần đầu. "cu" là các biển đã có trước khi bắt đầu ghi ngày.
// Biển đã xoá vẫn giữ trong danh sách, để tạm ẩn rồi hiện lại không bị tính là biển mới.
const days = existsSync(at("bien-moi.json")) ? JSON.parse(readFileSync(at("bien-moi.json"), "utf8")) : null;
const known = new Set(Object.values(days || {}).flat());
const added = stock.map((p) => p.plate).filter((s) => !known.has(s));
if (added.length) {
  const day = days ? new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Ho_Chi_Minh" }).format(new Date()) : "cu";
  const next = { ...days, [day]: [...(days?.[day] || []), ...added] };
  writeFileSync(at("bien-moi.json"), `{\n${Object.entries(next).map(([d, list]) => `${JSON.stringify(d)}: ${JSON.stringify(list)}`).join(",\n")}\n}\n`);
}

/* ====== DANH SÁCH TẤT CẢ BIỂN ====== */
const groups = {};
for (const p of stock) ((groups[p.region] ||= {})[p.vehicle] ||= []).push(p);
const size = (g) => Object.values(g).flat().length;
page({
  slug: "danh-sach-bien", name: "Tất cả biển", skip: "ds",
  title: "Danh sách tất cả biển số trong kho | Tiên Phong",
  desc: "Toàn bộ biển số ô tô, xe máy đang có tại Tiên Phong, xếp theo tỉnh thành. Bấm vào từng biển để xem giá, ý nghĩa và hình trên xe.",
  main: `  <section class="lead-in lead-in--slim">
    <div class="wrap">
      ${crumb("Tất cả biển")}
      <h1>Tất cả biển trong kho</h1>
      <p>${stock.length} biển, xếp theo tỉnh thành. Muốn lọc theo dạng số hoặc mệnh, <a href="./#loc">mở bộ lọc trong kho</a>.</p>
      <div class="set__btns"><button class="btn btn--gold" id="allPdf" type="button">Tải danh sách PDF</button></div>
    </div>
  </section>

  <section class="prose" id="ds">
    <svg width="0" height="0" class="sr" aria-hidden="true"><path id="tim" d="M12 20.5 4.2 12.9a5.2 5.2 0 0 1 7.4-7.4l.4.5.4-.5a5.2 5.2 0 0 1 7.4 7.4z"/></svg>
    <div class="wrap"><div class="fast" id="fast" role="group" aria-label="Lọc nhanh"></div><p class="all__count" id="allCount" role="status"></p></div>
${Object.entries(groups).sort((a, b) => (a[0] === "Khác") - (b[0] === "Khác") || size(b[1]) - size(a[1])).map(([region, kinds]) => Object.entries(kinds).map(([kind, list]) => `    <div class="wrap all"><h2>${kind} ${region} <small>${list.length} biển</small></h2><div>${[...list].sort((a, b) => a.plate.localeCompare(b.plate)).map((p) => `<div><a href="${link(p)}">${p.plate}<span>${K.priceText(p)}</span></a><button type="button" class="heart" data-save="${p.plate}" aria-pressed="false" aria-label="Lưu biển ${p.plate}"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#tim"/></svg></button></div>`).join("")}</div></div>`).join("\n")).join("\n")}
  </section>`,
});
writeFileSync(at("sitemap-bien.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${["danh-sach-bien", ...stock.map(link)].map((u) => `  <url><loc>${SITE_URL}${u}</loc></url>`).join("\n")}\n</urlset>\n`);

/* ====== ẢNH KHI GỬI LINK ====== */
// Tấm biển lớn trên nền ảnh xe đã làm mờ. Không ghi giá và số điện thoại.
for (const [file, name] of [["BarlowSemiCondensed-Bold", "Barlow Semi Condensed"], ["Montserrat-ExtraBold", "Montserrat"], ["BeVietnamPro-Medium", "Be Vietnam Pro"]]) {
  GlobalFonts.register(readFileSync(at(`tools/fonts/${file}.ttf`)), name);
}
const load = (f) => loadImage(readFileSync(at(`assets/${f}`)));
const [car, bike, logo] = await Promise.all(["nen-o-to.webp", "nen-xe-may.webp", "logo.webp"].map(load));
const W = 1200, H = 630;
async function shareCard(p) {
  const moto = p.vehicle === "Xe máy", c = createCanvas(W, H), g = c.getContext("2d");
  g.drawImage(moto ? bike : car, 0, moto ? 220 : 372, 1080, 567, 0, 0, W, H);
  for (const [y0, y1, a, b] of [[0, 190, 0.9, 0], [430, H, 0, 0.92]]) {
    const f = g.createLinearGradient(0, y0, 0, y1);
    f.addColorStop(0, `rgba(12,11,10,${a})`); f.addColorStop(1, `rgba(12,11,10,${b})`);
    g.fillStyle = f; g.fillRect(0, y0, W, y1 - y0);
  }
  if (moto) K.drawPlate(g, p, 315, 128, 570, 423);
  else K.drawPlate(g, p, 78, 206, 1044, 240);
  g.drawImage(logo, 48, 32, 150, 150 * logo.height / logo.width);
  g.textAlign = "left"; g.fillStyle = "#f1d5a6"; g.font = '32px "Montserrat"'; g.fillText("Biển số đẹp", 218, 62);
  g.fillStyle = "#e3d8c8"; g.font = '22px "Be Vietnam Pro"'; g.fillText("Tiên Phong Official", 218, 93);
  g.textAlign = "right"; g.fillStyle = "#f1d5a6"; g.font = '34px "Montserrat"';
  g.fillText(p.region === "Khác" ? p.beauty : `${p.beauty} · ${p.region}`, W - 48, 78, 560);
  g.textAlign = "center"; g.fillStyle = "#f5efe6"; g.font = '27px "Be Vietnam Pro"'; g.fillText("biensodeptienphong.com", W / 2, 600);
  return c.encode("jpeg", 80);
}
let drawn = 0;
for (const p of stock) {
  const file = at(`bien/anh/${K.plateSlug(p.plate)}.jpg`);
  if (existsSync(file) && !process.env.VE_LAI_ANH) continue;
  writeFileSync(file, await shareCard(p));
  drawn++;
}
console.log(`Kho có ${stock.length} biển, vẽ mới ${drawn} ảnh`);
