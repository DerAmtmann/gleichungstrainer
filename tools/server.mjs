// Lokaler statischer HTTP-Server für Entwicklung und automatisierte Tests.
// Keine Abhängigkeiten. Liefert das Projektverzeichnis schreibgeschützt aus.
// Zusätzliche Pfade für die lokal installierten, fest versionierten MathLive-Pakete:
//   /vendor/mathlive/<version>/...  (Version aus der jeweiligen package.json)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PORT = Number(process.env.PORT || 8178);
const HOST = process.env.HOST || '127.0.0.1';

function readVersion(dir) {
  try { return JSON.parse(fs.readFileSync(path.join(ROOT, dir, 'package.json'), 'utf8')).version; }
  catch { return null; }
}
// Versionsnamen kommen aus den tatsächlich installierten package.json-Dateien.
// Erfasst node_modules/mathlive sowie Aliase node_modules/mathlive-XXXX (npm:mathlive@x.y.z).
// Ältere Pakete liegen unter dist/, neuere im Paketstamm.
const VENDOR = {};
for (const name of fs.readdirSync(path.join(ROOT, 'node_modules')).filter((n) => /^mathlive(-\d+)?$/.test(n))) {
  const pkgDir = `node_modules/${name}`;
  const v = readVersion(pkgDir);
  const sub = fs.existsSync(path.join(ROOT, pkgDir, 'dist', 'mathlive.min.js')) ? 'dist' : '';
  if (v) VENDOR[v] = path.join(ROOT, pkgDir, sub);
}

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.png': 'image/png', '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf', '.wav': 'audio/wav',
  '.md': 'text/markdown; charset=utf-8', '.txt': 'text/plain; charset=utf-8',
};

function resolve(urlPath) {
  const p = decodeURIComponent(urlPath.split('?')[0]);
  const m = p.match(/^\/vendor\/mathlive\/([^/]+)\/(.*)$/);
  let base = ROOT, rel = p;
  if (m) {
    if (!VENDOR[m[1]]) return null;
    base = VENDOR[m[1]]; rel = m[2];
  }
  const full = path.resolve(base, '.' + path.posix.normalize('/' + rel));
  if (!full.startsWith(base)) return null; // Pfad-Traversal verhindern
  return full;
}

const server = http.createServer((req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405); return res.end(); }
  if (req.url === '/__versionen') {
    res.writeHead(200, { 'content-type': TYPES['.json'] });
    return res.end(JSON.stringify(Object.keys(VENDOR)));
  }
  let file = resolve(req.url);
  if (file && fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
  if (!file || !fs.existsSync(file)) { res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' }); return res.end('404'); }
  res.writeHead(200, {
    'content-type': TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream',
    'cache-control': 'no-store',
  });
  if (req.method === 'HEAD') return res.end();
  fs.createReadStream(file).pipe(res);
});

server.listen(PORT, HOST, () => {
  console.log(`Server bereit: http://${HOST}:${PORT}/  (MathLive lokal: ${Object.keys(VENDOR).join(', ')})`);
});
