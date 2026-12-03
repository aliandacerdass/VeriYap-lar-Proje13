/**
 * Bağımlılıksız küçük statik sunucu: `npm start` → http://localhost:8000
 * (Tarayıcı ES modüllerini file:// üzerinden yüklemez; bu yüzden gerekli.)
 */
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const KOK = fileURLToPath(new URL('.', import.meta.url));
const PORT = Number(process.env.PORT) || 8000;
const TURLER = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.csv': 'text/csv; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
};

createServer(async (istek, yanit) => {
  const yol = decodeURIComponent(new URL(istek.url, 'http://x').pathname);
  const dosya = normalize(join(KOK, yol.endsWith('/') ? yol + 'index.html' : yol));
  if (!dosya.startsWith(KOK.endsWith(sep) ? KOK : KOK + sep)) {
    yanit.writeHead(403).end();
    return;
  }
  try {
    const icerik = await readFile(dosya);
    yanit.writeHead(200, { 'Content-Type': TURLER[extname(dosya)] ?? 'application/octet-stream' });
    yanit.end(icerik);
  } catch {
    yanit.writeHead(404).end('Bulunamadı');
  }
}).listen(PORT, () => console.log(`Simülasyon: http://localhost:${PORT}`));
