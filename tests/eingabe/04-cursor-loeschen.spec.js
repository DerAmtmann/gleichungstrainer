import { test, expect } from '../hilfen.js';

test.describe('C – Cursor, Navigation, Löschen, Auswahl', () => {
  test('C01 Einfügen in der Mitte nach Pfeil links', async ({ labor, page }) => {
    await labor.aktiviere('c');
    await page.keyboard.type('3x+5');
    await page.keyboard.press('ArrowLeft');
    await page.keyboard.press('ArrowLeft');
    await page.keyboard.type('7');
    expect(await labor.latex('c')).toBe('3x7+5');
  });

  test('C02 Pos1/Home setzt Cursor an den Anfang', async ({ labor, page }) => {
    await labor.aktiviere('c');
    await page.keyboard.type('3x+5');
    await page.keyboard.press('Home');
    await page.keyboard.type('-');
    expect(await labor.latex('c')).toBe('-3x+5');
  });

  test('C03 Rücktaste physisch einzeln und wiederholt bis leer', async ({ labor, page }) => {
    await labor.aktiviere('c');
    await page.keyboard.type('3x+5');
    await page.keyboard.press('Backspace');
    expect(await labor.latex('c')).toBe('3x+');
    for (let i = 0; i < 5; i++) await page.keyboard.press('Backspace');
    expect(await labor.latex('c')).toBe('');
  });

  test('C04 Entf löscht vorwärts', async ({ labor, page }) => {
    await labor.aktiviere('c');
    await page.keyboard.type('3x+5');
    await page.keyboard.press('Home');
    await page.keyboard.press('Delete');
    expect(await labor.latex('c')).toBe('x+5');
  });

  test('C05 Rücktaste im Nenner löscht nur dort', async ({ labor, page }) => {
    await labor.aktiviere('c');
    await labor.drücke('Bruch');
    await page.keyboard.type('12');
    await page.keyboard.press('ArrowRight');
    await page.keyboard.type('57');
    await page.keyboard.press('Backspace');
    expect(await labor.latex('c')).toBe('\\frac{12}{5}');
  });

  test('C06 Bruchstruktur vollständig löschen (virtuelle Rücktaste, begrenzte Anzahl)', async ({ labor, page }) => {
    await labor.aktiviere('c');
    await labor.drücke('Bruch', '1');
    await page.keyboard.press('ArrowRight');
    await labor.drücke('2');
    await page.keyboard.press('ArrowRight');
    expect(await labor.latex('c')).toBe('\\frac{1}{2}');
    let n = 0;
    while ((await labor.latex('c')) !== '' && n < 10) { await labor.drücke('Rücktaste'); n++; }
    test.info().annotations.push({ type: 'Rücktasten bis leer', description: String(n) });
    expect(await labor.latex('c')).toBe('');
    expect(n).toBeLessThanOrEqual(6);
  });

  test('C07 Auswahl mit Umschalt+Pfeil und Löschen', async ({ labor, page }) => {
    await labor.aktiviere('c');
    await page.keyboard.type('3x+5');
    await page.keyboard.press('Shift+ArrowLeft');
    await page.keyboard.press('Shift+ArrowLeft');
    await page.keyboard.press('Backspace');
    expect(await labor.latex('c')).toBe('3x');
  });

  test('C08 Alles auswählen und überschreiben', async ({ labor, page }) => {
    await labor.aktiviere('c');
    await page.keyboard.type('3x+5');
    await page.keyboard.press('ControlOrMeta+a');
    await page.keyboard.type('9');
    expect(await labor.latex('c')).toBe('9');
  });

  test('C09 Virtuelle Taste ersetzt markierte Auswahl', async ({ labor, page }) => {
    await labor.aktiviere('c');
    await page.keyboard.type('3x+5');
    await page.keyboard.press('Shift+Home');
    await labor.drücke('7');
    expect(await labor.latex('c')).toBe('7');
  });

  test('C10 Virtuelle Taste nutzt aktuelle Cursorposition', async ({ labor, page }) => {
    await labor.aktiviere('c');
    await page.keyboard.type('35');
    await page.keyboard.press('ArrowLeft');
    await labor.drücke('x');
    expect(await labor.latex('c')).toBe('3x5');
  });

  test('C11 Virtuelle Rücktaste in der Mitte', async ({ labor, page }) => {
    await labor.aktiviere('c');
    await page.keyboard.type('123');
    await page.keyboard.press('ArrowLeft');
    await labor.drücke('Rücktaste');
    expect(await labor.latex('c')).toBe('13');
  });

  test('C12 Pfeilnavigation durch Bruch: hinein, Nenner, hinaus, zurück', async ({ labor, page }) => {
    await labor.aktiviere('c');
    await labor.drücke('Bruch', '1');
    await page.keyboard.press('ArrowRight');
    await page.keyboard.type('2');
    await page.keyboard.press('ArrowRight');
    await page.keyboard.type('+3');
    expect(await labor.latex('c')).toBe('\\frac{1}{2}+3');
    // zurück in den Nenner: +3 überspringen (2 Schritte), dann in den Bruch
    for (let i = 0; i < 3; i++) await page.keyboard.press('ArrowLeft');
    await page.keyboard.type('0');
    test.info().annotations.push({ type: 'LaTeX nach Rücknavigation', description: await labor.latex('c') });
    expect(await labor.latex('c')).toMatch(/^\\frac\{1\}\{2?02?\}\+3$/);
  });

  test('C13 Cursor per Klick/Tap positionieren', async ({ labor, page }) => {
    await labor.aktiviere('c');
    await page.keyboard.type('12345');
    // Begrenzungsrechteck des Atoms "2" über die öffentliche API getElementInfo
    const r = await page.evaluate(() => {
      const mf = document.getElementById('c');
      for (let o = 0; o <= 6; o++) {
        const i = mf.getElementInfo(o);
        if (i?.latex === '2' && i.bounds) return { x: i.bounds.right - 1, y: i.bounds.y + i.bounds.height / 2 };
      }
      return null;
    });
    expect(r, 'Atom "2" lokalisierbar').not.toBeNull();
    if (labor.touch) await page.touchscreen.tap(r.x, r.y); else await page.mouse.click(r.x, r.y);
    await page.keyboard.type('9');
    expect(await labor.latex('c')).toBe('129345');
  });
});
