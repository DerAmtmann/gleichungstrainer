// M4 – struktureller Parser: Token → AST. Die sichtbare Struktur (Klammern, Brüche, Vorzeichen,
// Summanden, Reihenfolge, Dezimalschreibweise) bleibt erhalten; ausgewertet wird erst vom jeweiligen Trainer (linear: src/kern/affin.js).
//
// AST-Knoten (art):
//   zahl      {ganz:'12', nachkomma:'5'|null}            – Literal wie eingegeben (12,5)
//   variable  {name:'x'}
//   klammer   {form:'('|'[', inhalt}                     – sichtbare Klammer
//   bruch     {zaehler, nenner}                          – \frac (horizontaler Bruchstrich)
//   vorzeichen{vz:1|-1, operand}                         – Vorzeichen innerhalb eines Produkts, z. B. 3·−2
//   produkt   {faktoren:[{op:null|'mal'|'implizit'|'geteilt'|'schraeg', faktor}]}  – links assoziativ
//   summe     {glieder:[{vz:1|-1, explizit:boolean, term}]} – explizit: Vorzeichen sichtbar geschrieben
// Unsichtbare TeX-Gruppen {…} werden nicht als Knoten abgebildet.
import { CODES, fehler } from './fehler.js';

const startetPrimaer = (t) => t && (t.t === 'zahl' || t.t === 'buchstabe' || t.t === 'auf' || t.t === 'gruppe' || t.t === 'bruch');

/** @param {Array<object>} token  @returns {object} AST */
export function parseAusdruck(token) {
  const l = new Leser(token);
  if (!token.length) throw fehler(CODES.UNVOLLSTAENDIG, 'ausdruck_leer');
  const knoten = l.summe();
  if (l.p < token.length) {
    const t = token[l.p];
    throw fehler(CODES.UNVOLLSTAENDIG, t.t === 'zu' ? 'klammer_ueberzaehlig' : 'unerwartetes_zeichen', { token: t.t });
  }
  return knoten;
}

class Leser {
  constructor(t) { this.t = t; this.p = 0; }
  get akt() { return this.t[this.p]; }

  summe() {
    const glieder = [];
    let erstes = true;
    for (;;) {
      let vz = 1, explizit = false;
      const t = this.akt;
      if (t?.t === 'op' && (t.v === '+' || t.v === '-')) {
        vz = t.v === '-' ? -1 : 1; explizit = true; this.p++;
      } else if (!erstes) break;
      glieder.push({ vz, explizit, term: this.term() });
      erstes = false;
      const n = this.akt;
      if (!(n?.t === 'op' && (n.v === '+' || n.v === '-'))) break;
    }
    if (glieder.length === 1 && !glieder[0].explizit) return glieder[0].term;
    return { art: 'summe', glieder };
  }

  term() {
    const faktoren = [{ op: null, faktor: this.vorzeichenFaktor() }];
    for (;;) {
      const t = this.akt;
      if (t?.t === 'op' && (t.v === 'mal' || t.v === 'geteilt' || t.v === 'schraeg')) {
        this.p++;
        faktoren.push({ op: t.v, faktor: this.vorzeichenFaktor() });
      } else if (startetPrimaer(t)) {
        let vorher = faktoren[faktoren.length - 1].faktor;
        while (vorher.art === 'vorzeichen') vorher = vorher.operand;
        // 2\frac12 wäre als Produkt 2·½ = 1 zu lesen, Schüler meinen aber meist die gemischte Zahl 2½.
        // Diese Mehrdeutigkeit wird nicht still aufgelöst; gemischte Zahlen entfallen (Entscheidung des Auftraggebers 2026-12-04).
        if (t.t === 'bruch' && vorher.art === 'zahl') {
          throw fehler(CODES.UNVOLLSTAENDIG, 'gemischte_zahl_mehrdeutig');
        }
        faktoren.push({ op: 'implizit', faktor: this.primaer() });
      } else break;
    }
    return faktoren.length === 1 ? faktoren[0].faktor : { art: 'produkt', faktoren };
  }

  vorzeichenFaktor() {
    const t = this.akt;
    if (t?.t === 'op' && (t.v === '+' || t.v === '-')) {
      this.p++;
      return { art: 'vorzeichen', vz: t.v === '-' ? -1 : 1, operand: this.vorzeichenFaktor() };
    }
    return this.primaer();
  }

  primaer() {
    const t = this.akt;
    if (!t) throw fehler(CODES.UNVOLLSTAENDIG, 'operand_fehlt');
    let knoten;
    switch (t.t) {
      case 'zahl': this.p++; knoten = { art: 'zahl', ganz: t.ganz, nachkomma: t.nachkomma }; break;
      case 'buchstabe': this.p++; knoten = { art: 'variable', name: t.v }; break;
      case 'auf': {
        this.p++;
        if (this.akt?.t === 'zu') throw fehler(CODES.UNVOLLSTAENDIG, 'klammer_leer');
        const inhalt = this.summe();
        const z = this.akt;
        if (!z || z.t !== 'zu') throw fehler(CODES.UNVOLLSTAENDIG, 'klammer_offen');
        if ((t.v === '(') !== (z.v === ')')) throw fehler(CODES.UNVOLLSTAENDIG, 'klammer_ungleich');
        this.p++;
        knoten = { art: 'klammer', form: t.v, inhalt };
        break;
      }
      case 'gruppe': this.p++; knoten = parseAusdruck(t.inhalt); break;
      case 'bruch': {
        this.p++;
        if (!t.zaehler.length || !t.nenner.length) throw fehler(CODES.UNVOLLSTAENDIG, 'bruch_leer');
        knoten = { art: 'bruch', zaehler: parseAusdruck(t.zaehler), nenner: parseAusdruck(t.nenner) };
        break;
      }
      case 'zu': throw fehler(CODES.UNVOLLSTAENDIG, 'operand_fehlt');
      default: throw fehler(CODES.UNVOLLSTAENDIG, 'operand_fehlt', { token: t.t });
    }
    if (this.akt?.t === 'hoch') throw fehler(CODES.NICHTLINEAR, 'potenz');
    return knoten;
  }
}

/** true, wenn der Teilbaum die Variable sichtbar enthält (strukturelle, nicht wertmäßige Aussage). */
export function enthaeltVariable(k) {
  switch (k.art) {
    case 'variable': return true;
    case 'zahl': return false;
    case 'klammer': return enthaeltVariable(k.inhalt);
    case 'vorzeichen': return enthaeltVariable(k.operand);
    case 'bruch': return enthaeltVariable(k.zaehler) || enthaeltVariable(k.nenner);
    case 'produkt': return k.faktoren.some((f) => enthaeltVariable(f.faktor));
    case 'summe': return k.glieder.some((g) => enthaeltVariable(g.term));
    default: throw new Error(`Unbekannter Knoten ${k.art}`);
  }
}

/** Anzahl sichtbarer runder/eckiger Klammern im Teilbaum. */
export function zaehleKlammern(k) {
  switch (k.art) {
    case 'variable': case 'zahl': return 0;
    case 'klammer': return 1 + zaehleKlammern(k.inhalt);
    case 'vorzeichen': return zaehleKlammern(k.operand);
    case 'bruch': return zaehleKlammern(k.zaehler) + zaehleKlammern(k.nenner);
    case 'produkt': return k.faktoren.reduce((s, f) => s + zaehleKlammern(f.faktor), 0);
    case 'summe': return k.glieder.reduce((s, g) => s + zaehleKlammern(g.term), 0);
    default: throw new Error(`Unbekannter Knoten ${k.art}`);
  }
}
