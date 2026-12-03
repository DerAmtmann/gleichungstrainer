// Baukasten für browserbasierte Mathematiktrainer (Vorgabe §24) – öffentliche Schnittstelle.
// Herausgelöst aus dem linearen Gleichungstrainer 1.0.0 ohne Verhaltensänderung.
// Regel: Kein Baukastenmodul importiert etwas außerhalb von src/baukasten/
// (geprüft durch tests/baukasten/abhaengigkeiten.test.mjs).
// Beschreibung und Beispiele: src/baukasten/README.md

// Exakte rationale Arithmetik (ohne DOM, in Node.js lauffähig)
export { Rational, NULL, EINS, q } from './zahlen/rational.js';

// Einlesen von MathLive-LaTeX in einen strukturtreuen Syntaxbaum (ohne DOM)
export { tokenisiere, GRENZEN } from './latex/latex-tokenizer.js';
export { parseAusdruck, enthaeltVariable, zaehleKlammern } from './latex/parser.js';
export { KernFehler, CODES, fehler, ergebnis } from './latex/fehler.js';

// Reproduzierbare Zufallsquelle (ohne DOM)
export { zufallsquelle, neuerSeed } from './zufall/zufall.js';

// MathLive-Eingabe und mathematische Darstellung (Browser)
export {
  ML_VERSION, ladeMathLive, richteEingabefeldEin, sprechtext,
  statischeFormel, statischeGleichung, wert, leere,
} from './eingabe/mathfeld.js';

// Virtuelle Tastatur mit frei wählbarer Belegung (Browser)
export { baueTastatur, Fokusverwalter } from './tastatur/tastatur.js';

// Belohnungen und Animationen des Originals (Browser)
export { BELOHNUNGSFIGUREN, belohnungsHtml, waehleFigur, erstelleBelohnung } from './belohnung/belohnungen.js';

export const BAUKASTEN_VERSION = '1.0.0';
