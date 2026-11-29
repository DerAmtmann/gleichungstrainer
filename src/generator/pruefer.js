// M3 – unabhängige Prüfung einer erzeugten Aufgabe (Original §19.1, §28).
// Grundlage ist AUSSCHLIESSLICH das ausgegebene LaTeX: Es wird mit dem mathematischen Kern (M4) gelesen;
// Struktur, Zahlenbereiche, Klammertypen, Linearität, Lösungstyp und Lösungswert werden aus dem AST bzw.
// der exakten Normalform neu bestimmt – nicht aus den internen Konstruktionsdaten des Generators.
import { KONFIG } from '../konfiguration.js';
import { leseGleichung } from '../kern/index.js';

const K = KONFIG;

function ganzzahl(k) {
  // sichtbare ganze Zahl ohne Dezimalkomma und ohne führende Null
  if (k.art !== 'zahl' || k.nachkomma !== null || !/^[1-9]\d*$/.test(k.ganz)) return null;
  return Number(k.ganz);
}

/** Summand → {art:'variable'|'konstante', wert} oder {art:'klammer', faktor, innen, variableZuerst} oder null */
function summand(term, vz, innen = false) {
  if (term.art === 'variable') return { art: 'variable', wert: vz };
  if (term.art === 'zahl') { const z = ganzzahl(term); return z === null ? null : { art: 'konstante', wert: vz * z }; }
  if (term.art === 'produkt' && term.faktoren.length === 2 && term.faktoren[1].op === 'implizit') {
    const z = ganzzahl(term.faktoren[0].faktor), f = term.faktoren[1].faktor;
    if (z === null || z < 2) return null; // Koeffizient/Faktor 1 wird nicht geschrieben (§14)
    if (f.art === 'variable') return { art: 'variable', wert: vz * z };
    if (f.art === 'klammer' && !innen) return klammer(f, vz * z);
    return null;
  }
  if (term.art === 'klammer' && !innen) return klammer(term, vz);
  return null;
}

function klammer(k, faktor) {
  if (k.form !== '(' || k.inhalt.art !== 'summe' || k.inhalt.glieder.length !== 2) return { art: 'klammer', faktor, ungueltig: 'inhalt' };
  const [g1, g2] = k.inhalt.glieder;
  if (g1.explizit && g1.vz > 0) return { art: 'klammer', faktor, ungueltig: 'fuehrendes_plus_innen' };
  const t = [summand(g1.term, g1.vz, true), summand(g2.term, g2.vz, true)];
  const v = t.find((x) => x?.art === 'variable'), c = t.find((x) => x?.art === 'konstante');
  if (!v || !c) return { art: 'klammer', faktor, ungueltig: 'innen_nicht_variable_und_konstante' };
  return { art: 'klammer', faktor, innen: { a: v.wert, b: c.wert }, variableZuerst: t[0] === v };
}

const klammertyp = (f) => (f >= 2 ? 'A' : f <= -2 ? 'B' : f === -1 ? 'C' : f === 1 ? 'D' : '?');

function zerlegeSeite(ast, fehler, name) {
  const glieder = ast.art === 'summe' ? ast.glieder : [{ vz: 1, explizit: false, term: ast }];
  if (glieder[0].explizit && glieder[0].vz > 0) fehler.push(`${name}: führendes Pluszeichen`);
  const summanden = glieder.map((g, i) => {
    const s = summand(g.term, g.vz);
    if (!s) fehler.push(`${name}: Summand ${i + 1} entspricht keiner zulässigen Form`);
    else if (s.ungueltig) fehler.push(`${name}: Klammer ${i + 1} ungültig (${s.ungueltig})`);
    return s;
  }).filter(Boolean);
  const n = summanden.length;
  const lage = (i) => (n === 1 ? 'allein' : i === 0 ? 'anfang' : i === n - 1 ? 'ende' : 'mitte');
  return {
    summanden: n,
    variablen: summanden.filter((s) => s.art === 'variable').map((s) => s.wert),
    konstanten: summanden.filter((s) => s.art === 'konstante').map((s) => s.wert),
    klammern: summanden.map((s, i) => (s.art === 'klammer' && !s.ungueltig ? { typ: klammertyp(s.faktor), faktor: s.faktor, innen: s.innen, variableZuerst: s.variableZuerst, lage: lage(i) } : null)).filter(Boolean),
    reihenfolge: summanden.map((s) => s.art[0]).join(''), // z. B. "vkK" → variable, konstante, klammer
  };
}

/** Klassifiziert eine eindeutige Lösung nach §8 (disjunkt, wie in der Konfiguration). */
export function loesungskategorie(s) {
  if (s.istGanz()) return 'ganz';
  const st = s.nachkommastellen();
  if (st !== null && st <= K.loesung.dezimalStellen) return 'dezimal';
  const { zaehlerBetragMax, nennerMin, nennerMax } = K.loesung.bruch;
  const z = s.betrag().z, n = s.n;
  if (z <= BigInt(zaehlerBetragMax) && n >= BigInt(nennerMin) && n <= BigInt(nennerMax)) return 'bruch';
  return null;
}

const imBereich = (w, max) => w !== 0 && Math.abs(w) <= max;

export function pruefeAufgabe(aufgabe) {
  const fehler = [];
  const { level, variable, latex } = aufgabe;
  if (!K.level[level]) return { ok: false, fehler: [`unbekanntes Level ${level}`] };
  if (!K.variablen.includes(variable)) return { ok: false, fehler: [`unzulässige Variable ${variable}`] };

  let gl;
  try { gl = leseGleichung(latex, variable); } catch (e) {
    return { ok: false, fehler: [`Kern lehnt Aufgabe ab: ${e.code ?? ''} ${e.detail ?? e.message}`] };
  }
  const seiten = [zerlegeSeite(gl.links.ast, fehler, 'links'), zerlegeSeite(gl.rechts.ast, fehler, 'rechts')];

  // Zahlenbereiche sichtbarer Summanden (§7.1 ohne Klammern auf der Seite, §7.2 mit Klammern, §7.3 in Klammern)
  for (const [i, s] of seiten.entries()) {
    const n = i ? 'rechts' : 'links';
    const vmax = s.klammern.length ? K.aussen.koeffizient : K.grund.koeffizient;
    const kmax = s.klammern.length ? K.aussen.konstante : K.grund.konstante;
    for (const v of s.variablen) if (!imBereich(v, vmax)) fehler.push(`${n}: Variablenkoeffizient ${v} außerhalb ±${vmax}`);
    for (const c of s.konstanten) if (!imBereich(c, kmax)) fehler.push(`${n}: Konstante ${c} außerhalb ±${kmax}`);
    for (const k of s.klammern) {
      if (!imBereich(k.faktor, K.klammer.faktor) || !K.klammertypen[k.typ]?.faktoren.includes(k.faktor)) fehler.push(`${n}: Klammerfaktor ${k.faktor} unzulässig`);
      if (!imBereich(k.innen.a, K.klammer.innenKoeffizient)) fehler.push(`${n}: innerer Koeffizient ${k.innen.a}`);
      if (!imBereich(k.innen.b, K.klammer.innenKonstante)) fehler.push(`${n}: innere Konstante ${k.innen.b}`);
      if (Math.abs(k.faktor * k.innen.a) > 100 || Math.abs(k.faktor * k.innen.b) > 100) fehler.push(`${n}: Produkt > 100`);
    }
  }

  // Struktur je Level (§10)
  const [L, R] = seiten;
  const anz = (s) => `${s.variablen.length}${s.konstanten.length}${s.klammern.length}`; // Variablen, Konstanten, Klammern
  const typ = gl.analyse.typ;
  const paar = [anz(L), anz(R)];
  const passt = (...muster) => muster.some(([a, b]) => paar[0] === a && paar[1] === b);
  switch (level) {
    case 1:
      if (typ === 'allgemeingueltig') { if (!passt(['100', '100'])) fehler.push(`Level 1 allgemeingültig: Struktur ${paar}`); }
      else if (!passt(['100', '110'], ['110', '100'], ['010', '110'], ['110', '010'])) fehler.push(`Level 1: Struktur ${paar}`);
      break;
    case 2: if (!passt(['110', '110'])) fehler.push(`Level 2: Struktur ${paar}`); break;
    case 3: if (!passt(['111', '110'], ['110', '111'])) fehler.push(`Level 3: Struktur ${paar}`); break;
    case 4:
      if (!seiten.every((s) => s.klammern.length === 1 && s.variablen.length <= 1 && s.konstanten.length <= 1)) fehler.push(`Level 4: Struktur ${paar}`);
      break;
    case 5: if (!passt(['112', '111'], ['111', '112'])) fehler.push(`Level 5: Struktur ${paar}`); break;
  }

  // Grundgleichung (§7.1): zusammengefasste Seiten ganzzahlig und im Bereich
  for (const [n, w] of [['links', gl.links.wert], ['rechts', gl.rechts.wert]]) {
    if (!w.a.istGanz() || !w.b.istGanz()) fehler.push(`${n}: zusammengefasste Seite nicht ganzzahlig`);
    if (w.a.betrag().vergleiche(K.grund.koeffizient) > 0) fehler.push(`${n}: zusammengefasster Koeffizient ${w.a} außerhalb ±${K.grund.koeffizient}`);
    if (w.b.betrag().vergleiche(K.grund.konstante) > 0) fehler.push(`${n}: zusammengefasste Konstante ${w.b} außerhalb ±${K.grund.konstante}`);
  }
  const g = aufgabe.grundgleichung;
  if (g && !(gl.links.wert.a.gleich(g.links.a) && gl.links.wert.b.gleich(g.links.b) && gl.rechts.wert.a.gleich(g.rechts.a) && gl.rechts.wert.b.gleich(g.rechts.b))) {
    fehler.push('Grundgleichung der Metadaten weicht vom Aufgabentext ab');
  }

  // Lösung (§6, §8)
  if (typ !== aufgabe.loesung?.typ) fehler.push(`Lösungstyp ${typ} statt ${aufgabe.loesung?.typ}`);
  let kategorie = null;
  if (typ === 'eindeutig') {
    const s = gl.analyse.loesung;
    if (aufgabe.loesung?.wert && !s.gleich(aufgabe.loesung.wert)) fehler.push(`Lösung ${s} statt ${aufgabe.loesung.wert}`);
    if (s.betrag().vergleiche(K.loesung.betragMax) > 0) fehler.push(`Lösung ${s} außerhalb ±${K.loesung.betragMax}`);
    kategorie = loesungskategorie(s);
    if (!kategorie) fehler.push(`Lösung ${s} keiner zulässigen Art`);
    else if (aufgabe.loesung?.kategorie && aufgabe.loesung.kategorie !== kategorie) fehler.push(`Lösungskategorie ${kategorie} statt ${aufgabe.loesung.kategorie}`);
  }

  return {
    ok: fehler.length === 0,
    fehler,
    befund: { typ, loesung: typ === 'eindeutig' ? gl.analyse.loesung : null, kategorie, seiten },
  };
}
