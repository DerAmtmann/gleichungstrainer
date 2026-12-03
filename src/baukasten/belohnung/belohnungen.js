// Modul M10 – Belohnungen und Animationen (Phase 11).
// Übernimmt die Belohnungssequenz der Referenz P78/B201 unverändert
// (01_Originale/Gleichungstrainer_P78_B201(2).html, rewardFigures / setupRewardArea / hideReward / showReward):
//   - sechs Figuren, zufällig gleichverteilt gewählt (Math.random wie im Original),
//   - identisches Markup (Sterne ✨ ⭐ | Figur | ⭐ ✨), identische ARIA-Angaben,
//   - Animationen reward-pop / reward-float / reward-spark stammen wörtlich aus dem Original-CSS (src/baukasten/layout/original.css),
//   - Neustart der Einblendanimation wie im Original (Reflow erzwingen).
// Ergänzung gegenüber dem Original (Vorgabe §22 „keine doppelten Belohnungen“): je Aufgaben-Kennung höchstens
// eine Belohnung. Das Modul kennt keine Mathematik; es erhält nur „Aufgabe <id> vollständig gelöst“.

/** Figuren in der Reihenfolge des Originals (rewardFigures). */
export const BELOHNUNGSFIGUREN = Object.freeze(['🦄', '🎂', '🎈', '🌟', '🏆', '🎉']);

/** Markup des Originals (showReward) für eine Figur. */
export function belohnungsHtml(figur) {
  return '<div class="reward-burst" role="img" aria-label="Belohnung für die gelöste Aufgabe">'
    + '<span class="reward-star s1">✨</span><span class="reward-star s2">⭐</span>'
    + '<span class="reward-figure">' + figur + '</span>'
    + '<span class="reward-star s3">⭐</span><span class="reward-star s4">✨</span></div>';
}

/** Figur wie im Original: rewardFigures[Math.floor(Math.random()*rewardFigures.length)]. */
export function waehleFigur(zufall = () => Math.random()) { // wie im Original erst beim Aufruf nachgeschlagen
  return BELOHNUNGSFIGUREN[Math.floor(zufall() * BELOHNUNGSFIGUREN.length)];
}

/**
 * Belohnungsbereich (Original setupRewardArea). `bereich` ist das Element #successReward
 * (class success-reward, aria-live polite) direkt hinter #task.
 * @param {HTMLElement} bereich
 * @param {{zufall?: () => number}} [optionen] Zufallsquelle (Standard Math.random wie im Original; für Tests ersetzbar)
 */
export function erstelleBelohnung(bereich, { zufall } = {}) {
  if (!bereich) throw new Error('Belohnungsbereich fehlt');
  let gezeigtFuer = null; // Aufgaben-Kennung der zuletzt gezeigten Belohnung
  let anzahl = 0;

  /** Original hideReward. */
  function verberge() {
    bereich.hidden = true;
    bereich.innerHTML = '';
  }

  /**
   * Original showReward, höchstens einmal je Aufgabe.
   * @returns {string|null} gezeigte Figur bzw. null, wenn für diese Aufgabe schon belohnt wurde
   */
  function zeige(aufgabenId) {
    if (aufgabenId === undefined || aufgabenId === null) throw new Error('Aufgaben-Kennung fehlt');
    if (gezeigtFuer === aufgabenId) return null;
    gezeigtFuer = aufgabenId;
    anzahl++;
    const figur = waehleFigur(zufall);
    bereich.innerHTML = belohnungsHtml(figur);
    bereich.hidden = false;
    // Wie im Original: Einblendanimation auch nach wiederholt gelösten Aufgaben zuverlässig neu starten.
    const burst = bereich.querySelector('.reward-burst');
    if (burst) { void burst.offsetWidth; burst.style.animation = 'none'; void burst.offsetWidth; burst.style.animation = ''; }
    return figur;
  }

  /** Neue Aufgabe: Belohnung ausblenden und Sperre für die nächste Aufgabe freigeben (Original newTask → hideReward). */
  function zuruecksetzen() {
    gezeigtFuer = null;
    verberge();
  }

  return Object.freeze({ zeige, verberge, zuruecksetzen, anzahl: () => anzahl, gezeigtFuer: () => gezeigtFuer });
}

export const BELOHNUNG_VERSION = '0.8.0-entwurf';
