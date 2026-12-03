// Erzeugt aus dem Playwright-JSON-Bericht eines Laufs einen verständlichen deutschen Bericht
// (BERICHT.md) und eine maschinenlesbare Zusammenfassung (zusammenfassung.json).
// Aufruf: node tools/bericht.mjs [Laufordner]   (Standard: jüngster Ordner unter berichte/)
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(path.join(ROOT, 'package.json'));
const BER = path.join(ROOT, 'berichte');
const lauf = process.argv[2] || process.env.LAUF ||
  fs.readdirSync(BER).filter((d) => fs.existsSync(path.join(BER, d, 'ergebnis.json')))
    .sort((a, b) => fs.statSync(path.join(BER, b, 'ergebnis.json')).mtimeMs - fs.statSync(path.join(BER, a, 'ergebnis.json')).mtimeMs)[0];
const dir = path.join(BER, lauf);
const json = JSON.parse(fs.readFileSync(path.join(dir, 'ergebnis.json'), 'utf8'));

const ver = (p) => { try { return JSON.parse(fs.readFileSync(path.join(ROOT, 'node_modules', p, 'package.json'), 'utf8')).version; } catch { return '–'; } };
const pw = require('@playwright/test');
const browserVersionen = {};
for (const b of ['chromium', 'firefox', 'webkit']) {
  try { const x = await pw[b].launch(); browserVersionen[b] = x.version(); await x.close(); } catch (e) { browserVersionen[b] = 'nicht startbar'; }
}

function art(projekt) {
  if (projekt.startsWith('sim-') || projekt.includes('-sim-')) return 'SIMULIERT (Emulation, kein reales Gerät)';
  if (projekt.startsWith('original-')) return 'Übergabeprüfung Original-Prototyp (CDN)';
  if (projekt === 'edge' || projekt === 'chrome') return 'ECHTER Markenbrowser (lokal installiert, Windows)';
  if (projekt.startsWith('android-real-')) return 'REALES GERÄT (Android-Telefon per USB, echtes Chrome)';
  if (projekt.startsWith('android-')) return 'Android-Emulator mit echtem Chrome für Android (kein reales Gerät)';
  return 'lokale Browser-Engine (Playwright-Build, Windows)';
}

const tests = [];
(function walk(suite, pfad) {
  for (const s of suite.suites || []) walk(s, [...pfad, s.title]);
  for (const spec of suite.specs || []) for (const t of spec.tests) {
    const r = t.results[t.results.length - 1] || {};
    const fehlversuch = t.results.find((x) => x.error) || r; // bei FLAKY: Fehler des ersten Versuchs
    const status = t.status === 'skipped' ? 'SKIPPED' : t.status === 'expected' ? 'PASS' : t.status === 'flaky' ? 'FLAKY' : 'FAIL';
    tests.push({
      projekt: t.projectName, datei: spec.file, titel: [...pfad.slice(1), spec.title].filter(Boolean).join(' › '),
      status, dauerMs: r.duration, fehler: fehlversuch.error?.message?.split('\n').slice(0, 6).join(' ').replace(/\u001b\[[0-9;]*m/g, '').slice(0, 400) || null,
      hinweise: (t.annotations || []).filter((a) => a.type !== 'skip').map((a) => `${a.type}: ${a.description}`),
      anhaenge: (r.attachments || []).filter((a) => a.path).map((a) => path.relative(dir, a.path).replace(/\\/g, '/')),
    });
  }
})(json, []);

const projekte = [...new Set(tests.map((t) => t.projekt))];
const proProjekt = projekte.map((p) => {
  const ts = tests.filter((t) => t.projekt === p);
  const z = (s) => ts.filter((t) => t.status === s).length;
  return { projekt: p, art: art(p), gesamt: ts.length, pass: z('PASS'), fail: z('FAIL'), flaky: z('FLAKY'), skipped: z('SKIPPED') };
});

const umgebung = {
  lauf, datum: new Date(json.stats.startTime).toISOString(), dauerS: Math.round(json.stats.duration / 1000),
  betriebssystem: `${os.type()} ${os.release()} (${os.arch()})`, node: process.version,
  playwright: ver('@playwright/test'), mathlive: { standard: ver('mathlive'), vergleich: [ver('mathlive-0111'), ver('mathlive-0101')] },
  browser: browserVersionen, befehl: `npx playwright test (Konfiguration: ${process.env.PW_KONFIG || 'playwright.config.js'})`,
};
const zusammenfassung = { umgebung, projekte: proProjekt, tests };
fs.writeFileSync(path.join(dir, 'zusammenfassung.json'), JSON.stringify(zusammenfassung, null, 2));

let md = `# Testbericht Eingabelabor – Lauf ${lauf}\n\n`;
md += `| Angabe | Wert |\n|---|---|\n`;
md += `| Datum (UTC) | ${umgebung.datum} |\n| Dauer | ${umgebung.dauerS} s |\n| System | ${umgebung.betriebssystem} |\n| Node.js | ${umgebung.node} |\n| Playwright | ${umgebung.playwright} |\n`;
md += `| MathLive | Standard ${umgebung.mathlive.standard}; Vergleich ${umgebung.mathlive.vergleich.join(', ')} |\n`;
md += `| Engines | Chromium ${browserVersionen.chromium}, Firefox ${browserVersionen.firefox}, WebKit ${browserVersionen.webkit} |\n`;
md += `| Befehl | \`${umgebung.befehl}\` |\n\n`;
md += `> **Einordnung:** Alle Läufe fanden lokal unter Windows statt. „sim-*“-Projekte sind Geräte-*Emulationen* (Viewport, Touch-Ereignisse, User-Agent) und **keine realen Gerätetests**. WebKit unter Windows ist **nicht** Safari auf macOS/iOS. ${proProjekt.some((p) => p.projekt.startsWith('android-real-')) ? '**Ausnahme:** „android-real-*“-Projekte liefen auf einem realen Android-Telefon per USB (siehe `13_Phase-5/01_Reale_Geraete.md`).' : 'Reale Geräte: nicht getestet (siehe Phasenbericht).'}\n\n`;
md += `## Ergebnis je Projekt\n\n| Projekt | Art | Gesamt | PASS | FAIL | FLAKY | SKIPPED |\n|---|---|---:|---:|---:|---:|---:|\n`;
for (const p of proProjekt) md += `| ${p.projekt} | ${p.art} | ${p.gesamt} | ${p.pass} | ${p.fail} | ${p.flaky} | ${p.skipped} |\n`;
const fails = tests.filter((t) => t.status === 'FAIL' || t.status === 'FLAKY');
md += `\n## Fehlgeschlagene Tests (${fails.length})\n\n`;
if (!fails.length) md += 'Keine.\n';
for (const t of fails) md += `- **[${t.projekt}] ${t.titel}** (${t.datei})\n  - ${t.fehler}\n${t.hinweise.map((h) => `  - Hinweis: ${h}\n`).join('')}${t.anhaenge.filter((a) => a.endsWith('.png')).slice(0, 2).map((a) => `  - Screenshot: [${a}](${a})\n`).join('')}`;
const mitHinweis = tests.filter((t) => t.hinweise.length && t.status === 'PASS');
md += `\n## Messwerte und Hinweise bestandener Tests\n\n`;
for (const t of mitHinweis) md += `- [${t.projekt}] ${t.titel}: ${t.hinweise.join(' · ')}\n`;
md += `\n## Übersprungen\n\n`;
for (const t of tests.filter((t) => t.status === 'SKIPPED')) md += `- [${t.projekt}] ${t.titel}\n`;
md += `\nRohdaten: \`ergebnis.json\` (Playwright), \`junit.xml\`, \`zusammenfassung.json\`, HTML-Bericht \`html/index.html\`, Artefakte (Screenshots, Traces bei Fehlern) unter \`artefakte/\`.\n`;
fs.writeFileSync(path.join(dir, 'BERICHT.md'), md);
const ges = proProjekt.reduce((a, p) => ({ pass: a.pass + p.pass, fail: a.fail + p.fail, skipped: a.skipped + p.skipped, flaky: a.flaky + p.flaky }), { pass: 0, fail: 0, skipped: 0, flaky: 0 });
console.log(`Bericht: berichte/${lauf}/BERICHT.md  –  PASS ${ges.pass}, FAIL ${ges.fail}, FLAKY ${ges.flaky}, SKIPPED ${ges.skipped}`);
