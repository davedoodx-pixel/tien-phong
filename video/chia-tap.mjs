// Chia kho thành các tập và ghi vào tap.json. Chạy lại bao nhiêu lần cũng được:
// tập đã có giữ nguyên số thứ tự và danh sách; biển mới trong kho được xếp vào tập mới ở cuối.
// Không ghi giá vào tap.json (repo công khai).
import fs from 'node:fs'; import {k, docKho} from './kho.mjs';
// Biển đã có trong 8 video "Kho biển" cũ
const DA = '30B-555.25 99B-811.11 99B-818.18 99B-345.79 30C-023.45 30C-283.33 30B-839.68 30C-839.68 98A-922.79 99A-922.79 99B-519.95 30C-519.95 99B-135.68 99B-328.68 99B-819.88 99B-619.89 30C-919.95 99AC-198.88 99AB-255.55 99AA-855.55 98A-926.79 99B-319.79 30D-683.79'.split(' ');
const cu = fs.existsSync('tap.json') ? JSON.parse(fs.readFileSync('tap.json', 'utf8')) : [];
const daCo = new Set([...DA, ...cu.flatMap((t) => t.bien)]);
const kho = docKho(); let con = kho.filter((p) => !daCo.has(p.plate)); const tap = [];
const xe = (p) => p.vehicle === 'Xe máy' ? 'xe máy' : 'ô tô'; // biển vàng đầu H cũng gắn trên ô tô
const cat = (ten, ds) => { const n = Math.max(1, Math.round(ds.length / 5)); let i = 0;
  for (let j = 0; j < n; j++) { const c = Math.ceil((ds.length - i) / (n - j)); tap.push({ten, phan: n > 1 ? `${j + 1}/${n}` : '', bien: ds.slice(i, i += c).map((p) => p.plate)}); } };
const lay = (ten, loc, min = 4) => { const ds = con.filter(loc); if (ds.length < min) return; cat(ten, ds); const x = new Set(ds); con = con.filter((p) => !x.has(p)); };
lay('Tứ quý', (p) => p.beauty === 'Tứ quý', 3);
for (const v of ['xe máy', 'ô tô']) {
  const V = (f) => (p) => xe(p) === v && f(p);
  lay(`Năm sinh, ${v}`, V((p) => k.KINDS['nam-sinh'].test(p.digits)));
  lay(`Lặp và kép, ${v}`, V((p) => k.KINDS['lap-kep'].test(p.digits)));
  for (const d of ['68', '79', '86', '88', '39']) for (const r of v === 'ô tô' ? ['Bắc Ninh', 'Hà Nội'] : [null]) lay(`Đuôi ${d}, ${v}${r ? ' ' + r : ''}`, V((p) => p.digits.endsWith(d) && (!r || p.region === r)));
  lay(`Tam hoa ở cuối, ${v}`, V((p) => /(\d)\1\1$/.test(p.digits)));
  lay(`Tam hoa ở giữa và đầu, ${v}`, V((p) => p.beauty === 'Tam hoa'));
  for (const d of ['99', '55', '66', '89', '98', '95', '96', '69', '58']) lay(`Đuôi ${d}, ${v}`, V((p) => p.digits.endsWith(d)));
  lay(`Số gánh, ${v}`, V((p) => p.tags.includes('Gánh')));
  lay(`Số riêng dễ nhớ, ${v}`, V(() => true), 1);
}
// Tập chỉ có 1 biển thì ghép vào tập gần nghĩa nhất: 386.68 (cặp 86 và 68) vào tập lặp kép xe máy có 286.86
for (const t of tap.filter((t) => t.bien.length === 1)) {
  const dich = tap.filter((x) => x !== t && x.ten.split(', ')[1] === t.ten.split(', ')[1] && x.ten.startsWith('Lặp')).pop();
  if (dich) { dich.bien.push(...t.bien); tap.splice(tap.indexOf(t), 1); }
}
const vang = new Set(kho.filter((p) => p.vehicle === 'Biển vàng').map((p) => p.plate));
for (const t of tap) { const v = t.bien.filter((b) => vang.has(b)); if (v.length) t.bienVang = v; }
const them = tap.map((t, i) => ({so: cu.length + i + 1, ...t, trangThai: 'chưa làm'}));
const ra = [...cu, ...them];
fs.writeFileSync('tap.json', '[\n' + ra.map((t) => '  ' + JSON.stringify(t)).join(',\n') + '\n]\n');
const conKho = new Set(kho.map((p) => p.plate));
const mat = cu.flatMap((t) => t.bien.filter((b) => !conKho.has(b)).map((b) => `tập ${t.so}: ${b}`));
console.log(`${ra.length} tập (${them.length} tập mới), ${ra.flatMap((t) => t.bien).length} biển`);
if (mat.length) console.log('Biển không còn trong kho, bỏ khi dựng:\n' + mat.join('\n'));
