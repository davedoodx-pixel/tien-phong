/* TIÊN PHONG – kho biển số đẹp
   Dữ liệu lấy từ Google Sheet (cột "Biển số" và "Giá khách", đơn vị triệu đồng). */
"use strict";

/* ====== CẤU HÌNH ====== */
const SHEET_URL =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vQGJYtpEuCETMz-ZDWaOAqComosxmBY3-FcfIgcP8Vo9g6ZehiCJZjquF_CkgLKLUary2_uaYW8ctT_/pub?output=csv";
const PHONE = "0396298999";
const ZALO_URL = `https://zalo.me/${PHONE}`;

// Dán link Apps Script (…/exec) vào đây để thông tin khách tự lưu vào Google Sheet.
// Xem hướng dẫn trong google-apps-script/lead-form.gs.
// Để trống: biểu mẫu soạn sẵn tin nhắn và mở Zalo cho khách gửi.
const LEAD_ENDPOINT = "";

const PAGE_SIZE = 24;

/* ====== TIỆN ÍCH ====== */
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const searchKey = (s) => String(s || "").toLowerCase().replace(/[^a-z0-9*]/g, "");

function toast(text) {
  const el = $("toast");
  el.textContent = text;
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

/* ====== ĐỌC DỮ LIỆU ====== */
// CSV chuẩn: hỗ trợ ô có dấu phẩy, dấu ngoặc kép và xuống dòng
function parseCSV(text) {
  const rows = [];
  let row = [], cell = "", quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
      else if (c === '"') quoted = false;
      else cell += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") { row.push(cell); cell = ""; }
    else if (c === "\n") { row.push(cell); rows.push(row); row = []; cell = ""; }
    else if (c !== "\r") cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }

  const heads = (rows.shift() || []).map((h) => h.replace(/^\uFEFF/, "").trim());
  return rows.map((r) => Object.fromEntries(heads.map((h, i) => [h, (r[i] || "").trim()])));
}

function normalizePlate(raw) {
  const s = String(raw || "").trim().toUpperCase().replace(/\s+/g, "");
  const m = s.match(/^(\d{2}[A-Z]{1,3})-?(\d{3})\.?(\d{2})$/); // thiếu dấu chấm vẫn nhận
  return m ? `${m[1]}-${m[2]}.${m[3]}` : null;
}

// Mã biển theo 34 tỉnh thành sau sáp nhập
const PROVINCES = {
  "Hà Nội": "29 30 31 32 33 40", "TP HCM": "41 50 51 52 53 54 55 56 57 58 59 61 72",
  "Bắc Ninh": "98 99", "Hải Phòng": "15 16 34", "Quảng Ninh": "14", "Hưng Yên": "89 17",
  "Ninh Bình": "35 90 18", "Phú Thọ": "19 88 28", "Thái Nguyên": "20 97", "Lào Cai": "24 21",
  "Tuyên Quang": "22 23", "Cao Bằng": "11", "Lạng Sơn": "12", "Lai Châu": "25", "Sơn La": "26",
  "Điện Biên": "27", "Thanh Hoá": "36", "Nghệ An": "37", "Hà Tĩnh": "38", "Quảng Trị": "73 74",
  "Huế": "75", "Đà Nẵng": "43 92", "Quảng Ngãi": "76 82", "Gia Lai": "77 81", "Đắk Lắk": "47 78",
  "Khánh Hoà": "79 85", "Lâm Đồng": "48 49 86", "Đồng Nai": "39 60 93", "Tây Ninh": "62 70",
  "Đồng Tháp": "63 66", "Vĩnh Long": "64 71 84", "Cần Thơ": "65 83 95", "An Giang": "67 68",
  "Cà Mau": "69 94",
};
const REGION_BY_CODE = {};
for (const [name, codes] of Object.entries(PROVINCES)) {
  for (const code of codes.split(" ")) REGION_BY_CODE[code] = name;
}

// Dạng đẹp chỉ xét 5 số sau dấu gạch, không tính mã tỉnh
const BEAUTY = {
  "Ngũ quý": [/(\d)\1{4}/, "5 số giống nhau"],
  "Tứ quý": [/(\d)\1{3}/, "4 số giống nhau liên tiếp"],
  "Tam hoa": [/(\d)\1{2}/, "3 số giống nhau liên tiếp"],
  "Sảnh tiến": [/01234|12345|23456|34567|45678|56789/, "Dãy 5 số tăng dần"],
  "Lộc phát": [/68|86/, "Có cặp số 68 hoặc 86"],
  "Thần tài": [/39|79/, "Có cặp số 39 hoặc 79"],
  "Gánh": [/(\d)(\d)\2\1/, "Các số đối xứng nhau"],
  "Độc lạ": [/./, "Dạng số riêng, dễ tạo dấu ấn"],
};

function parsePrice(raw) {
  const n = Number(String(raw || "").replace(",", "."));
  return n > 0 ? n : 0; // 0 = chưa có giá → hiển thị "Liên hệ"
}

function priceText(p) {
  const f = (n) => n.toLocaleString("vi-VN", { maximumFractionDigits: 3 });
  if (!p.price) return "Liên hệ báo giá";
  return p.price >= 1000 ? `${f(p.price / 1000)} tỷ` : `${f(p.price)} triệu`;
}

function toItem(row) {
  const plate = normalizePlate(row["Biển số"]);
  if (!plate) return null;
  const [head, serial] = plate.split("-");
  const digits = serial.replace(".", "");
  return {
    plate, head, serial,
    key: searchKey(plate),
    beauty: Object.keys(BEAUTY).find((b) => BEAUTY[b][0].test(digits)),
    region: REGION_BY_CODE[head.slice(0, 2)] || "Khác",
    vehicle: head.length === 4 ? "Xe máy" : "Ô tô",
    price: parsePrice(row["Giá khách"]),
  };
}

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

/* ====== HIỂN THỊ ====== */
let DATA = [];
let shown = [];
let visible = PAGE_SIZE;
let beauty = "";

function plateHTML(p) {
  return p.vehicle === "Xe máy"
    ? `<span class="plate plate--moto"><span>${esc(p.head.slice(0, 2))}-${esc(p.head.slice(2))}</span><span>${esc(p.serial)}</span></span>`
    : `<span class="plate plate--car">${esc(p.plate)}</span>`;
}

function cardHTML(p) {
  const msg = plateMessage(p);
  return `<article class="item">
    <button class="item__view" type="button" data-view="${esc(p.plate)}" aria-label="Xem chi tiết biển ${esc(p.plate)}">${plateHTML(p)}</button>
    <div class="item__body">
      <div class="item__price">${esc(priceText(p))}</div>
      <div class="item__meta">${esc(p.beauty)} · ${esc(p.vehicle)} · ${esc(p.region)}</div>
      <a class="btn btn--line" href="${esc(zaloLink(msg))}" data-msg="${esc(msg)}" target="_blank" rel="noopener">Hỏi qua Zalo</a>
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
  $("notice").innerHTML = html;
  $("notice").hidden = !html;
}

function renderChips() {
  const count = {};
  DATA.forEach((p) => (count[p.beauty] = (count[p.beauty] || 0) + 1));
  $("chips").innerHTML = ["", ...Object.keys(BEAUTY).filter((b) => count[b])]
    .map((b) => `<button class="chip" type="button" data-beauty="${b}" aria-pressed="${b === beauty}">${b || "Tất cả"}<span>${b ? count[b] : DATA.length}</span></button>`)
    .join("");
}

function renderRegions() {
  const count = {};
  DATA.forEach((p) => (count[p.region] = (count[p.region] || 0) + 1));
  const names = Object.keys(count).sort((a, b) => (a === "Khác") - (b === "Khác") || count[b] - count[a]);
  $("region").innerHTML = `<option value="">Tất cả</option>` +
    names.map((n) => `<option value="${n}">${n} (${count[n]})</option>`).join("");
}

function renderShowcase() {
  const rank = Object.keys(BEAUTY);
  const top = DATA.filter((p) => p.vehicle === "Ô tô")
    .sort((a, b) => rank.indexOf(a.beauty) - rank.indexOf(b.beauty) || b.price - a.price)
    .slice(0, 3);
  $("showcase").innerHTML = top
    .map((p) => `<button type="button" data-view="${esc(p.plate)}" aria-label="Xem chi tiết biển ${esc(p.plate)}">${plateHTML(p)}</button>`)
    .join("");
}

/* ====== TÌM & LỌC ====== */
function matcher(raw) {
  const q = searchKey(raw);
  if (!q.replace(/\*/g, "")) return () => true;
  if (!q.includes("*")) return (p) => p.key.includes(q);
  const re = new RegExp(`^${q.replace(/\*+/g, ".*")}$`);
  return (p) => re.test(p.key);
}

function apply() {
  if (!DATA.length) return;
  const match = matcher($("q").value);
  const region = $("region").value;
  const vehicle = $("vehicle").value;
  const budget = $("budget").value;
  const [min, max] = budget.split("-").map(Number);

  shown = DATA.filter((p) =>
    match(p) &&
    (!beauty || p.beauty === beauty) &&
    (!region || p.region === region) &&
    (!vehicle || p.vehicle === vehicle) &&
    (!budget || (p.price > 0 && p.price >= min && (!max || p.price < max))));

  // Biển chưa có giá luôn xếp sau khi sắp theo giá
  const byPrice = (dir) => (a, b) => !a.price - !b.price || dir * (a.price - b.price);
  const sorts = {
    priceAsc: byPrice(1),
    priceDesc: byPrice(-1),
    plateAsc: (a, b) => a.plate.localeCompare(b.plate),
  };
  if (sorts[$("sort").value]) shown.sort(sorts[$("sort").value]);

  document.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", c.dataset.beauty === beauty));
  visible = PAGE_SIZE;
  $("count").textContent = shown.length === DATA.length ? `${DATA.length} biển` : `${shown.length} trong ${DATA.length} biển`;
  renderList();
  showNotice(shown.length ? "" : `<p>Kho chưa có biển khớp với lựa chọn của bạn. Để lại yêu cầu, chúng tôi tìm giúp.</p>
    <button class="btn btn--gold" type="button" data-request>Gửi yêu cầu tìm biển</button>
    <button class="btn btn--line" type="button" data-reset>Xoá lọc</button>`);
}

function reset() {
  ["q", "region", "vehicle", "budget", "sort"].forEach((id) => ($(id).value = ""));
  beauty = "";
  apply();
}

/* ====== CHI TIẾT ====== */
function openPlate(plate) {
  const p = DATA.find((x) => x.plate === plate);
  if (!p) return false;
  $("mPlate").innerHTML = plateHTML(p);
  $("mTitle").textContent = `Biển số ${p.plate}`;
  $("mPrice").textContent = priceText(p);
  $("mMeta").innerHTML = [["Dạng biển", p.beauty], ["Đặc điểm", BEAUTY[p.beauty][1]], ["Loại xe", p.vehicle], ["Tỉnh thành", p.region]]
    .map(([k, v]) => `<dt>${k}</dt><dd>${esc(v)}</dd>`).join("");
  setZalo($("mZalo"), plateMessage(p));
  $("mLead").onclick = () => goLead(p.plate);
  $("mCopy").onclick = async () => toast((await copy(location.href)) ? "Đã sao chép link biển số." : "Không sao chép được, bạn hãy chép link trên thanh địa chỉ.");
  history.replaceState(null, "", `#plate=${encodeURIComponent(p.plate)}`);
  if (!$("modal").open) $("modal").showModal();
  return true;
}

function openFromHash() {
  if (!location.hash.startsWith("#plate=")) return;
  let plate = "";
  try { plate = decodeURIComponent(location.hash.slice(7)); } catch { /* link hỏng */ }
  if (!openPlate(plate)) toast("Biển này không còn trong kho. Bạn xem các biển khác nhé.");
}

/* ====== ĐỂ LẠI THÔNG TIN ====== */
function goLead(plate) {
  if ($("modal").open) $("modal").close();
  if (plate) $("leadPlate").value = plate;
  $("lienhe").scrollIntoView();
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

function leadDone(title, msg) {
  const box = $("leadDone");
  box.innerHTML = `<b>${title}</b>`;
  if (msg) {
    box.innerHTML += `<pre>${esc(msg)}</pre><a class="btn btn--zalo">Mở Zalo để gửi</a>`;
    setZalo(box.querySelector("a"), msg);
  }
  box.hidden = false;
  box.scrollIntoView({ block: "nearest" });
}

async function submitLead(e) {
  e.preventDefault();
  if ($("leadTrap").value) return;
  const d = {};
  for (const k of ["Name", "Phone", "Plate", "Budget", "Note"]) d[k.toLowerCase()] = $(`lead${k}`).value.trim();

  const badName = !d.name;
  const badPhone = !/^(0|\+?84)\d{9}$/.test(d.phone.replace(/[\s.\-()]/g, ""));
  $("leadName").setAttribute("aria-invalid", badName);
  $("leadPhone").setAttribute("aria-invalid", badPhone);
  $("leadError").hidden = !(badName || badPhone);
  $("leadDone").hidden = true;
  if (badName || badPhone) {
    $("leadError").textContent = badName ? "Vui lòng nhập họ tên." : "Số điện thoại chưa đúng. Ví dụ: 0912 345 678.";
    $(badName ? "leadName" : "leadPhone").focus();
    return;
  }

  const msg = leadMessage(d);
  if (!LEAD_ENDPOINT) {
    copy(msg);
    window.open(zaloLink(msg), "_blank", "noopener");
    leadDone("Còn một bước: dán tin nhắn này vào Zalo và bấm gửi.", msg);
    return;
  }

  const btn = $("leadSubmit");
  btn.disabled = true;
  try {
    const res = await fetch(LEAD_ENDPOINT, { method: "POST", body: JSON.stringify(d) });
    if (!(await res.json()).ok) throw new Error("Apps Script báo lỗi");
    $("leadForm").reset();
    leadDone("Đã nhận thông tin. Tiên Phong sẽ liên hệ với bạn.");
  } catch (err) {
    console.error(err);
    leadDone("Chưa gửi được. Bạn gửi tin nhắn này qua Zalo giúp chúng tôi nhé.", msg);
  } finally {
    btn.disabled = false;
  }
}

/* ====== KHỞI ĐỘNG ====== */
async function load() {
  showNotice("");
  $("count").textContent = "Đang tải kho biển…";
  $("list").innerHTML = `<div class="item item--wait"></div>`.repeat(8);
  $("list").setAttribute("aria-busy", "true");
  try {
    const res = await fetch(SHEET_URL, { cache: "no-store" });
    if (!res.ok) throw new Error(`Google Sheet trả về ${res.status}`);
    // Trùng biển: dòng cuối trong Sheet được dùng
    DATA = [...new Map(parseCSV(await res.text()).map(toItem).filter(Boolean).map((p) => [p.plate, p])).values()];
    if (!DATA.length) throw new Error("Google Sheet không có biển hợp lệ");
    renderChips();
    renderRegions();
    renderShowcase();
    apply();
    openFromHash();
  } catch (err) {
    console.error(err);
    $("list").innerHTML = "";
    $("count").textContent = "";
    showNotice(`<p>Chưa tải được kho biển. Bạn thử lại hoặc nhắn Zalo, chúng tôi gửi danh sách ngay.</p>
      <button class="btn btn--gold" type="button" data-reload>Tải lại</button>
      <a class="btn btn--line" href="${ZALO_URL}" target="_blank" rel="noopener">Chat Zalo</a>`);
  }
  $("list").removeAttribute("aria-busy");
}

document.querySelectorAll("[data-call]").forEach((a) => (a.href = `tel:${PHONE}`));
document.querySelectorAll("[data-zalo]").forEach((a) => {
  a.href = ZALO_URL;
  a.target = "_blank";
  a.rel = "noopener";
});
$("leadHint").textContent = LEAD_ENDPOINT
  ? "Thông tin chỉ dùng để liên hệ tư vấn cho bạn."
  : "Bấm gửi sẽ mở Zalo với nội dung đã soạn sẵn.";

document.addEventListener("click", (e) => {
  const view = e.target.closest("[data-view]");
  if (view) openPlate(view.dataset.view);
  else if (e.target.closest("[data-reset]")) reset();
  else if (e.target.closest("[data-reload]")) load();
  else if (e.target.closest("[data-request]")) goLead($("q").value.trim() || beauty);
});
$("chips").addEventListener("click", (e) => {
  const c = e.target.closest(".chip");
  if (!c) return;
  beauty = c.dataset.beauty;
  apply();
});
$("searchForm").addEventListener("submit", (e) => {
  e.preventDefault();
  apply();
  $("kho").scrollIntoView();
});
$("q").addEventListener("input", () => {
  clearTimeout(apply.t);
  apply.t = setTimeout(apply, 200);
});
["region", "vehicle", "budget", "sort"].forEach((id) => $(id).addEventListener("change", apply));
$("btnReset").addEventListener("click", reset);
$("more").addEventListener("click", () => { visible += PAGE_SIZE; renderList(); });
$("leadForm").addEventListener("submit", submitLead);

$("modalX").addEventListener("click", () => $("modal").close());
$("modal").addEventListener("click", (e) => { if (e.target === $("modal")) $("modal").close(); });
$("modal").addEventListener("close", () => {
  if (location.hash.startsWith("#plate=")) history.replaceState(null, "", location.pathname + location.search);
});
window.addEventListener("hashchange", openFromHash);

load();
