// Đối chiếu kho với tap.json: biển sót, biển trùng, biển đã hết, dòng trong Sheet không đọc được. node kiem-kho.mjs
import fs from 'node:fs'; import {k, KHO, docKho} from './kho.mjs';
const DA = fs.readFileSync('chia-tap.mjs', 'utf8').match(/const DA = '([^']+)'/)[1].split(' ');
const tap = JSON.parse(fs.readFileSync('tap.json')), kho = docKho().map((p) => p.plate), coTap = tap.flatMap((t) => t.bien);
const dong = fs.readFileSync(KHO, 'utf8').split(/\r?\n/).slice(1).map((d) => d.split(',')[0].trim());
const la = dong.filter((d) => d && !k.slugPlate(d)), dung = dong.filter(Boolean);
const in1 = (ds) => ds.length ? ds.join(', ') : 'không có';
console.log(`Sheet có ${dung.length} dòng ghi biển, đọc được ${kho.length} biển khác nhau`);
console.log('Dòng không đọc được:', in1(la));
console.log('Dòng ghi lặp:', in1([...new Set(dung.map((d) => k.slugPlate(d)).filter((d, i, a) => d && a.indexOf(d) !== i))]));
console.log('Biển trong kho chưa nằm trong tập hay video cũ nào:', in1(kho.filter((b) => !coTap.includes(b) && !DA.includes(b))));
console.log('Biển nằm trong hai tập:', in1(coTap.filter((b, i) => coTap.indexOf(b) !== i || DA.includes(b))));
console.log('Biển trong tập nhưng kho không còn:', in1(coTap.filter((b) => !kho.includes(b))));
console.log(`Tập mới: ${coTap.filter((b) => kho.includes(b)).length} biển; 8 video cũ: ${DA.filter((b) => kho.includes(b)).length} biển; tổng kho ${kho.length}`);
