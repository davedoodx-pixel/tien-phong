// Dùng lại cách đọc kho của website (../kho.js), không sửa tệp đó
import {createRequire} from 'node:module'; import fs from 'node:fs'; import path from 'node:path';
process.chdir(path.dirname(new URL(import.meta.url).pathname));
export const k = createRequire(import.meta.url)('../kho.js');
export const SHEET_URL = k.SHEET_URL;
export const KHO = '.cache/kho.csv';
export const docKho = () => k.readStock(fs.readFileSync(KHO, 'utf8'));
