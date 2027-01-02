// Tải kho mới nhất từ Google Sheet về .cache/kho.csv (tệp này có giá nên không đưa vào repo)
import fs from 'node:fs'; import {execFileSync} from 'node:child_process'; import {SHEET_URL, k, KHO} from './kho.mjs';
fs.mkdirSync('.cache', {recursive: true});
execFileSync('curl', ['-sSfL', '--retry', '3', SHEET_URL, '-o', KHO]);
const n = k.readStock(fs.readFileSync(KHO, 'utf8')).length;
if (n < 50) throw new Error(`Kho chỉ đọc được ${n} biển, có thể tải lỗi`);
console.log(`Kho có ${n} biển`);
