// Phase 7 – Aufgabengenerator: Einzelprüfung jeder Aufgabe, Realisierbarkeit, Statistik (Original §28).
//
// VORAB FESTGELEGTE TOLERANZEN: Für einen Sollanteil p bei n Beobachtungen gilt ein Ergebnis als verträglich,
// wenn |beobachtet − p| ≤ Z·√(p(1−p)/n) mit Z = 4. Einzelne Irrtumswahrscheinlichkeit ≈ 6·10⁻⁵ (zweiseitig);
// bei ca. 120 Prüfgrößen bleibt die Gesamt-Irrtumswahrscheinlichkeit < 1 % (Bonferroni). Feste Seeds → reproduzierbar.
// Größen ohne verbindliche Vorgabe (Lösungswerte, Vorzeichen, Positionen) werden berichtet und nur auf
// grobe Einseitigkeit geprüft (jede Ausprägung ≥ der angegebenen Mindestquote).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdirSync, writeFileSync } from 'node:fs';
import { erzeugeAufgabe, _intern } from '../../src/generator/generator.js';
import { zufallsquelle } from '../../src/baukasten/zufall/zufall.js';
import { pruefeAufgabe } from '../../src/generator/pruefer.js';
import { KONFIG as K } from '../../src/konfiguration.js';

const Z = 4;
const JE_LEVEL = Number(process.env.GENERATOR_ANZAHL || 10_000);
const SEED = 20261129;
const toleranz = (p, n) => Z * Math.sqrt((p * (1 - p)) / n);

// ---- unabhängige Bruchrechnung (wie in den Kern-Zufallstests, NICHT der Kern)
const ggt = (a, b) => { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while (b) [a, b] = [b, a % b]; return a; };
const F = (z, n = 1n) => { z = BigInt(z); n = BigInt(n); if (n < 0n) { z = -z; n = -n; } const g = ggt(z, n) || 1n; return [z / g, n / g]; };
const fAdd = (p, r) => F(p[0] * r[1] + r[0] * p[1], p[1] * r[1]);
const fMul = (p, r) => F(p[0] * r[0], p[1] * r[1]);
const fGleich = (p, r) => p[0] === r[0] && p[1] === r[1];
/** Seitenwert an der Stelle s aus den sichtbaren Summanden (Klammer: Faktor·(a·s+b)) */
function seitenwert(seite, s) {
  let w = F(0);
  for (const v of seite.variablen) w = fAdd(w, fMul(F(v), s));
  for (const c of seite.konstanten) w = fAdd(w, F(c));
  for (const k of seite.klammern) w = fAdd(w, fMul(F(k.faktor), fAdd(fMul(F(k.innen.a), s), F(k.innen.b))));
  return w;
}

const stat = {};
const zaehle = (bereich, schluessel, n = 1) => { const b = stat[bereich] ??= {}; b[schluessel] = (b[schluessel] ?? 0) + n; };
const laufzeiten = {};

test('G00 Realisierbarkeit: jede vorgeschriebene Kategorienkombination ist erzeugbar (vollständige Aufzählung)', () => {
  const F_ = Object.values(K.klammertypen).flatMap((d) => d.faktoren);
  const P = ['pflicht', 'fehlt'];
  const s = (fs, v, k) => ({ faktoren: fs, variable: v, konstante: k });
  const pruefe = (name, varianten) => {
    const d = varianten.map((v) => _intern.strukturdaten(v));
    for (const typ of ['unloesbar', 'allgemeingueltig']) assert.ok(d.some((x) => x[typ] > 0), `${name}: ${typ}`);
    for (const kat of Object.keys(K.loesung.kategorien)) assert.ok(d.some((x) => x.eindeutig[kat].length > 0), `${name}: eindeutig/${kat}`);
  };
  // Level 1 (Seite mit Einzelsummand: Variable oder Konstante) und Level 2
  const voll = s([], 'pflicht', 'pflicht');
  for (const kat of Object.keys(K.loesung.kategorien)) {
    for (const einzel of [s([], 'pflicht', 'fehlt'), s([], 'fehlt', 'pflicht')]) {
      assert.ok(_intern.strukturdaten([einzel, voll]).eindeutig[kat].length > 0, `L1 ${JSON.stringify(einzel)} ${kat}`);
    }
    assert.ok(_intern.strukturdaten([voll, voll]).eindeutig[kat].length > 0, `L2 ${kat}`);
  }
  assert.ok(_intern.strukturdaten([s([], 'pflicht', 'fehlt'), voll]).unloesbar > 0, 'L1 unlösbar');
  assert.ok(_intern.strukturdaten([s([], 'pflicht', 'fehlt'), s([], 'pflicht', 'fehlt')]).allgemeingueltig > 0, 'L1 allgemeingültig');
  assert.ok(_intern.strukturdaten([voll, voll]).unloesbar > 0 && _intern.strukturdaten([voll, voll]).allgemeingueltig > 0, 'L2 Sonderfälle');
  for (const a of F_) pruefe(`L3 ${a}`, [[s([a], 'pflicht', 'pflicht'), voll]]);
  for (const a of F_) for (const b of F_) {
    const v = [];
    for (const va of P) for (const ka of P) for (const vb of P) for (const kb of P) v.push([s([a], va, ka), s([b], vb, kb)]);
    pruefe(`L4 ${a}|${b}`, v);
  }
  for (const a of F_) for (const b of F_) for (const c of F_) pruefe(`L5 ${a},${b}|${c}`, [[s([a, b], 'pflicht', 'pflicht'), s([c], 'pflicht', 'pflicht')]]);
});

for (const level of [1, 2, 3, 4, 5]) {
  test(`G${level} Level ${level}: ${JE_LEVEL} Aufgaben einzeln geprüft (Struktur, Zahlenbereiche, Lösung, Darstellung)`, () => {
    const zf = zufallsquelle(SEED + level);
    const t = [];
    for (let i = 0; i < JE_LEVEL; i++) {
      const t0 = performance.now();
      const a = erzeugeAufgabe(level, zf);
      t.push(performance.now() - t0);
      const p = pruefeAufgabe(a); // erneute, unabhängige Prüfung des ausgegebenen LaTeX
      assert.ok(p.ok, `${a.latex}: ${p.fehler.join('; ')}`);
      const { befund } = p;
      const [L, R] = befund.seiten;

      // Lösung unabhängig nachrechnen (eigene Bruchrechnung aus den sichtbaren Summanden)
      if (befund.typ === 'eindeutig') {
        const s = [befund.loesung.z, befund.loesung.n];
        assert.ok(fGleich(seitenwert(L, s), seitenwert(R, s)), `${a.latex}: Lösung ${befund.loesung} erfüllt die Gleichung nicht`);
        const s2 = fAdd(s, F(1));
        assert.ok(!fGleich(seitenwert(L, s2), seitenwert(R, s2)), `${a.latex}: nicht eindeutig`);
      } else {
        const gleich = [F(0), F(1), F(-7, 3)].map((s) => fGleich(seitenwert(L, s), seitenwert(R, s)));
        assert.ok(befund.typ === 'allgemeingueltig' ? gleich.every(Boolean) : !gleich.some(Boolean), `${a.latex}: ${befund.typ}`);
      }
      assert.equal(a.metadaten.verworfeneVersuche, 0);
      assert.ok(!/\+-|--|\+\+|-\+/.test(a.latex), `${a.latex}: doppelte Rechenzeichen`);
      assert.ok(!/(^|[=+\-(])1[xyz]/.test(a.latex), `${a.latex}: Koeffizient 1 geschrieben`);
      assert.ok(!/(^|[=+\-(])1\(/.test(a.latex), `${a.latex}: Faktor 1 geschrieben`);

      // Statistik ausschließlich aus dem geprüften Befund (= aus dem Aufgabentext)
      zaehle(`L${level} Lösungstyp`, befund.typ);
      zaehle(`L${level} Variable`, a.variable);
      if (befund.typ === 'eindeutig') {
        zaehle(`L${level} Lösungsart`, befund.kategorie);
        zaehle(`L${level} Lösungsvorzeichen`, befund.loesung.vorzeichen > 0 ? 'positiv' : befund.loesung.vorzeichen < 0 ? 'negativ' : 'null');
      }
      const klammern = [...L.klammern, ...R.klammern];
      for (const k of klammern) {
        zaehle(`L${level} Klammertyp`, k.typ);
        zaehle(`L${level} Klammerfaktor ${k.typ}`, String(k.faktor));
        zaehle(`L${level} Klammerinhalt Reihenfolge`, k.variableZuerst ? 'Variable zuerst' : 'Konstante zuerst');
        zaehle(`L${level} Klammerinhalt Vorzeichen`, `${k.innen.a > 0 ? '+' : '−'}Variable ${k.innen.b > 0 ? '+' : '−'}Konstante`);
        zaehle(`L${level} Klammerposition`, k.lage);
      }
      if (level === 3) zaehle('L3 Klammerseite', L.klammern.length ? 'links' : 'rechts');
      if (level === 5) zaehle('L5 Seite mit zwei Klammern', L.klammern.length === 2 ? 'links' : 'rechts');
      if (level === 4) for (const s of [L, R]) zaehle('L4 äußere Summanden je Seite', `${s.variablen.length ? 'Variable' : '–'}/${s.konstanten.length ? 'Konstante' : '–'}`);
      if (level === 1 && befund.typ !== 'allgemeingueltig') {
        const einzel = L.summanden === 1 ? L : R;
        zaehle('L1 Seite mit Einzelsummand', L.summanden === 1 ? 'links' : 'rechts');
        if (befund.typ === 'eindeutig') zaehle('L1 Einzelsummand (eindeutig)', einzel.variablen.length ? 'Variablenterm' : 'Konstante');
      }
      if (level <= 2) for (const s of [L, R]) if (s.summanden === 2) zaehle(`L${level} Reihenfolge zweier Summanden`, s.reihenfolge === 'vk' ? 'Variable zuerst' : 'Konstante zuerst');
    }
    t.sort((x, y) => x - y);
    laufzeiten[`L${level}`] = { mittelMs: t.reduce((s, x) => s + x, 0) / t.length, medianMs: t[t.length >> 1], maxMs: t[t.length - 1] };
  });
}

/** Sollanteile mit Toleranz prüfen */
function pruefeAnteile(bereich, soll) {
  const b = stat[bereich]; assert.ok(b, bereich);
  const n = Object.values(b).reduce((s, x) => s + x, 0);
  for (const [k, p] of Object.entries(soll)) {
    const ist = (b[k] ?? 0) / n, tol = toleranz(p, n);
    assert.ok(Math.abs(ist - p) <= tol, `${bereich} ${k}: ${(ist * 100).toFixed(2)} % statt ${(p * 100).toFixed(1)} % ± ${(tol * 100).toFixed(2)} (n=${n})`);
  }
}
function pruefeMindestquote(bereich, minAnteil) {
  const b = stat[bereich]; assert.ok(b, bereich);
  const n = Object.values(b).reduce((s, x) => s + x, 0);
  for (const [k, x] of Object.entries(b)) assert.ok(x / n >= minAnteil, `${bereich} ${k}: nur ${((x / n) * 100).toFixed(2)} %`);
}

test('S01 Lösungstypen je Level 90/5/5 (§9, §28.1)', () => {
  for (const l of [1, 2, 3, 4, 5]) pruefeAnteile(`L${l} Lösungstyp`, K.loesungstypen);
});
test('S02 Klammertypen je Level 40/30/20/10, bezogen auf einzelne Klammern (§11, §28.2)', () => {
  const soll = Object.fromEntries(Object.entries(K.klammertypen).map(([t, d]) => [t, d.anteil]));
  for (const l of [3, 4, 5]) pruefeAnteile(`L${l} Klammertyp`, soll);
});
test('S03 Klammerfaktoren innerhalb der Typen A/B gleich verteilt (Entwurfsvorgabe)', () => {
  for (const l of [3, 4, 5]) for (const t of ['A', 'B']) {
    pruefeAnteile(`L${l} Klammerfaktor ${t}`, Object.fromEntries(K.klammertypen[t].faktoren.map((f) => [String(f), 1 / 9])));
  }
});
test('S04 Variablen x/y/z und Seitenwahl gleich verteilt', () => {
  for (const l of [1, 2, 3, 4, 5]) pruefeAnteile(`L${l} Variable`, { x: 1 / 3, y: 1 / 3, z: 1 / 3 });
  pruefeAnteile('L3 Klammerseite', { links: 0.5, rechts: 0.5 });
  pruefeAnteile('L5 Seite mit zwei Klammern', { links: 0.5, rechts: 0.5 });
  pruefeAnteile('L1 Seite mit Einzelsummand', { links: 0.5, rechts: 0.5 });
  pruefeAnteile('L1 Einzelsummand (eindeutig)', { Variablenterm: 0.5, Konstante: 0.5 });
});
test('S05 Lösungsarten bei eindeutigen Aufgaben je 1/3 (Entwurf; keine verbindliche Vorgabe, §28.3)', () => {
  for (const l of [1, 2, 3, 4, 5]) pruefeAnteile(`L${l} Lösungsart`, K.loesung.kategorien);
});
test('S06 Variabilität: Reihenfolgen, Vorzeichen, Positionen ohne grobe Einseitigkeit (§12)', () => {
  for (const l of [3, 4, 5]) {
    pruefeAnteile(`L${l} Klammerinhalt Reihenfolge`, { 'Variable zuerst': 0.5, 'Konstante zuerst': 0.5 });
    assert.equal(Object.keys(stat[`L${l} Klammerinhalt Vorzeichen`]).length, 4, 'alle vier Vorzeichenkombinationen');
    pruefeMindestquote(`L${l} Klammerinhalt Vorzeichen`, 0.15);
  }
  for (const l of [3, 5]) { assert.equal(Object.keys(stat[`L${l} Klammerposition`]).length, 3); pruefeMindestquote(`L${l} Klammerposition`, 0.15); }
  assert.ok(Object.keys(stat['L4 Klammerposition']).length >= 3);
  for (const l of [1, 2]) pruefeAnteile(`L${l} Reihenfolge zweier Summanden`, { 'Variable zuerst': 0.5, 'Konstante zuerst': 0.5 });
  for (const l of [1, 2, 3, 4, 5]) {
    const v = stat[`L${l} Lösungsvorzeichen`], n = v.positiv + v.negativ + (v.null ?? 0);
    assert.ok(v.positiv / n > 0.4 && v.negativ / n > 0.4 && v.null > 0, `L${l} Lösungsvorzeichen ${JSON.stringify(v)}`);
  }
  assert.equal(Object.keys(stat['L4 äußere Summanden je Seite']).length, 4, 'L4: alle vier Varianten äußerer Summanden');
});
test('S07 Reproduzierbarkeit und Laufzeit', () => {
  const a = Array.from({ length: 50 }, ((zf) => () => erzeugeAufgabe(5, zf).latex)(zufallsquelle(7)));
  const b = Array.from({ length: 50 }, ((zf) => () => erzeugeAufgabe(5, zf).latex)(zufallsquelle(7)));
  assert.deepEqual(a, b, 'gleicher Seed → gleiche Aufgaben');
  for (const [l, z] of Object.entries(laufzeiten)) assert.ok(z.medianMs < 5, `${l}: Median ${z.medianMs} ms`);
});

test.after(() => {
  mkdirSync('berichte/generator', { recursive: true });
  writeFileSync('berichte/generator/statistik.json', JSON.stringify({ seed: SEED, jeLevel: JE_LEVEL, Z, laufzeiten, stat }, null, 2));
  let md = `# Generatorstatistik\n\nSeed ${SEED}+Level, ${JE_LEVEL} Aufgaben je Level, Toleranz Z = ${Z} (siehe Testkopf). Alle Werte aus dem geprüften Aufgabentext.\n\n`;
  for (const [bereich, b] of Object.entries(stat)) {
    const n = Object.values(b).reduce((s, x) => s + x, 0);
    md += `**${bereich}** (n = ${n}): ` + Object.entries(b).sort((x, y) => (x[0] > y[0] ? 1 : -1)).map(([k, x]) => `${k} ${((x / n) * 100).toFixed(1)} %`).join(' · ') + '\n\n';
  }
  md += '**Laufzeit je Aufgabe:** ' + Object.entries(laufzeiten).map(([l, z]) => `${l}: Median ${z.medianMs.toFixed(2)} ms, Max ${z.maxMs.toFixed(1)} ms`).join(' · ') + '\n\n**Verworfene Versuche:** 0 (Konstruktion ohne Verwerfen).\n';
  writeFileSync('berichte/generator/STATISTIK.md', md);
});
