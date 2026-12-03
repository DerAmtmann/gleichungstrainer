// M4 Mathematischer Kern – gemeinsamer Kern für alle Level. Unabhängig von DOM und MathLive,
// in Node.js ohne Oberfläche testbar (Original §5 Modul 4).
export { Rational, NULL, EINS, q } from '../baukasten/zahlen/rational.js';
export { KernFehler, CODES, ergebnis } from '../baukasten/latex/fehler.js';
export { tokenisiere, GRENZEN } from '../baukasten/latex/latex-tokenizer.js';
export { parseAusdruck, enthaeltVariable, zaehleKlammern } from '../baukasten/latex/parser.js';
export { Affin, werteAus, zahlWert } from './affin.js';
export {
  VARIABLEN, leseTerm, leseGleichung, leseOperation, leseLoesungsmenge,
  pruefeTerm, pruefeGleichung, pruefeOperation, pruefeLoesungsmenge,
  analysiere, gleicheLoesungsmenge, vergleicheSeiten, werte, aussage, wendeAn,
} from './gleichung.js';
export { zahlZuLatex, affinZuLatex, gleichungZuLatex, loesungsmengeZuLatex } from './format.js';
export const KERN_VERSION = '0.3.0-entwurf';
