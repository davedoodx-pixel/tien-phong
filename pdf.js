/* TIÊN PHONG – danh sách biển dạng PDF, khổ A4, để in hoặc gửi showroom.
   script.js chỉ tải tệp này khi khách chọn PDF. Mỗi trang là một ảnh, biển bấm được để mở trang của biển đó. */
"use strict";

const PDF_W = 1240, PDF_H = 1754, PDF_LEFT = 60, PDF_TOP = 168, PDF_END = 1672;
// Số cột, cỡ biển và chiều cao hàng của từng loại
const pdfGrid = (p) => p.vehicle === "Xe máy" ? { cols: 5, h: 112, w: 151, row: 176 } : { cols: 3, h: 74, w: 322, row: 130 };

// Xếp biển vào các trang: mỗi loại biển, mỗi tỉnh một mục, mục nhiều biển đứng trước
function pdfPages(list) {
  const sections = new Map();
  for (const p of list) {
    const name = `${p.vehicle === "Biển vàng" ? p.vehicle : `Biển ${p.vehicle.toLowerCase()}`}${p.region === "Khác" ? ", tỉnh khác" : ` ${p.region}`}`;
    if (!sections.has(name)) sections.set(name, []);
    sections.get(name).push(p);
  }
  const order = (items) => VEHICLES.indexOf(items[0].vehicle) * 1e5 - items.length;
  const pages = [[]];
  let y = PDF_TOP;
  const next = () => { pages.push([]); y = PDF_TOP; };
  for (const [name, items] of [...sections].sort((a, b) => order(a[1]) - order(b[1]))) {
    const { cols, w, h, row } = pdfGrid(items[0]), cw = (PDF_W - PDF_LEFT * 2) / cols;
    if (y + 56 + row > PDF_END) next(); // không để tên mục nằm một mình cuối trang
    pages[pages.length - 1].push({ title: name, note: `${items.length} biển`, y });
    y += 56;
    items.forEach((p, i) => {
      if (i && i % cols === 0) y += row;
      if (y + row > PDF_END) { next(); pages[pages.length - 1].push({ title: name, note: "tiếp theo", y }); y += 56; }
      pages[pages.length - 1].push({ p, x: PDF_LEFT + (i % cols) * cw + (cw - w) / 2, y, w, h });
    });
    y += row + 18;
  }
  return pages;
}

function pdfDraw(g, items, logo, { at, total, count, day, withPrice }) {
  g.fillStyle = "#fff"; g.fillRect(0, 0, PDF_W, PDF_H);
  g.fillStyle = "#0c0b0a"; g.fillRect(0, 0, PDF_W, 128);
  g.fillStyle = "#c99b60"; g.fillRect(0, 128, PDF_W, 4);
  const sans = (size) => `500 ${size}px "Be Vietnam Pro", sans-serif`, bold = (size) => `800 ${size}px Montserrat, sans-serif`;
  g.drawImage(logo, PDF_LEFT, 32, 155, 155 * logo.height / logo.width);
  g.textBaseline = "alphabetic"; g.textAlign = "left";
  g.fillStyle = "#f1d5a6"; g.font = bold(31); g.fillText("Biển số đẹp Tiên Phong", 242, 62);
  g.fillStyle = "#e3d8c8"; g.font = sans(21); g.fillText("biensodeptienphong.com", 242, 96);
  g.textAlign = "right";
  g.fillStyle = "#f1d5a6"; g.font = bold(25); g.fillText(`Danh sách ${count} biển`, PDF_W - PDF_LEFT, 62);
  g.fillStyle = "#e3d8c8"; g.font = sans(21); g.fillText(`Ngày ${day}`, PDF_W - PDF_LEFT, 96);
  for (const it of items) {
    if (it.title) {
      g.textAlign = "left"; g.fillStyle = "#1b1713"; g.font = bold(25); g.fillText(it.title, PDF_LEFT, it.y + 30);
      const w = g.measureText(it.title).width;
      g.fillStyle = "#6b6258"; g.font = sans(20); g.fillText(it.note, PDF_LEFT + w + 16, it.y + 30);
      g.fillStyle = "#d9c7a8"; g.fillRect(PDF_LEFT, it.y + 42, PDF_W - PDF_LEFT * 2, 2);
      continue;
    }
    const { p, x, y, w, h } = it, mid = x + w / 2;
    drawPlate(g, p, x, y + 4, w, h);
    g.textAlign = "center"; g.fillStyle = "#1b1713";
    if (withPrice) {
      const price = priceText(p), kind = `  ${p.beauty}`;
      g.font = bold(21); const a = g.measureText(price).width;
      g.font = sans(18); const b = g.measureText(kind).width;
      g.textAlign = "left"; g.fillStyle = "#6b6258"; g.fillText(kind, mid - (a + b) / 2 + a, y + h + 33);
      g.fillStyle = "#1b1713"; g.font = bold(21); g.fillText(price, mid - (a + b) / 2, y + h + 33);
    } else { g.fillStyle = "#6b6258"; g.font = sans(19); g.fillText(p.beauty, mid, y + h + 33); }
  }
  g.fillStyle = "#6b6258"; g.font = sans(18); g.textAlign = "left";
  g.fillText(`${withPrice ? "Giá và tình trạng biển" : "Tình trạng biển"} tính đến ngày ${day}, vui lòng hỏi lại trước khi đặt cọc.`, PDF_LEFT, PDF_H - 38);
  g.textAlign = "right"; g.fillText(`Trang ${at}/${total}`, PDF_W - PDF_LEFT, PDF_H - 38);
}

// Ghép các trang ảnh thành tệp PDF, kèm vùng bấm mở trang từng biển
function pdfFile(pages, title) {
  const enc = new TextEncoder(), parts = [], offsets = [];
  let size = 0;
  const put = (x) => { const b = typeof x === "string" ? enc.encode(x) : x; parts.push(b); size += b.length; };
  const obj = (n, ...body) => { offsets[n] = size; put(`${n} 0 obj\n`); body.forEach(put); put("\nendobj\n"); };
  const utf16 = (s) => `<FEFF${[...Array(s.length).keys()].map((i) => s.charCodeAt(i).toString(16).padStart(4, "0")).join("")}>`;
  const k = 595.28 / PDF_W, n = (v) => (v * k).toFixed(2), first = (i) => 4 + i * 3; // mỗi trang gồm 3 phần: trang, lệnh vẽ, ảnh
  put("%PDF-1.4\n"); put(new Uint8Array([37, 226, 227, 207, 211, 10]));
  obj(1, "<</Type/Catalog/Pages 2 0 R/ViewerPreferences<</DisplayDocTitle true>>>>");
  obj(2, `<</Type/Pages/Count ${pages.length}/Kids[${pages.map((_, i) => `${first(i)} 0 R`).join(" ")}]>>`);
  obj(3, `<</Title ${utf16(title)}/Author ${utf16("Biển số đẹp Tiên Phong")}>>`);
  pages.forEach(({ jpg, links }, i) => {
    const id = first(i), draw = `q ${n(PDF_W)} 0 0 ${n(PDF_H)} 0 0 cm /A Do Q`;
    const annots = links.map(({ x, y, w, h, url }) => `<</Type/Annot/Subtype/Link/Border[0 0 0]/Rect[${n(x)} ${n(PDF_H - y - h)} ${n(x + w)} ${n(PDF_H - y)}]/A<</S/URI/URI(${url})>>>>`).join("");
    obj(id, `<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${n(PDF_W)} ${n(PDF_H)}]/Resources<</XObject<</A ${id + 2} 0 R>>>>/Contents ${id + 1} 0 R/Annots[${annots}]>>`);
    obj(id + 1, `<</Length ${draw.length}>>stream\n${draw}\nendstream`);
    obj(id + 2, `<</Type/XObject/Subtype/Image/Width ${PDF_W}/Height ${PDF_H}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${jpg.length}>>stream\n`, jpg, "\nendstream");
  });
  const start = size, last = first(pages.length);
  put(`xref\n0 ${last}\n0000000000 65535 f \n${offsets.slice(1).map((o) => `${String(o).padStart(10, "0")} 00000 n \n`).join("")}`);
  put(`trailer<</Size ${last}/Root 1 0 R/Info 3 0 R>>\nstartxref\n${start}\n%%EOF\n`);
  return new Blob(parts, { type: "application/pdf" });
}

// Trả về tệp PDF và ảnh xem trước từng trang. step(i, n) báo tiến độ, trả về false thì dừng.
async function makePdf(list, withPrice, logo, step) {
  await Promise.all(['700 80px "Barlow Semi Condensed"', "800 80px Montserrat", '500 30px "Be Vietnam Pro"'].map((f) => document.fonts.load(f, "Biển số đẹp Tiên Phong triệu tỷ liên hệ").catch(() => {})));
  const layout = pdfPages(list), day = new Date().toLocaleDateString("en-GB", { timeZone: "Asia/Ho_Chi_Minh" });
  const c = document.createElement("canvas");
  c.width = PDF_W; c.height = PDF_H;
  const g = c.getContext("2d"), pages = [], views = [];
  for (const [i, items] of layout.entries()) {
    if (step(i + 1, layout.length) === false) return null;
    pdfDraw(g, items, logo, { at: i + 1, total: layout.length, count: list.length, day, withPrice });
    const blob = await new Promise((ok, fail) => c.toBlob((b) => (b ? ok(b) : fail(new Error("Không xuất được trang PDF"))), "image/jpeg", 0.85));
    views.push(blob);
    pages.push({ jpg: new Uint8Array(await blob.arrayBuffer()), links: items.filter((x) => x.p).map(({ p, x, y, w, h }) => ({ x, y, w, h: h + 40, url: `https://biensodeptienphong.com/bien/${plateSlug(p.plate)}` })) });
  }
  c.width = c.height = 0; // trả bộ nhớ ngay trên điện thoại yếu
  return { views, file: new File([pdfFile(pages, `Danh sách ${list.length} biển số đẹp Tiên Phong, ngày ${day}`)], `bien-so-tien-phong-${day.replace(/\//g, "-")}${withPrice ? "-co-gia" : ""}.pdf`, { type: "application/pdf" }) };
}
