// M8 – Lösungsabschluss (Original §8, §8.1, §17, §18; Phase 9). Unabhängig von DOM und MathLive.
//
// Nach jedem angenommenen Schritt (M5) bewertet M8 die SICHTBARE Form der neuen Gleichung, nicht nur
// ihre Normalform:
//   geloest        Variable allein auf einer Seite, vollständig vereinfachte Zahl auf der anderen:
//                  ganze Zahl, endliche Dezimalzahl (beliebig viele Stellen, ohne Endnull) oder
//                  vollständig gekürzter Bruch (Nenner ≥ 2, auch −\frac{7}{3} oder \frac{-7}{3})   → P03
//   offen + Hinweis  richtig, aber noch nicht fertig: B05 ungekürzt, B06 Bruch mit ganzem Wert,
//                  L01 Variablenseite nicht sichtbar isoliert, L02 Zahlenseite nicht vereinfacht
//   loesungsmenge  sichtbar variablenfreie Aussage (3=3, 0=7): Schüler gibt L=∅ bzw. L=ℝ an (§18.3)
//   offen          sonst
// Rundung (§8.1) ist eine eng begrenzte Abschlussregel: nur beim abschließenden Isolieren durch eine
// zulässige Äquivalenzumformung, nur bei nicht abbrechender Lösung, nur korrekt auf zwei Stellen.
import { Rational, aussage, enthaeltVariable, leseLoesungsmenge, KernFehler, zahlWert } from '../kern/index.js';

const istVariable = (ast) => ast.art === 'variable';

/** Ganzzahl-Literal ohne Nachkomma als BigInt, sonst null */
function ganzLiteral(k) {
  if (k.art === 'zahl' && k.nachkomma === null) return BigInt(k.ganz);
  if (k.art === 'summe' && k.glieder.length === 1 && k.glieder[0].vz < 0) {
    const g = k.glieder[0].term;
    if (g.art === 'zahl' && g.nachkomma === null) return -BigInt(g.ganz);
  }
  return null;
}

const ggt = (a, b) => { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while (b) [a, b] = [b, a % b]; return a; };
const ohneFuehrendeNull = (ganz) => ganz.length === 1 || ganz[0] !== '0';

/**
 * Sichtbare Form einer variablenfreien Seite.
 * @returns {{art:'fertig', form:'ganz'|'dezimal'|'bruch'} | {art:'hinweis', code:'B05'|'B06'|'L02'}}
 */
export function zahlform(ast) {
  let k = ast, negativ = false;
  if (k.art === 'summe' && k.glieder.length === 1 && k.glieder[0].vz < 0 && k.glieder[0].explizit) { k = k.glieder[0].term; negativ = true; }
  if (k.art === 'zahl') {
    if (!ohneFuehrendeNull(k.ganz)) return { art: 'hinweis', code: 'L02' };
    if (k.nachkomma === null) return negativ && /^0+$/.test(k.ganz) ? { art: 'hinweis', code: 'L02' } : { art: 'fertig', form: 'ganz' };
    if (k.nachkomma.endsWith('0')) return { art: 'hinweis', code: 'L02' };          // 1,50 oder 2,0
    if (negativ && /^0+$/.test(k.ganz + k.nachkomma)) return { art: 'hinweis', code: 'L02' };
    return { art: 'fertig', form: 'dezimal' };
  }
  if (k.art === 'bruch') {
    const z = ganzLiteral(k.zaehler), n = k.nenner.art === 'zahl' && k.nenner.nachkomma === null ? BigInt(k.nenner.ganz) : null;
    if (z === null || n === null || n === 0n) return { art: 'hinweis', code: 'L02' };  // negativer Nenner, Dezimalbruch, Term
    if (negativ && z < 0n) return { art: 'hinweis', code: 'L02' };                     // −\frac{−7}{3}
    if (z % n === 0n) return { art: 'hinweis', code: 'B06' };                          // \frac{6}{3}, \frac{4}{1}, \frac{0}{5}
    if (ggt(z, n) > 1n) return { art: 'hinweis', code: 'B05' };
    return { art: 'fertig', form: 'bruch' };
  }
  return { art: 'hinweis', code: 'L02' };
}

/**
 * Bewertet eine (bereits als richtig angenommene) Gleichung.
 * @param gl gelesene Gleichung (leseGleichung)
 * @returns {{status:'geloest', code:'P03', wert:Rational, form}
 *         | {status:'loesungsmenge', wahr:boolean}
 *         | {status:'offen', code?: 'B05'|'B06'|'L01'|'L02'}}
 */
export function bewerteEndform(gl) {
  const a = aussage(gl);
  if (a) return { status: 'loesungsmenge', wahr: a.wahr };
  for (const [vs, zs] of [[gl.links, gl.rechts], [gl.rechts, gl.links]]) {
    if (enthaeltVariable(zs.ast) || !enthaeltVariable(vs.ast)) continue;
    const istX = vs.wert.a.gleich(1) && vs.wert.b.istNull();
    if (!istX) return { status: 'offen' };
    if (!istVariable(vs.ast)) return { status: 'offen', code: 'L01' };
    const f = zahlform(zs.ast);
    if (f.art === 'hinweis') return { status: 'offen', code: f.code };
    return { status: 'geloest', code: 'P03', wert: zs.wert.b, form: f.form };
  }
  return { status: 'offen' };
}

// ------------------------------------------------------------------ Rundung (§8.1)

const HUNDERTSTEL = Rational.von('1/100');

/** Sichtbare Dezimalzahl einer Seite (auch negativ): {wert, stellen} oder null */
function dezimalLiteral(ast) {
  let k = ast, vz = 1;
  if (k.art === 'summe' && k.glieder.length === 1 && k.glieder[0].explizit) { vz = k.glieder[0].vz; k = k.glieder[0].term; }
  if (k.art !== 'zahl' || k.nachkomma === null) return null;
  const w = zahlWert(k);
  return { wert: vz < 0 ? w.negiert() : w, stellen: k.nachkomma.length };
}

/**
 * Rundungsausnahme beim abschließenden Isolieren. Wird von M5 NUR nach einer Ablehnung einer
 * Äquivalenzumformung aufgerufen.
 * @param soll exakte Seitenwerte nach der Operation {links: Affin, rechts: Affin}
 * @param neu  gelesene Folgegleichung des Schülers
 * @returns {null | {code:'P04', exakt:Rational, gerundet:Rational} | {code:'Z03'}}
 */
export function rundungsausnahme(soll, neu) {
  let exakt = null;
  for (const [x, z] of [[soll.links, soll.rechts], [soll.rechts, soll.links]]) {
    if (x.a.gleich(1) && x.b.istNull() && z.a.istNull()) exakt = z.b;
  }
  if (!exakt || exakt.istEndlicheDezimalzahl()) return null;   // nur nicht abbrechende Lösungen
  for (const [vs, zs] of [[neu.links, neu.rechts], [neu.rechts, neu.links]]) {
    if (!istVariable(vs.ast)) continue;
    const d = dezimalLiteral(zs.ast);
    if (!d) continue;
    if (d.stellen === 2 && d.wert.gleich(exakt.gerundet(2))) return { code: 'P04', exakt, gerundet: d.wert };
    // Z03: auf eine andere Stellenzahl richtig gerundet (0,7 / 0,667) oder nur knapp daneben (abgeschnitten 0,66)
    if (d.wert.gleich(exakt.gerundet(d.stellen)) || d.wert.minus(exakt).betrag().vergleiche(HUNDERTSTEL) < 0) return { code: 'Z03' };
  }
  return null;
}

/** true, wenn beide Komponenten weniger als 1/100 auseinanderliegen (Hinweis auf Rundung) */
export const nahe = (w, v) => w.a.minus(v.a).betrag().vergleiche(HUNDERTSTEL) < 0 && w.b.minus(v.b).betrag().vergleiche(HUNDERTSTEL) < 0;
const abbrechend = (w) => w.a.istEndlicheDezimalzahl() && w.b.istEndlicheDezimalzahl();
/** Vorzeitige Rundung: Schüler rundet einen nicht abbrechenden Wert in einem Zwischenschritt (Z02) */
export const vorzeitigGerundet = (soll, ist) => !soll.gleich(ist) && !abbrechend(soll) && nahe(soll, ist);

// ------------------------------------------------------------------ Lösungsmenge (§18)

/**
 * Prüft die Angabe der Lösungsmenge (Feld D, „L=“).
 * @returns {{ok:true, code:'P05'|'P06'} | {ok:false, code:'L03'|'L04'|'L05'|'E01', detail}}
 */
export function pruefeLoesungsmengeZu(gl, latex) {
  const a = aussage(gl);
  if (!a) return { ok: false, code: 'L03', detail: 'variable_noch_sichtbar' };
  let menge;
  try { menge = leseLoesungsmenge(latex); } catch (e) {
    if (e instanceof KernFehler) return { ok: false, code: e.code, detail: e.detail };
    throw e;
  }
  const richtig = a.wahr ? 'reell' : 'leer';
  if (menge !== richtig) return { ok: false, code: 'L04', detail: 'falsche_menge' };
  return { ok: true, code: a.wahr ? 'P06' : 'P05' };
}
