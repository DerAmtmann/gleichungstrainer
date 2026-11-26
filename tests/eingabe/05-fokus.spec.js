import { test, expect, REAKTION_MS } from '../hilfen.js';

test.describe('F – Fokus und Feldwechsel', () => {
  test('F01 Virtuelle Taste behält Fokus im Feld', async ({ labor }) => {
    await labor.aktiviere('b');
    await labor.drücke('3', 'x');
    expect(await labor.fokusId()).toBe('b');
    expect(await labor.hatFokus('b')).toBe(true);
  });

  test('F02 Wechsel A/B/C/D: Eingaben landen im jeweils aktiven Feld', async ({ labor }) => {
    await labor.aktiviere('a'); await labor.drücke('+', '5');
    await labor.aktiviere('b'); await labor.drücke('3', 'x', '=', '6');
    await labor.aktiviere('c'); await labor.drücke('y');
    await labor.aktiviere('d'); await labor.drücke('Leere Menge');
    expect(await labor.latex('a')).toBe('+5');
    expect(await labor.latex('b')).toBe('3x=6');
    expect(await labor.latex('c')).toBe('y');
    expect(await labor.latex('d')).toBe('\\varnothing');
  });

  test('F03 Rückkehr in ein Feld setzt Eingabe fort', async ({ labor, page }) => {
    await labor.aktiviere('a'); await labor.drücke('+', '5');
    await labor.aktiviere('b'); await labor.drücke('3');
    await labor.aktiviere('a');
    await page.keyboard.press('End');
    await labor.drücke('x');
    expect(await labor.latex('a')).toBe('+5x');
    expect(await labor.latex('b')).toBe('3');
  });

  test('F04 Tab wechselt zum nächsten Feld, physische Eingabe folgt', async ({ labor, page }) => {
    await labor.aktiviere('a');
    await page.keyboard.type('-6');
    await page.keyboard.press('Tab');
    await expect(page.locator('#active')).toHaveText('B');
    await page.keyboard.type('3x=9');
    expect(await labor.latex('a')).toBe('-6');
    expect(await labor.latex('b')).toBe('3x=9');
  });

  test('F05 Enter verändert den Inhalt nicht und erzeugt keinen Fehler', async ({ labor, page }) => {
    await labor.aktiviere('b');
    await page.keyboard.type('3x');
    let change = false;
    await page.exposeFunction('__change', () => { change = true; });
    await page.evaluate(() => document.getElementById('b').addEventListener('change', () => window.__change()));
    await page.keyboard.press('Enter');
    expect(await labor.latex('b')).toBe('3x');
    test.info().annotations.push({ type: 'change-Ereignis bei Enter', description: String(change) });
  });

  test('F06 Nach Klick außerhalb fügt Taste in zuletzt aktives Feld ein', async ({ labor, page }) => {
    await labor.aktiviere('c');
    await labor.drücke('4');
    await page.locator('h1').click();
    await labor.drücke('2');
    expect(await labor.latex('c')).toBe('42');
    await expect.poll(() => labor.fokusId(), { timeout: 2000 }).toBe('c');
  });

  // F07: Sofortige physische Eingabe ohne Pause nach Feldwechsel (z. B. schnelles Tippen,
  // Bedienung mit zwei Händen). Erwartung: Zeichen landen im NEU gewählten Feld, nie im alten.
  for (const pause of [0, 50, 100]) {
    test(`F07 Sofortige Eingabe ${pause} ms nach Feldwechsel landet im neuen Feld`, async ({ labor, page }) => {
      const touch = labor.touch;
      const klick = async (id) => { const f = labor.feld(id); if (touch) await f.tap(); else await f.click(); };
      await labor.aktiviere('a');
      await page.keyboard.type('+2');
      let falsch = 0, verloren = 0;
      const N = 5;
      for (let i = 0; i < N; i++) {
        const ziel = i % 2 ? 'a' : 'c';
        const vorher = { a: await labor.roh('a'), c: await labor.roh('c') };
        await klick(ziel);
        if (pause) await page.waitForTimeout(pause);
        await page.keyboard.type('7');
        await page.waitForTimeout(REAKTION_MS);
        const nachher = { a: await labor.roh('a'), c: await labor.roh('c') };
        const anderes = ziel === 'a' ? 'c' : 'a';
        if (nachher[anderes] !== vorher[anderes]) falsch++;
        else if (nachher[ziel] === vorher[ziel]) verloren++;
      }
      test.info().annotations.push({ type: 'Ergebnis', description: `${N} Wechsel: ${falsch}× im falschen Feld, ${verloren}× verloren` });
      expect({ falsch, verloren }).toEqual({ falsch: 0, verloren: 0 });
    });
  }

  test('F08 Erstfokus nach Laden: sofortige Eingabe landet im angeklickten Feld', async ({ labor, page }) => {
    const f = labor.feld('c');
    if (labor.touch) await f.tap(); else await f.click();
    await page.keyboard.type('123');
    await page.waitForTimeout(REAKTION_MS);
    expect({ b: await labor.roh('b'), c: await labor.roh('c') }).toEqual({ b: '', c: '123' });
  });
});
