# Testbericht Eingabelabor – Lauf 2026-12-02T17-38-34

| Angabe | Wert |
|---|---|
| Datum (UTC) | 2026-12-02T17:38:34.620Z |
| Dauer | 1777 s |
| System | Windows_NT 10.0.26300 (x64) |
| Node.js | v26.13.0 |
| Playwright | 1.65.1 |
| MathLive | Standard 0.107.1; Vergleich 0.111.4, 0.101.0 |
| Engines | Chromium 159.0.8154.6, Firefox 159.0, WebKit 27.2 |
| Befehl | `npx playwright test (Konfiguration: playwright.config.js)` |

> **Einordnung:** Alle Läufe fanden lokal unter Windows statt. „sim-*“-Projekte sind Geräte-*Emulationen* (Viewport, Touch-Ereignisse, User-Agent) und **keine realen Gerätetests**. WebKit unter Windows ist **nicht** Safari auf macOS/iOS. Reale Geräte: nicht getestet (siehe Phasenbericht).

## Ergebnis je Projekt

| Projekt | Art | Gesamt | PASS | FAIL | FLAKY | SKIPPED |
|---|---|---:|---:|---:|---:|---:|
| chromium | lokale Browser-Engine (Playwright-Build, Windows) | 84 | 84 | 0 | 0 | 0 |
| firefox | lokale Browser-Engine (Playwright-Build, Windows) | 84 | 83 | 0 | 0 | 1 |
| webkit | lokale Browser-Engine (Playwright-Build, Windows) | 84 | 83 | 0 | 0 | 1 |
| edge | ECHTER Markenbrowser (lokal installiert, Windows) | 84 | 84 | 0 | 0 | 0 |
| chrome | ECHTER Markenbrowser (lokal installiert, Windows) | 84 | 84 | 0 | 0 | 0 |
| sim-android-pixel7 | SIMULIERT (Emulation, kein reales Gerät) | 84 | 82 | 2 | 0 | 0 |
| sim-ios-iphone14 | SIMULIERT (Emulation, kein reales Gerät) | 84 | 83 | 0 | 0 | 1 |
| sim-ipad-quer | SIMULIERT (Emulation, kein reales Gerät) | 84 | 83 | 0 | 0 | 1 |
| chromium-ml0.101.0 | lokale Browser-Engine (Playwright-Build, Windows) | 84 | 84 | 0 | 0 | 0 |
| firefox-ml0.101.0 | lokale Browser-Engine (Playwright-Build, Windows) | 84 | 83 | 0 | 0 | 1 |
| webkit-ml0.101.0 | lokale Browser-Engine (Playwright-Build, Windows) | 84 | 83 | 0 | 0 | 1 |
| chromium-ml0.111.4 | lokale Browser-Engine (Playwright-Build, Windows) | 84 | 82 | 2 | 0 | 0 |
| firefox-ml0.111.4 | lokale Browser-Engine (Playwright-Build, Windows) | 84 | 81 | 1 | 1 | 1 |
| webkit-ml0.111.4 | lokale Browser-Engine (Playwright-Build, Windows) | 84 | 82 | 1 | 0 | 1 |
| schnittstelle-chromium | lokale Browser-Engine (Playwright-Build, Windows) | 18 | 18 | 0 | 0 | 0 |
| schnittstelle-firefox | lokale Browser-Engine (Playwright-Build, Windows) | 18 | 18 | 0 | 0 | 0 |
| schnittstelle-webkit | lokale Browser-Engine (Playwright-Build, Windows) | 18 | 18 | 0 | 0 | 0 |
| schnittstelle-sim-iphone14 | SIMULIERT (Emulation, kein reales Gerät) | 18 | 17 | 0 | 1 | 0 |
| oberflaeche-chromium | lokale Browser-Engine (Playwright-Build, Windows) | 38 | 38 | 0 | 0 | 0 |
| oberflaeche-firefox | lokale Browser-Engine (Playwright-Build, Windows) | 38 | 37 | 1 | 0 | 0 |
| oberflaeche-webkit | lokale Browser-Engine (Playwright-Build, Windows) | 38 | 36 | 0 | 2 | 0 |
| oberflaeche-sim-iphone14 | SIMULIERT (Emulation, kein reales Gerät) | 38 | 30 | 0 | 0 | 8 |
| oberflaeche-sim-pixel7 | SIMULIERT (Emulation, kein reales Gerät) | 38 | 30 | 0 | 0 | 8 |
| gebuendelt-chromium | lokale Browser-Engine (Playwright-Build, Windows) | 38 | 38 | 0 | 0 | 0 |
| gebuendelt-firefox | lokale Browser-Engine (Playwright-Build, Windows) | 38 | 38 | 0 | 0 | 0 |
| gebuendelt-webkit | lokale Browser-Engine (Playwright-Build, Windows) | 38 | 37 | 0 | 1 | 0 |
| gebuendelt-sim-iphone14 | SIMULIERT (Emulation, kein reales Gerät) | 38 | 30 | 0 | 0 | 8 |
| original-ML-0.1.0-chromium | Übergabeprüfung Original-Prototyp (CDN) | 1 | 1 | 0 | 0 | 0 |
| original-ML-0.1.0-firefox | Übergabeprüfung Original-Prototyp (CDN) | 1 | 1 | 0 | 0 | 0 |
| original-ML-0.1.0-webkit | Übergabeprüfung Original-Prototyp (CDN) | 1 | 1 | 0 | 0 | 0 |

## Fehlgeschlagene Tests (12)

- **[sim-android-pixel7] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 0 ms nach Feldwechsel landet im neuen Feld** (tests/eingabe/05-fokus.spec.js)
  - Error: expect(received).toEqual(expected) // deep equality  - Expected  - 1 + Received  + 1    Object {
  - Hinweis: Ergebnis: 5 Wechsel: 0× im falschen Feld, 5× verloren
  - Screenshot: [artefakte/05-fokus-F-–-Fokus-und-Fel-3830e-echsel-landet-im-neuen-Feld-sim-android-pixel7-retry1/test-failed-1.png](artefakte/05-fokus-F-–-Fokus-und-Fel-3830e-echsel-landet-im-neuen-Feld-sim-android-pixel7-retry1/test-failed-1.png)
- **[chromium-ml0.111.4] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 0 ms nach Feldwechsel landet im neuen Feld** (tests/eingabe/05-fokus.spec.js)
  - Error: expect(received).toEqual(expected) // deep equality  - Expected  - 1 + Received  + 1    Object {
  - Hinweis: Ergebnis: 5 Wechsel: 5× im falschen Feld, 0× verloren
  - Screenshot: [artefakte/05-fokus-F-–-Fokus-und-Fel-3830e-echsel-landet-im-neuen-Feld-chromium-ml0-111-4-retry1/test-failed-1.png](artefakte/05-fokus-F-–-Fokus-und-Fel-3830e-echsel-landet-im-neuen-Feld-chromium-ml0-111-4-retry1/test-failed-1.png)
- **[firefox-ml0.111.4] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 0 ms nach Feldwechsel landet im neuen Feld** (tests/eingabe/05-fokus.spec.js)
  - Error: expect(received).toEqual(expected) // deep equality  - Expected  - 1 + Received  + 1    Object {
  - Hinweis: Ergebnis: 5 Wechsel: 2× im falschen Feld, 0× verloren
  - Screenshot: [artefakte/05-fokus-F-–-Fokus-und-Fel-3830e-echsel-landet-im-neuen-Feld-firefox-ml0-111-4-retry1/test-failed-1.png](artefakte/05-fokus-F-–-Fokus-und-Fel-3830e-echsel-landet-im-neuen-Feld-firefox-ml0-111-4-retry1/test-failed-1.png)
- **[webkit-ml0.111.4] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 0 ms nach Feldwechsel landet im neuen Feld** (tests/eingabe/05-fokus.spec.js)
  - Error: expect(received).toEqual(expected) // deep equality  - Expected  - 1 + Received  + 1    Object {
  - Hinweis: Ergebnis: 5 Wechsel: 1× im falschen Feld, 0× verloren
  - Screenshot: [artefakte/05-fokus-F-–-Fokus-und-Fel-3830e-echsel-landet-im-neuen-Feld-webkit-ml0-111-4-retry1/test-failed-1.png](artefakte/05-fokus-F-–-Fokus-und-Fel-3830e-echsel-landet-im-neuen-Feld-webkit-ml0-111-4-retry1/test-failed-1.png)
- **[sim-android-pixel7] F – Fokus und Feldwechsel › F08 Erstfokus nach Laden: sofortige Eingabe landet im angeklickten Feld** (tests/eingabe/05-fokus.spec.js)
  - Error: expect(received).toEqual(expected) // deep equality  - Expected  - 1 + Received  + 1    Object {
  - Screenshot: [artefakte/05-fokus-F-–-Fokus-und-Fel-a897f-landet-im-angeklickten-Feld-sim-android-pixel7-retry1/test-failed-1.png](artefakte/05-fokus-F-–-Fokus-und-Fel-a897f-landet-im-angeklickten-Feld-sim-android-pixel7-retry1/test-failed-1.png)
- **[chromium-ml0.111.4] F – Fokus und Feldwechsel › F08 Erstfokus nach Laden: sofortige Eingabe landet im angeklickten Feld** (tests/eingabe/05-fokus.spec.js)
  - Error: expect(received).toEqual(expected) // deep equality  - Expected  - 1 + Received  + 1    Object {
  - Screenshot: [artefakte/05-fokus-F-–-Fokus-und-Fel-a897f-landet-im-angeklickten-Feld-chromium-ml0-111-4-retry1/test-failed-1.png](artefakte/05-fokus-F-–-Fokus-und-Fel-a897f-landet-im-angeklickten-Feld-chromium-ml0-111-4-retry1/test-failed-1.png)
- **[firefox-ml0.111.4] F – Fokus und Feldwechsel › F08 Erstfokus nach Laden: sofortige Eingabe landet im angeklickten Feld** (tests/eingabe/05-fokus.spec.js)
  - Error: expect(received).toEqual(expected) // deep equality  - Expected  - 1 + Received  + 1    Object {
  - Screenshot: [artefakte/05-fokus-F-–-Fokus-und-Fel-a897f-landet-im-angeklickten-Feld-firefox-ml0-111-4-retry1/test-finished-1.png](artefakte/05-fokus-F-–-Fokus-und-Fel-a897f-landet-im-angeklickten-Feld-firefox-ml0-111-4-retry1/test-finished-1.png)
- **[schnittstelle-sim-iphone14] S – Lösungsabschluss mit MathLive-Eingaben › S18 allgemeingültig: ℝ-Taste richtig, Variable z** (tests/schnittstelle/abschluss-mathlive.spec.js)
  - Test timeout of 30000ms exceeded.
  - Hinweis: LaTeX a: -2z
  - Hinweis: LaTeX b: 1=1
  - Hinweis: LaTeX d: \varnothing
  - Hinweis: LaTeX d: \mathbb{R}
  - Screenshot: [artefakte/abschluss-mathlive-S-–-Lös-a5107--ℝ-Taste-richtig-Variable-z-schnittstelle-sim-iphone14-retry1/test-finished-1.png](artefakte/abschluss-mathlive-S-–-Lös-a5107--ℝ-Taste-richtig-Variable-z-schnittstelle-sim-iphone14-retry1/test-finished-1.png)
- **[oberflaeche-webkit] BF – Barrierefreiheit › BF01 axe-core in allen Zuständen: Start, Fehler, Hinweis, Lösungsmenge, gelöst mit Belohnung** (tests/oberflaeche/barrierefreiheit.spec.js)
  - Test timeout of 120000ms exceeded.
  - Hinweis: axe bekannt (Start): aria-input-field-name: #operation,span[aria-label=""] | aria-input-field-name: #nextEq,.ML__keyboard-sink[role="textbox"][aria-autocomplete="none"] | color-contrast: .background-choice-hint | color-contrast: #nextEq,.ML__text | color-contrast: .keypad-title | nested-interactive: #operation | nested-interactive: #nextEq
  - Hinweis: axe bekannt (Fehlermeldung): aria-input-field-name: #operation,span[aria-label=""] | color-contrast: .background-choice-hint | color-contrast: .keypad-title | nested-interactive: #operation | nested-interactive: #nextEq
  - Hinweis: axe bekannt (Hinweis): aria-input-field-name: #operation,.ML__keyboard-sink[aria-label=""][role="textbox"] | aria-input-field-name: #nextEq,.ML__keyboard-sink[aria-label=""][role="textbox"] | color-contrast: .background-choice-hint | color-contrast: #nextEq,.ML__text | color-contrast: .keypad-title | nested-interactive: #operation | nested-interactive: #nextEq
  - Hinweis: axe bekannt (Lösungsmenge): aria-input-field-name: #operation,.ML__keyboard-sink[role="textbox"][aria-autocomplete="none"] | aria-input-field-name: #nextEq,.ML__keyboard-sink[aria-label=""][role="textbox"] | aria-input-field-name: #menge,.ML__keyboard-sink[aria-label=""][role="textbox"] | color-contrast: .background-choice-hint | color-contrast: #nextEq,.ML__text | color-contrast: .keypad-title | nested-interactive: #operation | nested-interactive: #nextEq | nested-interactive: #menge
  - Hinweis: axe bekannt (gelöst mit Belohnung): aria-input-field-name: #menge,.ML__keyboard-sink[aria-label=""][role="textbox"] | color-contrast: .background-choice-hint | color-contrast: .keypad-title | nested-interactive: #menge
  - Screenshot: [artefakte/barrierefreiheit-BF-–-Barr-46543-smenge-gelöst-mit-Belohnung-oberflaeche-webkit-retry1/test-finished-1.png](artefakte/barrierefreiheit-BF-–-Barr-46543-smenge-gelöst-mit-Belohnung-oberflaeche-webkit-retry1/test-finished-1.png)
- **[oberflaeche-firefox] BF – Barrierefreiheit › BF03 Bedienung nur mit der Tastatur: Tab erreicht alle Bedienelemente, Aufgabe lösbar ohne Maus** (tests/oberflaeche/barrierefreiheit.spec.js)
  - Error: expect(received).toBe(expected) // Object.is equality  Expected: "-1" Received: "-"
  - Hinweis: Tab-Reihenfolge: Hellgrau → Lavendel → Pastellblau → Pastellgrün → Pastellapricot → Pastellrosa → Level 1 → Level 2 → Level 3 → Level 4 → Level 5 → newTask → operation → nextEq → check → 7 → 8 → 9 → 4 → 5 → 6 → 1 → 2 → 3 → Rücktaste → 0 → Komma → plus → minus → mal → geteilt → Klammer auf → Klammer zu → Bruch → Wurzel → x → y → z → Termumformung → Reelle Zahlen → Leere Menge → gleich → Lineare Gleichungen 
  - Screenshot: [artefakte/barrierefreiheit-BF-–-Barr-58ced-te-Aufgabe-lösbar-ohne-Maus-oberflaeche-firefox-retry1/test-failed-1.png](artefakte/barrierefreiheit-BF-–-Barr-58ced-te-Aufgabe-lösbar-ohne-Maus-oberflaeche-firefox-retry1/test-failed-1.png)
- **[oberflaeche-webkit] BF – Barrierefreiheit › BF03 Bedienung nur mit der Tastatur: Tab erreicht alle Bedienelemente, Aufgabe lösbar ohne Maus** (tests/oberflaeche/barrierefreiheit.spec.js)
  - Test timeout of 30000ms exceeded.
  - Hinweis: Tab-Reihenfolge: Hellgrau → Lavendel → Pastellblau → Pastellgrün → Pastellapricot → Pastellrosa → Level 1 → Level 2 → Level 3 → Level 4 → Level 5 → newTask → operation → nextEq → check → 7 → 8 → 9 → 4 → 5 → 6 → 1 → 2 → 3 → Rücktaste → 0 → Komma → plus → minus → mal → geteilt → Klammer auf → Klammer zu → Bruch → Wurzel → x → y → z → Termumformung → Reelle Zahlen → Leere Menge → gleich → Lineare Gleichungen 
  - Screenshot: [artefakte/barrierefreiheit-BF-–-Barr-58ced-te-Aufgabe-lösbar-ohne-Maus-oberflaeche-webkit-retry1/test-finished-1.png](artefakte/barrierefreiheit-BF-–-Barr-58ced-te-Aufgabe-lösbar-ohne-Maus-oberflaeche-webkit-retry1/test-finished-1.png)
- **[gebuendelt-webkit] E – Eingabe im Trainer (§29) › E07 Testausdrücke §29 über die virtuelle Tastatur** (tests/oberflaeche/eingabe.spec.js)
  - Test timeout of 30000ms exceeded.
  - Screenshot: [artefakte/eingabe-E-–-Eingabe-im-Tra-05d81-über-die-virtuelle-Tastatur-gebuendelt-webkit-retry1/test-finished-1.png](artefakte/eingabe-E-–-Eingabe-im-Tra-05d81-über-die-virtuelle-Tastatur-gebuendelt-webkit-retry1/test-finished-1.png)

## Messwerte und Hinweise bestandener Tests

- [webkit] K – jede Taste einzeln (echter Klick/Tap) › K-Rücktaste löscht rückwärts, auch bei leerem Feld fehlerfrei: Umgebungsartefakt (kein Produktfehler): 1× AudioContext fehlt in dieser Engine-Umgebung
- [sim-ios-iphone14] K – jede Taste einzeln (echter Klick/Tap) › K-Rücktaste löscht rückwärts, auch bei leerem Feld fehlerfrei: Umgebungsartefakt (kein Produktfehler): 1× AudioContext fehlt in dieser Engine-Umgebung
- [sim-ipad-quer] K – jede Taste einzeln (echter Klick/Tap) › K-Rücktaste löscht rückwärts, auch bei leerem Feld fehlerfrei: Umgebungsartefakt (kein Produktfehler): 1× AudioContext fehlt in dieser Engine-Umgebung
- [webkit-ml0.101.0] K – jede Taste einzeln (echter Klick/Tap) › K-Rücktaste löscht rückwärts, auch bei leerem Feld fehlerfrei: Umgebungsartefakt (kein Produktfehler): 1× AudioContext fehlt in dieser Engine-Umgebung
- [webkit-ml0.111.4] K – jede Taste einzeln (echter Klick/Tap) › K-Rücktaste löscht rückwärts, auch bei leerem Feld fehlerfrei: Umgebungsartefakt (kein Produktfehler): 1× AudioContext fehlt in dieser Engine-Umgebung
- [chromium] K – jede Taste einzeln (echter Klick/Tap) › K-Bruchserialisierung: MathLive liefert einstellige Brüche ggf. kompakt (Schnittstellenbefund): value (roh): \frac73
- [firefox] K – jede Taste einzeln (echter Klick/Tap) › K-Bruchserialisierung: MathLive liefert einstellige Brüche ggf. kompakt (Schnittstellenbefund): value (roh): \frac73
- [webkit] K – jede Taste einzeln (echter Klick/Tap) › K-Bruchserialisierung: MathLive liefert einstellige Brüche ggf. kompakt (Schnittstellenbefund): value (roh): \frac73
- [edge] K – jede Taste einzeln (echter Klick/Tap) › K-Bruchserialisierung: MathLive liefert einstellige Brüche ggf. kompakt (Schnittstellenbefund): value (roh): \frac73
- [chrome] K – jede Taste einzeln (echter Klick/Tap) › K-Bruchserialisierung: MathLive liefert einstellige Brüche ggf. kompakt (Schnittstellenbefund): value (roh): \frac73
- [sim-android-pixel7] K – jede Taste einzeln (echter Klick/Tap) › K-Bruchserialisierung: MathLive liefert einstellige Brüche ggf. kompakt (Schnittstellenbefund): value (roh): \frac73
- [sim-ios-iphone14] K – jede Taste einzeln (echter Klick/Tap) › K-Bruchserialisierung: MathLive liefert einstellige Brüche ggf. kompakt (Schnittstellenbefund): value (roh): \frac73
- [sim-ipad-quer] K – jede Taste einzeln (echter Klick/Tap) › K-Bruchserialisierung: MathLive liefert einstellige Brüche ggf. kompakt (Schnittstellenbefund): value (roh): \frac73
- [chromium-ml0.101.0] K – jede Taste einzeln (echter Klick/Tap) › K-Bruchserialisierung: MathLive liefert einstellige Brüche ggf. kompakt (Schnittstellenbefund): value (roh): \frac73
- [firefox-ml0.101.0] K – jede Taste einzeln (echter Klick/Tap) › K-Bruchserialisierung: MathLive liefert einstellige Brüche ggf. kompakt (Schnittstellenbefund): value (roh): \frac73
- [webkit-ml0.101.0] K – jede Taste einzeln (echter Klick/Tap) › K-Bruchserialisierung: MathLive liefert einstellige Brüche ggf. kompakt (Schnittstellenbefund): value (roh): \frac73
- [chromium-ml0.111.4] K – jede Taste einzeln (echter Klick/Tap) › K-Bruchserialisierung: MathLive liefert einstellige Brüche ggf. kompakt (Schnittstellenbefund): value (roh): \frac73
- [firefox-ml0.111.4] K – jede Taste einzeln (echter Klick/Tap) › K-Bruchserialisierung: MathLive liefert einstellige Brüche ggf. kompakt (Schnittstellenbefund): value (roh): \frac73
- [webkit-ml0.111.4] K – jede Taste einzeln (echter Klick/Tap) › K-Bruchserialisierung: MathLive liefert einstellige Brüche ggf. kompakt (Schnittstellenbefund): value (roh): \frac73
- [chromium] A – Testausdrücke › A06b physisches Komma: Dezimalkomma auch nach Variable/Klammer und am Anfang dokumentieren: Komma-Verhalten: {"0,5":"0{,}5",",5":",5","x,5":"x,5","3,0":"3{,}0"}
- [firefox] A – Testausdrücke › A06b physisches Komma: Dezimalkomma auch nach Variable/Klammer und am Anfang dokumentieren: Komma-Verhalten: {"0,5":"0{,}5",",5":",5","x,5":"x,5","3,0":"3{,}0"}
- [webkit] A – Testausdrücke › A06b physisches Komma: Dezimalkomma auch nach Variable/Klammer und am Anfang dokumentieren: Komma-Verhalten: {"0,5":"0{,}5",",5":",5","x,5":"x,5","3,0":"3{,}0"} · Umgebungsartefakt (kein Produktfehler): 1× AudioContext fehlt in dieser Engine-Umgebung
- [edge] A – Testausdrücke › A06b physisches Komma: Dezimalkomma auch nach Variable/Klammer und am Anfang dokumentieren: Komma-Verhalten: {"0,5":"0{,}5",",5":",5","x,5":"x,5","3,0":"3{,}0"}
- [chrome] A – Testausdrücke › A06b physisches Komma: Dezimalkomma auch nach Variable/Klammer und am Anfang dokumentieren: Komma-Verhalten: {"0,5":"0{,}5",",5":",5","x,5":"x,5","3,0":"3{,}0"}
- [sim-android-pixel7] A – Testausdrücke › A06b physisches Komma: Dezimalkomma auch nach Variable/Klammer und am Anfang dokumentieren: Komma-Verhalten: {"0,5":"0{,}5",",5":",5","x,5":"x,5","3,0":"3{,}0"}
- [sim-ios-iphone14] A – Testausdrücke › A06b physisches Komma: Dezimalkomma auch nach Variable/Klammer und am Anfang dokumentieren: Komma-Verhalten: {"0,5":"0{,}5",",5":",5","x,5":"x,5","3,0":"3{,}0"} · Umgebungsartefakt (kein Produktfehler): 1× AudioContext fehlt in dieser Engine-Umgebung
- [sim-ipad-quer] A – Testausdrücke › A06b physisches Komma: Dezimalkomma auch nach Variable/Klammer und am Anfang dokumentieren: Komma-Verhalten: {"0,5":"0{,}5",",5":",5","x,5":"x,5","3,0":"3{,}0"} · Umgebungsartefakt (kein Produktfehler): 1× AudioContext fehlt in dieser Engine-Umgebung
- [chromium-ml0.101.0] A – Testausdrücke › A06b physisches Komma: Dezimalkomma auch nach Variable/Klammer und am Anfang dokumentieren: Komma-Verhalten: {"0,5":"0{,}5",",5":",5","x,5":"x,5","3,0":"3{,}0"}
- [firefox-ml0.101.0] A – Testausdrücke › A06b physisches Komma: Dezimalkomma auch nach Variable/Klammer und am Anfang dokumentieren: Komma-Verhalten: {"0,5":"0{,}5",",5":",5","x,5":"x,5","3,0":"3{,}0"}
- [webkit-ml0.101.0] A – Testausdrücke › A06b physisches Komma: Dezimalkomma auch nach Variable/Klammer und am Anfang dokumentieren: Komma-Verhalten: {"0,5":"0{,}5",",5":",5","x,5":"x,5","3,0":"3{,}0"} · Umgebungsartefakt (kein Produktfehler): 1× AudioContext fehlt in dieser Engine-Umgebung
- [chromium-ml0.111.4] A – Testausdrücke › A06b physisches Komma: Dezimalkomma auch nach Variable/Klammer und am Anfang dokumentieren: Komma-Verhalten: {"0,5":"0{,}5",",5":",5","x,5":"x,5","3,0":"3{,}0"}
- [firefox-ml0.111.4] A – Testausdrücke › A06b physisches Komma: Dezimalkomma auch nach Variable/Klammer und am Anfang dokumentieren: Komma-Verhalten: {"0,5":"0{,}5",",5":",5","x,5":"x,5","3,0":"3{,}0"}
- [webkit-ml0.111.4] A – Testausdrücke › A06b physisches Komma: Dezimalkomma auch nach Variable/Klammer und am Anfang dokumentieren: Komma-Verhalten: {"0,5":"0{,}5",",5":",5","x,5":"x,5","3,0":"3{,}0"} · Umgebungsartefakt (kein Produktfehler): 1× AudioContext fehlt in dieser Engine-Umgebung
- [chromium] A – Testausdrücke › A10 (x³−2x)/(x²+1) physisch mit / : LaTeX: \frac{(x^3-2x)}{(x^2+1)}
- [firefox] A – Testausdrücke › A10 (x³−2x)/(x²+1) physisch mit / : LaTeX: \frac{(x^3-2x)}{(x^2+1)}
- [webkit] A – Testausdrücke › A10 (x³−2x)/(x²+1) physisch mit / : LaTeX: \frac{(x^3-2x)}{(x^2+1)}
- [edge] A – Testausdrücke › A10 (x³−2x)/(x²+1) physisch mit / : LaTeX: \frac{(x^3-2x)}{(x^2+1)}
- [chrome] A – Testausdrücke › A10 (x³−2x)/(x²+1) physisch mit / : LaTeX: \frac{(x^3-2x)}{(x^2+1)}
- [sim-android-pixel7] A – Testausdrücke › A10 (x³−2x)/(x²+1) physisch mit / : LaTeX: \frac{(x^3-2x)}{(x^2+1)}
- [sim-ios-iphone14] A – Testausdrücke › A10 (x³−2x)/(x²+1) physisch mit / : LaTeX: \frac{(x^3-2x)}{(x^2+1)}
- [sim-ipad-quer] A – Testausdrücke › A10 (x³−2x)/(x²+1) physisch mit / : LaTeX: \frac{(x^3-2x)}{(x^2+1)}
- [chromium-ml0.101.0] A – Testausdrücke › A10 (x³−2x)/(x²+1) physisch mit / : LaTeX: \frac{(x^3-2x)}{(x^2+1)}
- [firefox-ml0.101.0] A – Testausdrücke › A10 (x³−2x)/(x²+1) physisch mit / : LaTeX: \frac{(x^3-2x)}{(x^2+1)}
- [webkit-ml0.101.0] A – Testausdrücke › A10 (x³−2x)/(x²+1) physisch mit / : LaTeX: \frac{(x^3-2x)}{(x^2+1)}
- [chromium-ml0.111.4] A – Testausdrücke › A10 (x³−2x)/(x²+1) physisch mit / : LaTeX: \frac{(x^3-2x)}{(x^2+1)}
- [firefox-ml0.111.4] A – Testausdrücke › A10 (x³−2x)/(x²+1) physisch mit / : LaTeX: \frac{(x^3-2x)}{(x^2+1)}
- [webkit-ml0.111.4] A – Testausdrücke › A10 (x³−2x)/(x²+1) physisch mit / : LaTeX: \frac{(x^3-2x)}{(x^2+1)}
- [chromium] A – Testausdrücke › A10b mehrstellige Exponenten: Verhalten von x^23 dokumentieren: x^23 ergibt: x^23
- [firefox] A – Testausdrücke › A10b mehrstellige Exponenten: Verhalten von x^23 dokumentieren: x^23 ergibt: x^23
- [webkit] A – Testausdrücke › A10b mehrstellige Exponenten: Verhalten von x^23 dokumentieren: x^23 ergibt: x^23
- [edge] A – Testausdrücke › A10b mehrstellige Exponenten: Verhalten von x^23 dokumentieren: x^23 ergibt: x^23
- [chrome] A – Testausdrücke › A10b mehrstellige Exponenten: Verhalten von x^23 dokumentieren: x^23 ergibt: x^23
- [sim-android-pixel7] A – Testausdrücke › A10b mehrstellige Exponenten: Verhalten von x^23 dokumentieren: x^23 ergibt: x^23
- [sim-ios-iphone14] A – Testausdrücke › A10b mehrstellige Exponenten: Verhalten von x^23 dokumentieren: x^23 ergibt: x^23
- [sim-ipad-quer] A – Testausdrücke › A10b mehrstellige Exponenten: Verhalten von x^23 dokumentieren: x^23 ergibt: x^23
- [chromium-ml0.101.0] A – Testausdrücke › A10b mehrstellige Exponenten: Verhalten von x^23 dokumentieren: x^23 ergibt: x^23
- [firefox-ml0.101.0] A – Testausdrücke › A10b mehrstellige Exponenten: Verhalten von x^23 dokumentieren: x^23 ergibt: x^23
- [webkit-ml0.101.0] A – Testausdrücke › A10b mehrstellige Exponenten: Verhalten von x^23 dokumentieren: x^23 ergibt: x^23
- [chromium-ml0.111.4] A – Testausdrücke › A10b mehrstellige Exponenten: Verhalten von x^23 dokumentieren: x^23 ergibt: x^23
- [firefox-ml0.111.4] A – Testausdrücke › A10b mehrstellige Exponenten: Verhalten von x^23 dokumentieren: x^23 ergibt: x^23
- [webkit-ml0.111.4] A – Testausdrücke › A10b mehrstellige Exponenten: Verhalten von x^23 dokumentieren: x^23 ergibt: x^23
- [webkit] C – Cursor, Navigation, Löschen, Auswahl › C03 Rücktaste physisch einzeln und wiederholt bis leer: Umgebungsartefakt (kein Produktfehler): 1× AudioContext fehlt in dieser Engine-Umgebung
- [sim-ios-iphone14] C – Cursor, Navigation, Löschen, Auswahl › C03 Rücktaste physisch einzeln und wiederholt bis leer: Umgebungsartefakt (kein Produktfehler): 1× AudioContext fehlt in dieser Engine-Umgebung
- [sim-ipad-quer] C – Cursor, Navigation, Löschen, Auswahl › C03 Rücktaste physisch einzeln und wiederholt bis leer: Umgebungsartefakt (kein Produktfehler): 1× AudioContext fehlt in dieser Engine-Umgebung
- [webkit-ml0.101.0] C – Cursor, Navigation, Löschen, Auswahl › C03 Rücktaste physisch einzeln und wiederholt bis leer: Umgebungsartefakt (kein Produktfehler): 1× AudioContext fehlt in dieser Engine-Umgebung
- [webkit-ml0.111.4] C – Cursor, Navigation, Löschen, Auswahl › C03 Rücktaste physisch einzeln und wiederholt bis leer: Umgebungsartefakt (kein Produktfehler): 1× AudioContext fehlt in dieser Engine-Umgebung
- [chromium] C – Cursor, Navigation, Löschen, Auswahl › C06 Bruchstruktur vollständig löschen (virtuelle Rücktaste, begrenzte Anzahl): Rücktasten bis leer: 4
- [firefox] C – Cursor, Navigation, Löschen, Auswahl › C06 Bruchstruktur vollständig löschen (virtuelle Rücktaste, begrenzte Anzahl): Rücktasten bis leer: 4
- [webkit] C – Cursor, Navigation, Löschen, Auswahl › C06 Bruchstruktur vollständig löschen (virtuelle Rücktaste, begrenzte Anzahl): Rücktasten bis leer: 4
- [edge] C – Cursor, Navigation, Löschen, Auswahl › C06 Bruchstruktur vollständig löschen (virtuelle Rücktaste, begrenzte Anzahl): Rücktasten bis leer: 4
- [chrome] C – Cursor, Navigation, Löschen, Auswahl › C06 Bruchstruktur vollständig löschen (virtuelle Rücktaste, begrenzte Anzahl): Rücktasten bis leer: 4
- [sim-android-pixel7] C – Cursor, Navigation, Löschen, Auswahl › C06 Bruchstruktur vollständig löschen (virtuelle Rücktaste, begrenzte Anzahl): Rücktasten bis leer: 4
- [sim-ios-iphone14] C – Cursor, Navigation, Löschen, Auswahl › C06 Bruchstruktur vollständig löschen (virtuelle Rücktaste, begrenzte Anzahl): Rücktasten bis leer: 4
- [sim-ipad-quer] C – Cursor, Navigation, Löschen, Auswahl › C06 Bruchstruktur vollständig löschen (virtuelle Rücktaste, begrenzte Anzahl): Rücktasten bis leer: 4
- [chromium-ml0.101.0] C – Cursor, Navigation, Löschen, Auswahl › C06 Bruchstruktur vollständig löschen (virtuelle Rücktaste, begrenzte Anzahl): Rücktasten bis leer: 4
- [firefox-ml0.101.0] C – Cursor, Navigation, Löschen, Auswahl › C06 Bruchstruktur vollständig löschen (virtuelle Rücktaste, begrenzte Anzahl): Rücktasten bis leer: 4
- [webkit-ml0.101.0] C – Cursor, Navigation, Löschen, Auswahl › C06 Bruchstruktur vollständig löschen (virtuelle Rücktaste, begrenzte Anzahl): Rücktasten bis leer: 4
- [chromium-ml0.111.4] C – Cursor, Navigation, Löschen, Auswahl › C06 Bruchstruktur vollständig löschen (virtuelle Rücktaste, begrenzte Anzahl): Rücktasten bis leer: 4
- [firefox-ml0.111.4] C – Cursor, Navigation, Löschen, Auswahl › C06 Bruchstruktur vollständig löschen (virtuelle Rücktaste, begrenzte Anzahl): Rücktasten bis leer: 4
- [webkit-ml0.111.4] C – Cursor, Navigation, Löschen, Auswahl › C06 Bruchstruktur vollständig löschen (virtuelle Rücktaste, begrenzte Anzahl): Rücktasten bis leer: 4
- [chromium] C – Cursor, Navigation, Löschen, Auswahl › C12 Pfeilnavigation durch Bruch: hinein, Nenner, hinaus, zurück: LaTeX nach Rücknavigation: \frac{1}{20}+3
- [firefox] C – Cursor, Navigation, Löschen, Auswahl › C12 Pfeilnavigation durch Bruch: hinein, Nenner, hinaus, zurück: LaTeX nach Rücknavigation: \frac{1}{20}+3
- [webkit] C – Cursor, Navigation, Löschen, Auswahl › C12 Pfeilnavigation durch Bruch: hinein, Nenner, hinaus, zurück: LaTeX nach Rücknavigation: \frac{1}{20}+3
- [edge] C – Cursor, Navigation, Löschen, Auswahl › C12 Pfeilnavigation durch Bruch: hinein, Nenner, hinaus, zurück: LaTeX nach Rücknavigation: \frac{1}{20}+3
- [chrome] C – Cursor, Navigation, Löschen, Auswahl › C12 Pfeilnavigation durch Bruch: hinein, Nenner, hinaus, zurück: LaTeX nach Rücknavigation: \frac{1}{20}+3
- [sim-android-pixel7] C – Cursor, Navigation, Löschen, Auswahl › C12 Pfeilnavigation durch Bruch: hinein, Nenner, hinaus, zurück: LaTeX nach Rücknavigation: \frac{1}{20}+3
- [sim-ios-iphone14] C – Cursor, Navigation, Löschen, Auswahl › C12 Pfeilnavigation durch Bruch: hinein, Nenner, hinaus, zurück: LaTeX nach Rücknavigation: \frac{1}{20}+3
- [sim-ipad-quer] C – Cursor, Navigation, Löschen, Auswahl › C12 Pfeilnavigation durch Bruch: hinein, Nenner, hinaus, zurück: LaTeX nach Rücknavigation: \frac{1}{20}+3
- [chromium-ml0.101.0] C – Cursor, Navigation, Löschen, Auswahl › C12 Pfeilnavigation durch Bruch: hinein, Nenner, hinaus, zurück: LaTeX nach Rücknavigation: \frac{1}{20}+3
- [firefox-ml0.101.0] C – Cursor, Navigation, Löschen, Auswahl › C12 Pfeilnavigation durch Bruch: hinein, Nenner, hinaus, zurück: LaTeX nach Rücknavigation: \frac{1}{20}+3
- [webkit-ml0.101.0] C – Cursor, Navigation, Löschen, Auswahl › C12 Pfeilnavigation durch Bruch: hinein, Nenner, hinaus, zurück: LaTeX nach Rücknavigation: \frac{1}{20}+3
- [chromium-ml0.111.4] C – Cursor, Navigation, Löschen, Auswahl › C12 Pfeilnavigation durch Bruch: hinein, Nenner, hinaus, zurück: LaTeX nach Rücknavigation: \frac{1}{20}+3
- [firefox-ml0.111.4] C – Cursor, Navigation, Löschen, Auswahl › C12 Pfeilnavigation durch Bruch: hinein, Nenner, hinaus, zurück: LaTeX nach Rücknavigation: \frac{1}{20}+3
- [webkit-ml0.111.4] C – Cursor, Navigation, Löschen, Auswahl › C12 Pfeilnavigation durch Bruch: hinein, Nenner, hinaus, zurück: LaTeX nach Rücknavigation: \frac{1}{20}+3
- [webkit] F – Fokus und Feldwechsel › F03 Rückkehr in ein Feld setzt Eingabe fort: Umgebungsartefakt (kein Produktfehler): 1× AudioContext fehlt in dieser Engine-Umgebung
- [sim-ios-iphone14] F – Fokus und Feldwechsel › F03 Rückkehr in ein Feld setzt Eingabe fort: Umgebungsartefakt (kein Produktfehler): 1× AudioContext fehlt in dieser Engine-Umgebung
- [sim-ipad-quer] F – Fokus und Feldwechsel › F03 Rückkehr in ein Feld setzt Eingabe fort: Umgebungsartefakt (kein Produktfehler): 1× AudioContext fehlt in dieser Engine-Umgebung
- [webkit-ml0.101.0] F – Fokus und Feldwechsel › F03 Rückkehr in ein Feld setzt Eingabe fort: Umgebungsartefakt (kein Produktfehler): 1× AudioContext fehlt in dieser Engine-Umgebung
- [webkit-ml0.111.4] F – Fokus und Feldwechsel › F03 Rückkehr in ein Feld setzt Eingabe fort: Umgebungsartefakt (kein Produktfehler): 1× AudioContext fehlt in dieser Engine-Umgebung
- [chromium] F – Fokus und Feldwechsel › F05 Enter verändert den Inhalt nicht und erzeugt keinen Fehler: change-Ereignis bei Enter: true
- [firefox] F – Fokus und Feldwechsel › F05 Enter verändert den Inhalt nicht und erzeugt keinen Fehler: change-Ereignis bei Enter: true
- [webkit] F – Fokus und Feldwechsel › F05 Enter verändert den Inhalt nicht und erzeugt keinen Fehler: change-Ereignis bei Enter: true
- [edge] F – Fokus und Feldwechsel › F05 Enter verändert den Inhalt nicht und erzeugt keinen Fehler: change-Ereignis bei Enter: true
- [chrome] F – Fokus und Feldwechsel › F05 Enter verändert den Inhalt nicht und erzeugt keinen Fehler: change-Ereignis bei Enter: true
- [sim-android-pixel7] F – Fokus und Feldwechsel › F05 Enter verändert den Inhalt nicht und erzeugt keinen Fehler: change-Ereignis bei Enter: true
- [sim-ios-iphone14] F – Fokus und Feldwechsel › F05 Enter verändert den Inhalt nicht und erzeugt keinen Fehler: change-Ereignis bei Enter: true
- [sim-ipad-quer] F – Fokus und Feldwechsel › F05 Enter verändert den Inhalt nicht und erzeugt keinen Fehler: change-Ereignis bei Enter: true
- [chromium-ml0.101.0] F – Fokus und Feldwechsel › F05 Enter verändert den Inhalt nicht und erzeugt keinen Fehler: change-Ereignis bei Enter: true
- [firefox-ml0.101.0] F – Fokus und Feldwechsel › F05 Enter verändert den Inhalt nicht und erzeugt keinen Fehler: change-Ereignis bei Enter: true
- [webkit-ml0.101.0] F – Fokus und Feldwechsel › F05 Enter verändert den Inhalt nicht und erzeugt keinen Fehler: change-Ereignis bei Enter: true
- [chromium-ml0.111.4] F – Fokus und Feldwechsel › F05 Enter verändert den Inhalt nicht und erzeugt keinen Fehler: change-Ereignis bei Enter: true
- [firefox-ml0.111.4] F – Fokus und Feldwechsel › F05 Enter verändert den Inhalt nicht und erzeugt keinen Fehler: change-Ereignis bei Enter: true
- [webkit-ml0.111.4] F – Fokus und Feldwechsel › F05 Enter verändert den Inhalt nicht und erzeugt keinen Fehler: change-Ereignis bei Enter: true
- [chromium] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 0 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [firefox] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 0 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [webkit] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 0 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [edge] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 0 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [chrome] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 0 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [sim-ios-iphone14] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 0 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [sim-ipad-quer] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 0 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [chromium-ml0.101.0] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 0 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [firefox-ml0.101.0] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 0 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [webkit-ml0.101.0] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 0 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [chromium] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 50 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [firefox] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 50 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [webkit] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 50 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [edge] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 50 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [chrome] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 50 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [sim-android-pixel7] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 50 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [sim-ios-iphone14] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 50 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [sim-ipad-quer] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 50 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [chromium-ml0.101.0] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 50 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [firefox-ml0.101.0] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 50 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [webkit-ml0.101.0] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 50 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [chromium-ml0.111.4] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 50 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [firefox-ml0.111.4] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 50 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [webkit-ml0.111.4] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 50 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [chromium] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 100 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [firefox] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 100 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [webkit] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 100 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [edge] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 100 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [chrome] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 100 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [sim-android-pixel7] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 100 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [sim-ios-iphone14] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 100 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [sim-ipad-quer] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 100 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [chromium-ml0.101.0] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 100 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [firefox-ml0.101.0] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 100 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [webkit-ml0.101.0] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 100 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [chromium-ml0.111.4] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 100 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [firefox-ml0.111.4] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 100 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [webkit-ml0.111.4] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 100 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [chromium] D – Diagnosebereich und Ladefehler › D03 Diagnose kopieren: Kopierergebnis: 18:39:15 Diagnose kopiert
- [firefox] D – Diagnosebereich und Ladefehler › D03 Diagnose kopieren: Kopierergebnis: 18:40:34 Diagnose kopiert
- [webkit] D – Diagnosebereich und Ladefehler › D03 Diagnose kopieren: Kopierergebnis: 18:42:08 Diagnose kopiert
- [edge] D – Diagnosebereich und Ladefehler › D03 Diagnose kopieren: Kopierergebnis: 18:56:14 Diagnose kopiert
- [chrome] D – Diagnosebereich und Ladefehler › D03 Diagnose kopieren: Kopierergebnis: 18:57:25 Diagnose kopiert
- [sim-android-pixel7] D – Diagnosebereich und Ladefehler › D03 Diagnose kopieren: Kopierergebnis: 18:58:14 Diagnose kopiert
- [sim-ios-iphone14] D – Diagnosebereich und Ladefehler › D03 Diagnose kopieren: Kopierergebnis: 18:59:27 Diagnose kopiert
- [sim-ipad-quer] D – Diagnosebereich und Ladefehler › D03 Diagnose kopieren: Kopierergebnis: 19:00:51 Diagnose kopiert
- [chromium-ml0.101.0] D – Diagnosebereich und Ladefehler › D03 Diagnose kopieren: Kopierergebnis: 19:01:35 Diagnose kopiert
- [firefox-ml0.101.0] D – Diagnosebereich und Ladefehler › D03 Diagnose kopieren: Kopierergebnis: 19:02:44 Diagnose kopiert
- [webkit-ml0.101.0] D – Diagnosebereich und Ladefehler › D03 Diagnose kopieren: Kopierergebnis: 19:04:12 Diagnose kopiert
- [chromium-ml0.111.4] D – Diagnosebereich und Ladefehler › D03 Diagnose kopieren: Kopierergebnis: 19:05:00 Diagnose kopiert
- [firefox-ml0.111.4] D – Diagnosebereich und Ladefehler › D03 Diagnose kopieren: Kopierergebnis: 19:06:14 Diagnose kopiert
- [webkit-ml0.111.4] D – Diagnosebereich und Ladefehler › D03 Diagnose kopieren: Kopierergebnis: 19:07:56 Diagnose kopiert
- [chromium] R – Responsive Darstellung › R01 Viewports: keine Überbreite, Tastenzielgröße: Hinweis Zielgröße < 44 px: phone-320x568: min. 37.5×48.0 px
- [firefox] R – Responsive Darstellung › R01 Viewports: keine Überbreite, Tastenzielgröße: Hinweis Zielgröße < 44 px: phone-320x568: min. 37.5×48.0 px
- [webkit] R – Responsive Darstellung › R01 Viewports: keine Überbreite, Tastenzielgröße: Hinweis Zielgröße < 44 px: phone-320x568: min. 37.5×48.0 px
- [edge] R – Responsive Darstellung › R01 Viewports: keine Überbreite, Tastenzielgröße: Hinweis Zielgröße < 44 px: phone-320x568: min. 37.5×48.0 px
- [chrome] R – Responsive Darstellung › R01 Viewports: keine Überbreite, Tastenzielgröße: Hinweis Zielgröße < 44 px: phone-320x568: min. 37.5×48.0 px
- [chromium-ml0.101.0] R – Responsive Darstellung › R01 Viewports: keine Überbreite, Tastenzielgröße: Hinweis Zielgröße < 44 px: phone-320x568: min. 37.5×48.0 px
- [firefox-ml0.101.0] R – Responsive Darstellung › R01 Viewports: keine Überbreite, Tastenzielgröße: Hinweis Zielgröße < 44 px: phone-320x568: min. 37.5×48.0 px
- [webkit-ml0.101.0] R – Responsive Darstellung › R01 Viewports: keine Überbreite, Tastenzielgröße: Hinweis Zielgröße < 44 px: phone-320x568: min. 37.5×48.0 px
- [chromium-ml0.111.4] R – Responsive Darstellung › R01 Viewports: keine Überbreite, Tastenzielgröße: Hinweis Zielgröße < 44 px: phone-320x568: min. 37.5×48.0 px
- [firefox-ml0.111.4] R – Responsive Darstellung › R01 Viewports: keine Überbreite, Tastenzielgröße: Hinweis Zielgröße < 44 px: phone-320x568: min. 37.5×48.0 px
- [webkit-ml0.111.4] R – Responsive Darstellung › R01 Viewports: keine Überbreite, Tastenzielgröße: Hinweis Zielgröße < 44 px: phone-320x568: min. 37.5×48.0 px
- [chromium] R – Responsive Darstellung › R03 Aktives Feld nach Tasteneingabe im sichtbaren Bereich: Feld D: {"y":34,"h":63,"vpH":720}
- [firefox] R – Responsive Darstellung › R03 Aktives Feld nach Tasteneingabe im sichtbaren Bereich: Feld D: {"y":34,"h":62,"vpH":720}
- [webkit] R – Responsive Darstellung › R03 Aktives Feld nach Tasteneingabe im sichtbaren Bereich: Feld D: {"y":36,"h":61,"vpH":720}
- [edge] R – Responsive Darstellung › R03 Aktives Feld nach Tasteneingabe im sichtbaren Bereich: Feld D: {"y":34,"h":63,"vpH":720}
- [chrome] R – Responsive Darstellung › R03 Aktives Feld nach Tasteneingabe im sichtbaren Bereich: Feld D: {"y":34,"h":63,"vpH":720}
- [sim-android-pixel7] R – Responsive Darstellung › R03 Aktives Feld nach Tasteneingabe im sichtbaren Bereich: Feld D: {"y":493,"h":63,"vpH":839}
- [sim-ios-iphone14] R – Responsive Darstellung › R03 Aktives Feld nach Tasteneingabe im sichtbaren Bereich: Feld D: {"y":20,"h":61,"vpH":664}
- [sim-ipad-quer] R – Responsive Darstellung › R03 Aktives Feld nach Tasteneingabe im sichtbaren Bereich: Feld D: {"y":462,"h":61,"vpH":810}
- [chromium-ml0.101.0] R – Responsive Darstellung › R03 Aktives Feld nach Tasteneingabe im sichtbaren Bereich: Feld D: {"y":34,"h":60,"vpH":720}
- [firefox-ml0.101.0] R – Responsive Darstellung › R03 Aktives Feld nach Tasteneingabe im sichtbaren Bereich: Feld D: {"y":34,"h":60,"vpH":720}
- [webkit-ml0.101.0] R – Responsive Darstellung › R03 Aktives Feld nach Tasteneingabe im sichtbaren Bereich: Feld D: {"y":36,"h":60,"vpH":720}
- [chromium-ml0.111.4] R – Responsive Darstellung › R03 Aktives Feld nach Tasteneingabe im sichtbaren Bereich: Feld D: {"y":34,"h":63,"vpH":720}
- [firefox-ml0.111.4] R – Responsive Darstellung › R03 Aktives Feld nach Tasteneingabe im sichtbaren Bereich: Feld D: {"y":34,"h":62,"vpH":720}
- [webkit-ml0.111.4] R – Responsive Darstellung › R03 Aktives Feld nach Tasteneingabe im sichtbaren Bereich: Feld D: {"y":36,"h":61,"vpH":720}
- [schnittstelle-chromium] S – Lösungsabschluss mit MathLive-Eingaben › S16 eindeutige Lösung: gekürzter Bruch physisch, ungekürzter Hinweis, gerundete Dezimalzahl virtuell: LaTeX a: \div6 · LaTeX b: x=0{,}67 · LaTeX b: x=0{,}66
- [schnittstelle-firefox] S – Lösungsabschluss mit MathLive-Eingaben › S16 eindeutige Lösung: gekürzter Bruch physisch, ungekürzter Hinweis, gerundete Dezimalzahl virtuell: LaTeX a: \div6 · LaTeX b: x=0{,}67 · LaTeX b: x=0{,}66
- [schnittstelle-webkit] S – Lösungsabschluss mit MathLive-Eingaben › S16 eindeutige Lösung: gekürzter Bruch physisch, ungekürzter Hinweis, gerundete Dezimalzahl virtuell: LaTeX a: \div6 · LaTeX b: x=0{,}67 · LaTeX b: x=0{,}66
- [schnittstelle-sim-iphone14] S – Lösungsabschluss mit MathLive-Eingaben › S16 eindeutige Lösung: gekürzter Bruch physisch, ungekürzter Hinweis, gerundete Dezimalzahl virtuell: LaTeX a: \div6 · LaTeX b: x=0{,}67 · LaTeX b: x=0{,}66
- [schnittstelle-chromium] S – Lösungsabschluss mit MathLive-Eingaben › S17 unlösbar: Aussage, ℝ falsch, ∅ (⚡-Taste) richtig: LaTeX a: -3x · LaTeX b: 5=7 · LaTeX d: \mathbb{R} · LaTeX d: \varnothing
- [schnittstelle-firefox] S – Lösungsabschluss mit MathLive-Eingaben › S17 unlösbar: Aussage, ℝ falsch, ∅ (⚡-Taste) richtig: LaTeX a: -3x · LaTeX b: 5=7 · LaTeX d: \mathbb{R} · LaTeX d: \varnothing
- [schnittstelle-webkit] S – Lösungsabschluss mit MathLive-Eingaben › S17 unlösbar: Aussage, ℝ falsch, ∅ (⚡-Taste) richtig: LaTeX a: -3x · LaTeX b: 5=7 · LaTeX d: \mathbb{R} · LaTeX d: \varnothing
- [schnittstelle-sim-iphone14] S – Lösungsabschluss mit MathLive-Eingaben › S17 unlösbar: Aussage, ℝ falsch, ∅ (⚡-Taste) richtig: LaTeX a: -3x · LaTeX b: 5=7 · LaTeX d: \mathbb{R} · LaTeX d: \varnothing
- [schnittstelle-chromium] S – Lösungsabschluss mit MathLive-Eingaben › S18 allgemeingültig: ℝ-Taste richtig, Variable z: LaTeX a: -2z · LaTeX b: 1=1 · LaTeX d: \varnothing · LaTeX d: \mathbb{R}
- [schnittstelle-firefox] S – Lösungsabschluss mit MathLive-Eingaben › S18 allgemeingültig: ℝ-Taste richtig, Variable z: LaTeX a: -2z · LaTeX b: 1=1 · LaTeX d: \varnothing · LaTeX d: \mathbb{R}
- [schnittstelle-webkit] S – Lösungsabschluss mit MathLive-Eingaben › S18 allgemeingültig: ℝ-Taste richtig, Variable z: LaTeX a: -2z · LaTeX b: 1=1 · LaTeX d: \varnothing · LaTeX d: \mathbb{R}
- [schnittstelle-chromium] S – MathLive-LaTeX wird vom Kern exakt gelesen › S01 Grundgleichung virtuell: LaTeX b: 3x-7=2x+5
- [schnittstelle-firefox] S – MathLive-LaTeX wird vom Kern exakt gelesen › S01 Grundgleichung virtuell: LaTeX b: 3x-7=2x+5
- [schnittstelle-webkit] S – MathLive-LaTeX wird vom Kern exakt gelesen › S01 Grundgleichung virtuell: LaTeX b: 3x-7=2x+5
- [schnittstelle-sim-iphone14] S – MathLive-LaTeX wird vom Kern exakt gelesen › S01 Grundgleichung virtuell: LaTeX b: 3x-7=2x+5
- [schnittstelle-chromium] S – MathLive-LaTeX wird vom Kern exakt gelesen › S02 Klammer mit negativem Faktor virtuell: LaTeX b: -3(2x-5)=x+1
- [schnittstelle-firefox] S – MathLive-LaTeX wird vom Kern exakt gelesen › S02 Klammer mit negativem Faktor virtuell: LaTeX b: -3(2x-5)=x+1
- [schnittstelle-webkit] S – MathLive-LaTeX wird vom Kern exakt gelesen › S02 Klammer mit negativem Faktor virtuell: LaTeX b: -3(2x-5)=x+1
- [schnittstelle-sim-iphone14] S – MathLive-LaTeX wird vom Kern exakt gelesen › S02 Klammer mit negativem Faktor virtuell: LaTeX b: -3(2x-5)=x+1
- [schnittstelle-chromium] S – MathLive-LaTeX wird vom Kern exakt gelesen › S03 Bruch virtuell, Nenner per Tap/Klick: LaTeX b: \frac{2x+3}{5}=7
- [schnittstelle-firefox] S – MathLive-LaTeX wird vom Kern exakt gelesen › S03 Bruch virtuell, Nenner per Tap/Klick: LaTeX b: \frac{2x+3}{5}=7
- [schnittstelle-webkit] S – MathLive-LaTeX wird vom Kern exakt gelesen › S03 Bruch virtuell, Nenner per Tap/Klick: LaTeX b: \frac{2x+3}{5}=7
- [schnittstelle-sim-iphone14] S – MathLive-LaTeX wird vom Kern exakt gelesen › S03 Bruch virtuell, Nenner per Tap/Klick: LaTeX b: \frac{2x+3}{5}=7
- [schnittstelle-chromium] S – MathLive-LaTeX wird vom Kern exakt gelesen › S04 einstelliger Bruch physisch (MathLive-Kurzform \frac73): LaTeX b: 3x=\frac73
- [schnittstelle-firefox] S – MathLive-LaTeX wird vom Kern exakt gelesen › S04 einstelliger Bruch physisch (MathLive-Kurzform \frac73): LaTeX b: 3x=\frac73
- [schnittstelle-webkit] S – MathLive-LaTeX wird vom Kern exakt gelesen › S04 einstelliger Bruch physisch (MathLive-Kurzform \frac73): LaTeX b: 3x=\frac73
- [schnittstelle-sim-iphone14] S – MathLive-LaTeX wird vom Kern exakt gelesen › S04 einstelliger Bruch physisch (MathLive-Kurzform \frac73): LaTeX b: 3x=\frac73
- [schnittstelle-chromium] S – MathLive-LaTeX wird vom Kern exakt gelesen › S05 Dezimalkomma virtuell und physisch: LaTeX b: 2{,}5x-1{,}75=0 · LaTeX c: 0{,}5x=1{,}25
- [schnittstelle-firefox] S – MathLive-LaTeX wird vom Kern exakt gelesen › S05 Dezimalkomma virtuell und physisch: LaTeX b: 2{,}5x-1{,}75=0 · LaTeX c: 0{,}5x=1{,}25
- [schnittstelle-webkit] S – MathLive-LaTeX wird vom Kern exakt gelesen › S05 Dezimalkomma virtuell und physisch: LaTeX b: 2{,}5x-1{,}75=0 · LaTeX c: 0{,}5x=1{,}25
- [schnittstelle-sim-iphone14] S – MathLive-LaTeX wird vom Kern exakt gelesen › S05 Dezimalkomma virtuell und physisch: LaTeX b: 2{,}5x-1{,}75=0 · LaTeX c: 0{,}5x=1{,}25
- [schnittstelle-chromium] S – MathLive-LaTeX wird vom Kern exakt gelesen › S06 Malpunkt virtuell und physisch (*), Minusklammer, Variable y: LaTeX b: 3\cdot y-(y-4)=10 · LaTeX c: 2\cdot(z+1)=2z+2
- [schnittstelle-firefox] S – MathLive-LaTeX wird vom Kern exakt gelesen › S06 Malpunkt virtuell und physisch (*), Minusklammer, Variable y: LaTeX b: 3\cdot y-(y-4)=10 · LaTeX c: 2\cdot(z+1)=2z+2
- [schnittstelle-webkit] S – MathLive-LaTeX wird vom Kern exakt gelesen › S06 Malpunkt virtuell und physisch (*), Minusklammer, Variable y: LaTeX b: 3\cdot y-(y-4)=10 · LaTeX c: 2\cdot(z+1)=2z+2
- [schnittstelle-sim-iphone14] S – MathLive-LaTeX wird vom Kern exakt gelesen › S06 Malpunkt virtuell und physisch (*), Minusklammer, Variable y: LaTeX b: 3\cdot y-(y-4)=10 · LaTeX c: 2\cdot(z+1)=2z+2
- [schnittstelle-chromium] S – MathLive-LaTeX wird vom Kern exakt gelesen › S07 unlösbar virtuell: LaTeX b: 3x+5=3x+7
- [schnittstelle-firefox] S – MathLive-LaTeX wird vom Kern exakt gelesen › S07 unlösbar virtuell: LaTeX b: 3x+5=3x+7
- [schnittstelle-webkit] S – MathLive-LaTeX wird vom Kern exakt gelesen › S07 unlösbar virtuell: LaTeX b: 3x+5=3x+7
- [schnittstelle-sim-iphone14] S – MathLive-LaTeX wird vom Kern exakt gelesen › S07 unlösbar virtuell: LaTeX b: 3x+5=3x+7
- [schnittstelle-chromium] S – MathLive-LaTeX wird vom Kern exakt gelesen › S08 Fehlerfälle: leerer Bruch E03, Potenz E06, Wurzel E06, fremde Variable E05, Komma ohne Ziffer E03: LaTeX b: \frac{=3}{\placeholder{}} · LaTeX c: x^2=4 · LaTeX a: \sqrt{x=2} · LaTeX a: \sqrt{x}=2 · LaTeX d: x+y=4
- [schnittstelle-firefox] S – MathLive-LaTeX wird vom Kern exakt gelesen › S08 Fehlerfälle: leerer Bruch E03, Potenz E06, Wurzel E06, fremde Variable E05, Komma ohne Ziffer E03: LaTeX b: \frac{=3}{\placeholder{}} · LaTeX c: x^2=4 · LaTeX a: \sqrt{x=2} · LaTeX a: \sqrt{x}=2 · LaTeX d: x+y=4
- [schnittstelle-webkit] S – MathLive-LaTeX wird vom Kern exakt gelesen › S08 Fehlerfälle: leerer Bruch E03, Potenz E06, Wurzel E06, fremde Variable E05, Komma ohne Ziffer E03: LaTeX b: \frac{=3}{\placeholder{}} · LaTeX c: x^2=4 · LaTeX a: \sqrt{x=2} · LaTeX a: \sqrt{x}=2 · LaTeX d: x+y=4
- [schnittstelle-sim-iphone14] S – MathLive-LaTeX wird vom Kern exakt gelesen › S08 Fehlerfälle: leerer Bruch E03, Potenz E06, Wurzel E06, fremde Variable E05, Komma ohne Ziffer E03: LaTeX b: \frac{=3}{\placeholder{}} · LaTeX c: x^2=4 · LaTeX a: \sqrt{x=2} · LaTeX a: \sqrt{x}=2 · LaTeX d: x+y=4
- [schnittstelle-chromium] S – MathLive-LaTeX wird vom Kern exakt gelesen › S09 Komma ohne vorangehende Ziffer physisch → E03: LaTeX b: x=,5
- [schnittstelle-firefox] S – MathLive-LaTeX wird vom Kern exakt gelesen › S09 Komma ohne vorangehende Ziffer physisch → E03: LaTeX b: x=,5
- [schnittstelle-webkit] S – MathLive-LaTeX wird vom Kern exakt gelesen › S09 Komma ohne vorangehende Ziffer physisch → E03: LaTeX b: x=,5
- [schnittstelle-sim-iphone14] S – MathLive-LaTeX wird vom Kern exakt gelesen › S09 Komma ohne vorangehende Ziffer physisch → E03: LaTeX b: x=,5
- [schnittstelle-chromium] S – MathLive-LaTeX wird vom Kern exakt gelesen › S10 Operationen aus Feld A: T, −5x−6, ÷3, ·(−2): LaTeX a: T · LaTeX a: -5x-6 · LaTeX a: \div3 · LaTeX a: \cdot(-2) · LaTeX a: \cdot0 · LaTeX a: \div x
- [schnittstelle-firefox] S – MathLive-LaTeX wird vom Kern exakt gelesen › S10 Operationen aus Feld A: T, −5x−6, ÷3, ·(−2): LaTeX a: T · LaTeX a: -5x-6 · LaTeX a: \div3 · LaTeX a: \cdot(-2) · LaTeX a: \cdot0 · LaTeX a: \div x
- [schnittstelle-webkit] S – MathLive-LaTeX wird vom Kern exakt gelesen › S10 Operationen aus Feld A: T, −5x−6, ÷3, ·(−2): LaTeX a: T · LaTeX a: -5x-6 · LaTeX a: \div3 · LaTeX a: \cdot(-2) · LaTeX a: \cdot0 · LaTeX a: \div x
- [schnittstelle-sim-iphone14] S – MathLive-LaTeX wird vom Kern exakt gelesen › S10 Operationen aus Feld A: T, −5x−6, ÷3, ·(−2): LaTeX a: T · LaTeX a: -5x-6 · LaTeX a: \div3 · LaTeX a: \cdot(-2) · LaTeX a: \cdot0 · LaTeX a: \div x
- [schnittstelle-chromium] S – Schrittprüfung mit MathLive-Eingaben › S12 Äquivalenzumformung −6 richtig, einseitig, falsche Operation: LaTeX a: -6 · LaTeX b: 3x=9 · LaTeX a: -6 · LaTeX b: 3x=15 · LaTeX a: -6 · LaTeX b: x=3
- [schnittstelle-firefox] S – Schrittprüfung mit MathLive-Eingaben › S12 Äquivalenzumformung −6 richtig, einseitig, falsche Operation: LaTeX a: -6 · LaTeX b: 3x=9 · LaTeX a: -6 · LaTeX b: 3x=15 · LaTeX a: -6 · LaTeX b: x=3
- [schnittstelle-webkit] S – Schrittprüfung mit MathLive-Eingaben › S12 Äquivalenzumformung −6 richtig, einseitig, falsche Operation: LaTeX a: -6 · LaTeX b: 3x=9 · LaTeX a: -6 · LaTeX b: 3x=15 · LaTeX a: -6 · LaTeX b: x=3
- [schnittstelle-sim-iphone14] S – Schrittprüfung mit MathLive-Eingaben › S12 Äquivalenzumformung −6 richtig, einseitig, falsche Operation: LaTeX a: -6 · LaTeX b: 3x=9 · LaTeX a: -6 · LaTeX b: 3x=15 · LaTeX a: -6 · LaTeX b: x=3
- [schnittstelle-chromium] S – Schrittprüfung mit MathLive-Eingaben › S13 Termumformung T: Klammer richtig und falsch aufgelöst, Seitenwechsel: LaTeX a: T · LaTeX b: -6x+12=18 · LaTeX a: T · LaTeX b: -6x-4=18 · LaTeX a: T · LaTeX b: 18=-3(2x-4)
- [schnittstelle-firefox] S – Schrittprüfung mit MathLive-Eingaben › S13 Termumformung T: Klammer richtig und falsch aufgelöst, Seitenwechsel: LaTeX a: T · LaTeX b: -6x+12=18 · LaTeX a: T · LaTeX b: -6x-4=18 · LaTeX a: T · LaTeX b: 18=-3(2x-4)
- [schnittstelle-webkit] S – Schrittprüfung mit MathLive-Eingaben › S13 Termumformung T: Klammer richtig und falsch aufgelöst, Seitenwechsel: LaTeX a: T · LaTeX b: -6x+12=18 · LaTeX a: T · LaTeX b: -6x-4=18 · LaTeX a: T · LaTeX b: 18=-3(2x-4)
- [schnittstelle-sim-iphone14] S – Schrittprüfung mit MathLive-Eingaben › S13 Termumformung T: Klammer richtig und falsch aufgelöst, Seitenwechsel: LaTeX a: T · LaTeX b: -6x+12=18 · LaTeX a: T · LaTeX b: -6x-4=18 · LaTeX a: T · LaTeX b: 18=-3(2x-4)
- [schnittstelle-chromium] S – Schrittprüfung mit MathLive-Eingaben › S14 Division mit Bruchergebnis, Multiplikation mit negativer Zahl, Variable z: LaTeX a: \div6 · LaTeX b: z=\frac46 · LaTeX a: \cdot(-1) · LaTeX b: z=-3
- [schnittstelle-firefox] S – Schrittprüfung mit MathLive-Eingaben › S14 Division mit Bruchergebnis, Multiplikation mit negativer Zahl, Variable z: LaTeX a: \div6 · LaTeX b: z=\frac46 · LaTeX a: \cdot(-1) · LaTeX b: z=-3
- [schnittstelle-webkit] S – Schrittprüfung mit MathLive-Eingaben › S14 Division mit Bruchergebnis, Multiplikation mit negativer Zahl, Variable z: LaTeX a: \div6 · LaTeX b: z=\frac46 · LaTeX a: \cdot(-1) · LaTeX b: z=-3
- [schnittstelle-sim-iphone14] S – Schrittprüfung mit MathLive-Eingaben › S14 Division mit Bruchergebnis, Multiplikation mit negativer Zahl, Variable z: LaTeX a: \div6 · LaTeX b: z=\frac46 · LaTeX a: \cdot(-1) · LaTeX b: z=-3
- [schnittstelle-chromium] S – Schrittprüfung mit MathLive-Eingaben › S15 Fehlerfälle über die Tastatur: ÷0, ·0, fremde Variable, unvollständig: LaTeX a: \div0 · LaTeX b: x=3 · LaTeX a: \cdot0 · LaTeX b: 0=0 · LaTeX a: T · LaTeX b: x+y=4 · LaTeX a: \div3 · LaTeX b: x=\frac{\placeholder{}}{\placeholder{}}
- [schnittstelle-firefox] S – Schrittprüfung mit MathLive-Eingaben › S15 Fehlerfälle über die Tastatur: ÷0, ·0, fremde Variable, unvollständig: LaTeX a: \div0 · LaTeX b: x=3 · LaTeX a: \cdot0 · LaTeX b: 0=0 · LaTeX a: T · LaTeX b: x+y=4 · LaTeX a: \div3 · LaTeX b: x=\frac{\placeholder{}}{\placeholder{}}
- [schnittstelle-webkit] S – Schrittprüfung mit MathLive-Eingaben › S15 Fehlerfälle über die Tastatur: ÷0, ·0, fremde Variable, unvollständig: LaTeX a: \div0 · LaTeX b: x=3 · LaTeX a: \cdot0 · LaTeX b: 0=0 · LaTeX a: T · LaTeX b: x+y=4 · LaTeX a: \div3 · LaTeX b: x=\frac{\placeholder{}}{\placeholder{}}
- [schnittstelle-sim-iphone14] S – Schrittprüfung mit MathLive-Eingaben › S15 Fehlerfälle über die Tastatur: ÷0, ·0, fremde Variable, unvollständig: LaTeX a: \div0 · LaTeX b: x=3 · LaTeX a: \cdot0 · LaTeX b: 0=0 · LaTeX a: T · LaTeX b: x+y=4 · LaTeX a: \div3 · LaTeX b: x=\frac{\placeholder{}}{\placeholder{}}
- [oberflaeche-chromium] BF – Barrierefreiheit › BF01 axe-core in allen Zuständen: Start, Fehler, Hinweis, Lösungsmenge, gelöst mit Belohnung: axe bekannt (Start): aria-input-field-name: #operation,span[aria-label=""] | aria-input-field-name: #nextEq,.ML__keyboard-sink[role="textbox"][aria-autocomplete="none"] | color-contrast: .background-choice-hint | color-contrast: #nextEq,.ML__text | color-contrast: .keypad-title | nested-interactive: #operation | nested-interactive: #nextEq · axe bekannt (Fehlermeldung): aria-input-field-name: #operation,span[aria-label=""] | color-contrast: .background-choice-hint | color-contrast: .keypad-title | nested-interactive: #operation | nested-interactive: #nextEq · axe bekannt (Hinweis): aria-input-field-name: #operation,.ML__keyboard-sink[aria-label=""][role="textbox"] | aria-input-field-name: #nextEq,.ML__keyboard-sink[aria-label=""][role="textbox"] | color-contrast: .background-choice-hint | color-contrast: #nextEq,.ML__text | color-contrast: .keypad-title | nested-interactive: #operation | nested-interactive: #nextEq · axe bekannt (Lösungsmenge): aria-input-field-name: #operation,.ML__keyboard-sink[role="textbox"][aria-autocomplete="none"] | aria-input-field-name: #nextEq,.ML__keyboard-sink[aria-label=""][role="textbox"] | aria-input-field-name: #menge,.ML__keyboard-sink[aria-label=""][role="textbox"] | color-contrast: .background-choice-hint | color-contrast: #nextEq,.ML__text | color-contrast: .keypad-title | nested-interactive: #operation | nested-interactive: #nextEq | nested-interactive: #menge · axe bekannt (gelöst mit Belohnung): aria-input-field-name: #menge,.ML__keyboard-sink[aria-label=""][role="textbox"] | color-contrast: .background-choice-hint | color-contrast: .keypad-title | nested-interactive: #menge
- [oberflaeche-firefox] BF – Barrierefreiheit › BF01 axe-core in allen Zuständen: Start, Fehler, Hinweis, Lösungsmenge, gelöst mit Belohnung: axe bekannt (Start): aria-input-field-name: #operation,span[aria-label=""] | aria-input-field-name: #nextEq,.ML__keyboard-sink[role="textbox"][aria-autocomplete="none"] | color-contrast: .background-choice-hint | color-contrast: #nextEq,.ML__text | color-contrast: .keypad-title | nested-interactive: #operation | nested-interactive: #nextEq · axe bekannt (Fehlermeldung): aria-input-field-name: #operation,span[aria-label=""] | color-contrast: .background-choice-hint | color-contrast: .keypad-title | nested-interactive: #operation | nested-interactive: #nextEq · axe bekannt (Hinweis): aria-input-field-name: #operation,.ML__keyboard-sink[aria-label=""][role="textbox"] | aria-input-field-name: #nextEq,.ML__keyboard-sink[aria-label=""][role="textbox"] | color-contrast: .background-choice-hint | color-contrast: #nextEq,.ML__text | color-contrast: .keypad-title | nested-interactive: #operation | nested-interactive: #nextEq · axe bekannt (Lösungsmenge): aria-input-field-name: #operation,.ML__keyboard-sink[role="textbox"][aria-autocomplete="none"] | aria-input-field-name: #nextEq,.ML__keyboard-sink[aria-label=""][role="textbox"] | aria-input-field-name: #menge,.ML__keyboard-sink[aria-label=""][role="textbox"] | color-contrast: .background-choice-hint | color-contrast: #nextEq,.ML__text | color-contrast: .keypad-title | nested-interactive: #operation | nested-interactive: #nextEq | nested-interactive: #menge · axe bekannt (gelöst mit Belohnung): aria-input-field-name: #menge,.ML__keyboard-sink[aria-label=""][role="textbox"] | color-contrast: .background-choice-hint | color-contrast: .keypad-title | nested-interactive: #menge
- [oberflaeche-sim-iphone14] BF – Barrierefreiheit › BF01 axe-core in allen Zuständen: Start, Fehler, Hinweis, Lösungsmenge, gelöst mit Belohnung: axe bekannt (Start): aria-input-field-name: #operation,span[aria-label=""] | aria-input-field-name: #nextEq,.ML__keyboard-sink[role="textbox"][aria-autocomplete="none"] | color-contrast: .background-choice-hint | color-contrast: #nextEq,.ML__text | color-contrast: .keypad-title | nested-interactive: #operation | nested-interactive: #nextEq · axe bekannt (Fehlermeldung): aria-input-field-name: #operation,span[aria-label=""] | color-contrast: .background-choice-hint | color-contrast: .keypad-title | nested-interactive: #operation | nested-interactive: #nextEq · axe bekannt (Hinweis): aria-input-field-name: #operation,.ML__keyboard-sink[aria-label=""][role="textbox"] | aria-input-field-name: #nextEq,.ML__keyboard-sink[aria-label=""][role="textbox"] | color-contrast: .background-choice-hint | color-contrast: #nextEq,.ML__text | color-contrast: .keypad-title | nested-interactive: #operation | nested-interactive: #nextEq · axe bekannt (Lösungsmenge): aria-input-field-name: #operation,.ML__keyboard-sink[role="textbox"][aria-autocomplete="none"] | aria-input-field-name: #nextEq,.ML__keyboard-sink[aria-label=""][role="textbox"] | aria-input-field-name: #menge,.ML__keyboard-sink[aria-label=""][role="textbox"] | color-contrast: .background-choice-hint | color-contrast: #nextEq,.ML__text | color-contrast: .keypad-title | nested-interactive: #operation | nested-interactive: #nextEq | nested-interactive: #menge · axe bekannt (gelöst mit Belohnung): aria-input-field-name: #menge,.ML__keyboard-sink[aria-label=""][role="textbox"] | color-contrast: .background-choice-hint | color-contrast: .keypad-title | nested-interactive: #menge
- [oberflaeche-sim-pixel7] BF – Barrierefreiheit › BF01 axe-core in allen Zuständen: Start, Fehler, Hinweis, Lösungsmenge, gelöst mit Belohnung: axe bekannt (Start): aria-input-field-name: #operation,span[aria-label=""] | aria-input-field-name: #nextEq,.ML__keyboard-sink[role="textbox"][aria-autocomplete="none"] | color-contrast: .background-choice-hint | color-contrast: #nextEq,.ML__text | color-contrast: .keypad-title | nested-interactive: #operation | nested-interactive: #nextEq · axe bekannt (Fehlermeldung): aria-input-field-name: #operation,span[aria-label=""] | color-contrast: .background-choice-hint | color-contrast: .keypad-title | nested-interactive: #operation | nested-interactive: #nextEq · axe bekannt (Hinweis): aria-input-field-name: #operation,.ML__keyboard-sink[aria-label=""][role="textbox"] | aria-input-field-name: #nextEq,.ML__keyboard-sink[aria-label=""][role="textbox"] | color-contrast: .background-choice-hint | color-contrast: #nextEq,.ML__text | color-contrast: .keypad-title | nested-interactive: #operation | nested-interactive: #nextEq · axe bekannt (Lösungsmenge): aria-input-field-name: #operation,.ML__keyboard-sink[role="textbox"][aria-autocomplete="none"] | aria-input-field-name: #nextEq,.ML__keyboard-sink[aria-label=""][role="textbox"] | aria-input-field-name: #menge,.ML__keyboard-sink[aria-label=""][role="textbox"] | color-contrast: .background-choice-hint | color-contrast: #nextEq,.ML__text | color-contrast: .keypad-title | nested-interactive: #operation | nested-interactive: #nextEq | nested-interactive: #menge · axe bekannt (gelöst mit Belohnung): aria-input-field-name: #menge,.ML__keyboard-sink[aria-label=""][role="textbox"] | color-contrast: .background-choice-hint | color-contrast: .keypad-title | nested-interactive: #menge
- [gebuendelt-chromium] BF – Barrierefreiheit › BF01 axe-core in allen Zuständen: Start, Fehler, Hinweis, Lösungsmenge, gelöst mit Belohnung: axe bekannt (Start): aria-input-field-name: #operation,span[aria-label=""] | aria-input-field-name: #nextEq,.ML__keyboard-sink[role="textbox"][aria-autocomplete="none"] | color-contrast: .background-choice-hint | color-contrast: #nextEq,.ML__text | color-contrast: .keypad-title | nested-interactive: #operation | nested-interactive: #nextEq · axe bekannt (Fehlermeldung): aria-input-field-name: #operation,span[aria-label=""] | color-contrast: .background-choice-hint | color-contrast: .keypad-title | nested-interactive: #operation | nested-interactive: #nextEq · axe bekannt (Hinweis): aria-input-field-name: #operation,.ML__keyboard-sink[aria-label=""][role="textbox"] | aria-input-field-name: #nextEq,.ML__keyboard-sink[aria-label=""][role="textbox"] | color-contrast: .background-choice-hint | color-contrast: #nextEq,.ML__text | color-contrast: .keypad-title | nested-interactive: #operation | nested-interactive: #nextEq · axe bekannt (Lösungsmenge): aria-input-field-name: #operation,.ML__keyboard-sink[role="textbox"][aria-autocomplete="none"] | aria-input-field-name: #nextEq,.ML__keyboard-sink[aria-label=""][role="textbox"] | aria-input-field-name: #menge,.ML__keyboard-sink[aria-label=""][role="textbox"] | color-contrast: .background-choice-hint | color-contrast: #nextEq,.ML__text | color-contrast: .keypad-title | nested-interactive: #operation | nested-interactive: #nextEq | nested-interactive: #menge · axe bekannt (gelöst mit Belohnung): aria-input-field-name: #menge,.ML__keyboard-sink[aria-label=""][role="textbox"] | color-contrast: .background-choice-hint | color-contrast: .keypad-title | nested-interactive: #menge
- [gebuendelt-firefox] BF – Barrierefreiheit › BF01 axe-core in allen Zuständen: Start, Fehler, Hinweis, Lösungsmenge, gelöst mit Belohnung: axe bekannt (Start): aria-input-field-name: #operation,span[aria-label=""] | aria-input-field-name: #nextEq,.ML__keyboard-sink[role="textbox"][aria-autocomplete="none"] | color-contrast: .background-choice-hint | color-contrast: #nextEq,.ML__text | color-contrast: .keypad-title | nested-interactive: #operation | nested-interactive: #nextEq · axe bekannt (Fehlermeldung): aria-input-field-name: #operation,span[aria-label=""] | color-contrast: .background-choice-hint | color-contrast: .keypad-title | nested-interactive: #operation | nested-interactive: #nextEq · axe bekannt (Hinweis): aria-input-field-name: #operation,.ML__keyboard-sink[aria-label=""][role="textbox"] | aria-input-field-name: #nextEq,.ML__keyboard-sink[aria-label=""][role="textbox"] | color-contrast: .background-choice-hint | color-contrast: #nextEq,.ML__text | color-contrast: .keypad-title | nested-interactive: #operation | nested-interactive: #nextEq · axe bekannt (Lösungsmenge): aria-input-field-name: #operation,.ML__keyboard-sink[role="textbox"][aria-autocomplete="none"] | aria-input-field-name: #nextEq,.ML__keyboard-sink[aria-label=""][role="textbox"] | aria-input-field-name: #menge,.ML__keyboard-sink[aria-label=""][role="textbox"] | color-contrast: .background-choice-hint | color-contrast: #nextEq,.ML__text | color-contrast: .keypad-title | nested-interactive: #operation | nested-interactive: #nextEq | nested-interactive: #menge · axe bekannt (gelöst mit Belohnung): aria-input-field-name: #menge,.ML__keyboard-sink[aria-label=""][role="textbox"] | color-contrast: .background-choice-hint | color-contrast: .keypad-title | nested-interactive: #menge
- [gebuendelt-webkit] BF – Barrierefreiheit › BF01 axe-core in allen Zuständen: Start, Fehler, Hinweis, Lösungsmenge, gelöst mit Belohnung: axe bekannt (Start): aria-input-field-name: #operation,span[aria-label=""] | aria-input-field-name: #nextEq,.ML__keyboard-sink[role="textbox"][aria-autocomplete="none"] | color-contrast: .background-choice-hint | color-contrast: #nextEq,.ML__text | color-contrast: .keypad-title | nested-interactive: #operation | nested-interactive: #nextEq · axe bekannt (Fehlermeldung): aria-input-field-name: #operation,span[aria-label=""] | color-contrast: .background-choice-hint | color-contrast: .keypad-title | nested-interactive: #operation | nested-interactive: #nextEq · axe bekannt (Hinweis): aria-input-field-name: #operation,.ML__keyboard-sink[aria-label=""][role="textbox"] | aria-input-field-name: #nextEq,.ML__keyboard-sink[aria-label=""][role="textbox"] | color-contrast: .background-choice-hint | color-contrast: #nextEq,.ML__text | color-contrast: .keypad-title | nested-interactive: #operation | nested-interactive: #nextEq · axe bekannt (Lösungsmenge): aria-input-field-name: #operation,.ML__keyboard-sink[role="textbox"][aria-autocomplete="none"] | aria-input-field-name: #nextEq,.ML__keyboard-sink[aria-label=""][role="textbox"] | aria-input-field-name: #menge,.ML__keyboard-sink[aria-label=""][role="textbox"] | color-contrast: .background-choice-hint | color-contrast: #nextEq,.ML__text | color-contrast: .keypad-title | nested-interactive: #operation | nested-interactive: #nextEq | nested-interactive: #menge · axe bekannt (gelöst mit Belohnung): aria-input-field-name: #menge,.ML__keyboard-sink[aria-label=""][role="textbox"] | color-contrast: .background-choice-hint | color-contrast: .keypad-title | nested-interactive: #menge
- [gebuendelt-sim-iphone14] BF – Barrierefreiheit › BF01 axe-core in allen Zuständen: Start, Fehler, Hinweis, Lösungsmenge, gelöst mit Belohnung: axe bekannt (Start): aria-input-field-name: #operation,span[aria-label=""] | aria-input-field-name: #nextEq,.ML__keyboard-sink[role="textbox"][aria-autocomplete="none"] | color-contrast: .background-choice-hint | color-contrast: #nextEq,.ML__text | color-contrast: .keypad-title | nested-interactive: #operation | nested-interactive: #nextEq · axe bekannt (Fehlermeldung): aria-input-field-name: #operation,span[aria-label=""] | color-contrast: .background-choice-hint | color-contrast: .keypad-title | nested-interactive: #operation | nested-interactive: #nextEq · axe bekannt (Hinweis): aria-input-field-name: #operation,.ML__keyboard-sink[aria-label=""][role="textbox"] | aria-input-field-name: #nextEq,.ML__keyboard-sink[aria-label=""][role="textbox"] | color-contrast: .background-choice-hint | color-contrast: #nextEq,.ML__text | color-contrast: .keypad-title | nested-interactive: #operation | nested-interactive: #nextEq · axe bekannt (Lösungsmenge): aria-input-field-name: #operation,.ML__keyboard-sink[role="textbox"][aria-autocomplete="none"] | aria-input-field-name: #nextEq,.ML__keyboard-sink[aria-label=""][role="textbox"] | aria-input-field-name: #menge,.ML__keyboard-sink[aria-label=""][role="textbox"] | color-contrast: .background-choice-hint | color-contrast: #nextEq,.ML__text | color-contrast: .keypad-title | nested-interactive: #operation | nested-interactive: #nextEq | nested-interactive: #menge · axe bekannt (gelöst mit Belohnung): aria-input-field-name: #menge,.ML__keyboard-sink[aria-label=""][role="textbox"] | color-contrast: .background-choice-hint | color-contrast: .keypad-title | nested-interactive: #menge
- [oberflaeche-chromium] BF – Barrierefreiheit › BF03 Bedienung nur mit der Tastatur: Tab erreicht alle Bedienelemente, Aufgabe lösbar ohne Maus: Tab-Reihenfolge: Hellgrau → Lavendel → Pastellblau → Pastellgrün → Pastellapricot → Pastellrosa → Level 1 → Level 2 → Level 3 → Level 4 → Level 5 → newTask → operation → nextEq → check → 7 → 8 → 9 → 4 → 5 → 6 → 1 → 2 → 3 → Rücktaste → 0 → Komma → plus → minus → mal → geteilt → Klammer auf → Klammer zu → Bruch → Wurzel → x → y → z → Termumformung → Reelle Zahlen → Leere Menge → gleich → Lineare Gleichungen 
- [gebuendelt-chromium] BF – Barrierefreiheit › BF03 Bedienung nur mit der Tastatur: Tab erreicht alle Bedienelemente, Aufgabe lösbar ohne Maus: Tab-Reihenfolge: Hellgrau → Lavendel → Pastellblau → Pastellgrün → Pastellapricot → Pastellrosa → Level 1 → Level 2 → Level 3 → Level 4 → Level 5 → newTask → operation → nextEq → check → 7 → 8 → 9 → 4 → 5 → 6 → 1 → 2 → 3 → Rücktaste → 0 → Komma → plus → minus → mal → geteilt → Klammer auf → Klammer zu → Bruch → Wurzel → x → y → z → Termumformung → Reelle Zahlen → Leere Menge → gleich → Lineare Gleichungen 
- [gebuendelt-firefox] BF – Barrierefreiheit › BF03 Bedienung nur mit der Tastatur: Tab erreicht alle Bedienelemente, Aufgabe lösbar ohne Maus: Tab-Reihenfolge: Hellgrau → Lavendel → Pastellblau → Pastellgrün → Pastellapricot → Pastellrosa → Level 1 → Level 2 → Level 3 → Level 4 → Level 5 → newTask → operation → nextEq → check → 7 → 8 → 9 → 4 → 5 → 6 → 1 → 2 → 3 → Rücktaste → 0 → Komma → plus → minus → mal → geteilt → Klammer auf → Klammer zu → Bruch → Wurzel → x → y → z → Termumformung → Reelle Zahlen → Leere Menge → gleich → Lineare Gleichungen 
- [gebuendelt-webkit] BF – Barrierefreiheit › BF03 Bedienung nur mit der Tastatur: Tab erreicht alle Bedienelemente, Aufgabe lösbar ohne Maus: Tab-Reihenfolge: Hellgrau → Lavendel → Pastellblau → Pastellgrün → Pastellapricot → Pastellrosa → Level 1 → Level 2 → Level 3 → Level 4 → Level 5 → newTask → operation → nextEq → check → 7 → 8 → 9 → 4 → 5 → 6 → 1 → 2 → 3 → Rücktaste → 0 → Komma → plus → minus → mal → geteilt → Klammer auf → Klammer zu → Bruch → Wurzel → x → y → z → Termumformung → Reelle Zahlen → Leere Menge → gleich → Lineare Gleichungen 
- [oberflaeche-chromium] BF – Barrierefreiheit › BF04 Sichtbarer Tastaturfokus auf Knöpfen und Tasten: Knöpfe ohne Fokusrahmen (programmatischer Fokus): keine
- [oberflaeche-firefox] BF – Barrierefreiheit › BF04 Sichtbarer Tastaturfokus auf Knöpfen und Tasten: Knöpfe ohne Fokusrahmen (programmatischer Fokus): keine
- [oberflaeche-webkit] BF – Barrierefreiheit › BF04 Sichtbarer Tastaturfokus auf Knöpfen und Tasten: Knöpfe ohne Fokusrahmen (programmatischer Fokus): keine
- [gebuendelt-chromium] BF – Barrierefreiheit › BF04 Sichtbarer Tastaturfokus auf Knöpfen und Tasten: Knöpfe ohne Fokusrahmen (programmatischer Fokus): keine
- [gebuendelt-firefox] BF – Barrierefreiheit › BF04 Sichtbarer Tastaturfokus auf Knöpfen und Tasten: Knöpfe ohne Fokusrahmen (programmatischer Fokus): keine
- [gebuendelt-webkit] BF – Barrierefreiheit › BF04 Sichtbarer Tastaturfokus auf Knöpfen und Tasten: Knöpfe ohne Fokusrahmen (programmatischer Fokus): keine
- [oberflaeche-webkit] B – Belohnungen (Original P78/B201) › B03 Sonderfall: keine Belohnung bei Aussage oder falscher Lösungsmenge, erst nach richtiger (∅): Umgebung: 1× AudioContext fehlt (WebKit/Windows), ausgenommen
- [oberflaeche-sim-iphone14] B – Belohnungen (Original P78/B201) › B03 Sonderfall: keine Belohnung bei Aussage oder falscher Lösungsmenge, erst nach richtiger (∅): Umgebung: 1× AudioContext fehlt (WebKit/Windows), ausgenommen
- [gebuendelt-webkit] B – Belohnungen (Original P78/B201) › B03 Sonderfall: keine Belohnung bei Aussage oder falscher Lösungsmenge, erst nach richtiger (∅): Umgebung: 1× AudioContext fehlt (WebKit/Windows), ausgenommen
- [gebuendelt-sim-iphone14] B – Belohnungen (Original P78/B201) › B03 Sonderfall: keine Belohnung bei Aussage oder falscher Lösungsmenge, erst nach richtiger (∅): Umgebung: 1× AudioContext fehlt (WebKit/Windows), ausgenommen
- [oberflaeche-webkit] E – Eingabe im Trainer (§29) › E03 Rücktaste: Ziffer, Variable, Rechenzeichen, wiederholt bis leer, leeres Feld ohne Fehler: Umgebung: 2× AudioContext fehlt (WebKit/Windows), ausgenommen
- [oberflaeche-sim-iphone14] E – Eingabe im Trainer (§29) › E03 Rücktaste: Ziffer, Variable, Rechenzeichen, wiederholt bis leer, leeres Feld ohne Fehler: Umgebung: 2× AudioContext fehlt (WebKit/Windows), ausgenommen
- [gebuendelt-webkit] E – Eingabe im Trainer (§29) › E03 Rücktaste: Ziffer, Variable, Rechenzeichen, wiederholt bis leer, leeres Feld ohne Fehler: Umgebung: 2× AudioContext fehlt (WebKit/Windows), ausgenommen
- [gebuendelt-sim-iphone14] E – Eingabe im Trainer (§29) › E03 Rücktaste: Ziffer, Variable, Rechenzeichen, wiederholt bis leer, leeres Feld ohne Fehler: Umgebung: 2× AudioContext fehlt (WebKit/Windows), ausgenommen
- [oberflaeche-chromium] E – Eingabe im Trainer (§29) › E05 Bruch: Zähler, Wechsel in den Nenner per Klick/Tipp, Struktur verlassen, im Nenner löschen, Bruch ganz löschen: Rücktasten bis Bruch gelöscht: 7
- [oberflaeche-firefox] E – Eingabe im Trainer (§29) › E05 Bruch: Zähler, Wechsel in den Nenner per Klick/Tipp, Struktur verlassen, im Nenner löschen, Bruch ganz löschen: Rücktasten bis Bruch gelöscht: 7
- [oberflaeche-webkit] E – Eingabe im Trainer (§29) › E05 Bruch: Zähler, Wechsel in den Nenner per Klick/Tipp, Struktur verlassen, im Nenner löschen, Bruch ganz löschen: Rücktasten bis Bruch gelöscht: 7
- [oberflaeche-sim-iphone14] E – Eingabe im Trainer (§29) › E05 Bruch: Zähler, Wechsel in den Nenner per Klick/Tipp, Struktur verlassen, im Nenner löschen, Bruch ganz löschen: Rücktasten bis Bruch gelöscht: 7
- [oberflaeche-sim-pixel7] E – Eingabe im Trainer (§29) › E05 Bruch: Zähler, Wechsel in den Nenner per Klick/Tipp, Struktur verlassen, im Nenner löschen, Bruch ganz löschen: Rücktasten bis Bruch gelöscht: 7
- [gebuendelt-chromium] E – Eingabe im Trainer (§29) › E05 Bruch: Zähler, Wechsel in den Nenner per Klick/Tipp, Struktur verlassen, im Nenner löschen, Bruch ganz löschen: Rücktasten bis Bruch gelöscht: 7
- [gebuendelt-firefox] E – Eingabe im Trainer (§29) › E05 Bruch: Zähler, Wechsel in den Nenner per Klick/Tipp, Struktur verlassen, im Nenner löschen, Bruch ganz löschen: Rücktasten bis Bruch gelöscht: 7
- [gebuendelt-webkit] E – Eingabe im Trainer (§29) › E05 Bruch: Zähler, Wechsel in den Nenner per Klick/Tipp, Struktur verlassen, im Nenner löschen, Bruch ganz löschen: Rücktasten bis Bruch gelöscht: 7
- [gebuendelt-sim-iphone14] E – Eingabe im Trainer (§29) › E05 Bruch: Zähler, Wechsel in den Nenner per Klick/Tipp, Struktur verlassen, im Nenner löschen, Bruch ganz löschen: Rücktasten bis Bruch gelöscht: 7
- [oberflaeche-webkit] E – Eingabe im Trainer (§29) › E09 Feldwechsel nach Fehlermeldung, nach akzeptiertem Schritt und nach Levelwechsel: Umgebung: 1× AudioContext fehlt (WebKit/Windows), ausgenommen
- [oberflaeche-sim-iphone14] E – Eingabe im Trainer (§29) › E09 Feldwechsel nach Fehlermeldung, nach akzeptiertem Schritt und nach Levelwechsel: Umgebung: 1× AudioContext fehlt (WebKit/Windows), ausgenommen
- [gebuendelt-webkit] E – Eingabe im Trainer (§29) › E09 Feldwechsel nach Fehlermeldung, nach akzeptiertem Schritt und nach Levelwechsel: Umgebung: 1× AudioContext fehlt (WebKit/Windows), ausgenommen
- [gebuendelt-sim-iphone14] E – Eingabe im Trainer (§29) › E09 Feldwechsel nach Fehlermeldung, nach akzeptiertem Schritt und nach Levelwechsel: Umgebung: 1× AudioContext fehlt (WebKit/Windows), ausgenommen
- [oberflaeche-chromium] E – Eingabe im Trainer (§29) › E11 Sichtbarkeit des aktiven Feldes beim Tippen auf der virtuellen Tastatur (gemessen): Feld sichtbar beim Tippen: [{"b":320,"h":640,"feldOben":297,"feldUnten":344,"tasteOben":583,"hoehe":640,"sichtbar":true},{"b":390,"h":844,"feldOben":228,"feldUnten":275,"tasteOben":514,"hoehe":844,"sichtbar":true},{"b":768,"h":1024,"feldOben":553,"feldUnten":600,"tasteOben":829,"hoehe":1024,"sichtbar":true},{"b":1024,"h":768,"feldOben":297,"feldUnten":344,"tasteOben":573,"hoehe":768,"sichtbar":true},{"b":1366,"h":768,"feldOben":297,"feldUnten":344,"tasteOben":573,"hoehe":768,"sichtbar":true}]
- [oberflaeche-firefox] E – Eingabe im Trainer (§29) › E11 Sichtbarkeit des aktiven Feldes beim Tippen auf der virtuellen Tastatur (gemessen): Feld sichtbar beim Tippen: [{"b":320,"h":640,"feldOben":297,"feldUnten":344,"tasteOben":584,"hoehe":640,"sichtbar":true},{"b":390,"h":844,"feldOben":228,"feldUnten":275,"tasteOben":515,"hoehe":844,"sichtbar":true},{"b":768,"h":1024,"feldOben":552,"feldUnten":599,"tasteOben":829,"hoehe":1024,"sichtbar":true},{"b":1024,"h":768,"feldOben":296,"feldUnten":343,"tasteOben":573,"hoehe":768,"sichtbar":true},{"b":1366,"h":768,"feldOben":296,"feldUnten":343,"tasteOben":573,"hoehe":768,"sichtbar":true}]
- [oberflaeche-webkit] E – Eingabe im Trainer (§29) › E11 Sichtbarkeit des aktiven Feldes beim Tippen auf der virtuellen Tastatur (gemessen): Feld sichtbar beim Tippen: [{"b":320,"h":640,"feldOben":297,"feldUnten":344,"tasteOben":583,"hoehe":640,"sichtbar":true},{"b":390,"h":844,"feldOben":150,"feldUnten":197,"tasteOben":436,"hoehe":844,"sichtbar":true},{"b":768,"h":1024,"feldOben":553,"feldUnten":600,"tasteOben":829,"hoehe":1024,"sichtbar":true},{"b":1024,"h":768,"feldOben":297,"feldUnten":344,"tasteOben":573,"hoehe":768,"sichtbar":true},{"b":1366,"h":768,"feldOben":297,"feldUnten":344,"tasteOben":573,"hoehe":768,"sichtbar":true}]
- [oberflaeche-sim-iphone14] E – Eingabe im Trainer (§29) › E11 Sichtbarkeit des aktiven Feldes beim Tippen auf der virtuellen Tastatur (gemessen): Feld sichtbar beim Tippen: [{"b":390,"h":664,"feldOben":308,"feldUnten":355,"tasteOben":594,"hoehe":664,"sichtbar":true}]
- [oberflaeche-sim-pixel7] E – Eingabe im Trainer (§29) › E11 Sichtbarkeit des aktiven Feldes beim Tippen auf der virtuellen Tastatur (gemessen): Feld sichtbar beim Tippen: [{"b":412,"h":839,"feldOben":145,"feldUnten":192,"tasteOben":432,"hoehe":839,"sichtbar":true}]
- [gebuendelt-chromium] E – Eingabe im Trainer (§29) › E11 Sichtbarkeit des aktiven Feldes beim Tippen auf der virtuellen Tastatur (gemessen): Feld sichtbar beim Tippen: [{"b":320,"h":640,"feldOben":297,"feldUnten":344,"tasteOben":583,"hoehe":640,"sichtbar":true},{"b":390,"h":844,"feldOben":228,"feldUnten":275,"tasteOben":514,"hoehe":844,"sichtbar":true},{"b":768,"h":1024,"feldOben":553,"feldUnten":600,"tasteOben":829,"hoehe":1024,"sichtbar":true},{"b":1024,"h":768,"feldOben":297,"feldUnten":344,"tasteOben":573,"hoehe":768,"sichtbar":true},{"b":1366,"h":768,"feldOben":297,"feldUnten":344,"tasteOben":573,"hoehe":768,"sichtbar":true}]
- [gebuendelt-firefox] E – Eingabe im Trainer (§29) › E11 Sichtbarkeit des aktiven Feldes beim Tippen auf der virtuellen Tastatur (gemessen): Feld sichtbar beim Tippen: [{"b":320,"h":640,"feldOben":297,"feldUnten":344,"tasteOben":584,"hoehe":640,"sichtbar":true},{"b":390,"h":844,"feldOben":228,"feldUnten":275,"tasteOben":515,"hoehe":844,"sichtbar":true},{"b":768,"h":1024,"feldOben":552,"feldUnten":599,"tasteOben":829,"hoehe":1024,"sichtbar":true},{"b":1024,"h":768,"feldOben":296,"feldUnten":343,"tasteOben":573,"hoehe":768,"sichtbar":true},{"b":1366,"h":768,"feldOben":296,"feldUnten":343,"tasteOben":573,"hoehe":768,"sichtbar":true}]
- [gebuendelt-webkit] E – Eingabe im Trainer (§29) › E11 Sichtbarkeit des aktiven Feldes beim Tippen auf der virtuellen Tastatur (gemessen): Feld sichtbar beim Tippen: [{"b":320,"h":640,"feldOben":297,"feldUnten":344,"tasteOben":583,"hoehe":640,"sichtbar":true},{"b":390,"h":844,"feldOben":150,"feldUnten":197,"tasteOben":436,"hoehe":844,"sichtbar":true},{"b":768,"h":1024,"feldOben":553,"feldUnten":600,"tasteOben":829,"hoehe":1024,"sichtbar":true},{"b":1024,"h":768,"feldOben":297,"feldUnten":344,"tasteOben":573,"hoehe":768,"sichtbar":true},{"b":1366,"h":768,"feldOben":297,"feldUnten":344,"tasteOben":573,"hoehe":768,"sichtbar":true}]
- [gebuendelt-sim-iphone14] E – Eingabe im Trainer (§29) › E11 Sichtbarkeit des aktiven Feldes beim Tippen auf der virtuellen Tastatur (gemessen): Feld sichtbar beim Tippen: [{"b":390,"h":664,"feldOben":308,"feldUnten":355,"tasteOben":594,"hoehe":664,"sichtbar":true}]
- [oberflaeche-webkit] O – Trainer-Oberfläche › O03 Fehler: Rückmeldung rot, Verlauf und Eingaben bleiben, Korrektur möglich: Umgebung: 2× AudioContext fehlt (WebKit/Windows), ausgenommen
- [oberflaeche-sim-iphone14] O – Trainer-Oberfläche › O03 Fehler: Rückmeldung rot, Verlauf und Eingaben bleiben, Korrektur möglich: Umgebung: 2× AudioContext fehlt (WebKit/Windows), ausgenommen
- [gebuendelt-webkit] O – Trainer-Oberfläche › O03 Fehler: Rückmeldung rot, Verlauf und Eingaben bleiben, Korrektur möglich: Umgebung: 2× AudioContext fehlt (WebKit/Windows), ausgenommen
- [gebuendelt-sim-iphone14] O – Trainer-Oberfläche › O03 Fehler: Rückmeldung rot, Verlauf und Eingaben bleiben, Korrektur möglich: Umgebung: 2× AudioContext fehlt (WebKit/Windows), ausgenommen
- [oberflaeche-webkit] O – Trainer-Oberfläche › O05 Sondertaste T setzt die Termumformung, Klammer wird aufgelöst (P02); Klammerfehler K01: Umgebung: 1× AudioContext fehlt (WebKit/Windows), ausgenommen
- [oberflaeche-sim-iphone14] O – Trainer-Oberfläche › O05 Sondertaste T setzt die Termumformung, Klammer wird aufgelöst (P02); Klammerfehler K01: Umgebung: 1× AudioContext fehlt (WebKit/Windows), ausgenommen
- [gebuendelt-webkit] O – Trainer-Oberfläche › O05 Sondertaste T setzt die Termumformung, Klammer wird aufgelöst (P02); Klammerfehler K01: Umgebung: 1× AudioContext fehlt (WebKit/Windows), ausgenommen
- [gebuendelt-sim-iphone14] O – Trainer-Oberfläche › O05 Sondertaste T setzt die Termumformung, Klammer wird aufgelöst (P02); Klammerfehler K01: Umgebung: 1× AudioContext fehlt (WebKit/Windows), ausgenommen
- [oberflaeche-webkit] O – Trainer-Oberfläche › O06 Unlösbare Gleichung: Lösungsmengenfeld erscheint, ℝ falsch, ∅ (⚡) richtig: Umgebung: 1× AudioContext fehlt (WebKit/Windows), ausgenommen
- [oberflaeche-sim-iphone14] O – Trainer-Oberfläche › O06 Unlösbare Gleichung: Lösungsmengenfeld erscheint, ℝ falsch, ∅ (⚡) richtig: Umgebung: 1× AudioContext fehlt (WebKit/Windows), ausgenommen
- [gebuendelt-webkit] O – Trainer-Oberfläche › O06 Unlösbare Gleichung: Lösungsmengenfeld erscheint, ℝ falsch, ∅ (⚡) richtig: Umgebung: 1× AudioContext fehlt (WebKit/Windows), ausgenommen
- [gebuendelt-sim-iphone14] O – Trainer-Oberfläche › O06 Unlösbare Gleichung: Lösungsmengenfeld erscheint, ℝ falsch, ∅ (⚡) richtig: Umgebung: 1× AudioContext fehlt (WebKit/Windows), ausgenommen
- [original-ML-0.1.0-chromium] P01 Original ML-0.1.0 lädt MathLive vom CDN und ist bedienbar: MathLive-Version (tatsächlich): 0.101.0
- [original-ML-0.1.0-firefox] P01 Original ML-0.1.0 lädt MathLive vom CDN und ist bedienbar: MathLive-Version (tatsächlich): 0.101.0
- [original-ML-0.1.0-webkit] P01 Original ML-0.1.0 lädt MathLive vom CDN und ist bedienbar: MathLive-Version (tatsächlich): 0.101.0

## Übersprungen

- [firefox] Q01 QWERTZ-Tastencodes (Chromium/CDP)
- [webkit] Q01 QWERTZ-Tastencodes (Chromium/CDP)
- [sim-ios-iphone14] Q01 QWERTZ-Tastencodes (Chromium/CDP)
- [sim-ipad-quer] Q01 QWERTZ-Tastencodes (Chromium/CDP)
- [firefox-ml0.101.0] Q01 QWERTZ-Tastencodes (Chromium/CDP)
- [webkit-ml0.101.0] Q01 QWERTZ-Tastencodes (Chromium/CDP)
- [firefox-ml0.111.4] Q01 QWERTZ-Tastencodes (Chromium/CDP)
- [webkit-ml0.111.4] Q01 QWERTZ-Tastencodes (Chromium/CDP)
- [oberflaeche-sim-iphone14] BF – Barrierefreiheit › BF03 Bedienung nur mit der Tastatur: Tab erreicht alle Bedienelemente, Aufgabe lösbar ohne Maus
- [oberflaeche-sim-pixel7] BF – Barrierefreiheit › BF03 Bedienung nur mit der Tastatur: Tab erreicht alle Bedienelemente, Aufgabe lösbar ohne Maus
- [gebuendelt-sim-iphone14] BF – Barrierefreiheit › BF03 Bedienung nur mit der Tastatur: Tab erreicht alle Bedienelemente, Aufgabe lösbar ohne Maus
- [oberflaeche-sim-iphone14] BF – Barrierefreiheit › BF04 Sichtbarer Tastaturfokus auf Knöpfen und Tasten
- [oberflaeche-sim-pixel7] BF – Barrierefreiheit › BF04 Sichtbarer Tastaturfokus auf Knöpfen und Tasten
- [gebuendelt-sim-iphone14] BF – Barrierefreiheit › BF04 Sichtbarer Tastaturfokus auf Knöpfen und Tasten
- [oberflaeche-sim-iphone14] E – Eingabe im Trainer (§29) › E01 Cursor: Anfang (Pos1), Ende, Mitte mit Pfeiltasten (physisch)
- [oberflaeche-sim-pixel7] E – Eingabe im Trainer (§29) › E01 Cursor: Anfang (Pos1), Ende, Mitte mit Pfeiltasten (physisch)
- [gebuendelt-sim-iphone14] E – Eingabe im Trainer (§29) › E01 Cursor: Anfang (Pos1), Ende, Mitte mit Pfeiltasten (physisch)
- [oberflaeche-sim-iphone14] E – Eingabe im Trainer (§29) › E04 Entf, Auswahl löschen, alles auswählen und überschreiben (physisch)
- [oberflaeche-sim-pixel7] E – Eingabe im Trainer (§29) › E04 Entf, Auswahl löschen, alles auswählen und überschreiben (physisch)
- [gebuendelt-sim-iphone14] E – Eingabe im Trainer (§29) › E04 Entf, Auswahl löschen, alles auswählen und überschreiben (physisch)
- [oberflaeche-sim-iphone14] E – Eingabe im Trainer (§29) › E06 Bruch physisch: „/“, Pfeil in den Nenner, Pfeil hinaus
- [oberflaeche-sim-pixel7] E – Eingabe im Trainer (§29) › E06 Bruch physisch: „/“, Pfeil in den Nenner, Pfeil hinaus
- [gebuendelt-sim-iphone14] E – Eingabe im Trainer (§29) › E06 Bruch physisch: „/“, Pfeil in den Nenner, Pfeil hinaus
- [oberflaeche-sim-iphone14] E – Eingabe im Trainer (§29) › E08 Wechsel virtuelle ↔ physische Tastatur im selben Feld
- [oberflaeche-sim-pixel7] E – Eingabe im Trainer (§29) › E08 Wechsel virtuelle ↔ physische Tastatur im selben Feld
- [gebuendelt-sim-iphone14] E – Eingabe im Trainer (§29) › E08 Wechsel virtuelle ↔ physische Tastatur im selben Feld
- [oberflaeche-sim-iphone14] E – Eingabe im Trainer (§29) › E10 Fenstergröße ändern: Eingabe bleibt erhalten, keine Überbreite, aktives Feld bleibt aktiv
- [oberflaeche-sim-pixel7] E – Eingabe im Trainer (§29) › E10 Fenstergröße ändern: Eingabe bleibt erhalten, keine Überbreite, aktives Feld bleibt aktiv
- [gebuendelt-sim-iphone14] E – Eingabe im Trainer (§29) › E10 Fenstergröße ändern: Eingabe bleibt erhalten, keine Überbreite, aktives Feld bleibt aktiv
- [oberflaeche-sim-iphone14] O – Trainer-Oberfläche › O04 Physische Tastatur: Eingabe, Enter wechselt zur Gleichung bzw. prüft, Variable y
- [oberflaeche-sim-pixel7] O – Trainer-Oberfläche › O04 Physische Tastatur: Eingabe, Enter wechselt zur Gleichung bzw. prüft, Variable y
- [gebuendelt-sim-iphone14] O – Trainer-Oberfläche › O04 Physische Tastatur: Eingabe, Enter wechselt zur Gleichung bzw. prüft, Variable y

Rohdaten: `ergebnis.json` (Playwright), `junit.xml`, `zusammenfassung.json`, HTML-Bericht `html/index.html`, Artefakte (Screenshots, Traces bei Fehlern) unter `artefakte/`.
