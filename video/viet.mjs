// Viết lời thoại và nội dung đăng cho các tập từ tap.json, y-tuong.mjs và kho hiện tại: node viet.mjs [số tập...]
// Nhận xét từng biển được chọn theo đúng dãy số của biển đó, không lặp ý trong một tập. Không đụng tới tập đã làm.
import fs from 'node:fs'; import {docKho} from './kho.mjs'; import {MO} from './y-tuong.mjs';
const tap = JSON.parse(fs.readFileSync('tap.json')), kho = new Map(docKho().map((p) => [p.plate, p])), chon = process.argv.slice(2).map(Number);
const SO = 'không một hai ba bốn năm sáu bảy tám chín'.split(' '), THU = ['nhất', 'hai', 'ba', 'tư', 'năm', 'sáu', 'bảy', 'tám'], doc = (s) => [...s].map((x) => SO[x]).join(' ');
const hoa = (s) => s[0].toUpperCase() + s.slice(1);
// Cách đọc dân gian, lấy theo y-nghia.js của website
const DOI = {6: 'lộc nhân đôi', 8: 'phát nhân đôi', 5: 'sự sinh sôi', 9: 'bền lâu', 3: 'tài nhân đôi', 2: 'có đôi có cặp'};
const CAP = {68: 'lộc phát', 86: 'phát lộc', 83: 'phát tài', 36: 'tài lộc', 63: 'lộc tài', 28: 'mãi phát', 26: 'mãi lộc', 56: 'sinh lộc', 58: 'sinh phát', 69: 'lộc bền lâu', 96: 'bền lộc', 89: 'phát bền lâu', 98: 'bền phát'};
const GOI = {39: 'Thần Tài nhỏ', 79: 'Thần Tài lớn', 38: 'Ông Địa nhỏ', 78: 'Ông Địa lớn'};
const VI = ['ở đầu dãy', 'ở giữa dãy', 'ở cuối dãy'];

// Trả về các nhận xét đúng với dãy số: [loại, điểm, câu (số viết trong {}), nhãn, [từ, đến)]
function nhanXet(p, truoc, tap) {
  const d = p.digits, ra = [], them = (...x) => ra.push(x[0] === 'can' && /gánh/.test(tap.ten) ? [x[0], 125, ...x.slice(2)] : x), dem = {}; let m;
  for (const c of d) dem[c] = (dem[c] || 0) + 1;
  const loai = Object.keys(dem), duoi = tap.bien.every((b) => b.endsWith(d.slice(3))) ? 3 : 5; // đuôi chung thì nói về ba số trước
  if (p.vehicle === 'Biển vàng') them('vang', 200, 'Biển này là biển vàng, dành cho xe kinh doanh vận tải.', 'Biển vàng', [0, 0]);
  // Tập năm sinh: biển nào cũng nói về năm, mỗi biển một cách nói
  if (/^(Năm sinh|Sinh năm)/.test(tap.ten) && p.vehicle !== 'Biển vàng') { const y = d.slice(1), c = [`Bốn số cuối là {${y}}, trùng năm sinh của bác nào không?`, `Bác nào sinh năm {${y.slice(2)}} thì để ý biển này nhé.`, `Nhìn bốn số cuối là thấy ngay năm {${y}}.`, `Năm {${y}} nằm gọn ở bốn số cuối.`, `Sinh năm {${y.slice(2)}} thì đây, số của bác ở đây rồi.`][truoc.length % 5]; them('namsinh', 999, c, `Năm sinh ${y}`, [1, 5]); }
  const trung = truoc.findIndex((q) => q.digits === d); if (trung >= 0) them('trung', 300, `Cùng dãy số với biển thứ ${THU[trung]}, chỉ khác đầu biển.`, `Cùng số, khác đầu biển`, [0, 5], `Cùng dãy số với biển ${trung + 1}, chỉ khác đầu biển.`);
  if ((m = d.match(/(\d)\1{3}/))) them('tuquy' + m[1], 95, `Bốn số {${m[1]}} liền nhau, đếm không nhầm được.`, `Bốn số ${m[1]} liền nhau`, [m.index, m.index + 4]);
  if (/(19[5-9]\d|20[0-2]\d)$/.test(d)) them('nam' + d.slice(1), 90, `Bốn số cuối là {${d.slice(1)}}, trùng năm sinh của bác nào không?`, `Năm sinh ${d.slice(1)}`, [1, 5]);
  if (d === [...d].reverse().join('')) them('guong', 88, 'Cả năm số đọc xuôi hay đọc ngược đều như nhau.', 'Đọc xuôi ngược như nhau', [0, 5]);
  if (loai.length === 2) them('haiso', 86, `Cả dãy chỉ dùng đúng hai con số, {${d[0]}} và {${loai.find((x) => x !== d[0])}}.`, 'Chỉ có hai con số', [0, 5]);
  if ((m = d.match(/(\d)(?!\1)(\d)\1\2/))) them('lap' + m.index, 84, `Cặp {${m[1]}${m[2]}} đi liền hai lần, đọc rất thuận miệng.`, `Cặp ${m[1]}${m[2]} lặp hai lần`, [m.index, m.index + 4]), them('lai' + m.index, 76, `Cặp {${m[1]}${m[2]}} lặp lại, nghe một lần là thuộc.`, `${m[0].slice(0, 2)} lặp lại`, [m.index, m.index + 4]);
  if ((m = d.match(/(?<!(.))(\d)\2(?!\2)(\d)\3(?!\3)/) || d.match(/(.)?(\d)\2(?!\2)(\d)\3(?!\3)/))) { const i = d.indexOf(m[2] + m[2] + m[3] + m[3]); them('kep' + i, 83, `Hai số {${m[2]}} rồi tới hai số {${m[3]}}, hai đôi đứng cạnh nhau.`, `Đôi ${m[2]}${m[2]} và đôi ${m[3]}${m[3]}`, [i, i + 4]); them('kia' + i, 75, `Đôi số {${m[2]}} đi cùng đôi số {${m[3]}}, nhìn rất cân.`, `${m[2]}${m[2]} đi cùng ${m[3]}${m[3]}`, [i, i + 4]); }
  if ((m = d.match(/(\d)(?!\1)(\d)\2\1/))) them('ganh', 82, `Hai số {${m[1]}} đứng ngoài, ôm hai số {${m[2]}} ở giữa.`, `${m[0]}: số gánh`, [m.index, m.index + 4]), them('can', 79, `Bốn số {${m[0]}}, đọc xuôi hay ngược đều vậy.`, `${m[0]} đọc xuôi ngược`, [m.index, m.index + 4]);
  const truocKhac = truoc.findIndex((q) => q.head === p.head && [...q.digits].filter((c, i) => c !== d[i]).length === 1);
  if (truocKhac >= 0) { const i = [...d].findIndex((c, i) => c !== truoc[truocKhac].digits[i]); them('khac', 81, `So với biển thứ ${THU[truocKhac]}, chỉ khác đúng một con số.`, `Khác biển ${truocKhac + 1} đúng một số`, [i, i + 1], `So với biển ${truocKhac + 1}, chỉ khác đúng một con số.`); }
  if ((m = d.match(/(\d)\1\1/)) && !/(\d)\1{3}/.test(d)) { const v = m.index === 0 ? 0 : m.index === 2 ? 2 : 1;
    them('tam', 60, `Ba số {${m[1]}} liền nhau ${VI[v]}.`, `Ba số ${m[1]} liền nhau`, [m.index, m.index + 3]);
    const le = v === 0 ? [3, 5] : v === 2 ? [0, 2] : null;
    if (le) { const c = d.slice(...le), vt = v === 0 ? 'Hai số cuối là' : 'Hai số đầu là';
      if (GOI[c]) them('le-goi' + c, 78, `${vt} {${c}}, dân gian gọi là ${GOI[c]}.`, `${c}: ${GOI[c]}`, le);
      else if (CAP[c]) them('le-cap' + c, 77, `${vt} {${c}}, dân gian đọc gần với ${CAP[c]}.`, `${c}: ${CAP[c]}`, le);
      else if (c[0] === c[1] && DOI[c[0]]) them('le-doi' + c, 77, `${vt} {${c}}, dân gian coi là ${DOI[c[0]]}.`, `${c}: ${DOI[c[0]]}`, le);
      else if (/[5-9]\d/.test(c) && v === 0 && +c >= 55 && +c <= 99) them('le-nam', 72, `${vt} {${c}}, bác nào sinh năm {${c}} thì để ý nhé.`, `Hai số cuối ${c}`, le);
      else if (v === 0 && +c >= 1 && +c <= 31) them('le-ngay', 72, `${vt} {${c}}, có thể là ngày sinh của bác nào đó.`, `Hai số cuối ${c}`, le);
      else them('le' + v, 66, `${vt} {${c[0]}} và {${c[1]}}, phần còn lại giống nhau hết.`, `${vt} ${c}`, le); } }
  if ((m = d.match(/01234|12345|23456|34567|45678|56789|0123|1234|2345|3456|4567|5678|6789|012|123|234|345|456|567|678|789/))) them('tien', 80, `Có {${m[0]}} tăng dần, nghe là nhớ.`, `${m[0]} tăng dần`, [m.index, m.index + m[0].length]);
  if (d[0] === d[2] && d[0] !== d[1]) them('doixung3', 70, `Ba số đầu {${d.slice(0, 3)}}, hai bên giống nhau, số {${d[1]}} ở giữa.`, `${d.slice(0, 3)} cân hai bên`, [0, 3]), them('hai-ben', 62, `Số {${d[0]}} đứng hai bên, số {${d[1]}} nằm giữa.`, `${d.slice(0, 3)} cân hai bên`, [0, 3]);
  for (let i = 0; i < duoi - 1; i++) { const c = d.slice(i, i + 2), o = i === 0 ? 'mở đầu' : i === 3 ? 'ở cuối' : 'ở giữa';
    if (c[0] === c[1] && !new RegExp(`${c[0]}{3}`).test(d)) {
      if (DOI[c[0]]) them('doi' + c[0], 74 - i, `Có hai số {${c[0]}} ${o}, dân gian coi là ${DOI[c[0]]}.`, `${c}: ${DOI[c[0]]}`, [i, i + 2]);
      them('doi-' + o, 69 - i, `Hai số {${c[0]}} đi liền ${i === 0 ? 'ngay đầu dãy' : o + ' dãy'}.`, `Hai số ${c[0]} ${o}`, [i, i + 2]); }
    else if (GOI[c]) them('goi' + c, 68 - i, `Có cặp {${c}} ${o}, dân gian gọi là ${GOI[c]}.`, `${c}: ${GOI[c]}`, [i, i + 2]);
    else if (CAP[c]) them('cap' + c, 67 - i, `Có cặp {${c}} ${o}, dân gian đọc gần với ${CAP[c]}.`, `${c}: ${CAP[c]}`, [i, i + 2]); }
  for (const c of loai) if (dem[c] >= 3) them('nhieu' + c, 64, `Trong dãy có tới ${SO[dem[c]]} số {${c}}.`, `Có ${dem[c]} số ${c}`, [0, 5]);
  if (/^[6-9]{5}$/.test(d)) them('to', 65, 'Toàn số to, từ số sáu trở lên.', 'Toàn số to', [0, 5], 'Toàn số to, từ số 6 trở lên.');
  if (loai.length === 5) them('khacnhau', 63, 'Năm con số khác nhau, không số nào lặp lại.', 'Năm số khác nhau', [0, 5]);
  if (d[0] === d[4]) them('dauduoi', 58, `Mở đầu và kết thúc đều là số {${d[0]}}.`, `Đầu cuối đều là ${d[0]}`, [0, 5]);
  them('cuoi', 20, `Mở đầu bằng số {${d[0]}}, kết thúc bằng {${d.slice(3)}}.`, `${d.slice(0, 3)} và ${d.slice(3)}`, [0, 5]);
  return ra;
}
const KET = [['Các bác dừng lại một chút, chọn số mình thích.'], ['Các bác xem lại một lượt rồi chọn nhé.'], ['Cả tập đây rồi, các bác thích số nào nhất?']];
const KHO = [
  [['Bên em là tổng kho chính chủ,', 'Bên em là tổng kho chính chủ,'], ['hơn ba trăm biển đủ kiểu số,', 'hơn 300 biển đủ kiểu số,'], ['giá tại kho, dịch vụ trọn gói.', 'giá tại kho, dịch vụ trọn gói.']],
  [['Không thấy số mình thích thì cứ hỏi em,', 'Không thấy số mình thích thì cứ hỏi em,'], ['kho còn hơn ba trăm biển,', 'kho còn hơn 300 biển,'], ['giá tại kho, dịch vụ trọn gói.', 'giá tại kho, dịch vụ trọn gói.']],
];
const toiDa = Math.floor(kho.size / 100) * 100; if (toiDa !== 300) throw new Error(`Kho đang có ${kho.size} biển, sửa lại câu "hơn ba trăm biển"`);
const LUAT = [['Với biển trúng đấu giá,', 'Với biển trúng đấu giá,'], ['các bác nhận chuyển nhượng kèm theo xe đã gắn biển.', 'các bác nhận chuyển nhượng kèm theo xe đã gắn biển.']];
fs.mkdirSync('kich-ban', {recursive: true}); fs.mkdirSync('noi-dung', {recursive: true});
const phan = {};
for (const t of tap) {
  const i = (phan[t.ten] = (phan[t.ten] ?? -1) + 1), mo = MO[t.ten]?.[i];
  if (!mo || (chon.length && !chon.includes(t.so))) continue;
  const ds = t.bien.map((b) => kho.get(b)).filter(Boolean), n = ds.length, [hook, cauHook, dan, tieuDe] = mo;
  const het = t.bien.filter((b) => !kho.has(b)); if (het.length) console.log(`Tập ${t.so}: bỏ biển đã hết ${het.join(', ')}`);
  const daNoi = {}, canhBien = ds.map((p, j) => {
    const x = nhanXet(p, ds.slice(0, j), {...t, bien: ds.map((q) => q.digits)}).map((x) => [x, x[1] - 40 * (daNoi[x[0].replace(/\d+$/, '')] || 0) - 200 * (daNoi['!' + x[0]] || 0) + (x[0] === 'namsinh' ? 9999 : 0)]).sort((a, b) => b[1] - a[1])[0][0];
    daNoi[x[0].replace(/\d+$/, '')] = (daNoi[x[0].replace(/\d+$/, '')] || 0) + 1; daNoi['!' + x[0]] = 1;
    return {loai: 'bien', bien: p.plate, nhom: x[4], ghi: x[3], cau: [[`Biển thứ ${THU[j]}: ${doc(p.digits.slice(0, 3))}, ${doc(p.digits.slice(3))}.`, `Biển ${j + 1}: ${p.serial}`], [x[2].replace(/\{(\d+)\}/g, (_, s) => doc(s)), x[5] ?? x[2].replace(/[{}]/g, '')]]};
  });
  // Phần hiện trên hình: đổi các số quen thuộc trong câu viết tay sang chữ số
  const so2 = (s) => hoa(s.replace(/^Tám chín/, 'tám chín').replace(/^Chín chín/, 'chín chín').replace(/chín ích/g, '9X').replace(/ba mươi mốt/g, '31').replace(/năm mươi mốt/g, '51').replace(/ba mươi(?= [CDN])/g, '30').replace(/ba mươi(?= Hà Nội)/g, '30')
    .replace(/ba mươi ([CDN])/g, '30$1').replace(/30 ([CDN])/g, '30$1').replace(/(tám tám|chín năm|sáu tám|bảy chín|tám chín|chín tám|chín chín|ba chín|chín hai|chín bảy|sáu chín|tám sáu)/g, (m) => m.split(' ').map((x) => SO.indexOf(x)).join('')));
  const canh = [
    {loai: 'hook', cau: [[cauHook, so2(cauHook)]]},
    {loai: 'van-de', ...(tieuDe && {tieuDe}), cau: [['Em là Tiên Phong đây ạ.', 'Em là Tiên Phong đây ạ.'], [dan, so2(dan)], [`Tập này có ${SO[n]} biển, các bác chọn biển nào?`, `Tập này có ${n} biển, các bác chọn biển nào?`]]},
    ...canhBien,
    {loai: 'tong-hop', cau: [[KET[t.so % 3][0], KET[t.so % 3][0]]]},
    {loai: 'loi-the', y: [`Kho chính chủ, hơn ${toiDa} biển`, 'Giá tại kho', 'Dịch vụ trọn gói'], cau: [...KHO[t.so % 2], ...LUAT]},
    {loai: 'keu-goi', cau: [['Các bác thích biển nào,', 'Các bác thích biển nào,'], [`cứ bình luận từ một đến ${SO[n]}.`, `cứ bình luận từ 1 đến ${n}.`], ['Em là Tiên Phong, các bác cứ nhắn cho em nhé.', 'Em là Tiên Phong, các bác cứ nhắn cho em nhé.']]},
  ];
  const nhan = hoa((t.ten === 'Tứ quý' ? 'Tứ quý, xe máy' : t.ten).replace(/, (ô tô|xe máy)/, (_, x) => ` · ${hoa(x)}`));
  fs.writeFileSync(`kich-ban/${t.so}.json`, JSON.stringify({tap: t.so, hook, nhan, canh}, null, 1).replace(/\[\s+("[^\]]*?")\s+\]/g, (_, x) => `[${x.replace(/\s*\n\s*/g, ' ')}]`) + '\n');
  const tag = /xe máy/.test(t.ten) || ds[0].vehicle === 'Xe máy' ? ['xemay'] : ['oto'], vung = [...new Set(ds.map((p) => p.region))];
  if (vung.length === 1 && {'Bắc Ninh': 1, 'Hà Nội': 1}[vung[0]]) tag.unshift({'Bắc Ninh': 'bacninh', 'Hà Nội': 'hanoi'}[vung[0]]);
  const cauHoi = `${so2(cauHook)} ${ds.map((p) => p.serial).join(', ')}: các bác chọn số mấy, 1 đến ${n}?`;
  fs.writeFileSync(`noi-dung/${t.so}.md`, `# Tập ${t.so}: ${t.ten}${t.phan && ` (${t.phan})`}\n\nNội dung đăng (dán nguyên khối):\n\n\`\`\`\n${cauHoi}\nBiển trúng đấu giá chỉ chuyển nhượng kèm theo xe đã gắn biển, không bán rời.\nNhắn tin cho kênh để hỏi tình trạng và giá.\nTiên Phong trong video là nhân vật hoạt hình. Giọng đọc do máy tạo (AI)\n#biensodep #biensodeptienphong ${tag.slice(0, 2).map((x) => '#' + x).join(' ')}\n\`\`\`\n\nBiển trong tập: ${ds.map((p) => p.plate).join(', ')}\n`);
}
