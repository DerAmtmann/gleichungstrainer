// Eingabetests auf REALEN Geräten (AWS Device Farm) bzw. lokal gegen Emulator – über Appium.
// Bedienung ausschließlich per Touch wie durch Schülerinnen und Schüler:
//   iOS/iPadOS (Safari): Element-Klick mit appium:nativeWebTap → nativer Bildschirmtipp
//   Android (Chrome):    W3C-Zeigeraktion vom Typ „touch“ → echte Touch-Ereignisse
// Ergebnisse werden nur über die öffentliche MathLive-API (value) gelesen.
//
// Umgebung: APPIUM_URL (Standard http://127.0.0.1:4723), PLATTFORM bzw. DEVICEFARM_DEVICE_PLATFORM_NAME
// (iOS|Android), DEVICEFARM_DEVICE_UDID, ZIEL_URL (Standard: GitHub-Pages-Testkopie), BILDER (Ordner für Bildschirmfotos).
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { remote } from 'webdriverio';

const PLATTFORM = (process.env.PLATTFORM || process.env.DEVICEFARM_DEVICE_PLATFORM_NAME || 'Android').toLowerCase().startsWith('i') ? 'iOS' : 'Android';
const ZIEL_URL = process.env.ZIEL_URL || 'https://deramtmann.github.io/gleichungstrainer/labor/ML-0.1.3/';
const APPIUM = new URL(process.env.APPIUM_URL || 'http://127.0.0.1:4723');
const BILDER = process.env.BILDER || process.env.DEVICEFARM_SCREENSHOT_PATH || '';
const REAKTION_MS = 150;
const P = '\\placeholder{}';

let b; // Browser-Sitzung
const warte = (ms) => new Promise((r) => setTimeout(r, ms));
const wert = (id) => b.execute((i) => document.getElementById(i).value, id);
const leeren = () => b.execute(() => { for (const id of ['a', 'b', 'c', 'd']) document.getElementById(id).value = ''; });
const norm = (s) => { let a; do { a = s; s = s.replace(/\\frac([0-9a-zA-Z])([0-9a-zA-Z])/g, '\\frac{$1}{$2}'); } while (s !== a); return s; };
const bild = async (name) => { if (BILDER) await b.saveScreenshot(`${BILDER}/${PLATTFORM}-${name}.png`).catch(() => {}); };

/** Echter Tipp auf ein Element (siehe Kopfkommentar). */
async function tippe(selektor) {
  const el = await b.$(selektor);
  // Nur scrollen, wenn das Ziel nicht vollständig sichtbar ist, und erst tippen, wenn seine Lage stillsteht
  // (sonst trifft der Tipp während eines laufenden Scrollvorgangs eine verschobene Stelle).
  const lage = () => b.execute((e) => { const r = e.getBoundingClientRect(); return [Math.round(r.top), Math.round(r.left), r.top >= 0 && r.bottom <= innerHeight]; }, el);
  let [y, x, sichtbar] = await lage();
  if (!sichtbar) await b.execute((e) => e.scrollIntoView({ block: 'center', behavior: 'instant' }), el);
  for (let i = 0; i < 20; i++) { await warte(50); const [y2, x2] = await lage(); if (y2 === y && x2 === x) break; [y, x] = [y2, x2]; }
  if (PLATTFORM === 'iOS') return el.click();
  await b.action('pointer', { parameters: { pointerType: 'touch' } })
    .move({ origin: el }).down().pause(60).up().perform();
}
const taste = async (...namen) => { for (const n of namen) await tippe(`button.key[aria-label="${n}"]`); };
const feld = async (id, pause = REAKTION_MS) => { await tippe(`math-field#${id}`); if (pause) await warte(pause); };

function faehigkeiten() {
  // Appium spricht klassisches W3C-WebDriver, kein WebDriver-BiDi. Geräte-ID, WebDriverAgent und Treiberpfade
  // setzt auf AWS die Testspezifikation als Standardfähigkeiten des Appium-Servers (hier nicht überschreiben).
  const udid = { 'wdio:enforceWebDriverClassic': true };
  if (PLATTFORM === 'iOS') return { platformName: 'iOS', browserName: 'Safari', 'appium:automationName': 'XCUITest',
    'appium:nativeWebTap': true, 'appium:newCommandTimeout': 240, ...udid };
  return { platformName: 'Android', browserName: 'Chrome', 'appium:automationName': 'UiAutomator2',
    'appium:newCommandTimeout': 240, 'goog:chromeOptions': { args: ['--disable-features=Translate,TranslateUI', '--no-first-run'] }, ...udid };
}

before(async () => {
  b = await remote({ hostname: APPIUM.hostname, port: Number(APPIUM.port || 4723), path: APPIUM.pathname || '/',
    logLevel: 'warn', capabilities: faehigkeiten(), connectionRetryTimeout: 300_000 });
  const c = b.capabilities;
  console.log(`# Gerät ${PLATTFORM}: ${c.deviceName || c['appium:deviceName'] || ''} ${c.platformVersion || c['appium:platformVersion'] || ''} – ${c.browserName} ${c.browserVersion || ''}`.trim());
  await b.url(ZIEL_URL);
  await b.waitUntil(async () => /bereit/.test(await b.$('#status').getText()), { timeout: 60_000, interval: 500 });
}, { timeout: 420_000 });

after(async () => { await b?.deleteSession().catch(() => {}); });

test('G00 Diagnose: Ereignisse beim Tipp, Fokus, System-Tastatur', async () => {
  await leeren();
  await b.execute(() => { window.__ev = []; const t0 = performance.now();
    const t = document.querySelector('button.key[aria-label="7"]');
    for (const n of ['pointerdown', 'pointerup', 'touchstart', 'touchend', 'mousedown', 'click'])
      t.addEventListener(n, (e) => window.__ev.push(`${n}${e.defaultPrevented ? '(verhindert)' : ''}@${Math.round(performance.now() - t0)}`), { passive: true }); });
  const hoeheVorher = await b.execute(() => [innerHeight, Math.round(visualViewport?.height ?? -1)]);
  await feld('c', 600);
  const nachFeld = await b.execute(() => ({ aktiv: document.activeElement?.id || document.activeElement?.tagName,
    fokusC: document.getElementById('c').hasFocus(), innerHeight, visualViewport: Math.round(visualViewport?.height ?? -1) }));
  await bild('G00-nach-Feld');
  await taste('7'); await warte(500);
  const d = { hoeheVorher, nachFeld, wertNachTaste7: await wert('c'), ereignisse: await b.execute(() => window.__ev) };
  console.log(`# Diagnose ${PLATTFORM}: ${JSON.stringify(d)}`);
});

test('G01 Laden: MathLive 0.107.1, 27 Tasten', async () => {
  assert.match(await b.$('#status').getText(), /bereit/);
  assert.equal(await b.execute(() => customElements.get('math-field').version), '0.107.1');
  assert.equal(await b.execute(() => document.querySelectorAll('button.key').length), 27);
});

test('G02 jede Taste einzeln per Tipp', async () => {
  // Komma einzeln nicht hier (Darstellung am Anfang ist eigener Befund, A06b) – siehe G04
  const erwartung = [['7', '7'], ['0', '0'], ['+', '+'], ['−', '-'], ['·', '\\cdot'], ['÷', '\\div'], ['(', '('], [')', ')'],
    ['Bruch', `\\frac{${P}}{${P}}`], ['Wurzel', `\\sqrt{${P}}`], ['x', 'x'], ['y', 'y'], ['z', 'z'], ['T', 'T'],
    ['Reelle Zahlen', '\\mathbb{R}'], ['Leere Menge', '\\varnothing'], ['=', '=']];
  const fehler = [];
  for (const [n, l] of erwartung) {
    await leeren(); await feld('c'); await taste(n); await warte(100);
    const v = await wert('c');
    if (v !== l) fehler.push(`${n}: "${v}" statt "${l}"`);
  }
  await bild('G02');
  assert.deepEqual(fehler, []);
});

test('G03 Gleichung per Tipp: 3x−7=2x+5', async () => {
  await leeren(); await feld('b');
  await taste('3', 'x', '−', '7', '=', '2', 'x', '+', '5'); await warte(100);
  assert.equal(await wert('b'), '3x-7=2x+5');
});

test('G04 Dezimalzahl per Tipp: 2,5x', async () => {
  await leeren(); await feld('c');
  await taste('2', ',', '5', 'x'); await warte(100);
  assert.equal(await wert('c'), '2{,}5x');
});

test('G05 Rücktaste per Tipp', async () => {
  await leeren(); await feld('c');
  await taste('3', 'x', '+', '5', 'Rücktaste', 'Rücktaste'); await warte(100);
  assert.equal(await wert('c'), '3x');
});

test('G06 Bruch per Tipp: Platzhalter wird gefüllt', async () => {
  await leeren(); await feld('c');
  await taste('Bruch', '3'); await warte(100);
  assert.equal(norm(await wert('c')), `\\frac{3}{${P}}`);
});

test('G07 Feldwechsel per Tipp: Eingaben landen im angetippten Feld', async () => {
  await leeren();
  await feld('a'); await taste('+', '5');
  await feld('b'); await taste('3', 'x', '=', '6');
  await feld('d'); await taste('Leere Menge'); await warte(100);
  assert.deepEqual([await wert('a'), await wert('b'), await wert('d')], ['+5', '3x=6', '\\varnothing']);
});

test('G08 Sofortiges Tippen nach Feldwechsel (ohne Pause)', async () => {
  await leeren();
  // Vor dem Feld-Tipp kommt die Seite zur Ruhe (Scrollen nach dem Fokuswechsel), sonst trifft der Tipp eine
  // verschobene Stelle. Geprüft wird die 0-ms-Pause ZWISCHEN Feld-Tipp und Tasten-Tipp (wie F07).
  for (const [id, z] of [['a', '1'], ['b', '2'], ['c', '3'], ['d', '4'], ['a', '5']]) { await warte(400); await feld(id, 0); await taste(z); }
  await warte(200);
  assert.deepEqual(await Promise.all(['a', 'b', 'c', 'd'].map(wert)), ['15', '2', '3', '4']);
});

test('G09 Keine System-Bildschirmtastatur verdeckt den Trainer', async () => {
  await leeren();
  const vorher = await b.execute(() => Math.round(visualViewport?.height ?? innerHeight));
  await feld('b', 1000);
  const nachher = await b.execute(() => Math.round(visualViewport?.height ?? innerHeight));
  await bild('G09');
  assert.ok(nachher >= vorher * 0.9, `sichtbare Höhe ${vorher} → ${nachher} px (System-Tastatur eingeblendet?)`);
});

test('G10 Darstellung: keine Überbreite, Tasten mind. 24 px', async () => {
  const m = await b.execute(() => ({ sw: document.scrollingElement.scrollWidth, iw: innerWidth,
    klein: [...document.querySelectorAll('button.key')].map((t) => t.getBoundingClientRect()).filter((r) => r.width < 24 || r.height < 24).length,
    min: Math.round(Math.min(...[...document.querySelectorAll('button.key')].map((t) => Math.min(t.getBoundingClientRect().width, t.getBoundingClientRect().height)))) }));
  console.log(`# Darstellung ${PLATTFORM}: Breite ${m.iw}px, kleinste Taste ${m.min}px (WCAG-Mindestmaß 24, empfohlen 44)`);
  assert.ok(m.sw <= m.iw, `scrollWidth ${m.sw} > innerWidth ${m.iw}`);
  assert.equal(m.klein, 0);
});
