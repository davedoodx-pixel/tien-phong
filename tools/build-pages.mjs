// Tạo các trang theo loại biển, tỉnh thành, trang dịch biển và các bài viết từ khung của index.html.
// Chạy lại mỗi khi sửa index.html, y-nghia.js, tools/pages.mjs hoặc tools/articles.mjs:  node tools/build-pages.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { PAGES } from "./pages.mjs";
import { COMPANY } from "./cong-ty.mjs";
import { ABOUT, BID, PROMISES, SOON } from "./dich-vu.mjs";
import { BUYERS, CARS, DOCS, FEES, LEGAL } from "./ho-so.mjs";
import { ARTICLES, DAILY, GUIDES, UPDATED } from "./articles.mjs";

const root = new URL("../", import.meta.url);
const { DIGITS, PHRASES, MENH, HANH_SO, SINH, KHAC, soTheoMenh, menhCuaNam } = createRequire(import.meta.url)("../y-nghia.js");
const { PROVINCES, SHEET_URL } = createRequire(import.meta.url)("../kho.js");
const SITE = "https://biensodeptienphong.com/";
const TOOLS = "Tiện ích";
const DECODE = { slug: "dich-bien-so", name: "Dịch biển số", group: TOOLS };
const FATE = { slug: "bien-so-hop-menh", name: "Biển số hợp mệnh", group: TOOLS };
const FINE = { slug: "tra-cuu-phat-nguoi", name: "Tra cứu phạt nguội", group: TOOLS };
const BIRTH = { slug: "bien-so-nam-sinh", name: "Biển năm sinh", group: "Dạng biển" }; // trang có ô nhập năm
const ALL = { slug: "danh-sach-bien", name: "Tất cả biển trong kho", group: "Loại xe" };
const BLOG = { slug: "kinh-nghiem", name: "Cẩm nang biển số" };
export const SITE_URL = SITE;
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

// Danh sách liên kết ở chân trang, dùng chung cho mọi trang
const NEWS = "Cẩm nang";
const US = "Tiên Phong";
const TAIL = "Đuôi số"; // danh sách dài nên để cuối
const BUDGET = "Ngân sách"; // ở chân trang nằm thành một hàng ngang, như Đuôi số
const groups = [...new Set([...PAGES.map((p) => p.group).filter((g) => g !== TAIL && g !== BUDGET), TOOLS, NEWS, US, BUDGET, TAIL])];
const footerLinks = [...PAGES, BIRTH, ALL, DECODE, FATE, FINE, ...GUIDES.slice(1, 6).map((a) => ({ ...a, group: NEWS })), { slug: BLOG.slug, name: "Tất cả bài viết", group: NEWS }, ABOUT, BID, SOON, { slug: GUIDES[0].slug, name: "Quy trình giao dịch", group: US }, DOCS];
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
home = home.replace(/<!-- posts -->[\s\S]*?<!-- \/posts -->/, `<!-- posts -->\n${[GUIDES[0], ...DAILY, ...GUIDES.slice(1)].slice(0, 3).map((a) => `        ${post(a)}`).join("\n")}\n        <!-- /posts -->`);
// Bảng "Loại biển" ở đầu trang và danh sách trong menu
const byGroup = (g) => `<div><b>${g}</b>${[...PAGES, BIRTH].filter((p) => p.group === g).map((p) => `<a href="${p.slug}">${p.name}</a>`).join("")}</div>`;
const kinds = [...new Set(PAGES.map((p) => p.group))].map(byGroup).join("");
const columns = [["Dạng biển"], ["Ý nghĩa số"], ["Loại xe", "Tỉnh thành"], [BUDGET], [TAIL]].map((c) => (c.length > 1 ? `<div>${c.map(byGroup).join("")}</div>` : byGroup(c[0]))).join("");
home = home.replace(/<!-- kinds -->[\s\S]*?<!-- \/kinds -->/, `<!-- kinds -->${columns}<!-- /kinds -->`);
home = home.replace(/<!-- menu -->[\s\S]*?<!-- \/menu -->/, `<!-- menu -->${kinds}<div><b>Bài viết</b>${GUIDES.map((a) => `<a href="${a.slug}">${a.name}</a>`).join("")}</div><!-- /menu -->`);
// Thông tin công ty ở chân trang và trong dữ liệu cho Google; mục trống thì bỏ qua
const link = (url, name) => `<a href="${esc(url)}" target="_blank" rel="noopener">${name}</a>`;
const C = COMPANY;
const office = [C.name && `<b>${C.name}</b>`, C.address && `${C.address}${C.map ? ` · ${link(C.map, "Chỉ đường")}` : ""}`, C.taxCode && `Mã số thuế: ${C.taxCode}`, C.hours && `Giờ làm việc: ${C.hours}`,
  [C.facebook && link(C.facebook, "Facebook"), C.tiktok && link(C.tiktok, "TikTok")].filter(Boolean).join(" · ")].filter(Boolean);
home = home.replace(/<!-- cong-ty -->[\s\S]*?<!-- \/cong-ty -->/, `<!-- cong-ty -->${office.map((x) => `<span>${x}</span>`).join("")}<!-- /cong-ty -->`);
home = home.replace(/<!-- dia-chi -->[\s\S]*?<!-- \/dia-chi -->/, `<!-- dia-chi -->${C.address ? `<p class="contact__at">Văn phòng: ${C.address}${C.map ? `. ${link(C.map, "Chỉ đường")}` : ""}</p>` : ""}${C.tiktok ? `<p class="contact__at">TikTok: ${link(C.tiktok, `@${C.tiktok.split("@")[1]}`)}</p>` : ""}<!-- /dia-chi -->`);
home = home.replace(/("@type": "Organization",\n)[\s\S]*?( {4}"name": )/, (m, a, b) => a + [
  C.name && ["legalName", C.name], C.taxCode && ["taxID", C.taxCode], C.email && ["email", C.email],
  C.address && ["address", { "@type": "PostalAddress", streetAddress: C.address, addressCountry: "VN" }],
  (C.facebook || C.tiktok) && ["sameAs", [C.facebook, C.tiktok].filter(Boolean)],
].filter(Boolean).map(([k, v]) => `    "${k}": ${JSON.stringify(v)},\n`).join("") + b);
// Địa chỉ kho và danh sách banner lớn cho đoạn mã ở đầu trang
const fill = (key, value) => { const re = new RegExp(`/\\*${key}\\*/[\\s\\S]*?/\\*het\\*/`); if (!re.test(home)) throw new Error(`Không thấy /*${key}*/ trong index.html`); home = home.replace(re, () => `/*${key}*/${JSON.stringify(value)}/*het*/`); };
fill("kho", SHEET_URL);
fill("ds", [...home.matchAll(/<div class="scene slide slide--(\w+)([^"]*)" data-bg="([\w-]+)"([^>]*)>/g)].map(([, key, cls, bg, rest]) => [key, bg, / data-tet/.test(rest) ? 1 : 0, /tuong|^lon$/.test(cls + key) ? 1 : 0]));
writeFileSync(new URL("index.html", root), home);

const cut = (from, to) => {
  const i = home.indexOf(from), j = home.indexOf(to, i);
  if (i < 0 || j < 0) throw new Error(`Không thấy ${from} trong index.html`);
  return home.slice(i, j + to.length);
};
// Liên kết tới các mục chỉ có ở trang chủ
const local = (html) => html.replace(/href="#(top|kho|bangiao|dichvu|hoidap)"/g, (m, id) => `href="./${id === "top" ? "" : `#${id}`}"`);

const head = cut("<head>", "</head>").replace(/ *<!-- dau-banner[\s\S]*?<!-- \/dau-banner -->\n/, "");
const header = cut('<header class="topbar">', "</header>");
const stock = cut('<section class="stock"', "</section>");
const contact = cut('<section class="contact"', "</section>");
const tail = home.slice(home.indexOf('<footer class="footer">'));

export function page({ slug, title, desc, name, skip, main, scope, parent, ld = [], js, attr = "", base = "", image, hidden }) {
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
  if (image) h = swap(h, /<meta property="og:image" [^>]*>/, `<meta property="og:image" content="${SITE}${image}" />`);
  if (base) h = swap(h, /<meta charset="UTF-8" \/>/, `<meta charset="UTF-8" />\n  <base href="${base}" />`);
  if (hidden) h = swap(h, /<link rel="canonical"[^>]*>/, `<meta name="robots" content="noindex" />`);
  h = swap(h, /<\/head>/, `${[crumbs, ...ld].map((x) => `  <script type="application/ld+json">${JSON.stringify(x)}</script>\n`).join("")}</head>`);
  const html = `<!DOCTYPE html>
<!-- Tạo tự động bằng tools/build-pages.mjs, đừng sửa trực tiếp -->
<html lang="vi">
${h}
<body id="top"${scope ? ` data-scope="${scope}"` : ""}${attr}>
<a class="skip" href="#${skip}">Đến nội dung chính</a>

${here(local(header), slug, parent)}

<main>
${main}

  ${contact}
</main>

${here(local(js ? tail.replace(/(<script fetchpriority="high" src=")(script\.js)(\?v=\w+)/, `$1${js}$3"></script>\n$1$2$3`) : tail), slug, parent)}`;
  // Trang nằm trong thư mục con dùng <base>, nên link tới mục trong trang phải kèm tên trang
  writeFileSync(new URL(`${slug}.html`, root), base ? html.replaceAll('href="#', `href="${slug}#`) : html);
}

// Đánh dấu trang đang xem; bài viết thì đánh dấu cả mục Cẩm nang
const here = (html, slug, parent) => {
  const clean = html.replace(/ aria-current="page"/g, "");
  const mark = (h, s, v) => h.replaceAll(`<a href="${s}">`, `<a href="${s}" aria-current="${v}">`);
  const own = mark(clean, slug, "page");
  return parent && own === clean ? mark(own, parent.slug, "true") : own; // có mục riêng trên menu thì không sáng kèm mục cha
};

export const crumb = (name, parent) => `<nav class="crumb" aria-label="Đường dẫn"><a href="./">Trang chủ</a> <span aria-hidden="true">›</span> ${parent ? `<a href="${parent.slug}">${parent.name}</a> <span aria-hidden="true">›</span> ` : ""}<span aria-current="page">${name}</span></nav>`;

// Bài viết nên đọc thêm ở mỗi nhóm trang
const SHAPES = [...PAGES.filter((p) => ["Dạng biển", "Ý nghĩa số"].includes(p.group)), BIRTH];
const READ = { "Dạng biển": "cac-dang-bien-so-dep", "Ý nghĩa số": "cac-dang-bien-so-dep", "Loại xe": "chon-bien-so-theo-ngan-sach", "Tỉnh thành": "ky-hieu-bien-so-34-tinh-thanh", "Đuôi số": "cac-dang-bien-so-dep", [BUDGET]: "chon-bien-so-theo-ngan-sach" };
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
        <p class="chips">${(p.subs || []).map(([t, k], i) => `<button type="button" data-sub="${k}" aria-pressed="${!i}">${t}</button>`).join("")}${p.chips.map(([t, q]) => `<button type="button" data-${q[0] === "@" ? `quick="${q.slice(1)}"` : `find="${q}"`}>${t}</button>`).join("")}</p>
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
  slug: DECODE.slug, name: DECODE.name, skip: "dich", js: "tho.js",
  title: "Dịch biển số xe: ý nghĩa, số nút và thơ theo biển | Tiên Phong",
  desc: "Nhập biển số ô tô, xe máy để xem ý nghĩa theo cách đọc dân gian, tổng số nút, biển hợp mệnh nào và bốn câu thơ lục bát theo đúng con số.",
  main: `  <section class="lead-in" id="dich">
    <div class="wrap lead-in__in">
      <div>
        ${crumb(DECODE.name)}
        <h1>Dịch ý nghĩa biển số xe</h1>
        <p>Nhập biển số đang đi hoặc biển bạn định chọn để xem ý nghĩa theo cách đọc dân gian, kèm bốn câu thơ theo đúng con số.</p>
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
        <button class="back" id="dBack" type="button" hidden><span aria-hidden="true">‹</span> Quay lại trang vừa xem</button>
        <h2 id="dTitle"></h2>
        <div class="dkho" id="dOwn" hidden>
          <p><small>Đang có trong kho</small><b id="dPrice"></b></p>
          <div class="dkho__ask"><a class="btn btn--zalo" id="dAsk">Hỏi biển này qua Zalo</a><a class="btn btn--gold btn--call" href="tel:0396298999" aria-label="Gọi 0396.298.999"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.500 3.500h3l1.500 4-2 1.500a11 11 0 0 0 6 6l1.500-2 4 1.500v3a2 2 0 0 1-2.200 2A17 17 0 0 1 4.500 5.700a2 2 0 0 1 2-2.200z"/></svg>Gọi</a></div>
          <div class="own__more"><button type="button" class="heart" id="dSave" data-save="" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5 4.2 12.9a5.2 5.2 0 0 1 7.4-7.4l.4.5.4-.5a5.2 5.2 0 0 1 7.4 7.4z"/></svg>Lưu biển</button><button type="button" id="dView" data-view="">Xem chi tiết biển</button></div>
        </div>
        <figure class="poem">
          <figcaption>Thơ theo biển</figcaption>
          <p id="dPoem"></p>
          <div><button type="button" id="dPoemNext">Bài khác</button><button type="button" id="dPoemCopy">Sao chép</button></div>
        </figure>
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
      <div>${SHAPES.map((x) => `<a href="${x.slug}">${x.name}</a>`).join("")}</div>
    </div>
  </section>`,
});

/* ====== BIỂN THEO NĂM SINH ====== */
page({
  slug: BIRTH.slug, name: BIRTH.name, skip: "nam",
  title: "Biển số theo năm sinh: tìm biển 1988, 1995, 1999 | Tiên Phong",
  desc: "Nhập năm sinh để tìm biển số có đủ bốn số của năm hoặc đuôi hai số cuối, như 1989 và 89. Xem giá và biển đang có trong kho.",
  main: `  <section class="lead-in" id="nam">
    <div class="wrap lead-in__in">
      <div>
        ${crumb(BIRTH.name)}
        <h1>Tìm biển số theo năm sinh</h1>
        <p>Nhập năm sinh của bạn, của con hoặc năm cưới. Trang tìm biển có đủ bốn số của năm, rồi đến biển có hai số cuối trùng.</p>
        <form class="search" id="namForm">
          <label class="sr" for="namQ">Năm sinh</label>
          <input id="namQ" name="nam" type="text" inputmode="numeric" autocomplete="off" enterkeyhint="go" maxlength="4" placeholder="Ví dụ: 1995" />
          <button class="btn btn--gold" type="submit">Tìm biển</button>
        </form>
        <p class="lead__error" id="namError" role="alert" hidden>Bạn nhập năm gồm 4 số, ví dụ 1995.</p>
        <div class="chips years" id="namYears" role="group" aria-label="Năm đang có biển trong kho"></div>
      </div>
      <button class="stage" id="stage" type="button" aria-label="Xem biển minh hoạ"></button>
    </div>
  </section>

  <section class="decoded" id="namOut" aria-live="polite">
    <div class="wrap">
      <h2 id="namTitle">Đang tìm biển năm sinh…</h2>
      <p class="decoded__note" id="namNote" hidden></p>
      <details class="bulk" id="namTools" hidden><summary>Tạo ảnh hoặc PDF các biển này</summary><div><button class="btn btn--line" id="namImage" type="button">Tạo ảnh</button><button class="btn btn--line" id="namPdf" type="button">Tạo PDF</button></div></details>
      <div class="fast" id="fast" role="group" aria-label="Lọc nhanh"></div>
      <div class="years__list" id="namList"></div>
      <div class="decoded__btns"><a class="btn btn--zalo" id="namZalo" data-zalo>Nhờ tìm biển theo năm</a></div>
    </div>
  </section>

  <section class="prose">
    <div class="wrap prose__in">
      <article><h2>Biển năm sinh là gì?</h2><p>Là biển có dãy số trùng với một năm đáng nhớ. Biển năm số nên bốn số của năm thường nằm ở cuối, như 619.89 đọc là 6 và 1989, hoặc 519.95 là 5 và 1995.</p><p>Không chỉ năm sinh của chủ xe: nhiều người chọn năm sinh của con, năm cưới hay năm mở cửa hàng.</p></article>
      <article><h2>Mỗi năm có bao nhiêu biển?</h2><p>Mỗi sê ri có đúng 10 biển kết thúc bằng đủ bốn số của một năm, từ 0 đến 9 ở vị trí đầu. Nếu chỉ cần hai số cuối, như 95 cho năm 1995, số biển tăng lên 1.000. Vì vậy biển đủ năm khó tìm hơn hẳn, còn đuôi hai số thì bạn được kén thêm.</p></article>
      <article><h2>Chọn số đứng đầu thế nào?</h2><p>Với biển đủ năm, bạn chỉ còn chọn một số ở đầu. 6 gần với “lộc”, 8 gần với “phát”, 5 gợi “sinh”, 9 là bền lâu. Hãy đọc cả dãy: 819.89 nghe thành “phát, 1989”.</p></article>
      <article><h2>Nên dùng năm dương hay năm âm?</h2><p>Phần lớn mọi người lấy năm dương lịch ghi trên giấy tờ. Nếu bạn sinh đầu năm dương, trước Tết, tuổi âm có thể là năm trước đó; điều này chỉ cần để ý khi bạn xem thêm <a href="${FATE.slug}">biển hợp mệnh</a>.</p></article>
    </div>
    <div class="wrap related">
      <h2>Xem thêm</h2>
      <div><a href="${FATE.slug}">${FATE.name}</a><a href="${DECODE.slug}">${DECODE.name}</a>${SHAPES.filter((x) => x !== BIRTH).map((x) => `<a href="${x.slug}">${x.name}</a>`).join("")}</div>
    </div>
  </section>`,
});

/* ====== BIỂN HỢP MỆNH ====== */
const nums = (list) => list.join(", ");
const years = (m) => Array.from({ length: 61 }, (_, i) => 1950 + i).filter((y) => menhCuaNam(y).menh === m);
page({
  slug: FATE.slug, name: FATE.name, skip: "menh",
  title: "Biển số xe hợp mệnh: tra theo năm sinh | Tiên Phong",
  desc: "Nhập năm sinh để biết mệnh Kim, Mộc, Thuỷ, Hoả hay Thổ, con số hợp, con số nên tránh và các biển số hợp mệnh đang có trong kho.",
  main: `  <section class="lead-in" id="menh">
    <div class="wrap lead-in__in">
      <div>
        ${crumb(FATE.name)}
        <h1>Tìm biển số hợp mệnh</h1>
        <p>Nhập năm sinh âm lịch để biết mệnh, con số nên chọn và những biển hợp đang có trong kho.</p>
        <form class="search" id="menhForm">
          <label class="sr" for="menhQ">Năm sinh âm lịch</label>
          <input id="menhQ" name="nam" type="text" inputmode="numeric" autocomplete="off" enterkeyhint="go" maxlength="4" placeholder="Ví dụ: 1990" />
          <button class="btn btn--gold" type="submit">Xem mệnh</button>
        </form>
        <p class="lead__error" id="menhError" role="alert" hidden>Bạn nhập năm sinh gồm 4 số, ví dụ 1990.</p>
      </div>
      <div class="fates" role="group" aria-label="Hoặc chọn mệnh">
        <p>Đã biết mệnh? Chọn luôn:</p>
        ${MENH.map((m) => `<button type="button" data-menh="${m}" aria-pressed="false"><strong>${m}</strong><small>hợp số ${nums([...soTheoMenh(m).sinh, ...soTheoMenh(m).cung].sort())}</small></button>`).join("")}
      </div>
    </div>
  </section>

  <section class="decoded" id="menhOut" aria-live="polite" hidden>
    <div class="wrap">
      <h2 id="menhTitle"></h2>
      <p class="decoded__note" id="menhNote"></p>
      <ul class="fate-nums" id="menhNums"></ul>
      <div class="decoded__stock">
        <h2 id="menhCount">Đang tìm biển hợp mệnh…</h2>
        <div class="fast" id="fast" role="group" aria-label="Lọc nhanh"></div>
        <div class="list" id="menhList"></div>
        <div class="decoded__btns"><a class="btn btn--line" id="menhAll" hidden></a><a class="btn btn--zalo" id="menhZalo">Nhờ tìm biển hợp mệnh</a></div>
      </div>
    </div>
  </section>

  <section class="prose">
    <div class="wrap">
      <h2>Bảng số hợp theo mệnh</h2>
      <div class="table"><table><thead><tr><th>Mệnh</th><th>Số tương sinh</th><th>Số cùng mệnh</th><th>Số nên tránh</th></tr></thead><tbody>${MENH.map((m) => { const s = soTheoMenh(m); return `<tr><th>${m}</th><td>${nums(s.sinh)} (${SINH[m]})</td><td>${nums(s.cung)}</td><td>${nums(s.tranh)} (${KHAC[m]})</td></tr>`; }).join("")}</tbody></table></div>
      <h2>Năm sinh nào thuộc mệnh nào?</h2>
      <div class="table"><table><thead><tr><th>Mệnh</th><th>Năm sinh âm lịch, từ 1950 đến 2010</th></tr></thead><tbody>${MENH.map((m) => `<tr><th>${m}</th><td>${nums(years(m))}</td></tr>`).join("")}</tbody></table></div>
    </div>
    <div class="wrap prose__in">
      <article><h2>Cách tính biển hợp mệnh</h2><p>Mỗi con số thuộc một hành: ${["Thuỷ", "Thổ", "Mộc", "Kim", "Hoả"].map((h) => `${nums(HANH_SO.flatMap((x, i) => (x === h ? [i] : [])))} thuộc ${h}`).join("; ")}. Trang này coi một biển là hợp mệnh khi có ít nhất ba trong năm số tương sinh hoặc cùng mệnh, và không có số khắc mệnh.</p></article>
      <article><h2>Vì sao nơi khác tính khác?</h2><p>Có nhiều cách xếp con số vào ngũ hành. Chúng tôi dùng cách xếp cửu cung thường gặp khi chọn biển số; riêng số 0 có nơi xếp vào Thổ thay vì Thuỷ. Nếu bạn có thầy riêng, cứ gửi các số thầy dặn, chúng tôi tìm theo.</p></article>
      <article><h2>Có nên chọn biển theo mệnh?</h2><p>Đây là quan niệm dân gian, để bạn thêm yên tâm và vui khi cầm lái. Hãy chọn biển bạn thấy dễ nhớ và vừa ngân sách trước, rồi dùng mệnh để cân nhắc giữa vài biển cùng thích.</p></article>
    </div>
    <div class="wrap related">
      <h2>Xem thêm</h2>
      <div><a href="${DECODE.slug}">${DECODE.name}</a>${SHAPES.map((x) => `<a href="${x.slug}">${x.name}</a>`).join("")}</div>
    </div>
  </section>`,
});

/* ====== TRA CỨU PHẠT NGUỘI ====== */
page({
  slug: FINE.slug, name: FINE.name, skip: "tra",
  title: "Tra cứu phạt nguội ô tô, xe máy ở kênh chính thức | Tiên Phong",
  desc: "Nhập biển số rồi mở đúng kênh tra cứu phạt nguội chính thức: VNeTraffic, trang Cục CSGT, Cục Đăng kiểm. Kèm cách nộp phạt và tránh lừa đảo.",
  main: `  <section class="lead-in">
    <div class="wrap lead-in__in">
      <div>
        ${crumb(FINE.name)}
        <h1>Tra cứu phạt nguội</h1>
        <p>Nhập biển số, chúng tôi chuẩn bị sẵn và đưa bạn đến đúng kênh chính thức. Kết quả do cơ quan nhà nước trả về, website này không lưu biển số của bạn.</p>
        <form class="search" id="fineForm">
          <label class="sr" for="fineQ">Biển số xe</label>
          <input id="fineQ" name="bien" type="search" autocomplete="off" autocapitalize="characters" spellcheck="false" enterkeyhint="go" maxlength="16" placeholder="Ví dụ: 30K-686.79" />
          <button class="btn btn--gold" type="submit">Tra cứu</button>
        </form>
        <p class="lead__error" id="fineError" role="alert" hidden>Bạn nhập đủ cả biển, ví dụ 30K-686.79 hoặc 29-K1 666.68.</p>
      </div>
      <div class="stage" id="stage"></div>
    </div>
  </section>

  <section class="decoded" id="tra">
    <div class="wrap">
      <h2 id="fineTitle">Tra phạt nguội ở đâu?</h2>
      <p class="fine__code"><span id="fineCode">Các kênh dưới đây đều miễn phí.</span> <button class="btn btn--line" type="button" id="fineCopy" hidden>Sao chép</button></p>
      <div class="fine">
        <article>
          <h3>Ứng dụng VNeTraffic</h3>
          <p>Cách nhanh nhất trên điện thoại. Đăng nhập bằng tài khoản định danh mức 2, mục tra cứu vi phạm, nhập biển số.</p>
          <div><a class="btn btn--gold" id="getAndroid" data-official href="https://play.google.com/store/apps/details?id=com.ots.c08.vnetraffic&amp;hl=vi" target="_blank" rel="noopener">Mở trên Google Play</a><a class="btn btn--gold" id="getIos" data-official href="https://apps.apple.com/vn/app/vnetraffic/id6475181815" target="_blank" rel="noopener">Mở trên App Store</a></div>
        </article>
        <article>
          <h3>Trang của Cục CSGT</h3>
          <p>Chọn loại xe, dán biển số rồi bấm tra cứu. Trang sẽ yêu cầu bạn xác thực qua VNeTraffic trước khi xem kết quả.</p>
          <div><a class="btn btn--line" data-official href="https://csgt.bocongan.gov.vn/tra-cuu-phat-nguoi" target="_blank" rel="noopener">Mở trang Cục CSGT</a></div>
        </article>
        <article id="fineCar">
          <h3>Trang của Cục Đăng kiểm</h3>
          <p>Dành cho ô tô, dùng số tem đăng kiểm. Trang cho biết xe có đang bị cảnh báo do chưa xử lý vi phạm hay không.</p>
          <div><a class="btn btn--line" data-official href="https://app.vr.org.vn/ptpublic/ThongtinptPublic.aspx" target="_blank" rel="noopener">Mở trang Đăng kiểm</a></div>
        </article>
      </div>
    </div>
  </section>

  <section class="prose">
    <div class="wrap prose__in">
      <article><h2>Xe có vi phạm thì làm gì?</h2><p>Xem đơn vị giải quyết và số điện thoại ghi trong kết quả rồi liên hệ để được hướng dẫn. Khi đã có quyết định xử phạt, bạn nộp tiền trong 10 ngày kể từ ngày nhận quyết định, trừ khi quyết định ghi thời hạn dài hơn. Nộp chậm bị tính thêm 0,05% mỗi ngày trên số tiền chưa nộp.</p></article>
      <article><h2>Nộp phạt trên mạng</h2><p>Mở <a href="https://dichvucong.gov.vn/" target="_blank" rel="noopener">Cổng Dịch vụ công Quốc gia</a>, đăng nhập bằng VNeID, chọn Thanh toán trực tuyến, rồi mục nộp phạt vi phạm giao thông. Bạn cần số quyết định hoặc số biên bản.</p></article>
      <article><h2>Tránh tin nhắn lừa đảo</h2><p>Cục CSGT khuyến cáo không bấm đường link trong tin nhắn báo phạt nguội. Hãy tự mở ứng dụng VNeTraffic để kiểm tra, và không đưa mật khẩu, mã OTP hay thông tin thẻ cho bất kỳ ai.</p></article>
      <article><h2>Vì sao không hiện kết quả ngay tại đây?</h2><p>Hệ thống của Cục CSGT chỉ cho xem kết quả sau khi xác thực danh tính. Website tư nhân không có quyền truy cập trực tiếp, nên chúng tôi dẫn bạn tới nguồn gốc thay vì đưa kết quả có thể sai hoặc cũ.</p></article>
      <article><h2>Vừa vi phạm, bao lâu thì có thông báo?</h2><p>Cơ quan công an có 10 ngày kể từ ngày phát hiện để xác minh, gửi thông báo và cập nhật lên hệ thống. Tra chưa thấy hôm nay chưa chắc là không có, bạn nên kiểm tra lại sau đó.</p></article>
      <article><h2>Sắp mua bán xe?</h2><p>Nên tra phạt nguội trước khi đặt cọc hoặc sang tên để tránh vướng lúc đăng kiểm và làm thủ tục. Xem thêm bài <a href="mua-ban-xe-kem-bien-so-trung-dau-gia">mua bán xe kèm biển trúng đấu giá</a>.</p></article>
    </div>
    <div class="wrap"><p class="post__note">Thông tin tổng hợp tính đến ngày ${UPDATED.split("-").reverse().join("/")} từ hướng dẫn của cơ quan công an trên báo chí, có thể thay đổi. Tiên Phong không thu phí và không xử lý phạt nguội thay bạn.</p></div>
    <div class="wrap related">
      <h2>Xem thêm</h2>
      <div><a href="${DECODE.slug}">${DECODE.name}</a><a href="${FATE.slug}">${FATE.name}</a><a href="bien-so-dinh-danh">Biển số định danh là gì</a><a href="mau-bien-so-xe">Ý nghĩa màu biển số xe</a></div>
    </div>
  </section>`,
});

/* ====== HỒ SƠ CẦN CHUẨN BỊ ====== */
// Cả ba danh sách nằm sẵn trong trang; script.js chỉ hiện danh sách khách chọn
const money = (n) => (n >= 1e6 ? `${(n / 1e6).toLocaleString("vi-VN")} triệu đồng` : `${n.toLocaleString("vi-VN")} đồng`);
page({
  ...DOCS, skip: "hoso",
  main: `  <section class="lead-in">
    <div class="wrap lead-in__in">
      <div>
        ${crumb(DOCS.name)}
        <h1>Hồ sơ cần chuẩn bị khi mua biển số</h1>
        <p>Chọn người đứng tên biển để xem đúng giấy tờ cần gửi. Có tờ nào thì đánh dấu tờ đó, trang này nhớ giúp bạn trên máy đang dùng.</p>
      </div>
      <div class="fates" id="docWho" role="group" aria-label="Người đứng tên biển">
        <p>Ai đứng tên biển?</p>
        ${BUYERS.map(([id, , short, list], i) => `<button type="button" data-who="${id}" aria-pressed="${!i}"><strong>${short}</strong><small>${list.length} giấy tờ</small></button>`).join("")}
      </div>
    </div>
  </section>

  <section class="decoded docs" id="hoso">
    <div class="wrap docs__in">
      <div>
${BUYERS.map(([id, name, , list]) => `        <section data-docs="${id}"><h2>${name}</h2><ul class="ticks">${list.map((x) => `<li><label><input type="checkbox" /><span>${x}</span></label></li>`).join("")}</ul></section>`).join("\n")}
        <p class="docs__count" id="docCount" role="status"></p>
        <div class="decoded__btns"><a class="btn btn--zalo" id="docZalo" data-zalo>Nhắn Zalo về hồ sơ</a><button class="btn btn--line" id="docCopy" type="button">Sao chép danh sách</button></div>
      </div>
      <aside class="docs__note">
        <h2>Chụp thế nào cho đạt?</h2>
        <ul><li>Chụp đủ bốn góc, chữ đọc rõ, không mờ, không loá sáng.</li><li>Căn cước chụp cả mặt trước và mặt sau.</li><li>VNeID chụp màn hình phần căn cước điện tử.</li></ul>
        <h2>Gửi cho ai?</h2>
        <p>Chỉ gửi giấy tờ qua hai số của Tiên Phong là <a href="tel:0396298999">0396.298.999</a> và <a href="tel:0852265555">085.226.5555</a>. Số khác nhắn đòi giấy tờ, bạn gọi lại hai số này để kiểm tra.</p>
        <p><a href="${GUIDES[0].slug}">Xem chín bước giao dịch</a></p>
      </aside>
    </div>
  </section>

  <section class="prose">
    <div class="wrap" id="lenxe">
      <h2>Đăng ký biển lên xe của bạn</h2>
      <p>Đây là bước cuối, bạn tự làm sau khi biển đã về định danh của mình. Giấy tờ và lệ phí tuỳ loại xe và nơi bạn ở.</p>
      <form class="bids__form docs__form" id="carForm">
        <label>Loại xe<select id="carKind">${FEES.map(([name, a, b]) => `<option data-fee="${money(a)}|${money(b)}">${name}</option>`).join("")}</select></label>
        <label>Tình trạng xe<select id="carFrom">${CARS.map(([id, name]) => `<option value="${id}">${name}</option>`).join("")}</select></label>
        <label>Nơi ở hoặc trụ sở<select id="carAt"><option value="">Chọn tỉnh, thành phố</option>${Object.keys(PROVINCES).sort((a, b) => a.localeCompare(b, "vi")).map((x) => `<option>${x}</option>`).join("")}</select></label>
      </form>
      <p class="docs__fee" id="carFee" role="status" hidden></p>
${CARS.map(([id, name, list]) => `      <div data-car="${id}"><h3>${name}</h3><ul>${list.map((x) => `<li>${x}</li>`).join("")}</ul></div>`).join("\n")}
      <h3>Cách làm</h3>
      <ul class="docs__how">
        <li><b>Nộp ở đâu:</b> Phòng Cảnh sát giao thông hoặc công an cấp xã được giao đăng ký xe, trong tỉnh, thành phố nơi bạn cư trú hoặc công ty đặt trụ sở.</li>
        <li><b>Khi khai:</b> đề nghị dùng số biển đang được giữ cho bạn. Xe phải đứng tên bạn và chưa có biển.</li>
        <li><b>Mang xe đi cùng:</b> cán bộ cần kiểm tra xe. Riêng xe mới đăng ký trực tuyến toàn trình trên VNeID hoặc Cổng dịch vụ công thì không phải mang xe.</li>
        <li><b>Giấy đã có dữ liệu điện tử:</b> hoá đơn, lệ phí trước bạ, nguồn gốc xe thường không cần bản giấy.</li>
      </ul>
      <h3>Lệ phí đăng ký và cấp biển</h3>
      <div class="table"><table><thead><tr><th>Loại xe</th><th>Hà Nội, TP HCM</th><th>Nơi khác</th></tr></thead><tbody>${FEES.map(([name, a, b]) => `<tr><th>${name}</th><td>${money(a)}</td><td>${money(b)}</td></tr>`).join("")}</tbody></table></div>
      <p class="post__note">Đặc khu thuộc Hà Nội, TP HCM tính theo cột Nơi khác. Giá xe máy là giá tính lệ phí trước bạ. Chưa gồm lệ phí trước bạ.</p>
    </div>
    <div class="wrap">
      <h2>Căn cứ pháp lý</h2>
      <ul>${LEGAL.map((x) => `<li>${x}</li>`).join("")}</ul>
      <p class="post__note">Tổng hợp theo quy định tính đến ngày ${DOCS.date.split("-").reverse().join("/")}, để bạn tham khảo. Nơi làm thủ tục có thể yêu cầu thêm giấy tờ, bạn nên gọi hỏi trước khi đi.</p>
    </div>
    <div class="wrap related">
      <h2>Xem thêm</h2>
      <div><a href="${GUIDES[0].slug}">Quy trình giao dịch</a><a href="bien-so-dinh-danh">Biển số định danh là gì</a><a href="mua-ban-xe-kem-bien-so-trung-dau-gia">Mua bán xe kèm biển trúng đấu giá</a><a href="./#kho">Kho biển số</a></div>
    </div>
  </section>`,
});

/* ====== BÀI VIẾT ====== */
const org = { "@type": "Organization", name: "Biển số đẹp Tiên Phong", url: SITE, logo: { "@type": "ImageObject", url: `${SITE}assets/logo.webp` } };
/* ====== GIỚI THIỆU, ĐẤU GIÁ HỘ ====== */
const photo = (src, w, h, alt) => `<img src="assets/${src}" width="${w}" height="${h}" loading="lazy" alt="${alt}" />`;
const facts = [["Tên công ty", C.name], ["Địa chỉ", C.address && `${C.address}${C.map ? ` (${link(C.map, "chỉ đường")})` : ""}`], ["Mã số thuế", C.taxCode], ["Giờ làm việc", C.hours],
  ["Điện thoại, Zalo", '<a href="tel:0396298999">0396.298.999</a>, <a href="tel:0852265555">085.226.5555</a>'], ["Email", C.email && `<a href="mailto:${C.email}">${C.email}</a>`],
  ["Kênh chính thức", [C.facebook && link(C.facebook, "Facebook"), C.tiktok && link(C.tiktok, "TikTok")].filter(Boolean).join(", ")]].filter(([, v]) => v);
page({
  ...ABOUT, skip: "gioithieu",
  ld: [{ "@context": "https://schema.org", "@type": "AboutPage", name: ABOUT.title, url: SITE + ABOUT.slug, inLanguage: "vi" }],
  main: `  <section class="lead-in">
    <div class="wrap lead-in__in">
      <div>
        ${crumb(ABOUT.name)}
        <h1>Tiên Phong, kho biển số đẹp cho ô tô và xe máy</h1>
        <p>Chúng tôi giúp bạn chọn biển đẹp vừa ngân sách, rồi lo hồ sơ cho đến khi biển về định danh của bạn.</p>
        <p class="chips"><a class="btn btn--gold" href="./#kho">Xem kho biển</a><a class="btn btn--line" href="${BID.slug}">Đấu giá hộ</a></p>
      </div>
      <figure class="about__photo">${photo("nhom.webp", 900, 645, "Đội ngũ Tiên Phong tại văn phòng").replace(' loading="lazy"', "")}</figure>
    </div>
  </section>

  <section class="prose" id="gioithieu">
    <div class="wrap">
      <h2>Cam kết với khách hàng</h2>
      <ol class="promises">${PROMISES.map(([h, t]) => `<li><h3>${h}</h3><p>${t}</p></li>`).join("")}</ol>
    </div>
    <div class="wrap">
      <h2>Chúng tôi làm gì?</h2>
      <div class="prose__in">
        <article><h3>Bán biển có sẵn</h3><p>Kho gồm biển ô tô, xe máy và biển vàng, có giá và ý nghĩa từng con số. Bạn lọc được theo tỉnh thành, ngân sách, mệnh hay số nút. <a href="./#kho">Xem kho biển</a></p></article>
        <article><h3>Tìm biển và đấu giá hộ</h3><p>Chưa có biển ưng ý, bạn gửi con số và ngân sách. Chúng tôi tìm giúp hoặc vào phòng đấu giá giúp bạn. <a href="${BID.slug}">Xem cách đấu giá hộ</a></p></article>
        <article><h3>Làm thủ tục</h3><p>Chúng tôi chuẩn bị hồ sơ, ký công chứng, sang tên và thu hồi đăng ký theo đúng quy định. <a href="${GUIDES[0].slug}">Xem chín bước giao dịch</a></p></article>
      </div>
    </div>
    <div class="wrap about__shots">
      ${photo("doi.webp", 720, 560, "Đội ngũ Tiên Phong trước bảng trưng bày biển số")}
      ${photo("giao2.webp", 1000, 800, "Tiên Phong bàn giao xe gắn biển 99B-339.93 cho khách")}
      ${photo("giao3.webp", 900, 720, "Tiên Phong trao biển 99B-338.99 cho khách")}
    </div>
    <div class="wrap">
      <h2>Thông tin liên hệ</h2>
      <dl class="about__facts">${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
    </div>
  </section>`,
});

{
  const day = BID.date.split("-").reverse().join("/");
  const parts = [...BID.body, ["Căn cứ pháp lý", `<ul>${BID.legal.map((x) => `<li>${x}</li>`).join("")}</ul><p class="post__note">Nội dung tổng hợp theo quy định tính đến ngày ${day}, để bạn tham khảo. Mỗi phiên có quy chế riêng, chúng tôi kiểm tra lại trước khi đăng ký cho bạn.</p>`]];
  page({
    ...BID, skip: "bai",
    ld: [{ "@context": "https://schema.org", "@type": "Service", name: BID.h1, description: BID.desc, areaServed: "VN", url: SITE + BID.slug, provider: org }],
    main: `  <section class="lead-in">
    <div class="wrap lead-in__in">
      <div>
        ${crumb(BID.name)}
        <h1>${BID.h1}</h1>
        <p>${BID.lead}</p>
        <form class="search" id="bidForm">
          <label class="sr" for="bidQ">Con số bạn muốn đấu giá</label>
          <input id="bidQ" type="text" autocomplete="off" enterkeyhint="next" maxlength="45" placeholder="Ví dụ: 99A đuôi 68" />
          <button class="btn btn--gold" type="submit">Gửi yêu cầu</button>
        </form>
        <p class="lead__error" id="bidError" role="alert" hidden>Bạn nhập con số hoặc đuôi số muốn tìm.</p>
        <p class="chips"><a class="btn btn--line" href="${SOON.slug}">Xem biển sắp đấu giá</a></p>
      </div>
      ${art({ car: "99A-123.45" })}
    </div>
  </section>

  <section class="prose post" id="bai">
    <div class="wrap post__in">
      <article>
${parts.map(([h, html], i) => `        <h2 id="muc-${i + 1}">${h}</h2>\n        ${html}`).join("\n")}
      </article>
      <aside>
        <nav aria-labelledby="mucluc"><b id="mucluc">Trong trang này</b><ol>${parts.map(([h], i) => `<li><a href="#muc-${i + 1}">${h}</a></li>`).join("")}</ol></nav>
        <div class="post__ask"><b>Đã có con số trong đầu?</b><p>Nhắn Zalo, chúng tôi kiểm tra biển đó có sắp đấu giá không.</p><a class="btn btn--zalo" data-zalo>Chat Zalo</a></div>
      </aside>
    </div>
    <div class="wrap">
      <h2>Đọc thêm</h2>
      <div class="posts">${["dau-gia-bien-so-xe", GUIDES[0].slug, "bien-so-dinh-danh"].map((s) => post(ARTICLES.find((x) => x.slug === s))).join("")}</div>
    </div>
  </section>`,
  });
}

/* ====== BIỂN SẮP ĐẤU GIÁ ====== */
// Danh sách do dau-gia.js điền, lấy từ thư mục dau-gia/ (tools/build-auction.mjs)
page({
  ...SOON, skip: "dg", js: "dau-gia.js", parent: BID,
  main: `  <section class="lead-in lead-in--slim">
    <div class="wrap">
      ${crumb(SOON.name, BID)}
      <h1>Biển số sắp đấu giá</h1>
      <p>Danh sách do Bộ Công an công bố, cập nhật mỗi ngày. Bạn chọn số, Tiên Phong đấu giá hộ trên tài khoản của bạn.</p>
    </div>
  </section>

  <section class="bids" id="dg">
    <div class="wrap">
      <p id="dgWait" role="status">Đang tải lịch đấu giá…</p>
      <div class="notice" id="dgNone" hidden>
        <h2>Đang chờ danh sách phiên mới</h2>
        <p>Phiên trước đã đấu xong. Danh sách mới thường có trước ngày đấu khoảng một tháng và sẽ tự hiện ở đây.</p>
        <a class="btn btn--gold" href="#datso">Gửi trước số bạn thích</a>
        <a class="btn btn--line" href="./#kho">Xem biển có sẵn</a>
        <div id="dgStock"><h3>Biển trong kho, không phải chờ đấu</h3><div class="list" id="dgStockList">${'<div class="item item--wait"></div>'.repeat(8)}</div></div>
      </div>
      <div id="dgBox" hidden>
        <div class="chips bids__plans" id="dgPlans" role="group" aria-label="Chọn phiên hoặc ngày đấu"></div>
        <dl class="bids__info" id="dgInfo"></dl>
        <p class="bids__vip" id="dgVip"></p>
        <form class="bids__form" id="dgForm" role="search">
          <label>Số cần tìm<input id="dgQ" type="search" autocomplete="off" autocapitalize="characters" spellcheck="false" enterkeyhint="search" maxlength="40" placeholder="Ví dụ: 888, đuôi 68" /></label>
          <label>Loại xe<select id="dgXe"></select></label>
          <label>Màu biển<select id="dgMau"><option value=""></option><option value="trang"></option><option value="vang"></option></select></label>
          <label>Tỉnh thành<select id="dgTinh"><option value="">Tất cả tỉnh thành</option></select></label>
          <label>Dạng số<select id="dgDang"></select></label>
        </form>
        <p class="bids__count" id="dgCount" role="status"></p>
        <div class="list" id="dgList"></div>
        <button class="btn btn--line more" id="dgMore" type="button" hidden></button>
        <p class="post__note">Nguồn: <a id="dgSource" href="https://bocongan.gov.vn/" target="_blank" rel="noopener">thông báo đấu giá trên Cổng thông tin Bộ Công an</a>. Đây là biển đưa ra đấu giá công khai, không phải biển trong kho của Tiên Phong. Chúng tôi kiểm tra lại với đơn vị tổ chức trước khi đăng ký cho bạn.</p>
      </div>
    </div>
  </section>

  <section class="prose">
    <div class="wrap bids__ask" id="datso">
      <h2>Chưa thấy số bạn thích?</h2>
      <p>Gửi con số hoặc đuôi số, chúng tôi tìm ở các phiên sau và trong kho.</p>
      <form class="search" id="bidForm">
        <label class="sr" for="bidQ">Con số bạn muốn đấu giá</label>
        <input id="bidQ" type="text" autocomplete="off" enterkeyhint="next" maxlength="45" placeholder="Ví dụ: 99A đuôi 68" />
        <button class="btn btn--gold" type="submit">Gửi yêu cầu</button>
      </form>
      <p class="lead__error" id="bidError" role="alert" hidden>Bạn nhập con số hoặc đuôi số muốn tìm.</p>
    </div>
    <div class="wrap prose__in">
      <article><h2>Nhờ đấu giá hộ thế nào?</h2><p>Bấm “Nhờ đấu giá hộ” ở biển bạn thích để gửi số biển qua Zalo. Phí dịch vụ từ 5 triệu với ô tô, từ 2 triệu với xe máy, tuỳ biển. Hai bên chốt phí và giá cao nhất trước khi đăng ký. Biển trúng đứng tên bạn. <a href="${BID.slug}">Xem sáu bước và chi phí</a></p></article>
      <article><h2>Lịch đấu được công bố thế nào?</h2><p>Bộ Công an công bố danh sách cả phiên trước khoảng một tháng, sau đó đăng lịch từng ngày trước 3 đến 7 ngày. Biển chưa xếp ngày vẫn có thể gửi trước, chúng tôi theo dõi lịch và báo bạn.</p></article>
      <article><h2>Vì sao cần gửi sớm?</h2><p>Tiền hồ sơ và tiền đặt trước phải nộp trước ngày đấu khoảng hai ngày. Quá hạn đó thì không đăng ký được nữa, nên trang này cũng ẩn phiên đã hết hạn.</p></article>
      <article><h2>Phải nộp những khoản nào?</h2><p>Mỗi biển ô tô nộp 40 triệu tiền đặt trước và 100.000 đ tiền hồ sơ, mỗi biển xe máy nộp 5 triệu và 50.000 đ. Biển VIP đấu lại sau lần thứ hai phải đặt trước 500 triệu với ô tô, 50 triệu với xe máy. Tiền đặt trước được trừ vào tiền trúng, không trúng thì được hoàn lại.</p></article>
      <article><h2>Giá khởi điểm có phải giá mua được?</h2><p>Không. Giá cuối cùng tuỳ vào số người cùng thích biển đó, biển càng đẹp thường càng nhiều người trả. Không ai chắc trúng.</p></article>
      <article><h2>Cần biển ngay?</h2><p>Biển trong <a href="./#kho">kho chính chủ của Tiên Phong</a> có giá ghi sẵn, không phải chờ lịch đấu và không phải cạnh tranh với người khác.</p></article>
    </div>
    <div class="wrap related">
      <h2>Xem thêm</h2>
      <div><a href="${BID.slug}">${BID.name}</a><a href="dau-gia-bien-so-xe">Cách tham gia đấu giá</a><a href="${DECODE.slug}">${DECODE.name}</a><a href="${FATE.slug}">${FATE.name}</a></div>
    </div>
  </section>`,
});

// Khung biển trong kho ở giữa bài, lấy theo trang đầu tiên trong links của bài; script.js điền biển và giá
const inPost = (a) => { const x = PAGES.find((y) => y.slug === a.links[0]); return `<aside class="inpost" id="postStock" data-stock="${x.scope}" aria-label="Biển đang có trong kho"><b>${x.name} đang có trong kho</b><div class="list">${'<div class="item item--wait"></div>'.repeat(4)}</div><a href="${x.slug}">Xem tất cả ${x.name.replace(/^./, (c) => c.toLowerCase())}</a></aside>`; };
for (const a of ARTICLES) {
  const date = a.date || UPDATED, day = date.split("-").reverse().join("/");
  const others = ARTICLES.filter((x) => x !== a);
  const at = ARTICLES.indexOf(a);
  const next = [...others.slice(at), ...others.slice(0, at)].slice(0, 3);
  const sources = a.sources ? `<p class="post__note">Nguồn tham khảo: ${a.sources.map(([name, url]) => `<a href="${url}" target="_blank" rel="noopener nofollow">${name}</a>`).join(", ")}.</p>` : "";
  const parts = a.legal ? [...a.body, ["Căn cứ pháp lý", `<ul>${a.legal.map((x) => `<li>${x}</li>`).join("")}</ul><p class="post__note">Nội dung tổng hợp theo quy định tính đến ngày ${day}, để bạn tham khảo. Quy định có thể thay đổi, hãy hỏi cơ quan đăng ký xe nơi bạn làm thủ tục trước khi quyết định.</p>${sources}`]] : a.body;
  page({
    ...a, skip: "bai", parent: BLOG,
    ld: [{ "@context": "https://schema.org", "@type": "Article", headline: a.h1, description: a.desc, inLanguage: "vi", datePublished: date, dateModified: date, image: `${SITE}assets/og-image.jpg`, author: org, publisher: org, mainEntityOfPage: SITE + a.slug }],
    main: `  <section class="lead-in">
    <div class="wrap lead-in__in">
      <div>
        ${crumb(a.name, BLOG)}
        <h1>${a.h1}</h1>
        <p>${a.lead}</p>
        <p class="post__date">Tiên Phong, cập nhật <time datetime="${date}">${day}</time></p>
      </div>
      ${art(a)}
    </div>
  </section>

  <section class="prose post" id="bai">
    <div class="wrap post__in">
      <article>
${parts.map(([h, html], i) => `        <h2 id="muc-${i + 1}">${h}</h2>\n        ${html}${i === Math.min(1, parts.length - 1) ? `\n        ${inPost(a)}` : ""}`).join("\n")}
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
  title: "Cẩm nang chọn và mua bán biển số xe đẹp | Tiên Phong",
  desc: "Các dạng biển đẹp, ký hiệu tỉnh thành, biển số định danh, đấu giá và sang tên xe kèm biển: viết ngắn gọn, có căn cứ rõ ràng.",
  main: `  <section class="lead-in lead-in--slim">
    <div class="wrap">
      ${crumb(BLOG.name)}
      <h1>Cẩm nang biển số</h1>
      <p>Từ cách nhận biết biển đẹp đến đấu giá, giữ biển và sang tên xe.</p>
    </div>
  </section>

  <section class="prose" id="bai">
    <div class="wrap posts posts--all">${ARTICLES.map((a) => post(a, "h2")).join("")}</div>
  </section>`,
});

// Trang mở nhiều biển bằng một link (bo-bien?ds=...) và so sánh; nội dung do script.js điền
page({
  slug: "bo-bien", name: "Bộ biển đã chọn", skip: "bo", hidden: true,
  title: "Các biển số đã chọn cho bạn | Tiên Phong", desc: "Xem giá, ý nghĩa và so sánh các biển số đẹp đã chọn tại Tiên Phong.",
  main: `  <section class="lead-in lead-in--slim">
    <div class="wrap">
      ${crumb("Bộ biển đã chọn")}
      <h1>Các biển đã chọn cho bạn</h1>
      <p id="setNote" role="status">Đang tải các biển…</p>
      <div class="set__btns" id="setBtns" hidden>
        <a class="btn btn--zalo" id="setZalo">Hỏi các biển này qua Zalo</a>
        <button class="btn btn--line" id="setCopy" type="button">Sao chép link</button>
        <button class="btn btn--line" id="setImage" type="button">Tạo ảnh</button>
        <button class="btn btn--line" id="setPdf" type="button">Tạo PDF</button>
        <button class="btn btn--line" id="setSave" type="button">Lưu các biển này</button>
      </div>
      <div class="set__btns" id="setEmpty" hidden><a class="btn btn--gold" href="./#kho">Xem kho biển số</a></div>
    </div>
  </section>

  <section class="set" id="bo">
    <div class="wrap">
      <div class="list" id="setList"></div>
      <div id="setAlt" hidden>
        <h2>Gợi ý thay cho biển không còn</h2>
        <div class="list" id="setAltList"></div>
      </div>
      <div id="compare" hidden>
        <h2>So sánh biển</h2>
        <div class="compare__pick" id="comparePick" role="group" aria-label="Chọn biển để so sánh" hidden></div>
        <table class="compare" id="compareTable" role="table" aria-label="So sánh biển"></table>
      </div>
    </div>
  </section>`,
});

// Link của biển đã gỡ: script.js gợi ý biển gần giống. Trang 404 phục vụ link /bien/..., trang kia phục vụ link #plate=... cũ
const lost = (h1, note) => `  <section class="lead-in lead-in--slim" id="loi">
    <div class="wrap">
      <h1 id="altTitle">${h1}</h1>
      <p id="altNote" role="status">${note}</p>
      <div class="decoded__btns"><a class="btn btn--zalo" id="altZalo" data-zalo>Nhờ tìm biển qua Zalo</a><a class="btn btn--line" href="./#kho">Xem cả kho biển</a></div>
    </div>
  </section>

  <section class="set" id="altStock" hidden>
    <div class="wrap">
      <h2>Biển gần giống đang có</h2>
      <div class="list" id="altList"></div>
    </div>
  </section>`;
page({
  slug: "404", name: "Không tìm thấy trang", skip: "loi", base: "/", hidden: true, attr: ` data-lost="1"`,
  title: "Không tìm thấy trang | Tiên Phong", desc: "Trang bạn tìm không còn hoặc đã đổi địa chỉ.",
  main: lost("Không tìm thấy trang này", "Địa chỉ có thể đã đổi, hoặc biển số đã được gỡ khỏi kho."),
});
page({
  slug: "bien-thay-the", name: "Biển thay thế", skip: "loi", hidden: true, attr: ` data-lost="1"`,
  title: "Biển thay thế | Tiên Phong", desc: "Gợi ý các biển gần giống với biển không còn trong kho.",
  main: lost("Tìm biển thay thế", "Biển bạn tìm có thể đã được gỡ khỏi kho. Bạn xem cả kho hoặc nhắn Zalo để chúng tôi tìm giúp."),
});

const urls = ["", ABOUT.slug, BID.slug, SOON.slug, DOCS.slug, ...PAGES.map((p) => p.slug), BIRTH.slug, DECODE.slug, FATE.slug, FINE.slug, BLOG.slug, ...ARTICLES.map((a) => a.slug)];
writeFileSync(new URL("sitemap.xml", root), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${SITE}${u}</loc></url>`).join("\n")}\n</urlset>\n`);
writeFileSync(new URL("robots.txt", root), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}sitemap.xml\nSitemap: ${SITE}sitemap-bien.xml\n`);
console.log(`Đã tạo ${urls.length - 1} trang, sitemap.xml và robots.txt`);
