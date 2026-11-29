// M5 – Fehlerdiagnose NACH einer mathematisch begründeten Ablehnung (Katalog „Diagnosepriorität“).
// Grundsatz: Eine spezifische Meldung wird nur ausgegeben, wenn der eingegebene Wert sich
// NACHWEISLICH durch das jeweilige Fehlermodell erklären lässt (exakter Wertvergleich, kein Epsilon,
// keine Vermutung aus der bloßen Anwesenheit einer Klammer). Sonst folgt die allgemeinere Meldung.
// Die Diagnose entscheidet nie über Annahme/Ablehnung – das tut ausschließlich schritt.js.
import { Affin, Rational, werteAus, wendeAn, zaehleKlammern, gleicheLoesungsmenge } from '../kern/index.js';
import { nahe, vorzeitigGerundet } from '../abschluss/index.js';

const MAX_INNERE_GLIEDER = 4; // 4^4 = 256 Varianten je Klammer – genügt für alle Schülerterme dieser Level

/** Signierte Glieder der obersten Summe: [{wert: Affin, term}] */
export function glieder(ast) {
  if (ast.art !== 'summe') return [{ wert: werteAus(ast).wert, ast }];
  return ast.glieder.map((g) => {
    const w = werteAus(g.term).wert;
    return { wert: g.vz < 0 ? w.negiert() : w, ast: g.term };
  });
}

/** Ersetzt einen Knoten (Identität) durch einen anderen in einer Kopie des Baums. */
function ersetze(k, ziel, durch) {
  if (k === ziel) return durch;
  switch (k.art) {
    case 'klammer': return { ...k, inhalt: ersetze(k.inhalt, ziel, durch) };
    case 'vorzeichen': return { ...k, operand: ersetze(k.operand, ziel, durch) };
    case 'summe': return { ...k, glieder: k.glieder.map((g) => ({ ...g, term: ersetze(g.term, ziel, durch) })) };
    case 'produkt': return { ...k, faktoren: k.faktoren.map((f) => ({ ...f, faktor: ersetze(f.faktor, ziel, durch) })) };
    case 'bruch': return { ...k, zaehler: ersetze(k.zaehler, ziel, durch), nenner: ersetze(k.nenner, ziel, durch) };
    default: return k;
  }
}

function sammleKlammern(k, aus = []) {
  switch (k.art) {
    case 'klammer': aus.push(k); sammleKlammern(k.inhalt, aus); break;
    case 'vorzeichen': sammleKlammern(k.operand, aus); break;
    case 'summe': k.glieder.forEach((g) => sammleKlammern(g.term, aus)); break;
    case 'produkt': k.faktoren.forEach((f) => sammleKlammern(f.faktor, aus)); break;
    case 'bruch': sammleKlammern(k.zaehler, aus); sammleKlammern(k.nenner, aus); break;
  }
  return aus;
}

const NULL_KNOTEN = { art: 'zahl', ganz: '0', nachkomma: null };
const EINS_KNOTEN = { art: 'zahl', ganz: '1', nachkomma: null };

/**
 * Fehlermodell K01: Beim Auflösen einer Klammer mit dem (kumulierten, konstanten) Faktor F wird
 * nicht jeder innere Summand mit F multipliziert, sondern einzelne mit −F, 1 oder −1
 * (Faktor vergessen, Vorzeichenfehler, Minusklammer nur am ersten Summanden, …).
 * Die Seite ist linear in der Klammer: Seite = R + F·Klammer; R und F werden durch Einsetzen
 * von 0 und 1 für die Klammer exakt bestimmt. Klammern in Nennern/mit variablem Faktor entfallen.
 * @returns {Affin[]} fehlerhafte Seitenwerte (ohne den korrekten)
 */
export function klammerFehlerwerte(ast) {
  const korrekt = werteAus(ast).wert;
  const aus = [];
  for (const kl of sammleKlammern(ast)) {
    if (kl.inhalt.art !== 'summe' || kl.inhalt.glieder.length < 2 || kl.inhalt.glieder.length > MAX_INNERE_GLIEDER) continue;
    let R, F;
    try {
      R = werteAus(ersetze(ast, kl, NULL_KNOTEN)).wert;
      F = werteAus(ersetze(ast, kl, EINS_KNOTEN)).wert.minus(R);
    } catch { continue; } // Klammer im Nenner o. Ä.: kein lineares Auflösen
    if (!F.a.istNull() || F.b.istNull()) continue;
    const f = F.b;
    const multiplikatoren = eindeutig([f, f.negiert(), Rational.von(1), Rational.von(-1)]);
    const inner = glieder(kl.inhalt).map((g) => g.wert);
    const n = inner.length;
    const anzahl = multiplikatoren.length ** n;
    for (let code = 0; code < anzahl; code++) {
      let rest = code, wert = R, alleKorrekt = true;
      for (let i = 0; i < n; i++) {
        const m = multiplikatoren[rest % multiplikatoren.length];
        rest = Math.floor(rest / multiplikatoren.length);
        if (!m.gleich(f)) alleKorrekt = false;
        wert = wert.plus(inner[i].malZahl(m));
      }
      if (!alleKorrekt && !wert.gleich(korrekt)) aus.push(wert);
    }
  }
  return eindeutigAffin(aus);
}

/**
 * Fehlermodell T02: ungleichartige Terme zusammengefasst, z. B. 3x+5 → 8x oder 8.
 * Vollständig (a+b)·x bzw. a+b, oder ein einzelner Konstantensummand k in den Variablenterm
 * ((a+k)x + b−k) bzw. ein einzelner Variablensummand k·x in die Konstante ((a−k)x + b+k).
 */
export function ungleichartigWerte(ast) {
  const { a, b } = werteAus(ast).wert;
  if (a.istNull() || b.istNull()) return [];
  const aus = [new Affin(a.plus(b), 0), new Affin(0, a.plus(b))];
  for (const g of glieder(ast)) {
    const w = g.wert;
    if (w.a.istNull() && !w.b.istNull()) aus.push(new Affin(a.plus(w.b), b.minus(w.b)));
    if (w.b.istNull() && !w.a.istNull()) aus.push(new Affin(a.minus(w.a), b.plus(w.a)));
  }
  const korrekt = new Affin(a, b);
  return eindeutigAffin(aus.filter((w) => !w.gleich(korrekt)));
}

/** Anzahl sichtbarer Variablen- bzw. Konstantensummanden (Klammerinhalte einzeln gezählt). */
export function gleichartigeSummanden(ast) {
  const z = { variabel: 0, konstant: 0 };
  const lauf = (k) => {
    if (k.art === 'summe') { k.glieder.forEach((g) => lauf(g.term)); return; }
    if (k.art === 'klammer') { lauf(k.inhalt); return; }
    if (k.art === 'produkt') {
      const kl = k.faktoren.find((f) => f.faktor.art === 'klammer');
      if (kl) { lauf(kl.faktor.inhalt); return; }
    }
    if (k.art === 'vorzeichen') { lauf(k.operand); return; }
    if (werteAus(k).variabel) z.variabel++; else z.konstant++;
  };
  lauf(ast);
  return z;
}

function enthaelt(k, pruef) {
  if (pruef(k)) return true;
  switch (k.art) {
    case 'klammer': return enthaelt(k.inhalt, pruef);
    case 'vorzeichen': return enthaelt(k.operand, pruef);
    case 'summe': return k.glieder.some((g) => enthaelt(g.term, pruef));
    case 'produkt': return k.faktoren.some((f) => enthaelt(f.faktor, pruef));
    case 'bruch': return true;
    default: return false;
  }
}
const hatBruch = (ast) => enthaelt(ast, (k) => k.art === 'bruch' || (k.art === 'produkt' && k.faktoren.some((f) => f.op === 'geteilt' || f.op === 'schraeg')));
const hatDezimal = (ast) => enthaelt(ast, (k) => k.art === 'zahl' && k.nachkomma !== null);
const unganz = (w) => !w.a.istGanz() || !w.b.istGanz();

function eindeutig(rs) { return rs.filter((r, i) => rs.findIndex((s) => s.gleich(r)) === i); }
function eindeutigAffin(ws) { return ws.filter((w, i) => ws.findIndex((v) => v.gleich(w)) === i); }
const enthaeltWert = (liste, w) => liste.some((v) => v.gleich(w));

/** Wendet die Operation auf einen einzelnen Seitenwert an. */
const aufSeite = (op, w) => wendeAn({ links: w, rechts: w }, op).links;

// ------------------------------------------------------------------ Termumformung (T)

/**
 * Diagnose einer Seite einer Termumformung. alt/neu: {ast, wert}.
 * @returns {string|null} Katalogcode oder null (Seite korrekt)
 */
function diagnoseTermSeite(alt, neu) {
  if (neu.wert.gleich(alt.wert)) return null;
  if (zaehleKlammern(neu.ast) < zaehleKlammern(alt.ast) && enthaeltWert(klammerFehlerwerte(alt.ast), neu.wert)) return 'K01';
  if (enthaeltWert(ungleichartigWerte(alt.ast), neu.wert)) return 'T02';
  // Gerundet bei einer Termumformung: Der Wert der Seite verändert sich (kein Rundungsschlupfloch)
  if (hatDezimal(neu.ast) && nahe(alt.wert, neu.wert)) return 'O02';
  const d = neu.wert.minus(alt.wert);
  // T01 nur, wenn tatsächlich zusammengefasst wurde (weniger Summanden dieser Art) und der Fehler
  // ausschließlich in dieser Art liegt.
  const z = gleichartigeSummanden(alt.ast), zn = gleichartigeSummanden(neu.ast);
  if ((d.b.istNull() && z.variabel >= 2 && zn.variabel < z.variabel) || (d.a.istNull() && z.konstant >= 2 && zn.konstant < z.konstant)) return 'T01';
  if (glieder(neu.ast).some((g) => neu.wert.minus(g.wert.malZahl(2)).gleich(alt.wert))) return 'V01';
  if (hatBruch(alt.ast) || hatBruch(neu.ast) || unganz(alt.wert)) return 'B01';
  if (hatDezimal(alt.ast) || hatDezimal(neu.ast)) return 'Z01';
  return 'O02';
}

const PRIORITAET_T = ['K01', 'O01', 'T02', 'T01', 'V01', 'B01', 'Z01', 'O02'];
const PRIORITAET_AE = ['A01', 'K01', 'O01', 'A02', 'A03', 'M01', 'D01'];
const erster = (codes, prio) => prio.find((c) => codes.includes(c));

/** Wählt die Seitenzuordnung (direkt/vertauscht) mit den meisten korrekten Seiten; Gleichstand → direkt. */
function zuordnungen(alt, neu) {
  const direkt = [[alt.links, neu.links], [alt.rechts, neu.rechts]];
  const vertauscht = [[alt.links, neu.rechts], [alt.rechts, neu.links]];
  return [direkt, vertauscht];
}

/**
 * Diagnose einer abgelehnten Termumformung.
 * @param alt,neu gelesene Gleichungen (leseGleichung)
 */
export function diagnoseTermumformung(alt, neu) {
  let best = null;
  for (const [i, paare] of zuordnungen(alt, neu).entries()) {
    const codes = paare.map(([a, n]) => diagnoseTermSeite(a, n));
    const richtig = codes.filter((c) => c === null).length;
    if (!best || richtig > best.richtig) best = { richtig, codes: codes.filter(Boolean), vertauscht: i === 1 };
  }
  const detail = best.vertauscht ? 'seiten_vertauscht' : 'seiten_direkt';
  // 1. Fehlermodelle mit exaktem Wertnachweis (Klammer, ungleichartige Terme) haben Vorrang,
  //    auch wenn die Folgegleichung zufällig dieselbe Lösung hat.
  const modell = erster(best.codes, ['K01', 'T02']);
  if (modell) return { code: modell, detail };
  // 2. Äquivalente Gleichung, aber keine Termumformung (z. B. im Kopf beide Seiten umgeformt).
  if (alt.analyse.typ === 'eindeutig' && gleicheLoesungsmenge(werteGl(alt), werteGl(neu))) return { code: 'O01', detail: 'aequivalent_aber_keine_termumformung' };
  // 3. Rechenart-Hinweise B01/Z01 nur bei genau einer falschen Seite; sind beide Seiten ohne
  //    erkennbares Muster falsch, ist die Art der Umformung selbst fraglich → O02.
  const codes = best.codes.length > 1 ? best.codes.filter((c) => !['B01', 'Z01'].includes(c)) : best.codes;
  return { code: erster(codes, PRIORITAET_T) ?? 'O02', detail };
}

const werteGl = (g) => ({ links: g.links.wert, rechts: g.rechts.wert });

// ------------------------------------------------------------------ Äquivalenzumformung

const OP_CODE = (op) => op.art === 'addition' ? (op.zeichen === '-' ? 'A03' : 'A02') : op.art === 'multiplikation' ? 'M01' : 'D01';

/**
 * Diagnose einer abgelehnten Äquivalenzumformung.
 * @param alt,neu gelesene Gleichungen, op gelesene Operation
 */
export function diagnoseAequivalenz(alt, op, neu) {
  const erwartet = wendeAn(werteGl(alt), op);
  const N = werteGl(neu), A = werteGl(alt);
  // A01: eine Seite korrekt umgeformt, die andere unverändert (auch mit Seitenwechsel)
  const einseitig =
    (N.links.gleich(erwartet.links) && N.rechts.gleich(A.rechts) && !A.rechts.gleich(erwartet.rechts)) ||
    (N.rechts.gleich(erwartet.rechts) && N.links.gleich(A.links) && !A.links.gleich(erwartet.links)) ||
    (N.rechts.gleich(erwartet.links) && N.links.gleich(A.rechts) && !A.rechts.gleich(erwartet.rechts)) ||
    (N.links.gleich(erwartet.rechts) && N.rechts.gleich(A.links) && !A.links.gleich(erwartet.links));
  if (einseitig) return { code: 'A01', detail: 'nur_eine_seite' };
  // Werte beider Seiten unverändert (nur umgeschrieben) trotz echter Operation → passt nicht zur Operation
  if ((N.links.gleich(A.links) && N.rechts.gleich(A.rechts)) || (N.links.gleich(A.rechts) && N.rechts.gleich(A.links))) return { code: 'O01', detail: 'werte_unveraendert' };

  const codes = [];
  for (const [aL, aR, nL, nR] of [[alt.links, alt.rechts, neu.links, neu.rechts], [alt.links, alt.rechts, neu.rechts, neu.links]]) {
    for (const [a, n] of [[aL, nL], [aR, nR]]) {
      const soll = aufSeite(op, a.wert);
      if (n.wert.gleich(soll)) continue;
      if (zaehleKlammern(n.ast) < zaehleKlammern(a.ast) && enthaeltWert(klammerFehlerwerte(a.ast).map((w) => aufSeite(op, w)), n.wert)) codes.push('K01');
    }
  }
  if (codes.includes('K01')) return { code: 'K01', detail: 'klammer_beim_umformen' };
  if (alt.analyse.typ === 'eindeutig' && gleicheLoesungsmenge(A, N)) return { code: 'O01', detail: 'andere_operation' };
  // Z02: ein nicht abbrechender Wert wurde im Zwischenschritt gerundet
  for (const [a, n] of [[erwartet.links, neu.links], [erwartet.rechts, neu.rechts], [erwartet.links, neu.rechts], [erwartet.rechts, neu.links]]) {
    if (hatDezimal(n.ast) && vorzeitigGerundet(a, n.wert)) return { code: 'Z02', detail: 'vorzeitig_gerundet' };
  }
  return { code: OP_CODE(op), detail: 'rechenfehler' };
}

export const _prioritaeten = { PRIORITAET_T, PRIORITAET_AE };
