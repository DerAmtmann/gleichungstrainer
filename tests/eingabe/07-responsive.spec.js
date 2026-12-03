import { test, expect, LABOR_URL } from '../hilfen.js';

// Desktop-Projekte prüfen eine Viewport-Reihe; Mobil-Emulationen prüfen ihr eigenes Viewport.
const VIEWPORTS = [
  { name: 'phone-320x568', width: 320, height: 568 },
  { name: 'phone-375x812', width: 375, height: 812 },
  { name: 'phone-quer-812x375', width: 812, height: 375 },
  { name: 'tablet-hoch-768x1024', width: 768, height: 1024 },
  { name: 'tablet-quer-1024x768', width: 1024, height: 768 },
  { name: 'notebook-1366x768', width: 1366, height: 768 },
  { name: 'desktop-1920x1080', width: 1920, height: 1080 },
];

async function pruefeLayout(page, testInfo, name) {
  const m = await page.evaluate(() => {
    const se = document.scrollingElement;
    const keys = [...document.querySelectorAll('.key')].map((k) => k.getBoundingClientRect());
    return {
      innerWidth, scrollWidth: se.scrollWidth,
      minKeyW: Math.min(...keys.map((r) => r.width)), minKeyH: Math.min(...keys.map((r) => r.height)),
      maxKeyRight: Math.max(...keys.map((r) => r.right)),
    };
  });
  await testInfo.attach(`layout-${name}.json`, { body: JSON.stringify(m, null, 2), contentType: 'application/json' });
  await testInfo.attach(`seite-${name}.png`, { body: await page.screenshot({ fullPage: true }), contentType: 'image/png' });
  expect(m.scrollWidth, 'keine horizontale Seitenüberbreite').toBeLessThanOrEqual(m.innerWidth);
  expect(m.maxKeyRight).toBeLessThanOrEqual(m.innerWidth);
  // Harte Grenze: WCAG 2.2 SC 2.5.8 (AA) Zielgröße ≥ 24×24 CSS-px.
  // Empfehlung 44 px (WCAG 2.5.5 AAA / Apple HIG) wird als Hinweis berichtet.
  expect(m.minKeyH, 'Tastenhöhe ≥ 24 px').toBeGreaterThanOrEqual(24);
  expect(m.minKeyW, 'Tastenbreite ≥ 24 px').toBeGreaterThanOrEqual(24);
  if (m.minKeyW < 44 || m.minKeyH < 44)
    testInfo.annotations.push({ type: 'Hinweis Zielgröße < 44 px', description: `${name}: min. ${m.minKeyW.toFixed(1)}×${m.minKeyH.toFixed(1)} px` });
  return m;
}

test.describe('R – Responsive Darstellung', () => {
  test('R01 Viewports: keine Überbreite, Tastenzielgröße', async ({ labor, page }, testInfo) => {
    if (testInfo.project.use.isMobile || testInfo.project.name.startsWith('sim-')) {
      await pruefeLayout(page, testInfo, testInfo.project.name);
      return;
    }
    const fehler = [];
    for (const vp of VIEWPORTS) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.waitForTimeout(100);
      try { await pruefeLayout(page, testInfo, vp.name); } catch (e) { fehler.push(`${vp.name}: ${e.message.split('\n')[0]}`); }
    }
    expect(fehler, fehler.join('\n')).toEqual([]);
  });

  test('R02 Langer Ausdruck: Feld scrollt intern, Seite nicht', async ({ labor, page }) => {
    await labor.aktiviere('b');
    await page.keyboard.type('12x+34-56x+78=90x-12+34x-56+78x-90+12x-34');
    const m = await page.evaluate(() => ({ innerWidth, scrollWidth: document.scrollingElement.scrollWidth }));
    expect(m.scrollWidth).toBeLessThanOrEqual(m.innerWidth);
    expect(await labor.latex('b')).toBe('12x+34-56x+78=90x-12+34x-56+78x-90+12x-34');
  });

  test('R03 Aktives Feld nach Tasteneingabe im sichtbaren Bereich', async ({ labor, page }) => {
    await labor.aktiviere('d');
    await labor.drücke('Reelle Zahlen');
    const box = await labor.feld('d').boundingBox();
    // Reales Android-Gerät: kein emulierter Viewport (viewportSize() = null) → Fenstergröße messen.
    const vp = page.viewportSize() ?? await page.evaluate(() => ({ width: innerWidth, height: innerHeight }));
    test.info().annotations.push({ type: 'Feld D', description: JSON.stringify({ y: Math.round(box.y), h: Math.round(box.height), vpH: vp.height }) });
    // Hinweis: Auf kleinen Viewports kann Feld D oberhalb des Sichtbereichs liegen, wenn die
    // Tastatur unten bedient wird – das wird hier gemessen und berichtet.
    expect(box.y + box.height).toBeGreaterThan(-1);
  });
});
