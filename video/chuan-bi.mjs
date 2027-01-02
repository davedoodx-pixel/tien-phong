// Ghép lời thoại, thời lượng giọng và kho thành dữ liệu cho Remotion: node chuan-bi.mjs <số tập>
// Dừng lại nếu có biển không còn trong kho hoặc lời thoại lệch với tap.json.
import fs from 'node:fs'; import {createHash} from 'node:crypto'; import {execFileSync} from 'node:child_process'; import {docKho} from './kho.mjs';
const so = process.argv[2], kb = JSON.parse(fs.readFileSync(`kich-ban/${so}.json`)), tap = JSON.parse(fs.readFileSync('tap.json')).find((t) => t.so === +so);
const kho = new Map(docKho().map((p) => [p.plate, p]));
const bien = kb.canh.filter((c) => c.bien).map((c) => c.bien);
const het = bien.filter((b) => !kho.has(b)), con = tap.bien.filter((b) => kho.has(b));
if (het.length) throw new Error(`Không còn trong kho: ${het.join(', ')}. Sửa lời thoại rồi dựng lại.`);
if ([...bien].sort().join() !== [...con].sort().join()) throw new Error(`Lời thoại (${bien}) lệch với tap.json (${con})`);
const SO = 'không một hai ba bốn năm sáu bảy tám chín'.split(' ');
for (const c of kb.canh.filter((c) => c.bien)) { // số đọc và số hiện trên phụ đề phải đúng với biển
  const d = c.bien.split('-')[1], noi = [...d.replace('.', '')].map((x) => SO[x]).join(' ');
  if (!c.cau[0][1].includes(d) || !c.cau[0][0].replace(/,/g, '').includes(noi)) throw new Error(`Sai số ở cảnh ${c.bien}`);
}
fs.mkdirSync('public', {recursive: true});
for (const f of ['xe.webp', 'xe-may.webp', 'logo.webp']) fs.copyFileSync(`../assets/${f}`, `public/${f}`);
const ma = (c) => createHash('md5').update(`Quốc Tuấn|${c}`).digest('hex').slice(0, 16), NGHI_CAU = 0.2;
const dai = (f) => +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]);
const canh = kb.canh.map((c, i) => {
  const n = String(i).padStart(2, '0'), ra = `public/${n}.wav`;
  const cau = c.cau.map((x) => x[0]).join(' ').match(/[^.?!]+[.?!]/g).map((x) => x.trim()), tep = cau.map((x) => `.cache/cau/${ma(x)}.wav`);
  tep.forEach((f, j) => { if (!fs.existsSync(f)) throw new Error(`Chưa thu câu: ${cau[j]}`);
    if (!JSON.parse(fs.readFileSync(f.replace('.wav', '.json'))).dung) throw new Error(`Câu đọc sai: ${cau[j]}`); });
  execFileSync('ffmpeg', ['-y', '-v', 'error', ...tep.flatMap((f) => ['-i', f]), '-filter_complex', tep.map((_, j) => `[${j}:a]apad=pad_dur=${j < tep.length - 1 ? NGHI_CAU : 0}[a${j}];`).join('') + tep.map((_, j) => `[a${j}]`).join('') + `concat=n=${tep.length}:v=0:a=1`, ra]);
  // Mốc bắt đầu của từng vế: mốc câu là thời lượng thật, trong một câu thì chia theo số tiếng
  const moc = []; let t = 0, k = 0;
  for (const f of tep) { const d = dai(f), nhom = []; do nhom.push(c.cau[k][0]); while (!/[.?!]$/.test(c.cau[k++][0]));
    const tieng = nhom.map((x) => x.split(/\s+/).length + 0.6), tong = tieng.reduce((a, b) => a + b); let q = t;
    for (const x of tieng) { moc.push(+q.toFixed(3)); q += d * x / tong; } t += d + NGHI_CAU; }
  const giay = dai(ra);
  // Độ to của giọng theo từng khung hình (0 đến 1), để miệng nhân vật cử động đúng lời
  const pcm = execFileSync('ffmpeg', ['-v', 'error', '-i', ra, '-ac', '1', '-ar', '6000', '-f', 's16le', '-'], {maxBuffer: 1e8}), mieng = [];
  for (let k = 0; k + 400 <= pcm.length; k += 400) { let t = 0; for (let j = 0; j < 400; j += 2) t += (pcm.readInt16LE(k + j) / 32768) ** 2; mieng.push(+Math.min(1, Math.sqrt(t / 200) / 0.22).toFixed(2)); }
  const p = c.bien && kho.get(c.bien);
  return {...c, am: `${n}.wav`, giay, moc, mieng, ...(p && {xe: p.vehicle})};
});
fs.writeFileSync('public/tap.json', JSON.stringify({so: +so, hook: kb.hook, nhan: kb.nhan, phan: tap.phan, canh}));
console.log(`Tập ${so}: giọng ${canh.reduce((a, c) => a + c.giay, 0).toFixed(1)} giây`);
