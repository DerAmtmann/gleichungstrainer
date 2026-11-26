import { test, expect, LABOR_URL } from '../hilfen.js';

test.describe('D – Diagnosebereich und Ladefehler', () => {
  test('D01 Testausdruck laden, LaTeX-Anzeige, Feld leeren, alle leeren', async ({ labor, page }) => {
    await labor.aktiviere('b');
    await page.locator('#sample').selectOption('0');
    await page.locator('#load').click();
    expect(await labor.latex('b')).toBe('\\frac{3x+2}{5}=7');
    await expect(page.locator('#latex')).toHaveText('\\frac{3x+2}{5}=7');
    await page.locator('#clear').click();
    expect(await labor.latex('b')).toBe('');
    await labor.aktiviere('a'); await labor.drücke('5');
    await labor.aktiviere('c'); await labor.drücke('7');
    await page.locator('#reset').click();
    for (const id of ['a', 'b', 'c', 'd']) expect(await labor.latex(id)).toBe('');
  });

  test('D02 Alle sechs Testausdrücke sind ladbar und werden unverändert gelesen', async ({ labor, page }) => {
    const erwartet = ['\\frac{3x+2}{5}=7', '\\frac{1}{\\frac{2}{3}}', '\\sqrt{x+1}+x^2', '2{,}75x=5{,}5', '\\varnothing', '\\mathbb{R}'];
    await labor.aktiviere('c');
    for (let i = 0; i < erwartet.length; i++) {
      await page.locator('#sample').selectOption(String(i));
      await page.locator('#load').click();
      expect(await labor.latex('c')).toBe(erwartet[i]);
    }
  });

  test('D03 Diagnose kopieren', async ({ labor, page, browserName, mlVersion }) => {
    if (browserName === 'chromium') await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
    await labor.aktiviere('b'); await labor.drücke('3', 'x');
    await page.locator('#copy').click();
    await expect(page.locator('#log')).toContainText(/Diagnose kopiert|Kopieren fehlgeschlagen/);
    const log = await page.locator('#log').textContent();
    test.info().annotations.push({ type: 'Kopierergebnis', description: log.split('\n')[0] });
    if (browserName === 'chromium') {
      const clip = await page.evaluate(() => navigator.clipboard.readText());
      expect(clip).toContain(`MathLive ${mlVersion}`);
      expect(clip).toContain('B: 3x');
    }
  });

  test('D04 Ereignisprotokoll zeichnet Tasten und Fokus auf', async ({ labor, page }) => {
    await labor.aktiviere('a');
    await labor.drücke('7');
    await expect(page.locator('#log')).toContainText('Taste 7');
    await expect(page.locator('#log')).toContainText('Fokus A');
  });

  test('D05 Kontrollierter Ladeausfall: verständliche Meldung, Tasten gesperrt', async ({ page }) => {
    await page.route('**/vendor/mathlive/**', (r) => r.abort());
    await page.goto(LABOR_URL);
    await expect(page.locator('#status')).toHaveText(/konnte nicht geladen werden/, { timeout: 20_000 });
    await expect(page.locator('.key:enabled')).toHaveCount(0);
    await expect(page.locator('#log')).toContainText('Skript nicht ladbar');
  });

  test('D06 Unbekannte Version wird abgewiesen', async ({ page }) => {
    await page.goto(`${LABOR_URL}?ml=9.9.9`);
    await expect(page.locator('#status')).toHaveText(/konnte nicht geladen werden/);
    await expect(page.locator('#log')).toContainText('Unbekannte MathLive-Version');
  });
});
