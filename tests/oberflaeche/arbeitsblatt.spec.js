// 1.3.0 Arbeitsblatt zum Ausdrucken (Wunsch des Auftraggebers 2026-12-05). Der Druckdialog des Browsers lässt
// sich nicht fernbedienen: window.print wird im Test nur gezählt; das PDF erzeugt Chromium selbst (page.pdf)
// aus genau der Druckansicht, die der Druckdialog verwendet.
import { test, expect } from './fixture.js';
import { erstelleArbeitsblatt } from '../../src/arbeitsblatt/arbeitsblatt.js';

const zaehleDrucken = (page) => page.evaluate(() => { window.__drucke = 0; window.print = () => { window.__drucke++; }; });
const box = (loc) => loc.evaluate((e) => { const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, b: r.bottom, r: r.right }; });

test.describe('AB – Arbeitsblatt', () => {
  test('AB01 Knopfzeile: Arbeitsblatt-Knopf allein in der Zeile über Level 1 … 5 und „Neue Aufgabe“', async ({ trainer: t, page }) => {
    for (const breite of [1280, 620, 390]) {
      await page.setViewportSize({ width: breite, height: 900 });
      const [l1, l2, l5, neu, ab] = await Promise.all(['.lvl[data-level="1"]', '.lvl[data-level="2"]', '.lvl[data-level="5"]', '#newTask', '#arbeitsblatt'].map((s) => box(page.locator(s))));
      const spalte = Math.round(l2.x - l1.r); // Original: 8 px, bis 650 px Breite 6 px
      expect(spalte).toBe(breite > 650 ? 8 : 6);
      // Abstände über und unter der Knopfleiste wie in 1.2.6 (gemessen: 18 und 16 px)
      const rand = await page.evaluate(() => { const t = document.querySelector('.toolbar'), k = [...t.querySelectorAll('button')].map((x) => x.getBoundingClientRect());
        return [Math.round(k[0].top - t.previousElementSibling.getBoundingClientRect().bottom), Math.round(document.querySelector('.sheet').getBoundingClientRect().top - Math.max(...k.map((x) => x.bottom)))]; });
      expect(rand, `${breite}px: Abstand über/unter der Leiste`).toEqual([18, 16]);
      // „Neue Aufgabe“ wie bisher rechts neben „Level 5“ (bei 390 px brechen die Knöpfe wie in 1.2.6 um)
      if (breite >= 620) { expect(neu.x, `${breite}px: rechts neben Level 5`).toBeGreaterThan(l5.r); expect(Math.abs(neu.y - l5.y)).toBeLessThan(1); }
      // Arbeitsblatt-Knopf allein in der Zeile über den Leveln, links bündig mit Level 1
      expect(Math.abs(ab.x - l1.x), `${breite}px: links bündig mit Level 1`).toBeLessThan(1);
      expect(Math.round(l1.y - ab.b), `${breite}px: Zeilenabstand wie zwischen den Knöpfen`).toBe(spalte);
      const nachbarn = await page.locator('.toolbar button:not(#arbeitsblatt)').evaluateAll((k, y) => k.filter((x) => Math.abs(x.getBoundingClientRect().y - y) < 1).length, ab.y);
      expect(nachbarn, `${breite}px: allein in der Zeile`).toBe(0);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${breite}px: keine Überbreite`).toBe(true);
    }
    await expect(page.locator('#arbeitsblatt')).toHaveText('Erzeuge 20 Aufgaben im gewählten Level mit Lösungen als PDF-Datei');
    // gleiche Optik wie „Neue Aufgabe“ (Originalknopf)
    const stil = (s) => page.locator(s).evaluate((e) => { const c = getComputedStyle(e); return [c.borderRadius, c.borderColor, c.backgroundColor, c.padding, c.fontSize]; });
    expect(await stil('#arbeitsblatt')).toEqual(await stil('#newTask'));
    expect(t.fehler).toEqual([]);
  });

  test('AB02 Klick: 20 Gleichungen (a)–(t) des gewählten Levels, Lösungen stimmen, danach wieder der Trainer', async ({ trainer: t, page }) => {
    await zaehleDrucken(page);
    await t.klick(page.locator('.lvl[data-level="3"]'));
    const titel = await page.title();
    await t.klick(page.locator('#arbeitsblatt'));
    await expect.poll(() => page.evaluate(() => window.__drucke)).toBe(1);
    const blatt = page.locator('#druckblatt');
    await expect(blatt.locator('h1')).toHaveText('Lineare Gleichungen – Level 3');
    await expect(blatt.locator('.druck-titel p')).toHaveText('Löse die Gleichungen. Die Lösungen stehen kopfüber unten auf dem Blatt.');
    // nach Ansicht des Auftraggebers: kein Logo, keine Namens-/Datumszeile, kein Strich unter dem Kopf;
    // Marken (a) … (t) so groß wie der Arbeitsauftrag
    await expect(blatt.locator('.druck-logo, .druck-name, img')).toHaveCount(0);
    expect(await blatt.locator('.druck-kopf').evaluate((e) => getComputedStyle(e).borderBottomStyle)).toBe('none');
    const groesse = (s) => blatt.locator(s).first().evaluate((e) => getComputedStyle(e).fontSize);
    expect(await groesse('.druck-aufgaben .druck-marke')).toBe(await groesse('.druck-titel p'));
    expect(await page.title()).toBe('Lineare Gleichungen Level 3 – mathe-abc.de'); // Vorschlag für den Dateinamen
    const marken = (s) => blatt.locator(`${s} .druck-marke`).allTextContents();
    const abc = [...'abcdefghijklmnopqrst'].map((c) => `(${c})`);
    expect(await marken('.druck-aufgaben')).toEqual(abc);
    expect(await marken('.druck-loesungen')).toEqual(abc);
    // Inhalt = Arbeitsblatt aus derselben Blattnummer; dessen Lösungen prüft der Node-Test AW02 gegen den Kern
    const erwartet = erstelleArbeitsblatt(3, { seed: Number(await blatt.getAttribute('data-seed')) });
    const werte = (s) => blatt.locator(`${s} math-field`).evaluateAll((f) => f.map((x) => x.value));
    expect(await werte('.druck-aufgaben')).toEqual(erwartet.aufgaben.map((a) => a.latex));
    expect(await werte('.druck-loesungen')).toEqual(erwartet.aufgaben.map((a) => a.loesung));
    // Lösungen kopfüber (Drehung um 180°)
    expect(await blatt.locator('.druck-loesungen').evaluate((e) => getComputedStyle(e).transform)).toMatch(/^matrix\(-1, .*-1, 0, 0\)$/);
    // Am Bildschirm unsichtbar; nach dem Drucken ist die Seite wieder der Trainer
    expect(await blatt.evaluate((e) => getComputedStyle(e).visibility)).toBe('hidden');
    await page.evaluate(() => window.dispatchEvent(new Event('afterprint')));
    expect(await page.evaluate(() => document.body.classList.contains('druckt'))).toBe(false);
    expect(await page.title()).toBe(titel);
    expect((await t.zustand()).level).toBe(3);
    expect(t.fehler).toEqual([]);
  });

  test('AB03 PDF: genau eine A4-Seite je Level, Aufgaben oben, Lösungen unten ohne Überlappung', async ({ trainer: t, page, browserName }, info) => {
    test.skip(browserName !== 'chromium' || !!info.project.use.isMobile, 'PDF-Erzeugung (page.pdf) gibt es nur in Chromium (Desktop)');
    test.setTimeout(120_000);
    await zaehleDrucken(page);
    for (const level of [1, 2, 3, 4, 5]) for (let n = 0; n < 3; n++) {
      await t.klick(page.locator(`.lvl[data-level="${level}"]`));
      await t.klick(page.locator('#arbeitsblatt'));
      await expect.poll(() => page.evaluate(() => window.__drucke)).toBe(level * 3 - 2 + n);
      await page.emulateMedia({ media: 'print' });
      const m = await page.evaluate(() => {
        const r = (s) => document.querySelector(s).getBoundingClientRect();
        const aufg = [...document.querySelectorAll('.druck-aufgaben li')].map((li) => li.getBoundingClientRect());
        const breit = Math.max(...[...document.querySelectorAll('#druckblatt math-field')].map((f) => f.getBoundingClientRect().right));
        return { unten: aufg.at(-1).bottom, loes: r('.druck-loesungen').top, fuss: r('.druck-loesungen').bottom, blatt: r('#druckblatt').bottom, rechts: r('#druckblatt').right, breit,
          sichtbar: [...document.body.children].filter((e) => getComputedStyle(e).display !== 'none').map((e) => e.id || e.tagName) };
      });
      expect(m.sichtbar.filter((x) => x !== 'SCRIPT')).toEqual(['druckblatt']);
      expect(m.unten, `Level ${level}: Aufgaben enden vor den Lösungen`).toBeLessThan(m.loes);
      expect(m.fuss, `Level ${level}: alles auf dem Blatt`).toBeLessThanOrEqual(m.blatt + 0.5);
      expect(m.breit, `Level ${level}: keine Formel über den Rand`).toBeLessThanOrEqual(m.rechts + 0.5);
      const pdf = await page.pdf({ preferCSSPageSize: true, printBackground: true });
      const seiten = (pdf.toString('latin1').match(/\/Type\s*\/Page[^s]/g) ?? []).length;
      expect(seiten, `Level ${level}: genau eine Seite`).toBe(1);
      if (n === 0) {
        await info.attach(`arbeitsblatt-level-${level}.pdf`, { body: pdf, contentType: 'application/pdf' });
        await page.setViewportSize({ width: 794, height: 1123 });
        await info.attach(`arbeitsblatt-level-${level}.png`, { body: await page.screenshot({ fullPage: true }), contentType: 'image/png' });
        await page.setViewportSize({ width: 1280, height: 720 });
      }
      await page.emulateMedia({ media: 'screen' });
      await page.evaluate(() => window.dispatchEvent(new Event('afterprint')));
    }
    expect(t.fehler).toEqual([]);
  });
});
