// Tạo các trang theo loại biển, tỉnh thành và trang dịch biển từ khung của index.html.
// Chạy lại mỗi khi sửa index.html, y-nghia.js hoặc tools/pages.mjs:  node tools/build-pages.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { PAGES } from "./pages.mjs";

const root = new URL("../", import.meta.url);
const { DIGITS, PHRASES } = createRequire(import.meta.url)("../y-nghia.js");
const SITE = "https://biensodeptienphong.com/";
const DECODE = { slug: "dich-bien-so", name: "Dịch biển số", group: "Công cụ" };
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

// Danh sách liên kết ở chân trang, dùng chung cho mọi trang
const groups = [...new Set([...PAGES.map((p) => p.group), DECODE.group])];
const links = groups.map((g) => `
    <div><b>${g}</b>${[...PAGES, DECODE].filter((p) => p.group === g).map((p) => `<a href="${p.slug}">${p.name}</a>`).join("")}</div>`).join("");
let home = readFileSync(new URL("index.html", root), "utf8");
home = home.replace(/<!-- links -->[\s\S]*?<!-- \/links -->/, `<!-- links -->${links}\n    <!-- /links -->`);
writeFileSync(new URL("index.html", root), home);

const cut = (from, to) => {
  const i = home.indexOf(from), j = home.indexOf(to, i);
  if (i < 0 || j < 0) throw new Error(`Không thấy ${from} trong index.html`);
  return home.slice(i, j + to.length);
};
// Liên kết tới các mục chỉ có ở trang chủ
const local = (html, keep) => html.replace(/href="#(top|kho|bangiao|dichvu|hoidap)"/g, (m, id) => (keep.includes(id) ? m : `href="./${id === "top" ? "" : `#${id}`}"`));

const head = cut("<head>", "</head>");
const header = cut('<header class="topbar">', "</header>");
const stock = cut('<section class="stock"', "</section>");
const contact = cut('<section class="contact"', "</section>");
const tail = home.slice(home.indexOf('<footer class="footer">'));

function page({ slug, title, desc, name, skip, main, scope, keep }) {
  const url = SITE + slug;
  const crumbs = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "Trang chủ", item: SITE },
    { "@type": "ListItem", position: 2, name, item: url },
  ] };
  const swap = (html, re, to) => { if (!re.test(html)) throw new Error(`Không thấy ${re}`); return html.replace(re, () => to); };
  let h = swap(head, /<title>.*?<\/title>/, `<title>${esc(title)}</title>`);
  h = swap(h, /<meta name="description"[^>]*>/, `<meta name="description" content="${esc(desc)}" />`);
  h = swap(h, /<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${url}" />`);
  h = swap(h, /<meta property="og:url"[^>]*>/, `<meta property="og:url" content="${url}" />`);
  h = swap(h, /<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${esc(title)}" />`);
  h = swap(h, /<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${esc(desc)}" />`);
  h = swap(h, /<\/head>/, `  <script type="application/ld+json">${JSON.stringify(crumbs)}</script>\n</head>`);
  writeFileSync(new URL(`${slug}.html`, root), `<!DOCTYPE html>
<!-- Tạo tự động bằng tools/build-pages.mjs, đừng sửa trực tiếp -->
<html lang="vi">
${h}
<body id="top"${scope ? ` data-scope="${scope}"` : ""}>
<a class="skip" href="#${skip}">Đến nội dung chính</a>

${local(header, keep)}

<main>
${main}

  ${contact}
</main>

${local(tail, keep)}`);
}

const crumb = (name) => `<nav class="crumb" aria-label="Đường dẫn"><a href="./">Trang chủ</a> <span aria-hidden="true">›</span> <span aria-current="page">${name}</span></nav>`;

for (const p of PAGES) {
  const related = [...PAGES.filter((x) => x !== p && x.group === p.group), ...PAGES.filter((x) => x.group !== p.group)].slice(0, 6);
  page({
    ...p, skip: "kho", keep: ["kho"],
    main: `  <section class="lead-in">
    <div class="wrap lead-in__in">
      <div>
        ${crumb(p.name)}
        <h1>${p.h1}</h1>
        <p>${p.lead}</p>
        <p class="lead-in__stat" id="scopeStat" role="status"></p>
        <p class="chips">${p.chips.map(([t, q]) => `<button type="button" data-find="${q}">${t}</button>`).join("")}</p>
      </div>
      <button class="stage" id="stage" type="button" aria-label="Xem biển minh hoạ"></button>
    </div>
  </section>

  ${stock.replace("<h2>Kho biển số</h2>", `<h2>${p.name} trong kho</h2>`)}

  <section class="prose">
    <div class="wrap prose__in">
${p.body.map(([h, ps]) => `      <article><h2>${h}</h2>${ps.map((t) => `<p>${t}</p>`).join("")}</article>`).join("\n")}
    </div>
    <div class="wrap related">
      <h2>Xem thêm</h2>
      <div>${related.map((x) => `<a href="${x.slug}">${x.name}</a>`).join("")}<a href="${DECODE.slug}">${DECODE.name}</a></div>
    </div>
  </section>`,
  });
}

const twos = Object.entries(PHRASES).sort(([a], [b]) => b.length - a.length || a.localeCompare(b));
page({
  slug: DECODE.slug, name: DECODE.name, skip: "dich", keep: [],
  title: "Dịch biển số xe: ý nghĩa con số, số nút | Tiên Phong",
  desc: "Nhập biển số ô tô, xe máy để xem ý nghĩa theo cách đọc dân gian, dạng biển, tổng số nút và các biển tương tự đang có trong kho.",
  main: `  <section class="lead-in" id="dich">
    <div class="wrap lead-in__in">
      <div>
        ${crumb(DECODE.name)}
        <h1>Dịch ý nghĩa biển số xe</h1>
        <p>Nhập biển số đang đi hoặc biển bạn định chọn để xem ý nghĩa theo cách đọc dân gian.</p>
        <form class="search" id="decodeForm" role="search">
          <label class="sr" for="decodeQ">Nhập biển số</label>
          <input id="decodeQ" name="bien" type="search" autocomplete="off" autocapitalize="characters" spellcheck="false" enterkeyhint="go" maxlength="16" placeholder="Ví dụ: 30K-686.79" />
          <button class="btn btn--gold" type="submit">Dịch biển</button>
        </form>
        <p class="lead__error" id="decodeError" role="alert" hidden></p>
        <p class="chips"><button type="button" data-decode="686.79">686.79</button><button type="button" data-decode="138.68">138.68</button><button type="button" data-decode="899.98">899.98</button></p>
      </div>
      <div class="stage" id="stage"></div>
    </div>
  </section>

  <section class="decoded" id="decodeOut" aria-live="polite" hidden>
    <div class="wrap decoded__in">
      <div>
        <h2 id="dTitle"></h2>
        <ul class="mean" id="dList"></ul>
        <dl id="dMeta"></dl>
        <p class="decoded__note">Ý nghĩa theo cách đọc dân gian, để tham khảo.</p>
        <div class="decoded__btns">
          <a class="btn btn--zalo" id="dZalo">Nhờ tìm biển tương tự</a>
          <button class="btn btn--line" id="dCopy" type="button">Sao chép link kết quả</button>
        </div>
      </div>
      <ol class="digits" id="dDigits" aria-label="Ý nghĩa từng số"></ol>
    </div>
    <div class="wrap decoded__stock" id="dStock" hidden>
      <h2>Biển tương tự trong kho</h2>
      <div class="list" id="dSimilar"></div>
    </div>
  </section>

  <section class="prose">
    <div class="wrap">
      <h2>Bảng ý nghĩa các con số</h2>
      <p>Phần lớn cách dịch dựa trên âm đọc: con số nghe gần với một từ tốt lành. Mỗi vùng có thể đọc khác nhau đôi chút.</p>
      <h3>Từ 0 đến 9</h3>
      <dl class="lookup">${DIGITS.map(([n, m], i) => `<div><dt>${i}</dt><dd><b>${n}</b>${m}</dd></div>`).join("")}</dl>
      <h3>Các cặp số thường gặp</h3>
      <dl class="lookup">${twos.map(([so, [n, m]]) => `<div><dt>${so}</dt><dd><b>${n}</b>${m}</dd></div>`).join("")}</dl>
    </div>
    <div class="wrap prose__in">
      <article><h2>Tổng số nút tính thế nào?</h2><p>Cộng các số sau dấu gạch rồi lấy hàng đơn vị. Ví dụ 686.79 có tổng 6 + 8 + 6 + 7 + 9 = 36, tức 6 nút. Tổng chẵn chục như 20 hay 30 gọi là 10 nút.</p></article>
      <article><h2>Có nên chọn biển theo ý nghĩa?</h2><p>Nên, nếu điều đó làm bạn vui. Nhưng đây là quan niệm dân gian, không ảnh hưởng đến giá trị sử dụng của xe. Ngày sinh, ngày cưới hay số nhà cũng là những lý do rất hay để chọn một biển.</p></article>
      <article><h2>Nhập biển số như thế nào?</h2><p>Bạn gõ cả biển như 30K-686.79 hoặc chỉ năm số cuối đều được. Biển bốn số và biển xe máy như 29-K1 666.68 cũng dịch được.</p></article>
    </div>
    <div class="wrap related">
      <h2>Xem theo dạng biển</h2>
      <div>${PAGES.filter((p) => p.group === "Dạng biển").map((x) => `<a href="${x.slug}">${x.name}</a>`).join("")}</div>
    </div>
  </section>`,
});

const urls = ["", ...PAGES.map((p) => p.slug), DECODE.slug];
writeFileSync(new URL("sitemap.xml", root), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${SITE}${u}</loc></url>`).join("\n")}\n</urlset>\n`);
writeFileSync(new URL("robots.txt", root), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}sitemap.xml\n`);
console.log(`Đã tạo ${urls.length - 1} trang, sitemap.xml và robots.txt`);
