// M5 – Lösungsstrategie und Schrittprüfung (Original §5 Modul 5, §15, §15.1–15.3; Phase 8).
// Gemeinsam für alle fünf Level. Prüft einen Schritt aus aktueller Gleichung, Operation (Feld A)
// und Folgegleichung (Feld B) – ausschließlich über den exakten Kern M4, ohne DOM und MathLive.
//
// Annahme (entscheidet allein; die Diagnose läuft erst NACH einer Ablehnung):
//   Äquivalenzumformung: Folgegleichung ist seitenweise wertgleich zu „Operation auf beide Seiten“,
//     direkt oder mit vertauschten Seiten (bewährte Referenzlogik `sameEquationEitherOrder`).
//     Gleiche Lösungsmenge allein genügt NIE (§15.1).
//   Termumformung T: jede Seite behält ihren Wert (direkt oder vertauscht) und die Gleichung ist
//     strukturell verändert; ein reiner Seitenwechsel ist eine zulässige Termumformung (Entwurf).
//   Keine Veränderung: strukturell identische Folgegleichung oder neutrale Operation +0, ·1, ÷1 → O04.
//
// Prüfreihenfolge: E01/E02 (Felder leer) → Operation lesen (O03, E03–E10) → Folgegleichung lesen
// (E03–E08) → O04 → Annahme → Rundungsausnahme (M8, nur Äquivalenzumformung) → Diagnose.
// Gerundete Werte werden sonst nie angenommen; insbesondere ist T kein Rundungsschlupfloch.
import { leseGleichung, leseOperation, wendeAn, zahlZuLatex, CODES, KernFehler } from '../kern/index.js';
import { rundungsausnahme } from '../abschluss/index.js';
import { diagnoseAequivalenz, diagnoseTermumformung } from './diagnose.js';

const leer = (s) => !String(s ?? '').replace(/\\[,;:! ]|\\quad|\\qquad|\s|\{\}/g, '').length;

/** Strukturschlüssel einer Seite (sichtbare Form inkl. Reihenfolge, Klammern, Schreibweise). */
const schluessel = (ast) => JSON.stringify(ast);

function fehlerAus(e, feld) {
  if (e instanceof KernFehler) return { ok: false, code: e.code, detail: e.detail, info: e.info, feld };
  throw e;
}

function istNeutral(op) {
  switch (op.art) {
    case 'addition': return op.summand.a.istNull() && op.summand.b.istNull();
    case 'multiplikation': return op.faktor.gleich(1);
    case 'division': return op.divisor.gleich(1);
    default: return false;
  }
}

const werteGl = (g) => ({ links: g.links.wert, rechts: g.rechts.wert });

/**
 * Prüft einen Schritt.
 * @param {{vorher: object|string, operation: string, folge: string, variable: 'x'|'y'|'z'}} e
 *   vorher: gelesene Gleichung (leseGleichung) oder deren LaTeX
 * @returns {{ok:true, code:'P01'|'P02', art, operation, gleichung, vertauscht:boolean, nurSeitenwechsel:boolean}
 *         | {ok:false, code, detail, info?, feld:'operation'|'gleichung'}}
 */
export function pruefeSchritt({ vorher, operation, folge, variable }) {
  const alt = typeof vorher === 'string' ? leseGleichung(vorher, variable) : vorher;
  if (leer(operation)) return { ok: false, code: CODES.OPERATION_FEHLT, detail: 'operation_leer', feld: 'operation' };

  let op;
  try { op = leseOperation(operation, variable); } catch (e) { return fehlerAus(e, 'operation'); }
  if (leer(folge)) return { ok: false, code: CODES.GLEICHUNG_FEHLT, detail: 'gleichung_leer', feld: 'gleichung' };

  let neu;
  try { neu = leseGleichung(folge, variable); } catch (e) { return fehlerAus(e, 'gleichung'); }

  const sL = schluessel(neu.links.ast), sR = schluessel(neu.rechts.ast);
  const aL = schluessel(alt.links.ast), aR = schluessel(alt.rechts.ast);
  if (sL === aL && sR === aR) return { ok: false, code: 'O04', detail: 'unveraendert', feld: 'gleichung' };
  const N = werteGl(neu);
  const soll = op.art === 'termumformung' ? werteGl(alt) : wendeAn(werteGl(alt), op);
  const direkt = N.links.gleich(soll.links) && N.rechts.gleich(soll.rechts);
  const vertauscht = N.links.gleich(soll.rechts) && N.rechts.gleich(soll.links);

  // Neutrale Operation: +0 bleibt immer O04. ·1 und ÷1 sind dagegen der übliche Schulschritt, um den
  // Faktor 1 zu entfernen (−7=1x  | :1  →  −7=x). Ist die Folgegleichung sichtbar verändert und
  // wertgleich, wird der Schritt angenommen (Fehlerbericht des Auftraggebers 2026-12-04, Version 1.2.1).
  if (istNeutral(op)) {
    const multiplikativ = op.art === 'multiplikation' || op.art === 'division';
    if (!(multiplikativ && (direkt || vertauscht))) return { ok: false, code: 'O04', detail: 'neutrale_operation', feld: 'operation' };
  }

  if (direkt || vertauscht) {
    return {
      ok: true,
      code: op.art === 'termumformung' ? 'P02' : 'P01',
      art: op.art,
      operation: op,
      gleichung: neu,
      vertauscht: !direkt,
      nurSeitenwechsel: op.art === 'termumformung' && sL === aR && sR === aL,
    };
  }

  if (op.art !== 'termumformung') {
    const r = rundungsausnahme(soll, neu);
    if (r?.code === 'P04') {
      // Exakter Wert wird gespeichert, die gerundete Eingabe nur zur Anzeige (danach ≈ statt =).
      const xLinks = neu.links.ast.art === 'variable';
      const exaktLatex = xLinks ? `${variable}=${zahlZuLatex(r.exakt)}` : `${zahlZuLatex(r.exakt)}=${variable}`;
      return {
        ok: true, code: 'P04', art: op.art, operation: op, gleichung: leseGleichung(exaktLatex, variable),
        vertauscht: xLinks !== (soll.links.a.gleich(1) && soll.links.b.istNull()),
        nurSeitenwechsel: false, gerundet: { exakt: r.exakt, wert: r.gerundet, eingabe: neu },
      };
    }
    if (r?.code === 'Z03') return { ok: false, code: 'Z03', detail: 'falsch_gerundet', feld: 'gleichung' };
  }
  const d = op.art === 'termumformung' ? diagnoseTermumformung(alt, neu) : diagnoseAequivalenz(alt, op, neu);
  return { ok: false, code: d.code, detail: d.detail, feld: 'gleichung' };
}
