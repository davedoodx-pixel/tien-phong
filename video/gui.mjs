// Chép video và ảnh bìa đã xong sang out/gui/ với tên theo thứ tự đăng; gộp nội dung đăng thành noi-dung-dang.md
import './kho.mjs'; import fs from 'node:fs';
const lich = [...fs.readFileSync('lich-dang.md', 'utf8').matchAll(/^\| (\S+ \S+) \| (\d+) \| ([^|]+) \|/gm)].map((m, i) => ({tt: String(i + 1).padStart(2, '0'), ngay: m[1], so: m[2], ten: m[3]}));
fs.mkdirSync('out/gui', {recursive: true}); const moi = [];
for (const x of lich) for (const [a, b] of [[`tap-${x.so}.mp4`, '.mp4'], [`tap-${x.so}-bia.png`, '-bia.png']]) {
  const ten = `out/gui/${x.tt}-tap${x.so}${b}`; if (fs.existsSync(`out/tap-${x.so}.mp4`) && !fs.existsSync(ten)) { fs.linkSync(`out/${a}`, ten); moi.push(ten); } }
fs.writeFileSync('noi-dung-dang.md', `# Nội dung đăng ${lich.length} tập, theo thứ tự đăng (20:00)\n\nKhi đăng: bật nhãn nội dung AI, bật công khai nội dung thương mại, chọn ảnh bìa đi kèm, lấy nhạc trong mục nhạc thương mại của TikTok. Kiểm tra biển còn trong kho trước khi đăng.\n\n` + lich.map((x) => `## ${x.tt}. ${x.ngay} – Tập ${x.so}: ${x.ten}\n\n${fs.readFileSync(`noi-dung/${x.so}.md`, 'utf8').match(/```[\s\S]+?```/)[0]}\n`).join('\n'));
console.log(moi.join('\n'));
