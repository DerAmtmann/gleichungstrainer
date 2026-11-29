// Phase 9 – Schnittstelle MathLive (Labor ML-0.1.3, MathLive 0.107.1) → Lösungsabschluss (M8).
// Endform, Rundung und Lösungsmenge über echte Tastenklicks/Tipps bzw. Tastendrücke; rohes LaTeX.
import { test, expect } from '../hilfen.js';
import { starteLoesungsweg, versucheSchritt, gibLoesungsmenge } from '../../src/strategie/index.js';

async function eingabe(labor, id, tasten) {
  await labor.aktiviere(id);
  await labor.page.evaluate((i) => { document.getElementById(i).value = ''; }, id);
  await labor.drücke(...tasten);
  const roh = await labor.roh(id);
  test.info().annotations.push({ type: `LaTeX ${id}`, description: roh });
  return roh;
}

test.describe('S – Lösungsabschluss mit MathLive-Eingaben', () => {
  test('S16 eindeutige Lösung: gekürzter Bruch physisch, ungekürzter Hinweis, gerundete Dezimalzahl virtuell', async ({ labor, page }) => {
    const weg = starteLoesungsweg({ latex: '6x=4', variable: 'x' });
    const op = await eingabe(labor, 'a', ['÷', '6']);
    await labor.aktiviere('b');
    await page.evaluate(() => { document.getElementById('b').value = ''; });
    await page.keyboard.type('x=4/6');
    const ungekuerzt = versucheSchritt(weg, op, await labor.roh('b'));
    expect([ungekuerzt.ergebnis.code, ungekuerzt.weg.zustand]).toEqual(['B05', 'offen']);
    await page.evaluate(() => { document.getElementById('b').value = ''; });
    await page.keyboard.type('x=2/3');
    const fertig = versucheSchritt(weg, op, await labor.roh('b'));
    expect([fertig.ergebnis.code, fertig.ergebnis.belohnung]).toEqual(['P03', true]);
    const gerundet = versucheSchritt(weg, op, await eingabe(labor, 'b', ['x', '=', '0', ',', '6', '7']));
    expect([gerundet.ergebnis.code, gerundet.weg.schritte[1].ungefaehr]).toEqual(['P04', true]);
    const falsch = versucheSchritt(weg, op, await eingabe(labor, 'b', ['x', '=', '0', ',', '6', '6']));
    expect(falsch.ergebnis.code).toBe('Z03');
  });

  test('S17 unlösbar: Aussage, ℝ falsch, ∅ (⚡-Taste) richtig', async ({ labor }) => {
    let { weg } = versucheSchritt(starteLoesungsweg({ latex: '3x+5=3x+7', variable: 'x' }),
      await eingabe(labor, 'a', ['−', '3', 'x']), await eingabe(labor, 'b', ['5', '=', '7']));
    expect(weg.zustand).toBe('loesungsmenge');
    expect(gibLoesungsmenge(weg, await eingabe(labor, 'd', ['Reelle Zahlen'])).ergebnis.code).toBe('L04');
    const r = gibLoesungsmenge(weg, await eingabe(labor, 'd', ['Leere Menge']));
    expect([r.ergebnis.code, r.ergebnis.belohnung]).toEqual(['P05', true]);
  });

  test('S18 allgemeingültig: ℝ-Taste richtig, Variable z', async ({ labor }) => {
    const { weg } = versucheSchritt(starteLoesungsweg({ latex: '2z+1=2z+1', variable: 'z' }),
      await eingabe(labor, 'a', ['−', '2', 'z']), await eingabe(labor, 'b', ['1', '=', '1']));
    expect(gibLoesungsmenge(weg, await eingabe(labor, 'd', ['Leere Menge'])).ergebnis.code).toBe('L04');
    expect(gibLoesungsmenge(weg, await eingabe(labor, 'd', ['Reelle Zahlen'])).ergebnis.code).toBe('P06');
  });
});
