// M4 – öffentliche Schnittstelle für Terme, Gleichungen, Umformungsoperationen und Lösungsmengen.
// Eingabe: LaTeX aus MathLive (M6) + Lösungsvariable der Aufgabe. Ausgabe: AST (sichtbare Struktur)
// UND exakte affine Normalform (Wert) – beides wird bewahrt (Original §3.3: 4/6 ≠ 2/3 in der Form).
//
// Prüfreihenfolge (dokumentierte Entscheidung, Katalog „Diagnosepriorität“: Syntax/Definitionsbereich zuerst):
//   1. Tokenisierung, technische Grenzen, unbekannte Zeichen ............ E03
//   2. Platzhalter (leere Bruch-/Wurzelfelder) ......................... E03
//   3. Anzahl Gleichheitszeichen ..................................... E04
//   4. fremde Variable/Buchstaben (JEDES Vorkommen) ................... E05
//   5. Potenz, Wurzel ................................................. E06
//   6. Lösungsmengensymbole/Vergleichszeichen im Term .................. E03
//   7. Syntax (Klammern, fehlende Operanden, gemischte Zahl) ........... E03
//   8. Auswertung: Produkt variabler Terme E06, variabler Divisor E07, Divisor 0 E08
import { tokenisiere } from '../baukasten/latex/latex-tokenizer.js';
import { parseAusdruck, enthaeltVariable } from '../baukasten/latex/parser.js';
import { werteAus, Affin } from './affin.js';
import { CODES, fehler, ergebnis } from '../baukasten/latex/fehler.js';

export const VARIABLEN = Object.freeze(['x', 'y', 'z']);

function pruefeVariable(variable) {
  if (!VARIABLEN.includes(variable)) throw new TypeError(`Unzulässige Lösungsvariable: ${variable}`);
}

/** Sammelt rekursiv Merkmale der Token (auch in Brüchen, Gruppen, Exponenten). */
function merkmale(token, m = { gleich: 0, gleichVerschachtelt: 0, platzhalter: 0, buchstaben: new Set(), potenz: 0, wurzel: 0, symbole: 0 }, tiefe = 0) {
  for (const t of token) {
    switch (t.t) {
      case 'gleich': tiefe ? m.gleichVerschachtelt++ : m.gleich++; break;
      case 'platzhalter': m.platzhalter++; break;
      case 'buchstabe': m.buchstaben.add(t.v); break;
      case 'hoch': m.potenz++; merkmale(t.inhalt, m, tiefe + 1); break;
      case 'wurzel': m.wurzel++; merkmale(t.inhalt, m, tiefe + 1); break;
      case 'gruppe': merkmale(t.inhalt, m, tiefe + 1); break;
      case 'bruch': merkmale(t.zaehler, m, tiefe + 1); merkmale(t.nenner, m, tiefe + 1); break;
      case 'leer': case 'reell': case 'vergleich': case 'tief': m.symbole++; break;
    }
  }
  return m;
}

function pruefeMerkmale(m, variable, { gleichErwartet }) {
  if (m.platzhalter) throw fehler(CODES.UNVOLLSTAENDIG, 'platzhalter');
  if (gleichErwartet) {
    if (m.gleich !== 1 || m.gleichVerschachtelt) throw fehler(CODES.GLEICHHEITSZEICHEN, m.gleich + m.gleichVerschachtelt === 0 ? 'kein_gleichheitszeichen' : 'mehrere_gleichheitszeichen');
  } else if (m.gleich || m.gleichVerschachtelt) {
    throw fehler(CODES.UNVOLLSTAENDIG, 'gleichheitszeichen_im_term');
  }
  const fremd = [...m.buchstaben].filter((b) => b !== variable);
  if (fremd.length) throw fehler(CODES.FALSCHE_VARIABLE, 'fremde_variable', { buchstaben: fremd.sort() });
  if (m.potenz) throw fehler(CODES.NICHTLINEAR, 'potenz');
  if (m.wurzel) throw fehler(CODES.NICHTLINEAR, 'wurzel');
  if (m.symbole) throw fehler(CODES.UNVOLLSTAENDIG, 'symbol_im_term');
}

function terminAusToken(token) {
  const ast = parseAusdruck(token);
  const { wert, variabel } = werteAus(ast);
  return { ast, wert, variabel };
}

// ---------------------------------------------------------------- Terme und Gleichungen

/** Linearer Term ohne Gleichheitszeichen. Wirft KernFehler. */
export function leseTerm(latex, variable) {
  pruefeVariable(variable);
  const token = tokenisiere(latex);
  if (!token.length) throw fehler(CODES.UNVOLLSTAENDIG, 'ausdruck_leer');
  pruefeMerkmale(merkmale(token), variable, { gleichErwartet: false });
  return terminAusToken(token);
}

/**
 * Gleichung aus LaTeX. Wirft KernFehler.
 * @returns {{latex, variable, links:{ast,wert,variabel}, rechts:{ast,wert,variabel}, analyse}}
 */
export function leseGleichung(latex, variable) {
  pruefeVariable(variable);
  const token = tokenisiere(latex);
  if (!token.length) throw fehler(CODES.GLEICHUNG_FEHLT, 'eingabe_leer');
  pruefeMerkmale(merkmale(token), variable, { gleichErwartet: true });
  const g = token.findIndex((t) => t.t === 'gleich');
  const lt = token.slice(0, g), rt = token.slice(g + 1);
  if (!lt.length || !rt.length) throw fehler(CODES.UNVOLLSTAENDIG, 'seite_leer');
  const links = terminAusToken(lt);
  const rechts = terminAusToken(rt);
  return { latex, variable, links, rechts, analyse: analysiere({ links: links.wert, rechts: rechts.wert }) };
}

/**
 * Lösungsmenge von a·v+b = c·v+d (Original §6):
 *   a≠c → genau eine Lösung (d−b)/(a−c); a=c, b≠d → keine; a=c, b=d → alle reellen Zahlen.
 * @param {{links: Affin, rechts: Affin}} gl
 */
export function analysiere(gl) {
  const a = gl.links.a.minus(gl.rechts.a);
  const b = gl.rechts.b.minus(gl.links.b);
  if (!a.istNull()) return { typ: 'eindeutig', loesung: b.durch(a) };
  return b.istNull() ? { typ: 'allgemeingueltig' } : { typ: 'unloesbar' };
}

/** Gleiche Lösungsmenge (rein wertmäßig – ersetzt NIE die Prüfung der Operation, Original §15.1). */
export function gleicheLoesungsmenge(g1, g2) {
  const p = analysiere(g1), r = analysiere(g2);
  if (p.typ !== r.typ) return false;
  return p.typ !== 'eindeutig' || p.loesung.gleich(r.loesung);
}

/**
 * Vergleich zweier Gleichungen seitenweise nach Wert.
 * gleich: beide Seiten wertgleich; vertauscht: Seiten wertgleich nach Seitenwechsel.
 */
export function vergleicheSeiten(g1, g2) {
  return {
    gleich: g1.links.gleich(g2.links) && g1.rechts.gleich(g2.rechts),
    vertauscht: g1.links.gleich(g2.rechts) && g1.rechts.gleich(g2.links),
  };
}

/** Affine Werte einer gelesenen Gleichung. */
export const werte = (gl) => ({ links: gl.links.wert, rechts: gl.rechts.wert });

/** Sichtbar variablenfreie Aussage (z. B. 5 = 7) und ihr Wahrheitswert; sonst null. */
export function aussage(gl) {
  if (enthaeltVariable(gl.links.ast) || enthaeltVariable(gl.rechts.ast)) return null;
  return { wahr: gl.links.wert.b.gleich(gl.rechts.wert.b) };
}

// ---------------------------------------------------------------- Umformungsoperationen

/**
 * Operation aus Feld A. Formen: T | +Term | −Term | ·Zahl | ÷Zahl (auch : und /).
 * Das führende +/− gehört zum gesamten Term: „−5x−6“ heißt (−5x−6) auf beiden Seiten addieren.
 * @returns {{art:'termumformung'} | {art:'addition', zeichen:'+'|'-', ast, summand:Affin}
 *          | {art:'multiplikation', ast, faktor:Rational} | {art:'division', ast, divisor:Rational}}
 */
export function leseOperation(latex, variable) {
  pruefeVariable(variable);
  const token = tokenisiere(latex);
  if (!token.length) throw fehler(CODES.OPERATION_FEHLT, 'eingabe_leer');
  if (token.length === 1 && token[0].t === 'buchstabe' && token[0].v === 'T') return { art: 'termumformung' };
  const m = merkmale(token);
  if (m.buchstaben.has('T')) throw fehler(CODES.OPERATION_FORMAT, 'T_mit_zusatz');
  const erstes = token[0];
  if (erstes.t !== 'op') throw fehler(CODES.OPERATION_FORMAT, 'kein_rechenzeichen');
  pruefeMerkmale(m, variable, { gleichErwartet: false });

  if (erstes.v === '+' || erstes.v === '-') {
    if (token.length === 1) throw fehler(CODES.UNVOLLSTAENDIG, 'operand_fehlt');
    const t = terminAusToken(token);
    return { art: 'addition', zeichen: erstes.v, ast: t.ast, summand: t.wert };
  }
  const rest = token.slice(1);
  if (!rest.length) throw fehler(CODES.UNVOLLSTAENDIG, 'operand_fehlt');
  const t = terminAusToken(rest);
  if (erstes.v === 'mal') {
    if (t.variabel) throw fehler(CODES.VARIABLER_FAKTOR, 'faktor_mit_variable');
    if (t.wert.b.istNull()) throw fehler(CODES.MULTIPLIKATION_MIT_NULL, 'faktor_null');
    return { art: 'multiplikation', ast: t.ast, faktor: t.wert.b };
  }
  // geteilt (÷, :) oder Schrägstrich
  if (t.variabel) throw fehler(CODES.VARIABLER_NENNER, 'divisor_mit_variable');
  if (t.wert.b.istNull()) throw fehler(CODES.DIVISION_DURCH_NULL, 'divisor_null');
  return { art: 'division', ast: t.ast, divisor: t.wert.b };
}

/** Wendet eine Operation exakt auf beide Seiten an (Termumformung lässt die Werte unverändert). */
export function wendeAn(gl, op) {
  switch (op.art) {
    case 'termumformung': return { links: gl.links, rechts: gl.rechts };
    case 'addition': return { links: gl.links.plus(op.summand), rechts: gl.rechts.plus(op.summand) };
    case 'multiplikation': return { links: gl.links.malZahl(op.faktor), rechts: gl.rechts.malZahl(op.faktor) };
    case 'division': return { links: gl.links.durchZahl(op.divisor), rechts: gl.rechts.durchZahl(op.divisor) };
    default: throw new Error(`Unbekannte Operation ${op.art}`);
  }
}

// ---------------------------------------------------------------- Lösungsmenge (Feld D)

/** ∅ bzw. ℝ, optional mit vorangestelltem „L=“. @returns {'leer'|'reell'} */
export function leseLoesungsmenge(latex) {
  let s = String(latex ?? '').replace(/\s+/g, '');
  s = s.replace(/^(L|\\mathbb\{L\}|\\mathbb L)=/, '');
  if (s === '\\{\\}' || s === '\\lbrace\\rbrace' || s === '{}') return 'leer';
  let token;
  try { token = tokenisiere(s); } catch { throw fehler(CODES.LOESUNGSMENGE_SYMBOL, 'unbekannt'); }
  if (token.length === 1 && token[0].t === 'leer') return 'leer';
  if (token.length === 1 && token[0].t === 'reell') return 'reell';
  throw fehler(CODES.LOESUNGSMENGE_SYMBOL, token.length ? 'unbekannt' : 'eingabe_leer');
}

// ---------------------------------------------------------------- Ergebnis-Varianten ohne Ausnahme

export const pruefeTerm = (latex, variable) => ergebnis(() => ({ term: leseTerm(latex, variable) }));
export const pruefeGleichung = (latex, variable) => ergebnis(() => ({ gleichung: leseGleichung(latex, variable) }));
export const pruefeOperation = (latex, variable) => ergebnis(() => ({ operation: leseOperation(latex, variable) }));
export const pruefeLoesungsmenge = (latex) => ergebnis(() => ({ menge: leseLoesungsmenge(latex) }));

export { Affin };
