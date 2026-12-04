// Phase 12 – baut die zusammengeführte Nutzungsfassung des Trainers (Vorgabe §25):
//   <ziel>/index.html   eine HTML-Datei mit allen eigenen Modulen (gebündelt) und dem gesamten CSS
//   <ziel>/vendor/mathlive/0.107.1/   MathLive (fest gepinnt) samt Schriften, relativ eingebunden
// Der modulare Quellcode in src/ bleibt unverändert die Entwicklungsgrundlage.
// Die Seite entsteht aus trainer/index.html; das Skript prüft, dass sich außer den drei
// eingesetzten Stellen (zwei Stylesheets, ein Skript) und dem MathLive-Pfad kein Zeichen unterscheidet.
//
// Aufruf: node tools/baue-trainer.mjs [--ziel=dist]
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { createHash } from 'node:crypto';
import { build, transform } from 'esbuild';

const arg = (n, d) => { const a = process.argv.find((x) => x.startsWith(`--${n}=`)); return a ? a.split('=')[1] : d; };
const ZIEL = arg('ziel', 'dist');
const ML = '0.107.1';
/** 1.2.6: Urheberrechtsvermerk am Anfang des gebündelten Skripts (Wortlaut wie im Seitenfuß) */
export const VERMERK = '/*! Gleichungstrainer © 2026 Dennier Eigenverlag. Alle Rechte vorbehalten. Nutzung im Unterricht und zum Üben erlaubt; '
  + `Kopieren, Verändern und Weitergeben des Programmcodes nicht gestattet. Enthält MathLive ${ML} © Arno Gourdol (MIT-Lizenz, vendor/mathlive/${ML}/LICENSE.txt). */`;

export async function baueTrainer(ziel = ZIEL) {
  rmSync(ziel, { recursive: true, force: true });
  mkdirSync(ziel, { recursive: true });

  // 1) MathLive (nur die festgelegte Version)
  const mlQuelle = 'node_modules/mathlive';
  const mlVersion = JSON.parse(readFileSync(join(mlQuelle, 'package.json'), 'utf8')).version;
  if (mlVersion !== ML) throw new Error(`node_modules/mathlive ist ${mlVersion}, erwartet ${ML}`);
  const mlDist = existsSync(join(mlQuelle, 'dist')) ? join(mlQuelle, 'dist') : mlQuelle;
  cpSync(mlDist, join(ziel, 'vendor', 'mathlive', ML), { recursive: true, filter: (p) => !/node_modules|\.d\.ts$|package\.json$|\.mjs$|mathlive\.js$/.test(p.slice(mlDist.length)) });

  // 2) Eigene Module bündeln (ES-Module → ein Skript). 1.2.6: verkleinert und ohne Kommentare
  //    (Schutz vor Weiterverwendung, Wunsch des Auftraggebers); lesbar bleibt allein der Quellcode in src/.
  const js = (await build({
    entryPoints: ['src/oberflaeche/trainer.js'], bundle: true, format: 'esm', write: false, minify: true,
    target: ['es2022'], legalComments: 'none', charset: 'utf8', logLevel: 'warning', banner: { js: VERMERK },
  })).outputFiles[0].text;
  if (/<\/script/i.test(js)) throw new Error('Bündel enthält „</script“');

  // 3) HTML zusammensetzen (CSS ebenfalls verkleinert; die Quelle original.css bleibt wörtlich)
  const quelle = readFileSync('trainer/index.html', 'utf8');
  const css = async (f) => (await transform(readFileSync(f, 'utf8'), { loader: 'css', minify: true, charset: 'utf8' })).code;
  const [cssOriginal, cssTrainer] = [await css('src/baukasten/layout/original.css'), await css('src/design/trainer.css')];
  if (/<\/style/i.test(cssOriginal + cssTrainer)) throw new Error('CSS enthält „</style“');
  const ersetzungen = [
    ['<link rel="stylesheet" href="/src/baukasten/layout/original.css">', `<style>${cssOriginal}</style>`],
    ['<link rel="stylesheet" href="/src/design/trainer.css">', `<style>${cssTrainer}</style>\n<meta name="mathlive-pfad" content="vendor/mathlive/${ML}/mathlive.min.js">`],
    ['<script type="module" src="/src/oberflaeche/trainer.js"></script>', `<script type="module">\n${js}</script>`],
  ];
  let html = quelle;
  for (const [alt, neu] of ersetzungen) {
    if (html.split(alt).length !== 2) throw new Error(`Stelle nicht genau einmal vorhanden: ${alt}`);
    html = html.replace(alt, () => neu);
  }
  // Gegenprobe: Rückersetzen ergibt exakt die Quelle
  let rueck = html;
  for (const [alt, neu] of ersetzungen) rueck = rueck.replace(neu, () => alt);
  if (rueck !== quelle) throw new Error('Gebündelte Seite weicht über die drei Einsetzungen hinaus von trainer/index.html ab');
  // 1.2.6: Entwicklungskommentare der Seite entfallen in der Nutzungsfassung, dafür der Vermerk
  html = html.replace(/<!--[\s\S]*?-->\n?/g, '')
    .replace('<html lang="de">', () => `<html lang="de">\n<!-- © 2026 Dennier Eigenverlag. Alle Rechte vorbehalten. Gebündelt mit tools/baue-trainer.mjs. -->`);
  writeFileSync(join(ziel, 'index.html'), html);
  const sha = createHash('sha256').update(html).digest('hex');
  console.log(`Trainer gebündelt: ${join(ziel, 'index.html')} (${(html.length / 1024).toFixed(0)} KB, SHA-256 ${sha.slice(0, 12)}…), MathLive ${ML} unter ${ziel}/vendor/`);
  return { html, sha };
}

if (process.argv[1] && process.argv[1].endsWith('baue-trainer.mjs')) await baueTrainer();
