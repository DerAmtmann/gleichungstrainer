import { test, expect } from '../hilfen.js';

// Testausdrücke aus Masterprompt §29 und Testplan; virtuelle und physische Eingabe.
test.describe('A – Testausdrücke', () => {
  test('A01 3x−7=2x+5 virtuell', async ({ labor }) => {
    await labor.aktiviere('b');
    await labor.drücke('3', 'x', '−', '7', '=', '2', 'x', '+', '5');
    expect(await labor.latex('b')).toBe('3x-7=2x+5');
  });

  test('A02 (2x+3)/5 als Bruch virtuell, Nenner per Tap/Klick erreichen', async ({ labor, page }) => {
    await labor.aktiviere('c');
    await labor.drücke('Bruch', '2', 'x', '+', '3');
    const p = await labor.tiefsterPunkt('c');
    expect(p, 'Nennerposition über getElementInfo ermittelbar').not.toBeNull();
    if (labor.touch) await page.touchscreen.tap(p.x, p.y); else await page.mouse.click(p.x, p.y);
    await labor.drücke('5');
    expect(await labor.latex('c')).toBe('\\frac{2x+3}{5}');
  });

  test('A03 Bruch physisch: Zähler → Nenner mit Pfeiltaste, Struktur verlassen', async ({ labor, page }) => {
    await labor.aktiviere('c');
    await labor.drücke('Bruch');
    await page.keyboard.type('2x+3');
    await page.keyboard.press('ArrowRight');
    await page.keyboard.type('5');
    await page.keyboard.press('ArrowRight');
    await page.keyboard.type('=7');
    expect(await labor.latex('c')).toBe('\\frac{2x+3}{5}=7');
  });

  test('A04 −7/3 virtuell', async ({ labor, page }) => {
    await labor.aktiviere('c');
    await labor.drücke('−', 'Bruch', '7');
    const p = await labor.tiefsterPunkt('c');
    if (labor.touch) await page.touchscreen.tap(p.x, p.y); else await page.mouse.click(p.x, p.y);
    await labor.drücke('3');
    expect(await labor.latex('c')).toBe('-\\frac{7}{3}');
  });

  test('A05 2,5x−1,75 virtuell', async ({ labor }) => {
    await labor.aktiviere('c');
    await labor.drücke('2', ',', '5', 'x', '−', '1', ',', '7', '5');
    expect(await labor.latex('c')).toBe('2{,}5x-1{,}75');
  });

  test('A06 2,5x−1,75 physisch (Komma-Taste)', async ({ labor, page }) => {
    await labor.aktiviere('c');
    await page.keyboard.type('2,5x-1,75');
    expect(await labor.latex('c')).toBe('2{,}5x-1{,}75');
  });

  test('A06b physisches Komma: Dezimalkomma auch nach Variable/Klammer und am Anfang dokumentieren', async ({ labor, page }) => {
    const ergebnisse = {};
    for (const eingabe of ['0,5', ',5', 'x,5', '3,0']) {
      await labor.aktiviere('c');
      await page.keyboard.press('ControlOrMeta+a');
      await page.keyboard.press('Backspace');
      await page.keyboard.type(eingabe);
      ergebnisse[eingabe] = await labor.roh('c');
    }
    test.info().annotations.push({ type: 'Komma-Verhalten', description: JSON.stringify(ergebnisse) });
    expect(ergebnisse['0,5']).toBe('0{,}5');
    expect(ergebnisse['3,0']).toBe('3{,}0');
  });

  test('A07 −3(2x−5) virtuell', async ({ labor }) => {
    await labor.aktiviere('c');
    await labor.drücke('−', '3', '(', '2', 'x', '−', '5', ')');
    expect(await labor.latex('c')).toBe('-3(2x-5)');
  });

  test('A08 (2x−3)+(4x+7) virtuell', async ({ labor }) => {
    await labor.aktiviere('c');
    await labor.drücke('(', '2', 'x', '−', '3', ')', '+', '(', '4', 'x', '+', '7', ')');
    expect(await labor.latex('c')).toBe('(2x-3)+(4x+7)');
  });

  // Befund: MathLive verlässt den Exponenten nach EINER Ziffer automatisch (x^23 -> x^2·3).
  // Ein zusätzliches ArrowRight springt dann ggf. aus der umgebenden Struktur (z. B. Zähler -> Nenner).
  test('A09 x³−4x²+7 physisch (Potenzen, automatisches Verlassen des Exponenten)', async ({ labor, page }) => {
    await labor.aktiviere('c');
    await page.keyboard.type('x^3-4x^2+7');
    expect(await labor.latex('c')).toBe('x^3-4x^2+7');
  });

  test('A10 (x³−2x)/(x²+1) physisch mit / ', async ({ labor, page }) => {
    await labor.aktiviere('c');
    await page.keyboard.type('(x^3-2x)/(x^2+1)');
    const v = await labor.latex('c');
    test.info().annotations.push({ type: 'LaTeX', description: v });
    // MathLive (smartFence=false) behält die eingegebenen Klammern in Zähler und Nenner.
    expect(v).toMatch(/^\\frac\{\(?x\^3-2x\)?\}\{\(?x\^2\+1\)?\}$/);
  });

  test('A10b mehrstellige Exponenten: Verhalten von x^23 dokumentieren', async ({ labor, page }) => {
    await labor.aktiviere('c');
    await page.keyboard.type('x^23');
    const v = await labor.latex('c');
    test.info().annotations.push({ type: 'x^23 ergibt', description: v });
    expect(['x^23', 'x^{23}']).toContain(v);
  });

  test('A11 verschachtelter Bruch 1/(2/3) virtuell', async ({ labor, page }) => {
    await labor.aktiviere('c');
    await labor.drücke('Bruch', '1');
    let p = await labor.tiefsterPunkt('c');
    if (labor.touch) await page.touchscreen.tap(p.x, p.y); else await page.mouse.click(p.x, p.y);
    await labor.drücke('Bruch', '2');
    p = await labor.tiefsterPunkt('c');
    if (labor.touch) await page.touchscreen.tap(p.x, p.y); else await page.mouse.click(p.x, p.y);
    await labor.drücke('3');
    expect(await labor.latex('c')).toBe('\\frac{1}{\\frac{2}{3}}');
  });

  test('A12 Wurzel einfügen, bearbeiten, verlassen', async ({ labor, page }) => {
    await labor.aktiviere('c');
    await labor.drücke('Wurzel', 'x', '+', '1');
    await page.keyboard.press('ArrowRight');
    await labor.drücke('+', 'x');
    expect(await labor.latex('c')).toBe('\\sqrt{x+1}+x');
  });

  test('A13 Lösungsmengen ∅ und ℝ in Feld D', async ({ labor, page }) => {
    await labor.aktiviere('d');
    await labor.drücke('Leere Menge');
    expect(await labor.latex('d')).toBe('\\varnothing');
    await labor.drücke('Rücktaste', 'Reelle Zahlen');
    expect(await labor.latex('d')).toBe('\\mathbb{R}');
  });

  test('A14 Gleichung physisch 3x-7=2x+5', async ({ labor, page }) => {
    await labor.aktiviere('b');
    await page.keyboard.type('3x-7=2x+5');
    expect(await labor.latex('b')).toBe('3x-7=2x+5');
  });

  test('A15 physisch * → ·, / → Bruch', async ({ labor, page }) => {
    await labor.aktiviere('c');
    await page.keyboard.type('3*4');
    expect(await labor.latex('c')).toBe('3\\cdot4');
    await page.keyboard.type('+3/4');
    expect(await labor.latex('c')).toBe('3\\cdot4+\\frac{3}{4}');
  });

  test('A16 Wechsel virtuell/physisch innerhalb eines Ausdrucks', async ({ labor, page }) => {
    await labor.aktiviere('b');
    await page.keyboard.type('3');
    await labor.drücke('x');
    await page.keyboard.type('+');
    await labor.drücke('5', '=');
    await page.keyboard.type('11');
    expect(await labor.latex('b')).toBe('3x+5=11');
  });
});
