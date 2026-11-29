// Phase 9 – Lösungsabschluss (M8): sichtbare Endform, Kürzen, zulässige Rundung (§8.1),
// unlösbare/allgemeingültige Gleichungen mit Lösungsmenge (§18), Belohnung genau einmal.
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { bewerteEndform, pruefeLoesungsmengeZu } from '../../src/abschluss/index.js';
import { starteLoesungsweg, versucheSchritt, gibLoesungsmenge, pruefeSchritt } from '../../src/strategie/index.js';
import { leseGleichung } from '../../src/kern/index.js';
import { text } from '../../src/rueckmeldung/texte.js';

const L = String.raw;
const ef = (latex, v = 'x') => { const e = bewerteEndform(leseGleichung(latex, v)); return e.code ?? e.status; };
const schritt = (vorher, operation, folge, v = 'x') => pruefeSchritt({ vorher, operation, folge, variable: v });
/** Ein Schritt über den Lösungsweg (mit Abschluss) */
const weg1 = (start, op, folge, v = 'x') => versucheSchritt(starteLoesungsweg({ latex: start, variable: v }), op, folge);

describe('Sichtbare Endform (§17)', () => {
  test('vollständig gelöst: ganze Zahl, Dezimalzahl, gekürzter Bruch, beide Seiten', () => {
    for (const g of ['x=4', 'x=-20', 'x=0', '4=x', L`x=3{,}7`, L`x=-3{,}7`, L`x=0{,}25`, L`x=0{,}125`,
      L`x=\frac{7}{9}`, L`x=-\frac{8}{3}`, L`x=\frac{-8}{3}`, L`x=\frac73`, L`-\frac{5}{7}=x`]) assert.equal(ef(g), 'P03', g);
    assert.equal(ef('y=4', 'y'), 'P03');
    assert.equal(ef(L`z=\frac{1}{2}`, 'z'), 'P03');
  });
  test('B05 ungekürzt, B06 Bruch mit ganzem Wert', () => {
    assert.equal(ef(L`x=\frac{4}{6}`), 'B05');
    assert.equal(ef(L`x=-\frac{4}{6}`), 'B05');
    assert.equal(ef(L`x=\frac{6}{3}`), 'B06');
    assert.equal(ef(L`x=\frac{4}{1}`), 'B06');
    assert.equal(ef(L`x=\frac{0}{5}`), 'B06');
    assert.equal(ef(L`x=\frac{-6}{3}`), 'B06');
  });
  test('L02 Zahlenseite nicht vereinfacht, L01 Variablenseite nicht isoliert', () => {
    for (const g of ['x=2+3', L`x=6\div3`, L`x=\frac{7}{-3}`, L`x=1{,}50`, L`x=2{,}0`, 'x=-0', 'x=007', 'x=-(-3)', L`x=\frac{1{,}5}{2}`, L`x=-\frac{-7}{3}`, 'x=(4)'])
      assert.equal(ef(g), 'L02', g);
    for (const g of ['1x=3', 'x+0=3', '2x-x=3', L`\frac{3x}{3}=2`, '-(-x)=3', '(x)=3', '+x=3', '3=x+0'])
      assert.equal(ef(g), 'L01', g);
  });
  test('offen ohne Hinweis, Aussage → Lösungsmenge', () => {
    assert.equal(ef('3x=9'), 'offen');
    assert.equal(ef('x=x+0'), 'offen');
    assert.equal(ef('0x=5'), 'offen');                  // Variable noch sichtbar (§18.3)
    assert.equal(ef('x-x=0'), 'offen');
    assert.equal(ef('5=7'), 'loesungsmenge');
    assert.equal(ef('0=0'), 'loesungsmenge');
    assert.equal(ef(L`3=\frac{6}{2}`), 'loesungsmenge');
  });
});

describe('Abschluss im Lösungsweg (Katalog)', () => {
  test('6x=4 → ÷6 → x=4/6: richtig, Hinweis B05, Aufgabe offen; danach T → x=2/3: P03 mit Belohnung', () => {
    const { ergebnis, weg } = weg1('6x=4', L`\div6`, L`x=\frac{4}{6}`);
    assert.deepEqual([ergebnis.ok, ergebnis.code, ergebnis.schrittCode, ergebnis.belohnung, weg.zustand], [true, 'B05', 'P01', false, 'offen']);
    const r = versucheSchritt(weg, 'T', L`x=\frac{2}{3}`);
    assert.deepEqual([r.ergebnis.code, r.ergebnis.belohnung, r.weg.zustand], ['P03', true, 'abgeschlossen']);
    assert.ok(r.ergebnis.abschluss.wert.gleich('2/3'));
    assert.equal(versucheSchritt(r.weg, 'T', L`x=\frac{4}{6}`).ergebnis.detail, 'aufgabe_abgeschlossen');
  });
  test('6x=4 → ÷6 → x=2/3 direkt: P03', () => assert.equal(weg1('6x=4', L`\div6`, L`x=\frac{2}{3}`).ergebnis.code, 'P03'));
  test('x=6/3 → B06, x=2+3 → L02, 1x=5 → L01 – jeweils Schritt übernommen, Aufgabe offen', () => {
    for (const [s, o, f, erw] of [['3x=18', 'T', L`3x=\frac{36}{2}`, 'offen'], ['3x=6', L`\div3`, L`x=\frac{6}{3}`, 'B06'],['x-3=2', '+3', 'x=2+3', 'L02'], ['x+4=9', '-4', '1x=5', 'L01']]) {
      const { ergebnis, weg } = weg1(s, o, f);
      if (erw === 'offen') { assert.equal(ergebnis.ok, true); assert.equal(ergebnis.code, ergebnis.schrittCode); continue; }
      assert.deepEqual([ergebnis.ok, ergebnis.code, weg.zustand, weg.schritte.length], [true, erw, 'offen', 2], `${s} ${o} ${f}`);
    }
  });
});

describe('Zulässige Rundung (§8.1)', () => {
  test('nicht abbrechende Lösung korrekt auf zwei Stellen gerundet → P04, exakter Wert gespeichert, Anzeige ≈', () => {
    const fälle = [['3x=2', L`\div3`, L`x=0{,}67`, '2/3'], ['3x=1', L`\div3`, L`x=0{,}33`, '1/3'], ['7x=5', L`\div7`, L`x=0{,}71`, '5/7'],
      ['9x=-7', L`\div9`, L`x=-0{,}78`, '-7/9'], ['3x=2', L`\div3`, L`0{,}67=x`, '2/3'], [L`\frac{3}{2}x=1`, L`\cdot\frac{2}{3}`, L`x=0{,}67`, '2/3'],
      ['3x+1=3', L`-1`, L`3x=2`, null], ['-6x=-4', L`\div(-6)`, L`x=0{,}67`, '2/3'], ['3x+1=5', L`-1`, L`3x=4`, null]];
    for (const [s, o, f, exakt] of fälle) {
      const { ergebnis, weg } = weg1(s, o, f);
      if (!exakt) { assert.equal(ergebnis.code, 'P01'); continue; }
      assert.deepEqual([ergebnis.code, ergebnis.belohnung, weg.zustand], ['P04', true, 'abgeschlossen'], `${s} ${o} ${f}`);
      assert.ok(weg.schritte[1].gleichung.analyse.loesung.gleich(exakt), 'exakter Wert');
      assert.equal(weg.schritte[1].ungefaehr, true);
      assert.match(weg.schritte[1].anzeige, /\\approx/);
      assert.equal(weg.schritte[1].latex, f, 'Eingabe bleibt erhalten');
    }
  });
  test('falsch gerundet → Z03 (abgeschnitten, eine/drei Stellen); weit daneben → Rechenart', () => {
    assert.equal(schritt('3x=2', L`\div3`, L`x=0{,}66`).code, 'Z03');
    assert.equal(schritt('3x=2', L`\div3`, L`x=0{,}7`).code, 'Z03');
    assert.equal(schritt('3x=2', L`\div3`, L`x=0{,}667`).code, 'Z03');
    assert.equal(schritt('9x=-7', L`\div9`, L`x=-0{,}77`).code, 'Z03');
    assert.equal(schritt('3x=2', L`\div3`, L`x=0{,}76`).code, 'D01');
    assert.equal(schritt('3x=2', L`\div3`, L`x=0{,}8`).code, 'D01');
    assert.equal(schritt('3x=2', L`\div3`, L`x=1`).code, 'D01');
    assert.equal(text('Z03'), 'Runde dein Ergebnis korrekt auf zwei Nachkommastellen.');
  });
  test('abbrechende Lösung muss exakt angegeben werden (keine Rundung, §8.1)', () => {
    assert.equal(weg1('8x=3', L`\div8`, L`x=0{,}375`).ergebnis.code, 'P03');
    assert.equal(schritt('8x=3', L`\div8`, L`x=0{,}38`).ok, false);
    assert.equal(schritt('4x=1', L`\div4`, L`x=0{,}3`).ok, false);
  });
  test('kein Rundungsschlupfloch: T, Zwischenschritte, nicht isolierte Gleichungen', () => {
    assert.equal(schritt('3x=1', 'T', L`x=0{,}33`).code, 'O02');
    assert.equal(schritt(L`x=\frac{4}{6}`, 'T', L`x=0{,}67`).code, 'O02');
    assert.equal(schritt('3x+1=3', L`\div3`, L`x+0{,}33=1`).code, 'Z02');
    assert.equal(schritt('6x=4', L`\div3`, L`2x=1{,}33`).code, 'Z02');
    assert.equal(schritt('3x=2', '+1', L`3x+1=3{,}00`).code, 'P01');    // exakt, keine Rundung
    assert.equal(schritt('3x=2', L`\div3`, L`2x=0{,}67`).ok, false);    // nicht isoliert
    assert.equal(schritt('3x=2', L`\div3`, L`x=0{,}67+0`).ok, false);   // keine reine Dezimalzahl
  });
});

describe('Unlösbare und allgemeingültige Gleichungen (§18)', () => {
  test('unlösbar: Aussage wird übernommen, kein Abschluss, keine Belohnung; ℝ falsch (L04, korrigierbar), ∅ richtig (P05)', () => {
    const { ergebnis, weg } = weg1('3x+5=3x+7', '-3x', '5=7');
    assert.deepEqual([ergebnis.code, ergebnis.belohnung, weg.zustand, ergebnis.abschluss.wahr], ['P01', false, 'loesungsmenge', false]);
    const f = gibLoesungsmenge(weg, L`L=\mathbb{R}`);
    assert.deepEqual([f.ergebnis.code, f.ergebnis.feld, f.weg], ['L04', 'loesungsmenge', weg]);
    assert.equal(text('L04'), 'Überlege, ob die entstandene Aussage wahr oder falsch ist.');
    const r = gibLoesungsmenge(weg, L`L=\varnothing`);
    assert.deepEqual([r.ergebnis.code, r.ergebnis.belohnung, r.weg.zustand, r.weg.loesungsmenge], ['P05', true, 'abgeschlossen', 'leer']);
    assert.equal(text('P05'), 'Richtig! Keine reelle Zahl erfüllt die Gleichung.');
    assert.equal(gibLoesungsmenge(r.weg, L`\varnothing`).ergebnis.detail, 'aufgabe_abgeschlossen', 'keine zweite Belohnung');
  });
  test('allgemeingültig: ∅ falsch, ℝ richtig (P06)', () => {
    const { weg } = weg1('2x+1=2x+1', '-2x', '1=1');
    assert.equal(weg.zustand, 'loesungsmenge');
    assert.equal(gibLoesungsmenge(weg, L`\varnothing`).ergebnis.code, 'L04');
    const r = gibLoesungsmenge(weg, L`\mathbb{R}`);
    assert.deepEqual([r.ergebnis.code, r.ergebnis.belohnung], ['P06', true]);
    assert.equal(text('P06'), 'Richtig! Jede reelle Zahl erfüllt die Gleichung.');
  });
  test('weitere Umformungen der Aussage bleiben möglich (0=2 nach 5=7)', () => {
    const { weg } = weg1('3x+5=3x+7', '-3x', '5=7');
    const r = versucheSchritt(weg, '-5', '0=2');
    assert.deepEqual([r.ergebnis.code, r.weg.zustand], ['P01', 'loesungsmenge']);
    assert.equal(gibLoesungsmenge(r.weg, L`\{\}`).ergebnis.code, 'P05');
  });
  test('L03 zu früh, L05 ungültige Symbole (auch ∞ ist kein Ersatz für ℝ)', () => {
    const offen = starteLoesungsweg({ latex: '3x+5=3x+7', variable: 'x' });
    assert.equal(gibLoesungsmenge(offen, L`\varnothing`).ergebnis.code, 'L03');
    const nullx = versucheSchritt(offen, 'T', '0x+5=7');
    assert.equal(nullx.weg.zustand, 'offen');
    assert.equal(gibLoesungsmenge(nullx.weg, L`\varnothing`).ergebnis.code, 'L03');
    const { weg } = weg1('2x+1=2x+1', '-2x', '1=1');
    for (const s of [L`\infty`, 'L=', '', 'x', '0', L`\{0\}`, L`\mathbb{R}\varnothing`]) assert.equal(gibLoesungsmenge(weg, s).ergebnis.code, 'L05', s);
    assert.equal(pruefeLoesungsmengeZu(leseGleichung('1=1', 'x'), L`\mathbb{L}=\mathbb{R}`).code, 'P06');
  });
});
