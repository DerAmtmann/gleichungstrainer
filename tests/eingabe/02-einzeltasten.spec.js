import { test, expect } from '../hilfen.js';

// Erwartetes LaTeX nach Betätigung jeder einzelnen Taste in einem leeren Feld C.
const P = '\\placeholder{}';
const ERWARTUNG = [
  ['7', '7'], ['8', '8'], ['9', '9'], ['4', '4'], ['5', '5'], ['6', '6'],
  ['1', '1'], ['2', '2'], ['3', '3'], ['0', '0'],
  ['+', '+'], ['−', '-'], ['·', '\\cdot'], ['÷', '\\div'],
  ['(', '('], [')', ')'],
  ['Bruch', `\\frac{${P}}{${P}}`], ['Wurzel', `\\sqrt{${P}}`],
  ['x', 'x'], ['y', 'y'], ['z', 'z'], ['T', 'T'],
  ['Reelle Zahlen', '\\mathbb{R}'], ['Leere Menge', '\\varnothing'], ['=', '='],
];

test.describe('K – jede Taste einzeln (echter Klick/Tap)', () => {
  for (const [taste, latex] of ERWARTUNG) {
    test(`K-${taste}`, async ({ labor }) => {
      await labor.aktiviere('c');
      await labor.drücke(taste);
      expect(await labor.latex('c')).toBe(latex);
      expect(await labor.fokusId()).toBe('c');
    });
  }

  test('K-Komma nach Ziffer ergibt Dezimalkomma {,}', async ({ labor }) => {
    await labor.aktiviere('c');
    await labor.drücke('3', ',', '5');
    expect(await labor.latex('c')).toBe('3{,}5');
  });

  test('K-Rücktaste löscht rückwärts, auch bei leerem Feld fehlerfrei', async ({ labor }) => {
    await labor.aktiviere('c');
    await labor.drücke('1', '2');
    await labor.drücke('Rücktaste');
    expect(await labor.latex('c')).toBe('1');
    await labor.drücke('Rücktaste', 'Rücktaste', 'Rücktaste');
    expect(await labor.latex('c')).toBe('');
  });

  test('K-Bruchserialisierung: MathLive liefert einstellige Brüche ggf. kompakt (Schnittstellenbefund)', async ({ labor, page }) => {
    await labor.aktiviere('c');
    await labor.drücke('Bruch', '7');
    await page.keyboard.press('ArrowRight');
    await labor.drücke('3');
    const roh = await labor.roh('c');
    test.info().annotations.push({ type: 'value (roh)', description: roh });
    expect(['\\frac73', '\\frac{7}{3}']).toContain(roh);
  });

  test('K-Leere-Menge zeigt ∅ und fügt kein Blitzsymbol ein', async ({ labor }) => {
    await labor.aktiviere('d');
    await labor.drücke('Leere Menge');
    const v = await labor.latex('d');
    expect(v).not.toContain('⚡');
    expect(v).toMatch(/\\(varnothing|emptyset)/);
  });
});
