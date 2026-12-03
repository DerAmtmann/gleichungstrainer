// Phase 13 – deutscher Vorlesetext der statischen Formeln (M6, sprechtext).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sprechtext } from '../../src/baukasten/eingabe/mathfeld.js';

const FAELLE = [
  ['3x+6=15', '3 x plus 6 gleich 15'],
  ['-3(2x-5)+4x-7=2(x+9)-(3x-4)', 'minus 3 Klammer auf 2 x minus 5 Klammer zu plus 4 x minus 7 gleich 2 Klammer auf x plus 9 Klammer zu minus Klammer auf 3 x minus 4 Klammer zu'],
  ['x=\\frac{16}{11}', 'x gleich 16 durch 11'],
  ['-\\frac73', 'minus 7 durch 3'],
  ['\\frac{2x+3}{5}=7', 'Bruch, Zähler 2 x plus 3, Nenner 5, Ende Bruch gleich 7'],
  ['x\\approx 1{,}45', 'x ungefähr gleich 1,45'],
  ['\\div\\left(-\\frac{11}{2}\\right)', 'geteilt durch Klammer auf minus 11 durch 2 Klammer zu'],
  ['\\cdot 3', 'mal 3'],
  [':(-2)', 'geteilt durch Klammer auf minus 2 Klammer zu'],
  ['T', 'T'],
  ['L=\\varnothing', 'L gleich leere Menge'],
  ['L=\\mathbb{R}', 'L gleich die reellen Zahlen'],
  ['\\sqrt{2}', 'Wurzel aus 2'],
  ['\\frac{\\placeholder{}}{4}', 'Lücke durch 4'],
  ['2{,}5y-1{,}75', '2,5 y minus 1,75'],
];

test('SP01 Vorlesetexte für typische Formeln des Trainers', () => {
  for (const [latex, soll] of FAELLE) assert.equal(sprechtext(latex), soll, latex);
});

test('SP02 kein LaTeX-Rest (Backslash, Klammern { }) im Vorlesetext', () => {
  for (const [latex] of FAELLE) assert.doesNotMatch(sprechtext(latex), /[\\{}]/, latex);
});
