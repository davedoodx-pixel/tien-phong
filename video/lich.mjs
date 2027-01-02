// Xếp lịch đăng đề xuất từ tap.json, ghi ra lich-dang.md: node lich.mjs [số tập đăng đầu tiên] [ngày đầu tiên]
import './kho.mjs'; import fs from 'node:fs';
const tap = JSON.parse(fs.readFileSync('tap.json')), dau = +(process.argv[2] ?? 37), ngay0 = process.argv[3] ?? '2027-01-07';
// Trải đều từng chủ đề, sau đó chọn lần lượt sao cho 2 tập liền nhau không cùng kiểu số
const goc = (t) => t.ten.split(',')[0].replace(/^Tam hoa.*/, 'Tam hoa'), nhom = {};
for (const t of tap) (nhom[goc(t) + (t.ten.includes('xe máy') ? 'm' : '')] ??= []).push(t);
let cho = Object.values(nhom).flatMap((ds) => ds.map((t, i) => [(i + 0.5) / ds.length, t])).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
cho = [tap[dau - 1], ...cho.filter((t) => t.so !== dau)];
// Lịch cũ: thứ Ba, thứ Bảy có "Giải mã" tới 19/1; thứ Hai, Tư, Sáu có "Hiểu đúng", "Kho biển" tới 15/2; Chủ nhật để cho video khác
const CU = {'2027-02-01': '', '2027-02-03': 'Đuôi 68', '2027-02-10': 'Năm sinh', '2027-02-15': 'Đuôi 79'};
const THU = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'], iso = (d) => d.toISOString().slice(0, 10);
const duoc = (d) => { const s = iso(d), w = d.getUTCDay();
  if (!w || (s >= '2027-02-05' && s <= '2027-02-09')) return false; // Chủ nhật và mấy ngày Tết
  return s <= '2027-01-19' ? w === 4 : s <= '2027-02-15' ? [2, 4, 6].includes(w) : true; };
const ra = []; let truoc = [];
for (const d = new Date(ngay0); cho.length; d.setUTCDate(d.getUTCDate() + 1)) {
  if (!duoc(d)) continue;
  const ke = [-1, 1].map((x) => CU[iso(new Date(+d + x * 864e5))]).filter(Boolean);
  const hop = (t, n) => ![...truoc.slice(-n), ...ke].includes(goc(t)) && !cho.some((x) => x.ten === t.ten && x.so < t.so);
  const t = cho.find((t) => ra.length === 0 || hop(t, 2)) ?? cho.find((t) => hop(t, 1)) ?? cho[0];
  cho.splice(cho.indexOf(t), 1); truoc.push(goc(t)); ra.push([d.getTime(), t]);
}
const ng = (x) => { const d = new Date(x); return `${THU[d.getUTCDay()]} ${d.getUTCDate()}/${d.getUTCMonth() + 1}`; };
fs.writeFileSync('lich-dang.md', `# Lịch đăng đề xuất: ${ra.length} tập, ${ng(ra[0][0])} đến ${ng(ra.at(-1)[0])}/2027\n\nKhung 20:00. Kiểm tra lại kho ngay trước khi dựng và trước khi đăng.\n\n| Ngày | Tập | Chủ đề | Biển |\n|---|---|---|---|\n` + ra.map(([x, t]) => `| ${ng(x)} | ${t.so} | ${t.ten}${t.phan && ` (${t.phan})`} | ${t.bien.join(', ')} |`).join('\n') + '\n');
const lien = ra.filter(([, t], i) => i && goc(t) === goc(ra[i - 1][1])).length, x = new Set(ra.map(([, t]) => t.so));
console.log(ra.length, x.size, 'tập; liền nhau cùng kiểu số:', lien, '| đầu', ng(ra[0][0]), '| cuối', ng(ra.at(-1)[0]), '| trước 15/2:', ra.filter(([d]) => iso(new Date(d)) <= '2027-02-15').length);
