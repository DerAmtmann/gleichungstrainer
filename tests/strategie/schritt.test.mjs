// Phase 8 – Schrittprüfung: Katalogbeispiele (03_Fehlermeldungen.md) und gezielte Fälle je Kategorie,
// jeweils mit positiven Gegenbeispielen; Variablen x/y/z, Vorzeichen, Brüche, Dezimalzahlen, Seitenwechsel.
// Eingaben als LaTeX in der Form, die MathLive 0.107.1 liefert (Phase 4.2/6).
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { pruefeSchritt, starteLoesungsweg, versucheSchritt, aktuelleGleichung } from '../../src/strategie/index.js';
import { TEXTE, text, art } from '../../src/rueckmeldung/texte.js';
import { leseGleichung } from '../../src/kern/index.js';

const L = String.raw;
const c = (vorher, operation, folge, variable = 'x') => pruefeSchritt({ vorher, operation, folge, variable }).code;
const r = (vorher, operation, folge, variable = 'x') => pruefeSchritt({ vorher, operation, folge, variable });

describe('Katalogbeispiele (Phase-8-Anteil)', () => {
  const faelle = [
    [L`3(2x-4)=18`, 'T', L`6x-4=18`, 'K01'],
    [L`3(2x-4)=18`, 'T', L`6x+12=18`, 'K01'],
    [L`-(2x-4)=18`, 'T', L`-2x-4=18`, 'K01'],
    [L`3(2x-4)=18`, 'T', L`6x-12=18`, 'P02'],
    [L`5x+2x=21`, 'T', L`3x=21`, 'T01'],
    [L`3x+6=15`, '-6', L`3x=15`, 'A01'],
    [L`3x+6=15`, L`\div3`, L`x+6=5`, 'D01'],
    [L`3x=9`, L`\div3`, L`x=6`, 'D01'],
    [L`3x+6=15`, L`\div3`, L`x+2=5`, 'P01'],
    [L`3x+6=15`, '-6', L`x=3`, 'O01'],
    [L`3x=9`, L`\div0`, L`x=3`, 'E08'],
    [L`3x=9`, L`\cdot0`, L`0=0`, 'E09'],
    [L`x=4`, 'T', L`x+y=4`, 'E05'],
    [L`3x+5=3x+7`, '-3x', L`5=7`, 'P01'],
    // Abschlussfälle (Phase 9 ergänzt Hinweis B05/Abschluss P03/Rundung P04, Z03):
    [L`6x=4`, L`\div6`, L`x=\frac{4}{6}`, 'P01'],   // exakt richtig → Schritt angenommen
    [L`6x=4`, L`\div6`, L`x=\frac{2}{3}`, 'P01'],
    [L`3x=1`, 'T', L`x=0{,}33`, 'O02'],             // Rundung ist kein T-Schlupfloch → abgelehnt
  ];
  for (const [v, o, f, erw] of faelle) test(`${v} | ${o} | ${f} → ${erw}`, () => assert.equal(c(v, o, f), erw));
});

describe('Eingabefelder und Formate', () => {
  test('E01/E02: leere Felder, Feldangabe für die Oberfläche', () => {
    assert.deepEqual([r('3x=9', '', '').code, r('3x=9', '', '').feld], ['E01', 'operation']);
    assert.equal(c('3x=9', L`\placeholder{}`, 'x=3'), 'O03');
    assert.deepEqual([r('3x=9', L`\div3`, ' ').code, r('3x=9', L`\div3`, ' ').feld], ['E02', 'gleichung']);
    assert.equal(c('3x=9', 'T', ''), 'E02');
  });
  test('O03: Operation ohne Rechenzeichen, T mit Zusatz', () => {
    assert.equal(c('3x=9', '3', 'x=3'), 'O03');
    assert.equal(c('3x=9', 'T3', 'x=3'), 'O03');
    assert.equal(c('3x=9', 'x', 'x=3'), 'O03');
  });
  test('E03/E04/E06/E07/E10 in Operation und Folgegleichung', () => {
    assert.equal(c('3x=9', L`\div`, 'x=3'), 'E03');
    assert.equal(c('3x=9', L`\div3`, 'x=3=3'), 'E04');
    assert.equal(c('3x=9', L`\div3`, 'x3'), 'E04');
    assert.equal(c('3x=9', L`\div3`, 'x^2=3'), 'E06');
    assert.equal(c('3x=9', L`\div3`, L`\frac{9}{x}=3`), 'E07');
    assert.equal(c('3x=9', L`\div x`, '3=9x'), 'E07');
    assert.equal(c('3x=9', L`\cdot x`, '3x=9x'), 'E10');
    assert.equal(c('3x=9', L`\cdot(2-2)`, '0=0'), 'E09');
    assert.equal(c('3x=9', L`\div(5-5)`, 'x=3'), 'E08');
    assert.equal(c('3x=9', L`+\frac{1}{0}`, 'x=3'), 'E08');
  });
  test('E05: fremde Variable in Operation und Folgegleichung, Variable y/z', () => {
    assert.equal(c('3y=9', '-y', '2y=9-y', 'y'), 'P01');
    assert.equal(c('3y=9', '-x', '3y-x=9-x', 'y'), 'E05');
    assert.equal(c('3z=9', L`\div3`, 'x=3', 'z'), 'E05');
  });
});

describe('Äquivalenzumformungen (§15.1)', () => {
  test('Addition/Subtraktion beliebiger linearer Terme; führendes Minus gilt für den ganzen Term', () => {
    assert.equal(c('3x+6=2x-1', '-2x', 'x+6=-1'), 'P01');
    assert.equal(c('3x+6=2x-1', '-2x-6', 'x=-7'), 'P01');
    assert.equal(c('3x+6=2x-1', '-2x-6', 'x=5'), 'A03');         // −6 als +6 behandelt
    assert.equal(c('3x+6=2x-1', '+5x+6', '8x+12=7x+5'), 'P01');
    assert.equal(c('3x+6=2x-1', '+5x+6', '8x+12=7x-7'), 'A02');
    assert.equal(c('3x+6=2x-1', L`+\frac{1}{2}x`, L`\frac{7}{2}x+6=\frac{5}{2}x-1`), 'P01');
    assert.equal(c('3x+6=2x-1', L`-0{,}5`, L`3x+5{,}5=2x-1{,}5`), 'P01');
  });
  test('Multiplikation und Division mit rationaler Zahl ≠ 0, auch negativ und als Bruch', () => {
    assert.equal(c(L`\frac{x}{2}=3`, L`\cdot2`, 'x=6'), 'P01');
    assert.equal(c(L`\frac{x}{2}=3`, L`\cdot2`, 'x=3'), 'A01');
    assert.equal(c(L`\frac{x}{2}=3`, L`\cdot2`, 'x=5'), 'M01');
    assert.equal(c('-x=3', L`\cdot(-1)`, 'x=-3'), 'P01');
    assert.equal(c('-x=3', L`\div(-1)`, 'x=-3'), 'P01');
    assert.equal(c('4x+8=12', L`\div4`, 'x+2=3'), 'P01');
    assert.equal(c('4x+8=12', L`\div4`, 'x+8=3'), 'D01');       // nur einzelne Summanden dividiert
    assert.equal(c('4x+8=12', ':4', 'x+2=3'), 'P01');
    assert.equal(c('4x+8=12', L`\cdot\frac{1}{4}`, 'x+2=3'), 'P01');
    assert.equal(c(L`\frac{2}{3}x=4`, L`\div\frac{2}{3}`, 'x=6'), 'P01');
    assert.equal(c(L`\frac{2}{3}x=4`, L`\cdot\frac32`, 'x=6'), 'P01');
    assert.equal(c(L`0{,}5x=1{,}5`, L`\div0{,}5`, 'x=3'), 'P01');
  });
  test('Seitenwechsel bei Äquivalenzumformungen (bewährte Referenzlogik)', () => {
    const e = r('3x+5=8', '-5', '3=3x');
    assert.deepEqual([e.code, e.vertauscht], ['P01', true]);
    assert.equal(c('3x+6=15', '-6', '9=3x+6'), 'A01');           // einseitig, mit Seitenwechsel
  });
  test('§15.1: falsche Operation trotz gleicher Lösung wird NIE akzeptiert', () => {
    assert.equal(c('3x+6=15', '-6', 'x=3'), 'O01');
    assert.equal(c('3x+6=15', L`\div3`, '3x=9'), 'O01');
    assert.equal(c('3x+6=15', '+6', '3x=9'), 'O01');
    assert.equal(c('3x+6=15', L`\cdot2`, 'x+2=5'), 'O01');
    assert.equal(c('2x=6', '-2x', '0=6-2x'), 'P01');
    assert.equal(c('2x=6', '-2x', 'x=3'), 'O01');
    assert.equal(c('3x+6=15', '-6', '6x+12=30'), 'O01');
    // Werte unverändert, nur umgeschrieben, trotz echter Operation
    assert.equal(c('3x+6=15', '-6', '6+3x=15'), 'O01');
    assert.equal(c('3x+5=3x+7', '-5', '5+3x=7+3x'), 'O01');
  });
  test('Sonderfälle unlösbar/allgemeingültig: Rechenfehler werden nicht als O01 gemeldet', () => {
    assert.equal(c('3x+5=3x+7', '-3x', '5=8'), 'A03');
    assert.equal(c('2x+1=2x+1', '-2x', '1=1'), 'P01');
    assert.equal(c('2x+1=1+2x', '-2x', '1=1'), 'P01');
    assert.equal(c('2x+1=2x+1', '-2x', '1=2'), 'A03');
  });
  test('Klammer beim Umformen falsch aufgelöst (K01 auch in Äquivalenzschritten)', () => {
    assert.equal(c('2(x+3)=10', '-6', '2x=4'), 'P01');
    assert.equal(c('2(x+3)=10', '-6', '2x-3=4'), 'K01');
    assert.equal(c('2(x+3)=10', '-6', '2(x+3)-6=5'), 'A03');      // Klammer nicht aufgelöst → keine Klammermeldung
  });
});

describe('Termumformungen T (§15.2)', () => {
  test('zulässig: Klammern auflösen, ausmultiplizieren, zusammenfassen, umordnen, mehrere auf einmal', () => {
    assert.equal(c('3(2x-4)=18', 'T', '6x-12=18'), 'P02');
    assert.equal(c('-(2x-4)+3x=18', 'T', '-2x+4+3x=18'), 'P02');
    assert.equal(c('-(2x-4)+3x=18', 'T', 'x+4=18'), 'P02');
    assert.equal(c('3x+5=8', 'T', '5+3x=8'), 'P02');
    assert.equal(c('2(x+1)-3(4-x)=x+(2x-5)', 'T', '5x-10=3x-5'), 'P02');
    assert.equal(c(L`\frac{2x+4}{2}=5`, 'T', 'x+2=5'), 'P02');
    assert.equal(c(L`0{,}5x+0{,}25x=3`, 'T', L`0{,}75x=3`), 'P02');
    assert.equal(c(L`0{,}5x+0{,}25x=3`, 'T', L`\frac34x=3`), 'P02');
  });
  test('Seitenwechsel mit T: reiner Seitenwechsel zulässig (Entwurf), gemeinsam mit Vereinfachung', () => {
    const e = r('3x+5=8', 'T', '8=3x+5');
    assert.deepEqual([e.code, e.vertauscht, e.nurSeitenwechsel], ['P02', true, true]);
    const g = r('3(x+1)=8', 'T', '8=3x+3');
    assert.deepEqual([g.code, g.vertauscht, g.nurSeitenwechsel], ['P02', true, false]);
  });
  test('O04: unveränderte Wiederholung und neutrale Operationen', () => {
    assert.equal(c('3x+5=8', 'T', '3x+5=8'), 'O04');
    assert.equal(c('3x+5=8', 'T', '3x + 5 = 8'), 'O04');
    assert.equal(c('3x+5=8', '+0', '3x+5=8'), 'O04');
    assert.equal(c('3x+5=8', '+0', '5+3x=8'), 'O04');
    assert.equal(c('3x+5=8', L`\cdot1`, '3x+5=8'), 'O04');
    assert.equal(c('3x+5=8', L`\div1`, '3x+5=8'), 'O04');
    assert.equal(c('3x+5=8', '+0x', '3x+5=8'), 'O04');
    assert.equal(c('3x+5=8', L`\cdot\frac{2}{2}`, '3x+5=8'), 'O04');
  });
  test('O06 (1.3.1): Ein Bruch gilt nicht als gerundete Zahl (Entscheidung des Auftraggebers „Bruch ist kein Runden“)', () => {
    // Beispiele aus dem Befund der Durchsicht zu 1.2.5; vorher Z02 bzw. O02
    assert.equal(c(L`3x=1`, L`\div3`, L`x=\frac{33}{100}`), 'D01');
    assert.equal(c(L`x+\frac{1}{3}=2`, 'T', L`x+\frac{33}{100}=2`), 'B01');
    // echte Kommazahlen bleiben „gerundet“ wie bisher
    assert.equal(c(L`3x=1`, L`\div3`, L`x=0{,}33`), 'P04');
    assert.equal(c(L`x+\frac{1}{3}=2`, 'T', L`x+0{,}33=2`), 'O02');
    // Kommazahl im Bruch zählt weiterhin als Dezimalzahl
    assert.equal(c(L`x+\frac{1}{3}=2`, 'T', L`x+\frac{0{,}33}{1}=2`), 'O02');
  });

  test('O05 (1.2.1): ·1 bzw. :1 entfernt den Faktor 1 – Fehlerbericht des Auftraggebers', () => {
    // −7−6x=−5x  | +6x  →  −7=1x (Hinweis L01)  | :1  →  −7=x muss gelöst sein, nicht O04
    let w = starteLoesungsweg({ latex: '-7-6x=-5x', variable: 'x' });
    const s1 = versucheSchritt(w, '+6x', '-7=1x');
    assert.equal(s1.ergebnis.code, 'L01');
    w = s1.weg;
    for (const op of [L`\div1`, ':1', L`\cdot1`, L`\div\left(1\right)`]) {
      for (const folge of ['-7=x', 'x=-7']) {
        const s2 = versucheSchritt(w, op, folge);
        assert.equal(s2.ergebnis.code, 'P03', `${op} ${folge}`);
        assert.equal(s2.ergebnis.belohnung, true);
      }
    }
    // weiterhin abgelehnt: falsche Folgegleichung nach :1, und +0 auch bei sichtbarer Änderung
    assert.notEqual(versucheSchritt(w, ':1', '7=x').ergebnis.code, 'P03');
    assert.equal(c('-7=1x', '+0', '-7=x'), 'O04');
    assert.equal(c('2=1x+3', ':1', '2=x+3'), 'P01');
  });
  test('K01 Klammerfehler: Faktor vergessen, Vorzeichen, Minus-/Plusklammer, negativer Faktor', () => {
    assert.equal(c('-3(2x-4)=18', 'T', '-6x+12=18'), 'P02');
    assert.equal(c('-3(2x-4)=18', 'T', '-6x-12=18'), 'K01');
    assert.equal(c('-3(2x-4)=18', 'T', '-6x-4=18'), 'K01');
    assert.equal(c('-3(2x-4)=18', 'T', '6x-12=18'), 'K01');
    assert.equal(c('5-(x+2)=1', 'T', '5-x+2=1'), 'K01');
    assert.equal(c('5-(x+2)=1', 'T', '5-x-2=1'), 'P02');
    assert.equal(c('5+(x-2)=1', 'T', '5+x+2=1'), 'K01');
    assert.equal(c('4x=2(3-x)+1', 'T', '4x=6-x+1'), 'K01');      // rechte Seite
    assert.equal(c('2(x+1)+3(x-1)=5', 'T', '2x+2+3x-1=5'), 'K01'); // zweite Klammer
  });
  test('keine Klammermeldung, nur weil eine Klammer vorkommt', () => {
    assert.equal(c('3(2x-4)+5x=18', 'T', '3(2x-4)+4x=18'), 'O02');   // Klammer unverändert, Fehler außerhalb
    assert.equal(c('3(2x-4)=18+2x', 'T', '6x-12=18+3x'), 'O02');     // Klammer richtig, Fehler rechts
    assert.notEqual(c('3(2x-4)=18', 'T', '6x-12=19'), 'K01');
  });
  test('T01 gleichartige Terme falsch zusammengefasst', () => {
    assert.equal(c('5x+2x=21', 'T', '7x=21'), 'P02');
    assert.equal(c('5x-2x=21', 'T', '7x=21'), 'T01');
    assert.equal(c('4x-3+2=7', 'T', '4x+1=7'), 'T01');
    assert.equal(c('4x-3+2=7', 'T', '4x-1=7'), 'P02');
    assert.equal(c('x=2+3-8', 'T', 'x=-4'), 'T01');
  });
  test('T02 ungleichartige Terme zusammengefasst (Modell vor zufällig gleicher Lösung)', () => {
    assert.equal(c('3x+5=8', 'T', '8x=8'), 'T02');
    assert.equal(c('3x+5=16', 'T', '8x=16'), 'T02');
    assert.equal(c('3x+5+2x=8', 'T', '8x+2x=8'), 'T02');
    assert.equal(c('2x+4=9', 'T', '6=9'), 'T02');
  });
  test('V01 isolierter Vorzeichenfehler, O01 T statt Äquivalenzumformung', () => {
    assert.equal(c('5-3x=2', 'T', '3x+5=2'), 'V01');
    assert.equal(c('5-3x=2', 'T', '-3x+5=2'), 'P02');
    assert.equal(c('3x+6=15', 'T', 'x=3'), 'O01');
    assert.equal(c('3x+6=15', 'T', '3x=9'), 'O01');
  });
  test('B01 Bruchrechnung, Z01 Dezimalrechnung, O02 sonst', () => {
    assert.equal(c(L`x=\frac{6}{4}`, 'T', L`x=\frac{3}{2}`), 'P02');
    assert.equal(c(L`x=\frac{6}{4}`, 'T', L`x=\frac{3}{4}`), 'B01');
    assert.equal(c(L`x=1{,}5\cdot2`, 'T', 'x=3'), 'P02');
    assert.equal(c(L`x=1{,}5\cdot2`, 'T', L`x=3{,}5`), 'Z01');
    assert.equal(c('3x=1', 'T', L`x=0{,}33`), 'O02');
    assert.equal(c('3x=7', 'T', '3x=8'), 'O02');
  });
});

describe('Lösungsverlauf (§16, §23)', () => {
  test('korrekter Weg wird übernommen, fehlerhafte Schritte ändern den Verlauf nicht', () => {
    let weg = starteLoesungsweg({ latex: '3(x-2)+4=2x+1', variable: 'x' });
    const anfang = weg;
    let e;
    ({ ergebnis: e, weg } = versucheSchritt(weg, 'T', '3x-2=2x+1'));
    assert.equal(e.code, 'P02');
    const vorFehler = weg;
    ({ ergebnis: e, weg } = versucheSchritt(weg, '-2x', 'x-2=1+2x'));
    assert.equal(e.code, 'A01');
    assert.equal(weg, vorFehler, 'Ablehnung liefert denselben Zustand');
    ({ ergebnis: e, weg } = versucheSchritt(weg, '-2x+2', 'x=3'));
    assert.deepEqual([e.code, e.schrittCode, e.belohnung, weg.zustand], ['P03', 'P01', true, 'abgeschlossen']);
    assert.equal(weg.schritte.length, 3);
    assert.equal(anfang.schritte.length, 1, 'früherer Zustand unverändert');
    assert.equal(vorFehler.schritte.length, 2);
    assert.ok(aktuelleGleichung(weg).analyse.loesung.gleich(3));
    assert.deepEqual(weg.schritte.map((s) => s.operation?.latex ?? null), [null, 'T', '-2x+2']);
    assert.ok(Object.isFrozen(weg.schritte) && Object.isFrozen(weg.schritte[1]));
    assert.throws(() => { weg.schritte.push({}); });
  });
  test('Weg bis zur Aussage bei unlösbarer und allgemeingültiger Gleichung', () => {
    let weg = starteLoesungsweg({ latex: '2(x+1)=2x+5', variable: 'x' });
    ({ weg } = versucheSchritt(weg, 'T', '2x+2=2x+5'));
    const { ergebnis, weg: w2 } = versucheSchritt(weg, '-2x', '2=5');
    assert.equal(ergebnis.code, 'P01');
    assert.equal(aktuelleGleichung(w2).analyse.typ, 'unloesbar');
    let w = starteLoesungsweg({ latex: '3x-(x-4)=2x+4', variable: 'y'.replace('y', 'x') });
    ({ weg: w } = versucheSchritt(w, 'T', '2x+4=2x+4'));
    assert.equal(versucheSchritt(w, '-2x', '4=4').ergebnis.code, 'P01');
  });
  test('akzeptierte Schritte erhalten die Lösungsmenge (Stichprobe über alle Codes)', () => {
    const alt = leseGleichung('5x-(2x+3)=9', 'x');
    for (const [o, f] of [['T', '3x-3=9'], ['+3', '3x=12'], [L`\div3`, L`x-1=3`], [L`\cdot(-2)`, '-6x+6=-18']]) {
      const e = r(alt, o, f);
      if (!e.ok) continue;
      assert.ok(e.gleichung.analyse.loesung.gleich(alt.analyse.loesung));
    }
  });
});

describe('Rückmeldetexte (M9-Grundbestand)', () => {
  test('jeder Katalogcode hat einen Schülertext; unbekannte Codes fallen auf F01 zurück', () => {
    for (const k of ['E01', 'E02', 'E03', 'E04', 'E05', 'E06', 'E07', 'E08', 'E09', 'E10', 'O01', 'O02', 'O03', 'O04', 'A01', 'A02', 'A03', 'M01', 'D01', 'K01', 'T01', 'T02', 'V01', 'B01', 'Z01', 'P01', 'P02']) assert.ok(TEXTE[k], k);
    assert.equal(text('XYZ'), TEXTE.F01);
    assert.deepEqual([art('P01'), art('B05'), art('K01')], ['erfolg', 'hinweis', 'fehler']);
  });
  test('kein Fehlertext verrät eine Lösung oder enthält Zahlen der Aufgabe', () => {
    for (const [k, t] of Object.entries(TEXTE)) if (!k.startsWith('P') && k !== 'Z03') assert.doesNotMatch(t, /\d/, k);
  });
});
