// M3 Aufgabengenerator – ein gemeinsamer Generator für alle fünf Level.
//
// Prinzip (Original §19): erst Lösungstyp und Struktur festlegen, dann konstruieren.
// STRATEGIE OHNE VERWERFEN (§19.2): Für die gewählten Kategorien (Lösungstyp, Klammertypen und -faktoren,
// Seitenaufbau, Lösungskategorie und -wert) wird die Anzahl ALLER zulässigen Zahlenbelegungen exakt gezählt
// und eine davon gleichverteilt gezogen. Dadurch gibt es
//   – keine Endlosschleifen und keine Versuchsschleifen (0 verworfene Versuche),
//   – keine stille Verschiebung der Zielverteilungen (gewählte Kategorien werden nie nachträglich geändert),
//   – keine Lockerung von Zahlenbereichen (gezählt werden nur zulässige Belegungen).
// Jede Aufgabe wird vor der Ausgabe unabhängig über den mathematischen Kern geprüft (pruefer.js, §19.1).
import { KONFIG } from '../konfiguration.js';
import { Rational, q, zahlZuLatex } from '../kern/index.js';
import { zufallsquelle } from '../baukasten/zufall/zufall.js';
import { pruefeAufgabe } from './pruefer.js';

const K = KONFIG;
const ohneNull = (max) => { const w = []; for (let i = -max; i <= max; i++) if (i) w.push(i); return w; };

// ------------------------------------------------------------------ Lösungskandidaten (§8)
function kandidaten() {
  const max = K.loesung.betragMax;
  const ganz = [], dezimal = [], bruch = [];
  for (let z = -max; z <= max; z++) ganz.push(q(z));
  const f = 10 ** K.loesung.dezimalStellen;
  for (let z = -max * f; z <= max * f; z++) if (z % f) dezimal.push(q(z, f));
  const { zaehlerBetragMax: pm, nennerMin, nennerMax } = K.loesung.bruch;
  for (let n = nennerMin; n <= nennerMax; n++) {
    for (let z = -pm; z <= pm; z++) {
      const r = q(z, n);
      if (!z || r.n !== BigInt(n)) continue; // nur vollständig gekürzte Brüche
      if (r.istEndlicheDezimalzahl() && r.nachkommastellen() <= K.loesung.dezimalStellen) continue; // zählt als Dezimalzahl
      if (r.betrag().vergleiche(max) > 0) continue;
      bruch.push(r);
    }
  }
  return { ganz, dezimal, bruch };
}
export const LOESUNGSKANDIDATEN = kandidaten();

// ------------------------------------------------------------------ Zählen der Belegungen einer Seite
// Komponente = Variablenanteil ODER Konstantenanteil einer Seite: Σ k_i·innen_i + aussen.
// zaehl[Z + zielMax] = Anzahl Belegungen (innen_i ≠ 0, aussen gemäß Modus), deren Summe Z ergibt.
const komponentenCache = new Map();
function komponente(faktoren, modus, innenMax, aussenMax, zielMax) {
  const schluessel = `${faktoren.join(',')}|${modus}|${innenMax}|${aussenMax}|${zielMax}`;
  if (komponentenCache.has(schluessel)) return komponentenCache.get(schluessel);
  const innenWerte = ohneNull(innenMax);
  const tupel = [[]];
  for (let i = 0; i < faktoren.length; i++) {
    const neu = [];
    for (const t of tupel) for (const w of innenWerte) neu.push([...t, w]);
    tupel.splice(0, tupel.length, ...neu);
  }
  const summen = tupel.map((t) => t.reduce((s, w, i) => s + faktoren[i] * w, 0));
  const zaehl = new Array(2 * zielMax + 1).fill(0);
  for (const s of summen) {
    if (modus === 'fehlt') { if (Math.abs(s) <= zielMax) zaehl[s + zielMax]++; continue; }
    for (let z = -zielMax; z <= zielMax; z++) {
      const o = z - s;
      if (o !== 0 && Math.abs(o) <= aussenMax) zaehl[z + zielMax]++;
    }
  }
  const k = { faktoren, modus, zielMax, aussenMax, tupel, summen, zaehl };
  komponentenCache.set(schluessel, k);
  return k;
}
/** gleichverteilte Belegung mit Summe z */
function zieheKomponente(k, z, zf) {
  const passend = [];
  for (let i = 0; i < k.tupel.length; i++) {
    const o = z - k.summen[i];
    if (k.modus === 'fehlt' ? o === 0 : o !== 0 && Math.abs(o) <= k.aussenMax) passend.push(i);
  }
  const i = zf.wahl(passend);
  return { innen: k.tupel[i], aussen: z - k.summen[i] };
}

function seitentabelle(seite) {
  return {
    va: komponente(seite.faktoren, seite.variable, K.klammer.innenKoeffizient, K.aussen.koeffizient, K.grund.koeffizient),
    ko: komponente(seite.faktoren, seite.konstante, K.klammer.innenKonstante, K.aussen.konstante, K.grund.konstante),
  };
}

// CA[m] = Σ_A NA_L(A)·NA_R(A−m)   (m = A_L − A_R);   CB[D] = Σ_B NB_L(B)·NB_R(B+D)   (D = B_R − B_L)
function faltung(links, rechts, max, vorzeichen) {
  const n = links.length, mitte = (n - 1) / 2, aus = new Array(4 * mitte + 1).fill(0);
  for (let i = 0; i < n; i++) {
    if (!links[i]) continue;
    for (let j = 0; j < n; j++) {
      if (!rechts[j]) continue;
      const diff = vorzeichen > 0 ? i - j : j - i; // A_L − A_R bzw. B_R − B_L
      aus[diff + 2 * mitte] += links[i] * rechts[j];
    }
  }
  return { werte: aus, mitte: 2 * mitte, max };
}
const bei = (f, d) => (Math.abs(d) <= f.mitte ? f.werte[d + f.mitte] : 0);

const strukturCache = new Map();
function strukturdaten(seiten) {
  const schluessel = JSON.stringify(seiten);
  if (strukturCache.has(schluessel)) return strukturCache.get(schluessel);
  const [L, R] = seiten.map(seitentabelle);
  const CA = faltung(L.va.zaehl, R.va.zaehl, K.grund.koeffizient, +1);
  const CB = faltung(L.ko.zaehl, R.ko.zaehl, K.grund.konstante, -1);
  // Gewicht je Lösungskandidat: Σ_{m≠0, m·s ganz} CA(m)·CB(m·s)
  const gewicht = (s) => {
    let w = 0;
    const n = Number(s.n), z = Number(s.z);
    for (let m = -CA.mitte; m <= CA.mitte; m++) {
      if (!m || m % n) continue;
      w += bei(CA, m) * bei(CB, (m / n) * z);
    }
    return w;
  };
  const eindeutig = {};
  for (const [kat, liste] of Object.entries(LOESUNGSKANDIDATEN)) eindeutig[kat] = liste.filter((s) => gewicht(s) > 0);
  let summeD = 0;
  for (let d = -CB.mitte; d <= CB.mitte; d++) if (d) summeD += bei(CB, d);
  const daten = {
    L, R, CA, CB, gewicht, eindeutig,
    unloesbar: bei(CA, 0) * summeD,
    allgemeingueltig: bei(CA, 0) * bei(CB, 0),
  };
  strukturCache.set(schluessel, daten);
  return daten;
}

// ------------------------------------------------------------------ Kategorien wählen (feste Wahrscheinlichkeiten)
function waehleTyp(zf) {
  const typen = Object.keys(K.loesungstypen);
  return typen[zf.gewichtet(typen.map((t) => K.loesungstypen[t]))];
}
function waehleKlammer(zf) {
  const typen = Object.keys(K.klammertypen);
  const typ = typen[zf.gewichtet(typen.map((t) => K.klammertypen[t].anteil))];
  return { typ, faktor: zf.wahl(K.klammertypen[typ].faktoren) };
}
const seite = (klammern, variable, konstante) => ({ faktoren: klammern.map((k) => k.faktor), variable, konstante });

/** Seitenaufbau nach Leveldefinition (§10). Liefert {seiten:[L,R], klammern:[[…],[…]], merkmale} */
function waehleStruktur(level, typ, zf) {
  const links = zf.zahl() < 0.5; // zufällige Seite für die Besonderheit des Levels
  const tausch = (a, b) => (links ? [a, b] : [b, a]);
  switch (level) {
    case 1: {
      if (typ === 'allgemeingueltig') { // Ausnahme §10: zwei sichtbare Summanden, sichtbare Variable bevorzugt
        return { seiten: [seite([], 'pflicht', 'fehlt'), seite([], 'pflicht', 'fehlt')], klammern: [[], []], merkmale: { einzel: 'beide', einzelArt: 'variable' } };
      }
      const einzelArt = typ === 'unloesbar' || zf.zahl() < K.level1EinzelVariable ? 'variable' : 'konstante';
      const einzel = einzelArt === 'variable' ? seite([], 'pflicht', 'fehlt') : seite([], 'fehlt', 'pflicht');
      const voll = seite([], 'pflicht', 'pflicht');
      return { seiten: tausch(einzel, voll), klammern: [[], []], merkmale: { einzel: links ? 'links' : 'rechts', einzelArt } };
    }
    case 2:
      return { seiten: [seite([], 'pflicht', 'pflicht'), seite([], 'pflicht', 'pflicht')], klammern: [[], []], merkmale: {} };
    case 3: {
      const k = [waehleKlammer(zf)];
      const [sl, sr] = tausch(seite(k, 'pflicht', 'pflicht'), seite([], 'pflicht', 'pflicht'));
      return { seiten: [sl, sr], klammern: tausch(k, []), merkmale: { klammerseite: links ? 'links' : 'rechts' } };
    }
    case 4: {
      // Klammern (vorgeschriebene Verteilung) zuerst; die optionalen äußeren Summanden (keine vorgeschriebene
      // Häufigkeit) werden später nur unter den für Lösungstyp und Lösungsart realisierbaren Varianten gewählt.
      const kl = [waehleKlammer(zf)], kr = [waehleKlammer(zf)];
      const varianten = [];
      for (const vl of ['pflicht', 'fehlt']) for (const cl of ['pflicht', 'fehlt']) for (const vr of ['pflicht', 'fehlt']) for (const cr of ['pflicht', 'fehlt']) {
        const p = (m) => (m === 'pflicht' ? K.optionalVorhanden : 1 - K.optionalVorhanden);
        varianten.push({ seiten: [seite(kl, vl, cl), seite(kr, vr, cr)], gewicht: p(vl) * p(cl) * p(vr) * p(cr) });
      }
      return { varianten, klammern: [kl, kr], merkmale: {} };
    }
    case 5: {
      const zwei = [waehleKlammer(zf), waehleKlammer(zf)], eine = [waehleKlammer(zf)];
      const [sl, sr] = tausch(seite(zwei, 'pflicht', 'pflicht'), seite(eine, 'pflicht', 'pflicht'));
      return { seiten: [sl, sr], klammern: tausch(zwei, eine), merkmale: { zweiKlammernSeite: links ? 'links' : 'rechts' } };
    }
    default: throw new RangeError(`Unbekanntes Level ${level}`);
  }
}

// ------------------------------------------------------------------ Zahlen ziehen
function paarMitDifferenz(links, rechts, d, zf, vorzeichen) {
  // vorzeichen +1: i − j = d (A_L − A_R); −1: j − i = d (B_R − B_L)
  const n = links.length, mitte = (n - 1) / 2, kand = [], gew = [];
  for (let i = 0; i < n; i++) {
    const j = vorzeichen > 0 ? i - d : i + d;
    if (j < 0 || j >= n || !links[i] || !rechts[j]) continue;
    kand.push([i - mitte, j - mitte]); gew.push(links[i] * rechts[j]);
  }
  return kand[zf.gewichtet(gew)];
}

function zieheWerte(daten, typ, loesung, zf) {
  const { L, R, CA, CB } = daten;
  let m, d;
  if (typ === 'eindeutig') {
    const n = Number(loesung.n), z = Number(loesung.z), ms = [], gew = [];
    for (let mm = -CA.mitte; mm <= CA.mitte; mm++) {
      if (!mm || mm % n) continue;
      const w = bei(CA, mm) * bei(CB, (mm / n) * z);
      if (w > 0) { ms.push(mm); gew.push(w); }
    }
    m = ms[zf.gewichtet(gew)];
    d = (m / n) * z;
  } else {
    m = 0;
    if (typ === 'allgemeingueltig') d = 0;
    else {
      const ds = [], gew = [];
      for (let dd = -CB.mitte; dd <= CB.mitte; dd++) if (dd && bei(CB, dd) > 0) { ds.push(dd); gew.push(bei(CB, dd)); }
      d = ds[zf.gewichtet(gew)];
    }
  }
  const [aL, aR] = paarMitDifferenz(L.va.zaehl, R.va.zaehl, m, zf, +1);
  const [bL, bR] = paarMitDifferenz(L.ko.zaehl, R.ko.zaehl, d, zf, -1);
  return [
    { a: aL, b: bL, va: zieheKomponente(L.va, aL, zf), ko: zieheKomponente(L.ko, bL, zf) },
    { a: aR, b: bR, va: zieheKomponente(R.va, aR, zf), ko: zieheKomponente(R.ko, bR, zf) },
  ];
}

// ------------------------------------------------------------------ Darstellung (§14, MathLive-LaTeX)
const variablenterm = (k, v) => (k === 1 ? v : k === -1 ? `-${v}` : `${k}${v}`);
const mitVorzeichen = (text, erster) => (erster || text.startsWith('-') ? text : `+${text}`);

function klammerInhalt(a, b, v, variableZuerst) {
  const tv = variablenterm(a, v), tk = String(b);
  return variableZuerst ? tv + mitVorzeichen(tk, false) : tk + mitVorzeichen(tv, false);
}

function summandLatex(s, v, erster) {
  if (s.art === 'variable') return mitVorzeichen(variablenterm(s.wert, v), erster);
  if (s.art === 'konstante') return mitVorzeichen(String(s.wert), erster);
  const inhalt = `(${klammerInhalt(s.innen.a, s.innen.b, v, s.variableZuerst)})`;
  switch (s.typ) {
    case 'A': return (erster ? '' : '+') + s.faktor + inhalt;
    case 'B': return s.faktor + inhalt; // −k(…)
    case 'C': return `-${inhalt}`;
    case 'D': return (erster ? '' : '+') + inhalt; // führendes Plus am Seitenanfang entfällt (§11 Typ D)
    default: throw new Error(s.typ);
  }
}

function baueSeite(werte, klammern, zf) {
  const summanden = [];
  if (werte.va.aussen) summanden.push({ art: 'variable', wert: werte.va.aussen });
  if (werte.ko.aussen) summanden.push({ art: 'konstante', wert: werte.ko.aussen });
  klammern.forEach((k, i) => summanden.push({
    art: 'klammer', typ: k.typ, faktor: k.faktor,
    innen: { a: werte.va.innen[i], b: werte.ko.innen[i] }, variableZuerst: zf.zahl() < 0.5,
  }));
  return zf.mische(summanden);
}

// ------------------------------------------------------------------ öffentliche Schnittstelle
let laufendeNummer = 0;

/**
 * Erzeugt eine geprüfte Aufgabe.
 * @param {1|2|3|4|5} level
 * @param {ReturnType<typeof zufallsquelle>} [zf] Zufallsquelle (Seed reproduzierbar)
 * @param {{typ?: 'eindeutig'|'unloesbar'|'allgemeingueltig'}} [vorgabe] nur für Tests/Prüfungen
 */
export function erzeugeAufgabe(level, zf = zufallsquelle(), vorgabe = {}) {
  if (!K.level[level]) throw new RangeError(`Unbekanntes Level ${level}`);
  const start = performance.now();
  const variable = zf.wahl(K.variablen);
  const typ = vorgabe.typ ?? waehleTyp(zf);
  const struktur = waehleStruktur(level, typ, zf);
  const varianten = (struktur.varianten ?? [{ seiten: struktur.seiten, gewicht: 1 }])
    .map((v) => ({ ...v, daten: strukturdaten(v.seiten) }));
  const realisierbar = (v, kat) => (typ === 'eindeutig' ? v.daten.eindeutig[kat].length > 0 : v.daten[typ] > 0);

  // Lösungsart vor den optionalen Bestandteilen wählen, damit ihre Verteilung nicht vom Seitenaufbau abhängt.
  let loesungskategorie = null;
  if (typ === 'eindeutig') {
    const kats = Object.keys(K.loesung.kategorien);
    loesungskategorie = kats[zf.gewichtet(kats.map((k) => (varianten.some((v) => realisierbar(v, k)) ? K.loesung.kategorien[k] : 0)))];
  }
  const moeglich = varianten.filter((v) => realisierbar(v, loesungskategorie));
  if (!moeglich.length) throw new Error(`Level ${level}: ${typ} mit diesen Klammern nicht realisierbar`); // durch Tests ausgeschlossen
  const gewaehlt = moeglich[zf.gewichtet(moeglich.map((v) => v.gewicht))];
  const daten = gewaehlt.daten;
  const loesung = typ === 'eindeutig' ? zf.wahl(daten.eindeutig[loesungskategorie]) : null;

  const werte = zieheWerte(daten, typ, loesung, zf);
  const seiten = werte.map((w, i) => baueSeite(w, struktur.klammern[i], zf));
  const latex = seiten.map((s) => s.map((x, i) => summandLatex(x, variable, i === 0)).join('')).join('=');

  const aufgabe = {
    id: `L${level}-${zf.seed.toString(16)}-${++laufendeNummer}`,
    level, variable, latex,
    loesung: typ === 'eindeutig'
      ? { typ, wert: loesung, kategorie: loesungskategorie, latex: zahlZuLatex(loesung, { dezimal: loesungskategorie === 'dezimal' }) }
      : { typ },
    grundgleichung: { links: { a: werte[0].a, b: werte[0].b }, rechts: { a: werte[1].a, b: werte[1].b } },
    metadaten: {
      seed: zf.seed, ...struktur.merkmale,
      seiten: seiten.map((s) => s.map((x) => ({ ...x }))),
      verworfeneVersuche: 0,
    },
  };
  const pruefung = pruefeAufgabe(aufgabe);
  if (!pruefung.ok) throw new Error(`Generator-Selbstprüfung fehlgeschlagen (${aufgabe.latex}): ${pruefung.fehler.join('; ')}`);
  aufgabe.metadaten.pruefung = pruefung.befund;
  aufgabe.metadaten.dauerMs = performance.now() - start;
  return aufgabe;
}

/** Mehrere Aufgaben eines Levels aus einem Seed (reproduzierbar). */
export function erzeugeAufgaben(level, anzahl, seed) {
  const zf = zufallsquelle(seed);
  return Array.from({ length: anzahl }, () => erzeugeAufgabe(level, zf));
}

/** Für Tests: Kandidaten, Strukturgewichte und Wahlwege offenlegen. */
export const _intern = { waehleStruktur, strukturdaten, komponente, LOESUNGSKANDIDATEN };
export { Rational };
export const GENERATOR_VERSION = '0.4.0-entwurf';
