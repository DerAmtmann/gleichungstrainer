// Baukasten – Browserprüfung (Vorgabe §24): Die Module aus src/baukasten/ arbeiten ohne den linearen
// Gleichungstrainer zusammen, die Tastatur nimmt eine fremde Belegung an. Prüfseite: beispiel.html.
import { test, expect } from '@playwright/test';

const SEITE = '/tests/baukasten-browser/beispiel.html';

test.describe('BK – Baukasten im Browser', () => {
  let fehler;
  test.beforeEach(async ({ page }) => {
    fehler = [];
    page.on('pageerror', (e) => fehler.push(String(e)));
    page.on('console', (m) => { if (m.type() === 'error') fehler.push(m.text()); });
    await page.goto(SEITE);
    await expect(page.locator('html[data-bereit="1"]')).toHaveCount(1, { timeout: 15_000 });
  });
  test.afterEach(async ({}, testInfo) => {
    // Bekannte Umgebungsgrenze wie in tests/oberflaeche/fixture.js: Playwright-WebKit unter Windows ohne AudioContext
    const umgebung = testInfo.project.use.defaultBrowserType === 'webkit' && process.platform === 'win32';
    expect(fehler.filter((f) => !(umgebung && /AudioContext/.test(f))), 'keine Seiten- oder Konsolenfehler').toEqual([]);
  });

  const tippe = async (page, name, touch) => {
    const t = page.locator(`#tastatur button[aria-label="${name}"]`);
    if (touch) await t.tap(); else await t.click();
  };

  test('BK01 Tastatur baut die fremde Belegung (9 Tasten, zwei Blöcke, Originaloptik)', async ({ page }) => {
    await expect(page.locator('#tastatur .calc-keypad > .number-pad > button.mathkey')).toHaveCount(4);
    await expect(page.locator('#tastatur .calc-keypad > .operator-pad > button.mathkey')).toHaveCount(5);
    await expect(page.locator('#tastatur button[aria-label="Quadrat"]')).toBeVisible();
  });

  test('BK02 Tasten schreiben über MathLive ins Feld, Rücktaste löscht, Sondertaste meldet sich beim Trainer', async ({ page }, testInfo) => {
    const touch = !!testInfo.project.use.hasTouch;
    const feld = page.locator('#eingabe');
    if (touch) await feld.tap(); else await feld.click();
    await page.waitForTimeout(150);
    for (const n of ['a', 'Quadrat']) await tippe(page, n, touch);
    await page.keyboard.press('ArrowRight'); // aus dem Exponenten heraus (MathLive-Standardbedienung)
    for (const n of ['plus', '2', '3', 'Rücktaste']) await tippe(page, n, touch);
    await expect.poll(() => page.evaluate(() => baukastenTest.wert())).toBe('a^2+2');
    await tippe(page, 'fertig', touch);
    expect(await page.evaluate(() => baukastenTest.sonderAufrufe)).toEqual(['fertig']);
  });

  test('BK03 Darstellung, Einlesen und exakte Arithmetik ohne Trainermodule', async ({ page }) => {
    await expect(page.locator('#aufgabe .formel-huelle[role="img"]')).toHaveAttribute('aria-label', /4 durch 6 plus a hoch 2|4 durch 6/);
    expect(await page.evaluate(() => baukastenTest.summe())).toBe('1');
    const baum = await page.evaluate(() => baukastenTest.baum('\\frac{4}{6}+a'));
    expect(JSON.stringify(baum)).toContain('bruch');
  });

  test('BK04 Belohnung des Originals erscheint einmal je Kennung', async ({ page }) => {
    await page.evaluate(() => { baukastenTest.zeige('A'); baukastenTest.zeige('A'); });
    await expect(page.locator('#successReward .reward-figure')).toBeVisible();
    expect(await page.evaluate(() => baukastenTest.anzahl())).toBe(1);
  });
});
