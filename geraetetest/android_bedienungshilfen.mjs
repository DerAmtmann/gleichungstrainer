// Bildschirmleser-Prüfung (TalkBack-Grundlage) auf einem REALEN Android-Gerät in echtem Chrome, per USB (adb).
//
// Was geprüft wird: der Bedienungshilfen-Baum, den Chrome auf dem Gerät berechnet (Chrome-DevTools-Protokoll,
// Accessibility.getFullAXTree): Rolle, vorgelesener Name, Live-Bereich. Aus diesem Baum erzeugt Chrome die
// Knoten, die TalkBack vorliest. Gleiche Prüfpunkte B01–B15 wie geraetetest/ios_bedienungshilfen.py.
// Was NICHT geprüft wird: TalkBack selbst (Sprachausgabe, Gesten). TalkBack bleibt dabei ausgeschaltet;
// am Gerät wird nichts verändert.
//
// Aufruf:  node geraetetest/android_bedienungshilfen.mjs URL AUSGABEORDNER
import { _android } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';

const [URL, AUS] = process.argv.slice(2);
fs.mkdirSync(AUS, { recursive: true });
const ergebnisse = [];
const pruefe = (name, ok, info = '') => {
  ergebnisse.push({ name, ok: !!ok, info });
  console.log(`${ok ? 'BESTANDEN' : 'FEHLGESCHLAGEN'} ${name}${info ? ' – ' + info : ''}`);
};

const [geraet] = await _android.devices();
if (!geraet) { console.error('Kein Android-Gerät über adb erreichbar'); process.exit(2); }
const info = { modell: geraet.model(), android: (await geraet.shell('getprop ro.build.version.release')).toString().trim() };
const ctx = await geraet.launchBrowser({ locale: 'de-DE', hasTouch: true, args: ['--disable-features=Translate,TranslateUI'] });
try {
  const page = ctx.pages()[0] ?? await ctx.newPage();
  await page.goto(URL);
  await page.locator('html[data-bereit="1"]').waitFor({ state: 'attached', timeout: 30_000 });
  const cdp = await ctx.newCDPSession(page);
  await cdp.send('Accessibility.enable');
  console.log('Gerät', info, await page.evaluate(() => ({ ua: navigator.userAgent, breite: innerWidth })));

  // Bedienung wie in den regulären Gerätetests: echte Tipps (Touch über das Chrome-DevTools-Protokoll)
  const taste = (n) => page.locator(`#mathKeypad button[aria-label="${n}"]`).tap();
  const feld = async (id) => { await page.locator(`#${id}`).tap(); await page.waitForTimeout(150); };
  const pruefen = async () => { await page.locator('#check').tap(); await page.waitForTimeout(1200); };
  async function schritt(op, gl) {
    await feld('operation'); for (const t of op) await taste(t);
    await feld('nextEq'); for (const t of gl) await taste(t);
    await pruefen();
  }
  /** Nicht ignorierte Knoten in Baumreihenfolge: Rolle, Name, Live-Status; dazu id/Klasse des DOM-Elements */
  async function baum(name) {
    await page.waitForTimeout(300);
    const { nodes } = await cdp.send('Accessibility.getFullAXTree');
    const alle = new Map(nodes.map((n) => [n.nodeId, n]));
    // Vorgelesener Inhalt eines Knotens: Namen aller nicht ignorierten Nachfahren (so liest TalkBack einen Live-Bereich)
    const inhalt = (n) => (n.childIds ?? []).map((c) => alle.get(c)).filter(Boolean)
      .flatMap((k) => (k.ignored ? [inhalt(k)] : [k.name?.value ?? '', (k.role?.value === 'StaticText' || k.role?.value === 'image' || k.role?.value === 'img') ? '' : inhalt(k)]))
      .filter(Boolean).join(' ');
    const liste = nodes.filter((n) => !n.ignored).map((n) => ({
      inhalt: n.role?.value === 'status' ? inhalt(n) : undefined,
      rolle: n.role?.value ?? null,
      name: n.name?.value ?? '',
      live: n.properties?.find((p) => p.name === 'live')?.value?.value ?? null,
      backend: n.backendDOMNodeId ?? null,
    }));
    for (const e of liste) {
      if (!e.backend) continue;
      try {
        const { node } = await cdp.send('DOM.describeNode', { backendNodeId: e.backend });
        const a = node.attributes ?? [];
        const attrs = Object.fromEntries(a.flatMap((_, i) => (i % 2 ? [] : [[a[i], a[i + 1]]])));
        e.id = attrs.id ?? null; e.klasse = attrs.class ?? null;
      } catch { /* Textknoten u. ä. */ }
    }
    fs.writeFileSync(path.join(AUS, `baum-${name}.json`), JSON.stringify(liste, null, 1));
    return liste;
  }
  const nachId = (b, id) => b.find((e) => e.id === id);
  const bild = (r) => r === 'image' || r === 'img';
  const roh = (b) => b.filter((e) => e.name && /\\[a-zA-Z]|mathbb|[{}]/.test(e.name)).map((e) => e.name);

  // Zustand 1: Start
  await page.evaluate(() => trainerTest.setzeAufgabe('3x+5=11', 'x'));
  await page.waitForTimeout(800);
  let b = await baum('1-start');
  const tastenNamen = await page.evaluate(() => [...document.querySelectorAll('#mathKeypad button')].map((t) => t.getAttribute('aria-label')));
  const schalter = b.filter((e) => e.rolle === 'button');
  const fehlend = tastenNamen.filter((n) => !schalter.some((e) => e.name === n));
  pruefe('B01 alle 27 Tasten als Schalter mit Namen', tastenNamen.length === 27 && !fehlend.length, `fehlend: ${JSON.stringify(fehlend)}`);
  const unbenannt = schalter.filter((e) => !e.name);
  pruefe('B02 kein Schalter ohne Namen', !unbenannt.length, JSON.stringify(unbenannt).slice(0, 200));
  const op = nachId(b, 'operation'), gl = nachId(b, 'nextEq');
  pruefe('B03 Eingabefelder mit Rolle und Namen', op?.name === 'Äquivalenzumformung' && gl?.name === 'umgeformte Gleichung' && op.rolle && gl.rolle && op.rolle !== 'generic',
    `operation ${op?.rolle}/${op?.name}, nextEq ${gl?.rolle}/${gl?.name}`);
  const aufgabe = b.filter((e) => bild(e.rolle) && e.name.includes('gleich')).map((e) => e.name);
  pruefe('B04 Aufgabe als gesprochene Gleichung lesbar', JSON.stringify(aufgabe) === JSON.stringify(['3 x plus 5 gleich 11']), JSON.stringify(aufgabe));
  let fb = nachId(b, 'feedback');
  pruefe('B05 Rückmeldung ist Live-Bereich (wird automatisch angesagt)', fb?.rolle === 'status' && ['polite', 'assertive'].includes(fb?.live), `${fb?.rolle}/${fb?.live}`);
  const ueber = b.filter((e) => e.rolle === 'heading').map((e) => e.name);
  pruefe('B06 Überschrift vorhanden', ueber.length > 0, JSON.stringify(ueber));

  // Zustand 2: falscher Schritt
  await schritt(['minus', '5'], ['3', 'x', 'gleich', '5']);
  if (process.env.VO_DEBUG) console.log('DEBUG', await page.evaluate(() => ({ z: trainerTest.zustand(), op: document.getElementById('operation').value, gl: document.getElementById('nextEq').value, fb: document.getElementById('feedback').innerText })));
  b = await baum('2-falsch');
  let text = nachId(b, 'feedback')?.inhalt ?? '';
  pruefe('B07 Fehlermeldung steht im Live-Bereich', text && ['polite', 'assertive'].includes(nachId(b, 'feedback')?.live),
    `${text.slice(0, 90)} (Code ${(await page.evaluate(() => trainerTest.zustand())).feedback})`);

  // Zustand 3: richtiger Schritt
  await page.evaluate(() => { document.getElementById('nextEq').value = ''; });
  await feld('nextEq'); for (const t of ['3', 'x', 'gleich', '6']) await taste(t);
  await pruefen();
  b = await baum('3-schritt');
  const gleichungen = b.filter((e) => bild(e.rolle) && e.name.includes('gleich')).map((e) => e.name);
  const umformungen = b.filter((e) => bild(e.rolle) && e.name && !e.name.includes('gleich')).map((e) => e.name);
  pruefe('B08 Verlauf lesbar: Gleichungen und Umformung gesprochen', gleichungen.includes('3 x gleich 6') && umformungen.some((u) => u.includes('minus 5')),
    `Gleichungen ${JSON.stringify(gleichungen)}, Umformungen ${JSON.stringify(umformungen)}`);

  // Zustand 4: gelöst
  await schritt(['geteilt', '3'], ['x', 'gleich', '2']);
  b = await baum('4-geloest');
  text = nachId(b, 'feedback')?.inhalt ?? '';
  pruefe('B09 Lösung wird im Live-Bereich angesagt (Satz und Formel)', text.includes('gelöst') && text.includes('x gleich 2'), JSON.stringify(text));
  const belohnung = b.filter((e) => (e.klasse ?? '').includes('reward') && e.name).map((e) => e.name);
  pruefe('B10 Belohnung als ein Bild mit Namen, keine einzelnen Emoji', JSON.stringify(belohnung) === JSON.stringify(['Belohnung für die gelöste Aufgabe']), JSON.stringify(belohnung));
  pruefe('B11 kein „gelöst“-Rest in der letzten Verlaufszeile vorlesbar', !b.some((e) => (e.klasse ?? '').startsWith('usedop') && e.name.includes('gelöst')));

  // Zustand 5: Lösungsmenge
  await page.evaluate(() => trainerTest.setzeAufgabe('3x+5=3x+7', 'x'));
  await page.waitForTimeout(800);
  await schritt(['minus', '3', 'x'], ['5', 'gleich', '7']);
  b = await baum('5-loesungsmenge');
  const menge = nachId(b, 'menge');
  const frage = await page.locator('.mengen-frage').innerText();
  pruefe('B12 Lösungsmengenfeld mit Namen „Lösungsmenge“, Frage lesbar', menge?.name === 'Lösungsmenge' && frage.includes('Lösungsmenge'), `${menge?.rolle}/${menge?.name}; Frage ${JSON.stringify(frage)}`);
  pruefe('B13 𝕃-Zeichen nicht doppelt bzw. als LaTeX vorgelesen', !b.some((e) => e.name.includes('mathbb')));
  await feld('menge'); await taste('Leere Menge'); await pruefen();
  const b2 = await baum('6-leere-menge');
  text = await page.locator('#feedback').innerText();
  pruefe('B14 Ergebnis der Lösungsmenge wird angesagt', text.includes('Richtig'), text.slice(0, 90));
  const alleRoh = [...roh(b), ...roh(b2)];
  pruefe('B15 keine LaTeX-Reste in vorgelesenen Namen', !alleRoh.length, JSON.stringify(alleRoh).slice(0, 200));
} finally {
  await ctx.close();
  await geraet.close();
}
fs.writeFileSync(path.join(AUS, 'ergebnis-bedienungshilfen.json'), JSON.stringify({ geraet: info, url: URL, ergebnisse }, null, 2));
const ok = ergebnisse.filter((e) => e.ok).length;
console.log(`${ok}/${ergebnisse.length} bestanden`);
process.exit(ok === ergebnisse.length ? 0 : 1);
