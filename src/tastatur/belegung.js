// Tastenbelegung des linearen Gleichungstrainers (Original §21; Belegung gemäß neuester
// Nutzervorgabe/Tastaturscreenshot, Pflichtenheft-Nachtrag: 27 Tasten, keine Taste für gemischte Zahlen).
// Die Tastatur selbst (Aufbau, Fokus, MathLive-Anbindung) ist ein Baukastenmodul:
// src/baukasten/tastatur/tastatur.js. Andere Trainer übergeben dort ihre eigene Belegung.

/** Belegung: [Beschriftung (HTML), Aktion, Barrierefreiheits-Name, Zusatzklassen] */
export const ZAHLENBLOCK = Object.freeze([
  ['7', { einfuegen: '7' }, '7'], ['8', { einfuegen: '8' }, '8'], ['9', { einfuegen: '9' }, '9'],
  ['4', { einfuegen: '4' }, '4'], ['5', { einfuegen: '5' }, '5'], ['6', { einfuegen: '6' }, '6'],
  ['1', { einfuegen: '1' }, '1'], ['2', { einfuegen: '2' }, '2'], ['3', { einfuegen: '3' }, '3'],
  ['🔙', { befehl: 'deleteBackward' }, 'Rücktaste', 'backspace-key'],
  ['0', { einfuegen: '0' }, '0'],
  [',', { einfuegen: '{,}' }, 'Komma', 'comma-key'],
]);

export const OPERATORBLOCK = Object.freeze([
  ['+', { einfuegen: '+' }, 'plus'], ['−', { einfuegen: '-' }, 'minus'],
  ['·', { einfuegen: '\\cdot' }, 'mal'], ['÷', { einfuegen: '\\div' }, 'geteilt'],
  ['(', { einfuegen: '(' }, 'Klammer auf'], [')', { einfuegen: ')' }, 'Klammer zu'],
  ['<span class="key-frac"><span>□</span><span>□</span></span>', { einfuegen: '\\frac{#0}{#?}' }, 'Bruch', 'fraction-key'],
  ['<span class="key-root">√<span>□</span></span>', { einfuegen: '\\sqrt{#0}' }, 'Wurzel', 'root-key'],
  ['𝑥', { einfuegen: 'x' }, 'x', 'variable-key'], ['𝑦', { einfuegen: 'y' }, 'y', 'variable-key'],
  ['𝑧', { einfuegen: 'z' }, 'z', 'variable-key'],
  ['T', { sonder: 'termumformung' }, 'Termumformung', 'term-key'],
  ['ℝ', { einfuegen: '\\mathbb{R}' }, 'Reelle Zahlen', 'set-key'],
  ['∅', { einfuegen: '\\varnothing' }, 'Leere Menge', 'set-key'], // 1.2.3: ∅ statt ⚡ (Auftraggeber 2026-12-04)
  ['=', { einfuegen: '=' }, 'gleich', 'equals-key'],
]);

/** Blöcke in der Reihenfolge des Originals: links Zahlen, rechts Operatoren */
export const BELEGUNG_LINEAR = Object.freeze([
  Object.freeze({ klasse: 'number-pad', tasten: ZAHLENBLOCK }),
  Object.freeze({ klasse: 'operator-pad', tasten: OPERATORBLOCK }),
]);

export const ANZAHL_TASTEN = ZAHLENBLOCK.length + OPERATORBLOCK.length; // 27
