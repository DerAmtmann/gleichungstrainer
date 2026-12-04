// Phase 10 – Trainer-Oberfläche über W3C-WebDriver: für echtes Safari (macOS, GitHub Actions), das
// Playwright nicht steuern kann. Lokal gegen Chrome/Edge lauffähig, um den Test selbst zu prüfen.
// Aufruf: ZIEL=<chrome|edge|safari> [TRAINER_URL=/dist/] node --test tests/webdriver/trainer.test.mjs
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { Builder, By } from 'selenium-webdriver';

const ZIEL = process.env.ZIEL || 'chrome';
const PORT = process.env.PORT || '8178';
const BASIS = process.env.BASIS_URL || `http://127.0.0.1:${PORT}`; // BASIS_URL: z. B. veröffentlichte Fassung prüfen
const REAKTION_MS = 150;
const faehigkeiten = () => ({
  chrome: { browserName: 'chrome', ...(process.env.HEADLESS ? { 'goog:chromeOptions': { args: ['--headless=new', '--window-size=1280,900'] } } : {}) },
  edge: { browserName: 'MicrosoftEdge' },
  safari: { browserName: 'safari' },
}[ZIEL] ?? (() => { throw new Error(`Unbekanntes ZIEL ${ZIEL}`); })());

let server, d;
const warte = (ms) => new Promise((r) => setTimeout(r, ms));
const wert = (id) => d.executeScript(`return document.getElementById('${id}').value`);
const taste = async (...namen) => { for (const n of namen) await d.findElement(By.css(`#mathKeypad button[aria-label="${n}"]`)).click(); };
const feld = async (id) => { await d.findElement(By.css(`math-field#${id}`)).click(); await warte(REAKTION_MS); };
const tippe = async (text) => { await d.actions().sendKeys(text).perform(); await warte(50); };
const aufgabe = (latex, v = 'x') => d.executeScript('window.trainerTest.setzeAufgabe(arguments[0], arguments[1])', latex, v);
const rueckmeldung = () => d.findElement(By.id('feedback')).getText();
const pruefen = async () => { await d.findElement(By.id('check')).click(); await warte(200); };

before(async () => {
  if (!process.env.SERVER_LAEUFT) {
    server = spawn(process.execPath, ['tools/server.mjs'], { env: { ...process.env, PORT }, stdio: 'ignore' });
    await warte(800);
  }
  d = await new Builder().withCapabilities(faehigkeiten()).build();
  const caps = await d.getCapabilities();
  console.log(`# Ziel ${ZIEL}: ${caps.get('browserName')} ${caps.get('browserVersion')} auf ${caps.get('platformName')}`);
  await d.get(`${BASIS}${process.env.TRAINER_URL || '/trainer/'}`);
  for (let i = 0; i < 100 && !(await d.executeScript('return document.documentElement.dataset.bereit')); i++) await warte(200);
}, { timeout: 240_000 });

after(async () => { await d?.quit(); server?.kill(); });

test('WT01 Seite bereit, MathLive 0.107.1, 27 Tasten', async () => {
  assert.equal(await d.executeScript("return customElements.get('math-field').version"), '0.107.1');
  assert.equal((await d.findElements(By.css('#mathKeypad .mathkey'))).length, 27);
});

test('WT02 Lösungsweg mit virtuellen Tasten bis zum Abschluss', async () => {
  await aufgabe('3x+6=15');
  await feld('operation'); await taste('minus', '6');
  await feld('nextEq'); await taste('3', 'x', 'gleich', '9');
  await pruefen();
  assert.equal(await rueckmeldung(), 'Richtig – diese Äquivalenzumformung stimmt.');
  await feld('operation'); await taste('geteilt', '3');
  await feld('nextEq'); await taste('x', 'gleich', '3');
  await pruefen();
  assert.match(await rueckmeldung(), /vollständig gelöst/);
});

test('WT03 Physische Tastatur und Enter, falsche Operation (O01)', async () => {
  await aufgabe('2x+1=7');
  await feld('operation'); await tippe('-1');
  await feld('nextEq'); await tippe('x=3');
  await pruefen();
  assert.equal(await rueckmeldung(), 'Deine umgeformte Gleichung passt nicht zur angegebenen Umformung. Überprüfe deine Umformungsoperation.');
  assert.equal(await wert('operation'), '-1');
});

test('WT04 Unlösbare Gleichung mit ∅-Taste', async () => {
  await aufgabe('3x+5=3x+7');
  await feld('operation'); await taste('minus', '3', 'x');
  await feld('nextEq'); await taste('5', 'gleich', '7');
  await pruefen();
  assert.equal(await d.findElement(By.id('mengenZeile')).isDisplayed(), true);
  await feld('menge'); await taste('Leere Menge');
  await pruefen();
  assert.equal(await rueckmeldung(), 'Richtig! Keine reelle Zahl erfüllt die Gleichung.');
});

test('WT05 Layout: keine horizontale Überbreite', async () => {
  const m = await d.executeScript('return [document.documentElement.scrollWidth, document.documentElement.clientWidth]');
  assert.ok(m[0] <= m[1], `Überbreite ${m}`);
});
