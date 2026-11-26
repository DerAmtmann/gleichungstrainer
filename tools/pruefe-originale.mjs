// Prüft, dass Originale und Übergabedokumente bytegetreu unverändert sind (SHA-256).
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const lines = fs.readFileSync(path.join(ROOT, 'DATEILISTE_SHA256.txt'), 'utf8').split(/\r?\n/).filter(Boolean);
let fehler = 0;
for (const line of lines) {
  const [hash, rel] = line.split(/\s{2}/);
  const file = path.join(ROOT, rel);
  if (!fs.existsSync(file)) { console.log(`FEHLT  ${rel}`); fehler++; continue; }
  const ist = crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
  const ok = ist === hash;
  if (!ok) fehler++;
  console.log(`${ok ? 'OK    ' : 'ABWEICHUNG'} ${rel}`);
}
console.log(fehler ? `\n${fehler} Abweichung(en)!` : `\nAlle ${lines.length} Dateien unverändert.`);
process.exit(fehler ? 1 : 0);
