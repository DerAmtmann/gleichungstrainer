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
  if (platzhalter) feld.setAttribute('placeholder', `\\text{${platzhalter}}`);
  return feld;
}

/** Statische, schreibgeschützte Darstellung (Aufgabe, Verlauf, Lösung) – read-only <math-field>. */
export function statischeFormel(latex, klasse = '') {
  const f = document.createElement('math-field');
  f.setAttribute('read-only', '');
  f.setAttribute('tabindex', '-1');
  f.className = 'formel ' + klasse;
  f.value = latex;
  return f;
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
  if (pos < 0) { span.append(statischeFormel(latex)); return span; }
  const zeichen = latex.startsWith('\\approx', pos) ? '\\approx' : '=';
  span.append(statischeFormel(latex.slice(0, pos) + zeichen), statischeFormel(latex.slice(pos + zeichen.length)));
  span.dataset.latex = latex;
  return span;
}

/** Inhalt als LaTeX (roh, wie MathLive ihn liefert – geht unverändert an den Kern). */
export const wert = (feld) => feld.value;
export const leere = (feld) => { feld.value = ''; };
