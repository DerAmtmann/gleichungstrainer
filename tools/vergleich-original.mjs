// Phase 13 – kritische Untersuchung der Referenz (Vorgabe §27): führt die eingebauten Selbsttests der
// Originaldatei aus und vergleicht ihre Schrittprüfung (über ihre eigene Oberfläche: Felder füllen,
// „Schritt prüfen“ klicken) mit der neuen Schrittprüfung (M5/M8) an denselben Fällen.
// Das Original wird nur gelesen und im Browser ausgeführt, nicht verändert.
// Aufruf (Server muss laufen: npm run serve): node tools/vergleich-original.mjs
import { chromium } from '@playwright/test';
import { writeFileSync, mkdirSync } from 'node:fs';
import { starteLoesungsweg, versucheSchritt, gibLoesungsmenge } from '../src/strategie/index.js';

const BASIS = process.env.BASIS_URL || 'http://127.0.0.1:8178';
// [Aufgabe, Variable, Operation (Text des Originals), neue Gleichung (Text), LaTeX-Operation, LaTeX-Gleichung, Erwartung fachlich]
const FAELLE = [
  ['3x+6=15', 'x', '-6', '3x=9', '-6', '3x=9', 'richtiger Schritt → annehmen'],
  ['3x+6=15', 'x', '-6', 'x=3', '-6', 'x=3', 'falsche Operation trotz gleicher Lösung → ablehnen'],
  ['3x+6=15', 'x', ':3', 'x+6=5', '\\div3', 'x+6=5', 'nur ein Summand geteilt → ablehnen'],
  ['2x+2=8', 'x', 'T', 'x+1=4', 'T', 'x+1=4', 'T mit Wertänderung (gleiche Lösung) → ablehnen'],
  ['3x+6=15', 'x', 'T', '3x+6=15', 'T', '3x+6=15', 'T ohne jede Änderung → ablehnen'],
  ['3(x-2)=9', 'x', 'T', '3x-6=9', 'T', '3x-6=9', 'Klammer richtig aufgelöst → annehmen'],
  ['3(x-2)=9', 'x', 'T', '3x-2=9', 'T', '3x-2=9', 'Klammerfehler → ablehnen'],
  ['3x+6=15', 'x', '*0', '0=0', '\\cdot0', '0=0', 'Multiplikation mit 0 → ablehnen'],
  ['3x+6=15', 'x', ':0', '3x+6=15', '\\div0', '3x+6=15', 'Division durch 0 → ablehnen'],
  ['3x+6=15', 'x', '*x', '3xx+6x=15x', '\\cdot x', '3x^2+6x=15x', 'nichtlinear (·x) → ablehnen'],
  ['3x+6=15', 'x', '-6', '3y=9', '-6', '3y=9', 'falsche Variable → ablehnen'],
  ['3x=2', 'x', ':3', 'x=0,67', '\\div3', 'x=0{,}67', 'korrekt gerundet (2 Stellen) → Abschluss'],
  ['3x=2', 'x', ':3', 'x=0,66', '\\div3', 'x=0{,}66', 'falsch gerundet → ablehnen'],
  ['3x=2', 'x', ':3', 'x=0,7', '\\div3', 'x=0{,}7', 'auf 1 Stelle gerundet → ablehnen'],
  ['6x=4', 'x', ':6', 'x=4/6', '\\div6', 'x=\\frac{4}{6}', 'richtig, aber ungekürzt → kein Abschluss (Hinweis)'],
  ['4x=2', 'x', ':4', 'x=0,5', '\\div4', 'x=0{,}5', 'exakte Dezimalzahl → Abschluss'],
  ['2,5x=5', 'x', ':2,5', 'x=2', '\\div2{,}5', 'x=2', 'Dezimalkomma → Abschluss'],
  ['3x+5=3x+7', 'x', '-3x', '5=7', '-3x', '5=7', 'unlösbar: Aussage → Lösungsmenge erfragen, noch keine Belohnung'],
  ['x+2=5', 'x', '-2', '3=x', '-2', '3=x', 'Seitenwechsel → Abschluss'],
];

async function original(page, [aufgabe, v, op, gl]) {
  return page.evaluate(([a, vv, o, g]) => {
    window.GleichungsTestAPI.setFixture(a, vv);
    const setze = (id, t) => { const e = document.getElementById(id); e.textContent = t; e.dispatchEvent(new Event('input', { bubbles: true })); };
    setze('operation', o); setze('nextEq', g);
    const fb = document.getElementById('feedback');
    document.getElementById('check').click();
    const geloest = !document.getElementById('successReward').hidden;
    return { text: fb.textContent.trim(), gut: /good/.test(fb.className), belohnung: geloest };
  }, [aufgabe, v, op, gl]);
}

function neu([aufgabe, v, , , op, gl]) {
  try {
    const r = versucheSchritt(starteLoesungsweg({ latex: aufgabe, variable: v }), op, gl);
    return { code: r.ergebnis.code, ok: r.ergebnis.ok, belohnung: r.ergebnis.belohnung === true, zustand: r.weg.zustand };
  } catch (e) { return { code: 'Ausnahme', ok: false, text: e.message }; }
}

const b = await chromium.launch();
const page = await b.newPage();
await page.goto(`${BASIS}/01_Originale/Gleichungstrainer_P78_B201(2).html`);
await page.waitForFunction(() => window.GleichungsTestAPI && window.runSelfTest);
const selbst = await page.evaluate(() => ({ runSelfTest: runSelfTest(1000), testBracketPositions: testBracketPositions(500), testOperationSigns: (() => { try { return testOperationSigns(); } catch (e) { return e.message; } })() }));
const zeilen = [];
for (const f of FAELLE) {
  const o = await original(page, f);
  const n = neu(f);
  zeilen.push({ fall: `${f[0]} | ${f[2]} → ${f[3]}`, erwartung: f[6], original: `${o.gut ? 'angenommen' : 'abgelehnt'}${o.belohnung ? ' + Belohnung' : ''}: „${o.text.slice(0, 90)}“`, neu: `${n.ok ? 'angenommen' : 'abgelehnt'} (${n.code})${n.belohnung ? ' + Belohnung' : ''}${n.zustand === 'loesungsmenge' ? ', Lösungsmenge erfragt' : ''}` });
}
await b.close();
const md = [
  '# Vergleich Referenz P78/B201 ↔ neue Schrittprüfung (automatisch erzeugt, tools/vergleich-original.mjs)', '',
  `Datum: ${new Date().toISOString().slice(0, 10)}. Original im Browser (Chromium) über die eigene Oberfläche bedient; neu über src/strategie.`, '',
  '## Eingebaute Selbsttests des Originals (tatsächlich ausgeführt)', '', '```json', JSON.stringify(selbst, null, 2), '```', '',
  '## Gleiche Fälle in beiden Fassungen', '', '| Fall | fachliche Erwartung | Original | neu |', '|---|---|---|---|',
  ...zeilen.map((z) => `| ${z.fall} | ${z.erwartung} | ${z.original.replace(/\|/g, '/')} | ${z.neu} |`), '',
];
mkdirSync('berichte/vergleich-original', { recursive: true });
writeFileSync('berichte/vergleich-original/VERGLEICH.md', md.join('\n'));
console.log(md.join('\n'));
