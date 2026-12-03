// Zentrale Ablaufsteuerung Z (Phase 12, Vorgabe §5 „Zentrale Ablaufsteuerung“).
// Reiner Zustandsautomat ohne DOM und ohne MathLive: verwaltet Level, Aufgabe, Aufgaben-Nummer,
// Lösungszustand, Verlauf (im Lösungsweg), aktives Eingabefeld, Status von Schrittprüfung und
// Lösungsabschluss und löst Rückmeldung und Belohnung aus. Enthält KEINE mathematische Logik:
// Entscheidungen kommen aus Generator (M3), Schrittprüfung (M5) und Abschluss (M8).
//
// verarbeite(zustand, ereignis) → { zustand, effekte }
//   Ereignisse: { typ: 'level', level } | { typ: 'neueAufgabe', vorgabe? }
//               | { typ: 'pruefen', aufgabenNr, operation, gleichung, menge }
//   Effekte:    { art: 'anzeigen' } | { art: 'rueckmeldung', ergebnis|null } | { art: 'leeren', felder }
//               | { art: 'fokus', feld } | { art: 'belohnung', aufgabenNr } | { art: 'belohnungAus' }
// Phasen (Architektur §Zustände): 'schritt' (EDITING_STEP), 'loesungsmenge' (AWAITING_SOLUTION_SET),
// 'geloest' (SOLVED). Prüfen ist synchron; veraltete Ereignisse (andere Aufgaben-Nummer) und Ereignisse
// nach dem Abschluss werden ignoriert (Doppelklick, verspätete Eingaben).
import { erzeugeAufgabe as standardGenerator } from '../generator/generator.js';
import { zufallsquelle, neuerSeed } from '../baukasten/zufall/zufall.js';
import { starteLoesungsweg, versucheSchritt, gibLoesungsmenge } from '../strategie/index.js';

export const LEVEL = Object.freeze([1, 2, 3, 4, 5]);
const PHASE = Object.freeze({ offen: 'schritt', loesungsmenge: 'loesungsmenge', abgeschlossen: 'geloest' });
const FELD = Object.freeze({ schritt: 'operation', loesungsmenge: 'menge', geloest: null });

/**
 * @param {{level?: number, erzeuge?: (level:number)=>object}} [optionen]
 *   erzeuge: Aufgabenquelle (Standard: Generator M3 mit frischem Seed); für Tests ersetzbar
 */
export function erstelleAblauf({ level = 1, erzeuge } = {}) {
  if (!LEVEL.includes(level)) throw new Error(`Unbekanntes Level ${level}`);
  return Object.freeze({
    level, aufgabenNr: 0, aufgabe: null, weg: null, phase: 'leer', aktivesFeld: null,
    rueckmeldung: null, belohnt: false, belohnungen: 0, // belohnungen: Anzahl in der aktuellen Aufgabe (0 oder 1)
    erzeuge: erzeuge ?? ((l) => standardGenerator(l, zufallsquelle(neuerSeed()))),
  });
}

function neu(z, vorgabe, level = z.level) {
  const aufgabe = vorgabe ?? z.erzeuge(level);
  const weg = starteLoesungsweg(aufgabe);
  const zustand = Object.freeze({
    ...z, level, aufgabe, weg, aufgabenNr: z.aufgabenNr + 1, phase: PHASE[weg.zustand], belohnungen: 0,
    aktivesFeld: FELD[PHASE[weg.zustand]], rueckmeldung: null, belohnt: false,
  });
  return { zustand, effekte: [{ art: 'belohnungAus' }, { art: 'rueckmeldung', ergebnis: null }, { art: 'leeren', felder: ['operation', 'gleichung', 'menge'] }, { art: 'anzeigen' }, { art: 'fokus', feld: zustand.aktivesFeld }] };
}

function pruefe(z, e) {
  if (e.aufgabenNr !== z.aufgabenNr || z.phase === 'geloest' || z.phase === 'leer') return { zustand: z, effekte: [] };
  const op = String(e.operation ?? ''), gl = String(e.gleichung ?? ''), menge = String(e.menge ?? '');
  // Lösungsmenge: nur wenn kein weiterer Umformungsschritt eingegeben wurde (Phase 9)
  const r = z.phase === 'loesungsmenge' && !op.trim() && !gl.trim()
    ? gibLoesungsmenge(z.weg, menge)
    : versucheSchritt(z.weg, op, gl);
  const phase = PHASE[r.weg.zustand];
  const fortschritt = r.weg !== z.weg;
  const belohnen = r.ergebnis.belohnung === true && !z.belohnt;
  const aktivesFeld = fortschritt ? FELD[phase]
    : ({ operation: 'operation', gleichung: 'gleichung', loesungsmenge: 'menge' }[r.ergebnis.feld] ?? z.aktivesFeld);
  const zustand = Object.freeze({
    ...z, weg: r.weg, phase, aktivesFeld: phase === 'geloest' ? null : aktivesFeld, rueckmeldung: r.ergebnis,
    belohnt: z.belohnt || belohnen, belohnungen: z.belohnungen + (belohnen ? 1 : 0),
  });
  const effekte = [{ art: 'rueckmeldung', ergebnis: r.ergebnis }];
  if (fortschritt) effekte.push({ art: 'leeren', felder: ['operation', 'gleichung'] }, { art: 'anzeigen' });
  if (zustand.aktivesFeld) effekte.push({ art: 'fokus', feld: zustand.aktivesFeld });
  if (belohnen) effekte.push({ art: 'belohnung', aufgabenNr: z.aufgabenNr });
  return { zustand, effekte };
}

/** Verarbeitet ein Ereignis; der übergebene Zustand bleibt unverändert. */
export function verarbeite(z, e) {
  switch (e?.typ) {
    case 'level':
      if (!LEVEL.includes(e.level)) throw new Error(`Unbekanntes Level ${e.level}`);
      return neu(z, null, e.level);   // Levelwechsel startet einen neuen Aufgabenzyklus
    case 'neueAufgabe':
      return neu(z, e.vorgabe ?? null);
    case 'pruefen':
      return pruefe(z, e);
    default:
      throw new Error(`Unbekanntes Ereignis ${e?.typ}`);
  }
}

export const ABLAUF_VERSION = '0.9.0-entwurf';
