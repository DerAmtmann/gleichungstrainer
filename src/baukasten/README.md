# Baukasten für Mathematiktrainer

Version 1.0.0. Herausgelöst aus dem linearen Gleichungstrainer 1.0.0 (Vorgabe §24), **ohne Verhaltensänderung**. Der Baukasten ist die technische Grundlage für weitere browserbasierte Trainer, etwa für Terme, quadratische Gleichungen oder Nullstellen. Diese Trainer selbst sind nicht Teil des Baukastens.

## Regeln
- **Abhängigkeit nur in eine Richtung:** Trainer → Baukasten. Kein Baukastenmodul importiert etwas außerhalb von `src/baukasten/`. Geprüft durch `tests/baukasten/abhaengigkeiten.test.mjs` (AB01–AB04, `npm run test:baukasten`).
- **MathLive** (0.107.1, fest gepinnt) wird nur über dokumentierte öffentliche APIs verwendet, kein Zugriff auf interne Editorstrukturen.
- **Rechnen, Einlesen und Zufall** laufen ohne Browser, etwa in Node.js.
- **Fachliche Didaktik bleibt beim Trainer:** Fehlerdiagnose, Rückmeldetexte, Aufgabengenerator und Ablauf gehören nicht in den Baukasten.

## Module

| Ordner | Inhalt | Browser nötig |
|---|---|---|
| `zahlen/` | `Rational`: exakte Brüche mit BigInt, stets gekürzt, ohne Gleitkomma. Dazu `q(z, n)`, `NULL`, `EINS`. | nein |
| `latex/` | `tokenisiere(latex)` und `parseAusdruck(token)`: MathLive-LaTeX wird in einen strukturtreuen Syntaxbaum übersetzt (Brüche, Klammern, Vorzeichen, Produkte, Summen, Dezimalkomma). **Grenze:** Potenzen erkennt der Tokenisierer, der Parser weist sie aber noch ab (E06, wie im linearen Trainer). Ein Trainer mit Potenzen erweitert den Parser um einen Potenzknoten. Dazu `KernFehler`, `CODES`, `ergebnis()` und technische `GRENZEN`. | nein |
| `zufall/` | `zufallsquelle(seed)`: reproduzierbare Zufallszahlen. `neuerSeed()`. | nein |
| `eingabe/` | `ladeMathLive()`, `richteEingabefeldEin(feld, {platzhalter})`, `statischeFormel(latex)` und `statischeGleichung(latex)` mit deutschem Vorlesetext (`sprechtext`), `wert`, `leere`. | ja |
| `tastatur/` | `baueTastatur(wurzel, ziel, belegung)` in der Optik der Originaltastatur, `Fokusverwalter`. Die **Belegung gibt der Trainer vor**. | ja |
| `belohnung/` | `erstelleBelohnung(bereich)`: Belohnungsfiguren und Animationen des Originals, höchstens einmal je Aufgabe. | ja |
| `layout/` | `original.css`: Gestaltung des Originals P78/B201, wörtlich übernommen. Erzeugt und geprüft durch `tools/baue-design.mjs`. | – |

Einstieg: `import * as B from '/src/baukasten/index.js'`.

## Tastenbelegung
```js
// Taste: [Beschriftung (HTML), Aktion, Name für Bildschirmleser, Zusatzklassen]
// Aktion: {einfuegen: LaTeX} | {befehl: MathLive-Befehl} | {sonder: Name}
const belegung = [
  { klasse: 'number-pad',   tasten: [['1', { einfuegen: '1' }, '1'], ['⌫', { befehl: 'deleteBackward' }, 'Rücktaste', 'backspace-key']] },
  { klasse: 'operator-pad', tasten: [['□²', { einfuegen: '^2' }, 'Quadrat'], ['✓', { sonder: 'fertig' }, 'fertig']] },
];
const fokus = new B.Fokusverwalter();
B.baueTastatur(document.getElementById('tastatur'), { fokus, sonder: (name) => { /* Trainer reagiert */ } }, belegung);
```
- Die Belegung des linearen Trainers steht in `src/tastatur/belegung.js`.
- Ein vollständiges, lauffähiges Beispiel mit eigener Belegung ist die Prüfseite `tests/baukasten-browser/beispiel.html`, geprüft durch `baukasten.spec.js` (BK01–BK04) in Chromium, Firefox, WebKit und dem simulierten iPhone.

## Was bewusst (noch) nicht im Baukasten liegt
| Teil | Grund |
|---|---|
| `src/kern/affin.js`, `gleichung.js`, `format.js` | Lineare Normalform a·x + b und Gleichungslogik. Andere Trainer brauchen eigene Auswertungen, etwa Polynome. |
| `src/design/trainer.css` | Überwiegend Elemente des Gleichungstrainers: Verlauf, Operationsfeld, Lösungsmenge. Allgemeine Teile werden erst herausgelöst, wenn ein zweiter Trainer sie tatsächlich braucht. So vermeiden wir vorzeitige Komplexität (§24). |
| Fehlercodes | `CODES` enthält noch die Codes des linearen Kerns (E01–E10, O03, L05). Ein neuer Trainer ergänzt eigene Codes im zentralen Katalog. |
