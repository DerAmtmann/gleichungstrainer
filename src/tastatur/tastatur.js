// M7 – Virtuelle Tastatur (Original §21; Belegung gemäß neuester Nutzervorgabe/Tastaturscreenshot,
// Pflichtenheft-Nachtrag: 27 Tasten, keine Taste für gemischte Zahlen).
// Optik: Klassen der Originaltastatur (.calc-keypad, .number-pad, .operator-pad, .mathkey …).
// Mathematische Tasten verwenden AUSSCHLIESSLICH dokumentierte MathLive-Funktionen über den
// Feldadapter (insert, executeCommand); keine eigene Editorlogik, keine Cursor-/DOM-Manipulation.
// Didaktische Sondertasten (T) sprechen über eine definierte Schnittstelle den Trainer an.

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
  ['⚡', { einfuegen: '\\varnothing' }, 'Leere Menge', 'set-key'],
  ['=', { einfuegen: '=' }, 'gleich', 'equals-key'],
]);

export const ANZAHL_TASTEN = ZAHLENBLOCK.length + OPERATORBLOCK.length; // 27

/**
 * Baut die Tastatur in `wurzel` und verbindet sie mit dem Fokusverwalter.
 * @param {HTMLElement} wurzel Container (.keypad)
 * @param {{fokus: {aktiv: () => HTMLElement|null, fokussiere: (f) => void}, sonder: (name: string) => void, bereit: () => boolean}} ziel
 */
export function baueTastatur(wurzel, ziel) {
  const block = (klasse, tasten) => {
    const div = document.createElement('div');
    div.className = klasse;
    for (const [beschriftung, aktion, name, zusatz] of tasten) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'mathkey' + (zusatz ? ' ' + zusatz : '');
      b.innerHTML = beschriftung;
      b.setAttribute('aria-label', name);
      b.dataset.taste = name;
      b.addEventListener('click', () => {
        if (!ziel.bereit()) return;
        if (aktion.sonder) { ziel.sonder(aktion.sonder); return; }
        const feld = ziel.fokus.aktiv();
        if (!feld) return;
        ziel.fokus.fokussiere(feld);
        if (aktion.befehl) feld.executeCommand(aktion.befehl);
        else feld.insert(aktion.einfuegen, { selectionMode: 'placeholder' });
        feld.dispatchEvent(new Event('tastatur-eingabe'));
      });
      div.append(b);
    }
    return div;
  };
  const tasten = document.createElement('div');
  tasten.className = 'calc-keypad';
  tasten.append(block('number-pad', ZAHLENBLOCK), block('operator-pad', OPERATORBLOCK));
  // Fokus bleibt im mathematischen Feld (Original: pointerdown/mousedown preventDefault auf dem Tastenfeld)
  wurzel.addEventListener('pointerdown', (e) => { if (e.target.closest('.mathkey')) e.preventDefault(); });
  wurzel.addEventListener('mousedown', (e) => { if (e.target.closest('.mathkey')) e.preventDefault(); });
  wurzel.append(tasten);
  return tasten;
}

/**
 * Fokusverwaltung: merkt sich das zuletzt aktive mathematische Feld (Ziel der virtuellen Tasten).
 * Laborbefund 0.107.1: Tab verschiebt den Fokus ohne focus/focusin-Ereignis → zusätzlich Abgleich
 * über document.activeElement (öffentliche DOM-API, keine MathLive-Interna).
 */
export class Fokusverwalter {
  constructor(onWechsel = () => {}) { this.felder = new Set(); this._aktiv = null; this.onWechsel = onWechsel; }
  registriere(feld) {
    this.felder.add(feld);
    const setze = () => this.setze(feld);
    feld.addEventListener('focusin', setze);
    feld.addEventListener('focus', setze);
    feld.addEventListener('pointerdown', setze);
    feld.addEventListener('focusout', () => setTimeout(() => this.abgleich(), 0));
  }
  entferne(feld) { this.felder.delete(feld); if (this._aktiv === feld) this._aktiv = null; }
  setze(feld) { if (this._aktiv !== feld) { this._aktiv = feld; this.onWechsel(feld); } }
  abgleich() { const e = document.activeElement; if (this.felder.has(e)) this.setze(e); }
  aktiv() { this.abgleich(); return this._aktiv && this._aktiv.isConnected && !this._aktiv.readOnly ? this._aktiv : null; }
  fokussiere(feld) { this.setze(feld); if (!feld.hasFocus()) feld.focus(); }
}
