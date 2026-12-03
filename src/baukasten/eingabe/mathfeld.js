// M6 – MathLive-Eingabe und mathematische Darstellung (Original §3, §5 Modul 6).
// Kapselt die MathLive-Anbindung; verwendet nur dokumentierte öffentliche APIs (Phase 4.2:
// 04_Phase-4.2/02_MathLive_API_und_Version.md). Wiederverwendbar für andere Mathematiktrainer.

export const ML_VERSION = '0.107.1'; // Nutzerentscheidung 2026-11-26, exakt gepinnt

/** Lädt die fest versionierte MathLive-Bibliothek und wartet auf <math-field>. */
export async function ladeMathLive(pfad = `/vendor/mathlive/${ML_VERSION}/mathlive.min.js`) {
  if (!customElements.get('math-field')) {
    await new Promise((ok, fehler) => {
      const s = document.createElement('script');
      s.src = pfad;
      s.onload = ok;
      s.onerror = () => fehler(new Error('MathLive nicht ladbar: ' + pfad));
      document.head.append(s);
      setTimeout(() => fehler(new Error('Zeitüberschreitung beim Laden von MathLive')), 15000);
    });
  }
  await customElements.whenDefined('math-field');
  const MFE = customElements.get('math-field');
  MFE.decimalSeparator = ',';
  // Keine Töne (Plonk-Pfad greift ungeprüft auf AudioContext zu, Phase-4.2-Befund)
  MFE.soundsDirectory = null;
  MFE.plonkSound = null;
  MFE.keypressSound = null;
  return MFE;
}

/**
 * Eingabefeld: eigene Tastatur statt MathLive-Tastatur, Klammern als Einzelzeichen.
 * @param {HTMLElement} feld <math-field>
 */
export function richteEingabefeldEin(feld, { platzhalter } = {}) {
  feld.mathVirtualKeyboardPolicy = 'manual';
  feld.smartFence = false;
  feld.smartSuperscript = false;
  feld.removeExtraneousParentheses = false;
  // Platzhalter wie im Original (.mathfield:empty:before → Serifenschrift, color:#888). MathLive stellte
  // ihn sonst hell (#bdbdbd, Kontrast 1,9:1) dar; Farbe über das dokumentierte LaTeX \textcolor (Phase 13).
  // Farbe auf Wunsch des Auftraggebers für WCAG AA leicht abgedunkelt: #888 (3,5:1) → #757575 (4,6:1).
  if (platzhalter) feld.setAttribute('placeholder', `\\textcolor{#757575}{\\textrm{${platzhalter}}}`);
  return feld;
}

// ---------------------------------------------------------------- Barrierefreiheit (Phase 13)
const WORTE = {
  '\\cdot': 'mal', '\\times': 'mal', '\\div': 'geteilt durch', ':': 'geteilt durch', '=': 'gleich',
  '\\approx': 'ungefähr gleich', '+': 'plus', '-': 'minus', '(': 'Klammer auf', ')': 'Klammer zu',
  '\\varnothing': 'leere Menge', '\\emptyset': 'leere Menge', '\\R': 'die reellen Zahlen',
  '\\sqrt': 'Wurzel aus', '\\placeholder': 'Lücke',
};
/** Liest ein Argument {…} oder ein einzelnes Zeichen (\frac73) ab Position i. */
function argument(s, i) {
  while (s[i] === ' ') i++;
  if (s[i] !== '{') return [s[i] ?? '', i + 1];
  let t = 0, j = i;
  for (; j < s.length; j++) { if (s[j] === '{') t++; else if (s[j] === '}' && --t === 0) break; }
  return [s.slice(i + 1, j), j + 1];
}
/**
 * Deutscher Vorlesetext für Bildschirmleser (reine Darstellung, keine Mathematik):
 * „-\frac{16}{11}x\approx 1{,}45“ → „minus 16 durch 11 x ungefähr gleich 1,45“.
 */
export function sprechtext(latex) {
  const s = String(latex).replace(/\\left|\\right/g, '').replace(/\\mathbb\{R\}/g, '\\R').replace(/\{,\}/g, ',');
  const teile = [];
  for (let i = 0; i < s.length;) {
    const c = s[i];
    if (c === ' ' || c === '{' || c === '}') { i++; continue; }
    if (c === '\\') {
      const m = /^\\[a-zA-Z]+/.exec(s.slice(i)) ?? ['\\'];
      const befehl = m[0];
      i += befehl.length;
      if (befehl === '\\frac') {
        const [z, i1] = argument(s, i); const [n, i2] = argument(s, i1); i = i2;
        const tz = sprechtext(z), tn = sprechtext(n);
        teile.push(/\s/.test(tz) || /\s/.test(tn) ? `Bruch, Zähler ${tz}, Nenner ${tn}, Ende Bruch` : `${tz} durch ${tn}`);
      } else if (befehl === '\\sqrt') {
        const [a, i1] = argument(s, i); i = i1; teile.push(`Wurzel aus ${sprechtext(a)}`);
      } else if (befehl === '\\placeholder') { const [, i1] = argument(s, i); i = i1; teile.push('Lücke'); }
      else teile.push(WORTE[befehl] ?? befehl.slice(1));
      continue;
    }
    if (/[0-9,]/.test(c)) { const m = /^[0-9,]+/.exec(s.slice(i))[0]; teile.push(m); i += m.length; continue; }
    teile.push(WORTE[c] ?? c);
    i++;
  }
  return teile.join(' ');
}

/** Schreibgeschütztes, nicht bedienbares Formelfeld (inert: weder fokussierbar noch für Hilfsmittel sichtbar). */
function formelfeld(latex, klasse = '') {
  const f = document.createElement('math-field');
  f.setAttribute('read-only', '');
  f.setAttribute('tabindex', '-1');
  f.setAttribute('inert', '');
  f.setAttribute('aria-hidden', 'true');
  f.className = 'formel ' + klasse;
  f.value = latex;
  return f;
}
/** Beschriftung für Hilfsmittel: die Formel wird als ein Bild mit deutschem Vorlesetext angeboten. */
function beschrifte(el, latex) {
  el.setAttribute('role', 'img');
  el.setAttribute('aria-label', sprechtext(latex));
  return el;
}

/**
 * Statische Darstellung (Aufgabe, Verlauf, Lösung) – read-only <math-field>.
 * Phase 13: Das Feld ist inert; Bildschirmleser erhalten stattdessen den deutschen Vorlesetext
 * (vorher meldete MathLive je Formel ein unbeschriftetes Eingabefeld, Befund axe-core).
 */
export function statischeFormel(latex, klasse = '') {
  const huelle = document.createElement('span');
  huelle.className = 'formel-huelle';
  huelle.append(formelfeld(latex, klasse));
  return beschrifte(huelle, latex);
}

/**
 * Gleichung für den Verlauf: linke Seite mit „=“ und rechte Seite als zwei Formeln, damit lange
 * Gleichungen auf schmalen Bildschirmen nach dem Gleichheitszeichen umbrechen können (die Referenz
 * brach Text um; MathLive 0.107.1 bricht innerhalb einer Formel nicht um).
 */
export function statischeGleichung(latex) {
  const span = document.createElement('span');
  span.className = 'gleichung';
  let tiefe = 0, pos = -1;
  for (let i = 0; i < latex.length; i++) {
    const c = latex[i];
    if (c === '{') tiefe++; else if (c === '}') tiefe--;
    else if (tiefe === 0 && (c === '=' || latex.startsWith('\\approx', i))) { pos = i; break; }
  }
  beschrifte(span, latex);
  if (pos < 0) { span.append(formelfeld(latex)); return span; }
  const zeichen = latex.startsWith('\\approx', pos) ? '\\approx' : '=';
  span.append(formelfeld(latex.slice(0, pos) + zeichen), formelfeld(latex.slice(pos + zeichen.length)));
  span.dataset.latex = latex;
  return span;
}

/** Inhalt als LaTeX (roh, wie MathLive ihn liefert – geht unverändert an den Kern). */
export const wert = (feld) => feld.value;
export const leere = (feld) => { feld.value = ''; };
