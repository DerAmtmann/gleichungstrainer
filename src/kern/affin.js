// M4 – Auswertung eines AST zur exakten affinen Normalform a·x + b (a, b rational).
// Linearität wird STRUKTURELL geprüft: Ein Produkt zweier sichtbar variablenhaltiger Faktoren ist
// unzulässig (E06), auch wenn sich der quadratische Anteil wertmäßig aufheben würde (Original §13).
// Divisoren/Nenner mit sichtbarer Variable → E07, Divisor mit Wert 0 → E08.
import { Rational, NULL, EINS } from '../baukasten/zahlen/rational.js';
import { CODES, fehler } from '../baukasten/latex/fehler.js';

/** Affiner Term a·x + b */
export class Affin {
  constructor(a = NULL, b = NULL) { this.a = Rational.von(a); this.b = Rational.von(b); Object.freeze(this); }
  static konstante(b) { return new Affin(NULL, b); }
  plus(o) { return new Affin(this.a.plus(o.a), this.b.plus(o.b)); }
  minus(o) { return new Affin(this.a.minus(o.a), this.b.minus(o.b)); }
  negiert() { return new Affin(this.a.negiert(), this.b.negiert()); }
  malZahl(r) { return new Affin(this.a.mal(r), this.b.mal(r)); }
  durchZahl(r) { return new Affin(this.a.durch(r), this.b.durch(r)); }
  gleich(o) { return this.a.gleich(o.a) && this.b.gleich(o.b); }
  istKonstant() { return this.a.istNull(); }
  /** Wert an einer rationalen Stelle */
  wertBei(x) { return this.a.mal(x).plus(this.b); }
  toString() { return `${this.a}·v + ${this.b}`; }
  toJSON() { return { a: this.a.toJSON(), b: this.b.toJSON() }; }
}

/** Rationaler Wert eines Zahl-Literals (exakt, Dezimalkomma ohne Rundung). */
export function zahlWert(k) {
  return Rational.von(k.nachkomma === null ? k.ganz : `${k.ganz}.${k.nachkomma}`);
}

/**
 * @param {object} k AST-Knoten
 * @returns {{wert: Affin, variabel: boolean}} variabel = Variable sichtbar enthalten
 */
export function werteAus(k) {
  switch (k.art) {
    case 'zahl': return { wert: Affin.konstante(zahlWert(k)), variabel: false };
    case 'variable': return { wert: new Affin(EINS, NULL), variabel: true };
    case 'klammer': return werteAus(k.inhalt);
    case 'vorzeichen': {
      const o = werteAus(k.operand);
      return k.vz < 0 ? { wert: o.wert.negiert(), variabel: o.variabel } : o;
    }
    case 'summe': {
      let wert = new Affin(), variabel = false;
      for (const g of k.glieder) {
        const t = werteAus(g.term);
        wert = g.vz < 0 ? wert.minus(t.wert) : wert.plus(t.wert);
        variabel ||= t.variabel;
      }
      return { wert, variabel };
    }
    case 'produkt': {
      let acc = werteAus(k.faktoren[0].faktor);
      for (const { op, faktor } of k.faktoren.slice(1)) {
        const f = werteAus(faktor);
        acc = (op === 'geteilt' || op === 'schraeg') ? dividiere(acc, f) : multipliziere(acc, f);
      }
      return acc;
    }
    case 'bruch': return dividiere(werteAus(k.zaehler), werteAus(k.nenner));
    default: throw new Error(`Unbekannter Knoten ${k.art}`);
  }
}

function multipliziere(p, q) {
  if (p.variabel && q.variabel) throw fehler(CODES.NICHTLINEAR, 'produkt_variabler_terme');
  const wert = p.variabel ? p.wert.malZahl(q.wert.b) : q.wert.malZahl(p.wert.b);
  return { wert, variabel: p.variabel || q.variabel };
}

function dividiere(p, q) {
  if (q.variabel) throw fehler(CODES.VARIABLER_NENNER, 'divisor_mit_variable');
  if (q.wert.b.istNull()) throw fehler(CODES.DIVISION_DURCH_NULL, 'divisor_null');
  return { wert: p.wert.durchZahl(q.wert.b), variabel: p.variabel };
}
