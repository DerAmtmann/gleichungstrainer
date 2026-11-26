// Übergabeprüfung: unveränderter Original-Prototyp 02_Entwicklung/MathLive-Test-ML-0.1.0.html
// Lädt MathLive 0.101.0 vom CDN jsdelivr (Internet erforderlich). Nur Smoke-Prüfung.
import { test, expect } from '@playwright/test';

const URL = '/02_Entwicklung/MathLive-Test-ML-0.1.0.html';

test('P01 Original ML-0.1.0 lädt MathLive vom CDN und ist bedienbar', async ({ page }, testInfo) => {
  const fehler = [];
  page.on('pageerror', (e) => fehler.push(String(e)));
  page.on('requestfailed', (r) => fehler.push(`requestfailed ${r.url()}`));
  await page.goto(URL);
  await expect(page.locator('#status')).toHaveText(/bereit/, { timeout: 30_000 });
  const v = await page.evaluate(() => customElements.get('math-field').version);
  testInfo.annotations.push({ type: 'MathLive-Version (tatsächlich)', description: v });
  expect(v).toBe('0.101.0');
  await expect(page.locator('.key')).toHaveCount(27);
  await page.locator('#b').click();
  for (const k of ['3', 'x', '+', '5', ',', '2']) await page.locator(`.key[aria-label="${k}"]`).click();
  expect(await page.evaluate(() => document.getElementById('b').value)).toBe('3x+5{,}2');
  await page.locator('.key[aria-label="Bruch"]').click();
  expect(await page.evaluate(() => document.getElementById('b').value)).toContain('\\frac');
  await testInfo.attach('fehler.json', { body: JSON.stringify(fehler, null, 2), contentType: 'application/json' });
  expect(fehler.filter((f) => !f.includes('favicon'))).toEqual([]);
});
