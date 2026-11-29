// Phase 7 – der unabhängige Aufgabenprüfer muss fehlerhafte Aufgaben zuverlässig ablehnen.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pruefeAufgabe, loesungskategorie } from '../../src/generator/pruefer.js';
import { q } from '../../src/kern/index.js';

const A = (level, latex, typ = 'eindeutig', wert) => ({ level, variable: 'x', latex, loesung: { typ, ...(wert !== undefined ? { wert: q(...[].concat(wert)) } : {}) } });
const ok = (a) => { const p = pruefeAufgabe(a); assert.ok(p.ok, `${a.latex}: ${p.fehler.join('; ')}`); return p; };
const nein = (a, muster) => { const p = pruefeAufgabe(a); assert.ok(!p.ok, `${a.latex} hätte abgelehnt werden müssen`); if (muster) assert.ok(p.fehler.some((f) => muster.test(f)), `${a.latex}: ${p.fehler.join('; ')}`); };

test('P01 korrekte Beispiele aus Original §10 werden angenommen', () => {
  ok(A(1, '5x=2x+9', 'eindeutig', 3));
  ok(A(1, '12=3x+6', 'eindeutig', 2));
  ok(A(1, '4x-8=2x', 'eindeutig', 4));
  ok(A(1, '5x=9+2x', 'eindeutig', 3));
  ok(A(1, '3x=3x+5', 'unloesbar'));
  ok(A(1, '5x=5x', 'allgemeingueltig'));
  ok(A(2, '7x-12=3x+8', 'eindeutig', 5));
  ok(A(2, '3x+5=5+3x', 'allgemeingueltig'));
  ok(A(3, '3x+5+2(x-4)=7x+9', 'eindeutig', -6));
  ok(A(4, '3(x+2)=2(x-3)', 'eindeutig', -12));
  ok(A(4, '3(x+2)+5x=2(x-3)+8', 'eindeutig', [-2, 3]));
  ok(A(3, '4x-7=8-(2x+1)+5x', 'eindeutig', 14));
  ok(A(3, '4x-7=8-3(2x+1)+5x', 'eindeutig', [12, 5]));
});

test('P02 falsche Struktur je Level', () => {
  nein(A(1, '5x+1=2x+9', 'eindeutig', [8, 3]), /Level 1/);
  nein(A(1, '3x+5=3x+7', 'unloesbar'), /Level 1/);
  nein(A(2, '5x=2x+9', 'eindeutig', 3), /Level 2/);
  nein(A(3, '3x+2(x-4)=7x+9', 'eindeutig', [-17, 2]), /Level 3/);
  nein(A(3, '3x+5+2(x-4)+(x+1)=7x+9', 'eindeutig'), /Level 3/);
  nein(A(4, '3(x+2)=2x-6', 'eindeutig', -12), /Level 4/);
  nein(A(5, '3(x+2)+x+1=2(x-3)+x+1', 'eindeutig'), /Level 5/);
  nein(A(2, '3x+2x=x+8', 'eindeutig'), /Level 2/);
});

test('P03 Zahlenbereiche', () => {
  nein(A(2, '11x+1=2x+10', 'eindeutig', 1), /Variablenkoeffizient 11/);
  nein(A(2, '2x+21=x+1', 'eindeutig', -20), /Konstante 21/);
  nein(A(3, '3x+5+11(x-4)=7x+9', 'eindeutig'), /Klammerfaktor 11/);
  nein(A(3, '3x+5+2(11x-4)=7x+9', 'eindeutig'), /innerer Koeffizient/);
  nein(A(3, '-21x+5+2(x-4)=7x+9', 'eindeutig'), /Variablenkoeffizient -21/);
  nein(A(3, '15x+5+(x-4)=7x+9', 'eindeutig'), /zusammengefasster Koeffizient 16/);
  nein(A(2, '0x+1=2x+10', 'eindeutig'), /Summand/);
});

test('P04 Schreibkonventionen: Faktor/Koeffizient 1, Dezimalzahlen, führendes Plus', () => {
  nein(A(2, '1x+1=2x+10', 'eindeutig', -9), /Summand 1/);
  nein(A(3, '3x+5+1(x-4)=7x+9', 'eindeutig'), /Summand/);
  nein(A(2, '2{,}5x+1=2x+10', 'eindeutig'), /Summand 1/);
  nein(A(2, '+2x+1=x+10', 'eindeutig', 9), /führendes Pluszeichen/);
  nein(A(3, '3x+5+2(+x-4)=7x+9', 'eindeutig'), /fuehrendes_plus_innen/);
  nein(A(3, '3x+5+2[x-4]=7x+9', 'eindeutig'), /Klammer/);
});

test('P05 Lösung: Typ, Wert, Bereich, Art', () => {
  nein(A(2, '7x-12=3x+8', 'eindeutig', 4), /Lösung 5 statt 4/);
  nein(A(2, '7x-12=3x+8', 'unloesbar'), /Lösungstyp/);
  nein(A(2, '2x+20=x-1', 'eindeutig', -21), /außerhalb/);
  ok(A(2, '7x+1=x+2', 'eindeutig', [1, 6])); // 1/6: gekürzter Bruch, einstellig → zulässig
  nein(A(2, '9x+1=-2x+2', 'eindeutig', [1, 11]), /keiner zulässigen Art/);
});

test('P06 Lösungsarten nach §8', () => {
  assert.equal(loesungskategorie(q(17)), 'ganz');
  assert.equal(loesungskategorie(q(-37, 10)), 'dezimal');
  assert.equal(loesungskategorie(q(1, 2)), 'dezimal');
  assert.equal(loesungskategorie(q(7, 9)), 'bruch');
  assert.equal(loesungskategorie(q(-8, 3)), 'bruch');
  assert.equal(loesungskategorie(q(3, 4)), 'bruch');
  assert.equal(loesungskategorie(q(10, 3)), null, 'zweistelliger Zähler');
  assert.equal(loesungskategorie(q(1, 11)), null, 'zweistelliger Nenner');
  assert.equal(loesungskategorie(q(1, 20)), null, 'zwei Nachkommastellen, Nenner > 9');
});

test('P07 fremde Variable und Nichtlinearität', () => {
  nein({ ...A(2, '7y-12=3y+8', 'eindeutig', 5) }, /Kern lehnt/);
  nein(A(2, 'x^2-12=3x+8', 'eindeutig'), /Kern lehnt/);
  nein(A(4, '3(x+2)=x(x-3)', 'eindeutig'), /Kern lehnt/);
});
