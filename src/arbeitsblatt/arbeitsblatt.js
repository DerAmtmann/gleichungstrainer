// Arbeitsblatt (1.3.0, Wunsch des Auftraggebers 2026-12-05): 20 Gleichungen eines Levels mit Lösungen zum
// Ausdrucken. Reine Daten ohne DOM – Aufgaben kommen aus demselben Generator (M3) wie im Trainer,
// die Lösungen aus dem Generator und in derselben Form wie die Rückmeldung (Kern, loesungZuLatex).
// Die Druckansicht baut die Oberfläche (src/oberflaeche/druckblatt.js).
import { erzeugeAufgaben } from '../generator/generator.js';
import { loesungZuLatex } from '../kern/index.js';
import { neuerSeed } from '../baukasten/zufall/zufall.js';

export const ANZAHL = 20;
/** Aufgabenmarke (a) … (t) */
export const marke = (i) => String.fromCharCode(97 + i);

/** Lösung als LaTeX; Gleichungen ohne bzw. mit allen Lösungen als Lösungsmenge wie im Trainer (𝕃 = ∅ / ℝ) */
export function loesungstext(aufgabe) {
  const l = aufgabe.loesung;
  if (l.typ === 'unloesbar') return '\\mathbb{L}=\\varnothing';
  if (l.typ === 'allgemeingueltig') return '\\mathbb{L}=\\mathbb{R}';
  return loesungZuLatex(aufgabe.variable, l.wert);
}

/**
 * @param {1|2|3|4|5} level
 * @param {{anzahl?: number, seed?: number}} [o] gleicher Seed → gleiches Blatt
 */
export function erstelleArbeitsblatt(level, { anzahl = ANZAHL, seed = neuerSeed() } = {}) {
  const aufgaben = erzeugeAufgaben(level, anzahl, seed).map((a, i) => ({
    marke: marke(i), latex: a.latex, variable: a.variable, loesung: loesungstext(a),
  }));
  return { level, seed, aufgaben };
}
