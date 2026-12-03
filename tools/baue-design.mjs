// Übernimmt das Original-CSS WÖRTLICH aus der Referenzdatei (Pflichtenheft: „Original-CSS direkt aus
// Datei übernehmen, nicht nach Gedächtnis rekonstruieren“). Die Originaldatei wird nur gelesen.
// Aufruf: node tools/baue-design.mjs        → schreibt src/baukasten/layout/original.css
//         node tools/baue-design.mjs --pruefe → bricht ab, wenn die Datei nicht mehr dem Original entspricht
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

const QUELLE = '01_Originale/Gleichungstrainer_P78_B201(2).html';
const ZIEL = 'src/baukasten/layout/original.css';

const html = readFileSync(QUELLE);
const sha = createHash('sha256').update(html).digest('hex');
const text = html.toString('utf8');
const m = text.match(/<style>\n([\s\S]*?)<\/style>/);
if (!m) throw new Error('Kein <style>-Block in der Referenzdatei gefunden');

const kopf = `/* Original-CSS der Referenzdatei P78/B201 – WÖRTLICH übernommen, nicht von Hand bearbeiten.
   Quelle: ${QUELLE}
   SHA-256: ${sha}
   Erzeugt durch tools/baue-design.mjs. Anpassungen für MathLive und neue Elemente stehen getrennt
   und begründet in src/design/trainer.css (wird danach geladen). */
`;
const inhalt = kopf + m[1];

if (process.argv.includes('--pruefe')) {
  const ist = readFileSync(ZIEL, 'utf8');
  if (ist !== inhalt) { console.error(`${ZIEL} weicht vom Original-CSS ab – node tools/baue-design.mjs ausführen`); process.exit(1); }
  console.log(`${ZIEL} entspricht dem Original-CSS (${m[1].split('\n').length} Zeilen).`);
} else {
  writeFileSync(ZIEL, inhalt);
  console.log(`${ZIEL} geschrieben (${m[1].split('\n').length} Zeilen, Quelle SHA-256 ${sha.slice(0, 12)}…)`);
}
