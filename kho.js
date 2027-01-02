/* TIÊN PHONG – đọc và phân loại kho biển.
   Dùng chung cho website và công cụ tạo trang (tools/), nên không đụng tới giao diện ở đây.
   Dữ liệu lấy từ Google Sheet: cột "Biển số" và "Giá khách", đơn vị triệu đồng. */
"use strict";

if (typeof module !== "undefined") Object.assign(globalThis, require("./y-nghia.js"));

const SHEET_URL =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vQGJYtpEuCETMz-ZDWaOAqComosxmBY3-FcfIgcP8Vo9g6ZehiCJZjquF_CkgLKLUary2_uaYW8ctT_/pub?output=csv";

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const searchKey = (s) => String(s || "").toLowerCase().replace(/[^a-z0-9*]/g, "");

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
  "Gánh": [/(\d)(?!\1)(\d)\2\1/, "Các số đối xứng nhau"],
  "Độc lạ": [/./, "Dạng số riêng, dễ tạo dấu ấn"],
};
const REPEATS = ["Ngũ quý", "Tứ quý", "Tam hoa"];

function beautyTags(digits) {
  const all = Object.keys(BEAUTY).filter((b) => b !== "Độc lạ" && BEAUTY[b][0].test(digits));
  const best = all.find((b) => REPEATS.includes(b)); // ngũ quý thì không tính thêm tứ quý, tam hoa
  const tags = all.filter((b) => !REPEATS.includes(b) || b === best);
  return tags.length ? tags : ["Độc lạ"];
}

// Kiểu số: khách lọc thêm trong kho và mỗi kiểu có trang riêng. Không ghi trên thẻ biển như BEAUTY.
const KINDS = {
  "so-to": /^[6-9]{5}$/, // cả năm số đều từ 6 đến 9
  "lap-kep": /(\d)(?!\1)(\d)\1\2|(\d)\3(?!\3)(\d)\4/,
  "lap": /(\d)(?!\1)(\d)\1\2/,
  "kep": /(\d)\1(?!\1)(\d)\2/,
  "nam-sinh": /(19[5-9]\d|20[0-2]\d)$/, // bốn số cuối là một năm từ 1950 đến 2029
  "phat-tai": /83|38/,
  "ong-dia": /38|78/,
  "tai-loc": /36|63/,
  "sinh-loc": /56|58/,
};
const KIND_NAMES = {
  "so-to": "Số to 6, 7, 8, 9", "lap": "Số lặp 6868", "kep": "Số kép 6688", "nam-sinh": "Năm sinh",
  "phat-tai": "Phát tài 83, 38", "ong-dia": "Ông Địa 38, 78", "tai-loc": "Tài lộc 36, 63", "sinh-loc": "Sinh lộc 56, 58",
};

// Loại biển: 2 chữ cái = xe máy; chữ H = biển vàng; còn lại (A, B, C, D…) đều là ô tô
const VEHICLES = ["Ô tô", "Xe máy", "Biển vàng"];
function vehicleOf(head) {
  if (head.length >= 4) return "Xe máy";
  return head[2] === "H" ? "Biển vàng" : "Ô tô";
}

// Mức ngân sách (triệu đồng): [tên, từ, đến dưới]. Chia theo giá biển ô tô; dưới 86 triệu hiện chỉ có biển xe máy.
// Đổi tên mức ở đây thì sửa theo trong tools/ngan-sach.mjs và hàng "Theo ngân sách" của index.html.
const BANDS = [
  ["Dưới 86 triệu", 0, 86],
  ["86 – 90 triệu", 86, 100],
  ["100 – 110 triệu", 100, 110.001],
  ["Trên 110 – dưới 150 triệu", 110.001, 150],
  ["Từ 150 triệu", 150, Infinity],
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

// Link video TikTok của biển: cột có tên chứa chữ "Video" hoặc "TikTok". Dán cả câu chia sẻ hay thiếu https:// vẫn nhận,
// link không phải của TikTok thì bỏ qua. Bỏ phần theo dõi sau dấu ? của link đầy đủ.
function videoOf(row) {
  const col = Object.keys(row).find((k) => /video|tiktok/i.test(k));
  const m = /(?:^|[\s/])((?:(?:www|m|vm|vt)\.)?tiktok\.com\/[\w@./-]+)/i.exec((col && row[col]) || "");
  return m ? `https://${m[1]}` : "";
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
    menh: hopMenh(digits),
    video: videoOf(row),
    beauty: tags[0],
    region: REGION_BY_CODE[head.slice(0, 2)] || "Khác",
    vehicle: vehicleOf(head),
    band: price ? BANDS.find(([, min, max]) => price >= min && price < max)[0] : "",
  };
}

// Toàn bộ biển hợp lệ trong file CSV; trùng biển thì dòng cuối trong Sheet được dùng
const readStock = (csv) => [...new Map(parseCSV(csv).map(toItem).filter(Boolean).map((p) => [p.plate, p])).values()];

// Trang riêng của mỗi biển: 99A-978.99 nằm ở /bien/99a-97899
const plateSlug = (plate) => plate.toLowerCase().replace(".", "");
const slugPlate = (slug) => normalizePlate(slug);

/* ====== BIỂN TƯƠNG TỰ ====== */
// Chấm điểm: trùng cả năm số, cùng đuôi 3 số, cùng đuôi 2 số, cùng dạng, giá gần nhau, cùng tỉnh
function similarTo(p, list, min = 3, max = 4) {
  const digits = (x) => x.serial.replace(/\D/g, "");
  const tail = (x, n) => digits(x).slice(-n);
  const kind = (x) => (x.vehicle === "Xe máy" ? "moto" : "car");
  const score = (x) => {
    const gap = p.price && x.price ? Math.abs(x.price - p.price) / p.price : 1;
    return (digits(x) === digits(p) ? 4 : 0) + (tail(x, 3) === tail(p, 3) ? 3 : 0) + (tail(x, 2) === tail(p, 2) ? 3 : 0)
      + (x.beauty === p.beauty ? 1 : 0) + (x.vehicle === p.vehicle ? 1 : 0) + (x.region === p.region ? 0.5 : 0)
      + 3 * Math.max(0, 1 - 2 * gap);
  };
  return list.filter((x) => x !== p && kind(x) === kind(p))
    .map((x) => [score(x), x]).filter(([s]) => s >= min)
    .sort((a, b) => b[0] - a[0]).slice(0, max).map(([, x]) => x);
}

// Danh sách đấu giá có tới 400.000 biển nên giữ ở dạng số cho nhẹ máy, chỉ dựng biển nào cần hiện.
// "bien": mỗi biển 5 số và 1 chữ chỉ giờ đấu. "gon": dãy số tăng dần, mỗi ký tự là khoảng cách tới số trước,
// dấu ! đứng trước 5 số khi khoảng cách quá lớn (xem packAuction).
const GAP = 34, GAP_MAX = 57; // mã ký tự từ 35 đến 91, tránh dấu " và \\ của JSON
function readAuction({ gio, vang, bien, gon }) {
  const src = bien || gon, names = Object.keys(src).sort(), heads = names.map((head) => ({ head, n: 0, region: REGION_BY_CODE[head.slice(0, 2)] || "Khác", vehicle: vang.includes(head) ? "Biển vàng" : vehicleOf(head) }));
  const nums = [], of = [], slot = [];
  heads.forEach((h, k) => {
    const s = src[h.head], start = nums.length;
    for (let i = 0, last = -1; i < s.length;) {
      if (bien) { last = +s.slice(i, i + 5); slot.push(s.charCodeAt(i + 5) - 97); i += 6; }
      else if (s[i] === "!") { last = +s.slice(i + 1, i + 6); i += 6; }
      else last += s.charCodeAt(i++) - GAP;
      nums.push(last); of.push(k);
    }
    h.n = nums.length - start;
  });
  // Biển đẹp đứng trước, cùng hạng thì theo thứ tự biển số
  const order = Float64Array.from(nums, (d, i) => Math.round(auctionRank(d) * 10) * 1e6 + i).sort().map((x) => x % 1e6);
  const at = (i) => {
    const digits = String(nums[i]).padStart(5, "0"), h = heads[of[i]], serial = `${digits.slice(0, 3)}.${digits.slice(3)}`, plate = `${h.head}-${serial}`;
    return { plate, head: h.head, digits, serial, key: searchKey(plate), vehicle: h.vehicle, region: h.region, at: bien ? gio[slot[i]] : "" };
  };
  // onHead xét đầu biển, onDigits xét 5 số, onKey xét cả biển; bỏ trống là lấy hết. Trả về các chỉ số, dùng at() để dựng biển.
  const pick = (onHead, onDigits, onKey, max = Infinity) => {
    const okHead = heads.map((h) => !onHead || onHead(h)), okKey = heads.map((h) => h.head.toLowerCase()), seen = new Int8Array(1e5), out = [];
    for (const i of order) {
      if (!okHead[of[i]]) continue;
      const d = nums[i], text = String(d).padStart(5, "0");
      if (onDigits && (seen[d] ||= onDigits(text) ? 1 : -1) < 0) continue;
      if (onKey && !onKey({ key: okKey[of[i]] + text })) continue;
      if (out.push(i) >= max) break;
    }
    return out;
  };
  return { size: nums.length, heads, at, pick };
}

// Ghi các biển thành dạng "gon"; plates là danh sách [đầu biển, 5 số]
function packAuction(plates) {
  const heads = {}, out = {};
  for (const [head, d] of plates) (heads[head] ||= []).push(+d);
  for (const head of Object.keys(heads).sort()) {
    let last = -1;
    out[head] = heads[head].sort((a, b) => a - b).map((d) => { const gap = d - last; last = d; return gap <= GAP_MAX ? String.fromCharCode(GAP + gap) : `!${String(d).padStart(5, "0")}`; }).join("");
  }
  return out;
}

// Xếp biển đẹp lên trước: điểm thấp là đẹp hơn. Biển có số 4, 7 và các số nhỏ xếp lùi lại.
const RANKS = new Float32Array(1e5).fill(-1);
function auctionRank(num) {
  if (RANKS[num] >= 0) return RANKS[num];
  const d = String(num).padStart(5, "0"), at = [
    /^(\d)\1{4}$/, BEAUTY["Sảnh tiến"][0], /(\d)\1{3}$/, /^(\d)\1{3}/, /^[689]*([689])\1\1$/, /([5-9])\1\1$/, /(\d)\1\1$/,
    /(\d)(?!\1)(\d)\1\2$/, /(\d)\1(?!\1)(\d)\2$/, KINDS["so-to"], /(68|86|79|39|88|99|66|89|98)$/,
  ].findIndex((re) => re.test(d));
  return (RANKS[num] = (at < 0 ? 11 : at) + (at > 1 ? [...d].reduce((n, c) => n + (/[47]/.test(c) ? 1 : c === "0" ? 0.6 : c < 5 ? 0.3 : 0), 0) : 0));
}

// Ngũ quý từ 555.55 và sảnh 567.89: đấu lại sau lần thứ hai thì tiền đặt trước là 500 triệu (ô tô), 50 triệu (xe máy)
const auctionVip = (d) => /^([5-9])\1{4}$|^56789$/.test(d);

// Vài biển đẹp của Bắc Ninh và Hà Nội cho trang chủ, xen kẽ hai nơi, bỏ biển có số 0, 4, 7
function auctionBest(data, n) {
  const list = readAuction(data), [a, b] = ["Bắc Ninh", "Hà Nội"].map((r) => list.pick((h) => h.region === r && h.vehicle !== "Biển vàng", (d) => !/[047]/.test(d), null, n));
  return Array.from({ length: n }, (_, i) => (i % 2 ? b : a)[i >> 1]).filter((i) => i !== undefined).map((i) => list.at(i).plate);
}

/* ====== HÌNH BIỂN SỐ ====== */
function plateHTML(p) {
  return p.vehicle === "Xe máy"
    ? `<span class="plate plate--moto"><span>${esc(p.head.slice(0, 2))}-${esc(p.head.slice(2))}</span><span>${esc(p.serial)}</span></span>`
    : `<span class="plate plate--car${p.vehicle === "Biển vàng" ? " plate--gold" : ""}">${esc(p.plate)}</span>`;
}

// Biển gắn trên xe máy: ảnh xe có mặt biển trống, số nghiêng theo góc biển (xem .bike trong style.css)
const bikeHTML = (p) => `<div class="bike"><img src="assets/xe-may.webp" width="1200" height="800" alt="" /><div class="bike__plate"><span>${esc(p.head.slice(0, 2))}-${esc(p.head.slice(2))}</span><span>${esc(p.serial)}</span></div></div>`;

const carHTML = (p) => `<span class="car"><img src="assets/xe.webp" width="645" height="386" alt="" /><span class="car__plate">${plateHTML(p)}</span></span>`;


const meanHTML = (list) => list.map((x) => `<li><b>${x.so}</b><span><strong>${esc(x.ten)}</strong>${esc(x.nghia)}</span></li>`).join("");

// Dãy không có cụm quen thuộc: đọc hai số cuối
function meaningsOf(digits) {
  const list = dichSo(digits);
  return list.length ? list : [...new Set(digits.slice(-2))].map((d) => ({ so: d, ten: `Số ${d}`, nghia: DIGITS[d][1] }));
}

function drawPlate(g, p, x, y, w, h) {
  const r = h * 0.1, moto = p.vehicle === "Xe máy";
  g.save();
  g.shadowColor = "rgba(0,0,0,.55)"; g.shadowBlur = h * 0.18; g.shadowOffsetY = h * 0.06;
  g.fillStyle = p.vehicle === "Biển vàng" ? "#f4c531" : "#f6f3ef";
  g.beginPath(); roundRect(g, x, y, w, h, r); g.fill();
  g.restore();
  const m = h * (moto ? 0.03 : 0.045);
  g.strokeStyle = "#222"; g.lineWidth = m;
  g.beginPath(); roundRect(g, x + m * 1.4, y + m * 1.4, w - m * 2.8, h - m * 2.8, r * 0.7); g.stroke();
  g.fillStyle = "#141414"; g.textAlign = "center"; g.textBaseline = "alphabetic";
  const line = (text, size, base) => {
    g.font = `700 ${size}px "Barlow Semi Condensed", "Arial Narrow", Arial, sans-serif`;
    g.fillText(text, x + w / 2, y + base, w * (moto ? 0.8 : 0.9));
  };
  if (moto) { line(`${p.head.slice(0, 2)}-${p.head.slice(2)}`, h * 0.4, h * 0.43); line(p.serial, h * 0.52, h * 0.87); }
  else line(p.plate, h * 0.86, h * 0.8);
}

function roundRect(g, x, y, w, h, r) { // ctx.roundRect chưa có trên iOS cũ
  g.moveTo(x + r, y);
  g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r);
  g.closePath();
}

if (typeof module !== "undefined") module.exports = { SHEET_URL, esc, readStock, plateSlug, slugPlate, priceText, similarTo, readAuction, packAuction, auctionVip, auctionBest, BEAUTY, KINDS, KIND_NAMES, PROVINCES, plateHTML, bikeHTML, carHTML, meanHTML, meaningsOf, drawPlate, roundRect };
