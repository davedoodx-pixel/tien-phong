// Ghép lời thoại, thời lượng giọng và kho thành dữ liệu cho Remotion: node chuan-bi.mjs <số tập>
// Dừng lại nếu có biển không còn trong kho hoặc lời thoại lệch với tap.json.
import fs from 'node:fs'; import {execFileSync} from 'node:child_process'; import {docKho} from './kho.mjs';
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
const canh = kb.canh.map((c, i) => {
  const n = String(i).padStart(2, '0'), vao = `.cache/${so}/${n}.wav`, ra = `public/${n}.wav`;
  // Cắt khoảng lặng hai đầu, đọc nhanh hơn 10% cho gọn, đưa về cùng âm lượng
  const cat = 'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.04,areverse';
  execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', vao, '-af', `${cat},${cat},atempo=1.1,loudnorm=I=-15:TP=-1.5:LRA=7`, '-ar', '48000', ra]);
  const giay = +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', ra]);
  // Độ to của giọng theo từng khung hình (0 đến 1), để miệng nhân vật cử động đúng lời
  const pcm = execFileSync('ffmpeg', ['-v', 'error', '-i', ra, '-ac', '1', '-ar', '6000', '-f', 's16le', '-'], {maxBuffer: 1e8}), mieng = [];
  for (let k = 0; k + 400 <= pcm.length; k += 400) { let t = 0; for (let j = 0; j < 400; j += 2) t += (pcm.readInt16LE(k + j) / 32768) ** 2; mieng.push(+Math.min(1, Math.sqrt(t / 200) / 0.22).toFixed(2)); }
  const p = c.bien && kho.get(c.bien);
  return {...c, am: `${n}.wav`, giay, mieng, ...(p && {xe: p.vehicle})};
});
fs.writeFileSync('public/tap.json', JSON.stringify({so: +so, hook: kb.hook, nhan: kb.nhan, phan: tap.phan, canh}));
console.log('Tổng giọng', canh.reduce((a, c) => a + c.giay, 0).toFixed(1), 'giây', canh.map((c) => c.giay.toFixed(1)).join(' '));
