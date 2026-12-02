// CI-Hilfe (Phase 13): gibt fehlgeschlagene und wiederholte Playwright-Tests als GitHub-Annotationen aus,
// damit sie ohne Anmeldung über die öffentliche API lesbar sind (Logs und Artefakte erfordern eine Anmeldung).
// Aufruf: node tools/ci-playwright-annotation.mjs <Laufordner unter berichte/>
import fs from 'node:fs';
const ordner = process.argv[2] || 'ci-linux';
const datei = `berichte/${ordner}/ergebnis.json`;
if (!fs.existsSync(datei)) { console.log(`::warning title=Playwright::${datei} fehlt`); process.exit(0); }
const j = JSON.parse(fs.readFileSync(datei, 'utf8'));
const saeubern = (s) => String(s ?? '').replace(/\x1b\[[0-9;]*m/g, '').replace(/[\r\n]+/g, ' ').replace(/\s+/g, ' ').trim();
const zaehler = { expected: 0, unexpected: 0, flaky: 0, skipped: 0 };
const meldungen = [];
(function lauf(s) {
  for (const c of s.suites ?? []) lauf(c);
  for (const sp of s.specs ?? []) for (const t of sp.tests) {
    zaehler[t.status] = (zaehler[t.status] ?? 0) + 1;
    if (t.status === 'unexpected' || t.status === 'flaky') {
      const fehler = t.results.map((r) => r.error?.message).filter(Boolean)[0];
      meldungen.push(`::${t.status === 'unexpected' ? 'error' : 'warning'} title=${t.status === 'unexpected' ? 'Playwright fehlgeschlagen' : 'Playwright wiederholt'}::[${t.projectName}] ${sp.file}:${sp.line} ${sp.title} – ${saeubern(fehler).slice(0, 400)}`);
    }
  }
})(j);
for (const m of meldungen.slice(0, 40)) console.log(m);
console.log(`::notice title=Playwright ${ordner}::bestanden ${zaehler.expected}, fehlgeschlagen ${zaehler.unexpected}, wiederholt ${zaehler.flaky}, übersprungen ${zaehler.skipped}`);
