// M5 – Lösungsverlauf als unveränderlicher Zustand (Original §16, §17, §18, §23), mit Abschluss über M8.
// Akzeptierte Schritte können durch spätere Eingaben nicht verändert werden; ein abgelehnter Schritt
// lässt Verlauf und aktuelle Gleichung unverändert, der Schüler kann korrigieren und fortfahren.
//
// Zustand: 'offen' → ('loesungsmenge' bei sichtbar variablenfreier Aussage) → 'abgeschlossen'.
// Die Belohnung (belohnung: true) wird genau EINMAL gemeldet: beim Übergang nach 'abgeschlossen'
// (P03/P04 bei eindeutiger Lösung, P05/P06 nach richtiger Lösungsmenge). Nie für Zwischenschritte.
import { leseGleichung } from '../kern/index.js';
import { bewerteEndform, pruefeLoesungsmengeZu } from '../abschluss/index.js';
import { pruefeSchritt } from './schritt.js';

const friere = (o) => Object.freeze(o);

function zustandAus(endform) {
  if (endform.status === 'geloest') return 'abgeschlossen';
  if (endform.status === 'loesungsmenge') return 'loesungsmenge';
  return 'offen';
}

/**
 * @param {{latex: string, variable: 'x'|'y'|'z'}} aufgabe z. B. Ausgabe von erzeugeAufgabe (M3)
 */
export function starteLoesungsweg(aufgabe) {
  const gleichung = leseGleichung(aufgabe.latex, aufgabe.variable);
  return friere({
    variable: aufgabe.variable,
    zustand: 'offen',
    loesungsmenge: null,
    schritte: friere([friere({ latex: aufgabe.latex, anzeige: aufgabe.latex, gleichung, operation: null, ungefaehr: false })]),
  });
}

/** Aktuelle (letzte akzeptierte) Gleichung */
export const aktuelleGleichung = (weg) => weg.schritte[weg.schritte.length - 1].gleichung;

const ABGESCHLOSSEN = { ok: false, code: 'F01', detail: 'aufgabe_abgeschlossen', feld: 'gleichung' };

/**
 * Prüft einen Schritt und übernimmt ihn nur bei Erfolg.
 * ergebnis.code: P01/P02 bzw. Hinweis B05/B06/L01/L02 (Schritt richtig, Aufgabe offen) bzw. P03/P04
 * (gelöst); ergebnis.schrittCode: P01/P02/P04; ergebnis.abschluss: Bewertung der Endform.
 * @returns {{ergebnis: object, weg: object}} weg: neuer Zustand (bei Ablehnung derselbe Zustand)
 */
export function versucheSchritt(weg, operationLatex, folgeLatex) {
  if (weg.zustand === 'abgeschlossen') return { ergebnis: ABGESCHLOSSEN, weg };
  const schritt = pruefeSchritt({ vorher: aktuelleGleichung(weg), operation: operationLatex, folge: folgeLatex, variable: weg.variable });
  if (!schritt.ok) return { ergebnis: schritt, weg };

  const ungefaehr = schritt.code === 'P04';
  const abschluss = ungefaehr
    ? { status: 'geloest', code: 'P04', wert: schritt.gleichung.analyse.loesung, form: 'gerundet' }
    : bewerteEndform(schritt.gleichung);
  const zustand = zustandAus(abschluss);
  const code = abschluss.status === 'geloest' ? abschluss.code : abschluss.code ?? schritt.code;
  const ergebnis = friere({ ...schritt, code, schrittCode: schritt.code, abschluss, belohnung: zustand === 'abgeschlossen' });
  // Anzeige: gerundete Eingabe mit ≈ (keine Äquivalenz zu einer nur näherungsweisen Aussage)
  const anzeige = ungefaehr ? folgeLatex.replace('=', '\\approx ') : folgeLatex;
  const schritte = [...weg.schritte, friere({
    latex: folgeLatex, anzeige, gleichung: schritt.gleichung, ungefaehr,
    operation: friere({ latex: operationLatex, art: schritt.art }),
  })];
  return { ergebnis, weg: friere({ variable: weg.variable, zustand, loesungsmenge: null, schritte: friere(schritte) }) };
}

/**
 * Lösungsmenge (Feld D) angeben – nur nach Erreichen einer variablenfreien Aussage (§18.3).
 * Falsche Angabe (L04) kann korrigiert werden; die Belohnung folgt erst der richtigen Menge.
 */
export function gibLoesungsmenge(weg, latex) {
  if (weg.zustand === 'abgeschlossen') return { ergebnis: ABGESCHLOSSEN, weg };
  const r = pruefeLoesungsmengeZu(aktuelleGleichung(weg), latex);
  if (!r.ok) return { ergebnis: friere({ ...r, feld: 'loesungsmenge' }), weg };
  return {
    ergebnis: friere({ ...r, belohnung: true }),
    weg: friere({ ...weg, zustand: 'abgeschlossen', loesungsmenge: r.code === 'P05' ? 'leer' : 'reell' }),
  };
}
