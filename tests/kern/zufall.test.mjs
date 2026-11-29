// Phase 6 – reproduzierbare Zufallstests gegen eine UNABHÄNGIGE Referenz.
// Der Testgenerator baut zufällige lineare LaTeX-Ausdrücke (Klammern, Minus-/Plusklammern, Faktoren,
// Brüche, Dezimalzahlen, Division, Reihenfolgen) und berechnet ihren Wert gleichzeitig mit einer eigenen,
// vom Kern getrennten Bruchrechnung (Paare [Zähler, Nenner] aus BigInt). Keine Selbstbestätigung:
// Der Kern (src/kern) wird nur zum Lesen der Ausdrücke aufgerufen.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { writeFileSync, mkdirSync } from 'node:fs';
import { pruefeGleichung, pruefeTerm, leseTerm, affinZuLatex, q } from '../../src/kern/index.js';

// ---- reproduzierbarer Zufall (mulberry32)
function zufall(seed) {
  let s = seed >>> 0;
  const r = () => { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  return { r, int: (a, b) => a + Math.floor(r() * (b - a + 1)), wahl: (l) => l[Math.floor(r() * l.length)] };
}

// ---- unabhängige Referenz-Bruchrechnung
const ggt = (a, b) => { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while (b) [a, b] = [b, a % b]; return a; };
const F = (z, n = 1n) => { z = BigInt(z); n = BigInt(n); if (n < 0n) { z = -z; n = -n; } const g = ggt(z, n) || 1n; return [z / g, n / g]; };
const fAdd = (p, r) => F(p[0] * r[1] + r[0] * p[1], p[1] * r[1]);
const fNeg = (p) => [-p[0], p[1]];
const fMul = (p, r) => F(p[0] * r[0], p[1] * r[1]);
const fDiv = (p, r) => F(p[0] * r[1], p[1] * r[0]);
const fIst = (p, rat) => rat.z === p[0] && rat.n === p[1];
const fNull = (p) => p[0] === 0n;
const T = (a, b, latex, einfach, variabel) => ({ a, b, latex, einfach, variabel });
// einfach: kein Summenzeichen auf oberster Ebene und kein führendes Vorzeichen

function zahlLatex(z, w) {
  // ganze Zahl oder Dezimalzahl mit {,}
  const art = w.int(0, 9);
  if (art < 6) return { latex: String(z), wert: F(z) };
  const stellen = w.int(1, 2);
  const nachkomma = String(w.int(1, stellen === 1 ? 9 : 99)).padStart(stellen, '0');
  const latex = `${Math.abs(z)}{,}${nachkomma}`;
  const wert = F(BigInt(Math.abs(z)) * 10n ** BigInt(stellen) + BigInt(nachkomma), 10n ** BigInt(stellen));
  return { latex: z < 0 ? `-${latex}` : latex, wert: z < 0 ? fNeg(wert) : wert };
}

function blatt(w, v) {
  const art = w.int(0, 3);
  if (art === 0) { // Konstante
    const { latex, wert } = zahlLatex(w.int(-20, 20), w);
    return T(F(0), wert, latex, !latex.startsWith('-'), false);
  }
  if (art === 1) { // Variablenterm k·v (k = ±1 nicht geschrieben)
    const k = w.wahl([-10, -7, -3, -2, -1, 1, 1, 2, 3, 5, 9, 12]);
    const latex = k === 1 ? v : k === -1 ? `-${v}` : `${k}${v}`;
    return T(F(k), F(0), latex, k > 0, true);
  }
  if (art === 2) { // Bruch, Lang- oder MathLive-Kurzform
    const z = w.int(0, 12), n = w.int(1, 9);
    const kurz = z < 10 && w.r() < 0.5;
    return T(F(0), F(z, n), kurz ? `\\frac${z}${n}` : `\\frac{${z}}{${n}}`, true, false);
  }
  // Bruchkoeffizient: \frac{p}{q}v
  const z = w.int(1, 9), n = w.int(2, 9);
  return T(F(z, n), F(0), `\\frac{${z}}{${n}}${v}`, true, true);
}

const klammer = (t) => `(${t.latex})`;

function ausdruck(w, v, tiefe) {
  if (tiefe <= 0 || w.r() < 0.25) return blatt(w, v);
  const art = w.int(0, 6);
  const e1 = ausdruck(w, v, tiefe - 1);
  if (art === 0 || art === 1) { // Summe/Differenz
    const e2 = ausdruck(w, v, tiefe - 1);
    if (art === 0) return T(fAdd(e1.a, e2.a), fAdd(e1.b, e2.b), `${e1.latex}${e2.latex.startsWith('-') ? '' : '+'}${e2.latex}`, false, e1.variabel || e2.variabel);
    const rechts = e2.einfach ? e2.latex : klammer(e2);
    return T(fAdd(e1.a, fNeg(e2.a)), fAdd(e1.b, fNeg(e2.b)), `${e1.latex}-${rechts}`, false, e1.variabel || e2.variabel);
  }
  if (art === 2) { // Zahlenfaktor vor/hinter Klammer
    const k = w.wahl([-9, -4, -3, -2, 2, 3, 4, 7, 10]);
    const form = w.int(0, 2);
    const latex = form === 0 ? `${k}${klammer(e1)}` : form === 1 ? `${k}\\cdot${klammer(e1)}` : `${klammer(e1)}\\cdot${k < 0 ? `(${k})` : k}`;
    return T(fMul(e1.a, F(k)), fMul(e1.b, F(k)), latex, k > 0, e1.variabel);
  }
  if (art === 3) return T(fNeg(e1.a), fNeg(e1.b), `-${klammer(e1)}`, false, e1.variabel); // Minusklammer
  if (art === 4) return T(e1.a, e1.b, `+${klammer(e1)}`, false, e1.variabel); // Plusklammer
  if (art === 5) { // Bruch mit Zahlennenner
    const n = w.wahl([-5, -2, 2, 3, 4, 5, 8]);
    return T(fDiv(e1.a, F(n)), fDiv(e1.b, F(n)), `\\frac{${e1.latex}}{${n}}`, true, e1.variabel);
  }
  // Division mit ÷ oder :
  const n = w.wahl([2, 3, 4, 6]);
  return T(fDiv(e1.a, F(n)), fDiv(e1.b, F(n)), `${klammer(e1)}${w.r() < 0.5 ? '\\div' : ':'}${n}`, true, e1.variabel);
}

const SEEDS = [20261129, 1, 42, 4711, 987654321];
const JE_SEED = 4000;
const protokoll = { seeds: SEEDS, jeSeed: JE_SEED, terme: 0, gleichungen: 0, typen: { eindeutig: 0, unloesbar: 0, allgemeingueltig: 0 }, fehlerfaelle: 0 };

test('Z01 zufällige lineare Terme: Kernwert = unabhängige Referenz', () => {
  for (const seed of SEEDS) {
    const w = zufall(seed);
    for (let i = 0; i < JE_SEED; i++) {
      const v = w.wahl(['x', 'y', 'z']);
      const e = ausdruck(w, v, w.int(1, 4));
      const r = pruefeTerm(e.latex, v);
      assert.ok(r.ok, `seed ${seed} #${i}: ${e.latex} → ${JSON.stringify(r.fehler)}`);
      const t = r.term.wert;
      assert.ok(fIst(e.a, t.a) && fIst(e.b, t.b), `seed ${seed} #${i}: ${e.latex} erwartet ${e.a}|${e.b}, Kern ${t.a}|${t.b}`);
      assert.equal(r.term.variabel, e.variabel, `seed ${seed} #${i}: ${e.latex} Variabilität`);
      protokoll.terme++;
    }
  }
});

test('Z02 zufällige Gleichungen inkl. erzwungener Sonderfälle: Lösungstyp und Lösung unabhängig geprüft', () => {
  for (const seed of SEEDS) {
    const w = zufall(seed * 7 + 3);
    for (let i = 0; i < JE_SEED; i++) {
      const v = w.wahl(['x', 'y', 'z']);
      const l = ausdruck(w, v, w.int(1, 3));
      let r = ausdruck(w, v, w.int(1, 3));
      // Sonderfälle erzwingen: rechte Seite = linke Seite + Konstante (unlösbar/allgemeingültig)
      const sonder = w.int(0, 9);
      if (sonder < 2) {
        const c = sonder === 0 ? 0 : w.wahl([-5, -1, 3, 8]);
        r = T(l.a, fAdd(l.b, F(c)), `${klammer(l)}${c < 0 ? c : `+${c}`}`, false, l.variabel);
      }
      const latex = w.r() < 0.5 ? `${l.latex}=${r.latex}` : `${r.latex}=${l.latex}`;
      const [L, R] = latex === `${l.latex}=${r.latex}` ? [l, r] : [r, l];
      const res = pruefeGleichung(latex, v);
      assert.ok(res.ok, `seed ${seed} #${i}: ${latex} → ${JSON.stringify(res.fehler)}`);
      const a = fAdd(L.a, fNeg(R.a)), b = fAdd(R.b, fNeg(L.b));
      const an = res.gleichung.analyse;
      const erwartet = !fNull(a) ? 'eindeutig' : fNull(b) ? 'allgemeingueltig' : 'unloesbar';
      assert.equal(an.typ, erwartet, `seed ${seed} #${i}: ${latex}`);
      if (erwartet === 'eindeutig') assert.ok(fIst(fDiv(b, a), an.loesung), `seed ${seed} #${i}: ${latex} Lösung`);
      protokoll.typen[erwartet]++;
      protokoll.gleichungen++;
    }
  }
  assert.ok(protokoll.typen.unloesbar > 100 && protokoll.typen.allgemeingueltig > 100, 'Sonderfälle ausreichend vertreten');
});

test('Z03 eingeschleuste unzulässige Bestandteile werden immer erkannt', () => {
  const STOERER = [
    ['x', (v) => `${v}^2`, 'E06'], ['x', (v) => `${v}\\cdot ${v}`, 'E06'], ['x', (v) => `${v}(${v}+1)`, 'E06'],
    ['x', (v) => `\\frac{3}{${v}}`, 'E07'], ['x', (v) => `(2${v}):(${v}+1)`, 'E07'], ['x', () => '\\frac{1}{0}', 'E08'],
    ['x', () => '5:(3-3)', 'E08'], ['x', () => '\\sqrt{2}', 'E06'], ['x', () => '\\frac{\\placeholder{}}{2}', 'E03'],
    ['x', (v) => (v === 'x' ? 'y' : 'x'), 'E05'],
  ];
  for (const seed of SEEDS) {
    const w = zufall(seed ^ 0x5bd1e995);
    for (let i = 0; i < 400; i++) {
      const v = w.wahl(['x', 'y', 'z']);
      const [, stoer, erwartet] = w.wahl(STOERER);
      const l = ausdruck(w, v, 2), r = ausdruck(w, v, 2);
      const latex = `${l.latex}+${stoer(v)}=${r.latex}`;
      const res = pruefeGleichung(latex, v);
      assert.equal(res.ok, false, latex);
      assert.equal(res.fehler.code, erwartet, `${latex}: ${res.fehler.detail}`);
      protokoll.fehlerfaelle++;
    }
  }
});

test('Z04 Rundlauf: formatierte Normalform wird exakt wieder gelesen', () => {
  const w = zufall(77);
  for (let i = 0; i < 5000; i++) {
    const a = q(w.int(-30, 30), w.int(1, 12)), b = q(w.int(-30, 30), w.int(1, 12));
    const v = w.wahl(['x', 'y', 'z']);
    for (const dezimal of [false, true]) {
      const s = affinZuLatex({ a, b }, v, { dezimal });
      const t = leseTerm(s, v).wert;
      assert.ok(t.a.gleich(a) && t.b.gleich(b), s);
    }
  }
});

test.after(() => {
  mkdirSync('berichte/kern', { recursive: true });
  writeFileSync('berichte/kern/zufallstests.json', JSON.stringify(protokoll, null, 2));
});
