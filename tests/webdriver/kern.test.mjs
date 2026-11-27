// Kern-Eingabetests über W3C-WebDriver (selenium-webdriver) – für Browser, die Playwright
// nicht steuern kann: echtes Safari (macOS) und Safari im iOS-/iPadOS-Simulator (safaridriver).
// Lokal auch gegen Chrome/Edge lauffähig, um die Tests selbst zu prüfen.
//
// Aufruf:  ZIEL=<chrome|edge|safari|safari-iphone-sim|safari-ipad-sim> node --test tests/webdriver/
// Ergebnisse ausschließlich über die öffentliche MathLive-API (value) gelesen.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { Builder, By, Key } from 'selenium-webdriver';

const ZIEL = process.env.ZIEL || 'chrome';
const PORT = process.env.PORT || '8178';
const BASIS = `http://127.0.0.1:${PORT}`;
const LABOR = process.env.LABOR_URL || '/labor/ML-0.1.3/';
const REAKTION_MS = 150;

function faehigkeiten() {
  switch (ZIEL) {
    // HEADLESS=1: ohne Bildschirm (z. B. Linux-Cloud-Rechner)
    case 'chrome': return { browserName: 'chrome', ...(process.env.HEADLESS ? { 'goog:chromeOptions': { args: ['--headless=new', '--window-size=1280,900'] } } : {}) };
    case 'edge': return { browserName: 'MicrosoftEdge' };
    case 'safari': return { browserName: 'safari' };
    // Apple safaridriver: Safari im Simulator (Xcode-Simulator muss installiert sein). SIM_UDID wählt ein
    // bereits gestartetes Gerät (tools/ci-simulator.sh); sonst sucht safaridriver selbst (oft Zeitüberlauf).
    case 'safari-iphone-sim':
    case 'safari-ipad-sim': return {
      browserName: 'safari', platformName: 'iOS', 'safari:useSimulator': true,
      'safari:deviceType': ZIEL === 'safari-ipad-sim' ? 'iPad' : 'iPhone',
      ...(process.env.SIM_UDID ? { 'safari:deviceUDID': process.env.SIM_UDID } : {}),
    };
    default: throw new Error(`Unbekanntes ZIEL: ${ZIEL}`);
  }
}

let server, d;
const warte = (ms) => new Promise((r) => setTimeout(r, ms));
const wert = (id) => d.executeScript(`return document.getElementById('${id}').value`);
const taste = async (...namen) => { for (const n of namen) await d.findElement(By.css(`button.key[aria-label="${n}"]`)).click(); };
const feld = async (id) => { await d.findElement(By.css(`math-field#${id}`)).click(); await warte(REAKTION_MS); };
const tippe = async (text) => { await d.actions().sendKeys(text).perform(); await warte(50); };
const leeren = () => d.executeScript("for (const id of ['a','b','c','d']) document.getElementById(id).value = ''");
const norm = (s) => { let a; do { a = s; s = s.replace(/\\frac([0-9a-zA-Z])([0-9a-zA-Z])/g, '\\frac{$1}{$2}'); } while (s !== a); return s; };

before(async () => {
  if (!process.env.SERVER_LAEUFT) {
    server = spawn(process.execPath, ['tools/server.mjs'], { env: { ...process.env, PORT }, stdio: 'ignore' });
    await warte(800);
  }
  d = await new Builder().withCapabilities(faehigkeiten()).build();
  const caps = await d.getCapabilities();
  console.log(`# Ziel ${ZIEL}: ${caps.get('browserName')} ${caps.get('browserVersion')} auf ${caps.get('platformName')}`);
  await d.get(`${BASIS}${LABOR}`);
  for (let i = 0; i < 100; i++) {
    if (/bereit/.test(await d.findElement(By.id('status')).getText())) break;
    await warte(200);
  }
}, { timeout: 240_000 }); // Sitzungsaufbau (v. a. Simulator) darf nicht unbegrenzt hängen

after(async () => { await d?.quit(); server?.kill(); });

// Diagnose (besteht immer): misst, was nach Antippen eines Feldes und einer Taste geschieht. Ausgabe als
// „# Diagnose“-Zeile im Protokoll (CI: Annotation). Dient der Einordnung von Befunden unter iOS.
test('W00 Diagnose: Fokus, sichtbarer Bereich, Zeitverlauf einer Taste', async () => {
  await leeren();
  const vorher = await d.executeScript('return [innerHeight, Math.round(visualViewport ? visualViewport.height : -1)]');
  await d.findElement(By.css('math-field#c')).click();
  await warte(400);
  const nachFeld = await d.executeScript(`
    const t = document.querySelector('button.key[aria-label="7"]'); t.scrollIntoView({ block: 'center' });
    const r = t.getBoundingClientRect();
    const oben = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
    return { aktiv: document.activeElement && (document.activeElement.id || document.activeElement.tagName),
      fokusC: document.getElementById('c').hasFocus(), innerHeight: innerHeight,
      visualViewport: Math.round(visualViewport ? visualViewport.height : -1),
      taste7: { y: Math.round(r.top), h: Math.round(r.height), sichtbar: r.top >= 0 && r.bottom <= innerHeight },
      anPositionTaste7: oben ? (oben.getAttribute('aria-label') || oben.id || oben.tagName) : null };`);
  // Ereignisse an der Taste mitschreiben (nur beobachten, nichts verhindern)
  await d.executeScript(`window.__ev = []; const t = document.querySelector('button.key[aria-label="7"]'); const t0 = performance.now();
    for (const n of ['pointerdown','pointerup','touchstart','touchend','mousedown','mouseup','click'])
      t.addEventListener(n, (e) => window.__ev.push(n + (e.defaultPrevented ? '(verhindert)' : '') + '@' + Math.round(performance.now() - t0)), { passive: true });`);
  await d.findElement(By.css('button.key[aria-label="7"]')).click();
  const zeitverlauf = {};
  let t = 0;
  for (const ms of [0, 100, 500, 1500]) { await warte(ms - t); t = ms; zeitverlauf[`${ms}ms`] = await wert('c'); }
  const ereignisse = await d.executeScript('return window.__ev');
  // Gegenprobe: Taste per Skript auslösen (umgeht die Touch-Verarbeitung) – wirkt die Eingabelogik selbst?
  await leeren(); await d.executeScript("document.getElementById('c').focus()"); await warte(300);
  await d.executeScript("document.querySelector('button.key[aria-label=\"8\"]').click()"); await warte(300);
  const skriptKlick = await wert('c');
  console.log(`# Diagnose ${ZIEL}: ${JSON.stringify({ vorher, nachFeld, zeitverlauf, ereignisseBeiTipp: ereignisse, skriptKlickTaste8: skriptKlick })}`);
});

test('W01 MathLive geladen, festgelegte Version, 27 Tasten', async () => {
  assert.match(await d.findElement(By.id('status')).getText(), /bereit/);
  assert.equal(await d.executeScript("return customElements.get('math-field').version"), '0.107.1');
  assert.equal((await d.findElements(By.css('button.key'))).length, 27);
});

test('W02 jede Taste einzeln liefert das erwartete LaTeX', async () => {
  const P = '\\placeholder{}';
  const erwartung = [['7', '7'], ['0', '0'], ['+', '+'], ['−', '-'], ['·', '\\cdot'], ['÷', '\\div'], ['(', '('], [')', ')'],
    ['Bruch', `\\frac{${P}}{${P}}`], ['Wurzel', `\\sqrt{${P}}`], ['x', 'x'], ['y', 'y'], ['z', 'z'], ['T', 'T'],
    ['Reelle Zahlen', '\\mathbb{R}'], ['Leere Menge', '\\varnothing'], ['=', '=']];
  const fehler = [];
  for (const [n, l] of erwartung) {
    await leeren(); await feld('c'); await taste(n);
    const v = await wert('c');
    if (v !== l) fehler.push(`${n}: ${v} statt ${l}`);
  }
  assert.deepEqual(fehler, []);
});

test('W03 Gleichung virtuell und physisch', async () => {
  await leeren(); await feld('b');
  await taste('3', 'x', '−', '7', '=', '2', 'x', '+', '5');
  assert.equal(await wert('b'), '3x-7=2x+5');
  await leeren(); await feld('b');
  await tippe('3x-7=2x+5');
  assert.equal(await wert('b'), '3x-7=2x+5');
});

test('W04 Dezimalkomma virtuell und physisch', async () => {
  await leeren(); await feld('c');
  await taste('2', ',', '5');
  assert.equal(await wert('c'), '2{,}5');
  await leeren(); await feld('c');
  await tippe('1,75');
  assert.equal(await wert('c'), '1{,}75');
});

test('W05 Bruch: Zähler, Pfeil in den Nenner, Struktur verlassen', async () => {
  await leeren(); await feld('c');
  await taste('Bruch'); await tippe('2x+3'); await tippe(Key.ARROW_RIGHT); await tippe('5'); await tippe(Key.ARROW_RIGHT); await tippe('=7');
  assert.equal(norm(await wert('c')), '\\frac{2x+3}{5}=7');
});

test('W06 Rücktaste virtuell und physisch, Entf', async () => {
  await leeren(); await feld('c');
  await tippe('3x+5'); await tippe(Key.BACK_SPACE);
  assert.equal(await wert('c'), '3x+');
  await taste('Rücktaste', 'Rücktaste', 'Rücktaste', 'Rücktaste');
  assert.equal(await wert('c'), '');
  await tippe('3x+5'); await tippe(Key.HOME); await tippe(Key.DELETE);
  assert.equal(await wert('c'), 'x+5');
});

test('W07 Cursor: virtuelle Taste an aktueller Position', async () => {
  await leeren(); await feld('c');
  await tippe('35'); await tippe(Key.ARROW_LEFT); await taste('x');
  assert.equal(await wert('c'), '3x5');
});

test('W08 Feldwechsel: Eingaben landen im aktiven Feld', async () => {
  await leeren();
  await feld('a'); await taste('+', '5');
  await feld('b'); await taste('3', 'x', '=', '6');
  await feld('d'); await taste('Leere Menge');
  assert.deepEqual([await wert('a'), await wert('b'), await wert('d')], ['+5', '3x=6', '\\varnothing']);
  assert.equal(await d.executeScript('return document.activeElement.id'), 'd');
});

test('W09 Tab wechselt zum nächsten Feld', async () => {
  await leeren(); await feld('a');
  await tippe('-6'); await tippe(Key.TAB); await warte(REAKTION_MS); await tippe('9');
  assert.deepEqual([await wert('a'), await wert('b')], ['-6', '9']);
});

test('W10 keine horizontale Seitenüberbreite', async () => {
  const m = await d.executeScript('return [document.scrollingElement.scrollWidth, window.innerWidth]');
  assert.ok(m[0] <= m[1], `scrollWidth ${m[0]} > innerWidth ${m[1]}`);
});
