// Baukasten – virtuelle Tastatur in der Optik der Originaltastatur (.calc-keypad, .mathkey …).
// Die BELEGUNG übergibt der jeweilige Trainer (linearer Trainer: src/tastatur/belegung.js).
// Mathematische Tasten verwenden AUSSCHLIESSLICH dokumentierte MathLive-Funktionen über den
// Feldadapter (insert, executeCommand); keine eigene Editorlogik, keine Cursor-/DOM-Manipulation.
// Didaktische Sondertasten (z. B. T) sprechen über eine definierte Schnittstelle den Trainer an.
//
// Taste: [Beschriftung (HTML), Aktion, Barrierefreiheits-Name, Zusatzklassen]
//   Aktion: {einfuegen: LaTeX} | {befehl: MathLive-Befehl} | {sonder: Name}
// Block: {klasse: CSS-Klasse des Blocks, tasten: Taste[]}

/**
 * Baut die Tastatur in `wurzel` und verbindet sie mit dem Fokusverwalter.
 * @param {HTMLElement} wurzel Container (.keypad)
 * @param {{fokus: {aktiv: () => HTMLElement|null, fokussiere: (f) => void}, sonder?: (name: string) => void, bereit?: () => boolean}} ziel
 * @param {ReadonlyArray<{klasse: string, tasten: ReadonlyArray<Array>}>} belegung Tastenblöcke
 */
export function baueTastatur(wurzel, ziel, belegung) {
  if (!Array.isArray(belegung) || belegung.length === 0) throw new Error('baueTastatur: Belegung fehlt');
  const bereit = ziel.bereit ?? (() => true);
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
        if (!bereit()) return;
        if (aktion.sonder) { ziel.sonder?.(aktion.sonder); return; }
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
  tasten.append(...belegung.map((b) => block(b.klasse, b.tasten)));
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
