// Phase 10 – Oberfläche des Trainers: Design aus dem Original, MathLive-Eingabe, Tastatur gemäß
// Tastaturvorgabe, Ablauf Schritt → Prüfung → Verlauf → Abschluss. Eingaben über echte Klicks/Tipps
// bzw. echte Tastendrücke; gelesen wird über öffentliche MathLive-API (value, hasFocus) und das DOM
// der Trainerseite (nicht über MathLive-Interna).
import { test as base, expect } from '@playwright/test';

const test = base.extend({
  trainer: async ({ page }, use, testInfo) => {
    const fehler = [];
    page.on('pageerror', (e) => fehler.push(String(e)));
    page.on('console', (m) => { if (m.type() === 'error') fehler.push(m.text()); });
    await page.goto('/trainer/');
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
  },
});

test.describe('O – Trainer-Oberfläche', () => {
  test('O01 Aufbau: Original-Design, MathLive 0.107.1, 27 Tasten in der vorgegebenen Anordnung', async ({ trainer: t, page }) => {
    expect(await page.evaluate(() => customElements.get('math-field').version)).toBe('0.107.1');
    const namen = await page.locator('#mathKeypad .mathkey').evaluateAll((b) => b.map((x) => x.getAttribute('aria-label')));
    expect(namen).toEqual(['7', '8', '9', '4', '5', '6', '1', '2', '3', 'Rücktaste', '0', 'Komma',
      'plus', 'minus', 'mal', 'geteilt', 'Klammer auf', 'Klammer zu', 'Bruch', 'Wurzel', 'x', 'y', 'z', 'Termumformung',
      'Reelle Zahlen', 'Leere Menge', 'gleich']);
    // Originalwerte aus dem Original-CSS
    const stil = await page.evaluate(() => {
      const g = (s, p) => getComputedStyle(document.querySelector(s))[p];
      return { check: g('#check', 'backgroundColor'), main: g('main', 'maxWidth'), h1: g('h1', 'fontSize'), taste: g('.mathkey', 'height'),
        feld: Math.round(document.getElementById('nextEq').getBoundingClientRect().height), sheet: g('.sheet', 'borderRadius') };
    });
    expect([stil.check, stil.main, stil.sheet, stil.feld]).toEqual(['rgb(31, 41, 55)', '900px', '12px', 47]);
    // Gleichheitszeichen doppelt breit
    const breite = async (n) => (await t.taste(n).boundingBox()).width;
    expect(await breite('gleich')).toBeGreaterThan(1.8 * await breite('plus'));
    // Rechts vom Umformungsstrich das Operationsfeld, darunter ⇔ und das Gleichungsfeld
    await expect(page.locator('.historyline .opwrap .bar')).toHaveText('|');
    await expect(page.locator('.historyline .opwrap #operation')).toHaveCount(1);
    await expect(page.locator('.nextrow .equiv-sign')).toHaveText('⇔');
  });

  test('O02 Lösungsweg mit der virtuellen Tastatur bis zum Abschluss (P01 → P03), Belohnungssignal einmal', async ({ trainer: t, page }) => {
    await t.aufgabe('3x+6=15');
    await t.feld('operation'); await t.drücke('minus', '6');
    await t.feld('nextEq'); await t.drücke('3', 'x', 'gleich', '9');
    await t.prüfen();
    await expect(t.feedback()).toHaveText('Richtig – diese Äquivalenzumformung stimmt.');
    await expect(t.feedback()).toHaveClass(/good/);
    expect(await t.wert('operation')).toBe('');
    expect(await t.wert('nextEq')).toBe('');
    await expect(page.locator('.historyline')).toHaveCount(2);
    await expect.poll(async () => (await t.zustand()).aktiv).toBe('operation');
    await t.drücke('geteilt', '3');                       // Fokus liegt bereits im Operationsfeld
    await t.feld('nextEq'); await t.drücke('x', 'gleich', '3');
    await t.prüfen();
    await expect(t.feedback()).toContainText('Richtig – die Gleichung ist vollständig gelöst. Lösung:');
    await expect(page.locator('.historyline').last()).toContainText('✓ gelöst');
    await expect(page.locator('#nextRow')).toBeHidden();
    await expect(page.locator('#check')).toBeDisabled();
    expect((await t.zustand()).belohnungen).toBe(1);
  });

  test('O03 Fehler: Rückmeldung rot, Verlauf und Eingaben bleiben, Korrektur möglich', async ({ trainer: t, page }) => {
    await t.aufgabe('3x+6=15');
    await t.feld('operation'); await t.drücke('minus', '6');
    await t.feld('nextEq'); await t.drücke('x', 'gleich', '3');
    await t.prüfen();
    await expect(t.feedback()).toHaveText('Deine neue Gleichung passt nicht zur angegebenen Umformung. Überprüfe deine Umformungsoperation.');
    await expect(t.feedback()).toHaveClass(/bad/);
    await expect(page.locator('.historyline')).toHaveCount(1);
    expect(await t.wert('operation')).toBe('-6');
    // Korrektur: Gleichung löschen (Rücktaste) und neu eingeben
    await t.feld('nextEq'); await t.ende('nextEq'); await t.drücke('Rücktaste', 'Rücktaste', 'Rücktaste', 'Rücktaste');
    expect(await t.wert('nextEq')).toBe('');
    await t.drücke('3', 'x', 'gleich', '9');
    await t.prüfen();
    await expect(t.feedback()).toHaveClass(/good/);
  });

  test('O04 Physische Tastatur: Eingabe, Enter wechselt zur Gleichung bzw. prüft, Variable y', async ({ trainer: t, page }) => {
    test.skip(t.touch, 'physische Tastatur nur auf Desktop-Projekten');
    await t.aufgabe('2y+1=7', 'y');
    await t.feld('operation');
    await page.keyboard.type('-1');
    await page.keyboard.press('Enter');
    await expect.poll(() => page.evaluate(() => document.getElementById('nextEq').hasFocus())).toBe(true);
    await page.waitForTimeout(150); // menschliche Reaktionszeit nach Feldwechsel (Laborbefund F07)
    await page.keyboard.type('2y=6');
    await page.keyboard.press('Enter');
    await expect(t.feedback()).toHaveText('Richtig – diese Äquivalenzumformung stimmt.');
    await page.waitForTimeout(150);
    await page.keyboard.type('/2');                          // Fokus im Operationsfeld; „/“ ergibt Bruch
    expect(await t.wert('operation')).toMatch(/\\frac/);
    await page.keyboard.press('Control+a'); await page.keyboard.press('Backspace');
    await page.keyboard.type(':2');                         // QWERTZ: Doppelpunkt als Division
    await page.keyboard.press('Enter');
    await page.waitForTimeout(150);
    await page.keyboard.type('y=3');
    await page.keyboard.press('Enter');
    await expect(t.feedback()).toContainText('vollständig gelöst');
  });

  test('O05 Sondertaste T setzt die Termumformung, Klammer wird aufgelöst (P02); Klammerfehler K01', async ({ trainer: t, page }) => {
    await t.aufgabe('3(x-2)=9');
    await t.drücke('Termumformung');
    expect(await t.wert('operation')).toBe('T');
    await t.feld('nextEq'); await t.drücke('3', 'x', 'minus', '2', 'gleich', '9');
    await t.prüfen();
    await expect(t.feedback()).toHaveText('Die Klammer wurde nicht korrekt aufgelöst. Überprüfe das Ausmultiplizieren und die Vorzeichen.');
    await t.feld('nextEq'); await t.ende('nextEq'); await t.drücke('Rücktaste', 'Rücktaste', 'Rücktaste', '6', 'gleich', '9');
    await t.prüfen();
    await expect(t.feedback()).toHaveText('Richtig – der Term wurde äquivalent umgeformt.');
    await expect(page.locator('.historyline').first().locator('.usedop')).toContainText('T');
  });

  test('O06 Unlösbare Gleichung: Lösungsmengenfeld erscheint, ℝ falsch, ∅ (⚡) richtig', async ({ trainer: t, page }) => {
    await t.aufgabe('3x+5=3x+7');
    await expect(page.locator('#mengenZeile')).toBeHidden();
    await t.feld('operation'); await t.drücke('minus', '3', 'x');
    await t.feld('nextEq'); await t.drücke('5', 'gleich', '7');
    await t.prüfen();
    await expect(page.locator('#mengenZeile')).toBeVisible();
    await expect(page.locator('.mengen-frage')).toHaveText('Welche Bedeutung hat dein Ergebnis für die Lösungsmenge der Gleichung?');
    await expect.poll(async () => (await t.zustand()).aktiv).toBe('menge');
    expect((await t.zustand()).belohnungen).toBe(0);
    await t.drücke('Reelle Zahlen');
    await t.prüfen();
    await expect(t.feedback()).toHaveText('Überlege, ob die entstandene Aussage wahr oder falsch ist.');
    await t.feld('menge'); await t.ende('menge'); await t.drücke('Rücktaste', 'Leere Menge');
    expect(await t.wert('menge')).toBe('\\varnothing');
    await t.prüfen();
    await expect(t.feedback()).toHaveText('Richtig! Keine reelle Zahl erfüllt die Gleichung.');
    expect((await t.zustand()).belohnungen).toBe(1);
  });

  test('O07 Allgemeingültig mit ℝ; gerundete Lösung (P04) mit ≈; ungekürzter Bruch als Hinweis (orange)', async ({ trainer: t, page }) => {
    await t.aufgabe('2x+1=2x+1');
    await t.feld('operation'); await t.drücke('minus', '2', 'x');
    await t.feld('nextEq'); await t.drücke('1', 'gleich', '1');
    await t.prüfen();
    await t.drücke('Reelle Zahlen'); await t.prüfen();
    await expect(t.feedback()).toHaveText('Richtig! Jede reelle Zahl erfüllt die Gleichung.');

    await t.aufgabe('6x=4');
    await t.feld('operation'); await t.drücke('geteilt', '6');
    await t.feld('nextEq'); await t.drücke('x', 'gleich', 'Bruch', '4');
    await page.evaluate(() => document.getElementById('nextEq').executeCommand('moveToNextPlaceholder'));
    await t.drücke('6');
    await t.prüfen();
    await expect(t.feedback()).toHaveText('Dein Ergebnis ist richtig. Kürze den Bruch noch vollständig.');
    await expect(t.feedback()).toHaveClass(/hint/);
    expect(await page.evaluate(() => getComputedStyle(document.getElementById('feedback')).color)).toBe('rgb(154, 74, 0)');

    await t.aufgabe('3x=2');
    await t.feld('operation'); await t.drücke('geteilt', '3');
    await t.feld('nextEq'); await t.drücke('x', 'gleich', '0', 'Komma', '6', '7');
    await t.prüfen();
    await expect(t.feedback()).toContainText('Richtig – dein Ergebnis ist korrekt gerundet.');
    const anzeige = await page.locator('.historyline').last().locator('.history-eq .gleichung').getAttribute('data-latex');
    expect(anzeige).toContain('\\approx');
  });

  test('O08 Level, neue Aufgabe, Hintergrundfarbe (sitzungsweise gespeichert)', async ({ trainer: t, page }) => {
    await t.klick(page.locator('.lvl[data-level="5"]'));
    await expect(page.locator('.lvl[data-level="5"]')).toHaveClass(/active/);
    const z = await t.zustand();
    expect(z.level).toBe(5);
    expect((z.latex.match(/\(/g) ?? []).length).toBe(3);
    await t.klick(page.locator('#newTask'));
    expect((await t.zustand()).level).toBe(5);
    await t.klick(page.locator('.bg-swatch[aria-label="Lavendel"]'));
    expect(await page.evaluate(() => getComputedStyle(document.body).backgroundColor)).toBe('rgb(243, 240, 250)');
    await page.reload();
    await expect(page.locator('html[data-bereit="1"]')).toHaveCount(1, { timeout: 15_000 });
    expect(await page.evaluate(() => getComputedStyle(document.body).backgroundColor)).toBe('rgb(243, 240, 250)');
    await expect(page.locator('.bg-swatch[aria-label="Lavendel"]')).toHaveClass(/active/);
  });

  test('O09 Virtuelle Tasten halten Fokus und Ziel; Feldwechsel per Klick/Tipp', async ({ trainer: t, page }) => {
    await t.aufgabe('x+1=2');
    await t.feld('nextEq');
    await t.drücke('x', 'plus');
    expect(await page.evaluate(() => document.getElementById('nextEq').hasFocus())).toBe(true);
    await t.feld('operation'); await t.drücke('minus', '1');
    expect(await t.wert('operation')).toBe('-1');
    expect(await t.wert('nextEq')).toBe('x+');
  });
});

test.describe('L – responsive Darstellung', () => {
  for (const [b, h] of [[320, 640], [360, 740], [390, 844], [414, 896], [768, 1024], [1024, 768], [1366, 768]]) {
    test(`L ${b}×${h}: keine horizontale Überbreite, alle Tasten und Felder sichtbar`, async ({ trainer: t, page }) => {
      await page.setViewportSize({ width: b, height: h });
      await t.aufgabe('-3(2x-5)+4x-7=2(x+9)-(3x-4)');
      const m = await page.evaluate(() => {
        const vw = document.documentElement.clientWidth;
        const raus = [...document.querySelectorAll('main *')].filter((e) => {
          const r = e.getBoundingClientRect();
          return r.width > 0 && (r.right > vw + 0.5 || r.left < -0.5) && !e.closest('.historyline');
        }).map((e) => e.tagName + '#' + e.id + '.' + e.className);
        const tasten = [...document.querySelectorAll('.mathkey')].map((k) => k.getBoundingClientRect());
        return { scroll: document.documentElement.scrollWidth, vw, raus, kleinsteTaste: Math.min(...tasten.map((r) => Math.min(r.width, r.height))), tastenRechts: Math.max(...tasten.map((r) => r.right)) };
      });
      expect(m.raus, 'Elemente außerhalb des Bildschirms').toEqual([]);
      expect(m.scroll).toBeLessThanOrEqual(m.vw);
      expect(m.tastenRechts).toBeLessThanOrEqual(m.vw);
      expect(m.kleinsteTaste).toBeGreaterThanOrEqual(40);   // gut tippbar
      await page.screenshot({ path: test.info().outputPath(`trainer-${b}x${h}.png`), fullPage: true });
    });
  }
});
