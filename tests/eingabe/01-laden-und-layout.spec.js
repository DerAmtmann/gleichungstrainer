import { test, expect } from '../hilfen.js';

test.describe('L – Laden, Version, Tastaturlayout', () => {
  test('L01 MathLive lädt lokal in der festgelegten Version', async ({ labor, page, mlVersion }) => {
    await expect(page.locator('#version')).toHaveText(`${mlVersion} (festgelegt)`);
    const v = await page.evaluate(() => customElements.get('math-field').version);
    expect(v).toBe(mlVersion);
    await expect(page.locator('math-field')).toHaveCount(4);
  });

  test('L02 Tastatur: 27 Tasten in Screenshot-Reihenfolge, alle aktiv', async ({ labor, page }) => {
    const links = await page.locator('#left .key').evaluateAll((b) => b.map((x) => x.getAttribute('aria-label')));
    const rechts = await page.locator('#right .key').evaluateAll((b) => b.map((x) => x.getAttribute('aria-label')));
    expect(links).toEqual(['7', '8', '9', '4', '5', '6', '1', '2', '3', 'Rücktaste', '0', ',']);
    expect(rechts).toEqual(['+', '−', '·', '÷', '(', ')', 'Bruch', 'Wurzel', 'x', 'y', 'z', 'T', 'Reelle Zahlen', 'Leere Menge', '=']);
    expect(links.length + rechts.length).toBe(27);
    await expect(page.locator('.key:disabled')).toHaveCount(0);
    // Keine Taste für gemischte Zahlen (Nutzerentscheidung)
    await expect(page.locator('.key[aria-label*="emischt"]')).toHaveCount(0);
  });

  test('L03 Gleichheitszeichen-Taste hat doppelte Breite', async ({ labor }) => {
    const eq = await labor.taste('=').boundingBox();
    const r = await labor.taste('Reelle Zahlen').boundingBox();
    expect(Math.abs(eq.width - 2 * r.width)).toBeLessThanOrEqual(3);
    expect(Math.abs(eq.y - r.y)).toBeLessThanOrEqual(1); // gleiche Zeile
  });

  test('L04 MathLive-eigene virtuelle Tastatur bleibt verborgen', async ({ labor, page }) => {
    await labor.aktiviere('b');
    await labor.drücke('3');
    const sichtbar = await page.evaluate(() => window.mathVirtualKeyboard?.visible ?? null);
    expect(sichtbar).toBe(false);
  });
});
