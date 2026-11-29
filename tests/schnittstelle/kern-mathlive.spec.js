// Phase 6 – Schnittstelle MathLive (M6-Vorstufe: Labor ML-0.1.3, MathLive 0.107.1) → mathematischer Kern (M4).
// Eingabe über echte Klicks auf die Labortasten bzw. echte Tastendrücke; das von MathLive gelieferte
// ROHE LaTeX (ohne Normalisierung) wird unverändert an den Kern übergeben.
import { test, expect } from '../hilfen.js';
import { pruefeGleichung, pruefeOperation, pruefeLoesungsmenge } from '../../src/kern/index.js';

const kurz = (r) => {
  if (!r.ok) return r.fehler.code;
  const a = r.gleichung.analyse;
  return a.typ === 'eindeutig' ? `eindeutig ${a.loesung}` : a.typ;
};

async function gleichung(labor, id, v = 'x') {
  const roh = await labor.roh(id);
  test.info().annotations.push({ type: `LaTeX ${id}`, description: roh });
  return kurz(pruefeGleichung(roh, v));
}

test.describe('S – MathLive-LaTeX wird vom Kern exakt gelesen', () => {
  test('S01 Grundgleichung virtuell', async ({ labor }) => {
    await labor.aktiviere('b');
    await labor.drücke('3', 'x', '−', '7', '=', '2', 'x', '+', '5');
    expect(await gleichung(labor, 'b')).toBe('eindeutig 12');
  });

  test('S02 Klammer mit negativem Faktor virtuell', async ({ labor }) => {
    await labor.aktiviere('b');
    await labor.drücke('−', '3', '(', '2', 'x', '−', '5', ')', '=', 'x', '+', '1');
    expect(await gleichung(labor, 'b')).toBe('eindeutig 2');
  });

  test('S03 Bruch virtuell, Nenner per Tap/Klick', async ({ labor, page }) => {
    await labor.aktiviere('b');
    await labor.drücke('Bruch', '2', 'x', '+', '3');
    const p = await labor.tiefsterPunkt('b');
    if (labor.touch) await page.touchscreen.tap(p.x, p.y); else await page.mouse.click(p.x, p.y);
    await labor.drücke('5');
    await page.keyboard.press('ArrowRight');
    await labor.drücke('=', '7');
    expect(await gleichung(labor, 'b')).toBe('eindeutig 16');
  });

  test('S04 einstelliger Bruch physisch (MathLive-Kurzform \\frac73)', async ({ labor, page }) => {
    await labor.aktiviere('b');
    await page.keyboard.type('3x=7/3');
    expect(await labor.roh('b')).toMatch(/\\frac(73|\{7\}\{3\})/);
    expect(await gleichung(labor, 'b')).toBe('eindeutig 7/9');
  });

  test('S05 Dezimalkomma virtuell und physisch', async ({ labor, page }) => {
    await labor.aktiviere('b');
    await labor.drücke('2', ',', '5', 'x', '−', '1', ',', '7', '5', '=', '0');
    expect(await gleichung(labor, 'b')).toBe('eindeutig 7/10');
    await labor.aktiviere('c');
    await page.keyboard.type('0,5x=1,25');
    expect(await gleichung(labor, 'c')).toBe('eindeutig 5/2');
  });

  test('S06 Malpunkt virtuell und physisch (*), Minusklammer, Variable y', async ({ labor, page }) => {
    await labor.aktiviere('b');
    await labor.drücke('3', '·', 'y', '−', '(', 'y', '−', '4', ')', '=', '1', '0');
    expect(await gleichung(labor, 'b', 'y')).toBe('eindeutig 3');
    await labor.aktiviere('c');
    await page.keyboard.type('2*(z+1)=2z+2');
    expect(await gleichung(labor, 'c', 'z')).toBe('allgemeingueltig');
  });

  test('S07 unlösbar virtuell', async ({ labor }) => {
    await labor.aktiviere('b');
    await labor.drücke('3', 'x', '+', '5', '=', '3', 'x', '+', '7');
    expect(await gleichung(labor, 'b')).toBe('unloesbar');
  });

  test('S08 Fehlerfälle: leerer Bruch E03, Potenz E06, Wurzel E06, fremde Variable E05, Komma ohne Ziffer E03', async ({ labor, page }) => {
    await labor.aktiviere('b');
    await labor.drücke('Bruch', '=', '3');
    expect(await gleichung(labor, 'b')).toBe('E03');
    await labor.aktiviere('c');
    await page.keyboard.type('x^2=4');
    expect(await gleichung(labor, 'c')).toBe('E06');
    await labor.aktiviere('a');
    await labor.drücke('Wurzel', 'x', '=', '2');
    // Cursor blieb in der Wurzel: \sqrt{x=2} – Gleichheitszeichen innerhalb einer Struktur → E04
    expect(await labor.roh('a')).toBe('\\sqrt{x=2}');
    expect(await gleichung(labor, 'a')).toBe('E04');
    await labor.page.evaluate(() => { document.getElementById('a').value = ''; });
    await labor.drücke('Wurzel', 'x');
    await page.keyboard.press('ArrowRight');
    await labor.drücke('=', '2');
    expect(await gleichung(labor, 'a')).toBe('E06');
    await labor.aktiviere('d');
    await labor.drücke('x', '+', 'y', '=', '4');
    expect(await gleichung(labor, 'd')).toBe('E05');
  });

  test('S09 Komma ohne vorangehende Ziffer physisch → E03', async ({ labor, page }) => {
    await labor.aktiviere('b');
    await page.keyboard.type('x=,5');
    expect(await gleichung(labor, 'b')).toBe('E03');
  });

  test('S10 Operationen aus Feld A: T, −5x−6, ÷3, ·(−2)', async ({ labor }) => {
    const op = async (...tasten) => {
      await labor.aktiviere('a');
      await labor.page.evaluate(() => { document.getElementById('a').value = ''; });
      await labor.drücke(...tasten);
      const roh = await labor.roh('a');
      test.info().annotations.push({ type: 'LaTeX a', description: roh });
      const r = pruefeOperation(roh, 'x');
      if (!r.ok) return r.fehler.code;
      const o = r.operation;
      return { termumformung: 'T', addition: `+ ${o.summand?.a}|${o.summand?.b}`, multiplikation: `· ${o.faktor}`, division: `÷ ${o.divisor}` }[o.art];
    };
    expect(await op('T')).toBe('T');
    expect(await op('−', '5', 'x', '−', '6')).toBe('+ -5|-6');
    expect(await op('÷', '3')).toBe('÷ 3');
    expect(await op('·', '(', '−', '2', ')')).toBe('· -2');
    expect(await op('·', '0')).toBe('E09');
    expect(await op('÷', 'x')).toBe('E07');
  });

  test('S11 Lösungsmenge aus Feld D: ⚡ → ∅, ℝ', async ({ labor }) => {
    await labor.aktiviere('d');
    await labor.drücke('Leere Menge');
    expect(pruefeLoesungsmenge(await labor.roh('d')).menge).toBe('leer');
    await labor.page.evaluate(() => { document.getElementById('d').value = ''; });
    await labor.drücke('Reelle Zahlen');
    expect(pruefeLoesungsmenge(await labor.roh('d')).menge).toBe('reell');
  });
});
