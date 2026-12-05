// M4 – Ausgabe exakter Werte als LaTeX nach schulmathematischen Konventionen (Original §14):
// Koeffizient 1 wird nicht geschrieben, −1 nur als Minus, keine Nullsummanden, Bruch mit \frac,
// Dezimalkomma {,}. Für Generator (M3) und Anzeige; die Prüfung arbeitet nie mit diesen Texten.
import { Rational } from '../baukasten/zahlen/rational.js';

/** @param {Rational} r @param {{dezimal?: boolean}} [o] dezimal: endliche Dezimalzahlen mit Komma */
export function zahlZuLatex(r, o = {}) {
  r = Rational.von(r);
  if (r.istGanz()) return r.z.toString();
  if (o.dezimal && r.istEndlicheDezimalzahl()) return r.alsDezimaltext().replace(',', '{,}');
  const a = r.betrag();
  return `${r.vorzeichen < 0 ? '-' : ''}\\frac{${a.z}}{${a.n}}`;
}

/** a·v + b als LaTeX, z. B. 3x-7, -x, \frac{2}{3}x+5, 0 */
export function affinZuLatex(t, variable, o = {}) {
  let s = '';
  if (!t.a.istNull()) {
    if (t.a.gleich(1)) s = variable;
    else if (t.a.gleich(-1)) s = `-${variable}`;
    else s = zahlZuLatex(t.a, o) + variable;
  }
  if (!t.b.istNull()) {
    const z = zahlZuLatex(t.b, o);
    s = s ? s + (t.b.vorzeichen < 0 ? z : `+${z}`) : z;
  }
  return s || '0';
}

export function gleichungZuLatex(gl, variable, o = {}) {
  return `${affinZuLatex(gl.links, variable, o)}=${affinZuLatex(gl.rechts, variable, o)}`;
}

/** Gerundeter Wert mit genau zwei Nachkommastellen als LaTeX, z. B. 0{,}30 (Rundungsregel §8.1) */
export function zweiStellen(r) {
  const [ganz, nach = ''] = zahlZuLatex(Rational.von(r).gerundet(2), { dezimal: true }).split('{,}');
  return `${ganz}{,}${nach.padEnd(2, '0')}`;
}

/**
 * Lösung zum Vorzeigen (1.2.6, Wunsch des Auftraggebers „z = −5/4 = −1,25“): ganze Zahl allein, sonst Bruch
 * und Dezimalzahl; nicht abbrechend auf zwei Stellen gerundet mit ≈. Für Rückmeldung und Arbeitsblatt (1.3.0).
 */
export function loesungZuLatex(variable, w) {
  w = Rational.von(w);
  let s = `${variable}=${zahlZuLatex(w)}`;
  if (!w.istGanz()) s += w.istEndlicheDezimalzahl() ? `=${zahlZuLatex(w, { dezimal: true })}` : `\\approx ${zweiStellen(w)}`;
  return s;
}

/** Lösungsmenge als LaTeX nach Analyse-Ergebnis */
export function loesungsmengeZuLatex(analyse, o = {}) {
  if (analyse.typ === 'unloesbar') return '\\varnothing';
  if (analyse.typ === 'allgemeingueltig') return '\\mathbb{R}';
  return `\\{${zahlZuLatex(analyse.loesung, o)}\\}`;
}
