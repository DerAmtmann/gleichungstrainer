// Phase 6 – exakte rationale Arithmetik
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Rational, q } from '../../src/kern/index.js';

const r = (s) => Rational.von(s).toString();

test('R01 Kürzen und positiver Nenner', () => {
  assert.equal(q(4, 6).toString(), '2/3');
  assert.equal(q(4, -6).toString(), '-2/3');
  assert.equal(q(-4, -6).toString(), '2/3');
  assert.equal(q(0, -5).toString(), '0');
  assert.equal(q(0, 7).n, 1n);
  assert.throws(() => q(1, 0), RangeError);
});

test('R02 Grundrechenarten exakt (kein Gleitkomma)', () => {
  assert.equal(q(1, 10).plus(q(2, 10)).toString(), '3/10'); // 0,1 + 0,2 = 0,3 exakt
  assert.ok(q(1, 10).plus(q(2, 10)).gleich(Rational.von('0,3')));
  assert.equal(q(2, 3).minus(q(3, 4)).toString(), '-1/12');
  assert.equal(q(-2, 3).mal(q(9, 4)).toString(), '-3/2');
  assert.equal(q(2, 3).durch(q(-4, 9)).toString(), '-3/2');
  assert.throws(() => q(2, 3).durch(0), RangeError);
  assert.equal(q(5).negiert().toString(), '-5');
  assert.equal(q(-3, 7).kehrwert().toString(), '-7/3');
});

test('R03 Vergleich, Vorzeichen, Ganzzahligkeit', () => {
  assert.equal(q(1, 3).vergleiche(q(1, 2)), -1);
  assert.equal(q(-1, 3).vergleiche(q(-1, 2)), 1);
  assert.equal(q(2, 4).vergleiche(q(1, 2)), 0);
  assert.equal(q(-3).vorzeichen, -1);
  assert.equal(q(0).vorzeichen, 0);
  assert.ok(q(6, 3).istGanz());
  assert.ok(!q(7, 3).istGanz());
});

test('R04 Einlesen von Ganzzahlen, Brüchen und Dezimalzahlen (Komma und Punkt)', () => {
  assert.equal(r('-12'), '-12');
  assert.equal(r('3/-9'), '-1/3');
  assert.equal(r('2,5'), '5/2');
  assert.equal(r('-1,75'), '-7/4');
  assert.equal(r('0.125'), '1/8');
  assert.equal(r('3,0'), '3');
  assert.throws(() => Rational.von('1,2,3'));
  assert.throws(() => Rational.von('abc'));
});

test('R05 Endliche Dezimalzahlen erkennen und schreiben', () => {
  assert.ok(q(7, 4).istEndlicheDezimalzahl());
  assert.ok(q(3, 40).istEndlicheDezimalzahl());
  assert.ok(!q(2, 3).istEndlicheDezimalzahl());
  assert.ok(!q(1, 6).istEndlicheDezimalzahl());
  assert.equal(q(7, 4).nachkommastellen(), 2);
  assert.equal(q(5).nachkommastellen(), 0);
  assert.equal(q(2, 3).nachkommastellen(), null);
  assert.equal(q(-7, 4).alsDezimaltext(), '-1,75');
  assert.equal(q(1, 20).alsDezimaltext(), '0,05');
  assert.equal(q(-3, 1000).alsDezimaltext(), '-0,003');
  assert.equal(q(12).alsDezimaltext(), '12');
  assert.throws(() => q(1, 3).alsDezimaltext(), RangeError);
});

test('R06 Rundung auf zwei Stellen, Halbwerte vom Nullpunkt weg (Regression −0,125 → −0,13)', () => {
  const fall = [
    [q(2, 3), '0,67'], [q(-2, 3), '-0,67'], [q(1, 3), '0,33'], [q(-1, 3), '-0,33'],
    [q(1, 8), '0,13'], [q(-1, 8), '-0,13'], [q(5, 8), '0,63'], [q(-5, 8), '-0,63'],
    [q(1, 200), '0,01'], [q(-1, 200), '-0,01'], [q(1, 6), '0,17'], [q(-7, 6), '-1,17'],
    [q(199, 200), '1'], [q(-199, 200), '-1'], [q(1, 400), '0'], [q(0), '0'], [q(7), '7'],
  ];
  for (const [w, erwartet] of fall) assert.equal(w.gerundet(2).alsDezimaltext(), erwartet, `${w}`);
  assert.equal(q(-1, 8).gerundet(1).alsDezimaltext(), '-0,1');
  assert.equal(q(-1, 4).gerundet(1).alsDezimaltext(), '-0,3');
});

test('R07 Große Zahlen ohne Genauigkeitsverlust; JSON verlustfrei', () => {
  const g = Rational.von('123456789012345678901234567890');
  assert.equal(g.mal(g).durch(g).toString(), '123456789012345678901234567890');
  assert.deepEqual(JSON.parse(JSON.stringify(q(-22, 6))), { zaehler: '-11', nenner: '3' });
});
