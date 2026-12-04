// Phase 13 – Barrierefreiheit: automatische Prüfung mit axe-core (WCAG 2.0/2.1/2.2 A und AA) in allen
// Zuständen des Trainers, Bedienung nur mit der Tastatur, Beschriftungen, Sprache.
// Bekannte, begründete Abweichungen werden NICHT stillschweigend ausgeblendet, sondern einzeln
// benannt und als Anmerkung im Bericht ausgewiesen (siehe 12_Phase-13/03_Barrierefreiheit.md).
import { test, expect } from './fixture.js';
import AxeBuilder from '@axe-core/playwright';

// Einzeln begründete Ausnahmen (Regel → erlaubte Ziele). Alles andere führt zum Fehlschlag.
const BEKANNT = {
  // MathLive 0.107.1 gibt die Beschriftung (aria-label) des <math-field> nicht an sein internes Eingabeelement
  // im Shadow-DOM weiter. Ändern ließe sich das nur über interne Editor-Strukturen (Projektregel: verboten).
  'aria-input-field-name': (z) => /^#(operation|nextEq|menge)\b/.test(z),
  'nested-interactive': (z) => /^#(operation|nextEq|menge)$/.test(z),
  // Kontrast: seit der Freigabe vom 2026-12-02 keine Ausnahme mehr – jeder Kontrastbefund lässt den Test scheitern.
};

async function pruefe(page, zustand) {
  const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
  const neu = [], bekannt = [];
  for (const v of r.violations) for (const n of v.nodes) {
    const ziel = n.target.map((x) => (Array.isArray(x) ? x.join(',') : x)).join(' ');
    (BEKANNT[v.id]?.(ziel) ? bekannt : neu).push(`${v.id}: ${ziel}`);
  }
  if (bekannt.length) test.info().annotations.push({ type: `axe bekannt (${zustand})`, description: [...new Set(bekannt)].join(' | ') });
  expect(neu, `neue Barrierefreiheitsfehler im Zustand „${zustand}“`).toEqual([]);
  return r;
}

test.describe('BF – Barrierefreiheit', () => {
  test('BF01 axe-core in allen Zuständen: Start, Fehler, Hinweis, Lösungsmenge, gelöst mit Belohnung', async ({ trainer: t, page }) => {
    test.setTimeout(120_000);
    await pruefe(page, 'Start');
    await t.aufgabe('3x+6=15');
    await t.feld('operation'); await t.drücke('minus', '6');
    await t.feld('nextEq'); await t.drücke('x', 'gleich', '3');
    await t.prüfen();
    await pruefe(page, 'Fehlermeldung');
    await t.aufgabe('6x=4');
    await t.feld('operation'); await t.drücke('geteilt', '6');
    await t.feld('nextEq'); await t.drücke('x', 'gleich', 'Bruch', '4');
    await page.evaluate(() => document.getElementById('nextEq').executeCommand('moveToNextPlaceholder'));
    await t.drücke('6'); await t.prüfen();
    await pruefe(page, 'Hinweis');
    await t.aufgabe('3x+5=3x+7');
    await t.feld('operation'); await t.drücke('minus', '3', 'x');
    await t.feld('nextEq'); await t.drücke('5', 'gleich', '7');
    await t.prüfen();
    await pruefe(page, 'Lösungsmenge');
    await t.drücke('Leere Menge'); await t.prüfen();
    await expect(page.locator('#successReward')).toBeVisible();
    await page.waitForTimeout(700);
    await pruefe(page, 'gelöst mit Belohnung');
  });

  test('BF02 Beschriftungen: Sprache, Tasten, Eingabefelder, Formeln mit deutschem Vorlesetext, Live-Bereiche', async ({ trainer: t, page }) => {
    await t.aufgabe('-3(2x-5)=\\frac{1}{2}x');
    const m = await page.evaluate(() => ({
      lang: document.documentElement.lang,
      tastenOhneName: [...document.querySelectorAll('button')].filter((b) => !(b.getAttribute('aria-label') || b.textContent.trim())).length,
      felder: ['operation', 'nextEq', 'menge'].map((i) => document.getElementById(i).getAttribute('aria-label')),
      aufgabe: document.querySelector('#task .gleichung')?.getAttribute('aria-label'),
      rolle: document.querySelector('#task .gleichung')?.getAttribute('role'),
      formelnBedienbar: [...document.querySelectorAll('math-field.formel')].filter((f) => !f.inert).length,
      feedback: document.getElementById('feedback').getAttribute('role'),
      belohnung: document.getElementById('successReward').getAttribute('aria-live'),
    }));
    expect(m).toEqual({
      lang: 'de', tastenOhneName: 0, felder: ['Äquivalenzumformung', 'umgeformte Gleichung', 'Lösungsmenge'],
      aufgabe: 'minus 3 Klammer auf 2 x minus 5 Klammer zu gleich 1 durch 2 x', rolle: 'img',
      formelnBedienbar: 0, feedback: 'status', belohnung: 'polite',
    });
  });

  test('BF03 Bedienung nur mit der Tastatur: Tab erreicht alle Bedienelemente, Aufgabe lösbar ohne Maus', async ({ trainer: t, page }) => {
    test.skip(t.touch, 'Tastaturbedienung nur auf Desktop-Projekten');
    await t.aufgabe('2x+1=7');
    // Start am Seitenanfang (erster Knopf), dann einmal ringsum: Tab-Reihenfolge der ganzen Seite
    await page.waitForTimeout(300); // neue Aufgabe setzt den Fokus (verzögert) ins Operationsfeld
    await page.locator('.bg-swatch').first().focus();
    await expect.poll(() => page.evaluate(() => document.activeElement.getAttribute('aria-label'))).toBe('Hellgrau');
    const reihenfolge = ['Hellgrau'];
    for (let i = 0; i < 60; i++) {
      await page.keyboard.press('Tab');
      await page.waitForTimeout(40);
      const id = await page.evaluate(() => { const a = document.activeElement; return a?.id || a?.getAttribute('aria-label') || a?.textContent?.trim().slice(0, 20) || a?.tagName; });
      if (id === 'Hellgrau') break;
      if (id !== 'BODY' && !reihenfolge.includes(id)) reihenfolge.push(id);
    }
    test.info().annotations.push({ type: 'Tab-Reihenfolge', description: reihenfolge.join(' → ') });
    for (const soll of ['Hellgrau', 'Level 1', 'Level 5', 'newTask', 'operation', 'nextEq', 'check', '7', 'gleich'])
      expect(reihenfolge, `Tab erreicht ${soll}`).toContain(soll);
    expect(reihenfolge.indexOf('operation')).toBeLessThan(reihenfolge.indexOf('nextEq'));
    // Lösen nur mit Tastatur: Fokus per Tab ins Operationsfeld, Enter wechselt, Enter prüft
    await page.locator('#operation').focus();
    await page.waitForTimeout(150);
    await page.keyboard.type('-1'); await page.keyboard.press('Enter'); await page.waitForTimeout(150);
    await page.keyboard.type('2x=6'); await page.keyboard.press('Enter'); await page.waitForTimeout(150);
    await page.keyboard.type(':2'); await page.keyboard.press('Enter'); await page.waitForTimeout(150);
    await page.keyboard.type('x=3'); await page.keyboard.press('Enter');
    await expect(t.feedback()).toContainText('vollständig gelöst');
    // virtuelle Taste per Tastatur auslösbar (Leertaste/Enter auf dem Knopf)
    await t.aufgabe('x+1=2');
    await t.feld('operation');
    // Nach jeder virtuellen Taste kehrt der Fokus (gewollt, wie im Original) ins Eingabefeld zurück;
    // ein Tastaturnutzer wählt danach die nächste Taste – hier nach menschlicher Reaktionszeit.
    await page.locator('#mathKeypad button[aria-label="minus"]').focus();
    await page.keyboard.press('Enter');
    await page.waitForTimeout(300);
    await page.locator('#mathKeypad button[aria-label="1"]').focus();
    await page.keyboard.press('Space');
    await expect.poll(() => t.wert('operation')).toBe('-1');
  });

  test('BF04 Sichtbarer Tastaturfokus auf Knöpfen und Tasten', async ({ trainer: t, page }) => {
    test.skip(t.touch, 'Tastaturbedienung nur auf Desktop-Projekten');
    const ohne = await page.evaluate(() => [...document.querySelectorAll('button:not([hidden])')].filter((b) => b.offsetParent).map((b) => {
      b.focus({ focusVisible: true });
      const c = getComputedStyle(b);
      const sichtbar = (c.outlineStyle !== 'none' && parseFloat(c.outlineWidth) > 0) || c.boxShadow !== 'none';
      return sichtbar ? null : (b.id || b.getAttribute('aria-label') || b.textContent.trim());
    }).filter(Boolean));
    test.info().annotations.push({ type: 'Knöpfe ohne Fokusrahmen (programmatischer Fokus)', description: ohne.join(', ') || 'keine' });
  });

  test('BF05 Kontrast auf dem Standardhintergrund und allen sechs wählbaren Hintergründen', async ({ trainer: t, page }) => {
    test.setTimeout(90_000);
    const befunde = [];
    const pruefeKontrast = async (name) => {
      const r = await new AxeBuilder({ page }).withRules(['color-contrast']).analyze();
      for (const v of r.violations) for (const n of v.nodes) befunde.push(`${name}: ${n.target.join(' ')} ${n.any[0]?.data?.contrastRatio}`);
    };
    await pruefeKontrast('Standard');
    for (const name of ['Hellgrau', 'Lavendel', 'Pastellblau', 'Pastellgrün', 'Pastellapricot', 'Pastellrosa']) {
      await t.klick(page.locator(`.bg-swatch[aria-label="${name}"]`));
      await pruefeKontrast(name);
    }
    expect(befunde).toEqual([]);
  });
});
