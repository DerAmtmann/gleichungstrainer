# MathLive: API-Prüfung und Versionsentscheidung

Geprüft an den mitgelieferten TypeScript-Definitionen der installierten Pakete (`types/*.d.ts`) **und** praktisch per Playwright.

## Vom Labor verwendete öffentliche API (in 0.101.0, 0.107.1, 0.111.4 vorhanden)
| API | Zweck | praktisch bestätigt |
|---|---|---|
| `<math-field>`, `value`, `getValue(format)` | Inhalt lesen/setzen | ja |
| `insert(latex, {selectionMode:'placeholder'})` | virtuelle Tasten | ja (alle 27 Tasten) |
| `executeCommand('deleteBackward')` | 🔙-Taste | ja |
| `mathVirtualKeyboardPolicy='manual'` | MathLive-Tastatur unterdrücken | ja, `mathVirtualKeyboard.visible === false` |
| `smartFence=false` | Klammern als einzelne Zeichen | ja |
| `focus()`, `hasFocus()` | Fokusmanager | ja (siehe Fokusbefund) |
| `getElementInfo(offset).bounds`, `lastOffset`, `position` | Tests: Tap-Positionen ermitteln | ja |
| `MathfieldElement.version` (static) | Diagnose | ja |
| `MathfieldElement.decimalSeparator` (static, `','`) | dokumentierte Alternative zum eigenen Komma-Keydown-Handler | vorhanden, noch nicht umgestellt |
| Platzhalter `#0`, `#?` in `\frac{#0}{#?}`, `\sqrt{#0}` | Struktur mit Cursor im Zähler | ja: ergibt `\frac{\placeholder{}}{\placeholder{}}`, Cursor im Zähler |
| `<math-span>/<math-div>` (statische Darstellung) | Historie | **nur 0.111.x** (nicht in 0.107.1/0.101.0); dort `convertLatexToMarkup` |

`getValue('math-json')` ist in 0.111.4 ohne Compute Engine nicht verfügbar (Konsolenfehler) – wird nicht verwendet.

## Schnittstellenbefunde für Phase 6 (Parser)
- MathLive serialisiert Brüche mit einstelligen Argumenten **kompakt**: `\frac73` statt `\frac{7}{3}` (bei getippter Eingabe; programmgesetzter Wert bleibt wörtlich). Auch `latex-expanded` liefert die Kurzform. Der Parser muss beide Formen akzeptieren.
- Dezimalkomma: `{,}`. Multiplikation: `\cdot`; Division: `\div`; `*` physisch → `\cdot`; `/` physisch → Bruch.
- Klammern bleiben als `(`/`)` erhalten (smartFence aus), auch im Zähler nach `/`.
- Exponent wird nach **einer** Ziffer automatisch verlassen (`x^23` = x²·3). Für den linearen Trainer irrelevant, für das allgemeine Eingabemodul zu dokumentieren.

## CDN-Pfad
Ab neueren Versionen liegen die Dateien im Paketstamm, nicht mehr unter `dist/` (0.101.0: `dist/mathlive.min.js`, 0.107.1/0.111.4: `mathlive.min.js`). Der CDN-Pfad des Prototyps funktioniert also nur für alte Versionen. Das Labor lädt MathLive deshalb lokal aus `node_modules` über `/vendor/mathlive/<version>/`.

## Wesentlicher Befund: Fokusregression ab MathLive 0.108
Werden unmittelbar nach dem Klick in ein anderes Feld Tasten gedrückt, landen sie mit **0.108.2 bis 0.111.4** im **vorher fokussierten** Feld (bzw. gehen beim Erstfokus verloren). Gemessen (Sonde, je 10 Versuche, 0 ms Pause):

| Version | Chromium | WebKit |
|---|---|---|
| 0.101.2 / 0.105.3 / 0.107.1 | 0/10 | 0/10 |
| 0.108.2 / 0.109.2 / 0.110.0 / 0.111.0 / 0.111.4 | 10/10 falsches Feld | 10/10 falsches Feld |

Zeitfenster: Chromium < 50 ms, WebKit 50–100 ms; Firefox nicht betroffen. Ein zusätzlicher `focus()`-Aufruf beim `pointerdown` behebt es nicht. Für Schülerinnen und Schüler, die normal klicken und dann tippen, ist das Fenster meist kürzer als die Reaktionszeit, im Trainer würde aber eine Eingabe in das falsche Feld (Operation ↔ Gleichung) die Fachprüfung verfälschen. Siehe Testfälle F07/F08.

## Weitere versionsabhängige Befunde
- **0.107.1:** Tab-Wechsel verschiebt den Fokus korrekt, löst aber kein `focus`/`focusin` aus. Im Labor ML-0.1.2 durch Ableitung aus `document.activeElement` umgangen (öffentliche DOM-API, keine MathLive-Interna).
- **Alle Versionen:** Im „Plonk“-Pfad (Aktion ohne Wirkung, z. B. Rücktaste im leeren Feld) greift MathLive ungeprüft auf `AudioContext` zu. In Umgebungen ohne Web Audio (hier: Playwright-WebKit unter Windows) entsteht eine unbehandelte Promise-Ablehnung; die Eingabe selbst bleibt korrekt. Echtes Safari besitzt `AudioContext` – auf realen Geräten zu bestätigen.

## Entscheidung
**Am 2026-11-26 vom Auftraggeber entschieden: MathLive 0.107.1, exakt gepinnt** (ML-0.1.3). Ein späterer Wechsel erfordert erneuten Volltest, insbesondere F07/F08 (Fokus), F04 (Tab) und das Testprojekt `*-ml0.111.4` als Frühwarnung.

## Versionsempfehlung (historisch, vor der Entscheidung)
- **Empfehlung: MathLive 0.107.1 exakt pinnen** – neueste Version ohne Fokusregression; Ergebnis im Volltest siehe `berichte/lauf-06-vollmatrix-ML-0.1.2/BERICHT.md`. Nachteil: keine `<math-span>`-Elemente (statische Darstellung über `convertLatexToMarkup`), keine Fehlerkorrekturen nach 09/2025, Tab-Ereignisbefund (umgangen).
- Alternative: 0.111.4 mit dokumentiertem Restrisiko und Meldung des Fehlers an das MathLive-Projekt; bei Behebung neu prüfen.
- 0.101.0 (Prototyp) bringt gegenüber 0.107.1 keinen Vorteil.
