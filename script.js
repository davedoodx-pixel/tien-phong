/* TIÊN PHONG – giao diện website. Phần đọc kho biển nằm trong kho.js. */
"use strict";

/* ====== CẤU HÌNH ====== */
const ZALO_URL = "https://zalo.me/0396298999";

// Dán link Apps Script (…/exec) vào đây để lưu thông tin khách và thống kê vào Google Sheet.
// Xem hướng dẫn trong google-apps-script/tien-phong.gs.
// Để trống: biểu mẫu soạn sẵn tin nhắn và mở Zalo cho khách gửi, không có thống kê.
const LEAD_ENDPOINT = "";
// Gửi biểu mẫu về email: vào web3forms.com, nhập email nhận tin, rồi dán Access Key được gửi về vào đây.
// Mã này được phép để công khai. Để trống thì biểu mẫu mở Zalo với tin nhắn soạn sẵn.
const LEAD_KEY = "233643c0-1696-447c-b47a-6474c5248166";

const PAGE_SIZE = matchMedia("(min-width:961px)").matches ? 36 : 24;

/* ====== TIỆN ÍCH ====== */
const $ = (id) => document.getElementById(id);
function toast(text) {
  const el = $("toast");
  el.textContent = text;
  // Đưa thông báo lên trên cả khung chi tiết đang mở
  if (el.showPopover) { if (el.matches(":popover-open")) el.hidePopover(); el.showPopover(); }
  el.classList.add("on");
  clearTimeout(toast.t);
  toast.t = setTimeout(() => el.classList.remove("on"), 3500);
}

async function copy(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

// Link gửi cho khách: khi dán vào Zalo, Facebook sẽ hiện đúng ảnh tấm biển
const plateLink = (plate) => new URL(`bien/${plateSlug(plate)}`, document.baseURI).href;

/* ====== ZALO ====== */
// Zalo không phải lúc nào cũng nhận nội dung điền sẵn, nên ta sao chép tin nhắn
// để khách dán vào khung chat.
const plateMessage = (p) =>
  `Mình quan tâm biển ${p.plate}${p.price ? ` (${priceText(p)})` : ""}. Nhờ Tiên Phong tư vấn giúp ạ.`;
const zaloLink = (msg) => `${ZALO_URL}?text=${encodeURIComponent(msg)}`;

function setZalo(a, msg) {
  a.href = zaloLink(msg);
  a.target = "_blank";
  a.rel = "noopener";
  a.dataset.msg = msg;
}

document.addEventListener("click", (e) => {
  const a = e.target.closest("a[data-msg]");
  if (a) copy(a.dataset.msg).then((ok) => ok && toast("Đã sao chép tin nhắn. Bạn dán vào khung chat Zalo nhé."));
});

/* ====== BIỂN ĐÃ LƯU ====== */
// Danh sách nằm trong máy của khách, không gửi đi đâu cho tới khi khách bấm Zalo
const SAVED_KEY = "tienphong.bien-da-luu";
let saved = readSaved();
function readSaved() {
  try {
    const list = JSON.parse(localStorage.getItem(SAVED_KEY));
    return Array.isArray(list) ? list.filter((x) => typeof x === "string") : [];
  } catch { return []; }
}
const savedPlates = () => saved.map((s) => DATA.find((p) => p.plate === s)).filter(Boolean);

function toggleSaved(plate) {
  saved = readSaved(); // có thể vừa đổi ở thẻ trình duyệt khác
  const add = !saved.includes(plate);
  saved = add ? [...saved, plate] : saved.filter((s) => s !== plate);
  try { localStorage.setItem(SAVED_KEY, JSON.stringify(saved)); } catch { /* chế độ riêng tư: chỉ nhớ tới khi đóng trang */ }
  renderSaved();
  return add;
}

function renderSaved() {
  const list = savedPlates();
  $("savedCount").textContent = list.length;
  $("savedCount").hidden = !list.length;
  $("savedOpen").setAttribute("aria-label", `Biển đã lưu: ${list.length}`);
  document.querySelectorAll("[data-save]").forEach((b) => b.setAttribute("aria-pressed", saved.includes(b.dataset.save)));
  const on = saved.includes($("mSave").dataset.save);
  $("mSave").lastElementChild.textContent = on ? "Đã lưu" : "Lưu biển";
  if ($("pSave")) $("pSave").lastElementChild.textContent = saved.includes(ownPlate) ? "Đã lưu" : "Lưu biển";

  const gone = DATA.length ? saved.length - list.length : 0;
  $("savedNote").textContent = [
    list.length ? `${list.length} biển. Gửi một lần để Tiên Phong báo tình trạng và giá.` : "Bấm hình trái tim trên biển bạn thích để lưu vào đây.",
    gone ? `${gone} biển bạn từng lưu không còn trong kho.` : "",
  ].filter(Boolean).join(" ");
  $("savedList").innerHTML = list.map((p) => `<li>
      <button class="saved__view" type="button" data-view="${esc(p.plate)}" aria-label="Xem chi tiết biển ${esc(p.plate)}">${plateHTML(p)}<span><b>${esc(priceText(p))}</b><small>${esc(p.beauty)}</small></span></button>
      <button class="saved__del" type="button" data-unsave="${esc(p.plate)}" aria-label="Bỏ lưu biển ${esc(p.plate)}">×</button>
    </li>`).join("");
  $("savedSend").hidden = $("savedClear").hidden = !list.length;
  $("savedGo").hidden = !!list.length || !DATA.length;
  $("savedCompare").hidden = list.length < 2;
  $("savedCompare").href = setPath(list);
  if (list.length) setZalo($("savedZalo"), savedMessage(list));
  renderSet();
  renderBulk();
}

// Lưu hoặc bỏ lưu nhiều biển một lúc; trả về số biển vừa đổi
function saveMany(plates, on = true) {
  const old = readSaved();
  saved = on ? [...new Set([...old, ...plates])] : old.filter((s) => !plates.includes(s));
  try { localStorage.setItem(SAVED_KEY, JSON.stringify(saved)); } catch { /* chế độ riêng tư: chỉ nhớ tới khi đóng trang */ }
  renderSaved();
  return Math.abs(saved.length - old.length);
}

// Hai nút cho cả nhóm biển đang lọc: lưu tất cả, tạo ảnh
function renderBulk() {
  if (!$("bulk")) return;
  const filtering = $("q").value.trim() || Object.values(picked).some((set) => set.size) || scopeGroup;
  $("bulk").hidden = !shown.length || !filtering;
  $("bulkSave").dataset.on = shown.every((p) => saved.includes(p.plate)) ? "" : "1";
  $("bulkSave").textContent = $("bulkSave").dataset.on ? `Lưu tất cả ${shown.length} biển` : `Bỏ lưu ${shown.length} biển này`;
  $("bulkText").textContent = `Lưu hoặc tạo ảnh cả ${shown.length} biển`;
}

function clearSaved() {
  if (!confirm(`Bỏ lưu cả ${savedPlates().length} biển?`)) return;
  saved = [];
  try { localStorage.setItem(SAVED_KEY, "[]"); } catch { /* chế độ riêng tư */ }
  renderSaved();
  $("savedX").focus();
}

const savedMessage = (list) => list.length === 1 ? plateMessage(list[0])
  : list.length > 20 ? `Mình quan tâm ${list.length} biển trong link này: ${setLink(list)}\nNhờ Tiên Phong tư vấn giúp ạ.`
  : [`Mình quan tâm ${list.length} biển sau:`, ...list.map((p, i) => `${i + 1}. ${p.plate} (${priceText(p)})`), "Nhờ Tiên Phong tư vấn giúp ạ."].join("\n");

/* ====== BỘ BIỂN: MỘT LINK CHO NHIỀU BIỂN, SO SÁNH ====== */
// /bo-bien?ds=99a-97899,98a-96899 mở ra đúng các biển đó; không có ds thì lấy các biển đã lưu
const SET_MAX = 120;
const setPath = (list) => `bo-bien?ds=${list.slice(0, SET_MAX).map((p) => plateSlug(p.plate)).join(",")}`;
const setLink = (list) => new URL(setPath(list), document.baseURI).href;
const copySet = async (list) => toast((await copy(setLink(list)))
  ? `Đã sao chép link ${list.length > SET_MAX ? `${SET_MAX} biển đầu` : `${list.length} biển`}. Dán vào Zalo để gửi.`
  : "Không sao chép được, bạn thử lại nhé.");
const SET_IDS = [...new Set((new URLSearchParams(location.search).get("ds") || "").split(",").map(slugPlate).filter(Boolean))].slice(0, SET_MAX);
const setPlates = () => SET_IDS.length ? SET_IDS.map((s) => DATA.find((p) => p.plate === s)).filter(Boolean) : savedPlates();
let compared = []; // tối đa 3 biển đang đặt cạnh nhau

function renderSet() {
  if (!$("setList") || !DATA.length) return;
  const list = setPlates(), gone = SET_IDS.length ? SET_IDS.length - list.length : 0;
  $("setNote").textContent = [
    list.length ? `${list.length} biển đang có trong kho. Bấm vào từng biển để xem trên xe và ý nghĩa.` : "Chưa có biển nào. Bấm hình trái tim trên các biển bạn thích, rồi mở lại trang này để so sánh.",
    gone ? `${gone} biển trong link không còn trong kho.` : "",
  ].filter(Boolean).join(" ");
  const ids = SET_IDS.length ? SET_IDS : saved;
  const instead = insteadOf(ids.filter((s) => !list.some((p) => p.plate === s)), list, 6);
  $("setAlt").hidden = !instead.length;
  $("setAltList").innerHTML = instead.map(cardHTML).join("");
  $("setBtns").hidden = !list.length;
  $("setEmpty").hidden = !!list.length;
  $("setSave").hidden = list.every((p) => saved.includes(p.plate));
  if (list.length) setZalo($("setZalo"), savedMessage(list));
  $("setList").innerHTML = list.map(cardHTML).join("");
  compared = compared.filter((s) => list.some((p) => p.plate === s));
  if (compared.length < 2) compared = list.slice(0, 3).map((p) => p.plate);
  renderCompare(list);
}

function renderCompare(list) {
  $("compare").hidden = list.length < 2;
  $("comparePick").hidden = list.length < 4;
  $("comparePick").innerHTML = `<span>Chọn tối đa 3 biển:</span>${list.map((p) => `<button type="button" data-compare="${esc(p.plate)}" aria-pressed="${compared.includes(p.plate)}">${esc(p.plate)}</button>`).join("")}`;
  const cols = compared.map((s) => list.find((p) => p.plate === s));
  const row = (name, cell) => `<tr role="row"><th role="rowheader" scope="row">${name}</th>${cols.map((p) => `<td role="cell">${cell(p)}</td>`).join("")}</tr>`;
  $("compareTable").style.setProperty("--cols", cols.length);
  $("compareTable").innerHTML = `<tbody role="rowgroup">${[
    row("Biển số", (p) => `<button type="button" data-view="${esc(p.plate)}" aria-label="Xem chi tiết biển ${esc(p.plate)}">${plateHTML(p)}</button>`),
    row("Giá", (p) => `<b>${esc(priceText(p))}</b>`),
    row("Dạng biển", (p) => esc(p.tags.join(", "))),
    row("Loại biển", (p) => esc(p.vehicle)),
    row("Tỉnh thành", (p) => esc(p.region)),
    row("Số nút", (p) => `${soNut(p.digits).nut} nút`),
    row("Hợp mệnh", (p) => esc(p.menh.join(", ") || "Không rõ mệnh nào")),
    row("Ý nghĩa", (p) => meaningsOf(p.digits).slice(0, 3).map((x) => `<span><b>${esc(x.so)}</b> ${esc(x.ten)}</span>`).join("") || "Số không theo cụm quen thuộc"),
  ].join("")}</tbody>`;
}

if ($("setList")) {
  $("setCopy").addEventListener("click", () => copySet(setPlates()));
  $("setImage").addEventListener("click", () => openShare(setPlates(), "anh"));
  $("setPdf").addEventListener("click", () => openShare(setPlates(), "pdf"));
  $("setSave").addEventListener("click", () => {
    const add = setPlates().map((p) => p.plate).filter((s) => !readSaved().includes(s));
    toast(`Đã lưu ${saveMany(add)} biển vào máy này.`);
  });
  $("comparePick").addEventListener("click", (e) => {
    const b = e.target.closest("[data-compare]");
    if (!b) return;
    const s = b.dataset.compare;
    if (compared.includes(s)) {
      if (compared.length < 3) return toast("Cần ít nhất 2 biển để so sánh.");
      compared = compared.filter((x) => x !== s);
    } else compared = [...compared, s].slice(-3); // biển thứ tư thay biển chọn sớm nhất
    renderCompare(setPlates());
    $("comparePick").querySelector(`[data-compare="${s}"]`).focus({ preventScroll: true });
  });
}

/* ====== ẢNH CHIA SẺ ====== */
const loadImage = (src) => new Promise((ok, fail) => {
  const img = new Image();
  img.onload = () => ok(img);
  img.onerror = () => fail(new Error(`Không tải được ${src}`));
  img.src = src;
});

// Ảnh vuông 1080x1080 để đăng bài, ảnh dọc 1080x1920 cho Story, Reels, TikTok.
// Ở ảnh dọc, chữ và biển nằm trong vùng không bị nút và phần mô tả của ứng dụng che.
const TALL = 1920;
const drawBack = (g, bg, H, left = 0) => {
  g.fillStyle = "rgb(12,11,10)"; g.fillRect(0, 0, 1080, H);
  g.drawImage(bg, (1080 - H) / 2 - left, 0, H, H);
};

// Tấm biển lớn trên nền ảnh xe đã làm mờ sẵn. Không ghi giá và số điện thoại.
async function shareImage(p, tall) {
  const S = 1080, H = tall ? TALL : S, moto = p.vehicle === "Xe máy";
  const label = `Biển số đẹp Tiên Phong ${p.beauty} ${p.region}`;
  const [bg, logo] = await Promise.all([
    loadImage(moto ? "assets/nen-xe-may.webp" : "assets/nen-o-to.webp"),
    loadImage("assets/logo.webp"),
    ...['700 80px "Barlow Semi Condensed"', '800 80px Montserrat', '500 30px "Be Vietnam Pro"'].map((f) => document.fonts.load(f, label).catch(() => {})),
  ]);
  const c = document.createElement("canvas");
  c.width = S; c.height = H;
  const g = c.getContext("2d");
  // Ảnh dọc: kéo nền để biển của xe nằm đúng sau biển lớn, hơi dưới giữa ảnh
  const up = tall && !moto ? 268 : 0;
  if (up) { // phần đáy bị hở: lật ngược nền như bóng trên mặt sàn
    g.fillStyle = "rgb(12,11,10)"; g.fillRect(0, 0, S, H);
    g.save(); g.translate(0, 2 * H - up); g.scale(1, -1); g.drawImage(bg, (S - H) / 2, 0, H, H); g.restore();
    g.drawImage(bg, (S - H) / 2, -up, H, H);
  } else drawBack(g, bg, H, tall ? 70 : 0);
  const fade = (y0, y1, from, to) => {
    const f = g.createLinearGradient(0, y0, 0, y1);
    f.addColorStop(0, from); f.addColorStop(1, to);
    g.fillStyle = f; g.fillRect(0, y0, S, y1 - y0);
  };
  fade(0, tall ? 620 : 260, "rgba(12,11,10,.9)", "rgba(12,11,10,0)");
  if (tall) {
    fade(200, 520, "rgba(12,11,10,.45)", "rgba(12,11,10,0)"); g.fillStyle = "rgba(12,11,10,.45)"; g.fillRect(0, 0, S, 200); // chữ dưới logo rõ trên đèn xe
    fade(1080, 1500, "rgba(12,11,10,0)", "rgba(12,11,10,.82)");
    fade(1500, H, "rgba(12,11,10,.82)", "rgba(12,11,10,.96)");
  } else fade(740, H, "rgba(12,11,10,0)", "rgba(12,11,10,.95)");
  // Biển lớn nằm đúng chỗ biển của xe phía sau, che kín biển đó
  const [x, y, w, h] = tall ? (moto ? [155, 755, 770, 571] : [120, 984, 840, 193]) : moto ? [230, 330, 620, 460] : [70, 588, 940, 216];
  drawPlate(g, p, x, y, w, h);
  const lw = tall ? 220 : 170, lh = lw * logo.height / logo.width;
  const [tx, ty] = tall ? [S / 2, 200 + lh + 56] : [250, 86]; // ảnh dọc: logo ở giữa, dưới thanh tên tài khoản của Story
  g.drawImage(logo, tall ? (S - lw) / 2 : 56, tall ? 200 : 52, lw, lh);
  g.textAlign = tall ? "center" : "left"; g.fillStyle = "#f1d5a6";
  g.font = '800 38px Montserrat, sans-serif'; g.fillText("Biển số đẹp", tx, ty);
  g.fillStyle = "#e3d8c8"; g.font = '500 27px "Be Vietnam Pro", sans-serif'; g.fillText("Tiên Phong Official", tx, ty + 38);
  g.textAlign = "center";
  if (tall) g.translate(0, y + h + 118 - 930); // chữ cách mép dưới của biển đều nhau ở cả ô tô và xe máy
  const gold = g.createLinearGradient(300, 0, 780, 0);
  gold.addColorStop(0, "#c1935a"); gold.addColorStop(0.5, "#f0d2a0"); gold.addColorStop(1, "#c99b60");
  g.fillStyle = gold; g.font = '800 54px Montserrat, sans-serif'; g.fillText(`${p.beauty} · ${p.region}`, S / 2, 930, S - (tall ? 260 : 112));
  g.fillRect(S / 2 - 60, 962, 120, 2);
  g.fillStyle = "#f5efe6"; g.font = '500 32px "Be Vietnam Pro", sans-serif'; g.fillText("biensodeptienphong.com", S / 2, 1016);
  return new Promise((ok, fail) => c.toBlob((b) => (b ? ok(b) : fail(new Error("Không xuất được ảnh"))), "image/jpeg", 0.92));
}

// Ảnh tổng hợp để đăng bài, mỗi ảnh tối đa 12 biển; ghi giá khi được chọn
const SHEET_MAX = 12;
const SHEET_PAGES = 10; // điện thoại chỉ cho chia sẻ 10 ảnh một lần
// Nhiều biển thì chia đều ra nhiều ảnh, ô tô và xe máy để riêng
function sheetPages(list) {
  if (list.length <= SHEET_MAX) return [list];
  const isMoto = (p) => p.vehicle === "Xe máy";
  return [list.filter((p) => !isMoto(p)), list.filter(isMoto)].flatMap((group) => {
    const pages = Math.ceil(group.length / SHEET_MAX);
    return Array.from({ length: pages }, (_, i) => group.slice(Math.round(i * group.length / pages), Math.round((i + 1) * group.length / pages)));
  });
}

async function shareSheet(list, withPrice, tall) {
  const S = 1080, H = tall ? TALL : S, n = list.length;
  const [bg, logo] = await Promise.all([
    loadImage(list.every((p) => p.vehicle === "Xe máy") ? "assets/nen-xe-may.webp" : "assets/nen-o-to.webp"),
    loadImage("assets/logo.webp"),
    ...['700 80px "Barlow Semi Condensed"', '800 80px Montserrat', '500 30px "Be Vietnam Pro"'].map((f) => document.fonts.load(f, "Biển số đẹp Tiên Phong triệu tỷ liên hệ").catch(() => {})),
  ]);
  const c = document.createElement("canvas");
  c.width = S; c.height = H;
  const g = c.getContext("2d");
  drawBack(g, bg, H);
  g.fillStyle = "rgba(12,11,10,.84)"; g.fillRect(0, 0, S, H);
  const gold = g.createLinearGradient(56, 0, S - 56, 0);
  gold.addColorStop(0, "#c1935a"); gold.addColorStop(0.5, "#f0d2a0"); gold.addColorStop(1, "#c99b60");
  g.strokeStyle = gold; g.lineWidth = 3; g.beginPath(); roundRect(g, 24, 24, S - 48, H - 48, 26); g.stroke();
  if (tall) g.translate(56, 130);
  g.drawImage(logo, 64, 58, 170, 170 * logo.height / logo.width);
  g.textAlign = "left"; g.fillStyle = "#f1d5a6"; g.font = '800 38px Montserrat, sans-serif'; g.fillText("Biển số đẹp", 258, 92);
  g.fillStyle = "#e3d8c8"; g.font = '500 27px "Be Vietnam Pro", sans-serif'; g.fillText("Tiên Phong Official", 258, 130);
  g.setTransform(1, 0, 0, 1, 0, 0);

  // Biển ô tô dài nên xếp ít cột, biển xe máy gần vuông xếp được nhiều cột hơn
  const wide = list.some((p) => p.vehicle !== "Xe máy");
  const cols = tall ? (wide ? (n < 7 ? 1 : 2) : n < 3 ? 1 : n < 9 ? 2 : 3) : wide ? (n < 4 ? 1 : n < 9 ? 2 : 3) : n === 4 ? 2 : n > 9 ? 4 : Math.min(n, 3);
  const rows = Math.ceil(n / cols), left = tall ? 120 : 50, top = tall ? 330 : 182, end = tall ? 1440 : 962, gap = 20;
  const cw = (S - left * 2 - gap * (cols - 1)) / cols, ch = (end - top) / rows, note = withPrice ? 54 : 0;
  list.forEach((p, i) => {
    const r = Math.floor(i / cols), inRow = Math.min(cols, n - r * cols);
    const x = (S - inRow * cw - (inRow - 1) * gap) / 2 + (i % cols) * (cw + gap) + cw / 2, y = top + r * ch + ch / 2;
    const ratio = p.vehicle === "Xe máy" ? 1.35 : 4.35;
    const h = Math.min(ch - note - 34, cw / ratio, wide ? 178 : tall ? 420 : 320), w = h * ratio;
    drawPlate(g, p, x - w / 2, y - (h + note) / 2, w, h);
    if (!withPrice) return;
    g.fillStyle = "#f1d5a6"; g.textAlign = "center"; g.font = '800 36px Montserrat, sans-serif';
    g.fillText(priceText(p), x, y + (h + note) / 2 - 4, cw);
  });
  g.textAlign = "center"; g.fillStyle = "#f5efe6"; g.font = '500 32px "Be Vietnam Pro", sans-serif'; g.fillText("biensodeptienphong.com", S / 2, tall ? 1510 : 1022);
  return new Promise((ok, fail) => c.toBlob((b) => (b ? ok(b) : fail(new Error("Không xuất được ảnh"))), "image/jpeg", 0.92));
}

let sharing = []; // một biển: ảnh biển lớn; nhiều biển: một hoặc nhiều ảnh tổng hợp, hoặc một tệp PDF
let shareFiles = [], shareViews = [], shareAt = 0; // tệp để tải, ảnh đang xem trước
let shareNext = 0; // trang kế tiếp khi gửi danh sách PDF dưới dạng ảnh
// Có trình duyệt báo chia sẻ được tệp PDF nhưng lúc gửi lại từ chối. Đã gặp một lần thì nhớ
// (theo đúng bản trình duyệt đó) để lần sau đưa luôn nút gửi dạng ảnh.
const NO_PDF_KEY = "tienphong.khong-gui-pdf";
const pdfRefused = () => { try { return localStorage.getItem(NO_PDF_KEY) === navigator.userAgent; } catch { return false; } };
const fileURL = (file, alt) => ({ file, url: URL.createObjectURL(file), alt });

// Phần tạo PDF chỉ tải khi cần
let pdfReady;
const loadPdf = () => (pdfReady ||= new Promise((ok, fail) => {
  const s = document.createElement("script");
  s.src = `pdf.js${document.querySelector('script[src^="script.js"]').getAttribute("src").slice(9)}`;
  s.onload = ok;
  s.onerror = () => { pdfReady = null; fail(new Error("Không tải được pdf.js")); };
  document.body.append(s);
}));

// kind: "pdf" hoặc "anh" khi mở khung; bỏ trống là giữ lựa chọn đang có
async function openShare(plates, kind) {
  sharing = [].concat(plates);
  if (kind === "pdf") $("sharePdf").checked = true;
  else if ($("sharePdf").checked && (kind === "anh" || sharing.length < 2)) $("shareWide").checked = true;
  const pdf = $("sharePdf").checked;
  const many = sharing.length > 1, price = many && $("sharePrice").checked, tall = $("shareTall").checked;
  const all = many ? sheetPages(sharing) : [sharing], pages = all.slice(0, SHEET_PAGES);
  const key = $("shareBox").dataset.key = `${Date.now()} ${price} ${tall} ${pdf}`;
  new Set([...shareFiles, ...shareViews].map((f) => f.url)).forEach((url) => URL.revokeObjectURL(url));
  shareFiles = []; shareViews = []; shareAt = 0;
  $("sharePriceBox").hidden = $("sharePdfBox").hidden = !many;
  $("sharePriceText").textContent = pdf ? "Ghi giá trong danh sách" : "Ghi giá trên ảnh";
  $("shareTitle").textContent = pdf ? "Danh sách PDF" : many ? "Ảnh tổng hợp" : "Ảnh chia sẻ";
  $("shareImg").removeAttribute("src");
  $("shareImg").hidden = false;
  $("shareSave").dataset.again = "";
  $("shareImg").height = pdf ? 1527 : tall ? TALL : 1080; // khổ A4 là 1080 x 1527
  $("shareImg").classList.toggle("share__img--tall", tall);
  $("shareImg").classList.toggle("share__img--page", pdf);
  $("shareSend").hidden = $("shareSave").hidden = $("shareStep").hidden = true;
  $("shareSend").textContent = "Chia sẻ";
  $("shareSend").dataset.pages = "";
  $("shareNote").textContent = pdf ? "Đang tạo danh sách…" : "Đang tạo ảnh…";
  if (!$("shareBox").open) $("shareBox").showModal();
  const stale = () => $("shareBox").dataset.key !== key || !$("shareBox").open; // khách đã đóng hoặc đổi lựa chọn
  try {
    if (pdf) {
      const [logo] = await Promise.all([loadImage("assets/logo.webp"), loadPdf()]);
      const made = await makePdf(sharing, price, logo, (i, n) => { if (stale()) return false; $("shareNote").textContent = `Đang tạo trang ${i}/${n}…`; });
      if (!made || stale()) return;
      shareFiles = [fileURL(made.file)];
      shareViews = made.views.map((v, i) => fileURL(new File([v], `bien-so-tien-phong-trang-${i + 1}.jpg`, { type: "image/jpeg" }), `Trang ${i + 1} của danh sách ${sharing.length} biển`));
      showSheet(0);
      $("shareStep").hidden = shareViews.length < 2;
      $("shareSave").textContent = "Tải PDF";
      $("shareSave").hidden = false;
      shareNext = 0;
      if (pdfRefused()) offerPages();
      else $("shareSend").hidden = !navigator.canShare?.({ files: [made.file] });
      $("shareNote").textContent = `${sharing.length} biển, ${shareViews.length} trang A4. Bấm vào biển trong tệp sẽ mở trang của biển đó.`;
      return;
    }
    for (const [i, list] of pages.entries()) {
      const blob = await (many ? shareSheet(list, price, tall) : shareImage(list[0], tall));
      if (stale()) return;
      const name = `${pages.length > 1 ? `bien-so-dep-${i + 1}` : many ? `${list.length}-bien-so-dep` : `bien-so-${list[0].plate.replace(/[^0-9A-Z]/gi, "-")}`}${tall ? "-doc" : ""}.jpg`;
      shareViews = shareFiles;
      shareFiles.push(fileURL(new File([blob], name, { type: "image/jpeg" }), many ? `Các biển ${list.map((p) => p.plate).join(", ")}, biensodeptienphong.com` : `Biển ${list[0].plate}, ${list[0].beauty}, ${list[0].region}, biensodeptienphong.com`));
      if (!i) showSheet(0);
      if (pages.length > 1) $("shareNote").textContent = `Đang tạo ảnh ${i + 1}/${pages.length}…`;
    }
    showSheet(shareAt);
    const n = pages.length, count = pages.flat().length;
    $("shareStep").hidden = n < 2;
    $("shareSave").textContent = n > 1 ? `Tải cả ${n} ảnh` : "Tải ảnh";
    $("shareSave").hidden = false;
    $("shareSend").hidden = !navigator.canShare?.({ files: shareFiles.map((f) => f.file) });
    $("shareNote").textContent = [
      n > 1 && `${count} biển chia thành ${n} ảnh.`,
      all.length > n && `Còn ${sharing.length - count} biển chưa vào ảnh, bạn lọc hẹp lại để tạo tiếp.`,
      $("shareSend").hidden ? `Tải ảnh về rồi đăng lên ${tall ? "TikTok, Story, Reels" : "Facebook, Zalo"}.` : `Chia sẻ thẳng lên ${tall ? "TikTok, Story, Reels" : "Facebook, Zalo"} hoặc nhấn giữ ảnh để lưu.`,
    ].filter(Boolean).join(" ");
  } catch (err) {
    console.error(err);
    if (stale()) return;
    $("shareImg").hidden = true;
    $("shareNote").textContent = `Chưa tạo được ${pdf ? "danh sách" : "ảnh"}. Bạn kiểm tra mạng rồi bấm Thử lại nhé.`;
    $("shareSave").textContent = "Thử lại";
    $("shareSave").dataset.again = "1";
    $("shareSave").hidden = false;
  }
}

// Nút Chia sẻ chuyển sang gửi các trang của danh sách dưới dạng ảnh, mỗi lần tối đa 10 trang
function offerPages() {
  const n = shareViews.length, files = shareViews.slice(shareNext, shareNext + SHEET_PAGES).map((f) => f.file);
  $("shareSend").dataset.pages = "1";
  $("shareSend").hidden = !navigator.canShare?.({ files });
  $("shareSend").textContent = n > SHEET_PAGES ? `Gửi ảnh trang ${shareNext + 1}${files.length > 1 ? `–${shareNext + files.length}` : ""}` : "Gửi dạng ảnh";
}

async function sendShare() {
  const pages = !!$("shareSend").dataset.pages, pdf = $("sharePdf").checked, key = $("shareBox").dataset.key;
  const files = (pages ? shareViews.slice(shareNext, shareNext + SHEET_PAGES) : shareFiles).map((f) => f.file);
  const moved = () => $("shareBox").dataset.key !== key || !$("shareBox").open; // khách đã đóng hoặc đổi lựa chọn
  try {
    await navigator.share({ files });
    if (!pages || moved() || shareViews.length <= SHEET_PAGES) return;
    shareNext = shareNext + files.length < shareViews.length ? shareNext + files.length : 0;
    offerPages();
  } catch (err) {
    if (err.name === "AbortError" || moved()) return; // khách tự đóng bảng chia sẻ
    console.error(err);
    if (!pdf || pages) return toast("Trình duyệt này không chia sẻ được, bạn bấm nút tải nhé.");
    try { localStorage.setItem(NO_PDF_KEY, navigator.userAgent); } catch { /* chế độ riêng tư */ }
    offerPages();
    saveSheets();
    $("shareNote").textContent = `Trình duyệt này không cho chia sẻ tệp PDF nên website đang tải tệp về máy. Trong Zalo, bạn gửi tệp đó từ thư mục Tải về.${$("shareSend").hidden ? "" : " Hoặc bấm nút bên dưới để gửi các trang dưới dạng ảnh."}`;
    $("shareNote").scrollIntoView({ block: "center" });
  }
}

function showSheet(i) {
  shareAt = (i + shareViews.length) % shareViews.length;
  $("shareImg").src = shareViews[shareAt].url;
  $("shareImg").alt = shareViews[shareAt].alt;
  $("shareAt").textContent = `${$("sharePdf").checked ? "Trang" : "Ảnh"} ${shareAt + 1}/${shareViews.length}`;
}

async function saveSheets() {
  for (const f of shareFiles.slice()) {
    const a = document.createElement("a");
    a.href = f.url; a.download = f.file.name;
    document.body.append(a); a.click(); a.remove();
    await new Promise((ok) => setTimeout(ok, 350)); // tải dồn một lúc thì trình duyệt bỏ bớt
  }
}

/* ====== HIỂN THỊ ====== */
let DATA = [];
let near = [], shown = [];
let visible = PAGE_SIZE;

const HEART = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5 4.2 12.9a5.2 5.2 0 0 1 7.4-7.4l.4.5.4-.5a5.2 5.2 0 0 1 7.4 7.4z"/></svg>`;

function cardHTML(p) {
  const msg = plateMessage(p);
  return `<article class="item">
    <button class="item__view" type="button" data-view="${esc(p.plate)}" aria-label="Xem chi tiết biển ${esc(p.plate)}">${plateHTML(p)}</button>${p.fresh ? `
    <span class="item__new">Mới</span>` : ""}
    <button class="item__save heart" type="button" data-save="${esc(p.plate)}" aria-pressed="${saved.includes(p.plate)}" aria-label="Lưu biển ${esc(p.plate)}">${HEART}</button>
    <div class="item__body">
      <div>
        <div class="item__price">${esc(priceText(p))}</div>
        <div class="item__meta">${esc(p.beauty)}</div>
      </div>
      <a class="item__zalo" href="${esc(zaloLink(msg))}" data-msg="${esc(msg)}" target="_blank" rel="noopener" aria-label="Hỏi biển ${esc(p.plate)} qua Zalo">Zalo</a>
    </div>
  </article>`;
}

function renderList() {
  $("list").innerHTML = shown.slice(0, visible).map(cardHTML).join("");
  const left = shown.length - visible;
  $("more").hidden = left <= 0;
  $("more").textContent = `Xem thêm ${Math.min(left, PAGE_SIZE)} biển`;
}

function showNotice(html) {
  if (!$("notice")) return; // trang dịch biển không có danh sách kho
  $("notice").innerHTML = html;
  $("notice").hidden = !html;
}

/* ====== BIỂN MỚI VỀ ====== */
// bien-moi.json (tools/build-plates.mjs) ghi ngày từng biển vào kho. Biển chưa có trong đó là vừa thêm.
const FRESH_DAYS = 14;
function markFresh(days) {
  if (!days) return;
  const dates = new Map(Object.entries(days).flatMap(([d, list]) => list.map((s) => [s, d])));
  const day = (t) => new Date(t + 7 * 36e5).toISOString().slice(0, 10); // giờ Việt Nam
  const today = day(Date.now()), since = day(Date.now() - FRESH_DAYS * 864e5);
  for (const p of DATA) {
    const d = dates.get(p.plate) || today;
    p.fresh = d !== "cu" && d >= since ? d : "";
  }
}

function renderFresh() {
  const list = DATA.filter((p) => p.fresh).sort((a, b) => b.fresh.localeCompare(a.fresh));
  if ($("sort") && list.length && !$("sort").querySelector("[value=moi]")) $("sort").options[0].insertAdjacentHTML("afterend", `<option value="moi">Mới về trước</option>`);
  if (!$("fresh")) return;
  $("fresh").hidden = list.length < 4; // ít quá trông như kho vắng
  if ($("fresh").hidden) return;
  $("freshList").innerHTML = list.slice(0, 6).map(cardHTML).join("");
  $("freshAll").hidden = list.length <= 6;
  $("freshAll").textContent = `Xem tất cả ${list.length} biển mới`;
}

/* ====== TRANG THEO LOẠI BIỂN, TỈNH THÀNH ====== */
// <body data-scope="beauty:Tứ quý">: danh sách của trang chỉ gồm các biển thuộc nhóm đó
const [scopeGroup, scopeValue] = (document.body.dataset.scope || ":").split(":");
// "tail:88" là các biển có hai số cuối 88, "kind:lap-kep" là một nhóm trong KINDS (kho.js)
const scopeName = scopeGroup === "tail" ? `đuôi ${scopeValue}` : scopeGroup === "kind" ? document.querySelector("h1").textContent : scopeValue;
const inScope = (p, value = scopeValue) => !scopeGroup || (scopeGroup === "tail" ? p.digits.endsWith(value) : GROUPS[scopeGroup].test(p, new Set([value])));
let POOL = []; // các biển được hiện trong danh sách; ở trang chủ là cả kho

function renderStage(p) {
  $("stage").innerHTML = `${p.vehicle === "Xe máy" ? bikeHTML(p) : carHTML(p)}<small>Hình minh hoạ biển trên xe</small>`;
}

function renderScope() {
  if (!scopeGroup) return;
  const prices = POOL.map((p) => p.price).filter(Boolean);
  const [low, high] = [Math.min(...prices), Math.max(...prices)].map((price) => priceText({ price }));
  $("scopeStat").textContent = !POOL.length ? "Hiện kho chưa có biển thuộc nhóm này."
    : `${POOL.length} biển đang có trong kho${!prices.length ? "" : low === high ? `, giá ${low}` : `, giá từ ${low} đến ${high}`}.`;
  $("stage").hidden = !POOL.length;
  if (!POOL.length) return;
  // Biển đúng dạng của trang, giá cao nhất
  const star = [...POOL].sort((a, b) => (b.beauty === scopeValue) - (a.beauty === scopeValue) || b.price - a.price)[0];
  renderStage(star);
  $("stage").dataset.view = star.plate;
  $("stage").setAttribute("aria-label", `Xem chi tiết biển ${star.plate}`);
}

/* ====== DỊCH BIỂN ====== */
// Nhận cả biển (30K-686.79, 29-K1 666.68) hoặc chỉ 4, 5 số cuối
function parsePlateInput(raw) {
  const s = String(raw).toUpperCase().replace(/Đ/g, "D").replace(/[^0-9A-Z]/g, "");
  const m = s.match(/^(\d{2}[A-Z]{1,2}\d??)?(\d{4,5})$/);
  if (!m) return null;
  const [, head = "", digits] = m;
  const serial = digits.length === 5 ? `${digits.slice(0, 3)}.${digits.slice(3)}` : digits;
  const tags = beautyTags(digits);
  return {
    head, digits, serial, tags, beauty: tags[0], price: 0,
    plate: head ? `${head}-${serial}` : serial,
    vehicle: head ? vehicleOf(head) : "Ô tô",
    region: REGION_BY_CODE[head.slice(0, 2)] || "",
  };
}

const digitsHTML = (digits) => [...digits].map((d) => `<li><b>${d}</b><span><strong>${DIGITS[d][0]}</strong>${esc(DIGITS[d][1])}</span></li>`).join("");
const poemHTML = (digits, at) => baiTho(digits, at).map((s) => `<span>${esc(s)}</span>`).join("");
const copyPoem = async (plate, box) => toast((await copy([`Biển ${plate}`, ...[...box.children].map((s) => s.textContent)].join("\n"))) ? "Đã sao chép bài thơ." : "Không sao chép được, bạn chọn đoạn thơ rồi sao chép nhé.");

let decoded = null;
function decode(raw, scroll) {
  const p = parsePlateInput(raw);
  $("decodeError").hidden = !!p;
  $("decodeOut").hidden = !p;
  $("decodeQ").setAttribute("aria-invalid", !p);
  if (!p) {
    $("decodeError").textContent = "Biển số chưa đúng. Bạn nhập như 30K-686.79 hoặc chỉ năm số cuối.";
    return;
  }
  decoded = p;
  $("decodeQ").value = p.plate;
  history.replaceState(history.state, "", `${location.pathname}?bien=${encodeURIComponent(p.plate)}`);
  renderStage(p);
  const list = meaningsOf(p.digits), { sum, nut } = soNut(p.digits);
  $("dTitle").textContent = `Biển ${p.plate}: ${list.slice(0, 3).map((x) => x.ten.replace(/^(?!Thần|Ông)./, (c) => c.toLowerCase())).join(", ")}`;
  $("dList").innerHTML = meanHTML(list);
  renderPoem(0);
  $("dDigits").innerHTML = digitsHTML(p.digits);
  $("dMeta").innerHTML = [["Dạng biển", p.tags.join(", ")], ["Số nút", `${nut} nút (tổng ${sum})`], hopMenh(p.digits).length && ["Hợp mệnh", hopMenh(p.digits).join(", ")], p.region && ["Mã tỉnh", `${p.head.slice(0, 2)}, ${p.region}`]]
    .filter(Boolean).map(([k, v]) => `<dt>${k}</dt><dd>${esc(v)}</dd>`).join("");
  setZalo($("dZalo"), `Mình muốn tìm biển tương tự ${p.plate}. Nhờ Tiên Phong tư vấn giúp ạ.`);
  $("decodeOut").hidden = false;
  renderDecodedStock();
  if (scroll) $("decodeOut").scrollIntoView();
}

// Bốn câu lục bát ghép từ các cụm số của biển (tho.js)
let poemAt = 0;
function renderPoem(at) {
  poemAt = at;
  $("dPoem").innerHTML = poemHTML(decoded.digits, at);
}

function renderDecodedStock() {
  if (!decoded || !DATA.length) return;
  const own = DATA.find((x) => x.plate === decoded.plate);
  const near = [own, ...similarTo(own || decoded, DATA, 1, own ? 5 : 6)].filter(Boolean);
  $("dOwn").hidden = !own;
  if (own) {
    $("dPrice").textContent = priceText(own);
    setZalo($("dAsk"), plateMessage(own));
    $("dSave").dataset.save = $("dView").dataset.view = own.plate;
    renderSaved();
  }
  $("dStock").hidden = !near.length;
  $("dStock").querySelector("h2").textContent = own ? "Biển này đang có trong kho" : "Biển tương tự trong kho";
  $("dSimilar").innerHTML = near.map(cardHTML).join("");
}

if ($("decodeForm")) {
  $("decodeForm").addEventListener("submit", (e) => { e.preventDefault(); $("decodeQ").blur(); decode($("decodeQ").value, true); });
  document.querySelectorAll("[data-decode]").forEach((b) => b.addEventListener("click", () => decode(b.dataset.decode, true)));
  $("dCopy").addEventListener("click", async () => toast((await copy(location.href)) ? "Đã sao chép link kết quả." : "Không sao chép được, bạn hãy chép link trên thanh địa chỉ."));
  $("dPoemNext").addEventListener("click", () => renderPoem(poemAt + 1));
  $("dPoemCopy").addEventListener("click", () => copyPoem(decoded.plate, $("dPoem")));
  // Khách đi từ trang khác của website sang thì có nút về đúng chỗ đang xem
  $("dBack").hidden = !(history.length > 1 && document.referrer.startsWith(`${location.origin}/`) && document.referrer.split(/[?#]/)[0] !== location.href.split(/[?#]/)[0]);
  $("dBack").addEventListener("click", () => history.back());
  renderStage(parsePlateInput("30K-686.79"));
  const first = new URLSearchParams(location.search).get("bien");
  if (first) { $("decodeQ").value = first; decode(first, true); }
}

/* ====== BIỂN HỢP MỆNH ====== */
let myMenh = "";
function showMenh(menh, year) {
  myMenh = menh;
  const { sinh, cung, tranh } = soTheoMenh(menh);
  const born = year && menhCuaNam(year);
  $("menhTitle").textContent = born ? `Sinh năm ${year} (${born.tuoi}): mệnh ${menh}` : `Người mệnh ${menh}`;
  $("menhNote").textContent = born ? `Nạp âm ${born.napAm}. Sinh tháng 1 hoặc tháng 2 dương lịch, trước Tết, thì bạn nhập năm liền trước.` : "";
  $("menhNums").innerHTML = [["Tương sinh", `${SINH[menh]} sinh ${menh}`, sinh], ["Cùng mệnh", `Hành ${menh}`, cung], ["Nên tránh", `${KHAC[menh]} khắc ${menh}`, tranh]]
    .map(([t, why, nums]) => `<li><span><strong>${t}</strong>${why}</span>${nums.map((n) => `<b>${n}</b>`).join("")}</li>`).join("");
  document.querySelectorAll("[data-menh]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.menh === menh));
  setZalo($("menhZalo"), `Mình ${born ? `sinh năm ${year}, ` : ""}mệnh ${menh}, muốn tìm biển số hợp mệnh. Nhờ Tiên Phong tư vấn giúp ạ.`);
  history.replaceState(history.state, "", `${location.pathname}?${born ? `nam=${year}` : `menh=${encodeURIComponent(menh)}`}`);
  $("menhOut").hidden = false;
  renderMenhStock();
}

function renderMenhStock() {
  if (!myMenh || !DATA.length) return;
  const fit = (p) => diemMenh(p.digits, myMenh).hop;
  const all = DATA.filter((p) => p.menh.includes(myMenh)).sort((a, b) => fit(b) - fit(a) || b.price - a.price), list = fastFilter(all);
  $("menhCount").textContent = list.length ? `${list.length}${list.length < all.length ? ` trong ${all.length}` : ""} biển hợp mệnh ${myMenh} trong kho` : `Kho chưa có biển hợp mệnh ${myMenh}`;
  $("menhList").innerHTML = list.slice(0, 12).map(cardHTML).join("");
  $("menhAll").hidden = list.length <= 12;
  $("menhAll").textContent = `Xem cả ${list.length} biển và lọc thêm`;
  $("menhAll").href = `./?menh=${encodeURIComponent(myMenh)}${fastQuery()}#kho`;
}

if ($("menhForm")) {
  const submit = (raw, scroll) => {
    const year = Number(raw), ok = /^\d{4}$/.test(raw) && year >= 1920 && year <= new Date().getFullYear() + 1;
    $("menhError").hidden = ok;
    $("menhQ").setAttribute("aria-invalid", !ok);
    if (!ok) return;
    $("menhQ").value = raw;
    showMenh(menhCuaNam(year).menh, year);
    if (scroll) $("menhOut").scrollIntoView();
  };
  $("menhForm").addEventListener("submit", (e) => { e.preventDefault(); $("menhQ").blur(); submit($("menhQ").value.trim(), true); });
  document.querySelectorAll("[data-menh]").forEach((b) => b.addEventListener("click", () => {
    $("menhQ").value = "";
    $("menhError").hidden = true;
    showMenh(b.dataset.menh);
    $("menhOut").scrollIntoView();
  }));
  const u = new URLSearchParams(location.search);
  if (u.get("nam")) { $("menhQ").value = u.get("nam"); submit(u.get("nam").trim(), true); }
  else if (MENH.includes(u.get("menh"))) showMenh(u.get("menh"));
}

/* ====== BIỂN THEO NĂM SINH ====== */
let myYear = "";
const yearOf = (p) => p.digits.slice(-4);
function renderYears() {
  if (!$("namForm") || !DATA.length) return;
  const full = DATA.filter((p) => KINDS["nam-sinh"].test(p.digits)).sort((a, b) => yearOf(a) - yearOf(b) || b.price - a.price);
  const count = {};
  full.forEach((p) => (count[yearOf(p)] = DATA.filter((x) => x.digits.includes(yearOf(p))).length));
  $("namYears").innerHTML = Object.entries(count).map(([y, n]) => `<button type="button" data-nam="${y}" aria-pressed="${y === myYear}">${y}<small>${n} biển</small></button>`).join("");
  let blocks = [["có năm ở bốn số cuối", full]], list = full, tail = "";
  if (myYear) {
    const two = myYear.slice(2);
    const whole = DATA.filter((p) => p.digits.includes(myYear));
    const half = DATA.filter((p) => p.digits.endsWith(two) && !whole.includes(p));
    const other = whole.length + half.length < 6 ? DATA.filter((p) => p.digits.includes(two) && !p.digits.endsWith(two) && !whole.includes(p)) : [];
    blocks = [[`có đủ số ${myYear}`, whole], [`kết thúc bằng ${two}`, half], [`có ${two} ở vị trí khác`, other]];
    list = [...whole, ...half, ...other];
    tail = two;
    const { tuoi, menh } = menhCuaNam(Number(myYear));
    $("namNote").innerHTML = `Năm âm lịch ${myYear}: tuổi ${tuoi}, mệnh ${menh}. <a href="bien-so-hop-menh?nam=${myYear}">Xem biển hợp mệnh ${menh}</a>`;
  }
  list = fastFilter(list);
  blocks = blocks.map(([name, l]) => [name, l.filter((p) => list.includes(p))]).filter(([, l]) => l.length);
  $("namNote").hidden = !myYear;
  $("namTitle").textContent = !myYear ? "Biển năm sinh trong kho" : list.length ? `Biển cho năm ${myYear}` : `Kho chưa có biển cho năm ${myYear}`;
  const MAX = 18;
  // Năm chưa có biển: gợi ý biển có các số gần giống, ví dụ 1990 thì xem đuôi 90
  const like = myYear && !list.length ? nearest([{ t: () => false, d: String(myYear) }]) : [];
  $("namList").innerHTML = blocks.map(([name, l]) => `<h3>${l.length} biển ${name}</h3><div class="list">${l.slice(0, myYear ? MAX : l.length).map(cardHTML).join("")}</div>${myYear && l.length > MAX ? `<p><a class="btn btn--line" href="./?q=*${tail}${fastQuery()}#kho">Xem cả ${l.length} biển và lọc thêm</a></p>` : ""}`).join("") + (like.length ? `<h3>Biển có số gần với ${myYear}</h3><div class="list">${like.map(cardHTML).join("")}</div>` : "");
  $("namTools").hidden = !list.length;
  $("namImage").onclick = () => openShare(list, "anh");
  $("namPdf").onclick = () => openShare(list, "pdf");
  setZalo($("namZalo"), myYear ? `Mình muốn tìm biển số có năm ${myYear} hoặc đuôi ${tail}. Nhờ Tiên Phong tư vấn giúp ạ.` : "Mình muốn tìm biển số theo năm sinh. Nhờ Tiên Phong tư vấn giúp ạ.");
  const star = list[0] || like[0] || full[0];
  $("stage").hidden = !star;
  if (star) { renderStage(star); $("stage").dataset.view = star.plate; $("stage").setAttribute("aria-label", `Xem chi tiết biển ${star.plate}`); }
}

if ($("namForm")) {
  const submit = (raw, scroll) => {
    const ok = /^(19[3-9]|20[0-4])\d$/.test(raw);
    $("namError").hidden = ok;
    $("namQ").setAttribute("aria-invalid", !ok);
    if (!ok) return;
    myYear = $("namQ").value = raw;
    history.replaceState(history.state, "", `${location.pathname}?nam=${raw}`);
    renderYears();
    if (scroll) $("namOut").scrollIntoView();
  };
  $("namForm").addEventListener("submit", (e) => { e.preventDefault(); $("namQ").blur(); submit($("namQ").value.trim(), true); });
  $("namYears").addEventListener("click", (e) => { const b = e.target.closest("[data-nam]"); if (b) submit(b.dataset.nam, true); });
  const year = new URLSearchParams(location.search).get("nam");
  if (year) submit(year.trim());
}

/* ====== TẤT CẢ BIỂN ====== */
// Danh sách được tạo sẵn (tools/build-plates.mjs); ở đây cập nhật giá và ẩn các biển không khớp lọc nhanh
let allShown = null; // null = chưa lọc
function renderAll() {
  if (!$("ds") || !DATA.length) return;
  const list = fastFilter(DATA), plates = new Set(list.map((p) => p.plate));
  const now = new Map(DATA.map((p) => [p.plate, p]));
  allShown = FAST.some((g) => picked[g].size) ? list : null;
  $("ds").querySelectorAll(".all").forEach((box) => {
    const rows = [...box.querySelectorAll(":scope>div>div")];
    rows.forEach((row) => {
      const p = now.get(row.lastElementChild.dataset.save);
      row.hidden = !p || (!!allShown && !plates.has(p.plate)); // biển vừa xoá khỏi kho thì ẩn
      if (p) row.querySelector("span").textContent = priceText(p);
    });
    const n = rows.filter((row) => !row.hidden).length;
    box.hidden = !n;
    box.querySelector("small").textContent = `${n} biển`;
  });
  $("allCount").textContent = allShown ? `${list.length} trong ${DATA.length} biển` : "";
  $("allPdf").textContent = allShown ? `Tải PDF ${list.length} biển đang lọc` : "Tải danh sách PDF";
}

/* ====== TRANG RIÊNG CỦA MỘT BIỂN ====== */
// Trang được tạo sẵn (tools/build-plates.mjs); ở đây cập nhật giá mới nhất và gắn nút bấm
const ownPlate = document.body.dataset.plate;
function renderPlatePage() {
  if (!ownPlate) return;
  const p = DATA.find((x) => x.plate === ownPlate);
  $("pGone").hidden = !!p;
  $("pBuy").hidden = $("pSave").hidden = $("pPrice").hidden = $("pBar").hidden = $("pOwn").hidden = !p;
  if (p) { $("pPrice").textContent = $("pBar").textContent = priceText(p); setZalo($("pZalo"), plateMessage(p)); addSeen(p.plate); tick("xem", p.plate); }
  document.querySelectorAll("#pSimilar [data-plate]").forEach((a) => {
    const x = DATA.find((y) => y.plate === a.dataset.plate);
    if (x) a.querySelector("b").textContent = priceText(x);
    else a.remove();
  });
}
if (ownPlate) {
  const p = parsePlateInput(ownPlate);
  document.querySelectorAll("[data-zalo]").forEach((a) => setZalo(a, plateMessage(p))); // mọi nút Zalo trên trang đều hỏi biển này
  resetCall($("bien"), ownPlate);
  let poem = 0;
  $("pPoemNext").addEventListener("click", () => { $("pPoem").innerHTML = poemHTML(p.digits, ++poem); });
  $("pPoemCopy").addEventListener("click", () => copyPoem(ownPlate, $("pPoem")));
  $("pShare").addEventListener("click", () => openShare(p));
  $("pCopy").addEventListener("click", async () => toast((await copy(plateLink(ownPlate))) ? "Đã sao chép link biển số." : "Không sao chép được, bạn hãy chép link trên thanh địa chỉ."));
}

/* ====== BIỂN THAY THẾ ====== */
// Link của biển đã gỡ: trang 404 (/bien/99a-97899) hoặc bien-thay-the?bien=99A-978.99
const lostPlate = document.body.dataset.lost
  ? slugPlate((location.pathname.match(/\/bien\/([^/.]+)/) || [])[1] || new URLSearchParams(location.search).get("bien") || "") : null;
const lostURL = (plate) => new URL(`bien-thay-the?bien=${encodeURIComponent(plate)}`, document.baseURI).href;

// Biển gần giống nhất với các biển không còn, chia đều cho từng biển
function insteadOf(plates, have, max) {
  const lists = plates.map((s) => similarTo(parsePlateInput(s), DATA, 1, max)), out = new Set();
  for (let i = 0; i < max; i++) for (const l of lists) if (l[i] && !have.includes(l[i]) && out.size < max) out.add(l[i]);
  return [...out];
}

function renderLost() {
  if (!lostPlate) return;
  // Biển vừa thêm vào kho, trang riêng chưa kịp tạo: mở thẳng ở trang chủ
  if (DATA.some((p) => p.plate === lostPlate)) return location.replace(new URL(`./#plate=${encodeURIComponent(lostPlate)}`, document.baseURI).href);
  const list = insteadOf([lostPlate], [], 12);
  $("altTitle").textContent = `Biển ${lostPlate} không còn trong kho`;
  $("altNote").textContent = list.length ? `Bạn xem ${list.length} biển gần giống đang có bên dưới, hoặc nhắn Zalo để Tiên Phong tìm giúp biển tương tự.` : "Bạn nhắn Zalo để Tiên Phong tìm giúp biển tương tự.";
  $("altStock").hidden = !list.length;
  $("altList").innerHTML = list.map(cardHTML).join("");
}
if (lostPlate) {
  document.title = `Biển ${lostPlate} | Tiên Phong`;
  $("altTitle").textContent = `Biển ${lostPlate}`;
  $("altNote").textContent = "Đang kiểm tra kho…";
  setZalo($("altZalo"), `Mình đang tìm biển ${lostPlate} hoặc biển tương tự. Nhờ Tiên Phong tìm giúp ạ.`);
}

/* ====== TRA CỨU PHẠT NGUỘI ====== */
// Cổng của Cục CSGT chỉ trả kết quả sau khi chủ xe xác thực qua VNeTraffic, nên trang này
// chỉ chuẩn bị biển số đúng dạng và dẫn tới kênh chính thức. Biển số không gửi đi đâu.
if ($("fineForm")) {
  let typed = "";
  const setFine = (raw, scroll) => {
    const p = parsePlateInput(raw), ok = !!p?.head;
    $("fineError").hidden = ok;
    $("fineQ").setAttribute("aria-invalid", !ok);
    if (!ok) return;
    typed = p.plate.replace(/[^0-9A-Z]/g, "");
    $("fineQ").value = p.plate;
    renderStage(p);
    $("fineTitle").textContent = `Tra phạt nguội cho biển ${p.plate}`;
    $("fineCode").innerHTML = `Khi được hỏi biển số, bạn nhập liền: <b>${typed}</b>`;
    $("fineCopy").hidden = false;
    $("fineCar").hidden = p.vehicle === "Xe máy"; // xe máy không đăng kiểm định kỳ
    if (scroll) $("tra").scrollIntoView();
  };
  $("fineForm").addEventListener("submit", (e) => { e.preventDefault(); $("fineQ").blur(); setFine($("fineQ").value, true); });
  $("fineCopy").addEventListener("click", async () => toast((await copy(typed)) ? `Đã sao chép ${typed}.` : "Không sao chép được, bạn nhập tay giúp nhé."));
  document.querySelectorAll("[data-official]").forEach((a) => a.addEventListener("click", () => {
    if (typed) copy(typed).then((ok) => ok && toast(`Đã sao chép ${typed}. Bạn dán vào ô biển số nhé.`));
  }));
  // Điện thoại chỉ cần nút tải ứng dụng đúng hệ máy
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent), android = /Android/.test(navigator.userAgent);
  if (ios || android) $(ios ? "getAndroid" : "getIos").hidden = true;
  renderStage(parsePlateInput("30K-686.79"));
  const first = new URLSearchParams(location.search).get("bien");
  if (first) { $("fineQ").value = first; setFine(first, true); }
}

/* ====== HỒ SƠ CẦN CHUẨN BỊ ====== */
// Giấy tờ đã đánh dấu chỉ nhớ trên máy của khách, không gửi đi đâu
if ($("docWho")) {
  const KEY = "tienphong-hoso", lists = [...document.querySelectorAll("[data-docs]")], tabs = [...$("docWho").querySelectorAll("button")];
  let done = {}, who = "";
  try { done = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { /* chế độ riêng tư hoặc dữ liệu hỏng */ }
  const box = () => lists.find((x) => x.dataset.docs === who);
  const rows = () => [...box().querySelectorAll("label")].map((l) => [l.textContent, l.firstElementChild.checked]);
  const update = () => {
    const all = rows(), have = all.filter(([, on]) => on).map(([t]) => t), miss = all.filter(([, on]) => !on).map(([t]) => t);
    $("docCount").textContent = miss.length ? `Đã có ${have.length}/${all.length} giấy tờ.` : `Đủ ${all.length}/${all.length} giấy tờ, bạn có thể gửi hồ sơ.`;
    const lines = (head, list) => list.length && `${head}:\n${list.map((t) => `- ${t}`).join("\n")}`;
    setZalo($("docZalo"), ["Chào Tiên Phong, mình chuẩn bị hồ sơ mua biển số.", `Người đứng tên: ${tabs.find((b) => b.dataset.who === who).querySelector("strong").textContent}`,
      lines("Đã có", have), have.length && lines("Còn thiếu", miss), "Nhờ Tiên Phong kiểm tra giúp mình."].filter(Boolean).join("\n"));
  };
  const choose = (id) => {
    who = lists.some((x) => x.dataset.docs === id) ? id : lists[0].dataset.docs;
    lists.forEach((x) => { x.hidden = x.dataset.docs !== who; });
    tabs.forEach((b) => b.setAttribute("aria-pressed", b.dataset.who === who));
    update();
  };
  lists.forEach((x) => x.querySelectorAll("input").forEach((i, n) => { i.checked = Array.isArray(done[x.dataset.docs]) && done[x.dataset.docs].includes(n); }));
  $("docWho").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    choose(b.dataset.who);
    history.replaceState(history.state, "", `${location.pathname}?ai=${who}`);
    if (innerWidth < 961) $("hoso").scrollIntoView();
  });
  $("hoso").addEventListener("change", () => {
    done[who] = rows().flatMap(([, on], n) => (on ? [n] : []));
    try { localStorage.setItem(KEY, JSON.stringify(done)); } catch { /* chế độ riêng tư: chỉ nhớ tới khi đóng trang */ }
    update();
  });
  $("docCopy").addEventListener("click", async () => toast((await copy([box().querySelector("h2").textContent, ...rows().map(([t]) => `- ${t}`)].join("\n"))) ? "Đã sao chép danh sách giấy tờ." : "Không sao chép được, bạn chụp màn hình giúp nhé."));
  choose(new URLSearchParams(location.search).get("ai"));

  const car = () => {
    const at = $("carAt").value, [city, other] = $("carKind").selectedOptions[0].dataset.fee.split("|");
    document.querySelectorAll("[data-car]").forEach((x) => { x.hidden = x.dataset.car !== $("carFrom").value; });
    $("carFee").hidden = !at;
    if (at) $("carFee").innerHTML = `Lệ phí đăng ký và cấp biển tại ${esc(at)}: <b>${/^(Hà Nội|TP HCM)$/.test(at) ? city : other}</b>`;
  };
  $("carForm").addEventListener("change", car);
  $("carForm").addEventListener("submit", (e) => e.preventDefault());
  car();
}

/* ====== BIỂN GẮN TRÊN XE Ở ĐẦU TRANG ====== */
const autoplay = !matchMedia("(prefers-reduced-motion:reduce)").matches;
const cars = [...document.querySelectorAll(".slide--xe .car__plate")]; // xe giữa, trái, phải
const phone = matchMedia("(max-width:640px)"); // điện thoại chỉ thấy xe giữa
let picks = [];
let pickAt = 0; // số lần đã gắn biển, dùng để biết xe và biển kế tiếp

function mountPlate(btn, p) {
  btn.innerHTML = plateHTML(p);
  btn.dataset.view = p.plate;
  btn.setAttribute("aria-label", `Xem chi tiết biển ${p.plate}, ${priceText(p)}`);
  if (!btn.hidden) { btn.classList.remove("on"); void btn.offsetWidth; } // đang hiện thì chạy lại hiệu ứng gắn biển
  btn.hidden = false;
  btn.classList.add("on");
}

function nextPlate() {
  mountPlate(cars[phone.matches ? 0 : pickAt % cars.length], picks[pickAt % picks.length]);
  pickAt++;
}

function renderShow() {
  if (!cars.length) return;
  // Biển ô tô hiếm nhất trước, mỗi đầu biển tối đa 3 để đa dạng
  const rank = Object.keys(BEAUTY);
  const perHead = {};
  picks = DATA.filter((p) => p.vehicle === "Ô tô")
    .sort((a, b) => rank.indexOf(a.beauty) - rank.indexOf(b.beauty) || b.price - a.price)
    .filter((p) => (perHead[p.head] = (perHead[p.head] || 0) + 1) <= 3)
    .slice(0, 40);
  $("showNote").classList.toggle("cho", !picks.length);
  pickAt = 0;
  if (!picks.length) return;
  // Lúc đầu giữ đúng số trên ảnh nếu biển đó còn trong kho
  cars.forEach((btn, i) => mountPlate(btn, DATA.find((p) => p.plate === btn.dataset.start) || picks[i % picks.length]));
  pickAt = cars.length;
  $("tilePlate").innerHTML = plateHTML(picks[Math.min(15, picks.length - 1)]);
  fillSlides();
}

/* ====== BANNER LỚN TỰ TRƯỢT ====== */
// Banner mở đầu do đoạn mã trong index.html chọn. Ảnh của banner khác chỉ tải khi sắp tới lượt để đỡ tốn dữ liệu của khách.
const slides = [...document.querySelectorAll("#show .slide")], fleet = document.querySelector("#show .slide--xe"); // fleet: banner dàn xe, biển tự đổi
const saveData = !!navigator.connection?.saveData; // khách bật tiết kiệm dữ liệu thì không tự trượt
let slideAt = Math.max(0, slides.findIndex((s) => s.classList.contains("now"))), slideReady = [];
const nextSlide = (by) => slides.indexOf(slideReady[(slideReady.indexOf(slides[slideAt]) + by + slideReady.length) % slideReady.length]);
const keepSlide = () => store("bannerLon", slides[slideAt].className.match(/slide--(\w+)/)[1]);
// Nhóm biển cho từng banner; banner không đủ biển thì bỏ qua
const SLIDE_PLATES = {
  top: () => true,
  lon: (p) => KINDS["so-to"].test(p.digits),
  kep: (p) => KINDS["lap-kep"].test(p.digits),
  re: (p) => p.price > 0 && p.price < 100,
  hn: (p) => /^(29|30)/.test(p.head),
  tam: (p) => p.tags.some((b) => b.startsWith("Tam hoa")),
  bien: (p) => p.tags.includes("Lộc phát"),
  ngay: (p) => p.tags.includes("Thần tài"),
  phong: (p) => p.price >= 150,
  ho: () => true,
};
function fillSlides() {
  const used = new Set(cars.map((b) => b.dataset.view)), byPrice = DATA.filter((p) => p.vehicle === "Ô tô").sort((a, b) => b.price - a.price);
  for (const key in SLIDE_PLATES) {
    const box = document.querySelector(`.slide--${key}`), slots = box.querySelectorAll("[data-slot]");
    const list = byPrice.filter((p) => !used.has(p.plate) && SLIDE_PLATES[key](p)).slice(0, slots.length);
    box.dataset.full = list.length === slots.length ? "1" : "";
    if (!box.dataset.full) continue;
    list.forEach((p, i) => { used.add(p.plate); mountPlate(slots[i], p); });
  }
  // Banner dàn xe không lặp lại biển của các banner khác
  const rest = picks.filter((p) => !used.has(p.plate) || cars.some((b) => b.dataset.view === p.plate)).slice(0, 16);
  if (rest.length > cars.length) picks = rest;
  slideReady = slides.filter((s) => s === fleet || s.dataset.full);
  drawSlideNav();
  if (!slideReady.includes(slides[slideAt])) goSlide(slides.indexOf(slideReady.find((s) => slides.indexOf(s) > slideAt) || fleet)); // banner mở đầu không đủ biển
  if (saveData || slideReady.length < 2) return;
  if (document.readyState === "complete") slideImage(slides[nextSlide(1)]);
  else addEventListener("load", () => slideImage(slides[nextSlide(1)]), { once: true });
}
// Tải ảnh của một banner; ảnh lỗi thì bỏ banner đó
function slideImage(s) {
  return s.ready ||= (async () => {
    const img = s.querySelector("img") || anhBanner(s);
    try { await img.decode(); return true; } catch {
      if (s === slides[slideAt]) return true;
      img.parentNode.remove();
      slideReady = slideReady.filter((x) => x !== s);
      drawSlideNav();
      return false;
    }
  })();
}
if (document.documentElement.classList.contains("tet")) document.querySelectorAll("#show [data-tet]:not(.slide)").forEach((b) => { b.textContent = b.dataset.tet; });
if (slides.length) { $("showNote").innerHTML = slides[slideAt].querySelector("p").innerHTML; keepSlide(); }
let slidesPaused = !autoplay || saveData;
function drawSlideNav() {
  const now = slides[slideAt];
  $("showNav").hidden = slideReady.length < 2;
  $("showNav").innerHTML = slideReady.map((s, i) => `<button type="button" data-slide="${slides.indexOf(s)}" aria-label="Banner lớn ${i + 1}" aria-current="${s === now}"></button>`).join("")
    + (autoplay ? `<button type="button" class="ads__stop" data-slide-stop data-paused="${slidesPaused ? "1" : ""}" aria-label="${slidesPaused ? "Cho banner lớn tự trượt" : "Dừng banner lớn"}"></button>` : "");
}
async function goSlide(to, back) {
  goSlide.to = to; // bấm liên tiếp thì chỉ chuyển tới banner bấm sau cùng
  if (to === slideAt || !slideReady.includes(slides[to]) || !(await slideImage(slides[to])) || goSlide.to !== to || to === slideAt) return;
  const from = slides[slideAt], next = slides[to];
  slides.forEach((s) => s.classList.remove("now", "out", "in", "back"));
  if (autoplay) { from.classList.add("out"); next.classList.add("in"); if (back) { from.classList.add("back"); next.classList.add("back"); } }
  next.classList.add("now");
  slideAt = to;
  keepSlide();
  if (!saveData) slideImage(slides[nextSlide(back ? -1 : 1)]);
  $("showNote").innerHTML = next.querySelector("p").innerHTML;
  $("showNav").querySelectorAll("[data-slide]").forEach((b) => b.setAttribute("aria-current", Number(b.dataset.slide) === to));
  // Rời banner dàn xe thì đổi sẵn biển khác cho lượt sau
  clearTimeout(goSlide.t);
  goSlide.t = setTimeout(() => { from.classList.remove("out", "back"); if (from === fleet && slides[slideAt] !== fleet && picks.length > cars.length) cars.forEach(nextPlate); }, 1000);
}
const turnSlide = (by) => goSlide(nextSlide(by), by < 0);
if (slides.length) {
  let held = false, seen = true, last = Date.now(), x0 = null, y0 = 0;
  const show = $("show");
  $("showNav").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    last = Date.now();
    if ("slideStop" in b.dataset) { slidesPaused = !slidesPaused; drawSlideNav(); $("showNav").querySelector("[data-slide-stop]").focus({ preventScroll: true }); }
    else goSlide(Number(b.dataset.slide), Number(b.dataset.slide) < slideAt);
  });
  show.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") held = true; });
  show.addEventListener("pointerleave", () => { held = false; });
  show.addEventListener("touchstart", (e) => { x0 = e.touches.length === 1 ? e.touches[0].clientX : null; y0 = e.touches[0].clientY; last = Date.now(); }, { passive: true });
  show.addEventListener("touchend", (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
    if (Math.abs(dx) > 40 && Math.abs(dx) > 1.5 * Math.abs(dy)) turnSlide(dx < 0 ? 1 : -1);
    last = Date.now();
  }, { passive: true });
  if (window.IntersectionObserver) new IntersectionObserver(([x]) => { seen = x.isIntersecting; }, { threshold: 0.4 }).observe(show);
  setInterval(() => {
    if (held || slidesPaused || !seen || document.hidden || slideReady.length < 2 || document.querySelector("dialog[open]") || root.classList.contains("finding") || show.contains(document.activeElement)) { last = Date.now(); return; }
    if (Date.now() - last >= 5500) { last = Date.now(); turnSlide(1); }
  }, 500);
}

function renderMotoTile() {
  if (!$("motoPlates")) return;
  const rank = Object.keys(BEAUTY);
  $("motoPlates").innerHTML = DATA.filter((p) => p.vehicle === "Xe máy")
    .sort((a, b) => rank.indexOf(a.beauty) - rank.indexOf(b.beauty) || b.price - a.price)
    .slice(0, 1).map(bikeHTML).join("").replace("<img ", '<img loading="lazy" ').replace("xe-may.webp", "xe-may-nho.webp");
}

// Ô chọn nhanh: mỗi ô một tấm biển thật trong kho và số biển đang có
function renderPicks() {
  const used = new Set();
  const cars = DATA.filter((p) => p.vehicle === "Ô tô").sort((a, b) => b.price - a.price);
  document.querySelectorAll("[data-pick]").forEach((a) => {
    const [g, v] = a.dataset.pick.split(":");
    const fits = (p) => (g === "tail" ? p.digits.endsWith(v) : GROUPS[g].test(p, new Set([v])));
    const pool = DATA.filter(fits);
    const star = cars.find((p) => pool.includes(p) && !used.has(p.plate)) || pool[0];
    a.hidden = !star;
    if (!star) return;
    if (a.querySelector("[data-show]")) { used.add(star.plate); a.querySelector("[data-show]").innerHTML = plateHTML(star); }
    a.querySelector("small").textContent = `${pool.length} biển`;
  });
}


/* ====== BANNER TỰ LƯỚT ====== */
// Khách vuốt tay được; tự lướt mỗi 5 giây, dừng khi đang chạm, trỏ chuột, bấm Dừng hoặc banner khuất màn hình.
function renderAds() {
  const cars = DATA.filter((p) => p.vehicle === "Ô tô").sort((a, b) => b.price - a.price), used = new Set(); // không lặp biển giữa các banner
  document.querySelectorAll("[data-ad]").forEach((box) => {
    const [g, v] = box.dataset.ad.split(":");
    const list = g === "tet" ? ["Lộc phát", "Thần tài", "Tam hoa"].reduce((out, t) => [...out, cars.find((p) => p.tags.includes(t) && p.price && p.price < 200 && !out.includes(p))], []).filter(Boolean)
      : g === "budget" && !v ? BANDS.slice(1, 4).map(([name]) => cars.find((p) => p.band === name && !used.has(p))).filter(Boolean)
      : (v === "Xe máy" ? DATA : cars).filter((p) => !used.has(p) && GROUPS[g].test(p, new Set([v]))).sort((a, b) => b.price - a.price).slice(0, 3);
    list.forEach((p) => used.add(p));
    box.innerHTML = list.map(plateHTML).join("");
  });
  const copyAd = $("adsTrack")?.lastElementChild.querySelector("[data-ad]"); // bản sao của banner đầu, hiện đúng biển như banner đầu
  if (copyAd) copyAd.innerHTML = document.querySelector("[data-ad]").innerHTML;
}

// Mùa Tết (thẻ html có class tet, đặt ở đầu trang): hiện banner Tết thay banner tam hoa, thêm cánh đào rơi ở đầu trang chủ
const TET = document.documentElement.classList.contains("tet");
document.querySelectorAll(TET ? ".ad--thuong" : ".ad--tet").forEach((a) => a.remove());
document.querySelectorAll(".ad--tet").forEach((a) => {
  const today = new Date(Date.now() + 7 * 36e5).toISOString().slice(0, 10); // ngày theo giờ Việt Nam
  const days = Math.round((Date.parse(a.dataset.tet) - Date.parse(today)) / 864e5);
  a.querySelector("small").textContent = days > 0 ? `Còn ${days} ngày nữa là Tết` : "Chúc mừng năm mới";
});
if (TET && autoplay) document.querySelector(".hero")?.insertAdjacentHTML("beforeend", `<div class="roi" aria-hidden="true">${[6, 17, 29, 38, 52, 63, 74, 82, 93].map((x, i) => `<i style="left:${x}%;--s:${[14, 10, 17, 12, 15, 10, 18, 12, 14][i]}px;--t:${[13, 17, 11, 19, 14, 21, 12, 16, 18][i]}s;--d:-${i * 3.1}s;--x:${[60, -40, 90, 50, -70, 40, -60, 80, -50][i]}px"></i>`).join("")}</div>`);

if ($("adsTrack")) {
  const track = $("adsTrack"), nav = $("adsNav"), n = track.children.length;
  let held = false, seenAds = true, paused = !autoplay, at = Math.round(track.scrollLeft / track.clientWidth) || 0; // banner mở đầu do đoạn mã trong index.html chọn
  const copyAd = track.firstElementChild.cloneNode(true); // bản sao ở cuối để lướt nối vòng về đầu
  copyAd.setAttribute("aria-hidden", "true");
  copyAd.tabIndex = -1;
  track.append(copyAd);
  nav.innerHTML = [...Array(n).keys()].map((i) => `<button type="button" data-ad-to="${i}" aria-label="Banner ${i + 1}"></button>`).join("") + (autoplay ? `<button type="button" class="ads__stop" id="adsStop"></button>` : "");
  nav.hidden = false;
  const mark = () => nav.querySelectorAll("[data-ad-to]").forEach((b, i) => b.setAttribute("aria-current", i === at % n));
  const showStop = () => { if (autoplay) { $("adsStop").setAttribute("aria-label", paused ? "Cho banner tự lướt" : "Dừng banner"); $("adsStop").dataset.paused = paused ? "1" : ""; } };
  const go = (i, smooth = autoplay) => track.scrollTo({ left: i * track.clientWidth, behavior: smooth ? "smooth" : "instant" });
  const keep = () => store("bannerNho", track.children[at].getAttribute("href"));
  const settle = () => { // dừng ở bản sao thì nhảy về banner đầu, mắt không nhận ra
    at = Math.round(track.scrollLeft / track.clientWidth);
    if (at >= n) { at = 0; go(0, false); }
    mark();
    keep();
  };
  track.addEventListener("scroll", () => { clearTimeout(settle.t); settle.t = setTimeout(settle, 120); }, { passive: true });
  addEventListener("resize", () => go(at, false));
  nav.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.id === "adsStop") { paused = !paused; showStop(); } else go(Number(b.dataset.adTo));
  });
  for (const [type, on] of [["pointerenter", true], ["pointerleave", false], ["touchstart", true], ["touchend", false], ["touchcancel", false]]) $("ads").addEventListener(type, (e) => { if (e.pointerType !== "touch") held = on; }, { passive: true });
  if (window.IntersectionObserver) new IntersectionObserver(([x]) => { seenAds = x.isIntersecting; }, { threshold: 0.5 }).observe(track);
  let last = Date.now();
  track.addEventListener("scroll", () => { last = Date.now(); }, { passive: true });
  setInterval(() => {
    if (held || paused || !seenAds || document.hidden || document.querySelector("dialog[open]") || track.contains(document.activeElement)) { last = Date.now(); return; }
    if (Date.now() - last >= 4600) { last = Date.now(); go(at + 1); }
  }, 400);
  mark();
  keep();
  showStop();
}

// Ảnh nền xe máy của banner nhỏ: đợi trang hiện xong mới tải
if ($("ads")) { if (document.readyState === "complete") $("ads").classList.add("du"); else addEventListener("load", () => $("ads").classList.add("du"), { once: true }); }

/* ====== TÌM & LỌC ====== */
const oneOf = (values) => (p, set) => values(p).some((v) => set.has(v));
const GROUPS = {
  vehicle: { title: "Loại biển", param: "xe", options: () => VEHICLES, test: oneOf((p) => [p.vehicle]) },
  beauty: { title: "Dạng biển", param: "dang", options: () => FORMS, test: oneOf((p) => p.tags) },
  kind: { title: "Kiểu số", param: "kieu", options: () => Object.keys(KIND_NAMES), label: (v) => KIND_NAMES[v], test: (p, set) => [...set].some((v) => KINDS[v].test(p.digits)) },
  budget: { title: "Ngân sách", param: "gia", options: () => BANDS.map((b) => b[0]), test: oneOf((p) => [p.band]) },
  region: { title: "Tỉnh thành", param: "tinh", options: regionsByCount, test: oneOf((p) => [p.region]) },
  menh: { title: "Hợp mệnh", param: "menh", options: () => MENH, label: (v) => `Mệnh ${v}`, test: oneOf((p) => p.menh) },
  nut: { title: "Số nút", param: "nut", options: () => ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"], label: (v) => `${v} nút`, test: oneOf((p) => [String(soNut(p.digits).nut)]) },
  avoid: { title: "Tránh số", param: "tranh", options: () => ["4", "7"], label: (v) => `Không có số ${v}`, test: (p, set) => ![...set].some((d) => p.digits.includes(d)) },
};
const picked = Object.fromEntries(Object.keys(GROUPS).map((g) => [g, new Set()]));

function regionsByCount(list = POOL) {
  const count = {};
  list.forEach((p) => (count[p.region] = (count[p.region] || 0) + 1));
  return Object.keys(count).sort((a, b) => (a === "Khác") - (b === "Khác") || count[b] - count[a]);
}

function matcher(raw) {
  const conds = readQuery(raw), match = (p) => conds.every((c) => c.t(p));
  match.conds = conds;
  return match;
}

// Thứ tự "Đề xuất": biển giá trị cao lên trước, xen kẽ các mức giá để ai cũng thấy biển vừa túi tiền
function suggest(list) {
  const pool = [...list].sort((a, b) => b.price - a.price), out = [];
  const lanes = BANDS.map(([name]) => pool.filter((p) => p.band === name)), turn = [4, 3, 4, 2, 4, 1, 4, 0];
  while (lanes.some((l) => l.length)) for (const i of turn) if (lanes[i].length) out.push(lanes[i].shift());
  return [...out, ...pool.filter((p) => !p.band)];
}

// Không có biển khớp: những biển đáp ứng được nhiều điều kiện nhất
function nearest(conds, max = 8) {
  const groups = Object.keys(GROUPS).filter((g) => picked[g].size);
  const rate = (p) => closeness(p, conds) + groups.reduce((sum, g) => sum + (GROUPS[g].test(p, picked[g]) ? 2 : g === "vehicle" ? -6 : 0), 0);
  return suggest(POOL.length ? POOL : DATA).map((p) => [p, rate(p)]).filter(([, n]) => n > 0).sort((a, b) => b[1] - a[1]).slice(0, max).map(([p]) => p);
}

// Lọc theo mọi nhóm, trừ nhóm "skip" (dùng để đếm số biển của từng lựa chọn)
const passes = (p, skip) => Object.keys(GROUPS).every((g) => g === skip || !picked[g].size || GROUPS[g].test(p, picked[g]));
const filtered = (match, skip) => POOL.filter((p) => match(p) && passes(p, skip));

const labelOf = (g, v) => (GROUPS[g].label ? GROUPS[g].label(v) : v);

// Các nhóm khách hay dùng hiện sẵn trên danh sách, không phải mở Bộ lọc
const FAST = ["vehicle", "region", "budget"];
const optHTML = (g, v, n) => `<button class="opt" type="button" data-opt="${g}:${esc(v)}" aria-pressed="${picked[g].has(v)}"${n || picked[g].has(v) ? "" : " disabled"}>${esc(labelOf(g, v))}<span>${n}</span></button>`;

// Nhóm ít lựa chọn là nút bấm, nhóm nhiều lựa chọn là danh mục sổ xuống.
// all: các biển của danh sách đang xem; poolOf(g): các biển còn lại khi bỏ qua lựa chọn của nhóm g, dùng để đếm.
// Mục kho chưa có biển thì mờ đi, Sheet có biển là tự chọn được.
const FAST_ALL = { region: "Tất cả tỉnh thành", budget: "Tất cả mức giá" };
function drawFast(all, poolOf) {
  const html = FAST.map((g) => {
    const has = (v) => (p) => GROUPS[g].test(p, new Set([v])), names = GROUPS[g].options(DATA), set = picked[g];
    const now = names.filter((v) => !(g === scopeGroup && v === scopeValue) && (set.has(v) || all.some(has(v))));
    if (!now.length) return "";
    const pool = poolOf(g), count = (v) => pool.filter(has(v)).length;
    if (!FAST_ALL[g]) return `<div role="group" aria-label="${GROUPS[g].title}">${(now.length === 1 ? names : now).map((v) => optHTML(g, v, count(v))).join("")}</div>`;
    const item = (v, n) => `<option value="${esc(v)}"${set.size === 1 && set.has(v) ? " selected" : ""}${n || set.has(v) ? "" : " disabled"}>${esc(v)}${n ? ` (${n})` : ""}</option>`;
    const rest = g === "region" ? Object.keys(PROVINCES).filter((v) => !now.includes(v)).sort((a, b) => a.localeCompare(b, "vi")) : [];
    return `<select data-fast="${g}" aria-label="${GROUPS[g].title}"${set.size ? ' class="on"' : ""}>${set.size > 1 ? `<option selected disabled>${[...set].map(esc).join(", ")}</option>` : ""}<option value="">${set.size ? FAST_ALL[g] : GROUPS[g].title}</option>${
      (g === "region" ? now : names).map((v) => item(v, count(v))).join("")}${rest.length ? `<optgroup label="Chưa có biển">${rest.map((v) => item(v, 0)).join("")}</optgroup>` : ""}</select>`;
  }).join("");
  // Vẽ lại mà vẫn giữ nút, danh mục đang chọn bằng bàn phím
  const box = $("fast"), at = box.contains(document.activeElement) && document.activeElement.dataset;
  box.innerHTML = html;
  box.hidden = !html;
  if (at) [...box.querySelectorAll("[data-opt],[data-fast]")].find((b) => b.dataset.opt === at.opt && b.dataset.fast === at.fast)?.focus({ preventScroll: true });
}

// Trang có danh sách riêng (tất cả biển, năm sinh, hợp mệnh): vẽ lọc nhanh cho danh sách đó, trả về các biển khớp
function fastFilter(all) {
  const u = new URLSearchParams(location.search);
  if (!fastFilter.read) { // mở một biển rồi quay lại thì lựa chọn vẫn còn; tải lại trang thì bỏ
    fastFilter.read = true;
    if (!reloaded) for (const g of FAST) { const ok = GROUPS[g].options(DATA); picked[g] = new Set((u.get(GROUPS[g].param) || "").split("|").filter((v) => ok.includes(v))); }
  }
  if (all.length && !all.some((p) => passes(p))) FAST.forEach((g) => picked[g].clear()); // đổi năm, đổi mệnh mà lựa chọn cũ không còn biển nào
  drawFast(all, (g) => all.filter((p) => passes(p, g)));
  for (const g of FAST) if (picked[g].size) u.set(GROUPS[g].param, [...picked[g]].join("|")); else u.delete(GROUPS[g].param);
  const qs = u.toString();
  if (`${qs && "?"}${qs}` !== location.search) history.replaceState(history.state, "", location.pathname + (qs ? `?${qs}` : "") + location.hash);
  return all.filter((p) => passes(p));
}
const fastQuery = () => FAST.filter((g) => picked[g].size).map((g) => `&${GROUPS[g].param}=${encodeURIComponent([...picked[g]].join("|"))}`).join("");

function renderGroups(match) {
  const active = $("groups").contains(document.activeElement) && document.activeElement.dataset, focus = active && (active.add || active.opt?.split(":")[0]), same = active && active.opt;
  const groups = Object.entries(GROUPS).map(([g, def]) => {
    const pool = filtered(match, g);
    const opts = def.options()
      .filter((v) => !(g === scopeGroup && v === scopeValue) && (g === "avoid" || picked[g].has(v) || POOL.some((p) => def.test(p, new Set([v])))))
      .map((v) => [v, pool.filter((p) => def.test(p, new Set([v]))).length]);
    return [g, def.title, opts];
  });
  $("groups").innerHTML = groups.map(([g, title, opts]) => {
    const help = g === "menh" ? ` <a href="bien-so-hop-menh">Xem mệnh theo năm sinh</a>` : "";
    if (!opts.length) return "";
    if (opts.length <= 3) return `<fieldset><legend>${title}</legend><div class="opts">${opts.map(([v, n]) => optHTML(g, v, n)).join(" ")}${help}</div></fieldset>`;
    // Nhiều lựa chọn thì là danh mục sổ xuống; chọn được nhiều mục, mục đã chọn hiện thành nút để bỏ
    const set = picked[g], rest = opts.filter(([v]) => !set.has(v));
    return `<fieldset><legend>${title}</legend><select data-add="${g}" aria-label="${title}"><option value="">${set.size ? "Chọn thêm" : "Tất cả"}</option>${rest.map(([v, n]) => `<option value="${esc(v)}"${n ? "" : " disabled"}>${esc(labelOf(g, v))} (${n})</option>`).join("")}</select>${set.size || help ? `<div class="opts">${[...set].map((v) => `<button class="opt" type="button" data-opt="${g}:${esc(v)}" aria-pressed="true" aria-label="Bỏ lọc ${esc(labelOf(g, v))}">${esc(labelOf(g, v))} ×</button>`).join(" ")}${help}</div>` : ""}</fieldset>`;
  }).join("");
  drawFast(POOL, (g) => filtered(match, g));
  if (focus) ([...$("groups").querySelectorAll("[data-opt]")].find((b) => b.dataset.opt === same) || $("groups").querySelector(`[data-add="${focus}"]`))?.focus({ preventScroll: true });
}

function renderTags() {
  const tags = Object.keys(GROUPS).flatMap((g) => [...picked[g]].map((v) => [`${g}:${v}`, labelOf(g, v)]));
  const more = tags.filter(([k]) => !FAST.includes(k.split(":")[0])); // nhóm lọc nhanh đã sáng nút ở trên, không nhắc lại
  $("tags").innerHTML = more.map(([k, t]) => `<button type="button" data-opt="${esc(k)}" aria-label="Bỏ lọc ${esc(t)}">${esc(t)} ×</button>`).join("") +
    (tags.length > 1 ? `<button type="button" data-reset>Xoá tất cả</button>` : "");
  $("tags").hidden = !$("tags").innerHTML;
  $("filtersText").textContent = tags.length ? `Bộ lọc (${tags.length})` : "Bộ lọc";
}

// Vài biển khớp hiện ngay dưới ô tìm, khách đang gõ hay đang chọn không phải đóng bảng lọc mới thấy
function renderPeek(other) {
  const asked = $("q").value.trim() || Object.values(picked).some((s) => s.size), list = (shown.length ? shown : near).slice(0, 8);
  $("peek").hidden = !asked || !list.length;
  if ($("peek").hidden) return;
  $("peek").innerHTML = `<p>${shown.length ? `${shown.length} biển khớp` : other ? "Chưa có biển khớp, biển khác đang có:" : "Chưa có biển khớp, gần giống nhất:"}</p><div>${list.map((p) => `<button type="button" data-view="${esc(p.plate)}" aria-label="Xem biển ${esc(p.plate)}, ${esc(priceText(p))}">${plateHTML(p)}<b>${esc(priceText(p))}</b></button>`).join("")}</div>`;
}

// Lưu bộ lọc vào địa chỉ trang để khách gửi link, mở biển rồi quay lại không bị mất
function saveURL() {
  const u = new URLSearchParams();
  if ($("q").value.trim()) u.set("q", $("q").value.trim());
  for (const g in GROUPS) if (picked[g].size) u.set(GROUPS[g].param, [...picked[g]].join("|"));
  if ($("sort").value) u.set("sapxep", $("sort").value);
  const qs = u.toString();
  history.replaceState(history.state, "", location.pathname + (qs ? `?${qs}` : "") + location.hash);
}

// Khách bấm tải lại trang thì bỏ hết bộ lọc, coi như vào trang từ đầu.
// Trừ khi điện thoại tự nạp lại vì khách vừa sang Zalo hay ứng dụng khác: lúc đó trang bị đóng khi đang ẩn, không có pagehide.
const HIDDEN_KEY = "trang-an";
const reloaded = (() => {
  const nav = performance.getEntriesByType?.("navigation")[0];
  let hidden = "";
  try { hidden = sessionStorage.getItem(HIDDEN_KEY); } catch { /* chế độ riêng tư */ }
  return (nav ? nav.type === "reload" : performance.navigation?.type === 1) && hidden !== "1" && !document.wasDiscarded;
})();
{
  let leaving = false;
  const mark = () => { try { sessionStorage.setItem(HIDDEN_KEY, document.hidden && !leaving ? "1" : ""); } catch { /* chế độ riêng tư */ } };
  addEventListener("pagehide", () => { leaving = true; mark(); });
  addEventListener("pageshow", () => { leaving = false; mark(); });
  document.addEventListener("visibilitychange", mark);
}
function forgetFilters() {
  const u = new URLSearchParams(location.search), had = ["q", "sapxep", ...Object.values(GROUPS).map((g) => g.param)].filter((k) => u.has(k));
  if ($("heroQ")) $("heroQ").value = "";
  if (!had.length && location.hash !== "#loc") return;
  had.forEach((k) => u.delete(k));
  const qs = u.toString();
  history.scrollRestoration = "manual"; // danh sách đã khác, về đầu trang
  history.replaceState(history.state, "", location.pathname + (qs ? `?${qs}` : "") + (location.hash === "#loc" ? "" : location.hash));
  if (!location.hash) scrollTo(0, 0);
  addEventListener("load", () => setTimeout(() => { history.scrollRestoration = "auto"; }), { once: true });
}
if (reloaded && $("list")) forgetFilters();

// Đã bấm "Xem thêm" rồi sang trang khác, bấm quay lại thì hiện đủ số biển cũ và về đúng chỗ đang xem
const placeKey = () => `cho-dang-xem:${location.pathname}${location.search}`; // mỗi trang nhớ riêng
let cameBack = null;
if (!reloaded && performance.getEntriesByType?.("navigation")[0]?.type !== "navigate") {
  try { cameBack = JSON.parse(sessionStorage.getItem(placeKey())); } catch { /* chế độ riêng tư */ }
}
addEventListener("pagehide", () => { try { sessionStorage.setItem(placeKey(), JSON.stringify({ n: $("list") ? visible : 0, y: scrollY })); } catch { /* chế độ riêng tư */ } });
// Bấm So sánh trong danh sách đã lưu rồi quay lại thì danh sách mở lại như cũ
const SAVED_OPEN = "mo-da-luu";
$("savedCompare").addEventListener("click", () => { try { sessionStorage.setItem(SAVED_OPEN, location.pathname); } catch { /* chế độ riêng tư */ } });
function backToSaved() {
  try {
    const at = sessionStorage.getItem(SAVED_OPEN), back = performance.getEntriesByType?.("navigation")[0]?.type === "back_forward";
    if (at !== location.pathname) return;
    sessionStorage.removeItem(SAVED_OPEN);
    if (!back || $("savedBox").open) return;
    renderSaved();
    $("savedBox").showModal();
  } catch { /* chế độ riêng tư */ }
}
function backToPlace() {
  const at = cameBack;
  cameBack = null;
  if (!at || location.hash || Math.abs(scrollY - at.y) < 60) return;
  const go = () => scrollTo({ top: at.y, behavior: "instant" });
  go();
  if (document.readyState !== "complete") addEventListener("load", () => setTimeout(() => { if (Math.abs(scrollY - at.y) < innerHeight) go(); }), { once: true });
}

let early = false; // khách đã gõ hay chọn khi kho còn đang tải: giữ nguyên, không lấy lại từ địa chỉ trang
const markEarly = () => { if (!DATA.length) early = true; };
function readURL() {
  const u = new URLSearchParams(location.search), keep = early;
  early = false;
  if (!keep || !$("q").value) $("q").value = u.get("q") || "";
  if (!keep || !$("sort").value) $("sort").value = u.get("sapxep") || "";
  if ($("sort").selectedIndex < 0) $("sort").value = "";
  for (const g in GROUPS) {
    if (keep && picked[g].size) continue;
    const ok = GROUPS[g].options();
    picked[g] = new Set((u.get(GROUPS[g].param) || "").split("|").filter((v) => ok.includes(v)));
  }
}

function apply() {
  if (!DATA.length || !$("list")) return;
  const match = matcher($("q").value);
  shown = filtered(match);

  // Biển chưa có giá luôn xếp sau khi sắp theo giá
  const byPrice = (dir) => (a, b) => !a.price - !b.price || dir * (a.price - b.price);
  const sorts = {
    priceAsc: byPrice(1),
    priceDesc: byPrice(-1),
    plateAsc: (a, b) => a.plate.localeCompare(b.plate),
    moi: (a, b) => (b.fresh || "").localeCompare(a.fresh || ""),
  };
  const order = sorts[$("sort").value || match.conds.order];
  shown = order ? shown.sort(order) : suggest(shown);
  near = shown.length ? [] : nearest(match.conds);
  const other = !shown.length && !near.length; // không có biển nào gần giống thì giới thiệu biển đang có
  if (other) near = suggest(POOL).slice(0, 8);

  visible = Math.max(PAGE_SIZE, cameBack?.n || 0);
  $("count").textContent = shown.length === POOL.length ? `${POOL.length} biển` : `${shown.length} trong ${POOL.length} biển`;
  $("qClear").hidden = !$("q").value;
  $("filtersGo").textContent = shown.length ? `Xem ${shown.length} biển` : near.length ? `Không có, xem ${near.length} biển ${other ? "khác" : "gần giống"}` : "Không có, gửi yêu cầu tìm";
  renderGroups(match);
  renderTags();
  renderPeek(other);
  renderList();
  renderBulk();
  saveURL();
  if (!$("filters").hidden && !floating) pinFinder(); // danh sách vừa đổi: quay về đầu kết quả, thanh tìm kiếm vẫn ở trên cùng
  showNotice(shown.length ? "" : `<p>Kho chưa có biển khớp với lựa chọn của bạn. ${near.length ? `Bạn xem các biển ${other ? "khác đang có" : "gần giống"} bên dưới, hoặc để` : "Để"} lại yêu cầu, chúng tôi tìm giúp.</p>
    <button class="btn btn--gold" type="button" data-request>Gửi yêu cầu tìm biển</button>
    <button class="btn btn--line" type="button" data-reset>Xoá lọc</button>${near.length ? `
    <h3>${other ? "Biển khác đang có" : "Biển gần giống"}</h3><div class="list">${near.map(cardHTML).join("")}</div>` : ""}`);
}

function toggle(key) {
  const i = key.indexOf(":");
  const set = picked[key.slice(0, i)];
  const v = key.slice(i + 1);
  if (!set.delete(v)) set.add(v);
  refilter();
}

function refilter() {
  if ($("list")) return apply();
  renderMenhStock();
  renderYears();
  renderAll();
}

function clearAll() {
  $("q").value = "";
  for (const g in GROUPS) picked[g].clear();
}

function find(q, key) {
  markEarly();
  clearAll();
  $("q").value = q;
  if (key) toggle(key);
  else apply();
  showResults();
}

/* ====== THANH TÌM KIẾM & BẢNG LỌC ====== */
// Thanh tìm kiếm dính dưới đầu trang. Bảng lọc bật ra khi bấm vào ô tìm hoặc nút Bộ lọc,
// và tự ẩn khi bấm tìm, bấm ra ngoài hoặc nhấn Esc.
const root = document.documentElement;
const small = matchMedia("(max-width:640px)");
if (small.matches && $("q")) $("q").placeholder = innerWidth < 360 ? "Đuôi 68" : "Đuôi 68, tứ quý"; // câu dài bị cắt giữa chữ
if (innerWidth < 360 && $("heroQ")) $("heroQ").placeholder = "Đuôi 68, tứ quý";
const low = matchMedia("(max-height:500px) and (orientation:landscape)");
const setBar = (hide) => root.classList.toggle("bar-off", hide);

function pinFinder() {
  const bar = document.querySelector(".topbar");
  const top = root.classList.contains("bar-off") ? parseFloat(getComputedStyle(bar).paddingTop) : bar.offsetHeight;
  scrollTo({ top: $("loc").parentElement.querySelector("h2").getBoundingClientRect().bottom + scrollY - top + 1, behavior: "instant" });
}

// Chưa cuộn tới kho thì cả thanh tìm kiếm và bảng lọc nổi ngay trên chỗ khách đang xem (class noi), trang bên dưới đứng yên.
// Đóng mà chưa tìm hay chọn gì thì khách ở nguyên chỗ cũ; đã chọn thì sang kết quả trong kho.
const chosen = () => JSON.stringify([$("q").value.trim(), ...Object.values(picked).map((s) => [...s])]);
let floating = null;

function openFinder(focusQ) {
  const loc = $("loc");
  if ($("filters").hidden) {
    endLeave();
    const h = loc.offsetHeight;
    if ($("results").getBoundingClientRect().top > h) {
      floating = { was: chosen(), bar: root.classList.contains("bar-off"), from: document.activeElement === $("heroQ") ? "heroQ" : "filtersOpen" };
      loc.style.setProperty("--finder-h", `${h}px`);
      loc.parentElement.style.setProperty("--finder-h", `${h}px`);
      loc.classList.add("noi");
    }
    $("filters").hidden = false;
    loc.classList.add("open");
    root.classList.add("finding");
    $("filtersOpen").setAttribute("aria-expanded", true);
    if (small.matches || low.matches) setBar(true); // nhường chỗ cho bảng lọc trên điện thoại
    $("filters").querySelector(".filters__in").scrollTop = 0;
  }
  if (focusQ) $("q").focus({ preventScroll: true });
}

// Ô tìm lớn ở đầu trang chủ
function openFromHero() {
  const typed = $("heroQ").value.trim();
  $("heroQ").focus({ preventScroll: true });
  openFinder(true);
  if (typed) { $("q").value = typed; $("heroQ").value = ""; apply(); }
}

// Dọn phần mờ dần sau khi đóng
function endLeave() {
  clearTimeout(endLeave.t);
  $("loc").classList.remove("leaving");
  if (!floating) $("loc").classList.remove("noi");
}

function closeFinder(toResults) {
  if (!$("filters") || $("filters").hidden) return;
  const f = floating;
  floating = null;
  $("filters").hidden = true;
  $("loc").classList.remove("open");
  root.classList.remove("finding");
  $("filtersOpen").setAttribute("aria-expanded", false);
  $("loc").classList.add("leaving");
  if (f && (toResults || f.was !== chosen())) { $("loc").classList.remove("noi"); pinFinder(); }
  else if (f) setBar(f.bar);
  clearTimeout(endLeave.t);
  endLeave.t = setTimeout(endLeave, 200);
}

function showResults() {
  closeFinder(true);
  clearTimeout(apply.t);
  document.activeElement?.blur(); // đóng bàn phím điện thoại
  pinFinder();
}

// Bàn phím điện thoại đang mở: thu bảng lọc lại để không bị che nút xem kết quả
window.visualViewport?.addEventListener("resize", () => {
  const v = visualViewport;
  if (v.scale === 1 && v.height < innerHeight - 100) root.style.setProperty("--vh", `${v.height}px`);
  else root.style.removeProperty("--vh");
});

// Điện thoại: cuộn xuống thì ẩn đầu trang cho rộng, cuộn lên thì hiện lại
let lastY = scrollY;
addEventListener("scroll", () => {
  const y = scrollY, move = y - lastY;
  $("toTop").hidden = y < innerHeight * 1.5;
  if (Math.abs(move) < 8) return;
  lastY = y;
  if (!root.classList.contains("finding")) setBar(small.matches && move > 0 && y > 240);
}, { passive: true });
$("toTop").addEventListener("click", () => scrollTo({ top: 0 }));

/* ====== BIỂN VỪA XEM ====== */
const SEEN_KEY = "tienphong.bien-vua-xem";
const readSeen = () => {
  try {
    const list = JSON.parse(localStorage.getItem(SEEN_KEY));
    return Array.isArray(list) ? list.filter((x) => typeof x === "string") : [];
  } catch { return []; }
};
let seen = readSeen();

function renderSeen() {
  if (!$("recent")) return;
  const list = seen.map((s) => DATA.find((p) => p.plate === s)).filter(Boolean);
  $("recent").hidden = !list.length;
  $("recentList").innerHTML = list.map((x) => `<button type="button" data-view="${esc(x.plate)}" aria-label="Xem lại biển ${esc(x.plate)}, ${esc(priceText(x))}">${plateHTML(x)}<b>${esc(priceText(x))}</b></button>`).join("");
}

function addSeen(plate) {
  seen = [plate, ...readSeen().filter((s) => s !== plate)].slice(0, 8);
  try { localStorage.setItem(SEEN_KEY, JSON.stringify(seen)); } catch { /* chế độ riêng tư: chỉ nhớ tới khi đóng trang */ }
  renderSeen();
}

/* ====== CHI TIẾT ====== */
// Chuyển sang biển trước, biển sau trong danh sách đang xem
let stepAt = -1, stepPlates = []; // chốt danh sách lúc mở khung, bỏ lưu giữa chừng cũng không lệch thứ tự
const stepList = () => ($("savedBox").open ? savedPlates() : shown.length ? shown : near); // không có biển khớp thì lướt trong các biển gần giống
function step(by) {
  const p = stepPlates[stepAt + by];
  if (stepAt >= 0 && p) openPlate(p.plate);
}

// Ý nghĩa từng số và thơ mở ngay trong khung, khách vẫn thấy giá, nút lưu, Zalo và Gọi
let fullAt = 0;
function loadTho() {
  return loadTho.p ||= new Promise((ok, no) => {
    if (typeof baiTho === "function") { ok(); return; }
    const s = document.createElement("script");
    s.src = document.querySelector('script[src*="script.js"]').src.replace("script.js", "tho.js");
    s.onload = ok;
    s.onerror = () => { loadTho.p = null; s.remove(); no(new Error("Không tải được tho.js")); };
    document.head.append(s);
  });
}
async function showFull(p, on) {
  const list = meaningsOf(p.digits);
  $("mFull").hidden = !on;
  $("mDecode").setAttribute("aria-expanded", on);
  $("mDecode").textContent = on ? "Thu gọn ý nghĩa" : "Xem ý nghĩa từng số và thơ theo biển";
  $("mDecode").onclick = () => showFull(p, !on);
  $("mMean").innerHTML = meanHTML(on ? list : list.slice(0, 3));
  if (!on) return;
  $("mDigits").innerHTML = digitsHTML(p.digits);
  const draw = (at) => { fullAt = at; $("mPoem").innerHTML = poemHTML(p.digits, at); };
  $("mPoemNext").onclick = () => draw(fullAt + 1);
  $("mPoemCopy").onclick = () => copyPoem(p.plate, $("mPoem"));
  $("mPoemBox").hidden = typeof baiTho !== "function";
  try { await loadTho(); } catch (err) { console.error(err); return; } // mất mạng: vẫn xem được ý nghĩa từng số
  if ($("mTitle").textContent !== `Biển số ${p.plate}`) return; // khách đã chuyển sang biển khác
  $("mPoemBox").hidden = false;
  draw(0);
}

function openPlate(plate) {
  const p = DATA.find((x) => x.plate === plate);
  if (!p) return false;
  const moto = p.vehicle === "Xe máy";
  $("mPlate").innerHTML = moto ? "" : plateHTML(p);
  $("mBike").innerHTML = moto ? bikeHTML(p) : "";
  $("modal").classList.toggle("modal--moto", moto);
  if (!$("modal").open) stepPlates = stepList();
  stepAt = stepPlates.indexOf(p);
  $("mPrev").hidden = stepAt < 1;
  $("mNext").hidden = stepAt < 0 || stepAt >= stepPlates.length - 1;
  addSeen(p.plate);
  tick("xem", p.plate);
  $("mTitle").textContent = `Biển số ${p.plate}`;
  $("mPrice").textContent = priceText(p);
  $("mMeta").innerHTML = [["Dạng biển", p.tags.join(", ")], ["Đặc điểm", BEAUTY[p.beauty][1]], ["Loại biển", p.vehicle], ["Tỉnh thành", p.region], p.menh.length && ["Hợp mệnh", p.menh.join(", ")]]
    .filter(Boolean).map(([k, v]) => `<dt>${k}</dt><dd>${esc(v)}</dd>`).join("");
  setZalo($("mZalo"), plateMessage(p));
  $("mSave").dataset.save = p.plate;
  renderSaved();
  $("mShare").onclick = () => openShare(p);
  showFull(p, false);
  const near = similarTo(p, DATA);
  $("mSimilar").hidden = !near.length;
  $("mSimilarList").innerHTML = near.map((x) => `<button type="button" data-view="${esc(x.plate)}" aria-label="Xem biển ${esc(x.plate)}, ${esc(priceText(x))}">${plateHTML(x)}<b>${esc(priceText(x))}</b></button>`).join("");
  resetCall($("modal"), p.plate);
  $("mCopy").onclick = async () => toast((await copy(plateLink(p.plate))) ? "Đã sao chép link biển số." : "Không sao chép được, bạn hãy chép link trên thanh địa chỉ.");
  history.replaceState(history.state, "", `${location.pathname}${location.search}#plate=${encodeURIComponent(p.plate)}`);
  if (!$("modal").open) $("modal").showModal();
  $("modal").scrollTop = 0;
  return true;
}

function openFromHash() {
  if (!location.hash.startsWith("#plate=")) return;
  let plate = "";
  try { plate = decodeURIComponent(location.hash.slice(7)); } catch { /* link hỏng */ }
  if (openPlate(plate)) return;
  if (slugPlate(plate)) location.replace(lostURL(slugPlate(plate)));
  else toast("Link này không đúng biển số. Bạn xem các biển khác nhé.");
}

/* ====== ĐỂ LẠI THÔNG TIN ====== */
function goLead(plate) {
  ["modal", "savedBox", "callBox", "menu"].forEach((id) => $(id).open && $(id).close());
  if (plate) $("leadPlate").value = plate;
  // Điện thoại: ô nhập nằm dưới số điện thoại nên đưa khách tới thẳng ô nhập
  const below = $("leadForm").getBoundingClientRect().top - $("lienhe").getBoundingClientRect().top > 200;
  $(below ? "leadForm" : "lienhe").scrollIntoView();
  $("leadName").focus({ preventScroll: true });
}

function leadMessage(d) {
  return [
    "Chào Tiên Phong, mình cần tư vấn biển số.",
    `Họ tên: ${d.name}`,
    `Điện thoại: ${d.phone}`,
    d.plate && `Biển quan tâm: ${d.plate}`,
    d.budget && `Ngân sách: ${d.budget}`,
    d.note && `Ghi chú: ${d.note}`,
  ].filter(Boolean).join("\n");
}

// Quá hạn thì huỷ để khách không phải chờ; máy cũ không có AbortController thì bỏ qua
function timeLimit(ms) {
  if (!window.AbortController) return undefined;
  const c = new AbortController();
  setTimeout(() => c.abort(), ms);
  return c.signal;
}

// sms: thêm nút gửi bằng tin nhắn điện thoại, nội dung điền sẵn nên khách không phải dán
function leadDone(title, msg, sms, box = $("leadDone")) {
  box.innerHTML = `<b>${title}</b>`;
  if (msg) {
    box.innerHTML += `<pre>${esc(msg)}</pre><a class="btn btn--zalo">Mở Zalo để gửi</a>${sms && matchMedia("(pointer:coarse)").matches ? `<a class="btn btn--line" href="sms:0396298999?&body=${encodeURIComponent(msg)}">Gửi bằng SMS, không cần dán</a>` : ""}`;
    setZalo(box.querySelector("a"), msg);
  }
  box.hidden = false;
  box.scrollIntoView({ block: "nearest" });
}

// Di động đầu 03, 05, 07, 08, 09 đủ 10 số; máy bàn đầu 02 đủ 11 số
const goodPhone = (s) => /^(0|\+?840?)([35789]\d{8}|2\d{9})$/.test(s.replace(/[\s.\-()]/g, ""));

// Gửi thông tin khách về email; báo lỗi thì nơi gọi tự chuyển sang Zalo, SMS
async function sendLead(subject, fields, raw) {
  const res = LEAD_KEY
    ? await fetch("https://api.web3forms.com/submit", {
      method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, signal: timeLimit(15000),
      body: JSON.stringify({ access_key: LEAD_KEY, subject, from_name: "biensodeptienphong.com", ...fields, "Trang": location.href }),
    })
    : await fetch(LEAD_ENDPOINT, { method: "POST", body: JSON.stringify(raw) });
  const sent = await res.json();
  if (!(LEAD_KEY ? res.ok && sent.success : sent.ok)) throw new Error("Nơi nhận biểu mẫu báo lỗi");
}

/* ====== ĐỂ LẠI SỐ, CHÚNG TÔI GỌI LẠI ====== form rút gọn ở trang từng biển và khung chi tiết */
// Các khung giờ trong giờ làm việc (8:00 – 18:00) còn lại của hôm nay và của ngày mai, theo giờ Việt Nam
function callTimes(now = Date.now()) {
  const vn = new Date(now + 7 * 36e5), hour = vn.getUTCHours() + vn.getUTCMinutes() / 60;
  const date = (add) => { const d = new Date(+vn + add * 864e5); return `${d.getUTCDate()}/${d.getUTCMonth() + 1}`; };
  const slots = [8, 10, 12, 14, 16].map((h) => [h, `${h}:00 – ${h + 2}:00`]);
  const soon = hour < 8 ? "Từ 8:00 hôm nay" : hour >= 17.75 ? "Từ 8:00 ngày mai" : "Gọi sớm nhất có thể";
  return [["", [soon]], [`Hôm nay ${date(0)}`, slots.filter(([h]) => h + 1.5 > hour).map((s) => s[1])], [`Ngày mai ${date(1)}`, slots.map((s) => s[1])]].filter((g) => g[1].length);
}

function resetCall(root, plate) {
  const form = root.querySelector(".callme");
  form.dataset.plate = plate;
  form.hidden = false;
  form.querySelector(".lead__error").hidden = true;
  form.phone.removeAttribute("aria-invalid");
  root.querySelector(".callme__done").hidden = true;
  form.time.innerHTML = callTimes().map(([day, list]) => {
    const opts = list.map((s) => `<option value="${day ? `${day}, ` : ""}${s}">${s}</option>`).join("");
    return day ? `<optgroup label="${day}">${opts}</optgroup>` : opts;
  }).join("");
}

async function submitCall(e) {
  e.preventDefault();
  const form = e.target, err = form.querySelector(".lead__error"), done = form.parentElement.querySelector(".callme__done"), btn = form.querySelector("button");
  if (form.website.value || btn.disabled) return;
  const phone = form.phone.value.trim(), time = form.time.value, plate = form.dataset.plate, p = DATA.find((x) => x.plate === plate);
  const bad = !goodPhone(phone);
  form.phone.setAttribute("aria-invalid", bad);
  err.hidden = !bad;
  if (bad) {
    err.textContent = phone ? "Số điện thoại chưa đúng. Ví dụ: 0912 345 678." : "Bạn nhập số điện thoại để chúng tôi gọi lại.";
    form.phone.focus();
    return;
  }
  btn.disabled = true;
  btn.textContent = "Đang gửi…";
  let title = `Đã nhận số ${esc(phone)}. Tiên Phong sẽ gọi lại cho bạn về biển ${esc(plate)}.`, msg = "";
  try {
    await sendLead(`Gọi lại cho khách: ${phone}, biển ${plate}`, { "Điện thoại": phone, "Giờ muốn được gọi": time, "Biển quan tâm": plate, "Giá trên website": p ? priceText(p) : "Biển không còn trong kho" }, { name: "Khách nhờ gọi lại", phone, plate, budget: "", note: time });
  } catch (error) {
    console.error("Không gửi được số điện thoại:", error);
    msg = `Chào Tiên Phong, nhờ gọi lại cho mình về biển ${plate}.\nĐiện thoại: ${phone}\nGiờ muốn được gọi: ${time}`;
    title = "Chưa gửi được. Bạn gửi tin nhắn này qua Zalo giúp chúng tôi nhé.";
  }
  btn.disabled = false;
  btn.textContent = "Gọi lại cho tôi";
  if (form.dataset.plate !== plate) { toast(msg ? `Chưa gửi được số điện thoại cho biển ${plate}.` : `Đã nhận số của bạn cho biển ${plate}.`); return; } // khách đã chuyển sang biển khác
  form.hidden = !msg;
  if (msg) copy(msg);
  leadDone(title, msg, true, done);
}

async function submitLead(e) {
  e.preventDefault();
  if ($("leadTrap").value) return;
  const d = {};
  for (const k of ["Name", "Phone", "Plate", "Budget", "Note"]) d[k.toLowerCase()] = $(`lead${k}`).value.trim();

  const badName = !d.name;
  const badPhone = !goodPhone(d.phone);
  $("leadName").setAttribute("aria-invalid", badName);
  $("leadPhone").setAttribute("aria-invalid", badPhone);
  $("leadError").hidden = !(badName || badPhone);
  $("leadDone").hidden = true;
  if (badName || badPhone) {
    const box = $(badName ? "leadName" : "leadPhone");
    $("leadError").textContent = badName ? "Vui lòng nhập họ tên." : d.phone ? "Số điện thoại chưa đúng. Ví dụ: 0912 345 678." : "Vui lòng nhập số điện thoại.";
    box.after($("leadError")); // báo ngay dưới ô cần sửa
    box.focus({ preventScroll: true });
    const r = box.parentElement.getBoundingClientRect();
    if (r.top < 90 || r.bottom > (window.visualViewport?.height || innerHeight) - 90) box.parentElement.scrollIntoView({ block: "center" });
    return;
  }

  const msg = leadMessage(d);
  if (!LEAD_ENDPOINT && !LEAD_KEY) {
    copy(msg);
    window.open(zaloLink(msg), "_blank", "noopener");
    leadDone("Còn một bước: dán tin nhắn này vào Zalo và bấm gửi.", msg, true);
    return;
  }

  const btn = $("leadSubmit");
  btn.disabled = true;
  try {
    await sendLead(`Khách hỏi biển: ${d.plate || d.name}`, { "Họ tên": d.name, "Điện thoại": d.phone, "Biển quan tâm": d.plate || "-", "Ngân sách": d.budget || "-", "Ghi chú": d.note || "-" }, d);
    $("leadForm").reset();
    leadDone("Đã nhận thông tin. Tiên Phong sẽ liên hệ với bạn.");
  } catch (err) {
    console.error(err);
    leadDone("Chưa gửi được. Bạn gửi tin nhắn này qua Zalo giúp chúng tôi nhé.", msg, true);
  } finally {
    btn.disabled = false;
  }
}

/* ====== BIỂN SẮP ĐẤU GIÁ ====== */
// Ngày giờ trong dau-gia/lich.json là giờ Việt Nam, dạng 2026-12-28T16:30. Quá hạn nộp tiền thì ẩn.
const vnNow = () => new Date(Date.now() + 252e5).toISOString().slice(0, 16);
const auctionPlans = async () => {
  const res = await fetch("dau-gia/lich.json", { cache: "no-cache" });
  if (!res.ok) throw new Error(`Lịch đấu giá trả về ${res.status}`);
  return (await res.json()).filter((x) => (x.ngay ? x.han > vnNow() : x.phien && !x.xong));
};
const WEEKDAYS = ["Chủ nhật", "thứ Hai", "thứ Ba", "thứ Tư", "thứ Năm", "thứ Sáu", "thứ Bảy"];
const dayText = (day, long) => {
  const [y, m, d] = day.slice(0, 10).split("-").map(Number);
  return long ? `${WEEKDAYS[new Date(Date.UTC(y, m - 1, d)).getUTCDay()]}, ${d}/${m}/${y}`.replace(/^t/, "T") : `${d}/${m}`;
};
const dueText = (due) => {
  const days = Math.round((Date.parse(due.slice(0, 10)) - Date.parse(vnNow().slice(0, 10))) / 864e5);
  return `${due.slice(11).replace(":", "h")} ngày ${dayText(due)} (${days ? `còn ${days} ngày` : "hôm nay"})`;
};
const bidMessage = (p, plan) => `Mình muốn nhờ Tiên Phong đấu giá hộ biển ${p.plate}, ${plan.ngay ? `đấu lúc ${p.at} ngày ${dayText(plan.ngay)}` : `phiên đấu giá thứ ${plan.phien}`}. Nhờ tư vấn giúp ạ.`;

// Mục ở trang chủ chỉ hiện khi có phiên còn hạn
if ($("soon")) auctionPlans().then((plans) => {
  if (!plans.length) { $("heroBid").textContent = "Đặt số trước, có phiên mới chúng tôi báo bạn"; return; }
  // Ưu tiên các ngày đã có lịch; chưa có thì giới thiệu danh sách cả phiên mới công bố
  const sum = (list) => list.reduce((n, x) => n + x.so, 0).toLocaleString("vi-VN"), dated = plans.filter((x) => x.ngay), rest = plans.filter((x) => !x.ngay), use = dated.length ? dated : rest;
  const days = dated.length ? `đấu ngày ${[...new Set(dated.map((x) => dayText(x.ngay)))].join(", ")}` : `của phiên đấu giá thứ ${rest[0].phien}`;
  $("soonNote").textContent = `${sum(use)} biển ${days}. ${dated.length ? `Hạn nộp tiền đặt trước gần nhất: ${dueText(dated.map((x) => x.han).sort()[0])}.` : "Chưa xếp ngày đấu, bạn chọn số sớm để chúng tôi theo dõi lịch giúp."}${dated.length && rest.length ? ` Còn ${sum(rest)} biển của phiên ${rest[0].phien} chưa xếp ngày.` : ""}`;
  $("heroBid").textContent = `${sum(use)} biển ${days}`;
  const car = use.find((x) => x.xe === "Ô tô"), moto = use.find((x) => x.xe === "Xe máy");
  const pick = [...(car?.dep || []).slice(0, moto ? 4 : 6).map((s) => [s, car]), ...(moto?.dep || []).slice(0, car ? 2 : 6).map((s) => [s, moto])];
  $("soonList").innerHTML = pick.map(([s, x]) => {
    const [head, serial] = s.split("-"), region = REGION_BY_CODE[head.slice(0, 2)] || "";
    return `<a class="item item--link" href="bien-sap-dau-gia?phien=${x.tep}&amp;q=${encodeURIComponent(s)}"><span class="item__view">${plateHTML({ plate: s, head, serial, vehicle: x.xe })}</span><span class="item__body"><span><b>${esc(region)}</b><small class="item__meta">${x.ngay ? `Đấu ngày ${dayText(x.ngay)}` : `Phiên ${x.phien}`}</small></span></span></a>`;
  }).join("");
  $("soon").hidden = false;
}).catch((err) => console.error(err));

/* ====== THỐNG KÊ ====== */
// Chỉ đếm số lượt, không lưu ai là ai. Gửi gộp một lần khi khách rời trang.
// Mở website với ?chu=1 trên máy của mình để không bị đếm vào; ?chu=0 để đếm lại.
function store(key, value) {
  try { return value === undefined ? localStorage.getItem(key) : localStorage.setItem(key, value); } catch { return null; }
}
const owner = new URLSearchParams(location.search).get("chu");
if (owner) store("tienphong.chu", owner);
const counting = LEAD_ENDPOINT && !navigator.webdriver && store("tienphong.chu") !== "1";
let tally = { trang: 1, zalo: 0, goi: 0, bien: {} };

function tick(kind, plate) {
  if (kind !== "xem") tally[kind]++;
  if (plate && Object.keys(tally.bien).length < 40) {
    const row = (tally.bien[plate] ||= { xem: 0, zalo: 0 });
    if (kind in row) row[kind]++;
  }
}

function sourceOfVisit() {
  if (/Zalo/i.test(navigator.userAgent)) return "zalo";
  if (/FBAN|FBAV/.test(navigator.userAgent)) return "facebook";
  let host = "";
  try { host = new URL(document.referrer).hostname; } catch { /* vào thẳng */ }
  return /(^|\.)google\./.test(host) ? "google" : /facebook\.com$|fb\.com$/.test(host) ? "facebook" : /zalo/.test(host) ? "zalo" : "khac";
}
const visitSource = sourceOfVisit();

function sendTally() {
  if (!counting || !(tally.trang || tally.zalo || tally.goi || Object.keys(tally.bien).length)) return;
  const today = new Date().toDateString(), fresh = store("tienphong.ngay") !== today;
  if (fresh) store("tienphong.ngay", today); // mỗi máy tính một khách mỗi ngày
  navigator.sendBeacon(LEAD_ENDPOINT, JSON.stringify({ loai: "thongke", nguon: fresh ? visitSource : "", ...tally }));
  tally = { trang: 0, zalo: 0, goi: 0, bien: {} };
}
document.addEventListener("visibilitychange", () => document.visibilityState === "hidden" && sendTally());
document.addEventListener("click", (e) => {
  const a = e.target.closest("a[href]");
  if (!a) return;
  if (a.href.startsWith("tel:")) tick("goi");
  else if (a.href.startsWith(ZALO_URL)) tick("zalo", (a.dataset.msg || "").match(/^Mình quan tâm biển (\S+\.\d\d)/)?.[1]);
}, true);

/* ====== KHỞI ĐỘNG ====== */
async function load() {
  const list = $("list"); // trang dịch biển không có danh sách kho
  if (list) {
    showNotice("");
    $("count").textContent = "Đang tải kho biển…";
    list.innerHTML = `<div class="item item--wait"></div>`.repeat(8);
    list.setAttribute("aria-busy", "true");
  }
  try {
    const days = fetch("bien-moi.json", { cache: "no-cache" }).then((r) => (r.ok ? r.json() : null)).catch(() => null);
    const res = await (window.khoSom || fetch(SHEET_URL, { cache: "no-store" })).finally(() => { window.khoSom = null; }); // bấm Tải lại thì gọi mới
    if (!res.ok) throw new Error(`Google Sheet trả về ${res.status}`);
    const text = await res.text(), fresh = await days; // có đủ cả hai rồi mới gán, để không có lúc kho đã tải mà chưa vẽ
    DATA = readStock(text);
    if (!DATA.length) throw new Error("Google Sheet không có biển hợp lệ");
    markFresh(fresh);
    renderFresh();
    POOL = DATA.filter((p) => inScope(p));
    if (list) readURL();
    renderScope();
    renderDecodedStock();
    renderMenhStock();
    renderYears();
    renderAll();
    renderPlatePage();
    renderLost();
    if ($("postStock")) {
      const [g, v] = $("postStock").dataset.stock.split(":"), fit = DATA.filter((p) => (g === "tail" ? p.digits.endsWith(v) : GROUPS[g].test(p, new Set([v]))));
      $("postStock").hidden = !fit.length;
      $("postStock").querySelector(".list").innerHTML = suggest(fit).slice(0, 4).map(cardHTML).join("");
    }
    // Trang sắp đấu giá lúc chưa có phiên mới: giới thiệu biển có sẵn
    if ($("dgStock")) { $("dgStockList").innerHTML = suggest(DATA).slice(0, 8).map(cardHTML).join(""); }
    renderShow();
    renderMotoTile();
    renderPicks();
    renderAds();
    document.querySelectorAll("[data-quick]").forEach((b) => {
      const [g, v] = b.dataset.quick.split(":");
      const n = POOL.filter((p) => GROUPS[g].test(p, new Set([v]))).length, count = b.querySelector("[data-count]");
      if (count) count.textContent = `${n} biển`;
      b.hidden = !n;
    });
    apply();
    renderSaved();
    renderSeen();
    backToSaved();
    backToPlace();
    openFromHash();
    if (list && location.hash === "#loc") openFinder();
  } catch (err) {
    console.error(err);
    if (lostPlate) $("altNote").textContent = "Chưa kiểm tra được kho. Bạn tải lại trang hoặc nhắn Zalo giúp chúng tôi nhé.";
    if ($("setNote")) $("setNote").textContent = "Chưa tải được kho biển. Bạn tải lại trang hoặc nhắn Zalo giúp chúng tôi nhé.";
    if ($("fast")) $("fast").hidden = true;
    if ($("dgStock")) $("dgStock").hidden = true;
    if ($("postStock")) $("postStock").hidden = true;
    if (!list) return;
    list.innerHTML = "";
    $("count").textContent = "";
    if (scopeGroup) $("stage").hidden = true;
    showNotice(`<p>Chưa tải được kho biển. Bạn thử lại hoặc nhắn Zalo, chúng tôi gửi danh sách ngay.</p>
      <button class="btn btn--gold" type="button" data-reload>Tải lại</button>
      <a class="btn btn--line" href="${ZALO_URL}" target="_blank" rel="noopener">Chat Zalo</a>`);
  }
  list?.removeAttribute("aria-busy");
}

document.querySelectorAll("[data-zalo]").forEach((a) => {
  if (a.dataset.msg) return; // trang riêng của một biển: đã soạn sẵn tin hỏi biển đó
  a.href = ZALO_URL;
  a.target = "_blank";
  a.rel = "noopener";
});
$("leadHint").textContent = LEAD_KEY
  ? "Thông tin được gửi tới email của Tiên Phong qua dịch vụ Web3Forms, chỉ dùng để tư vấn cho bạn."
  : LEAD_ENDPOINT ? "Thông tin chỉ dùng để liên hệ tư vấn cho bạn."
  : "Bấm gửi sẽ mở Zalo với nội dung đã soạn sẵn.";

document.addEventListener("click", (e) => {
  const view = e.target.closest("[data-view]");
  const save = e.target.closest("[data-save]");
  const unsave = e.target.closest("[data-unsave]");
  if (save) toast(toggleSaved(save.dataset.save) ? "Đã lưu biển. Bấm hình trái tim ở đầu trang để xem lại." : "Đã bỏ lưu biển.");
  else if (unsave) { toggleSaved(unsave.dataset.unsave); $("savedX").focus(); }
  else if (view) openPlate(view.dataset.view); // mở từ danh sách đã lưu thì danh sách vẫn nằm dưới, đóng biển là thấy lại
  else if (e.target.closest("[data-reset]")) { clearAll(); apply(); }
  else if (e.target.closest("[data-reload]")) load();
  else if (e.target.closest("[data-request]")) askPlate();
});
// Gửi yêu cầu tìm biển, điền sẵn những gì khách đang lọc; ở trang theo mức giá thì điền vào ô ngân sách
function askPlate() {
  const budget = scopeGroup === "budget";
  if (budget && !$("leadBudget").value) $("leadBudget").value = scopeValue;
  goLead([budget ? "" : scopeName, $("q").value.trim(), ...Object.keys(GROUPS).flatMap((g) => [...picked[g]].map((v) => labelOf(g, v)))].filter(Boolean).join(", ").slice(0, 60));
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-opt],[data-find],[data-quick],[data-sub]");
  if (!b) return;
  if (b.dataset.sub) { // nút chia nhỏ nhóm của trang, như lặp và kép
    document.querySelectorAll("[data-sub]").forEach((x) => x.setAttribute("aria-pressed", x === b));
    POOL = DATA.filter((p) => inScope(p, b.dataset.sub));
    renderScope();
    return find("");
  }
  if (b.dataset.opt) toggle(b.dataset.opt);
  else if (b.dataset.find) find(b.dataset.find);
  else find("", b.dataset.quick);
});
$("groups")?.addEventListener("change", (e) => { if (e.target.value) toggle(`${e.target.dataset.add}:${e.target.value}`); });
$("fast")?.addEventListener("change", (e) => {
  const set = picked[e.target.dataset.fast];
  set.clear();
  if (e.target.value) set.add(e.target.value);
  refilter();
});
$("bidForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const so = $("bidQ").value.trim();
  $("bidError").hidden = !!so;
  if (!so) return $("bidQ").focus();
  if (!$("leadNote").value) $("leadNote").value = "Nhờ Tiên Phong đấu giá hộ.";
  goLead(`Đấu giá hộ: ${so}`);
});
$("heroForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const typed = $("heroQ").value.trim();
  if (typed) find(typed);
  else openFromHero();
});
$("heroQ")?.addEventListener("click", openFromHero);
if ($("list")) {
  $("searchForm").addEventListener("submit", (e) => { e.preventDefault(); apply(); showResults(); });
  $("q").addEventListener("input", () => {
    markEarly();
    openFinder();
    $("filters").querySelector(".filters__in").scrollTop = 0; // thấy ngay các biển khớp
    $("qClear").hidden = !$("q").value;
    clearTimeout(apply.t);
    apply.t = setTimeout(apply, 200);
  });
  $("q").addEventListener("click", () => openFinder());
  $("q").addEventListener("focus", (e) => e.target.matches(":focus-visible") && openFinder());
  $("qClear").addEventListener("click", () => { $("q").value = ""; apply(); $("q").focus({ preventScroll: true }); });
  $("sort").addEventListener("change", apply);
  $("more").addEventListener("click", () => { visible += PAGE_SIZE; renderList(); });
  $("filtersOpen").addEventListener("click", () => ($("filters").hidden ? openFinder() : closeFinder()));
  $("filtersGo").addEventListener("click", showResults);
  // Bấm vào lớp nền mờ hoặc chỗ khác trên trang
  document.addEventListener("pointerdown", (e) => { if (e.target.closest?.("dialog")) return; if (e.target === $("loc") || !$("loc").contains(e.target)) closeFinder(); }); // đang xem biển mở từ bảng lọc thì giữ bảng
  $("loc").addEventListener("focusout", (e) => { if (e.relatedTarget && !e.relatedTarget.closest("dialog") && !$("loc").contains(e.relatedTarget)) closeFinder(); });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || $("filters").hidden || document.querySelector("dialog[open]")) return;
    e.preventDefault();
    const back = floating?.was === chosen() ? floating.from : "filtersOpen";
    closeFinder();
    if (back === "heroQ" || !$("loc").classList.contains("noi")) $(back).focus({ preventScroll: true });
    else document.activeElement?.blur();
  });
}

const closeOnBackdrop = (dlg) => dlg.addEventListener("click", (e) => {
  const r = dlg.getBoundingClientRect();
  if (dlg.open && e.target === dlg && (e.clientY < r.top || e.clientY > r.bottom || e.clientX < r.left || e.clientX > r.right)) dlg.close();
});

/* ====== CÀI LÊN MÀN HÌNH CHÍNH ====== mở từ biểu tượng thì website tràn màn hình, không còn thanh địa chỉ */
// Android: trình duyệt báo khi cài được. iPhone, iPad: chỉ có thể chỉ cách làm. Mở trong Zalo, Facebook thì không cài được nên ẩn.
if (!matchMedia("(display-mode: standalone)").matches && !navigator.standalone) {
  let ask = null;
  const show = (on) => { $("setup").hidden = !on; };
  addEventListener("beforeinstallprompt", (e) => {
    if (!matchMedia("(pointer: coarse)").matches) return; // máy tính: để trình duyệt tự hiện nút cài
    e.preventDefault();
    ask = e;
    show(true);
  });
  addEventListener("appinstalled", () => show(false));
  show("standalone" in navigator && navigator.maxTouchPoints > 0 && !/Zalo|FBAN|FBAV|Instagram|TikTok|musical_ly|Line\//i.test(navigator.userAgent));
  $("setupGo").addEventListener("click", () => {
    if (!ask) { $("setupHow").hidden = false; $("setupHow").scrollIntoView({ block: "nearest" }); return; }
    ask.prompt();
    ask = null; // lời mời chỉ dùng được một lần
    show(false);
  });
}

/* ====== MENU & LIÊN HỆ ====== */
$("menuOpen").addEventListener("click", () => $("menu").showModal());
$("menuX").addEventListener("click", () => $("menu").close());
$("menu").addEventListener("click", (e) => e.target.closest("a") && $("menu").close());
const showKinds = (open) => { $("kinds").hidden = !open; $("kindsOpen").setAttribute("aria-expanded", open); };
$("kindsOpen").addEventListener("click", () => showKinds($("kinds").hidden));
document.addEventListener("pointerdown", (e) => e.target.closest(".kinds") || showKinds(false));
document.querySelector(".kinds").addEventListener("focusout", (e) => e.relatedTarget && !e.relatedTarget.closest(".kinds") && showKinds(false));
document.querySelector(".kinds").addEventListener("keydown", (e) => { if (e.key === "Escape") { showKinds(false); $("kindsOpen").focus(); } });
document.addEventListener("click", (e) => {
  if (e.target.closest("[data-contact]")) {
    if ($("menu").open) $("menu").close();
    $("callBox").showModal();
  }
  // Nút Lọc biển: trang có kho thì mở bảng lọc tại chỗ, trang khác thì sang trang chủ
  if (e.target.closest("[data-filter]") && $("list")) { e.preventDefault(); openFinder(); }
});
$("callX").addEventListener("click", () => $("callBox").close());
$("callLead").addEventListener("click", () => goLead());

$("mPrev").addEventListener("click", () => step(-1));
$("mNext").addEventListener("click", () => step(1));
$("modal").addEventListener("keydown", (e) => { if (e.target.closest("input, select")) return; if (e.key === "ArrowLeft") step(-1); if (e.key === "ArrowRight") step(1); });
// Vuốt ngang trên hình để chuyển biển
let touchX = null;
const pic = document.querySelector(".modal__plate");
pic.addEventListener("touchstart", (e) => { touchX = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
pic.addEventListener("touchend", (e) => {
  const dx = touchX === null ? 0 : e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
});
$("savedOpen").addEventListener("click", () => { saved = readSaved(); renderSaved(); $("savedBox").showModal(); });
$("savedX").addEventListener("click", () => $("savedBox").close());
$("savedGo").addEventListener("click", (e) => { $("savedBox").close(); if ($("list")) { e.preventDefault(); showResults(); } });
$("savedLead").addEventListener("click", () => goLead(savedPlates().map((p) => p.plate).join(", ")));
$("savedCopy").addEventListener("click", () => copySet(savedPlates()));
$("savedImage").addEventListener("click", () => openShare(savedPlates()));
$("savedClear").addEventListener("click", clearSaved);
$("freshAll")?.addEventListener("click", () => { clearAll(); $("sort").value = "moi"; apply(); showResults(); });
for (const id of ["sharePrice", "shareWide", "shareTall", "sharePdf"]) $(id).addEventListener("change", () => openShare(sharing));
$("shareSave").addEventListener("click", (e) => (e.currentTarget.dataset.again ? openShare(sharing) : saveSheets(e)));
$("sharePrev").addEventListener("click", () => showSheet(shareAt - 1));
$("shareNext").addEventListener("click", () => showSheet(shareAt + 1));
$("bulkSave")?.addEventListener("click", () => {
  const n = shown.length, on = !!$("bulkSave").dataset.on;
  saveMany(shown.map((p) => p.plate), on);
  toast(on ? `Đã lưu ${n} biển. Bấm hình trái tim ở đầu trang để tạo ảnh hoặc sao chép link.` : `Đã bỏ lưu ${n} biển.`);
});
$("bulkImage")?.addEventListener("click", () => openShare(shown, "anh"));
$("bulkPdf")?.addEventListener("click", () => openShare(shown, "pdf"));
$("allPdf")?.addEventListener("click", () => (DATA.length ? openShare(allShown || DATA, "pdf") : toast("Kho đang tải, bạn bấm lại sau giây lát nhé.")));
$("shareX").addEventListener("click", () => $("shareBox").close());
$("shareSend").addEventListener("click", sendShare);
["menu", "callBox", "modal", "savedBox", "shareBox"].forEach((id) => $(id) && closeOnBackdrop($(id)));

$("leadForm").addEventListener("submit", submitLead);
$("leadForm").addEventListener("input", (e) => { if (e.target.getAttribute("aria-invalid") === "true") { e.target.removeAttribute("aria-invalid"); $("leadError").hidden = true; } });
document.querySelectorAll(".callme").forEach((f) => f.addEventListener("submit", submitCall));

$("modalX").addEventListener("click", () => $("modal").close());
$("modal").addEventListener("close", () => {
  if (location.hash.startsWith("#plate=")) history.replaceState(history.state, "", location.pathname + location.search);
});
window.addEventListener("hashchange", openFromHash);

/* ====== NÚT QUAY LẠI CỦA ĐIỆN THOẠI ====== */
// Đang mở bảng lọc, chi tiết biển, menu… thì nút quay lại chỉ đóng bảng đó, không rời trang.
// Lần đầu mở một bảng, lịch sử được thêm một mục (lop) ngay sau mục đang đứng (goc). Quay về goc: còn bảng thì đóng,
// bảng đã đóng bằng nút X từ trước thì lùi tiếp để khách không phải bấm hai lần.
const layerIds = ["menu", "callBox", "modal", "savedBox", "shareBox"].filter((id) => $(id));
const cleanURL = () => location.pathname + location.search + (location.hash.startsWith("#plate=") ? "" : location.hash);
let layers = [], layerURL = "";
function syncLayers() {
  const now = layerIds.filter((id) => $(id).open);
  if ($("filters") && !$("filters").hidden) now.push("filters");
  layers = [...layers.filter((id) => now.includes(id)), ...now.filter((id) => !layers.includes(id))];
  if (!layers.length) return;
  layerURL = cleanURL();
  if (history.state?.lop) return;
  const here = location.href;
  history.scrollRestoration = "manual"; // về goc thì giữ nguyên chỗ đang xem
  history.replaceState({ goc: 1 }, "", layerURL);
  history.pushState({ lop: 1 }, "", here);
  history.scrollRestoration = "auto";
}
const layerWatch = new MutationObserver(syncLayers);
layerIds.forEach((id) => layerWatch.observe($(id), { attributes: true, attributeFilter: ["open"] }));
if ($("filters")) layerWatch.observe($("filters"), { attributes: true, attributeFilter: ["hidden"] });
addEventListener("popstate", () => {
  const top = layers[layers.length - 1], { goc, lop } = history.state || {};
  if (top ? !goc && location.hash.startsWith("#plate=") : !goc) return;
  if (!lop) history.replaceState(null, "", top && goc ? layerURL : cleanURL());
  history.scrollRestoration = "auto";
  if (!top) { history.back(); return; }
  if ($("list")) saveURL();
  if (top === "filters") closeFinder();
  else $(top).close();
});

load();
