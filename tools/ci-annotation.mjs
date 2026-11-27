// Fasst eine node:test-Ausgabe zu EINER GitHub-Annotation zusammen (notice bei Erfolg, error bei Fehler).
// Aufruf: node tools/ci-annotation.mjs <ziel> <logdatei> <exitcode>
import { readFileSync } from 'node:fs';

const [ziel, logDatei, rc] = process.argv.slice(2);
const log = readFileSync(logDatei, 'utf8').replace(/\x1b\[[0-9;]*m/g, '');
const zeilen = log.split(/\r?\n/);
const umgebung = zeilen.find((z) => z.startsWith('# Ziel ')) || '(keine Browsersitzung)';
const zahl = (name) => (log.match(new RegExp(`^ℹ ${name} (\\d+)`, 'm')) || [])[1] ?? '?';
const bilanz = `bestanden ${zahl('pass')}, fehlgeschlagen ${zahl('fail')}`;
// Eigenschaften einer GitHub-Annotation: Zeilenumbrüche als %0A, Prozent als %25
const kodiere = (s) => s.replace(/%/g, '%25').replace(/\r/g, '').replace(/\n/g, '%0A');

for (const z of zeilen.filter((z) => /^\s*# Diagnose /.test(z))) console.log(`::notice title=Diagnose ${ziel}::${kodiere(z.trim())}`);

if (rc === '0') {
  console.log(`::notice title=${ziel}::${kodiere(`${umgebung} – ${bilanz}`)}`);
} else {
  const fehlgeschlagen = zeilen.filter((z) => /^\s*✖ W\d/.test(z)).map((z) => z.trim().replace(/\s*\([\d.]+ms\)$/, ''));
  const ursachen = [...new Set(zeilen.filter((z) => /(Error|error|Exception|Unable|not supported|No such|failed)/.test(z) && !/^\s+at /.test(z))
    .map((z) => z.trim()))].slice(0, 4);
  // Bei Vergleichsfehlern die Werte zeigen: Diff-Zeilen (+ erhalten / - erwartet) bzw. actual/expected
  const werte = [];
  zeilen.forEach((z, i) => {
    if (/^\s*✖ W\d/.test(z)) werte.push(z.trim().replace(/\s*\([\d.]+ms\)$/, ''));
    else if (/^\s*[+-] /.test(z) || /^\s*(actual|expected):/.test(z) || /statt /.test(z)) werte.push('   ' + z.trim());
  });
  const text = [`${umgebung} – ${bilanz}`, '— Ursache:', ...ursachen, '— Werte (+ erhalten, - erwartet):', ...[...new Set(werte)].slice(0, 40)]
    .join('\n').slice(0, 3800);
  console.log(`::error title=${ziel}::${kodiere(text)}`);
}
