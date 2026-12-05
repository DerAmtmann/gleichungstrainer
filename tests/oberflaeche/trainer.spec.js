// Phase 10 – Oberfläche des Trainers: Design aus dem Original, MathLive-Eingabe, Tastatur gemäß
// Tastaturvorgabe, Ablauf Schritt → Prüfung → Verlauf → Abschluss. Eingaben über echte Klicks/Tipps
// bzw. echte Tastendrücke; gelesen wird über öffentliche MathLive-API (value, hasFocus) und das DOM
// der Trainerseite (nicht über MathLive-Interna).
import { test, expect } from './fixture.js';

test.describe('O – Trainer-Oberfläche', () => {
  test('O01 Aufbau: Original-Design, MathLive 0.107.1, 27 Tasten in der vorgegebenen Anordnung', async ({ trainer: t, page }) => {
    expect(await page.evaluate(() => customElements.get('math-field').version)).toBe('0.107.1');
    const namen = await page.locator('#mathKeypad .mathkey').evaluateAll((b) => b.map((x) => x.getAttribute('aria-label')));
    expect(namen).toEqual(['7', '8', '9', '4', '5', '6', '1', '2', '3', 'Rücktaste', '0', 'Komma',
      'plus', 'minus', 'mal', 'geteilt', 'Klammer auf', 'Klammer zu', 'Bruch', 'Wurzel', 'x', 'y', 'z', 'Termumformung',
      'Reelle Zahlen', 'Leere Menge', 'gleich']);
    // 1.2.3: Taste „Leere Menge“ beschriftet mit ∅ statt ⚡; der Blitz kommt nirgends mehr vor (auch nicht in der Kurzanleitung)
    await expect(page.locator('#mathKeypad .mathkey[aria-label="Leere Menge"]')).toHaveText('∅');
    expect(await page.evaluate(() => document.body.innerText.includes('⚡'))).toBe(false);
    // 1.2.4: Wurzeltaste zeigt ein von MathLive gesetztes Wurzelzeichen (\sqrt{\square}), kein HTML-Ersatz √ + □;
    // die Formel ist für Hilfsmittel verborgen, der Name bleibt „Wurzel“, die Taste behält ihre Größe
    const wurzel = page.locator('#mathKeypad .mathkey[aria-label="Wurzel"]');
    await expect(wurzel.locator('math-field')).toHaveCount(1);
    expect(await wurzel.locator('math-field').evaluate((f) => f.value)).toBe('\\sqrt{\\square}');
    await expect(wurzel.locator('.key-root')).toHaveCount(0);
    await expect(wurzel.locator('.tasten-formel')).toHaveAttribute('aria-hidden', 'true');
    const tw = await wurzel.boundingBox(), tp = await t.taste('plus').boundingBox();
    expect([Math.round(tw.width), Math.round(tw.height)]).toEqual([Math.round(tp.width), Math.round(tp.height)]);
    // … und fügt beim Klick auf das Formelbild weiterhin eine Wurzel ein
    await t.feld('nextEq'); await t.drücke('Wurzel', '2');
    expect(await t.wert('nextEq')).toBe('\\sqrt2'); // MathLive-Schreibweise für \sqrt{2}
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
    // 1.2.0: kein zusätzliches „✓ gelöst“ und kein Umformungsstrich mehr in der letzten Zeile
    await expect(page.locator('.historyline').last().locator('.opwrap')).toBeEmpty();
    await expect(page.locator('.historyline').last()).not.toContainText('gelöst');
    await expect(page.locator('#nextRow')).toBeHidden();
    await expect(page.locator('#check')).toBeDisabled();
    expect((await t.zustand()).belohnungen).toBe(1);
  });

  test('O03 Fehler: Rückmeldung rot, Verlauf und Eingaben bleiben, Korrektur möglich', async ({ trainer: t, page }) => {
    await t.aufgabe('3x+6=15');
    await t.feld('operation'); await t.drücke('minus', '6');
    await t.feld('nextEq'); await t.drücke('x', 'gleich', '3');
    await t.prüfen();
    await expect(t.feedback()).toHaveText('Deine umgeformte Gleichung passt nicht zur angegebenen Umformung. Überprüfe deine Umformungsoperation.');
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

  test('O06 Unlösbare Gleichung: Lösungsmengenfeld erscheint, ℝ falsch, ∅ richtig', async ({ trainer: t, page }) => {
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

// Änderungswünsche des Auftraggebers zu Version 1.2.0 (15_Version-1.2.0/01_Aenderungen.md)
test.describe('V – Änderungen 1.2.0', () => {
  test('V01 Gleichungsfeld heißt „umgeformte Gleichung“ (Platzhalter und Name für Bildschirmleser)', async ({ trainer: t, page }) => {
    const f = page.locator('#nextEq');
    await expect(f).toHaveAttribute('aria-label', 'umgeformte Gleichung');
    expect(await f.getAttribute('placeholder')).toContain('{umgeformte Gleichung}');
    await expect(page.locator('main')).not.toContainText('neue Gleichung');
    await t.aufgabe('3x=9');
    await t.feld('operation'); await t.drücke('geteilt', '3');
    await t.prüfen();
    await expect(t.feedback()).toHaveText('Gib die umgeformte Gleichung ein.');
  });

  test('V02 Fokusrahmen des Umformungsfelds vollständig sichtbar, in allen fünf Levels', async ({ trainer: t, page }) => {
    for (const level of [1, 2, 3, 4, 5]) {
      await t.klick(page.locator(`.lvl[data-level="${level}"]`));
      await t.feld('operation');
      const m = await page.evaluate(() => {
        const f = document.getElementById('operation'), zeile = f.closest('.historyline');
        const s = getComputedStyle(f), rand = parseFloat(s.outlineWidth) + parseFloat(s.outlineOffset);
        const a = f.getBoundingClientRect(), z = zeile.getBoundingClientRect();
        // Die Zeile schneidet an ihrem Rand ab (overflow); der Rahmen muss auf allen Seiten hineinpassen.
        return { rand, stil: s.outlineStyle, oben: a.top - rand - z.top, rechts: z.right - (a.right + rand), unten: z.bottom - (a.bottom + rand), links: a.left - rand - z.left };
      });
      expect(m.stil, `Level ${level}`).not.toBe('none');
      expect(m.rand, `Level ${level}`).toBeGreaterThan(0);
      for (const seite of ['oben', 'rechts', 'unten', 'links']) expect(m[seite], `Level ${level}, ${seite}`).toBeGreaterThanOrEqual(-0.5);
    }
  });

  for (const [aufgabe, op, aussage, taste, code] of [['3x+5=3x+7', ['minus', '3', 'x'], ['5', 'gleich', '7'], 'Leere Menge', 'P05'], ['2x+1=2x+1', ['minus', '2', 'x'], ['1', 'gleich', '1'], 'Reelle Zahlen', 'P06']]) {
    test(`V03–V05 ${code}: 𝕃 mit Doppelstrich, Belohnung sichtbar im Bild, kein „✓ gelöst“`, async ({ trainer: t, page }) => {
      await t.aufgabe(aufgabe);
      await t.feld('operation'); await t.drücke(...op);
      await t.feld('nextEq'); await t.drücke(...aussage);
      await t.prüfen();
      // 𝕃 von MathLive gesetzt (\mathbb{L}), wie ℝ auf der Taste
      await expect(page.locator('#mengenZeile')).toBeVisible();
      expect(await page.locator('.mengen-L math-field').evaluate((m) => m.value)).toBe('\\mathbb{L}=');
      await expect(page.locator('.mengen-L')).toHaveAttribute('aria-hidden', 'true');
      await t.drücke(taste); await t.prüfen();
      expect((await t.zustand()).feedback).toBe(code);
      await expect(page.locator('#successReward')).toBeVisible();
      await expect(page.locator('#successReward .reward-figure')).toBeInViewport();
      await expect(t.feedback()).toBeInViewport();
      expect((await t.zustand()).belohnungen).toBe(1);
      await expect(page.locator('.historyline').last().locator('.opwrap')).toBeEmpty();
      await expect(page.locator('#task')).not.toContainText('gelöst');
      // 1.3.1 (Meldung des Auftraggebers): erst 𝕃-Zeile, dann der Satz, darunter die Belohnung, dann „Schritt prüfen“
      const lage = await page.evaluate(() => {
        const r = (id) => document.getElementById(id).getBoundingClientRect();
        return { menge: r('mengenZeile').bottom, satzOben: r('feedback').top, satzUnten: r('feedback').bottom,
          belohnungOben: r('successReward').top, belohnungUnten: r('successReward').bottom, pruefen: r('check').top };
      });
      expect(lage.satzOben).toBeGreaterThanOrEqual(lage.menge);
      expect(lage.belohnungOben).toBeGreaterThanOrEqual(lage.satzUnten);
      expect(lage.pruefen).toBeGreaterThanOrEqual(lage.belohnungUnten);
      // Neue Aufgabe: Belohnungsplatz wieder unter der Aufgabe, Satz über „Schritt prüfen“
      await t.aufgabe('x+1=2');
      expect(await page.evaluate(() => [document.getElementById('task').nextElementSibling.id, document.getElementById('feedback').nextElementSibling.id])).toEqual(['successReward', 'check']);
    });
  }

  test('V06 P03: Belohnung auch bei eindeutiger Lösung im sichtbaren Bildausschnitt', async ({ trainer: t, page }) => {
    await t.aufgabe('3x+6=15');
    await t.feld('operation'); await t.drücke('minus', '6');
    await t.feld('nextEq'); await t.drücke('3', 'x', 'gleich', '9');
    await t.prüfen();
    await t.drücke('geteilt', '3');
    await t.feld('nextEq'); await t.drücke('x', 'gleich', '3');
    await t.prüfen();
    expect((await t.zustand()).feedback).toBe('P03');
    await expect(page.locator('#successReward .reward-figure')).toBeInViewport();
    await expect(t.feedback()).toBeInViewport();
  });
  test('V07 (1.2.1) −7=1x, Umformung :1, −7=x wird als Lösung bestätigt (Fehlerbericht des Auftraggebers)', async ({ trainer: t, page }) => {
    await t.aufgabe('-7-6x=-5x');
    await t.feld('operation'); await t.drücke('plus', '6', 'x');
    await t.feld('nextEq'); await t.drücke('minus', '7', 'gleich', '1', 'x');
    await t.prüfen();
    expect((await t.zustand()).feedback).toBe('L01');
    await t.drücke('geteilt', '1');
    await t.feld('nextEq'); await t.drücke('minus', '7', 'gleich', 'x');
    await t.prüfen();
    const z = await t.zustand();
    expect([z.feedback, z.weg]).toEqual(['P03', 'abgeschlossen']);
    await expect(page.locator('#successReward .reward-figure')).toBeInViewport();
  });
  test('V08 (1.2.2) ausgewählter Hintergrund-Farbkreis zeigt seine Farbe und den Ring', async ({ trainer: t, page }) => {
    const farben = async () => page.evaluate(() => [...document.querySelectorAll('.bg-swatch')].map((b) => {
      const s = getComputedStyle(b);
      const soll = document.createElement('div'); soll.style.color = b.dataset.bg; document.body.append(soll);
      const erwartet = getComputedStyle(soll).color; soll.remove();
      return { aktiv: b.classList.contains('active'), farbe: s.backgroundColor, erwartet, ring: s.outlineStyle };
    }));
    for (const nr of [0, 3]) {
      await t.klick(page.locator('.bg-swatch').nth(nr));
      const f = await farben();
      for (const k of f) expect(k.farbe).toBe(k.erwartet);
      expect(f.filter((k) => k.aktiv).length).toBe(1);
      expect(f[nr].aktiv).toBe(true);
      expect(f[nr].ring).not.toBe('none');
    }
  });

  test('V10 (1.2.6) nach dem Lösen: keine Leerräume, Satz direkt unter der Gleichung, Lösung als Bruch = Dezimalzahl (Meldungen des Auftraggebers)', async ({ trainer: t, page }) => {
    test.setTimeout(90_000); // drei Bildschirmbreiten, je ein vollständiger Lösungsweg
    for (const breite of [620, 390, 1280]) {
      await page.setViewportSize({ width: breite, height: 900 });
      await t.aufgabe('-18=-4x');
      await t.feld('operation'); await t.drücke('geteilt', 'minus', '4');
      await t.feld('nextEq'); await t.drücke('4', 'Komma', '5', 'gleich', 'x');
      await t.prüfen();
      expect((await t.zustand()).feedback).toBe('P03');
      const m = await page.evaluate(() => {
        const z = [...document.querySelectorAll('.historyline')];
        const r = (e) => e.getBoundingClientRect();
        const haken = (e) => getComputedStyle(e.querySelector('.history-equation'), '::after').content;
        const fb = document.getElementById('feedback');
        return { erste: r(z[0]).height, letzte: r(z[1]).height, haken: [haken(z[0]), haken(z[1])],
          reihenfolge: [fb.previousElementSibling.id, fb.nextElementSibling.id],
          satzAbstand: r(fb).top - r(z[1]).bottom, belohnungAbstand: r(document.getElementById('successReward')).top - r(fb).bottom,
          loesung: fb.querySelector('math-field').value };
      });
      // vorher bei 620 px: letzte Zeile 207 px (Platzhalter in der 18-px-Strichspalte zeichenweise umbrochen)
      expect(m.letzte, `Breite ${breite}`).toBeLessThanOrEqual(m.erste + 2);
      expect(m.haken).toEqual(['"✓"', 'none']);                 // kein Häkchen nach der fertigen Gleichung
      expect(m.reihenfolge).toEqual(['task', 'successReward']);  // Satz zwischen Gleichung und Belohnung
      expect(m.satzAbstand, `Breite ${breite}`).toBeLessThan(40);
      expect(m.belohnungAbstand, `Breite ${breite}`).toBeLessThan(40);
      expect(m.loesung).toBe('x=\\frac{9}{2}=4{,}5');
    }
    // Neue Aufgabe: Satz wieder über „Schritt prüfen“, wie im Original
    await t.aufgabe('x+1=2');
    expect(await page.evaluate(() => document.getElementById('feedback').nextElementSibling.id)).toBe('check');
  });

  test('V11 (1.2.6) Lösungsangabe: ganz ohne Zusatz, nicht abbrechend mit ≈ auf zwei Stellen; Nummernblock-Divisionszeichen ergibt ÷; ÷-Taste von MathLive gesetzt', async ({ trainer: t, page }) => {
    test.setTimeout(60_000); // drei Lösungswege
    const loesung = () => page.locator('#feedback math-field').evaluate((f) => f.value);
    await t.aufgabe('2x=6');
    await t.feld('operation'); await t.drücke('geteilt', '2');
    await t.feld('nextEq'); await t.drücke('x', 'gleich', '3');
    await t.prüfen();
    expect(await loesung()).toBe('x=3');
    await t.aufgabe('3x=1');
    await t.feld('operation'); await t.drücke('geteilt', '3');
    await t.feld('nextEq'); await t.drücke('x', 'gleich', '0', 'Komma', '3', '3');
    await t.prüfen();
    expect((await t.zustand()).feedback).toBe('P04');
    expect(await loesung()).toBe('x=\\frac{1}{3}\\approx 0{,}33');
    // Divisionszeichen des Nummernblocks im Umformungsfeld (vorher: Bruch)
    await t.aufgabe('2x=6');
    await t.feld('operation');
    await page.keyboard.press('NumpadDivide'); await page.keyboard.type('2');
    expect(await t.wert('operation')).toBe('\\div2');
    // ÷-Taste: Formelbild von MathLive, Name bleibt „geteilt“
    const taste = page.locator('#mathKeypad .mathkey[aria-label="geteilt"]');
    expect(await taste.locator('math-field').evaluate((f) => f.value)).toBe('\\div');
    await expect(taste.locator('.tasten-formel')).toHaveAttribute('aria-hidden', 'true');
  });

  test('V13 (1.3.1) Knopf- und Tastentext in der Schriftfarbe der Seite, ausgewählte Knöpfe weiß', async ({ trainer: t, page }) => {
    const farben = await page.evaluate(() => {
      const f = (s) => [...document.querySelectorAll(s)].map((e) => getComputedStyle(e).color);
      return { normal: f('#arbeitsblatt, #newTask, .lvl:not(.active), #mathKeypad .mathkey'), aktiv: f('.lvl.active'), pruefen: f('#check'), seite: getComputedStyle(document.body).color };
    });
    expect(farben.seite).toBe('rgb(23, 23, 23)');
    expect(farben.normal.length).toBeGreaterThan(30);
    expect([...new Set(farben.normal)]).toEqual(['rgb(23, 23, 23)']);
    expect(farben.aktiv).toEqual(['rgb(255, 255, 255)']);
    expect(farben.pruefen).toEqual(['rgb(255, 255, 255)']);
    expect(t.fehler).toEqual([]);
  });

  test('V12 (1.3.0) Gleichung in zwei Hälften: linke und rechte Seite auf derselben Grundlinie (Aufgabe und Verlauf)', async ({ trainer: t, page }) => {
    // Gemessen wird die Schrift im Bildschirmfoto (keine MathLive-Interna): Ziffern stehen auf der Grundlinie,
    // ihre Ober- und Unterkante muss links und rechts gleich hoch liegen. Vorher lag die linke Seite bis 1,8 px tiefer.
    const tinte = async (loc) => {
      const [bild, bb] = [(await loc.screenshot()).toString('base64'), await loc.boundingBox()];
      const [oben, unten, hoehe] = await page.evaluate(async (d) => {
        const bmp = new Image(); bmp.src = 'data:image/png;base64,' + d; await bmp.decode();
        const c = document.createElement('canvas'); c.width = bmp.width; c.height = bmp.height;
        const g = c.getContext('2d'); g.drawImage(bmp, 0, 0);
        const px = g.getImageData(0, 0, bmp.width, bmp.height).data; let o = -1, u = -1;
        for (let y = 0; y < bmp.height; y++) for (let x = 0; x < bmp.width; x++) { const k = (y * bmp.width + x) * 4; if (px[k] + px[k + 1] + px[k + 2] < 300) { if (o < 0) o = y; u = y; } }
        return [o, u, bmp.height];
      }, bild);
      const s = bb.height / hoehe; // Gerätepixel → CSS-Pixel
      return [bb.y + oben * s, bb.y + (unten + 1) * s];
    };
    const vergleiche = async (zeile, wo) => {
      const f = zeile.locator('.gleichung math-field');
      const [l, r] = [await tinte(f.nth(0)), await tinte(f.nth(1))];
      expect(Math.abs(l[0] - r[0]), `${wo}: Oberkante`).toBeLessThanOrEqual(0.6);
      expect(Math.abs(l[1] - r[1]), `${wo}: Unterkante`).toBeLessThanOrEqual(0.6);
    };
    for (const breite of [1280, 390]) {
      await page.setViewportSize({ width: breite, height: 900 });
      await t.aufgabe('-8=-8z-1', 'z');                    // Beispiel aus dem Bildschirmfoto des Auftraggebers
      await vergleiche(page.locator('#task'), `${breite}px Aufgabe`);
      await t.feld('operation'); await t.drücke('plus', '1');
      await t.feld('nextEq'); await t.drücke('minus', '7', 'gleich', 'minus', '8', 'z');
      await t.prüfen();
      await vergleiche(page.locator('.historyline').nth(1), `${breite}px Verlauf`);
    }
  });

  test('V14 (1.3.1) Gleichheitszeichen mittig: Gleichung in zwei Hälften so breit wie als eine Formel (Meldung des Auftraggebers)', async ({ trainer: t, page }) => {
    // In einer Formel setzt MathLive links und rechts vom „=“ denselben Abstand. Die geteilte Gleichung (Aufgabe, Verlauf)
    // muss daher genauso breit gezeichnet sein wie dieselbe Gleichung als eine Formel an derselben Stelle (gleiche Schrift).
    // Gemessen wird die Tinte im Bildschirmfoto (keine MathLive-Interna). Vorher war die geteilte Fassung rund 7 px breiter.
    const tintenbreite = async (loc) => page.evaluate(async (d) => {
      const bmp = new Image(); bmp.src = 'data:image/png;base64,' + d; await bmp.decode();
      const c = document.createElement('canvas'); c.width = bmp.width; c.height = bmp.height;
      const g = c.getContext('2d'); g.drawImage(bmp, 0, 0); const px = g.getImageData(0, 0, c.width, c.height).data;
      let l = -1, r = -1;
      for (let x = 0; x < c.width; x++) for (let y = 0; y < c.height; y++) { const k = (y * c.width + x) * 4; if (px[k] + px[k + 1] + px[k + 2] < 450) { if (l < 0) l = x; r = x; break; } }
      return (r - l + 1) / window.devicePixelRatio;
    }, (await loc.screenshot()).toString('base64'));
    const vergleiche = async (gleichung, wo) => {
      // Vergleichsformel direkt hinter der Gleichung, in derselben Zeile und Schrift
      await gleichung.evaluate((gl) => {
        const m = document.createElement('math-field'); m.className = 'formel'; m.id = 'vergleichsformel'; m.readOnly = true;
        m.value = gl.dataset.latex; gl.after(m);
      });
      const vergleich = page.locator('#vergleichsformel');
      await expect.poll(() => vergleich.evaluate((m) => m.getBoundingClientRect().width)).toBeGreaterThan(20);
      const [geteilt, eins] = [await tintenbreite(gleichung), await tintenbreite(vergleich)];
      await vergleich.evaluate((m) => m.remove());
      expect(Math.abs(geteilt - eins), `${wo}: geteilt ${geteilt} px, eine Formel ${eins} px`).toBeLessThanOrEqual(1.5);
    };
    for (const breite of [1280, 390]) {
      await page.setViewportSize({ width: breite, height: 900 });
      await t.aufgabe('3x+5=2x+7');
      await vergleiche(page.locator('#task .gleichung'), `${breite}px Aufgabe`);
      await t.feld('operation'); await t.drücke('minus', '2', 'x');
      await t.feld('nextEq'); await t.drücke('x', 'plus', '5', 'gleich', '7');
      await t.prüfen();
      await vergleiche(page.locator('.historyline').nth(1).locator('.gleichung'), `${breite}px Verlauf`);
    }
    expect(t.fehler).toEqual([]);
  });

  test('V09 (1.2.6) Urheberrechtsvermerk und MathLive-Hinweis; gebündelte Fassung verkleinert, ohne Kommentare', async ({ trainer: t, page, trainerPfad }) => {
    const fuss = page.locator('footer.rechtehinweis');
    await expect(fuss).toBeVisible();
    await expect(fuss).toContainText('© 2026 mathe-abc.de');
    await expect(fuss).toContainText('Kopieren, Verändern und Weitergeben des Programmcodes nicht gestattet');
    await expect(fuss).toContainText('MathLive © Arno Gourdol (MIT-Lizenz)');
    expect(await fuss.evaluate((f) => getComputedStyle(f).color)).toBe('rgb(97, 97, 97)');
    if (trainerPfad === '/trainer/') return;
    const html = await (await page.request.get(trainerPfad)).text();
    const skript = html.slice(html.indexOf('<script type="module">') + 22, html.lastIndexOf('</script>')).trim();
    expect(skript.startsWith('/*! Gleichungstrainer © 2026 mathe-abc.de.')).toBe(true);
    expect(skript.split('\n').length).toBeLessThan(10);                        // verkleinert
    expect(html).not.toMatch(/Phase 1[0-3]|Auftraggeber|Original §/);         // keine Entwicklungskommentare
    expect(html).toContain('<!-- © 2026 mathe-abc.de. Alle Rechte vorbehalten.');
    expect((await page.request.get(`${trainerPfad}vendor/mathlive/0.107.1/LICENSE.txt`)).ok()).toBe(true);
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
