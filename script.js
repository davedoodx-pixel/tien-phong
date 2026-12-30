/* TIÊN PHONG – kho biển số đẹp
   Dữ liệu lấy từ Google Sheet (cột "Biển số" và "Giá khách", đơn vị triệu đồng). */
"use strict";

/* ====== CẤU HÌNH ====== */
const SHEET_URL =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vQGJYtpEuCETMz-ZDWaOAqComosxmBY3-FcfIgcP8Vo9g6ZehiCJZjquF_CkgLKLUary2_uaYW8ctT_/pub?output=csv";
const ZALO_URL = "https://zalo.me/0396298999";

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

// Dạng đẹp chỉ xét 5 số sau dấu gạch, không tính mã tỉnh.
// Một biển có thể thuộc nhiều dạng; dạng đứng trước được ghi trên thẻ.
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
const REPEATS = ["Ngũ quý", "Tứ quý", "Tam hoa"];

function beautyTags(digits) {
  const all = Object.keys(BEAUTY).filter((b) => b !== "Độc lạ" && BEAUTY[b][0].test(digits));
  const best = all.find((b) => REPEATS.includes(b)); // ngũ quý thì không tính thêm tứ quý, tam hoa
  const tags = all.filter((b) => !REPEATS.includes(b) || b === best);
  return tags.length ? tags : ["Độc lạ"];
}

// Loại biển: 2 chữ cái = xe máy; chữ H = biển vàng; còn lại (A, B, C, D…) đều là ô tô
const VEHICLES = ["Ô tô", "Xe máy", "Biển vàng"];
function vehicleOf(head) {
  if (head.length === 4) return "Xe máy";
  return head[2] === "H" ? "Biển vàng" : "Ô tô";
}

// Mức ngân sách (triệu đồng): [tên, từ, đến dưới]
const BANDS = [
  ["Dưới 50 triệu", 0, 50],
  ["50 – 100 triệu", 50, 100],
  ["100 – 150 triệu", 100, 150],
  ["150 – 200 triệu", 150, 200],
  ["Từ 200 triệu", 200, Infinity],
];

function parsePrice(raw) {
  const n = Number(String(raw || "").replace(",", "."));
  return n > 0 ? n : 0; // 0 = chưa có giá → hiển thị "Liên hệ"
}

function priceText(p) {
  const f = (n) => n.toLocaleString("vi-VN", { maximumFractionDigits: 3 });
  if (!p.price) return "Liên hệ";
  return p.price >= 1000 ? `${f(p.price / 1000)} tỷ` : `${f(p.price)} triệu`;
}

function toItem(row) {
  const plate = normalizePlate(row["Biển số"]);
  if (!plate) return null;
  const [head, serial] = plate.split("-");
  const digits = serial.replace(".", "");
  const tags = beautyTags(digits);
  const price = parsePrice(row["Giá khách"]);
  return {
    plate, head, serial, digits, tags, price,
    key: searchKey(plate),
    beauty: tags[0],
    region: REGION_BY_CODE[head.slice(0, 2)] || "Khác",
    vehicle: vehicleOf(head),
    band: price ? BANDS.find(([, min, max]) => price >= min && price < max)[0] : "",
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

function plateHTML(p) {
  return p.vehicle === "Xe máy"
    ? `<span class="plate plate--moto"><span>${esc(p.head.slice(0, 2))}-${esc(p.head.slice(2))}</span><span>${esc(p.serial)}</span></span>`
    : `<span class="plate plate--car${p.vehicle === "Biển vàng" ? " plate--gold" : ""}">${esc(p.plate)}</span>`;
}

function cardHTML(p) {
  const msg = plateMessage(p);
  return `<article class="item">
    <button class="item__view" type="button" data-view="${esc(p.plate)}" aria-label="Xem chi tiết biển ${esc(p.plate)}">${plateHTML(p)}</button>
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
  $("notice").innerHTML = html;
  $("notice").hidden = !html;
}

/* ====== BIỂN GẮN TRÊN XE Ở ĐẦU TRANG ====== */
const cars = [1, 2, 3, 4, 5].map((n) => document.querySelector(`#show .car--${n} .car__plate`));
let picks = [];
let pickAt = 0; // số lần đã gắn biển, dùng để biết xe và biển kế tiếp

function mountPlate(btn, p) {
  btn.innerHTML = plateHTML(p);
  btn.dataset.view = p.plate;
  btn.setAttribute("aria-label", `Xem chi tiết biển ${p.plate}, ${priceText(p)}`);
  btn.hidden = false;
  btn.classList.remove("on");
  void btn.offsetWidth; // chạy lại hiệu ứng gắn biển
  btn.classList.add("on");
}

function nextPlate() {
  mountPlate(cars[pickAt % cars.length], picks[pickAt % picks.length]);
  pickAt++;
}

function renderShow() {
  // Biển ô tô hiếm nhất trước, mỗi đầu biển tối đa 3 để đa dạng
  const rank = Object.keys(BEAUTY);
  const perHead = {};
  picks = DATA.filter((p) => p.vehicle === "Ô tô")
    .sort((a, b) => rank.indexOf(a.beauty) - rank.indexOf(b.beauty) || b.price - a.price)
    .filter((p) => (perHead[p.head] = (perHead[p.head] || 0) + 1) <= 3)
    .slice(0, 16);
  $("showNote").hidden = !picks.length;
  pickAt = 0;
  if (!picks.length) return;
  for (let i = 0; i < Math.min(cars.length, picks.length); i++) nextPlate();
  $("tilePlate").innerHTML = plateHTML(picks[picks.length - 1]);
}

function renderMotoTile() {
  const rank = Object.keys(BEAUTY);
  $("motoPlates").innerHTML = DATA.filter((p) => p.vehicle === "Xe máy")
    .sort((a, b) => rank.indexOf(a.beauty) - rank.indexOf(b.beauty) || b.price - a.price)
    .slice(0, 2).map(plateHTML).join("");
}

const autoplay = !matchMedia("(prefers-reduced-motion:reduce)").matches;
setInterval(() => {
  if (autoplay && picks.length > cars.length && !document.hidden && !$("show").matches(":hover,:focus-within")) nextPlate();
}, 3500);

/* ====== TÌM & LỌC ====== */
const oneOf = (values) => (p, set) => values(p).some((v) => set.has(v));
const GROUPS = {
  vehicle: { title: "Loại biển", param: "xe", options: () => VEHICLES, test: oneOf((p) => [p.vehicle]) },
  beauty: { title: "Dạng biển", param: "dang", options: () => Object.keys(BEAUTY), test: oneOf((p) => p.tags) },
  budget: { title: "Ngân sách", param: "gia", options: () => BANDS.map((b) => b[0]), test: oneOf((p) => [p.band]) },
  region: { title: "Tỉnh thành", param: "tinh", options: regionsByCount, test: oneOf((p) => [p.region]) },
  avoid: { title: "Tránh số", param: "tranh", options: () => ["4", "7"], label: (v) => `Không có số ${v}`, test: (p, set) => ![...set].some((d) => p.digits.includes(d)) },
};
const picked = Object.fromEntries(Object.keys(GROUPS).map((g) => [g, new Set()]));

function regionsByCount() {
  const count = {};
  DATA.forEach((p) => (count[p.region] = (count[p.region] || 0) + 1));
  return Object.keys(count).sort((a, b) => (a === "Khác") - (b === "Khác") || count[b] - count[a]);
}

function matcher(raw) {
  const q = searchKey(raw);
  if (!q.replace(/\*/g, "")) return () => true;
  if (!q.includes("*")) return (p) => p.key.includes(q);
  const re = new RegExp(`^${q.replace(/\*+/g, ".*")}$`);
  return (p) => re.test(p.key);
}

// Lọc theo mọi nhóm, trừ nhóm "skip" (dùng để đếm số biển của từng lựa chọn)
function filtered(match, skip) {
  return DATA.filter((p) => match(p) && Object.keys(GROUPS).every((g) => g === skip || !picked[g].size || GROUPS[g].test(p, picked[g])));
}

const labelOf = (g, v) => (GROUPS[g].label ? GROUPS[g].label(v) : v);

function renderGroups(match) {
  const focus = document.activeElement?.dataset?.opt;
  $("groups").innerHTML = Object.entries(GROUPS).map(([g, def]) => {
    const pool = filtered(match, g);
    const opts = def.options()
      .filter((v) => g === "avoid" || picked[g].has(v) || DATA.some((p) => def.test(p, new Set([v]))))
      .map((v) => {
        const n = pool.filter((p) => def.test(p, new Set([v]))).length;
        const on = picked[g].has(v);
        return `<button class="opt" type="button" data-opt="${g}:${esc(v)}" aria-pressed="${on}"${n || on ? "" : " disabled"}>${esc(labelOf(g, v))}<span>${n}</span></button>`;
      }).join(" ");
    return `<fieldset><legend>${def.title}</legend><div class="opts">${opts}</div></fieldset>`;
  }).join("");
  if (focus) [...$("groups").querySelectorAll("[data-opt]")].find((b) => b.dataset.opt === focus)?.focus({ preventScroll: true });
}

function renderTags() {
  const tags = Object.keys(GROUPS).flatMap((g) => [...picked[g]].map((v) => [`${g}:${v}`, labelOf(g, v)]));
  $("tags").innerHTML = tags.map(([k, t]) => `<button type="button" data-opt="${esc(k)}" aria-label="Bỏ lọc ${esc(t)}">${esc(t)} ×</button>`).join("") +
    (tags.length > 1 ? `<button type="button" data-reset>Xoá tất cả</button>` : "");
  $("tags").hidden = !tags.length;
  $("filtersOpen").textContent = tags.length ? `Bộ lọc (${tags.length})` : "Bộ lọc";
}

// Lưu bộ lọc vào địa chỉ trang để khách gửi link hoặc tải lại không bị mất
function saveURL() {
  const u = new URLSearchParams();
  if ($("q").value.trim()) u.set("q", $("q").value.trim());
  for (const g in GROUPS) if (picked[g].size) u.set(GROUPS[g].param, [...picked[g]].join("|"));
  if ($("sort").value) u.set("sapxep", $("sort").value);
  const qs = u.toString();
  history.replaceState(null, "", location.pathname + (qs ? `?${qs}` : "") + location.hash);
}

function readURL() {
  const u = new URLSearchParams(location.search);
  $("q").value = u.get("q") || "";
  $("sort").value = u.get("sapxep") || "";
  if ($("sort").selectedIndex < 0) $("sort").value = "";
  for (const g in GROUPS) {
    const ok = GROUPS[g].options();
    picked[g] = new Set((u.get(GROUPS[g].param) || "").split("|").filter((v) => ok.includes(v)));
  }
}

function apply() {
  if (!DATA.length) return;
  const match = matcher($("q").value);
  shown = filtered(match);

  // Biển chưa có giá luôn xếp sau khi sắp theo giá
  const byPrice = (dir) => (a, b) => !a.price - !b.price || dir * (a.price - b.price);
  const sorts = {
    priceAsc: byPrice(1),
    priceDesc: byPrice(-1),
    plateAsc: (a, b) => a.plate.localeCompare(b.plate),
  };
  if (sorts[$("sort").value]) shown.sort(sorts[$("sort").value]);

  visible = PAGE_SIZE;
  $("count").textContent = shown.length === DATA.length ? `${DATA.length} biển` : `${shown.length} trong ${DATA.length} biển`;
  $("filtersGo").textContent = shown.length ? `Xem ${shown.length} biển` : "Không có biển phù hợp";
  renderGroups(match);
  renderTags();
  renderList();
  saveURL();
  showNotice(shown.length ? "" : `<p>Kho chưa có biển khớp với lựa chọn của bạn. Để lại yêu cầu, chúng tôi tìm giúp.</p>
    <button class="btn btn--gold" type="button" data-request>Gửi yêu cầu tìm biển</button>
    <button class="btn btn--line" type="button" data-reset>Xoá lọc</button>`);
}

function toggle(key) {
  const i = key.indexOf(":");
  const set = picked[key.slice(0, i)];
  const v = key.slice(i + 1);
  if (!set.delete(v)) set.add(v);
  apply();
}

function clearAll() {
  $("q").value = "";
  for (const g in GROUPS) picked[g].clear();
}

function find(q, key) {
  clearAll();
  $("q").value = q;
  if (key) toggle(key);
  else apply();
  $("kho").scrollIntoView();
}

/* ====== CHI TIẾT ====== */
function openPlate(plate) {
  const p = DATA.find((x) => x.plate === plate);
  if (!p) return false;
  $("mPlate").innerHTML = plateHTML(p);
  // Mỗi biển luôn đi với một mẫu xe cố định
  const n = [...p.serial].reduce((sum, d) => sum + (Number(d) || 0), 0) % cars.length + 1;
  $("mCar").className = `car car--${n}`;
  $("mCar").firstElementChild.src = `assets/xe-${n}.webp`;
  $("modal").classList.toggle("modal--car", p.vehicle !== "Xe máy");
  $("mTitle").textContent = `Biển số ${p.plate}`;
  $("mPrice").textContent = priceText(p);
  $("mMeta").innerHTML = [["Dạng biển", p.tags.join(", ")], ["Đặc điểm", BEAUTY[p.beauty][1]], ["Loại biển", p.vehicle], ["Tỉnh thành", p.region]]
    .map(([k, v]) => `<dt>${k}</dt><dd>${esc(v)}</dd>`).join("");
  setZalo($("mZalo"), plateMessage(p));
  $("mLead").onclick = () => goLead(p.plate);
  $("mCopy").onclick = async () => toast((await copy(location.href)) ? "Đã sao chép link biển số." : "Không sao chép được, bạn hãy chép link trên thanh địa chỉ.");
  history.replaceState(null, "", `${location.pathname}${location.search}#plate=${encodeURIComponent(p.plate)}`);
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
    readURL();
    renderShow();
    renderMotoTile();
    document.querySelectorAll("[data-quick]").forEach((b) => {
      const [g, v] = b.dataset.quick.split(":");
      const n = DATA.filter((p) => GROUPS[g].test(p, new Set([v]))).length;
      b.querySelector("[data-count]").textContent = `${n} biển`;
      b.hidden = !n;
    });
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
  else if (e.target.closest("[data-reset]")) { clearAll(); apply(); }
  else if (e.target.closest("[data-reload]")) load();
  else if (e.target.closest("[data-request]")) goLead([$("q").value.trim(), ...Object.keys(GROUPS).flatMap((g) => [...picked[g]].map((v) => labelOf(g, v)))].filter(Boolean).join(", ").slice(0, 60));
});
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-opt],[data-find],[data-quick]");
  if (!b) return;
  if (b.dataset.opt) toggle(b.dataset.opt);
  else if (b.dataset.find) find(b.dataset.find);
  else find("", b.dataset.quick);
});
$("heroForm").addEventListener("submit", (e) => {
  e.preventDefault();
  find($("heroQ").value.trim());
});
$("searchForm").addEventListener("submit", (e) => {
  e.preventDefault();
  apply();
  $("q").blur(); // đóng bàn phím điện thoại
});
$("q").addEventListener("input", () => {
  clearTimeout(apply.t);
  apply.t = setTimeout(apply, 200);
});
$("sort").addEventListener("change", apply);

// Bộ lọc: cột bên trái trên máy tính, bảng trượt từ dưới lên trên điện thoại
const closeOnBackdrop = (dlg) => dlg.addEventListener("click", (e) => {
  const r = dlg.getBoundingClientRect();
  if (dlg.open && e.target === dlg && (e.clientY < r.top || e.clientY > r.bottom || e.clientX < r.left || e.clientX > r.right)) dlg.close();
});
$("filtersOpen").addEventListener("click", () => $("filters").showModal());
$("filtersX").addEventListener("click", () => $("filters").close());
$("filtersGo").addEventListener("click", () => {
  $("filters").close();
  $("kho").scrollIntoView();
});
matchMedia("(min-width:961px)").addEventListener("change", (e) => { if (e.matches && $("filters").open) $("filters").close(); });
$("dockCall").addEventListener("click", () => $("callBox").showModal());
$("callX").addEventListener("click", () => $("callBox").close());
["filters", "callBox", "modal"].forEach((id) => closeOnBackdrop($(id)));

$("more").addEventListener("click", () => { visible += PAGE_SIZE; renderList(); });
$("leadForm").addEventListener("submit", submitLead);

$("modalX").addEventListener("click", () => $("modal").close());
$("modal").addEventListener("close", () => {
  if (location.hash.startsWith("#plate=")) history.replaceState(null, "", location.pathname + location.search);
});
window.addEventListener("hashchange", openFromHash);

load();
