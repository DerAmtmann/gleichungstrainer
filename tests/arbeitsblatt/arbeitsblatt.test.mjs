// 1.3.0 Arbeitsblatt (src/arbeitsblatt/arbeitsblatt.js), ohne Browser:
//  AW01 20 Aufgaben (a) … (t) im gewählten Level, gleiche Blattnummer (Seed) → gleiches Blatt
//  AW02 jede Lösung stimmt mit der unabhängigen Rechnung des Kerns überein (je Level 200 Blätter)
//  AW03 Lösungsform wie in der Rückmeldung des Trainers: ganz, Bruch = Dezimalzahl, Bruch ≈ zwei Stellen, 𝕃 = ∅/ℝ
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { erstelleArbeitsblatt, ANZAHL } from '../../src/arbeitsblatt/arbeitsblatt.js';
import { leseGleichung, loesungZuLatex, q } from '../../src/kern/index.js';

test('AW01 20 Aufgaben (a) bis (t) im Level, reproduzierbar', () => {
  for (const level of [1, 2, 3, 4, 5]) {
    const b = erstelleArbeitsblatt(level, { seed: 1234 });
    assert.equal(b.level, level);
    assert.equal(b.aufgaben.length, ANZAHL);
    assert.equal(b.aufgaben.map((a) => a.marke).join(''), 'abcdefghijklmnopqrst');
    assert.deepEqual(erstelleArbeitsblatt(level, { seed: 1234 }), b);
    assert.notDeepEqual(erstelleArbeitsblatt(level, { seed: 1235 }).aufgaben, b.aufgaben);
  }
});

test('AW02 Lösungen stimmen mit dem Kern überein (5 × 200 Blätter)', () => {
  const arten = { eindeutig: 0, unloesbar: 0, allgemeingueltig: 0 };
  for (const level of [1, 2, 3, 4, 5]) for (let seed = 1; seed <= 200; seed++) {
    for (const a of erstelleArbeitsblatt(level, { seed }).aufgaben) {
      const an = leseGleichung(a.latex, a.variable).analyse;
      arten[an.typ]++;
      const erwartet = an.typ === 'unloesbar' ? '\\mathbb{L}=\\varnothing'
        : an.typ === 'allgemeingueltig' ? '\\mathbb{L}=\\mathbb{R}' : loesungZuLatex(a.variable, an.loesung);
      assert.equal(a.loesung, erwartet, `Level ${level}, Blatt ${seed}, (${a.marke}) ${a.latex}`);
    }
  }
  assert.ok(Object.values(arten).every((n) => n > 0), JSON.stringify(arten));
});

test('AW03 Lösungsform wie im Trainer', () => {
  assert.equal(loesungZuLatex('x', q(3)), 'x=3');
  assert.equal(loesungZuLatex('z', q(-5, 4)), 'z=-\\frac{5}{4}=-1{,}25');
  assert.equal(loesungZuLatex('y', q(1, 3)), 'y=\\frac{1}{3}\\approx 0{,}33');
  assert.equal(loesungZuLatex('x', q(-2, 3)), 'x=-\\frac{2}{3}\\approx -0{,}67');
  assert.equal(loesungZuLatex('x', q(3, 10)), 'x=\\frac{3}{10}=0{,}3');
});
