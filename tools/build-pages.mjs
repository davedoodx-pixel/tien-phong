// Tạo các trang theo loại biển, tỉnh thành, trang dịch biển và các bài viết từ khung của index.html.
// Chạy lại mỗi khi sửa index.html, y-nghia.js, tools/pages.mjs hoặc tools/articles.mjs:  node tools/build-pages.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { PAGES } from "./pages.mjs";
import { ARTICLES, UPDATED } from "./articles.mjs";

const root = new URL("../", import.meta.url);
const { DIGITS, PHRASES } = createRequire(import.meta.url)("../y-nghia.js");
const SITE = "https://biensodeptienphong.com/";
const DECODE = { slug: "dich-bien-so", name: "Dịch biển số", group: "Kinh nghiệm" };
const BLOG = { slug: "kinh-nghiem", name: "Kinh nghiệm chọn biển" };
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

// Danh sách liên kết ở chân trang, dùng chung cho mọi trang
const groups = [...new Set([...PAGES.map((p) => p.group), DECODE.group])];
const footerLinks = [...PAGES, DECODE, ...ARTICLES.slice(0, 4).map((a) => ({ ...a, group: DECODE.group })), { slug: BLOG.slug, name: "Tất cả bài viết", group: DECODE.group }];
const links = groups.map((g) => `
    <div><b>${g}</b>${footerLinks.filter((p) => p.group === g).map((p) => `<a href="${p.slug}">${p.name}</a>`).join("")}</div>`).join("");

// Biển minh hoạ của bài viết: vài tấm biển, hoặc biển gắn trên xe
const plate = ([text, kind]) => `<span class="plate plate--car${kind ? ` plate--${kind}` : ""}">${text}</span>`;
const art = (a) => `<div class="art${a.car ? " art--car" : ""}" aria-hidden="true">${a.car
  ? `<div class="car"><img src="assets/xe.webp" width="645" height="386" alt="" loading="lazy" /><div class="car__plate">${plate([a.car])}</div></div>`
  : a.art.map(plate).join("")}</div>`;
const post = (a, tag = "h3") => `<a class="post-card" href="${a.slug}">${art(a)}<span><${tag}>${a.name}</${tag}><small>${a.desc}</small></span></a>`;

let home = readFileSync(new URL("index.html", root), "utf8");
home = home.replace(/<!-- links -->[\s\S]*?<!-- \/links -->/, `<!-- links -->${links}\n    <!-- /links -->`);
home = home.replace(/<!-- posts -->[\s\S]*?<!-- \/posts -->/, `<!-- posts -->\n${ARTICLES.slice(0, 3).map((a) => `        ${post(a)}`).join("\n")}\n        <!-- /posts -->`);
// Bảng "Loại biển" ở đầu trang và danh sách trong menu
const byGroup = (g) => `<div><b>${g}</b>${PAGES.filter((p) => p.group === g).map((p) => `<a href="${p.slug}">${p.name}</a>`).join("")}</div>`;
const kinds = [...new Set(PAGES.map((p) => p.group))].map(byGroup).join("");
home = home.replace(/<!-- kinds -->[\s\S]*?<!-- \/kinds -->/, `<!-- kinds -->${kinds}<!-- /kinds -->`);
home = home.replace(/<!-- menu -->[\s\S]*?<!-- \/menu -->/, `<!-- menu -->${kinds}<div><b>Bài viết</b>${ARTICLES.map((a) => `<a href="${a.slug}">${a.name}</a>`).join("")}</div><!-- /menu -->`);
writeFileSync(new URL("index.html", root), home);

const cut = (from, to) => {
  const i = home.indexOf(from), j = home.indexOf(to, i);
  if (i < 0 || j < 0) throw new Error(`Không thấy ${from} trong index.html`);
  return home.slice(i, j + to.length);
};
// Liên kết tới các mục chỉ có ở trang chủ
const local = (html) => html.replace(/href="#(top|kho|bangiao|dichvu|hoidap)"/g, (m, id) => `href="./${id === "top" ? "" : `#${id}`}"`);

const head = cut("<head>", "</head>");
const header = cut('<header class="topbar">', "</header>");
const stock = cut('<section class="stock"', "</section>");
const contact = cut('<section class="contact"', "</section>");
const tail = home.slice(home.indexOf('<footer class="footer">'));

function page({ slug, title, desc, name, skip, main, scope, parent, ld = [] }) {
  const url = SITE + slug;
  const crumbs = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "Trang chủ", item: SITE },
    ...(parent ? [{ "@type": "ListItem", position: 2, name: parent.name, item: SITE + parent.slug }] : []),
    { "@type": "ListItem", position: parent ? 3 : 2, name, item: url },
  ] };
  const swap = (html, re, to) => { if (!re.test(html)) throw new Error(`Không thấy ${re}`); return html.replace(re, () => to); };
  let h = swap(head, /<title>.*?<\/title>/, `<title>${esc(title)}</title>`);
  h = swap(h, /<meta name="description"[^>]*>/, `<meta name="description" content="${esc(desc)}" />`);
  h = swap(h, /<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${url}" />`);
  h = swap(h, /<meta property="og:url"[^>]*>/, `<meta property="og:url" content="${url}" />`);
  h = swap(h, /<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${esc(title)}" />`);
  h = swap(h, /<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${esc(desc)}" />`);
  h = swap(h, /<\/head>/, `${[crumbs, ...ld].map((x) => `  <script type="application/ld+json">${JSON.stringify(x)}</script>\n`).join("")}</head>`);
  writeFileSync(new URL(`${slug}.html`, root), `<!DOCTYPE html>
<!-- Tạo tự động bằng tools/build-pages.mjs, đừng sửa trực tiếp -->
<html lang="vi">
${h}
<body id="top"${scope ? ` data-scope="${scope}"` : ""}>
<a class="skip" href="#${skip}">Đến nội dung chính</a>

${here(local(header), slug, parent)}

<main>
${main}

  ${contact}
</main>

${here(local(tail), slug, parent)}`);
}

// Đánh dấu trang đang xem; bài viết thì đánh dấu cả mục Kinh nghiệm
const here = (html, slug, parent) => {
  const clean = html.replace(/ aria-current="page"/g, "");
  const mark = (h, s, v) => h.replaceAll(`<a href="${s}">`, `<a href="${s}" aria-current="${v}">`);
  return parent ? mark(mark(clean, slug, "page"), parent.slug, "true") : mark(clean, slug, "page");
};

const crumb = (name, parent) => `<nav class="crumb" aria-label="Đường dẫn"><a href="./">Trang chủ</a> <span aria-hidden="true">›</span> ${parent ? `<a href="${parent.slug}">${parent.name}</a> <span aria-hidden="true">›</span> ` : ""}<span aria-current="page">${name}</span></nav>`;

// Bài viết nên đọc thêm ở mỗi nhóm trang
const READ = { "Dạng biển": "cac-dang-bien-so-dep", "Loại xe": "chon-bien-so-theo-ngan-sach", "Tỉnh thành": "ky-hieu-bien-so-34-tinh-thanh" };
for (const p of PAGES) {
  const related = [...PAGES.filter((x) => x !== p && x.group === p.group), ...PAGES.filter((x) => x.group !== p.group)].slice(0, 6);
  page({
    ...p, skip: "kho",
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
      <div>${related.map((x) => `<a href="${x.slug}">${x.name}</a>`).join("")}<a href="${DECODE.slug}">${DECODE.name}</a><a href="${READ[p.group]}">${ARTICLES.find((a) => a.slug === READ[p.group]).name}</a></div>
    </div>
  </section>`,
  });
}

const twos = Object.entries(PHRASES).sort(([a], [b]) => b.length - a.length || a.localeCompare(b));
page({
  slug: DECODE.slug, name: DECODE.name, skip: "dich",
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

/* ====== BÀI VIẾT ====== */
const org = { "@type": "Organization", name: "Biển số đẹp Tiên Phong", url: SITE, logo: { "@type": "ImageObject", url: `${SITE}assets/logo.webp` } };
const day = UPDATED.split("-").reverse().join("/");
for (const a of ARTICLES) {
  const others = ARTICLES.filter((x) => x !== a);
  const at = ARTICLES.indexOf(a);
  const next = [...others.slice(at), ...others.slice(0, at)].slice(0, 3);
  const parts = a.legal ? [...a.body, ["Căn cứ pháp lý", `<ul>${a.legal.map((x) => `<li>${x}</li>`).join("")}</ul><p class="post__note">Nội dung tổng hợp theo quy định tính đến ngày ${day}, để bạn tham khảo. Quy định có thể thay đổi, hãy hỏi cơ quan đăng ký xe nơi bạn làm thủ tục trước khi quyết định.</p>`]] : a.body;
  page({
    ...a, skip: "bai", parent: BLOG,
    ld: [{ "@context": "https://schema.org", "@type": "Article", headline: a.h1, description: a.desc, inLanguage: "vi", datePublished: UPDATED, dateModified: UPDATED, image: `${SITE}assets/og-image.jpg`, author: org, publisher: org, mainEntityOfPage: SITE + a.slug }],
    main: `  <section class="lead-in">
    <div class="wrap lead-in__in">
      <div>
        ${crumb(a.name, BLOG)}
        <h1>${a.h1}</h1>
        <p>${a.lead}</p>
        <p class="post__date">Tiên Phong, cập nhật <time datetime="${UPDATED}">${day}</time></p>
      </div>
      ${art(a)}
    </div>
  </section>

  <section class="prose post" id="bai">
    <div class="wrap post__in">
      <article>
${parts.map(([h, html], i) => `        <h2 id="muc-${i + 1}">${h}</h2>\n        ${html}`).join("\n")}
      </article>
      <aside>
        <nav aria-labelledby="mucluc"><b id="mucluc">Trong bài này</b><ol>${parts.map(([h], i) => `<li><a href="#muc-${i + 1}">${h}</a></li>`).join("")}</ol></nav>
        <div class="post__ask"><b>Cần tư vấn cụ thể?</b><p>Gửi trường hợp của bạn, chúng tôi trả lời qua Zalo.</p><a class="btn btn--zalo" data-zalo>Chat Zalo</a></div>
      </aside>
    </div>
    <div class="wrap related">
      <h2>Xem biển trong kho</h2>
      <div>${a.links.map((s) => PAGES.find((x) => x.slug === s)).map((x) => `<a href="${x.slug}">${x.name}</a>`).join("")}<a href="${DECODE.slug}">${DECODE.name}</a></div>
    </div>
    <div class="wrap">
      <h2>Bài viết khác</h2>
      <div class="posts">${next.map((x) => post(x)).join("")}</div>
    </div>
  </section>`,
  });
}
page({
  slug: BLOG.slug, name: BLOG.name, skip: "bai",
  title: "Kinh nghiệm chọn và mua bán biển số xe đẹp | Tiên Phong",
  desc: "Các dạng biển đẹp, ký hiệu tỉnh thành, biển số định danh, đấu giá và sang tên xe kèm biển: viết ngắn gọn, có căn cứ rõ ràng.",
  main: `  <section class="lead-in lead-in--slim">
    <div class="wrap">
      ${crumb(BLOG.name)}
      <h1>Kinh nghiệm chọn biển số</h1>
      <p>Từ cách nhận biết biển đẹp đến đấu giá, giữ biển và sang tên xe.</p>
    </div>
  </section>

  <section class="prose" id="bai">
    <div class="wrap posts posts--all">${ARTICLES.map((a) => post(a, "h2")).join("")}</div>
  </section>`,
});

const urls = ["", ...PAGES.map((p) => p.slug), DECODE.slug, BLOG.slug, ...ARTICLES.map((a) => a.slug)];
writeFileSync(new URL("sitemap.xml", root), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${SITE}${u}</loc></url>`).join("\n")}\n</urlset>\n`);
writeFileSync(new URL("robots.txt", root), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}sitemap.xml\n`);
console.log(`Đã tạo ${urls.length - 1} trang, sitemap.xml và robots.txt`);
