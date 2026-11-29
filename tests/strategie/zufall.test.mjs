// Phase 8 – reproduzierbare Massentests der Schrittprüfung gegen eine UNABHÄNGIGE Referenz.
// Ausgangsgleichungen: Aufgabengenerator (M3, Phase 7), alle Level. Erwartete Folgegleichungen werden
// mit der eigenen Bruchrechnung aus tests/strategie/referenz.mjs berechnet und selbst formatiert;
// die Schrittprüfung (M5) wird nur aufgerufen, nie zur Berechnung der Erwartung verwendet.
//
// Je Aufgabe:
//   1. T: beide Seiten in Normalform (zufällige Reihenfolge, zufälliger Seitenwechsel) → P02
//      und, in Klammerleveln, eine Klammer typisch falsch aufgelöst → K01
//   2. Lösungsweg mit zufälligen Strategien und Umwegen bis zur isolierten Variablen bzw. Aussage;
//      jeder korrekte Schritt → P01/P02, Ergebnis = Generatorlösung
//   3. je Schritt Gegenproben: nur eine Seite umgeformt (A01), Rechenfehler (abgelehnt),
//      andere Operation mit gleicher Lösungsmenge (abgelehnt, O01) – §15.1, §27
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { writeFileSync, mkdirSync } from 'node:fs';
import { erzeugeAufgaben } from '../../src/generator/generator.js';
import { pruefeSchritt, starteLoesungsweg, versucheSchritt, gibLoesungsmenge } from '../../src/strategie/index.js';
import { TEXTE } from '../../src/rueckmeldung/texte.js';
import {
  zufall, F, fAdd, fNeg, fMul, fNull, fGleich, fIst, sAdd, sMul, sDiv, sGleich, loesung, gleicheMenge,
  summeLatex, seiteLatex, zahlLatex,
} from './referenz.mjs';

const ANZAHL = Number(process.env.SCHRITT_ANZAHL ?? 2000); // je Level
const SEED = 20261129;
const statistik = { abschluesse: {}, aufgaben: 0, schritte: 0, akzeptiert: 0, gegenproben: 0, codes: {}, fehlK01: 0, fehlK01Basis: 0, dauerMs: 0 };
const zaehle = (c) => { statistik.codes[c] = (statistik.codes[c] ?? 0) + 1; };

const seiteAusGrund = (s) => [F(s.a), F(s.b)];

// ---- Operationen (Referenz) als {latex, anwenden(S)}
function addition(t, v, w) {
  const latex = summeLatex(w.r() < 0.5 ? [{ koeff: t[0], v }, { koeff: t[1], v: null }] : [{ koeff: t[1], v: null }, { koeff: t[0], v }], w);
  return { latex: latex.startsWith('-') ? latex : '+' + latex, art: 'addition', anwenden: (S) => sAdd(S, t) };
}
const klammerZahl = (k, w) => (k[0] < 0n ? `(${zahlLatex(k, w)})` : zahlLatex(k, w));
const multiplikation = (k, w) => ({ latex: `\\cdot${klammerZahl(k, w)}`, art: 'multiplikation', anwenden: (S) => sMul(S, k) });
const division = (k, w) => ({ latex: `${w.r() < 0.8 ? '\\div' : ':'}${klammerZahl(k, w)}`, art: 'division', anwenden: (S) => sDiv(S, k) });

function zufallsOperation(w, v) {
  const art = w.int(0, 2);
  if (art === 0) {
    let t;
    do t = [F(w.int(-6, 6)), F(w.int(-12, 12), w.wahl([1, 1, 1, 2, 3]))]; while (fNull(t[0]) && fNull(t[1]));
    return addition(t, v, w);
  }
  let k;
  do k = F(w.wahl([-5, -4, -3, -2, -1, 2, 3, 4, 5, 6, 10]), w.wahl([1, 1, 1, 2, 3])); while (fGleich(k, F(1)));
  return art === 1 ? multiplikation(k, w) : division(k, w);
}

const gleichungLatex = (L, R, v, w, tausch) => tausch ? `${seiteLatex(R, v, w)}=${seiteLatex(L, v, w)}` : `${seiteLatex(L, v, w)}=${seiteLatex(R, v, w)}`;

/** Ein Schritt mit Gegenproben. Liefert den neuen Weg. */
function schrittMitGegenproben(weg, L, R, op, v, w, kontext) {
  const L2 = op.anwenden(L), R2 = op.anwenden(R);
  const tausch = w.r() < 0.2;
  const folge = gleichungLatex(L2, R2, v, w, tausch);
  const alt = weg.schritte[weg.schritte.length - 1].gleichung;

  // Gegenprobe A01: nur eine Seite umgeformt (sofern die Operation diese Seite verändert)
  if (!sGleich(L2, L) && !sGleich(R2, R)) {
    const links = w.r() < 0.5;
    const f1 = links ? `${seiteLatex(L2, v, w)}=${seiteLatex(R, v, w)}` : `${seiteLatex(L, v, w)}=${seiteLatex(R2, v, w)}`;
    const r1 = pruefeSchritt({ vorher: alt, operation: op.latex, folge: f1, variable: v });
    statistik.gegenproben++; zaehle(r1.code);
    assert.equal(r1.code, 'A01', `${kontext}: einseitig ${op.latex} → ${f1}`);
  }
  // Gegenprobe Rechenfehler: Konstante einer Seite um 1 verfälscht
  {
    const Lf = [L2[0], fAdd(L2[1], F(1))];
    const f2 = gleichungLatex(Lf, R2, v, w, false);
    const r2 = pruefeSchritt({ vorher: alt, operation: op.latex, folge: f2, variable: v });
    statistik.gegenproben++; zaehle(r2.code);
    const erwartet = sGleich(Lf, L) || sGleich(R2, R) ? ['A01', 'A02', 'A03', 'M01', 'D01', 'O01', 'O04'] : ['A02', 'A03', 'M01', 'D01', 'O01'];
    assert.equal(r2.ok, false, `${kontext}: Rechenfehler akzeptiert: ${f2}`);
    assert.ok(erwartet.includes(r2.code), `${kontext}: Rechenfehler ${f2} → ${r2.code}`);
  }
  // Gegenprobe §15.1: andere Operation, gleiche Lösungsmenge – darf NIE akzeptiert werden
  const weiter = () => uebernehme(weg, L, R, L2, R2, op, folge, tausch, kontext);
  {
    const andere = multiplikation(F(w.wahl([2, 3, -2, 7])), w);
    const L3 = andere.anwenden(L2), R3 = andere.anwenden(R2);
    if (sGleich(L3, L2) && sGleich(R3, R2)) return weiter(); // beide Seiten 0: keine echte Gegenprobe
    const f3 = gleichungLatex(L3, R3, v, w, false);
    const r3 = pruefeSchritt({ vorher: alt, operation: op.latex, folge: f3, variable: v });
    statistik.gegenproben++; zaehle(r3.code);
    assert.equal(r3.ok, false, `${kontext}: falsche Operation akzeptiert: ${op.latex} → ${f3}`);
    if (sGleich(L3, L) && sGleich(R3, R)) assert.ok(['O04', 'O01'].includes(r3.code), `${kontext}: zurück zur alten Gleichung → ${r3.code}`);
    else if (loesung(L, R).typ === 'eindeutig') assert.equal(r3.code, 'O01', `${kontext}: ${op.latex} → ${f3}`);
  }

  return weiter();
}

let belohnungen = 0;
function uebernehme(weg, L, R, L2, R2, op, folge, tausch, kontext) {
  if (weg.zustand === 'abgeschlossen') return { weg, L, R }; // durch einen Umweg bereits gelöst
  const t0 = performance.now();
  const { ergebnis, weg: neu } = versucheSchritt(weg, op.latex, folge);
  statistik.dauerMs = Math.max(statistik.dauerMs, performance.now() - t0);
  statistik.schritte++; zaehle(ergebnis.code);
  // Ein reiner Seitenwechsel ohne Wertänderung (z. B. ·k auf 0=0) ist kein Fortschritt
  if (sGleich(L2, L) && sGleich(R2, R) && !tausch && ergebnis.code === 'O04') return { weg, L, R };
  assert.equal(ergebnis.ok, true, `${kontext}: korrekter Schritt abgelehnt: ${op.latex} → ${folge} (${ergebnis.code} ${ergebnis.detail})`);
  assert.equal(ergebnis.schrittCode, 'P01');
  if (ergebnis.belohnung) { belohnungen++; assert.equal(ergebnis.code, 'P03', `${kontext}: Abschluss ${folge}`); }
  assert.ok(gleicheMenge(loesung(L, R), loesung(L2, R2)), 'Referenz: Äquivalenzumformung');
  statistik.akzeptiert++;
  return { weg: neu, L: tausch ? R2 : L2, R: tausch ? L2 : R2 };
}

/** Bracket-Fehlermodell aus den Generator-Metadaten: Seite ausmultipliziert, eine Klammer falsch. */
function ausmultipliziert(summanden, v, w, fehlerAn = -1) {
  const teile = [];
  summanden.forEach((s, i) => {
    if (s.art === 'variable') teile.push({ koeff: F(s.wert), v });
    else if (s.art === 'konstante') teile.push({ koeff: F(s.wert), v: null });
    else {
      const f = F(s.faktor);
      let mA = f, mB = f;
      if (i === fehlerAn) {
        const falsch = [fNeg(f), F(1), F(-1)].filter((m) => !fGleich(m, f));
        const m = w.wahl(falsch);
        if (w.r() < 0.5) mA = m; else mB = m;
      }
      const inner = [{ koeff: fMul(F(s.innen.a), mA), v }, { koeff: fMul(F(s.innen.b), mB), v: null }];
      teile.push(...(s.variableZuerst ? inner : inner.reverse()));
    }
  });
  return summeLatex(teile, w);
}

for (const level of [1, 2, 3, 4, 5]) {
  test(`Level ${level}: ${ANZAHL} Lösungswege mit Gegenproben`, () => {
    const w = zufall(SEED + level);
    const aufgaben = erzeugeAufgaben(level, ANZAHL, SEED * 10 + level);
    for (const [nr, aufgabe] of aufgaben.entries()) {
      const v = aufgabe.variable, kontext = `L${level} #${nr} ${aufgabe.latex}`;
      statistik.aufgaben++;
      let weg = starteLoesungsweg(aufgabe);
      belohnungen = 0;
      let L = seiteAusGrund(aufgabe.grundgleichung.links), R = seiteAusGrund(aufgabe.grundgleichung.rechts);

      // 1a. Klammerfehler (Level 3–5): eine Klammer einer Seite falsch aufgelöst, andere Seite unverändert → K01
      const seiten = aufgabe.metadaten.seiten;
      const [tL, tR] = aufgabe.latex.split('=');
      for (const [si, summ] of seiten.entries()) {
        const idx = summ.findIndex((s) => s.art === 'klammer');
        if (idx < 0) continue;
        const falsch = ausmultipliziert(summ, v, w, idx);
        const folge = si === 0 ? `${falsch}=${tR}` : `${tL}=${falsch}`;
        const r = pruefeSchritt({ vorher: weg.schritte[0].gleichung, operation: 'T', folge, variable: v });
        statistik.gegenproben++; zaehle(r.code);
        assert.equal(r.code, 'K01', `${kontext}: Klammerfehler ${folge} → ${r.code}`);
      }
      // 1b. Rechenfehler außerhalb der Klammern (Level 3–5): Klammern richtig aufgelöst, ein äußerer
      //     Summand verfälscht. K01 wäre hier eine Fehldiagnose – Quote wird berichtet.
      if (level >= 3) {
        const korrekt = seiten.map((s) => ausmultipliziert(s, v, w));
        const L1 = korrekt[0] + '+1';
        const r = pruefeSchritt({ vorher: weg.schritte[0].gleichung, operation: 'T', folge: `${L1}=${korrekt[1]}`, variable: v });
        assert.equal(r.ok, false, `${kontext}: verfälscht akzeptiert`);
        statistik.fehlK01Basis++; if (r.code === 'K01') statistik.fehlK01++;
      }
      // 1c. T: ausmultipliziert (nicht zusammengefasst), dann Normalform
      if (level >= 3) {
        const folge = `${ausmultipliziert(seiten[0], v, w)}=${ausmultipliziert(seiten[1], v, w)}`;
        ({ weg } = versucheMitT(weg, folge, kontext));
      }
      const tausch = w.r() < 0.3;
      const folgeT = gleichungLatex(L, R, v, w, tausch);
      const rT = versucheSchritt(weg, 'T', folgeT);
      statistik.schritte++; zaehle(rT.ergebnis.code);
      if (rT.ergebnis.belohnung) belohnungen++;
      if (rT.ergebnis.code === 'O04') {
        assert.equal(folgeT, weg.schritte[weg.schritte.length - 1].latex.replace(/\s/g, ''), `${kontext}: O04 nur bei identischer Gleichung`);
      } else {
        assert.equal(rT.ergebnis.schrittCode, 'P02', `${kontext}: T → ${folgeT} (${rT.ergebnis.code} ${rT.ergebnis.detail})`);
        statistik.akzeptiert++;
        weg = rT.weg; if (tausch) [L, R] = [R, L];
      }

      // 2. Umwege und Lösungsweg
      for (let u = w.int(0, 2); u > 0; u--) ({ weg, L, R } = schrittMitGegenproben(weg, L, R, zufallsOperation(w, v), v, w, kontext));
      const varRechts = w.r() < 0.3; // Variable auf der rechten Seite sammeln
      // a) Variable auf eine Seite
      const vk = varRechts ? L[0] : R[0];
      if (!fNull(vk)) ({ weg, L, R } = schrittMitGegenproben(weg, L, R, addition([fNeg(vk), F(0)], v, w), v, w, kontext));
      const VS = () => (fNull(L[0]) ? 'R' : 'L');
      const typ = loesung(L, R).typ;
      if (typ !== 'eindeutig') {
        const akt = weg.schritte[weg.schritte.length - 1].gleichung;
        assert.ok(fNull(L[0]) && fNull(R[0]), `${kontext}: Variable entfernt`);
        assert.equal(typ, aufgabe.loesung.typ, `${kontext}: Lösungstyp`);
        assert.equal(akt.analyse.typ, typ);
        // Phase 9: Lösungsmenge angeben – zuerst falsch (korrigierbar, L04), dann richtig (P05/P06)
        assert.equal(weg.zustand, 'loesungsmenge', `${kontext}: Lösungsmengenfeld`);
        const falsch = gibLoesungsmenge(weg, typ === 'unloesbar' ? 'L=\\mathbb{R}' : 'L=\\varnothing');
        assert.equal(falsch.ergebnis.code, 'L04'); assert.equal(falsch.weg, weg);
        const richtig = gibLoesungsmenge(weg, typ === 'unloesbar' ? '\\varnothing' : '\\mathbb{R}');
        assert.equal(richtig.ergebnis.code, typ === 'unloesbar' ? 'P05' : 'P06');
        assert.equal(richtig.ergebnis.belohnung, true); belohnungen++;
        assert.equal(belohnungen, 1, `${kontext}: Belohnung genau einmal`);
        assert.equal(versucheSchritt(richtig.weg, 'T', '0=0').ergebnis.detail, 'aufgabe_abgeschlossen');
        statistik.abschluesse[typ] = (statistik.abschluesse[typ] ?? 0) + 1;
        continue;
      }
      // b) Konstante von der Variablenseite
      const k = VS() === 'L' ? L[1] : R[1];
      if (!fNull(k)) ({ weg, L, R } = schrittMitGegenproben(weg, L, R, addition([F(0), fNeg(k)], v, w), v, w, kontext));
      // c) durch den Koeffizienten teilen (oder mit dem Kehrwert multiplizieren)
      const a = VS() === 'L' ? L[0] : R[0];
      if (!fGleich(a, F(1))) {
        const op = w.r() < 0.75 || a[1] !== 1n ? division(a, w) : multiplikation(F(a[1], a[0]), w);
        ({ weg, L, R } = schrittMitGegenproben(weg, L, R, op, v, w, kontext));
      }
      const S = VS() === 'L' ? R : L, X = VS() === 'L' ? L : R;
      assert.ok(fGleich(X[0], F(1)) && fNull(X[1]) && fNull(S[0]), `${kontext}: Variable isoliert`);
      assert.equal(aufgabe.loesung.typ, 'eindeutig');
      assert.ok(fIst(S[1], aufgabe.loesung.wert), `${kontext}: Lösung ${S[1]} ≠ Generator ${aufgabe.loesung.wert}`);
      const akt = weg.schritte[weg.schritte.length - 1].gleichung;
      assert.ok(akt.analyse.loesung.gleich(aufgabe.loesung.wert));
      assert.equal(weg.zustand, 'abgeschlossen', `${kontext}: P03 erwartet, Endform ${weg.schritte[weg.schritte.length - 1].latex}`);
      assert.equal(belohnungen, 1, `${kontext}: Belohnung genau einmal`);
      statistik.abschluesse.eindeutig = (statistik.abschluesse.eindeutig ?? 0) + 1;
    }
  });
}

function versucheMitT(weg, folge, kontext) {
  const r = versucheSchritt(weg, 'T', folge);
  statistik.schritte++; zaehle(r.ergebnis.code);
  assert.equal(r.ergebnis.schrittCode, 'P02', `${kontext}: ausmultipliziert ${folge} → ${r.ergebnis.code}`);
  statistik.akzeptiert++;
  return r;
}

test('Robustheit: 20.000 zufällige Zeichenfolgen führen nie zum Absturz', () => {
  const w = zufall(4711);
  const teile = ['x', 'y', 'z', 'T', '1', '2', '0', '7', '{,}', '5', '+', '-', '\\cdot', '\\div', ':', '/', '(', ')', '=', '\\frac{', '}{', '}', '\\frac12', '\\sqrt{', '^2', '\\placeholder{}', '\\varnothing', '\\mathbb{R}', ' ', '\\left(', '\\right)', '{', '}'];
  const wort = () => Array.from({ length: w.int(0, 10) }, () => w.wahl(teile)).join('');
  const vorher = '3x+5=2(x-1)';
  for (let i = 0; i < 20000; i++) {
    const r = pruefeSchritt({ vorher, operation: wort(), folge: wort(), variable: 'x' });
    assert.equal(typeof r.ok, 'boolean');
    assert.ok(r.code in TEXTE, `Code ${r.code} ohne Schülertext`);
    zaehle('fuzz_' + (r.ok ? 'ok' : r.code));
  }
});

test('Bericht schreiben', () => {
  mkdirSync('berichte/strategie', { recursive: true });
  const quote = statistik.fehlK01Basis ? statistik.fehlK01 / statistik.fehlK01Basis : 0;
  writeFileSync('berichte/strategie/statistik.json', JSON.stringify({ ...statistik, fehlK01Quote: quote, anzahlJeLevel: ANZAHL, seed: SEED }, null, 2));
  // Fehldiagnose-Schranke (vorab festgelegt): höchstens 2 % K01 bei Fehlern außerhalb der Klammern
  assert.ok(quote <= 0.02, `K01-Fehldiagnosequote ${(quote * 100).toFixed(2)} %`);
});
