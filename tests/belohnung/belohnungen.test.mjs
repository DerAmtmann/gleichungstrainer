// Phase 11 – Belohnungsmodul M10 ohne Browser: Übereinstimmung mit dem Quelltext der Referenz,
// Zufallsauswahl, Einmaligkeit je Aufgabe. Browserseitige Gleichheit (Markup, Animationen) prüft
// tests/oberflaeche/belohnung.spec.js gegen die ausgeführte Originaldatei.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { BELOHNUNGSFIGUREN, belohnungsHtml, waehleFigur, erstelleBelohnung } from '../../src/baukasten/belohnung/belohnungen.js';

const ORIGINAL = fs.readFileSync(new URL('../../01_Originale/Gleichungstrainer_P78_B201(2).html', import.meta.url), 'utf8');
const ORIGINAL_CSS = fs.readFileSync(new URL('../../src/baukasten/layout/original.css', import.meta.url), 'utf8');

/** Attrappe für #successReward (nur die von M10 benutzten Eigenschaften). */
function bereich() {
  const burst = { offsetWidth: 170, style: { animation: '' }, reflows: 0 };
  return {
    hidden: true, innerHTML: '', burst,
    querySelector(sel) { return sel === '.reward-burst' && this.innerHTML.includes('reward-burst') ? burst : null; },
  };
}

test('BN01 Figuren = rewardFigures der Referenz (Reihenfolge und Zeichen)', () => {
  const m = ORIGINAL.match(/var rewardFigures=(\[[^\]]*\]);/);
  assert.ok(m, 'rewardFigures in der Referenz gefunden');
  assert.deepEqual([...BELOHNUNGSFIGUREN], JSON.parse(m[1]));
});

test('BN02 Markup = showReward der Referenz (aus dem Quelltext ausgewertet)', () => {
  const m = ORIGINAL.match(/r\.innerHTML=('<div class="reward-burst"[\s\S]*?<\/div>');/);
  assert.ok(m, 'Markup in showReward gefunden');
  for (const figure of BELOHNUNGSFIGUREN) {
    const original = new Function('figure', `return ${m[1]};`)(figure); // nur das Zeichenkettenliteral der Referenz
    assert.equal(belohnungsHtml(figure), original);
  }
});

test('BN03 Animationen und Maße stammen aus dem wörtlichen Original-CSS', () => {
  for (const s of ['@keyframes reward-pop', '@keyframes reward-float', '@keyframes reward-spark',
    'animation:reward-pop .55s cubic-bezier(.2,.9,.3,1.25) both', 'animation:reward-float 1.2s ease-in-out infinite alternate',
    'animation:reward-spark 1.15s ease-out infinite', '.reward-star.s4{right:20px;bottom:15px;animation-delay:.62s}']) {
    assert.ok(ORIGINAL_CSS.includes(s), s);
    assert.ok(ORIGINAL.includes(s), s);
  }
});

test('BN04 Auswahl wie im Original: floor(random·6), jede Figur erreichbar, Randwerte', () => {
  BELOHNUNGSFIGUREN.forEach((f, k) => {
    assert.equal(waehleFigur(() => k / 6), f);
    assert.equal(waehleFigur(() => (k + 1) / 6 - 1e-12), f);
  });
  assert.equal(waehleFigur(() => 0), '🦄');
  assert.equal(waehleFigur(() => 0.9999999999999999), '🎉');
});

test('BN05 Gleichverteilung mit Math.random (60 000 Ziehungen, Chi-Quadrat, α = 0,001)', () => {
  const n = 60000, h = new Map(BELOHNUNGSFIGUREN.map((f) => [f, 0]));
  for (let i = 0; i < n; i++) { const f = waehleFigur(); h.set(f, h.get(f) + 1); }
  const e = n / 6;
  const chi2 = [...h.values()].reduce((s, o) => s + (o - e) ** 2 / e, 0);
  assert.ok(chi2 < 20.515, `Chi² = ${chi2.toFixed(2)} (Grenze 20,515 bei 5 Freiheitsgraden)`);
  console.log(`# Häufigkeiten ${[...h].map(([f, c]) => f + c).join(' ')}, Chi² = ${chi2.toFixed(2)}`);
});

test('BN06 zeige: sichtbar, Markup, Neustart der Einblendanimation', () => {
  const b = bereich();
  const bel = erstelleBelohnung(b, { zufall: () => 0.5 });
  assert.equal(bel.zeige(1), '🌟');
  assert.equal(b.hidden, false);
  assert.equal(b.innerHTML, belohnungsHtml('🌟'));
  assert.equal(b.burst.style.animation, '', 'Animation nach Neustart wieder aus dem Stylesheet');
});

test('BN07 höchstens eine Belohnung je Aufgabe, auch bei mehrfachem Auslösen', () => {
  const b = bereich();
  let z = 0;
  const bel = erstelleBelohnung(b, { zufall: () => (z++ % 6) / 6 });
  assert.equal(bel.zeige('a'), '🦄');
  assert.equal(bel.zeige('a'), null);
  assert.equal(bel.zeige('a'), null);
  assert.equal(bel.anzahl(), 1);
  assert.equal(b.innerHTML, belohnungsHtml('🦄'), 'erste Belohnung bleibt unverändert stehen');
  assert.equal(bel.zeige('b'), '🎂', 'neue Aufgabe darf belohnt werden');
  assert.equal(bel.anzahl(), 2);
});

test('BN08 zuruecksetzen/verberge wie hideReward: versteckt und leer; danach erneut belohnbar', () => {
  const b = bereich();
  const bel = erstelleBelohnung(b, { zufall: () => 0 });
  bel.zeige(7);
  bel.verberge();
  assert.equal(b.hidden, true); assert.equal(b.innerHTML, '');
  assert.equal(bel.zeige(7), null, 'verberge allein hebt die Sperre nicht auf');
  bel.zuruecksetzen();
  assert.equal(b.hidden, true); assert.equal(b.innerHTML, '');
  assert.equal(bel.zeige(7), '🦄', 'nach Zurücksetzen (neue Aufgabe) wieder möglich');
});

test('BN09 fehlende Kennung oder fehlender Bereich werden abgewiesen', () => {
  assert.throws(() => erstelleBelohnung(null));
  const bel = erstelleBelohnung(bereich());
  assert.throws(() => bel.zeige());
  assert.throws(() => bel.zeige(null));
});

test('BN10 Modul ist unabhängig von Mathematik und MathLive (keine Importe)', () => {
  const q = fs.readFileSync(new URL('../../src/baukasten/belohnung/belohnungen.js', import.meta.url), 'utf8');
  assert.equal((q.match(/^\s*import\s/mg) ?? []).length, 0);
});
