// Baut die Online-Fassung für GitHub Pages (Phase 12): unter der Startadresse der gebündelte Trainer
// (tools/baue-trainer.mjs), daneben unverändert die Testkopie des Eingabelabors für reale Gerätetests.
// Der Trainer selbst bleibt unverändert: In der KOPIE wird nur der absolute Pfad „/vendor/“ um den
// Pages-Unterpfad ergänzt; das Skript prüft, dass sich darüber hinaus kein Zeichen unterscheidet.
//
// Aufruf:  node tools/baue-pages.mjs [--basis=/gleichungstrainer] [--ziel=_site] [--serve[=8179]]
import { cpSync, mkdirSync, readFileSync, writeFileSync, rmSync, existsSync, readdirSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { join, extname, normalize } from 'node:path';
import { baueTrainer } from './baue-trainer.mjs';

const arg = (n, d) => { const a = process.argv.find((x) => x === `--${n}` || x.startsWith(`--${n}=`)); return a ? (a.includes('=') ? a.split('=')[1] : true) : d; };
const BASIS = String(arg('basis', '/gleichungstrainer')).replace(/\/$/, '');
const ZIEL = arg('ziel', '_site');
const LABOR = 'ML-0.1.3';
const ML = '0.107.1';

rmSync(ZIEL, { recursive: true, force: true });
mkdirSync(join(ZIEL, 'labor', LABOR), { recursive: true });

// 1) MathLive 0.107.1 (nur die festgelegte Version) nach vendor/mathlive/<version>/
const mlQuelle = 'node_modules/mathlive';
const mlVersion = JSON.parse(readFileSync(join(mlQuelle, 'package.json'), 'utf8')).version;
if (mlVersion !== ML) throw new Error(`node_modules/mathlive ist ${mlVersion}, erwartet ${ML}`);
const mlDist = existsSync(join(mlQuelle, 'dist')) ? join(mlQuelle, 'dist') : mlQuelle;
cpSync(mlDist, join(ZIEL, 'vendor', 'mathlive', ML), { recursive: true, filter: (p) => !/node_modules|\.d\.ts$|package\.json$/.test(p.slice(mlDist.length)) });

// 2) Labor kopieren, Pfadpräfix einsetzen, Unterschied prüfen
const original = readFileSync(join('labor', LABOR, 'index.html'), 'utf8');
const kopie = original.split("'/vendor/").join(`'${BASIS}/vendor/`);
const rueck = kopie.split(`'${BASIS}/vendor/`).join("'/vendor/");
if (rueck !== original) throw new Error('Kopie weicht über den Pfadpräfix hinaus ab');
const ersetzt = original.split("'/vendor/").length - 1;
writeFileSync(join(ZIEL, 'labor', LABOR, 'index.html'), kopie);
// 3) Trainer (gebündelt) als Startseite; MathLive liegt bereits unter vendor/ (relativ eingebunden)
const trainerZiel = join(ZIEL, '.trainer-bau');
const { html } = await baueTrainer(trainerZiel);
writeFileSync(join(ZIEL, 'index.html'), html);
rmSync(trainerZiel, { recursive: true, force: true });
writeFileSync(join(ZIEL, '.nojekyll'), '');
console.log(`Pages-Fassung in ${ZIEL}: Trainer unter ${BASIS}/, Labor ${LABOR}, MathLive ${ML}, Basis „${BASIS}“, ${ersetzt} Pfade ergänzt, sonst identisch.`);

// 4) Optional lokal unter dem Unterpfad ausliefern (Prüfung wie auf GitHub Pages)
if (arg('serve')) {
  const port = Number(arg('serve') === true ? 8179 : arg('serve'));
  const typen = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf', '.json': 'application/json' };
  createServer((req, res) => {
    let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (!p.startsWith(BASIS + '/')) { res.writeHead(404); return res.end('nicht unter Basis'); }
    p = normalize(join(ZIEL, p.slice(BASIS.length)));
    if (!p.startsWith(normalize(ZIEL))) { res.writeHead(403); return res.end(); }
    if (existsSync(p) && statSync(p).isDirectory()) p = join(p, 'index.html');
    if (!existsSync(p)) { res.writeHead(404); return res.end('fehlt'); }
    res.writeHead(200, { 'content-type': typen[extname(p)] || 'application/octet-stream', 'cache-control': 'no-store' });
    res.end(readFileSync(p));
  }).listen(port, '127.0.0.1', () => console.log(`Ausgeliefert: http://127.0.0.1:${port}${BASIS}/ (Trainer) und ${BASIS}/labor/${LABOR}/`));
}
