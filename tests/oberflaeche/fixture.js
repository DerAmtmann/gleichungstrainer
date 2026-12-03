// Gemeinsame Testumgebung der Oberflächentests (Phase 10, ausgelagert in Phase 11): echte Klicks/Tipps,
// Lesen über öffentliche MathLive-API und das DOM der Trainerseite, Prüfung auf Konsolenfehler.
import { expect } from '@playwright/test';
// Bei PW_ANDROID=1 ist der Browserkontext das echte Chrome eines Android-Geräts (tests/hilfen.js)
import { basis as base } from '../hilfen.js';


export const test = base.extend({
  // Phase 12: dieselben Tests laufen gegen die Entwicklungsfassung (/trainer/) und die gebündelte Fassung (/dist/)
  trainerPfad: ['/trainer/', { option: true }],
  trainer: async ({ page, trainerPfad }, use, testInfo) => {
    const fehler = [];
    page.on('pageerror', (e) => fehler.push(String(e)));
    // Chrome für Android fragt jede Seite automatisch nach /favicon.ico; der Trainer hat (wie das Original)
    // kein Seitensymbol. Nur DIESE 404-Meldung wird ausgenommen (Phase 5, echtes Galaxy S10).
    page.on('console', (m) => { if (m.type() === 'error' && !m.location().url.endsWith('/favicon.ico')) fehler.push(m.text()); });
    const anfragen = [];
    page.on('request', (r) => anfragen.push(new URL(r.url())));
    await page.goto(trainerPfad);
    await expect(page.locator('html[data-bereit="1"]')).toHaveCount(1, { timeout: 15_000 });
    const touch = !!testInfo.project.use.hasTouch;
    const t = {
      page, touch, fehler,
      async klick(loc) { if (touch) await loc.tap(); else await loc.click(); },
      taste(name) { return page.locator(`#mathKeypad button[aria-label="${name}"]`); },
      async drücke(...namen) { for (const n of namen) await t.klick(t.taste(n)); },
      async feld(id) {
        await t.klick(page.locator(`#${id}`));
        await expect.poll(() => page.evaluate((i) => document.getElementById(i).hasFocus(), id)).toBe(true);
        await page.waitForTimeout(150); // menschliche Reaktionszeit (Laborbefund F07)
      },
      /** Cursor ans Feldende (dokumentierter MathLive-Befehl), z. B. vor dem Löschen mit der Rücktaste */
      ende: (id) => page.evaluate((i) => document.getElementById(i).executeCommand('moveToMathfieldEnd'), id),
      wert: (id) => page.evaluate((i) => document.getElementById(i).value, id),
      zustand: () => page.evaluate(() => window.trainerTest.zustand()),
      aufgabe: (latex, v = 'x') => page.evaluate(([l, vv]) => window.trainerTest.setzeAufgabe(l, vv), [latex, v]),
      async prüfen() { await t.klick(page.locator('#check')); },
      feedback: () => page.locator('#feedback'),
    };
    await use(t);
    // Bekannte Umgebungsgrenze (Phase 4.2, 02_MathLive_API_und_Version.md): Playwright-WebKit unter
    // Windows hat kein AudioContext; MathLive greift beim Löschen ungeprüft darauf zu. Echtes Safari
    // besitzt AudioContext. NUR diese Meldung, NUR in dieser Umgebung, wird ausgenommen und vermerkt.
    const umgebung = testInfo.project.use.defaultBrowserType === 'webkit' && process.platform === 'win32';
    const bekannt = (f) => umgebung && /Can't find variable: AudioContext/.test(f);
    const ausgenommen = fehler.filter(bekannt);
    if (ausgenommen.length) testInfo.annotations.push({ type: 'Umgebung', description: `${ausgenommen.length}× AudioContext fehlt (WebKit/Windows), ausgenommen` });
    expect(fehler.filter((f) => !bekannt(f)), 'keine Seiten- oder Konsolenfehler').toEqual([]);
    // Gebündelte Fassung: lädt ausschließlich aus ihrem eigenen Verzeichnis (keine Quelltextmodule, kein node_modules, keine Fremdserver)
    if (trainerPfad !== '/trainer/') {
      const fremd = anfragen.filter((u) => !u.pathname.startsWith(trainerPfad) && !u.protocol.startsWith('data') && !u.protocol.startsWith('blob')).map(String);
      expect(fremd, 'Anfragen außerhalb der gebündelten Fassung').toEqual([]);
    }
  },
});

export { expect };
