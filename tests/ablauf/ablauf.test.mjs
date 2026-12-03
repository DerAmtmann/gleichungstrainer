// Phase 12 – Zusammenspiel aller Module über die zentrale Ablaufsteuerung (ohne Browser):
// Generator (M3) → Schrittprüfung (M5) → Abschluss (M8) → Belohnungssignal, mit Fehlversuchen,
// veralteten und doppelten Ereignissen und Levelwechseln. Die Lösungswege werden mit der
// UNABHÄNGIGEN Bruchrechnung aus tests/strategie/referenz.mjs gebaut (keine Selbstbestätigung).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { writeFileSync, mkdirSync } from 'node:fs';
import { erzeugeAufgabe } from '../../src/generator/generator.js';
import { zufallsquelle } from '../../src/baukasten/zufall/zufall.js';
import { erstelleAblauf, verarbeite, LEVEL } from '../../src/ablauf/ablauf.js';
import { F, fSub, fNull, fGleich, fDiv, loesung, seiteLatex, summeLatex, zahlLatex, zufall } from '../strategie/referenz.mjs';

const ANZAHL = Number(process.env.ABLAUF_ANZAHL ?? 2000); // je Level
const stat = { aufgaben: 0, ereignisse: 0, fehlversuche: 0, veraltet: 0, nachAbschluss: 0, typen: {}, schritte: {} };

const seite = (s) => [F(s.a.z ?? s.a, s.a.n ?? 1n), F(s.b.z ?? s.b, s.b.n ?? 1n)];
const plus = (t) => { const l = summeLatex(t); return l.startsWith('-') ? l : '+' + l; };
const kl = (k) => (k[0] < 0n ? `(${zahlLatex(k)})` : zahlLatex(k));

/** Sendet ein Ereignis und prüft allgemeine Invarianten der Ablaufsteuerung. */
function sende(z, e) {
  stat.ereignisse++;
  const vorher = JSON.stringify({ n: z.aufgabenNr, p: z.phase, s: z.weg?.schritte.length, b: z.belohnt });
  const r = verarbeite(z, e);
  assert.equal(JSON.stringify({ n: z.aufgabenNr, p: z.phase, s: z.weg?.schritte.length, b: z.belohnt }), vorher, 'Eingangszustand unverändert');
  assert.ok(Object.isFrozen(r.zustand));
  const bel = r.effekte.filter((x) => x.art === 'belohnung');
  assert.ok(bel.length <= 1);
  if (bel.length) {
    assert.equal(r.zustand.phase, 'geloest', 'Belohnung nur beim Abschluss');
    assert.equal(bel[0].aufgabenNr, z.aufgabenNr);
    assert.equal(z.belohnt, false, 'höchstens einmal je Aufgabe');
  }
  return r;
}

/** Prüft einen Schritt; erwartet Annahme. Liefert neuen Zustand. */
function schritt(z, operation, gleichung, kontext) {
  const r = sende(z, { typ: 'pruefen', aufgabenNr: z.aufgabenNr, operation, gleichung, menge: '' });
  if (!r.zustand.rueckmeldung.ok && r.zustand.rueckmeldung.code === 'O04' && operation === 'T') return z; // schon in Normalform
  assert.equal(r.zustand.rueckmeldung.ok, true, `${kontext}: ${operation} | ${gleichung} → ${r.zustand.rueckmeldung.code}`);
  assert.ok(r.effekte.some((x) => x.art === 'anzeigen'));
  return r.zustand;
}

/** Fehlversuch: Gleichung passt nicht zur Operation → abgelehnt, Zustand bleibt, kein Fortschritt. */
function fehlversuch(z, L, R, v, w) {
  const falsch = `${v}=${w.int(-50, 50)}`;
  const r = sende(z, { typ: 'pruefen', aufgabenNr: z.aufgabenNr, operation: '+1', gleichung: falsch, menge: '' });
  stat.fehlversuche++;
  assert.equal(r.zustand.rueckmeldung.ok, false, `Fehlversuch ${falsch} abgelehnt`);
  assert.equal(r.zustand.weg, z.weg, 'abgelehnter Schritt ändert den Verlauf nicht');
  assert.equal(r.zustand.phase, z.phase);
  assert.ok(!r.effekte.some((x) => x.art === 'leeren' || x.art === 'belohnung'), 'Eingaben bleiben zur Korrektur');
  return r.zustand;
}

function loese(z, w, kontext) {
  const a = z.aufgabe, v = a.variable;
  let L = seite(a.grundgleichung.links), R = seite(a.grundgleichung.rechts);
  const soll = loesung(L, R);
  assert.equal(soll.typ, a.loesung.typ, `${kontext}: Referenz = Generator`);
  stat.typen[soll.typ] = (stat.typen[soll.typ] ?? 0) + 1;
  const gl = () => `${seiteLatex(L, v)}=${seiteLatex(R, v)}`;
  let n = 0;
  const weiter = (op, folge) => { const z2 = schritt(z, op, folge, kontext); if (z2 !== z) n++; z = z2; };

  if (w.r() < 0.3) z = fehlversuch(z, L, R, v, w);
  weiter('T', gl());                                                   // Klammern auflösen, zusammenfassen
  if (z.phase === 'schritt' && !fNull(R[0])) {                          // Variable rechts weg
    const t = [fSub(F(0), R[0]), F(0)];
    L = [fSub(L[0], R[0]), L[1]]; R = [F(0), R[1]];
    weiter(plus([{ koeff: t[0], v }]), gl());
  }
  if (w.r() < 0.2 && z.phase === 'schritt') z = fehlversuch(z, L, R, v, w);
  if (z.phase === 'schritt' && !fNull(L[1])) {                          // Konstante links weg
    const b = L[1];
    L = [L[0], F(0)]; R = [R[0], fSub(R[1], b)];
    weiter(plus([{ koeff: fSub(F(0), b), v: null }]), gl());
  }
  if (z.phase === 'schritt') {                                          // durch Koeffizienten teilen
    const k = L[0];
    assert.ok(!fNull(k) && !fGleich(k, F(1)), `${kontext}: Teilen nötig`);
    weiter(`\\div${kl(k)}`, `${v}=${zahlLatex(fDiv(R[1], k))}`);
  }
  if (z.phase === 'loesungsmenge') {
    assert.notEqual(soll.typ, 'eindeutig');
    const falsch = soll.typ === 'unloesbar' ? '\\mathbb{R}' : '\\varnothing';
    const richtig = soll.typ === 'unloesbar' ? '\\varnothing' : '\\mathbb{R}';
    if (w.r() < 0.5) {
      const r = sende(z, { typ: 'pruefen', aufgabenNr: z.aufgabenNr, operation: '', gleichung: '', menge: falsch });
      assert.equal(r.zustand.rueckmeldung.ok, false); assert.equal(r.zustand.phase, 'loesungsmenge');
      assert.ok(!r.effekte.some((x) => x.art === 'belohnung'));
      z = r.zustand; stat.fehlversuche++;
    }
    const r = sende(z, { typ: 'pruefen', aufgabenNr: z.aufgabenNr, operation: '', gleichung: '', menge: richtig });
    assert.ok(r.effekte.some((x) => x.art === 'belohnung'), `${kontext}: Belohnung nach richtiger Lösungsmenge`);
    z = r.zustand; n++;
  }
  assert.equal(z.phase, 'geloest', `${kontext}: gelöst`);
  assert.equal(z.belohnt, true);
  assert.equal(z.belohnungen, 1);
  if (soll.typ === 'eindeutig') { const x = z.rueckmeldung.abschluss.wert; assert.ok(fGleich([BigInt(x.z), BigInt(x.n)], soll.wert), `${kontext}: Lösung`); }
  stat.schritte[n] = (stat.schritte[n] ?? 0) + 1;
  return z;
}

for (const level of LEVEL) {
  test(`AB Level ${level}: ${ANZAHL} Aufgaben vollständig über die Ablaufsteuerung gelöst`, () => {
    let seed = 1000 * level;
    const w = zufall(4242 + level);
    let z = erstelleAblauf({ level, erzeuge: (l) => erzeugeAufgabe(l, zufallsquelle(seed++)) });
    for (let i = 0; i < ANZAHL; i++) {
      const r = sende(z, { typ: 'neueAufgabe' });
      assert.equal(r.zustand.aufgabenNr, z.aufgabenNr + 1);
      assert.deepEqual(r.effekte.map((x) => x.art), ['belohnungAus', 'rueckmeldung', 'leeren', 'anzeigen', 'fokus']);
      assert.equal(r.zustand.level, level);
      z = r.zustand;
      stat.aufgaben++;
      const kontext = `L${level} #${i} ${z.aufgabe.latex}`;
      const nr = z.aufgabenNr;
      z = loese(z, w, kontext);
      // nach dem Abschluss: weiteres Prüfen und veraltete Ereignisse ändern nichts
      for (const e of [{ typ: 'pruefen', aufgabenNr: nr, operation: 'T', gleichung: z.aufgabe.latex, menge: '' },
        { typ: 'pruefen', aufgabenNr: nr - 1, operation: '', gleichung: '', menge: '\\varnothing' }]) {
        const r2 = sende(z, e);
        assert.equal(r2.zustand, z); assert.deepEqual(r2.effekte, []);
        stat.nachAbschluss++;
      }
    }
  });
}

test('AB Veraltete Ereignisse (Doppelklick, verspätete Eingabe der Vorgängeraufgabe) werden ignoriert', () => {
  let z = erstelleAblauf({ level: 2, erzeuge: () => ({ latex: '3x+6=15', variable: 'x' }) });
  z = verarbeite(z, { typ: 'neueAufgabe' }).zustand;
  const alt = z.aufgabenNr;
  z = verarbeite(z, { typ: 'neueAufgabe' }).zustand;
  const r = verarbeite(z, { typ: 'pruefen', aufgabenNr: alt, operation: '-6', gleichung: '3x=9', menge: '' });
  assert.equal(r.zustand, z); assert.deepEqual(r.effekte, []);
  stat.veraltet++;
  // Doppelklick auf „Schritt prüfen“: zweites Ereignis mit identischem Inhalt nach angenommenem Schritt
  const e = { typ: 'pruefen', aufgabenNr: z.aufgabenNr, operation: '-6', gleichung: '3x=9', menge: '' };
  const r1 = verarbeite(z, e), r2 = verarbeite(r1.zustand, e);
  assert.equal(r1.zustand.weg.schritte.length, 2);
  assert.equal(r2.zustand.weg.schritte.length, 2, 'zweiter Klick erzeugt keinen zusätzlichen Schritt');
  assert.equal(r2.zustand.rueckmeldung.ok, false);
});

test('AB Levelwechsel startet neuen Aufgabenzyklus; mitten in gelöster Aufgabe Belohnung aus', () => {
  const erzeugt = [];
  let z = erstelleAblauf({ erzeuge: (l) => { erzeugt.push(l); return { latex: 'x+1=2', variable: 'x' }; } });
  z = verarbeite(z, { typ: 'neueAufgabe' }).zustand;
  z = verarbeite(z, { typ: 'pruefen', aufgabenNr: z.aufgabenNr, operation: '-1', gleichung: 'x=1' }).zustand;
  assert.equal(z.phase, 'geloest');
  const r = verarbeite(z, { typ: 'level', level: 4 });
  assert.equal(r.zustand.level, 4); assert.equal(r.zustand.phase, 'schritt'); assert.equal(r.zustand.belohnt, false);
  assert.equal(r.zustand.aufgabenNr, z.aufgabenNr + 1);
  assert.equal(r.effekte[0].art, 'belohnungAus');
  assert.deepEqual(erzeugt, [1, 4]);
  assert.throws(() => verarbeite(z, { typ: 'level', level: 6 }));
  assert.throws(() => verarbeite(z, { typ: 'unbekannt' }));
  assert.throws(() => erstelleAblauf({ level: 0 }));
});

test('AB Ablaufsteuerung enthält keine Mathematik und keinen DOM-Zugriff', async () => {
  const { readFileSync } = await import('node:fs');
  const q = readFileSync(new URL('../../src/ablauf/ablauf.js', import.meta.url), 'utf8').replace(/\/\/.*$/mg, '');
  for (const verboten of ['document', 'window', 'math-field', 'kern/', 'BigInt', 'Rational']) assert.ok(!q.includes(verboten), verboten);
  assert.deepEqual([...q.matchAll(/from '([^']+)'/g)].map((m) => m[1]).sort(),
    ['../baukasten/zufall/zufall.js', '../generator/generator.js', '../strategie/index.js']);
});

test('Bericht schreiben', () => {
  mkdirSync('berichte/ablauf', { recursive: true });
  writeFileSync('berichte/ablauf/statistik.json', JSON.stringify(stat, null, 2));
  console.log(`# ${stat.aufgaben} Aufgaben, ${stat.ereignisse} Ereignisse, ${stat.fehlversuche} Fehlversuche, Typen ${JSON.stringify(stat.typen)}, Schrittzahlen ${JSON.stringify(stat.schritte)}`);
});
