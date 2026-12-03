// Gemeinsame Test-Hilfen für das Eingabelabor.
// Grundsatz: Eingaben erfolgen über echte Maus-/Touch-/Tastaturereignisse von Playwright.
// Ergebnisse werden ausschließlich über die öffentliche MathLive-API (value, getValue,
// getElementInfo, hasFocus) gelesen – kein Zugriff auf interne Editor-DOM-Strukturen.
import { test as base, expect } from '@playwright/test';

export const LABOR_URL = process.env.LABOR_URL || '/labor/ML-0.1.3/';
/** Festgelegte MathLive-Version (Nutzerentscheidung 2026-11-26). */
export const ML_STANDARD = '0.107.1';
/** Pause zwischen Feldaktivierung und Tippen; deutlich unter typischer menschlicher Reaktionszeit (~200 ms). */
export const REAKTION_MS = 150;

/** MathLive serialisiert Brüche mit einstelligen Argumenten kompakt (\frac73). Für Vergleiche expandieren. */
export function norm(latex) {
  let s = latex, alt;
  do { alt = s; s = s.replace(/\\frac([0-9a-zA-Z])([0-9a-zA-Z])/g, '\\frac{$1}{$2}'); } while (s !== alt);
  return s;
}

export class Labor {
  constructor(page, touch) { this.page = page; this.touch = touch; }

  feld(id) { return this.page.locator(`math-field#${id}`); }

  /** LaTeX wie von MathLive geliefert (value). */
  async roh(id) {
    return this.page.evaluate((i) => document.getElementById(i).value, id);
  }

  /** LaTeX mit normalisierter Kompaktschreibweise einstelliger Brüche (\frac73 -> \frac{7}{3}). */
  async latex(id) { return norm(await this.roh(id)); }

  /** Taste der virtuellen Tastatur (per aria-label) – Klick bzw. Tap auf Touchgeräten. */
  taste(name) { return this.page.locator(`button.key[aria-label="${name}"]`); }

  async drücke(...namen) {
    for (const n of namen) {
      const t = this.taste(n);
      if (this.touch) await t.tap(); else await t.click();
    }
  }

  /**
   * Feld per echtem Klick/Tap aktivieren (Cursor landet am Klickpunkt; leeres Feld => Ende).
   * Danach wird eine menschliche Reaktionszeit (REAKTION_MS) abgewartet, bevor weitergetippt wird.
   * Das Verhalten bei sofortiger Eingabe ohne Pause prüft gesondert Test F07.
   */
  async aktiviere(id) {
    const f = this.feld(id);
    if (this.touch) await f.tap(); else await f.click();
    await expect(this.page.locator('#active')).toHaveText(id.toUpperCase());
    // Erst tippen, wenn das Feld den Fokus tatsächlich besitzt (sichtbarer Cursor). Auf langsamen
    // Geräten (Android-Emulator) folgt der Fokus dem Tap verzögert; Eingaben davor gehen verloren.
    await expect.poll(() => this.hatFokus(id), { timeout: 5_000 }).toBe(true);
    await this.page.waitForTimeout(REAKTION_MS);
  }

  async fokusId() {
    return this.page.evaluate(() => document.activeElement?.id ?? null);
  }

  async hatFokus(id) {
    return this.page.evaluate((i) => document.getElementById(i).hasFocus(), id);
  }

  /** Bildschirmmittelpunkt des tiefsten Atoms (z. B. Nenner) – über öffentliche API getElementInfo. */
  async tiefsterPunkt(id) {
    return this.page.evaluate((i) => {
      const mf = document.getElementById(i);
      let best = null;
      for (let o = 0; o <= 200; o++) {
        const info = mf.getElementInfo(o);
        if (!info) { if (o > (mf.lastOffset ?? 200)) break; else continue; }
        const b = info.bounds;
        if (b && (!best || b.y + b.height / 2 > best.y)) best = { x: b.x + b.width / 2, y: b.y + b.height / 2 };
      }
      return best;
    }, id);
  }
}

// Android-Emulator (playwright.android.config.js setzt PW_ANDROID=1): Der Browserkontext ist das
// ECHTE Chrome für Android im Emulator, gesteuert über adb (Playwright _android, experimentell).
// Die Desktop-Browser werden dann nicht gestartet. Mit ANDROID_SERIAL wählbar, wenn mehrere Geräte hängen.
export const basis = !process.env.PW_ANDROID ? base : base.extend({
  androidGeraet: [async ({}, use) => {
    const { _android } = await import('playwright-core');
    const geraete = await _android.devices();
    const g = geraete.find((x) => !process.env.ANDROID_SERIAL || x.serial() === process.env.ANDROID_SERIAL);
    if (!g) throw new Error('Kein Android-Gerät/Emulator über adb erreichbar');
    // Der Laborserver läuft auf dem PC; adb reverse macht ihn im Gerät unter 127.0.0.1 erreichbar.
    const { execFileSync } = await import('node:child_process');
    const adb = process.env.ANDROID_HOME ? `${process.env.ANDROID_HOME}/platform-tools/adb` : 'adb';
    const port = process.env.PORT || '8178';
    execFileSync(adb, ['-s', g.serial(), 'reverse', `tcp:${port}`, `tcp:${port}`]);
    // Chrome zeigt sonst bei jedem Start den Dialog „Chrome notifications make things easier“,
    // der den Tastaturfokus des Fensters übernimmt (Tippen auf die Seite funktioniert weiter).
    // Die Berechtigung gibt es erst ab Android 13; ältere Geräte (z. B. Android 12) kennen sie nicht.
    try { execFileSync(adb, ['-s', g.serial(), 'shell', 'pm', 'grant', 'com.android.chrome', 'android.permission.POST_NOTIFICATIONS'], { stdio: 'ignore' }); } catch { /* Android < 13 */ }
    await use(g);
    await g.close();
  }, { scope: 'worker' }],
  context: async ({ androidGeraet, baseURL, locale, hasTouch }, use) => {
    // Übersetzungsleiste abschalten: Das Emulator-Android ist englisch, die Seite deutsch – auf
    // deutschen Schülergeräten erscheint die Leiste nicht; sie würde nur Tippziele verdecken.
    const ctx = await androidGeraet.launchBrowser({ baseURL, locale, hasTouch, args: ['--disable-features=Translate,TranslateUI'] });
    await use(ctx);
    await ctx.close();
  },
});

export const test = basis.extend({
  // ML_VERSION (Umgebungsvariable) erlaubt gezielte Vergleichsläufe, ohne die Konfiguration zu ändern.
  mlVersion: [process.env.ML_VERSION || ML_STANDARD, { option: true }],

  // Sammelt Konsolenfehler und Seitenfehler und hängt sie an den Bericht an.
  protokoll: [async ({ page }, use, testInfo) => {
    const eintraege = [];
    page.on('console', (m) => { if (['error', 'warning'].includes(m.type())) eintraege.push({ art: m.type(), text: m.text() }); });
    page.on('pageerror', (e) => eintraege.push({ art: 'pageerror', text: String(e) }));
    page.on('requestfailed', (r) => eintraege.push({ art: 'requestfailed', text: `${r.url()} – ${r.failure()?.errorText}` }));
    await use(eintraege);
    await testInfo.attach('konsole-und-netzwerk.json', { body: JSON.stringify(eintraege, null, 2), contentType: 'application/json' });
  }, { auto: true }],

  labor: async ({ page, mlVersion, protokoll }, use, testInfo) => {
    await page.goto(`${LABOR_URL}?ml=${mlVersion}`);
    await expect(page.locator('#status')).toHaveText(/bereit/, { timeout: 20_000 });
    const touch = !!testInfo.project.use.hasTouch;
    await use(new Labor(page, touch));
    // Bekanntes Umgebungsartefakt: Der Playwright-WebKit-Build unter Windows besitzt keine Web-Audio-API
    // (typeof AudioContext === 'undefined'). MathLive greift beim „Plonk“-Ton ungeprüft darauf zu.
    // Echtes Safari besitzt AudioContext. Nur genau diese Meldung, nur wenn AudioContext tatsächlich fehlt.
    const ohneAudio = await page.evaluate(() => typeof AudioContext === 'undefined').catch(() => false);
    const artefakt = (e) => ohneAudio && /Can't find variable: AudioContext/.test(e.text);
    const seitenfehler = protokoll.filter((e) => e.art === 'pageerror' && !artefakt(e));
    const artefakte = protokoll.filter((e) => e.art === 'pageerror' && artefakt(e));
    if (artefakte.length) testInfo.annotations.push({ type: 'Umgebungsartefakt (kein Produktfehler)', description: `${artefakte.length}× AudioContext fehlt in dieser Engine-Umgebung` });
    expect(seitenfehler, 'Keine JavaScript-Seitenfehler').toEqual([]);
  },
});

export { expect };
