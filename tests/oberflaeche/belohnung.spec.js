// Phase 11 – Belohnungen (M10) in der Trainer-Oberfläche. Maßstab ist die AUSGEFÜHRTE Referenzdatei:
// Ihr eigenes showReward() wird mit festgelegtem Zufallswert aufgerufen und Markup, Maße und
// Animationen (Name, Dauer, Verlauf, Verzögerung, Wiederholung) mit dem Trainer verglichen.
import { test, expect } from './fixture.js';

const ORIGINAL = '/01_Originale/Gleichungstrainer_P78_B201(2).html';
const FIGUREN = ['🦄', '🎂', '🎈', '🌟', '🏆', '🎉'];

/** Stil- und Animationsmerkmale aller Belohnungselemente (gleiche Funktion für Original und Trainer). */
function merkmale() {
  const r = document.getElementById('successReward');
  const eig = ['width', 'minHeight', 'marginTop', 'display', 'alignItems', 'justifyContent', 'position', 'height',
    'left', 'right', 'top', 'bottom', 'fontSize', 'lineHeight', 'filter',
    'animationName', 'animationDuration', 'animationTimingFunction', 'animationDelay', 'animationIterationCount',
    'animationDirection', 'animationFillMode'];
  const el = [r, ...r.querySelectorAll('*')];
  return {
    html: r.innerHTML,
    hidden: r.hidden,
    aria: r.getAttribute('aria-live'),
    // 1.2.6: Im Trainer steht nach dem Lösen einer Gleichung der Rückmeldesatz zwischen Verlauf und Belohnung
    // (Wunsch des Auftraggebers); verglichen wird die Lage hinter dem Verlauf ohne diesen Satz.
    nachTask: (r.previousElementSibling?.id === 'feedback' ? r.previousElementSibling.previousElementSibling : r.previousElementSibling)?.id,
    stile: el.map((e) => { const c = getComputedStyle(e); return [e.className, Object.fromEntries(eig.map((p) => [p, c[p]]))]; }),
    animationen: el.flatMap((e) => e.getAnimations().map((a) => `${e.className}:${a.animationName}`)).sort(),
  };
}

async function loeseKurz(t, page) {
  await t.aufgabe('x+1=2');
  await t.feld('operation'); await t.drücke('minus', '1');
  await t.feld('nextEq'); await t.drücke('x', 'gleich', '1');
  await t.prüfen();
  await expect(page.locator('#successReward')).toBeVisible();
}

test.describe('B – Belohnungen (Original P78/B201)', () => {
  test('B01 Belohnung gleicht der laufenden Originaldatei für alle sechs Figuren (Markup, Maße, Animationen)', async ({ trainer: t, page, browser }, testInfo) => {
    test.setTimeout(120_000);
    // Reales Android-Gerät: kein emulierter Viewport → Originaldatei als zweiter Tab im selben Chrome (gleiche echte Fenstergröße).
    const op = page.viewportSize() === null
      ? await page.context().newPage()
      : await browser.newPage({ ...testInfo.project.use, viewport: page.viewportSize() });
    // Erst alle Sollwerte aus dem Original lesen (Tab im Vordergrund), dann den Trainer prüfen:
    // Chrome auf Android pausiert Hintergrund-Tabs, abwechselnder Zugriff würde hängen.
    await op.bringToFront();
    await op.goto(ORIGINAL);
    await op.waitForFunction(() => typeof showReward === 'function');
    const sollwerte = [];
    for (let k = 0; k < 6; k++) {
      await op.evaluate((z) => { Math.random = () => z; showReward(); }, (k + 0.5) / 6);
      sollwerte.push(await op.evaluate(merkmale));
    }
    await op.close();
    await page.bringToFront();
    for (let k = 0; k < 6; k++) {
      const zufall = (k + 0.5) / 6;
      const soll = sollwerte[k];
      await t.aufgabe('x+1=2');
      await page.evaluate((z) => { Math.random = () => z; }, zufall);
      await t.feld('operation'); await t.drücke('minus', '1');
      await t.feld('nextEq'); await t.drücke('x', 'gleich', '1');
      await t.prüfen();
      await expect(page.locator('#successReward .reward-figure')).toHaveText(FIGUREN[k]);
      const ist = await page.evaluate(merkmale);
      expect(ist.html, `Figur ${k}`).toBe(soll.html);
      expect(ist.stile).toEqual(soll.stile);
      expect(ist.animationen).toEqual(soll.animationen);
      expect([ist.hidden, ist.aria, ist.nachTask]).toEqual([soll.hidden, soll.aria, soll.nachTask]);
    }
    // ausdrückliche Stichprobe der Originalwerte
    const s = await page.evaluate(() => {
      const g = (sel, p) => getComputedStyle(document.querySelector(sel))[p];
      return [g('.reward-burst', 'animationName'), g('.reward-figure', 'animationName'), g('.reward-star.s3', 'animationName'), g('.reward-star.s4', 'animationDelay')];
    });
    expect(s).toEqual(['reward-pop', 'reward-float', 'reward-spark', '0.62s']);
  });

  test('B02 Belohnung erst nach vollständigem Abschluss, genau einmal; nicht für Zwischenschritte', async ({ trainer: t, page }) => {
    await page.evaluate(() => { window.belohnungsEreignisse = []; document.addEventListener('trainer-belohnung', (e) => window.belohnungsEreignisse.push(e.detail)); });
    await t.aufgabe('3x+6=15');
    await t.feld('operation'); await t.drücke('minus', '6');
    await t.feld('nextEq'); await t.drücke('3', 'x', 'gleich', '9');
    await t.prüfen();
    await expect(t.feedback()).toHaveClass(/good/);
    await expect(page.locator('#successReward')).toBeHidden();
    await t.drücke('geteilt', '3');
    await t.feld('nextEq'); await t.drücke('x', 'gleich', '3');
    await t.prüfen();
    await expect(page.locator('#successReward')).toBeVisible();
    await expect(page.locator('#successReward .reward-burst')).toHaveCount(1);
    await expect(page.locator('#successReward .reward-burst')).toHaveAttribute('aria-label', 'Belohnung für die gelöste Aufgabe');
    const figur = await page.locator('#successReward .reward-figure').textContent();
    expect(FIGUREN).toContain(figur);
    // weitere Prüfversuche (gesperrte Schaltfläche, Enter im ausgeblendeten Feld) lösen nichts mehr aus
    await page.locator('#check').dispatchEvent('click');
    await page.evaluate(() => document.getElementById('nextEq').dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })));
    await page.waitForTimeout(300);
    const ereignisse = await page.evaluate(() => window.belohnungsEreignisse);
    expect(ereignisse.length).toBe(1);
    expect(ereignisse[0].figur).toBe(figur);
    expect((await t.zustand()).belohnungen).toBe(1);
    await expect(page.locator('#successReward .reward-figure')).toHaveText(figur);
  });

  test('B03 Sonderfall: keine Belohnung bei Aussage oder falscher Lösungsmenge, erst nach richtiger (∅)', async ({ trainer: t, page }) => {
    await t.aufgabe('3x+5=3x+7');
    await t.feld('operation'); await t.drücke('minus', '3', 'x');
    await t.feld('nextEq'); await t.drücke('5', 'gleich', '7');
    await t.prüfen();
    await expect(page.locator('#mengenZeile')).toBeVisible();
    await expect(page.locator('#successReward')).toBeHidden();
    await t.drücke('Reelle Zahlen'); await t.prüfen();
    await expect(t.feedback()).toHaveClass(/bad/);
    await expect(page.locator('#successReward')).toBeHidden();
    await t.feld('menge'); await t.ende('menge'); await t.drücke('Rücktaste', 'Leere Menge');
    await t.prüfen();
    await expect(t.feedback()).toHaveText('Richtig! Keine reelle Zahl erfüllt die Gleichung.');
    await expect(page.locator('#successReward')).toBeVisible();
    expect((await t.zustand()).belohnungen).toBe(1);
  });

  test('B04 Hinweis (ungekürzt) ohne Belohnung; Rundung (P04) mit Belohnung', async ({ trainer: t, page }) => {
    await t.aufgabe('6x=4');
    await t.feld('operation'); await t.drücke('geteilt', '6');
    await t.feld('nextEq'); await t.drücke('x', 'gleich', 'Bruch', '4');
    await page.evaluate(() => document.getElementById('nextEq').executeCommand('moveToNextPlaceholder'));
    await t.drücke('6');
    await t.prüfen();
    await expect(t.feedback()).toHaveClass(/hint/);
    await expect(page.locator('#successReward')).toBeHidden();
    await t.aufgabe('3x=2');
    await t.feld('operation'); await t.drücke('geteilt', '3');
    await t.feld('nextEq'); await t.drücke('x', 'gleich', '0', 'Komma', '6', '7');
    await t.prüfen();
    await expect(t.feedback()).toContainText('korrekt gerundet');
    await expect(page.locator('#successReward')).toBeVisible();
  });

  test('B05 Neue Aufgabe und Levelwechsel blenden aus (hideReward); nächste Lösung belohnt erneut mit neu gestarteter Animation', async ({ trainer: t, page }) => {
    await loeseKurz(t, page);
    await t.klick(page.locator('#newTask'));
    await expect(page.locator('#successReward')).toBeHidden();
    expect(await page.locator('#successReward').innerHTML()).toBe('');
    await loeseKurz(t, page);
    await t.klick(page.locator('.lvl[data-level="3"]'));
    await expect(page.locator('#successReward')).toBeHidden();
    expect(await page.locator('#successReward').innerHTML()).toBe('');
    await loeseKurz(t, page);
    const namen = await page.evaluate(() => [...document.querySelectorAll('#successReward *')]
      .flatMap((e) => e.getAnimations().map((a) => a.animationName)).sort());
    expect(namen).toEqual(['reward-float', 'reward-pop', 'reward-spark', 'reward-spark', 'reward-spark', 'reward-spark']);
    expect((await t.zustand()).belohnungen).toBe(1);
  });

  test('B06 Belohnung passt auf den Bildschirm (320, 390, 1366 px), keine Überbreite', async ({ trainer: t, page }) => {
    for (const [b, h] of [[320, 640], [390, 844], [1366, 768]]) {
      await page.setViewportSize({ width: b, height: h });
      await loeseKurz(t, page);
      await page.waitForTimeout(700); // Einblendung (0,55 s) abgeschlossen
      const m = await page.evaluate(() => {
        const r = document.querySelector('#successReward .reward-burst').getBoundingClientRect();
        return { links: r.left, rechts: r.right, vw: document.documentElement.clientWidth, scroll: document.documentElement.scrollWidth };
      });
      expect(m.links).toBeGreaterThanOrEqual(0);
      expect(m.rechts).toBeLessThanOrEqual(m.vw);
      expect(m.scroll).toBeLessThanOrEqual(m.vw);
      await page.locator('#successReward').scrollIntoViewIfNeeded();
      await page.screenshot({ path: test.info().outputPath(`belohnung-${b}x${h}.png`) });
    }
  });
});

test.describe('B – Belohnung bei „Bewegung reduzieren“ (Phase 13, Freigabe 2026-12-02)', () => {
  test('B07 reduzierte Bewegung: Animation des Originals höchstens 5 s, danach ruhig (1.2.6); ohne Einstellung unverändert', async ({ trainer: t, page }) => {
    const namen = () => page.evaluate(() => [...document.querySelectorAll('#successReward *')]
      .flatMap((e) => e.getAnimations().map((a) => a.animationName)).sort());
    // ohne Einstellung: alle sechs Animationen des Originals
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await loeseKurz(t, page);
    expect(await namen()).toEqual(['reward-float', 'reward-pop', 'reward-spark', 'reward-spark', 'reward-spark', 'reward-spark']);
    // mit Einstellung (1.2.6): dieselben Animationen, aber begrenzt – höchstens 5 s, danach ruhig
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await loeseKurz(t, page);
    const dauer = await page.evaluate(() => [...document.querySelectorAll('#successReward *')].flatMap((e) => e.getAnimations()
      .map((a) => [a.animationName, a.effect.getComputedTiming().endTime])));
    expect(dauer.map(([n]) => n).sort()).toEqual(['reward-float', 'reward-pop', 'reward-spark', 'reward-spark', 'reward-spark', 'reward-spark']);
    for (const [n, ende] of dauer) expect(ende, n).toBeLessThanOrEqual(5000);   // nicht mehr unendlich (vorher Infinity)
    expect(dauer.find(([n]) => n === 'reward-float')[1]).toBeGreaterThan(4000);   // spürbar animiert (vorher 0)
    await page.waitForTimeout(5200);                         // danach Ruhe
    const laufend = await page.evaluate(() => [...document.querySelectorAll('#successReward *')]
      .flatMap((e) => e.getAnimations().filter((a) => a.playState === 'running').map((a) => a.animationName)));
    expect(laufend).toEqual([]);
    await expect(page.locator('#successReward .reward-figure')).toBeVisible();
    await expect(page.locator('#successReward .reward-star')).toHaveCount(4);
  });
});
