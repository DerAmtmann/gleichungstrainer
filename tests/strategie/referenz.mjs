// Phase 8 – UNABHÄNGIGE Referenz für Schrittprüfungstests: eigene Bruchrechnung (BigInt-Paare)
// und eigene LaTeX-Ausgabe. Nutzt weder src/kern noch src/strategie (keine Selbstbestätigung).

export function zufall(seed) {
  let s = seed >>> 0;
  const r = () => { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  return { r, int: (a, b) => a + Math.floor(r() * (b - a + 1)), wahl: (l) => l[Math.floor(r() * l.length)] };
}

const ggt = (a, b) => { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while (b) [a, b] = [b, a % b]; return a; };
export const F = (z, n = 1n) => { z = BigInt(z); n = BigInt(n); if (n === 0n) throw new Error('Nenner 0'); if (n < 0n) { z = -z; n = -n; } const g = ggt(z, n) || 1n; return [z / g, n / g]; };
export const fAdd = (p, r) => F(p[0] * r[1] + r[0] * p[1], p[1] * r[1]);
export const fSub = (p, r) => fAdd(p, fNeg(r));
export const fNeg = (p) => [-p[0], p[1]];
export const fMul = (p, r) => F(p[0] * r[0], p[1] * r[1]);
export const fDiv = (p, r) => F(p[0] * r[1], p[1] * r[0]);
export const fGleich = (p, r) => p[0] === r[0] && p[1] === r[1];
export const fNull = (p) => p[0] === 0n;
export const fIst = (p, rat) => rat.z === p[0] && rat.n === p[1];

/** Affine Seite [a, b] = a·v + b */
export const sAdd = (s, t) => [fAdd(s[0], t[0]), fAdd(s[1], t[1])];
export const sMul = (s, k) => [fMul(s[0], k), fMul(s[1], k)];
export const sDiv = (s, k) => [fDiv(s[0], k), fDiv(s[1], k)];
export const sGleich = (s, t) => fGleich(s[0], t[0]) && fGleich(s[1], t[1]);

/** Lösungsmenge der Gleichung L = R: {typ, wert?} */
export function loesung(L, R) {
  const a = fSub(L[0], R[0]), b = fSub(R[1], L[1]);
  if (!fNull(a)) return { typ: 'eindeutig', wert: fDiv(b, a) };
  return fNull(b) ? { typ: 'allgemeingueltig' } : { typ: 'unloesbar' };
}
export const gleicheMenge = (p, r) => p.typ === r.typ && (p.typ !== 'eindeutig' || fGleich(p.wert, r.wert));

/** Betrag einer Zahl als LaTeX (ganz oder \frac{p}{q}) */
function betragLatex(p, w) {
  const z = p[0] < 0n ? -p[0] : p[0];
  if (p[1] === 1n) return String(z);
  return w && w.r() < 0.3 && z < 10n && p[1] < 10n ? `\\frac${z}${p[1]}` : `\\frac{${z}}{${p[1]}}`;
}

/** Summand mit Vorzeichen: {neg, latex (Betrag)} oder null bei 0 */
function summand(koeff, v, w) {
  if (fNull(koeff)) return null;
  const neg = koeff[0] < 0n;
  const b = [neg ? -koeff[0] : koeff[0], koeff[1]];
  if (!v) return { neg, latex: betragLatex(b, w) };
  if (b[0] === 1n && b[1] === 1n) return { neg, latex: v };
  if (b[1] !== 1n && w && w.r() < 0.3) return { neg, latex: `\\frac{${b[0]}${v}}{${b[1]}}` }; // \frac{2x}{3}
  return { neg, latex: betragLatex(b, w) + v };
}

/** Summe von Summanden [{koeff, v|null}] als LaTeX (Nullsummanden entfallen; leer → 0) */
export function summeLatex(teile, w) {
  const s = teile.map((t) => summand(t.koeff, t.v, w)).filter(Boolean);
  if (!s.length) return '0';
  return s.map((t, i) => (t.neg ? '-' : i ? '+' : '') + t.latex).join('');
}

/** Normalform einer Seite, Reihenfolge Variable/Konstante zufällig */
export function seiteLatex(S, v, w) {
  const teile = [{ koeff: S[0], v }, { koeff: S[1], v: null }];
  if (w && w.r() < 0.5) teile.reverse();
  return summeLatex(teile, w);
}

export const zahlLatex = (p, w) => (p[0] < 0n ? '-' : '') + betragLatex(p, w);
