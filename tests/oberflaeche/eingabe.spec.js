// Phase 13 – Technische Eingabetests (Vorgabe §29) im FERTIGEN Trainer (Tastatur M7, Fokusverwaltung,
// MathLive-Felder des Trainers). Die gleichen Prüfpunkte liefen bisher nur im Eingabelabor (tests/eingabe).
// Eingaben über echte Klicks/Tipps bzw. Tastendrücke; gelesen über die öffentliche MathLive-API.
import { test, expect } from './fixture.js';

/**
 * Vor dem Ausmessen: Feld ins Bild holen und Reaktionszeit abwarten. Befund Phase 13: Direkt nach einer
 * Tasteneingabe liefert getElementInfo im simulierten iPhone noch die Lage VOR dem neuen Layout
 * (Tipp landete im Zähler); ein Mensch tippt frühestens nach ~150 ms.
 */
async function bereitZumTippen(page, id) {
  await page.locator(`#${id}`).scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);
}
/** Mittelpunkt des am tiefsten liegenden Atoms (Nenner) über die öffentliche API getElementInfo. */
const tiefsterPunkt = async (page, id) => { await bereitZumTippen(page, id); return page.evaluate((i) => {
  const mf = document.getElementById(i);
  let best = null;
  for (let o = 0; o <= 200; o++) {
    const info = mf.getElementInfo(o);
    if (!info) { if (o > (mf.lastOffset ?? 200)) break; else continue; }
    const b = info.bounds;
    if (b && (!best || b.y + b.height / 2 > best.y)) best = { x: b.x + b.width / 2, y: b.y + b.height / 2 };
  }
  return best;
}, id); };
/** Rechter Rand des Atoms mit gegebenem LaTeX (Cursor dahinter setzen). */
const atomPunkt = async (page, id, latex) => { await bereitZumTippen(page, id); return page.evaluate(([i, l]) => {
  const mf = document.getElementById(i);
  for (let o = 0; o <= 60; o++) { const x = mf.getElementInfo(o); if (x?.latex === l && x.bounds) return { x: x.bounds.right - 1, y: x.bounds.y + x.bounds.height / 2 }; }
  return null;
}, [id, latex]); };

test.describe('E – Eingabe im Trainer (§29)', () => {
  test.beforeEach(async ({ trainer: t }) => { await t.aufgabe('3x+6=15'); });

  test('E01 Cursor: Anfang (Pos1), Ende, Mitte mit Pfeiltasten (physisch)', async ({ trainer: t, page }) => {
    test.skip(t.touch, 'physische Tastatur nur auf Desktop-Projekten');
    await t.feld('nextEq');
    await page.keyboard.type('3x+5');
    await page.keyboard.press('ArrowLeft'); await page.keyboard.press('ArrowLeft');
    await page.keyboard.type('7');
    expect(await t.wert('nextEq')).toBe('3x7+5');
    await page.keyboard.press('Home'); await page.keyboard.type('-');
    expect(await t.wert('nextEq')).toBe('-3x7+5');
    await page.keyboard.press('End'); await page.keyboard.type('=1');
    expect(await t.wert('nextEq')).toBe('-3x7+5=1');
  });

  test('E02 Cursor per Klick/Tipp in einen Term setzen, virtuelle Taste und Rücktaste wirken dort', async ({ trainer: t, page }) => {
    await t.feld('nextEq');
    await t.drücke('1', '2', '3', '4', '5');
    const p = await atomPunkt(page, 'nextEq', '2');
    expect(p, 'Atom „2“ lokalisierbar').not.toBeNull();
    if (t.touch) await page.touchscreen.tap(p.x, p.y); else await page.mouse.click(p.x, p.y);
    await page.waitForTimeout(150);
    await t.drücke('x');
    expect(await t.wert('nextEq')).toBe('12x345');
    await t.drücke('Rücktaste', 'Rücktaste');
    expect(await t.wert('nextEq')).toBe('1345');
  });

  test('E03 Rücktaste: Ziffer, Variable, Rechenzeichen, wiederholt bis leer, leeres Feld ohne Fehler', async ({ trainer: t }) => {
    await t.feld('operation');
    await t.drücke('minus', '6', 'x');
    await t.ende('operation');
    await t.drücke('Rücktaste');
    expect(await t.wert('operation')).toBe('-6');                 // Variable
    await t.drücke('Rücktaste');
    expect(await t.wert('operation')).toBe('-');                  // Ziffer
    await t.drücke('Rücktaste');
    expect(await t.wert('operation')).toBe('');                   // Rechenzeichen
    await t.drücke('Rücktaste', 'Rücktaste', 'Rücktaste');        // leeres Feld
    expect(await t.wert('operation')).toBe('');
    await t.drücke('7');
    expect(await t.wert('operation')).toBe('7');                  // Feld danach weiter benutzbar
  });

  test('E04 Entf, Auswahl löschen, alles auswählen und überschreiben (physisch)', async ({ trainer: t, page }) => {
    test.skip(t.touch, 'physische Tastatur nur auf Desktop-Projekten');
    await t.feld('nextEq');
    await page.keyboard.type('3x+5');
    await page.keyboard.press('Home'); await page.keyboard.press('Delete');
    expect(await t.wert('nextEq')).toBe('x+5');
    await page.keyboard.press('End');
    await page.keyboard.press('Shift+ArrowLeft'); await page.keyboard.press('Shift+ArrowLeft');
    await page.keyboard.press('Backspace');
    expect(await t.wert('nextEq')).toBe('x');
    await page.keyboard.press('ControlOrMeta+a');
    await t.drücke('9');                                          // virtuelle Taste ersetzt Auswahl
    expect(await t.wert('nextEq')).toBe('9');
    await page.keyboard.press('ControlOrMeta+a'); await page.keyboard.type('4');
    expect(await t.wert('nextEq')).toBe('4');
  });

  test('E05 Bruch: Zähler, Wechsel in den Nenner per Klick/Tipp, Struktur verlassen, im Nenner löschen, Bruch ganz löschen', async ({ trainer: t, page }) => {
    await t.feld('nextEq');
    await t.drücke('Bruch', '2', 'x', 'plus', '3');
    const p = await tiefsterPunkt(page, 'nextEq');
    expect(p, 'Nenner lokalisierbar').not.toBeNull();
    if (t.touch) await page.touchscreen.tap(p.x, p.y); else await page.mouse.click(p.x, p.y);
    await page.waitForTimeout(150);
    await t.drücke('5', '7', 'Rücktaste');
    expect(await t.wert('nextEq')).toBe('\\frac{2x+3}{5}');
    await t.ende('nextEq');                                       // Struktur verlassen
    await t.drücke('gleich', '7');
    expect(await t.wert('nextEq')).toBe('\\frac{2x+3}{5}=7');
    await t.drücke('Rücktaste', 'Rücktaste');
    let n = 0;
    while ((await t.wert('nextEq')) !== '' && n < 12) { await t.drücke('Rücktaste'); n++; }
    expect(await t.wert('nextEq')).toBe('');
    test.info().annotations.push({ type: 'Rücktasten bis Bruch gelöscht', description: String(n) });
  });

  test('E06 Bruch physisch: „/“, Pfeil in den Nenner, Pfeil hinaus', async ({ trainer: t, page }) => {
    test.skip(t.touch, 'physische Tastatur nur auf Desktop-Projekten');
    await t.feld('nextEq');
    await t.drücke('Bruch');
    await page.keyboard.type('2x+3');
    await page.keyboard.press('ArrowRight'); await page.keyboard.type('5');
    await page.keyboard.press('ArrowRight'); await page.keyboard.type('=7');
    expect(await t.wert('nextEq')).toBe('\\frac{2x+3}{5}=7');
  });

  test('E07 Testausdrücke §29 über die virtuelle Tastatur', async ({ trainer: t, page }) => {
    const faelle = [
      [['3', 'x', 'minus', '7', 'gleich', '2', 'x', 'plus', '5'], '3x-7=2x+5'],
      [['2', 'Komma', '5', 'x', 'minus', '1', 'Komma', '7', '5'], '2{,}5x-1{,}75'],
      [['minus', '3', 'Klammer auf', '2', 'x', 'minus', '5', 'Klammer zu'], '-3(2x-5)'],
      [['Klammer auf', '2', 'x', 'minus', '3', 'Klammer zu', 'plus', 'Klammer auf', '4', 'x', 'plus', '7', 'Klammer zu'], '(2x-3)+(4x+7)'],
      [['Reelle Zahlen'], '\\R'], [['Leere Menge'], '\\varnothing'],
    ];
    for (const [tasten, soll] of faelle) {
      await t.feld('nextEq');
      await page.evaluate(() => { document.getElementById('nextEq').value = ''; });
      await t.drücke(...tasten);
      const ist = await t.wert('nextEq');
      expect(ist === soll || (soll === '\\R' && /\\(R|mathbb\{R\})/.test(ist))).toBe(true);
    }
    // −7/3: Nenner per Klick/Tipp
    await page.evaluate(() => { document.getElementById('nextEq').value = ''; });
    await t.drücke('minus', 'Bruch', '7');
    const p = await tiefsterPunkt(page, 'nextEq');
    if (t.touch) await page.touchscreen.tap(p.x, p.y); else await page.mouse.click(p.x, p.y);
    await page.waitForTimeout(150);
    await t.drücke('3');
    // MathLive schreibt einstellige Brüche kurz als \frac73 (gleichwertiges LaTeX, vom Kern gelesen)
    expect(await t.wert('nextEq')).toMatch(/^-\\frac(\{7\}\{3\}|73)$/);
  });

  test('E08 Wechsel virtuelle ↔ physische Tastatur im selben Feld', async ({ trainer: t, page }) => {
    test.skip(t.touch, 'physische Tastatur nur auf Desktop-Projekten');
    await t.feld('nextEq');
    await t.drücke('3');
    await page.keyboard.type('x+');
    await t.drücke('Bruch'); await page.keyboard.type('1'); await page.keyboard.press('ArrowRight'); await t.drücke('2');
    await t.ende('nextEq');
    await page.keyboard.type('=9');
    expect(await t.wert('nextEq')).toMatch(/^3x\+\\frac(\{1\}\{2\}|12)=9$/);
  });

  test('E09 Feldwechsel nach Fehlermeldung, nach akzeptiertem Schritt und nach Levelwechsel', async ({ trainer: t, page }) => {
    // nach Fehlermeldung: Fokus springt ins betroffene Feld, Eingaben bleiben, Wechsel per Klick möglich
    await t.feld('operation'); await t.drücke('minus', '6');
    await t.feld('nextEq'); await t.drücke('x', 'gleich', '3');
    await t.prüfen();
    await expect(t.feedback()).toHaveClass(/bad/);
    await t.feld('nextEq'); await t.ende('nextEq');
    await t.drücke('Rücktaste', 'Rücktaste', 'Rücktaste');
    expect(await t.wert('nextEq')).toBe('');
    await t.feld('operation'); await t.ende('operation'); await t.drücke('Rücktaste', '6');
    expect(await t.wert('operation')).toBe('-6');
    await t.feld('nextEq'); await t.drücke('3', 'x', 'gleich', '9');
    await t.prüfen();
    // nach akzeptiertem Schritt: Operationsfeld der neuen Zeile aktiv, beide Felder leer
    await expect(t.feedback()).toHaveClass(/good/);
    await expect.poll(async () => (await t.zustand()).aktiv).toBe('operation');
    await page.waitForTimeout(150);
    await t.drücke('geteilt', '3');
    expect(await t.wert('operation')).toBe('\\div3');
    expect(await t.wert('nextEq')).toBe('');
    // nach Levelwechsel: neue Aufgabe, Felder leer, Eingabe landet im Operationsfeld
    await t.klick(page.locator('.lvl[data-level="4"]'));
    expect((await t.zustand()).level).toBe(4);
    expect(await t.wert('operation')).toBe('');
    await t.feld('operation'); await t.drücke('Termumformung');
    expect(await t.wert('operation')).toBe('T');
    await t.feld('nextEq'); await t.drücke('1');
    expect(await t.wert('nextEq')).toBe('1');
  });

  test('E10 Fenstergröße ändern: Eingabe bleibt erhalten, keine Überbreite, aktives Feld bleibt aktiv', async ({ trainer: t, page }) => {
    test.skip(t.touch, 'Größenwechsel nur auf Desktop-Projekten (Telefone: feste Größe)');
    await page.setViewportSize({ width: 1366, height: 768 });
    await t.feld('nextEq'); await t.drücke('3', 'x', 'gleich');
    for (const [b, h] of [[390, 844], [768, 1024], [1024, 768], [320, 640], [1366, 768]]) {
      await page.setViewportSize({ width: b, height: h });
      await page.waitForTimeout(150);
      const m = await page.evaluate(() => ({ s: document.documentElement.scrollWidth, v: document.documentElement.clientWidth, f: document.getElementById('nextEq').hasFocus() }));
      expect(m.s, `${b}×${h}`).toBeLessThanOrEqual(m.v);
      expect(m.f, `${b}×${h} Fokus`).toBe(true);
    }
    await t.drücke('9');
    expect(await t.wert('nextEq')).toBe('3x=9');
  });

  test('E11 Sichtbarkeit des aktiven Feldes beim Tippen auf der virtuellen Tastatur (gemessen)', async ({ trainer: t, page }) => {
    const ergebnisse = [];
    // Reales Android-Gerät: kein emulierter Viewport (viewportSize() = null) → Fenstergröße messen.
    const vp = page.viewportSize() ?? await page.evaluate(() => ({ width: innerWidth, height: innerHeight }));
    for (const [b, h] of t.touch ? [[vp.width, vp.height]] : [[320, 640], [390, 844], [768, 1024], [1024, 768], [1366, 768]]) {
      if (!t.touch) await page.setViewportSize({ width: b, height: h });
      await t.aufgabe('3x+6=15');
      await t.feld('nextEq');
      await t.taste('3').scrollIntoViewIfNeeded();
      await t.drücke('3');
      const m = await page.evaluate(() => {
        const f = document.getElementById('nextEq').getBoundingClientRect();
        const k = document.querySelector('#mathKeypad button[aria-label="3"]').getBoundingClientRect();
        return { feldOben: Math.round(f.top), feldUnten: Math.round(f.bottom), tasteOben: Math.round(k.top), hoehe: innerHeight };
      });
      ergebnisse.push({ b, h, ...m, sichtbar: m.feldUnten > 0 && m.feldOben < m.hoehe });
    }
    test.info().annotations.push({ type: 'Feld sichtbar beim Tippen', description: JSON.stringify(ergebnisse) });
    expect(await t.wert('nextEq')).toBe('3');
  });
});

// Kontrollierter Ladeausfall (Testplan „Diagnose: verständlicher Ladefehler“) – ohne gemeinsame Testumgebung,
// weil hier ein Seitenfehler erwartet wird.
import { test as roh } from '@playwright/test';
roh('E12 MathLive nicht ladbar: verständliche Meldung statt leerer Seite', async ({ page }, testInfo) => {
  const pfad = testInfo.project.use.trainerPfad ?? '/trainer/';
  await page.route('**/mathlive.min.js', (r) => r.abort());
  const fehler = [];
  page.on('pageerror', (e) => fehler.push(String(e)));
  await page.goto(pfad);
  await roh.expect(page.locator('#ladefehler')).toBeVisible({ timeout: 20_000 });
  await roh.expect(page.locator('#ladefehler')).toHaveText('Die mathematische Eingabe konnte nicht geladen werden. Bitte die Seite neu laden.');
  roh.expect(fehler.join(' ')).toMatch(/MathLive nicht ladbar/);
  await roh.expect(page.locator('#check')).toBeDisabled();
});
