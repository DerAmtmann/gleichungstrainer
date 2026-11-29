// M4 Mathematischer Kern – exakte rationale Zahlen (BigInt).
// Unveränderliche Werte, stets gekürzt, Nenner positiv. Kein Gleitkomma.

function ggT(a, b) {
  a = a < 0n ? -a : a;
  b = b < 0n ? -b : b;
  while (b) [a, b] = [b, a % b];
  return a;
}

function alsBigInt(w) {
  if (typeof w === 'bigint') return w;
  if (typeof w === 'number') {
    if (!Number.isSafeInteger(w)) throw new RangeError(`Keine sichere ganze Zahl: ${w}`);
    return BigInt(w);
  }
  if (typeof w === 'string' && /^[+-]?\d+$/.test(w)) return BigInt(w);
  throw new TypeError(`Keine ganze Zahl: ${String(w)}`);
}

export class Rational {
  /** @param {bigint|number|string} zaehler @param {bigint|number|string} [nenner] */
  constructor(zaehler, nenner = 1n) {
    let z = alsBigInt(zaehler);
    let n = alsBigInt(nenner);
    if (n === 0n) throw new RangeError('Nenner null');
    if (n < 0n) { z = -z; n = -n; }
    const g = ggT(z, n) || 1n;
    this.z = z / g;
    this.n = n / g;
    Object.freeze(this);
  }

  /** Ganze Zahl, Bruch "p/q" oder Dezimalzahl mit Punkt oder Komma, z. B. "-2,5". */
  static von(w) {
    if (w instanceof Rational) return w;
    if (typeof w === 'string') {
      const s = w.trim().replace('−', '-');
      let m = s.match(/^([+-]?\d+)\/([+-]?\d+)$/);
      if (m) return new Rational(m[1], m[2]);
      m = s.match(/^([+-]?)(\d+)(?:[.,](\d+))?$/);
      if (m) {
        const nachkomma = m[3] ?? '';
        const z = BigInt(m[2] + nachkomma) * (m[1] === '-' ? -1n : 1n);
        return new Rational(z, 10n ** BigInt(nachkomma.length));
      }
      throw new TypeError(`Keine rationale Zahl: ${w}`);
    }
    return new Rational(w, 1n);
  }

  plus(r) { r = Rational.von(r); return new Rational(this.z * r.n + r.z * this.n, this.n * r.n); }
  minus(r) { r = Rational.von(r); return new Rational(this.z * r.n - r.z * this.n, this.n * r.n); }
  mal(r) { r = Rational.von(r); return new Rational(this.z * r.z, this.n * r.n); }
  durch(r) {
    r = Rational.von(r);
    if (r.z === 0n) throw new RangeError('Division durch null');
    return new Rational(this.z * r.n, this.n * r.z);
  }
  negiert() { return new Rational(-this.z, this.n); }
  betrag() { return this.z < 0n ? this.negiert() : this; }
  kehrwert() { return new Rational(1n, 1n).durch(this); }

  gleich(r) { r = Rational.von(r); return this.z === r.z && this.n === r.n; }
  /** -1, 0 oder 1 */
  vergleiche(r) { r = Rational.von(r); const d = this.z * r.n - r.z * this.n; return d < 0n ? -1 : d > 0n ? 1 : 0; }
  get vorzeichen() { return this.z < 0n ? -1 : this.z > 0n ? 1 : 0; }
  istNull() { return this.z === 0n; }
  istGanz() { return this.n === 1n; }

  /** Endliche Dezimaldarstellung möglich ⇔ Nenner hat nur die Primfaktoren 2 und 5. */
  istEndlicheDezimalzahl() {
    let n = this.n;
    while (n % 2n === 0n) n /= 2n;
    while (n % 5n === 0n) n /= 5n;
    return n === 1n;
  }

  /** Anzahl Nachkommastellen der endlichen Dezimaldarstellung (sonst null). */
  nachkommastellen() {
    if (!this.istEndlicheDezimalzahl()) return null;
    let k = 0n; // kleinstes k mit n | 10^k
    while ((10n ** k) % this.n !== 0n) k++;
    return Number(k);
  }

  /**
   * Rundung auf `stellen` Nachkommastellen, kaufmännisch (Halbwerte vom Nullpunkt weg):
   * 0,125 → 0,13; −0,125 → −0,13 (Regression aus der Bestandsaufnahme: Math.round rundete −0,125 zu −0,12).
   */
  gerundet(stellen = 2) {
    const f = 10n ** BigInt(stellen);
    const z = this.betrag().z * f;
    let q = z / this.n;
    const rest = z % this.n;
    if (rest * 2n >= this.n) q += 1n;
    return new Rational(this.z < 0n ? -q : q, f);
  }

  /** Dezimaltext mit deutschem Komma, nur für endliche Dezimalzahlen, z. B. "-2,75". */
  alsDezimaltext() {
    const k = this.nachkommastellen();
    if (k === null) throw new RangeError(`${this} ist keine endliche Dezimalzahl`);
    const f = 10n ** BigInt(k);
    const a = this.betrag();
    const ganz = (a.z * f) / a.n;
    let s = ganz.toString();
    if (k > 0) {
      s = s.padStart(k + 1, '0');
      s = `${s.slice(0, -k)},${s.slice(-k)}`;
    }
    return (this.z < 0n ? '-' : '') + s;
  }

  toString() { return this.n === 1n ? this.z.toString() : `${this.z}/${this.n}`; }
  /** JSON als Dezimalstrings (Zähler/Nenner), verlustfrei. */
  toJSON() { return { zaehler: this.z.toString(), nenner: this.n.toString() }; }
}

export const NULL = new Rational(0n);
export const EINS = new Rational(1n);
export const q = (z, n = 1) => new Rational(z, n);
