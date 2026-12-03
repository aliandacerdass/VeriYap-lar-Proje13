/** Terminalden deney: `npm run deney` → tablo + rapor/sonuclar.csv */
import { writeFileSync } from 'node:fs';
import { csvYap, tumDeney } from './olcum.js';

const satirlar = tumDeney((s) => console.log(`${s.yapi.padEnd(12)} ${s.veri.padEnd(9)} n=${s.n}`));
console.table(satirlar);
const yol = new URL('../../rapor/sonuclar.csv', import.meta.url);
writeFileSync(yol, csvYap(satirlar) + '\n');
console.log(`Yazıldı: rapor/sonuclar.csv`);
