// M5 – Lösungsverlauf als unveränderlicher Zustand (Original §16, §23):
// Akzeptierte Schritte können durch spätere Eingaben nicht verändert werden; ein abgelehnter Schritt
// lässt Verlauf und aktuelle Gleichung unverändert, der Schüler kann korrigieren und fortfahren.
import { leseGleichung } from '../kern/index.js';
import { pruefeSchritt } from './schritt.js';

const friere = (o) => Object.freeze(o);

/**
 * @param {{latex: string, variable: 'x'|'y'|'z'}} aufgabe z. B. Ausgabe von erzeugeAufgabe (M3)
 */
export function starteLoesungsweg(aufgabe) {
  const gleichung = leseGleichung(aufgabe.latex, aufgabe.variable);
  return friere({
    variable: aufgabe.variable,
    schritte: friere([friere({ latex: aufgabe.latex, gleichung, operation: null })]),
  });
}

/** Aktuelle (letzte akzeptierte) Gleichung */
export const aktuelleGleichung = (weg) => weg.schritte[weg.schritte.length - 1].gleichung;

/**
 * Prüft einen Schritt und übernimmt ihn nur bei Erfolg.
 * @returns {{ergebnis: object, weg: object}} weg: neuer Zustand (bei Ablehnung derselbe Zustand)
 */
export function versucheSchritt(weg, operationLatex, folgeLatex) {
  const ergebnis = pruefeSchritt({ vorher: aktuelleGleichung(weg), operation: operationLatex, folge: folgeLatex, variable: weg.variable });
  if (!ergebnis.ok) return { ergebnis, weg };
  const schritte = [...weg.schritte, friere({ latex: folgeLatex, gleichung: ergebnis.gleichung, operation: friere({ latex: operationLatex, art: ergebnis.art }) })];
  return { ergebnis, weg: friere({ variable: weg.variable, schritte: friere(schritte) }) };
}
