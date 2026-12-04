// Phase 6 – Terme, Gleichungen, Operationen, Lösungsmengen. Abdeckung nach Original §27.
// Alle Eingaben als LaTeX, wie MathLive 0.107.1 sie liefert (belegt in Phase 4.2).
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import {
  q, leseTerm, leseGleichung, leseOperation, leseLoesungsmenge, pruefeGleichung, pruefeOperation,
  pruefeTerm, analysiere, vergleicheSeiten, gleicheLoesungsmenge, werte, wendeAn, aussage,
  enthaeltVariable, zaehleKlammern, affinZuLatex, zahlZuLatex, gleichungZuLatex, loesungsmengeZuLatex,
} from '../../src/kern/index.js';

const L = String.raw;
/** Term-Wert als "a|b" */
const tw = (latex, v = 'x') => { const t = leseTerm(latex, v).wert; return `${t.a}|${t.b}`; };
/** Analyse als kurzer Text */
const an = (latex, v = 'x') => {
  const a = leseGleichung(latex, v).analyse;
  return a.typ === 'eindeutig' ? `eindeutig ${a.loesung}` : a.typ;
};
const code = (fn) => { const r = fn(); assert.equal(r.ok, false, 'Fehler erwartet'); return r.fehler.code; };
const gFehler = (latex, v = 'x') => code(() => pruefeGleichung(latex, v));
const oFehler = (latex, v = 'x') => code(() => pruefeOperation(latex, v));

describe('Zahlen', () => {
  test('Z01 positive und negative ganze Zahlen, Null', () => {
    assert.equal(tw('17'), '0|17');
    assert.equal(tw('-17'), '0|-17');
    assert.equal(tw('0'), '0|0');
    assert.equal(tw('-0'), '0|0');
    assert.equal(tw('007'), '0|7');
  });
  test('Z02 positive und negative Brüche, Lang- und Kurzform von MathLive', () => {
    assert.equal(tw(L`\frac{7}{3}`), '0|7/3');
    assert.equal(tw(L`\frac73`), '0|7/3');
    assert.equal(tw(L`-\frac{7}{3}`), '0|-7/3');
    assert.equal(tw(L`\frac{-7}{3}`), '0|-7/3');
    assert.equal(tw(L`\frac{7}{-3}`), '0|-7/3');
    assert.equal(tw(L`\frac{12}{5}`), '0|12/5');
    assert.equal(tw(L`\frac1{12}`), '0|1/12');
    assert.equal(tw(L`\dfrac{2}{3}`), '0|2/3');
  });
  test('Z03 gekürzte und ungekürzte Brüche: gleicher Wert, Struktur bleibt erhalten', () => {
    const a = leseTerm(L`\frac{4}{6}`, 'x'), b = leseTerm(L`\frac{2}{3}`, 'x');
    assert.ok(a.wert.gleich(b.wert));
    assert.deepEqual(a.ast, { art: 'bruch', zaehler: { art: 'zahl', ganz: '4', nachkomma: null }, nenner: { art: 'zahl', ganz: '6', nachkomma: null } });
  });
  test('Z04 endliche Dezimalzahlen mit Dezimalkomma {,}, exakt', () => {
    assert.equal(tw(L`2{,}5`), '0|5/2');
    assert.equal(tw(L`-1{,}75`), '0|-7/4');
    assert.equal(tw(L`0{,}1+0{,}2`), '0|3/10');
    assert.equal(tw(L`3{,}0`), '0|3');
    assert.equal(tw(L`2{,}5x-1{,}75`), '5/2|-7/4');
    assert.deepEqual(leseTerm(L`3{,}50`, 'x').ast, { art: 'zahl', ganz: '3', nachkomma: '50' }, 'Schreibweise bleibt erhalten');
  });
  test('Z05 unvollständige Dezimalzahlen (MathLive: Komma ohne Ziffer davor wird gewöhnliches ,)', () => {
    for (const s of [L`,5`, L`x,5`, L`3{,}`, L`3,`, L`{,}5`, L`1{,}2{,}3`]) {
      assert.equal(code(() => pruefeTerm(s, 'x')), 'E03', s);
    }
  });
});

describe('Lineare Terme und Struktur', () => {
  test('T01 Koeffizienten und implizite Multiplikation', () => {
    assert.equal(tw('x'), '1|0');
    assert.equal(tw('-x'), '-1|0');
    assert.equal(tw('3x'), '3|0');
    assert.equal(tw(L`3\cdot x`), '3|0');
    assert.equal(tw(L`x\cdot3`), '3|0');
    assert.equal(tw(L`\frac{2}{3}x`), '2/3|0');
    assert.equal(tw(L`\frac{x}{3}`), '1/3|0');
    assert.equal(tw(L`\frac{2x+3}{5}`), '2/5|3/5');
    assert.equal(tw(L`3\cdot4`), '0|12');
    assert.equal(tw(L`3\cdot4+\frac{3}{4}`), '0|51/4');
  });
  test('T02 Plusklammer und Minusklammer', () => {
    assert.equal(tw('+(2x-3)'), '2|-3');
    assert.equal(tw('(2x-3)+(4x+7)'), '6|4');
    assert.equal(tw('-(2x-4)'), '-2|4');
    assert.equal(tw('5-(2x-4)'), '-2|9');
    assert.equal(tw('-(-x-1)'), '1|1');
  });
  test('T03 positive und negative Klammerfaktoren', () => {
    assert.equal(tw('3(2x-4)'), '6|-12');
    assert.equal(tw('-3(2x-5)'), '-6|15');
    assert.equal(tw(L`3\cdot(2x-4)`), '6|-12');
    assert.equal(tw(L`(2x-4)\cdot(-3)`), '-6|12');
    assert.equal(tw('(2x-4)3'), '6|-12');
    assert.equal(tw(L`\frac{1}{2}(4x+2)`), '2|1');
    assert.equal(tw(L`2{,}5(2x-4)`), '5|-10');
    assert.equal(tw(L`3\cdot-2x`), '-6|0');
  });
  test('T04 Summandenreihenfolge ist für den Wert gleichgültig', () => {
    const w = tw('3x-7+2');
    for (const s of ['-7+3x+2', '2-7+3x', '-7+2+3x', '3x+2-7']) assert.equal(tw(s), w, s);
  });
  test('T05 Zusammenfassen gleichartiger Terme', () => {
    assert.equal(tw('5x+2x'), '7|0');
    assert.equal(tw('5x-5x'), '0|0');
    assert.equal(tw('3x+4-x-9+0x'), '2|-5');
    assert.equal(tw(L`3(2x-4)+5x+5`), '11|-7');
  });
  test('T06 Division durch Zahlen (÷, :, /, \\frac)', () => {
    assert.equal(tw(L`6x\div3`), '2|0');
    assert.equal(tw('6x:3'), '2|0');
    assert.equal(tw('(6x+3)/3'), '2|1');
    assert.equal(tw(L`12\div3\cdot2`), '0|8', 'links assoziativ');
    assert.equal(tw(L`\frac{1}{\frac{2}{3}}`), '0|3/2', 'verschachtelter Bruch');
  });
  test('T07 verschachtelte und eckige Klammern als Schülerzwischenschritt (linear zulässig)', () => {
    assert.equal(tw('2(3(x+1)-1)'), '6|4');
    assert.equal(tw('[2(x+1)]'), '2|2');
    assert.equal(tw(L`\left(2x+1\right)`), '2|1');
  });
  test('T08 AST bewahrt Vorzeichen, Summanden und Klammern', () => {
    const ast = leseTerm('-3(2x-5)+4', 'x').ast;
    assert.equal(ast.art, 'summe');
    assert.deepEqual(ast.glieder.map((g) => [g.vz, g.explizit, g.term.art]), [[-1, true, 'produkt'], [1, true, 'zahl']]);
    assert.equal(zaehleKlammern(ast), 1);
    assert.ok(enthaeltVariable(ast));
    assert.ok(enthaeltVariable(leseTerm('x-x+3', 'x').ast), 'x−x ist strukturell variabel');
    assert.ok(!enthaeltVariable(leseTerm('3+4', 'x').ast));
    assert.equal(leseTerm('x', 'x').ast.art, 'variable');
  });
  test('T09 Leerraum- und Größenbefehle von MathLive werden ignoriert', () => {
    assert.equal(tw(L`3\,x \;+ \ 2`), '3|2');
    assert.equal(tw(L`\mleft(x+1\mright)`), '1|1');
    assert.equal(tw('{3}{x}'), '3|0');
  });
});

describe('Drei Lösungstypen (Original §6)', () => {
  test('L01 genau eine Lösung: ganzzahlig, Bruch, Dezimal, negativ, null', () => {
    assert.equal(an('3x-7=2x+5'), 'eindeutig 12');
    assert.equal(an('7x+5=4x+7'), 'eindeutig 2/3');
    assert.equal(an(L`3(2x-4)+5x+5=4x+7`), 'eindeutig 2');
    assert.equal(an('2x+3=-5'), 'eindeutig -4');
    assert.equal(an('4x=x'), 'eindeutig 0');
    assert.equal(an(L`2{,}5x-1{,}75=0`), 'eindeutig 7/10');
    assert.equal(an(L`\frac{2x+3}{5}=7`), 'eindeutig 16');
    assert.equal(an('-x=3'), 'eindeutig -3');
    assert.equal(an('12=3x'), 'eindeutig 4');
  });
  test('L02 keine Lösung', () => {
    assert.equal(an('3x=3x+5'), 'unloesbar');
    assert.equal(an('3x+5=3x+7'), 'unloesbar');
    assert.equal(an('5=7'), 'unloesbar');
    assert.equal(an('2(x+1)=2x+3'), 'unloesbar');
  });
  test('L03 allgemeingültig', () => {
    assert.equal(an('5x=5x'), 'allgemeingueltig');
    assert.equal(an('2(x+1)=2x+2'), 'allgemeingueltig');
    assert.equal(an('7=7'), 'allgemeingueltig');
    assert.equal(an('0=0'), 'allgemeingueltig');
    assert.equal(an('-(x-3)=3-x'), 'allgemeingueltig');
  });
  test('L04 Variablen y und z gleichwertig', () => {
    assert.equal(an('3y-7=2y+5', 'y'), 'eindeutig 12');
    assert.equal(an('2(z+1)=2z+2', 'z'), 'allgemeingueltig');
  });
  test('L05 variablenfreie Aussage erkennen', () => {
    assert.deepEqual(aussage(leseGleichung('5=7', 'x')), { wahr: false });
    assert.deepEqual(aussage(leseGleichung('3+4=7', 'x')), { wahr: true });
    assert.equal(aussage(leseGleichung('3x-3x=0', 'x')), null, 'Variable noch sichtbar');
  });
});

describe('Unzulässige Eingaben', () => {
  test('F01 Division durch null (Term und Operation)', () => {
    assert.equal(gFehler(L`\frac{x}{0}=3`), 'E08');
    assert.equal(gFehler(L`x\div(2-2)=1`), 'E08');
    assert.equal(gFehler('3x:0=1'), 'E08');
    assert.equal(oFehler(L`\div0`), 'E08');
    assert.equal(oFehler(L`:(3-3)`), 'E08');
  });
  test('F02 Multiplikation mit null als Operation', () => {
    assert.equal(oFehler(L`\cdot0`), 'E09');
    assert.equal(oFehler(L`\cdot(2-2)`), 'E09');
    assert.equal(oFehler(L`\cdot0{,}0`), 'E09');
    assert.equal(tw(L`0\cdot x+3`), '0|3', 'im Term ist 0·x zulässig');
  });
  test('F03 variable Nenner und Divisoren', () => {
    assert.equal(gFehler(L`\frac{1}{x}=2`), 'E07');
    assert.equal(gFehler(L`\frac{3}{x+1}=2`), 'E07');
    assert.equal(gFehler(L`6\div x=2`), 'E07');
    assert.equal(gFehler(L`\frac{2}{x-x+1}=2`), 'E07', 'strukturell variabel, auch wenn x−x=0');
    assert.equal(oFehler(L`\div x`), 'E07');
    assert.equal(oFehler(L`:(2x)`), 'E07');
  });
  test('F04 variabler Multiplikator', () => {
    assert.equal(oFehler(L`\cdot x`), 'E10');
    assert.equal(oFehler(L`\cdot(x+1)`), 'E10');
  });
  test('F05 falsche Variable – JEDES Vorkommen (Regression: alter Tokenizer prüfte nur das erste)', () => {
    assert.equal(gFehler('x+y=4'), 'E05');
    assert.equal(gFehler('x=4+z'), 'E05');
    assert.equal(gFehler('3y=6'), 'E05');
    assert.equal(gFehler('3x=6', 'y'), 'E05');
    assert.equal(gFehler('3a=6'), 'E05');
    assert.equal(gFehler('X=6'), 'E05', 'Großbuchstabe ist nicht die Variable');
    assert.equal(oFehler('+y'), 'E05');
    assert.deepEqual(pruefeGleichung('x+z+y=1', 'x').fehler.info, { buchstaben: ['y', 'z'] });
  });
  test('F06 nichtlineare Ausdrücke (Original §13)', () => {
    assert.equal(gFehler('x^2=4'), 'E06');
    assert.equal(gFehler('x^3-4x^2+7=0'), 'E06');
    assert.equal(gFehler(L`\sqrt{x+1}+x=3`), 'E06');
    assert.equal(gFehler(L`x\cdot x=4`), 'E06');
    assert.equal(gFehler('xx=4'), 'E06');
    assert.equal(gFehler('(2x+3)(4x-5)=1'), 'E06');
    assert.equal(gFehler('x(4x+7)=1'), 'E06');
    assert.equal(gFehler('(x-x)(x+1)=0'), 'E06', 'strukturell, auch wenn wertmäßig linear');
    assert.equal(gFehler('2^3=x'), 'E06', 'Potenzen generell nicht im linearen Trainer');
    assert.equal(oFehler(L`+x\cdot x`), 'E06');
  });
  test('F07 Gleichheitszeichen: keines, mehrere', () => {
    assert.equal(gFehler('3x+5'), 'E04');
    assert.equal(gFehler('3x=5=5'), 'E04');
    assert.equal(gFehler(L`\frac{x=1}{2}=3`), 'E04');
    assert.equal(code(() => pruefeTerm('x=1', 'x')), 'E03');
  });
  test('F08 unvollständige Eingaben', () => {
    for (const s of ['=3', '3x=', '3x+=5', '(3x+5=2', '3x+5)=2', '()=2', '3x-=1', L`\frac{}{2}=1`,
      L`\frac{\placeholder{}}{\placeholder{}}=3`, L`\sqrt{\placeholder{}}=1`, '[x+1)=2', L`\left(x+1\right.=2`,
      '{x+1=2', L`3\cdot=2`, L`x\le3=2`, L`x=\varnothing`]) {
      assert.equal(gFehler(s), 'E03', s);
    }
    assert.equal(gFehler(''), 'E02');
    assert.equal(gFehler(L`\alpha=1`), 'E03', 'unbekannter Befehl');
    assert.equal(gFehler('x=1;'), 'E03');
  });
  test('F09 gemischte Zahl 2\\frac12 wird nicht still als Produkt gelesen (gemischte Zahlen entfallen, Auftraggeber 2026-12-04)', () => {
    const r = pruefeGleichung(L`x=2\frac{1}{2}`, 'x');
    assert.equal(r.fehler.code, 'E03');
    assert.equal(r.fehler.detail, 'gemischte_zahl_mehrdeutig');
    assert.equal(pruefeGleichung(L`x=-2\frac12`, 'x').fehler.detail, 'gemischte_zahl_mehrdeutig');
    assert.equal(an(L`x=2\cdot\frac{1}{2}`), 'eindeutig 1', 'mit Malpunkt eindeutig');
    assert.equal(an(L`x=\frac{1}{2}x+1`), 'eindeutig 2');
  });
  test('F10 technische Grenzen', () => {
    assert.equal(gFehler('x=' + '1'.repeat(31)), 'E03');
    assert.ok(pruefeGleichung('x=' + '1'.repeat(30), 'x').ok);
    assert.ok(pruefeGleichung('x=' + '('.repeat(30) + '1' + ')'.repeat(30), 'x').ok);
    assert.equal(pruefeGleichung('x=' + '{'.repeat(50) + '1' + '}'.repeat(50), 'x').fehler.detail, 'grenze_tiefe');
    assert.equal(pruefeGleichung('x=' + '+1'.repeat(1500), 'x').fehler.detail, 'grenze_zeichen');
    assert.equal(pruefeGleichung('x=' + '+1'.repeat(600), 'x').fehler.detail, 'grenze_token');
    assert.throws(() => leseGleichung('x=1', 'a'), TypeError);
  });
});

describe('Umformungsoperationen', () => {
  test('O01 Addition/Subtraktion: Vorzeichen gehört zum ganzen Term (Regression „−5x−6“)', () => {
    const f = (s) => { const o = leseOperation(s, 'x'); return `${o.art} ${o.zeichen} ${o.summand.a}|${o.summand.b}`; };
    assert.equal(f('+5x-6'), 'addition + 5|-6');
    assert.equal(f('-5x+6'), 'addition - -5|6');
    assert.equal(f('-5x-6'), 'addition - -5|-6');
    assert.equal(f('+5x+6'), 'addition + 5|6');
    assert.equal(f('-(2x-3)'), 'addition - -2|3');
    assert.equal(f(L`+\frac{3}{4}`), 'addition + 0|3/4');
    assert.equal(f('-3'), 'addition - 0|-3');
  });
  test('O02 Multiplikation und Division mit rationaler Zahl', () => {
    const o1 = leseOperation(L`\cdot3`, 'x'); assert.equal(`${o1.art} ${o1.faktor}`, 'multiplikation 3');
    const o2 = leseOperation(L`\cdot(-\frac{2}{3})`, 'x'); assert.equal(`${o2.faktor}`, '-2/3');
    const o3 = leseOperation(L`\cdot-2`, 'x'); assert.equal(`${o3.faktor}`, '-2');
    for (const s of [L`\div3`, ':3', '/3', L`\div(1{,}5\cdot2)`]) assert.equal(`${leseOperation(s, 'x').divisor}`, '3', s);
    assert.equal(`${leseOperation(L`:\frac{1}{2}`, 'x').divisor}`, '1/2');
    assert.equal(`${leseOperation(L`:(-0{,}5)`, 'x').divisor}`, '-1/2');
  });
  test('O03 Termumformung T (auch als \\mathrm{T})', () => {
    assert.deepEqual(leseOperation('T', 'x'), { art: 'termumformung' });
    assert.deepEqual(leseOperation(L`\mathrm{T}`, 'x'), { art: 'termumformung' });
    assert.equal(oFehler('T+3'), 'O03');
  });
  test('O04 fehlende/ungültige Operation', () => {
    assert.equal(oFehler(''), 'E01');
    assert.equal(oFehler('3'), 'O03');
    assert.equal(oFehler('3x'), 'O03');
    assert.equal(oFehler(L`\frac{1}{2}`), 'O03');
    assert.equal(oFehler('=3'), 'O03');
    assert.equal(oFehler('+'), 'E03');
    assert.equal(oFehler(L`\cdot`), 'E03');
    assert.equal(oFehler('+3='), 'E03');
  });
  test('O05 Anwenden auf beide Seiten, exakt', () => {
    const g = werte(leseGleichung('3x+6=15', 'x'));
    const f = (op) => gleichungZuLatex(wendeAn(g, leseOperation(op, 'x')), 'x');
    assert.equal(f('-6'), '3x=9');
    assert.equal(f(L`\div3`), 'x+2=5');
    assert.equal(f(L`\cdot\frac{1}{3}`), 'x+2=5');
    assert.equal(f('-3x-6'), '0=-3x+9');
    assert.equal(f(L`\div2`), String.raw`\frac{3}{2}x+3=\frac{15}{2}`);
    assert.equal(f('T'), '3x+6=15');
  });
});

describe('Vergleich von Gleichungen (Grundlage der Schrittprüfung in Phase 8)', () => {
  const g = (s, v = 'x') => werte(leseGleichung(s, v));
  test('V01 falsche Operation trotz gleicher Lösungsmenge wird erkennbar (Original §15.1)', () => {
    // 3x+6=15, Operation −6, eingegebene Folgegleichung x=3: gleiche Lösung, aber nicht das Ergebnis von −6
    const alt = g('3x+6=15'), neu = g('x=3');
    const erwartet = wendeAn(alt, leseOperation('-6', 'x'));
    assert.ok(gleicheLoesungsmenge(alt, neu), 'gleiche Lösungsmenge');
    const v = vergleicheSeiten(erwartet, neu);
    assert.ok(!v.gleich && !v.vertauscht, 'aber NICHT das Ergebnis der angegebenen Operation');
  });
  test('V02 richtige Operation: Seiten wertgleich, auch bei Seitenwechsel', () => {
    const erwartet = wendeAn(g('3x+6=15'), leseOperation('-6', 'x'));
    assert.ok(vergleicheSeiten(erwartet, g('3x=9')).gleich);
    assert.ok(vergleicheSeiten(erwartet, g('9=3x')).vertauscht);
    assert.ok(vergleicheSeiten(erwartet, g('3x=15-6')).gleich, 'Wert, nicht Form (Form prüft M8)');
  });
  test('V03 Termumformung erhält Seitenwerte (Regression: 3(x+2)=9 → 3x+6=9 akzeptieren)', () => {
    assert.ok(vergleicheSeiten(g('3(x+2)=9'), g('3x+6=9')).gleich);
    assert.ok(!vergleicheSeiten(g('3(2x-4)=18'), g('6x-4=18')).gleich, 'K01-Fall');
    assert.ok(!vergleicheSeiten(g('3(2x-4)=18'), g('6x+12=18')).gleich, 'K01-Fall');
    assert.ok(!vergleicheSeiten(g('-(2x-4)=18'), g('-2x-4=18')).gleich, 'K01-Fall Minusklammer');
    assert.ok(vergleicheSeiten(g('3(2x-4)=18'), g('6x-12=18')).gleich, 'P02-Fall');
    assert.ok(!vergleicheSeiten(g('5x+2x=21'), g('3x=21')).gleich, 'T01-Fall');
    assert.ok(!vergleicheSeiten(g('3x=1'), g(L`x=0{,}33`)).gleich, 'Rundungs-Schlupfloch bei T geschlossen');
  });
  test('V04 Gleichungen in verschiedenen Variablen nicht vermischt', () => {
    assert.equal(gFehler('3x=9', 'y'), 'E05');
  });
});

describe('Lösungsmenge (Feld D)', () => {
  test('M01 ∅ und ℝ in MathLive-Form und Varianten', () => {
    assert.equal(leseLoesungsmenge(L`\varnothing`), 'leer');
    assert.equal(leseLoesungsmenge(L`\emptyset`), 'leer');
    assert.equal(leseLoesungsmenge(L`\{\}`), 'leer');
    assert.equal(leseLoesungsmenge(L`L=\varnothing`), 'leer');
    assert.equal(leseLoesungsmenge(L`\mathbb{R}`), 'reell');
    assert.equal(leseLoesungsmenge(L`L = \mathbb{R}`), 'reell');
  });
  test('M02 ungültige Symbole → L05', () => {
    for (const s of ['', '5', 'x', L`\mathbb{R}\varnothing`, L`\{5\}`, 'R', L`\mathbb{N}`]) {
      assert.throws(() => leseLoesungsmenge(s), (e) => e.code === 'L05', s);
    }
  });
});

describe('Ausgabe nach Schreibkonventionen (Original §14)', () => {
  test('A01 Koeffizienten ±1, Nullsummanden, Brüche, Dezimalkomma', () => {
    const t = (a, b) => affinZuLatex({ a: q(...a), b: q(...b) }, 'x');
    assert.equal(t([1], [0]), 'x');
    assert.equal(t([-1], [3]), '-x+3');
    assert.equal(t([0], [-3]), '-3');
    assert.equal(t([0], [0]), '0');
    assert.equal(t([2, 3], [-1, 2]), L`\frac{2}{3}x-\frac{1}{2}`);
    assert.equal(affinZuLatex({ a: q(5, 2), b: q(-7, 4) }, 'y', { dezimal: true }), L`2{,}5y-1{,}75`);
    assert.equal(zahlZuLatex(q(-7, 3)), L`-\frac{7}{3}`);
    assert.equal(zahlZuLatex(q(2, 3), { dezimal: true }), L`\frac{2}{3}`, 'nicht endlich → Bruch');
  });
  test('A02 Lösungsmenge als LaTeX', () => {
    assert.equal(loesungsmengeZuLatex(analysiere(werte(leseGleichung('3x=3x+5', 'x')))), L`\varnothing`);
    assert.equal(loesungsmengeZuLatex(analysiere(werte(leseGleichung('x=x', 'x')))), L`\mathbb{R}`);
    assert.equal(loesungsmengeZuLatex(analysiere(werte(leseGleichung('3x=2', 'x')))), L`\{\frac{2}{3}\}`);
  });
  test('A03 Rundlauf: Ausgabe wird vom Parser wieder exakt gelesen', () => {
    for (const [a, b] of [[[2, 3], [-1, 2]], [[-1], [0]], [[7], [-12]], [[-5, 4], [9, 10]]]) {
      const w = { a: q(...a), b: q(...b) };
      for (const dezimal of [false, true]) {
        const s = affinZuLatex(w, 'z', { dezimal });
        const r = leseTerm(s, 'z').wert;
        assert.ok(r.a.gleich(w.a) && r.b.gleich(w.b), s);
      }
    }
  });
});
