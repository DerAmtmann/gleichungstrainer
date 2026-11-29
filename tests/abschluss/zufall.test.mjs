// Phase 9 – Massentest Lösungsabschluss: alle eindeutig lösbaren Generatoraufgaben (je Level ANZAHL)
// werden zu a·v = b zusammengefasst und durch a geteilt. Die erwartete Endform (gekürzt, ungekürzt,
// Dezimalzahl, korrekt gerundet, abgeschnitten) wird mit der UNABHÄNGIGEN Bruchrechnung aus
// tests/strategie/referenz.mjs berechnet und selbst formatiert.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { writeFileSync, mkdirSync } from 'node:fs';
import { erzeugeAufgaben } from '../../src/generator/generator.js';
import { starteLoesungsweg, versucheSchritt } from '../../src/strategie/index.js';
import { F, fSub, fDiv, fNull, fIst, zufall } from '../strategie/referenz.mjs';

const ANZAHL = Number(process.env.SCHRITT_ANZAHL ?? 2000);
const stat = { aufgaben: 0, codes: {} };
const zaehle = (k, c) => { stat.codes[k] ??= {}; stat.codes[k][c] = (stat.codes[k][c] ?? 0) + 1; };

const abbrechend = (n) => { while (n % 2n === 0n) n /= 2n; while (n % 5n === 0n) n /= 5n; return n === 1n; };
/** |z/n| auf s Stellen: halbe Einheit vom Nullpunkt weg (gerundet) bzw. abgeschnitten, als Dezimaltext */
function dezimal(p, s, art) {
  const neg = p[0] < 0n, z = neg ? -p[0] : p[0], f = 10n ** BigInt(s);
  const ganz = art === 'gerundet' ? (2n * z * f + p[1]) / (2n * p[1]) : (z * f) / p[1];
  const t = ganz.toString().padStart(s + 1, '0');
  return { latex: `${neg && ganz ? '-' : ''}${t.slice(0, -s)}{,}${t.slice(-s)}`, wert: F(neg ? -ganz : ganz, f) };
}
const bruch = (p, k = 1n) => p[1] === 1n && k === 1n ? String(p[0]) : `${p[0] < 0n ? '-' : ''}\\frac{${(p[0] < 0n ? -p[0] : p[0]) * k}}{${p[1] * k}}`;
const zahl = (p) => String(p[0] < 0n ? `(${p[0]})` : p[0]);

for (const level of [1, 2, 3, 4, 5]) {
  test(`Level ${level}: Abschluss aller eindeutigen Aufgaben (${ANZAHL} erzeugt)`, () => {
    const w = zufall(99 + level);
    for (const a of erzeugeAufgaben(level, ANZAHL, 777 + level)) {
      if (a.loesung.typ !== 'eindeutig') continue;
      stat.aufgaben++;
      const v = a.variable, g = a.grundgleichung;
      const k = fSub(F(g.links.a), F(g.rechts.a)), b = fSub(F(g.rechts.b), F(g.links.b));
      const s = fDiv(b, k);
      assert.ok(fIst(s, a.loesung.wert), 'Referenz = Generatorlösung');
      const start = `${k[0] === 1n ? '' : k[0] === -1n ? '-' : k[0]}${v}=${b[0]}`;
      const weg = starteLoesungsweg({ latex: start, variable: v });
      const op = k[0] === 1n ? null : `\\div${zahl(k)}`;
      const ende = (folge, opLatex = op ?? '+0') => {
        const r = versucheSchritt(weg, opLatex, folge);
        zaehle(a.loesung.kategorie, r.ergebnis.code);
        return r;
      };
      if (!op) continue; // bereits x = b: kein Divisionsschritt nötig
      const kontext = `L${level} ${a.latex}: ${start} ÷ ${k[0]}`;
      const links = w.r() < 0.8;
      const gl = (rechts) => links ? `${v}=${rechts}` : `${rechts}=${v}`;

      // 1. exakt, vollständig gekürzt → P03, Belohnung
      const r1 = ende(gl(bruch(s)));
      assert.deepEqual([r1.ergebnis.code, r1.ergebnis.belohnung], ['P03', true], `${kontext} → ${gl(bruch(s))}`);
      assert.ok(r1.ergebnis.abschluss.wert.gleich(a.loesung.wert));
      // 2. ungekürzt (Zähler und Nenner mit 2…4 erweitert) → B05 bzw. B06, Schritt richtig, Aufgabe offen
      const ek = BigInt(w.int(2, 4));
      const r2 = ende(gl(`${s[0] < 0n ? '-' : ''}\\frac{${(s[0] < 0n ? -s[0] : s[0]) * ek}}{${s[1] * ek}}`));
      assert.deepEqual([r2.ergebnis.ok, r2.ergebnis.code, r2.ergebnis.belohnung], [true, s[1] === 1n ? 'B06' : 'B05', false], kontext);
      // 3. Dezimaldarstellung
      if (s[1] !== 1n && abbrechend(s[1])) {
        let st = 1; while ((10n ** BigInt(st)) % s[1] !== 0n) st++;
        const d = dezimal(s, st, 'gerundet');
        assert.equal(ende(gl(d.latex)).ergebnis.code, 'P03', `${kontext} → ${d.latex}`);
        if (st > 2) assert.equal(ende(gl(dezimal(s, 2, 'gerundet').latex)).ergebnis.ok, false, `${kontext}: abbrechend, Rundung unzulässig`);
      } else if (s[1] !== 1n) {
        const d = dezimal(s, 2, 'gerundet'), t = dezimal(s, 2, 'abgeschnitten');
        const r = ende(gl(d.latex));
        assert.deepEqual([r.ergebnis.code, r.ergebnis.belohnung], ['P04', true], `${kontext} → ${d.latex}`);
        assert.ok(r.weg.schritte[1].gleichung.analyse.loesung.gleich(a.loesung.wert), 'exakter Wert gespeichert');
        if (d.latex !== t.latex) assert.equal(ende(gl(t.latex)).ergebnis.code, 'Z03', `${kontext} → ${t.latex}`);
        assert.equal(ende(gl(dezimal(s, 1, 'gerundet').latex)).ergebnis.code, 'Z03', `${kontext}: eine Stelle`);
        // Rundung mit T statt Division: abgelehnt
        const rt = versucheSchritt(starteLoesungsweg({ latex: gl(bruch(s)), variable: v }), 'T', gl(d.latex));
        assert.equal(rt.ergebnis.ok, false, `${kontext}: T-Rundung`);
      }
    }
  });
}

test('Bericht schreiben', () => {
  mkdirSync('berichte/abschluss', { recursive: true });
  writeFileSync('berichte/abschluss/statistik.json', JSON.stringify({ ...stat, anzahlJeLevel: ANZAHL }, null, 2));
  assert.ok(stat.aufgaben > 0);
});
