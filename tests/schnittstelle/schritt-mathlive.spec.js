// Phase 8 – Schnittstelle MathLive (Labor ML-0.1.3, MathLive 0.107.1) → Schrittprüfung (M5).
// Operation (Feld A) und Folgegleichung (Feld B) werden über echte Tastenklicks/Tipps bzw. echte
// Tastendrücke eingegeben; das ROHE LaTeX geht unverändert an pruefeSchritt.
import { test, expect } from '../hilfen.js';
import { pruefeSchritt } from '../../src/strategie/index.js';

async function eingabe(labor, id, tasten) {
  await labor.aktiviere(id);
  await labor.page.evaluate((i) => { document.getElementById(i).value = ''; }, id);
  await labor.drücke(...tasten);
  const roh = await labor.roh(id);
  test.info().annotations.push({ type: `LaTeX ${id}`, description: roh });
  return roh;
}

async function schritt(labor, vorher, opTasten, folgeTasten, variable = 'x') {
  const operation = await eingabe(labor, 'a', opTasten);
  const folge = await eingabe(labor, 'b', folgeTasten);
  return pruefeSchritt({ vorher, operation, folge, variable }).code;
}

test.describe('S – Schrittprüfung mit MathLive-Eingaben', () => {
  test('S12 Äquivalenzumformung −6 richtig, einseitig, falsche Operation', async ({ labor }) => {
    const vorher = '3x+6=15';
    expect(await schritt(labor, vorher, ['−', '6'], ['3', 'x', '=', '9'])).toBe('P01');
    expect(await schritt(labor, vorher, ['−', '6'], ['3', 'x', '=', '1', '5'])).toBe('A01');
    expect(await schritt(labor, vorher, ['−', '6'], ['x', '=', '3'])).toBe('O01');
  });

  test('S13 Termumformung T: Klammer richtig und falsch aufgelöst, Seitenwechsel', async ({ labor }) => {
    const vorher = '-3(2x-4)=18';
    expect(await schritt(labor, vorher, ['T'], ['−', '6', 'x', '+', '1', '2', '=', '1', '8'])).toBe('P02');
    expect(await schritt(labor, vorher, ['T'], ['−', '6', 'x', '−', '4', '=', '1', '8'])).toBe('K01');
    expect(await schritt(labor, vorher, ['T'], ['1', '8', '=', '−', '3', '(', '2', 'x', '−', '4', ')'])).toBe('P02');
  });

  test('S14 Division mit Bruchergebnis, Multiplikation mit negativer Zahl, Variable z', async ({ labor, page }) => {
    // Bruch physisch: z = 4/6 (MathLive-Kurzform \frac46), Operation virtuell
    await eingabe(labor, 'a', ['÷', '6']);
    await labor.aktiviere('b');
    await page.evaluate(() => { document.getElementById('b').value = ''; });
    await page.keyboard.type('z=4/6');
    const folge = await labor.roh('b');
    test.info().annotations.push({ type: 'LaTeX b', description: folge });
    expect(pruefeSchritt({ vorher: '6z=4', operation: '\\div6', folge, variable: 'z' }).code).toBe('P01');
    expect(await schritt(labor, '-z=3', ['·', '(', '−', '1', ')'], ['z', '=', '−', '3'], 'z')).toBe('P01');
  });

  test('S15 Fehlerfälle über die Tastatur: ÷0, ·0, fremde Variable, unvollständig', async ({ labor }) => {
    expect(await schritt(labor, '3x=9', ['÷', '0'], ['x', '=', '3'])).toBe('E08');
    expect(await schritt(labor, '3x=9', ['·', '0'], ['0', '=', '0'])).toBe('E09');
    expect(await schritt(labor, 'x=4', ['T'], ['x', '+', 'y', '=', '4'])).toBe('E05');
    expect(await schritt(labor, '3x=9', ['÷', '3'], ['x', '=', 'Bruch'])).toBe('E03');
  });
});
