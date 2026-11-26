# Testbericht Eingabelabor – Lauf lauf-06-vollmatrix-ML-0.1.2

| Angabe | Wert |
|---|---|
| Datum (UTC) | 2026-11-26T19:14:51.785Z |
| Dauer | 1033 s |
| System | Windows_NT 10.0.26200 (x64) |
| Node.js | v26.13.0 |
| Playwright | 1.65.1 |
| MathLive | Standard 0.111.4; Vergleich 0.107.1, 0.101.0 |
| Engines | Chromium 159.0.8154.6, Firefox 159.0, WebKit 27.2 |
| Befehl | `npx playwright test (Konfiguration: playwright.config.js)` |

> **Einordnung:** Alle Läufe fanden lokal unter Windows statt. „sim-*“-Projekte sind Geräte-*Emulationen* (Viewport, Touch-Ereignisse, User-Agent) und **keine realen Gerätetests**. WebKit unter Windows ist **nicht** Safari auf macOS/iOS. Reale Geräte: nicht getestet (siehe Phasenbericht).

## Ergebnis je Projekt

| Projekt | Art | Gesamt | PASS | FAIL | FLAKY | SKIPPED |
|---|---|---:|---:|---:|---:|---:|
| chromium | lokale Browser-Engine (Playwright-Build, Windows) | 83 | 81 | 2 | 0 | 0 |
| firefox | lokale Browser-Engine (Playwright-Build, Windows) | 83 | 80 | 1 | 1 | 1 |
| webkit | lokale Browser-Engine (Playwright-Build, Windows) | 83 | 81 | 0 | 1 | 1 |
| sim-android-pixel7 | SIMULIERT (Emulation, kein reales Gerät) | 83 | 81 | 2 | 0 | 0 |
| sim-ios-iphone14 | SIMULIERT (Emulation, kein reales Gerät) | 83 | 78 | 2 | 2 | 1 |
| sim-ipad-quer | SIMULIERT (Emulation, kein reales Gerät) | 83 | 81 | 0 | 1 | 1 |
| chromium-ml0.101.0 | lokale Browser-Engine (Playwright-Build, Windows) | 83 | 83 | 0 | 0 | 0 |
| firefox-ml0.101.0 | lokale Browser-Engine (Playwright-Build, Windows) | 83 | 82 | 0 | 0 | 1 |
| webkit-ml0.101.0 | lokale Browser-Engine (Playwright-Build, Windows) | 83 | 81 | 0 | 1 | 1 |
| chromium-ml0.107.1 | lokale Browser-Engine (Playwright-Build, Windows) | 83 | 83 | 0 | 0 | 0 |
| firefox-ml0.107.1 | lokale Browser-Engine (Playwright-Build, Windows) | 83 | 82 | 0 | 0 | 1 |
| webkit-ml0.107.1 | lokale Browser-Engine (Playwright-Build, Windows) | 83 | 81 | 0 | 1 | 1 |
| original-ML-0.1.0-chromium | Übergabeprüfung Original-Prototyp (CDN) | 1 | 1 | 0 | 0 | 0 |
| original-ML-0.1.0-firefox | Übergabeprüfung Original-Prototyp (CDN) | 1 | 1 | 0 | 0 | 0 |
| original-ML-0.1.0-webkit | Übergabeprüfung Original-Prototyp (CDN) | 1 | 1 | 0 | 0 | 0 |

## Fehlgeschlagene Tests (14)

- **[sim-ios-iphone14] L – Laden, Version, Tastaturlayout › L04 MathLive-eigene virtuelle Tastatur bleibt verborgen** (tests/eingabe/01-laden-und-layout.spec.js)
  - Test timeout of 30000ms exceeded.
  - Screenshot: [artefakte/01-laden-und-layout-L-–-La-12c5b-e-Tastatur-bleibt-verborgen-sim-ios-iphone14-retry1/test-finished-1.png](artefakte/01-laden-und-layout-L-–-La-12c5b-e-Tastatur-bleibt-verborgen-sim-ios-iphone14-retry1/test-finished-1.png)
- **[webkit-ml0.101.0] L – Laden, Version, Tastaturlayout › L04 MathLive-eigene virtuelle Tastatur bleibt verborgen** (tests/eingabe/01-laden-und-layout.spec.js)
  - Test timeout of 30000ms exceeded.
  - Screenshot: [artefakte/01-laden-und-layout-L-–-La-12c5b-e-Tastatur-bleibt-verborgen-webkit-ml0-101-0-retry1/test-finished-1.png](artefakte/01-laden-und-layout-L-–-La-12c5b-e-Tastatur-bleibt-verborgen-webkit-ml0-101-0-retry1/test-finished-1.png)
- **[webkit-ml0.107.1] L – Laden, Version, Tastaturlayout › L04 MathLive-eigene virtuelle Tastatur bleibt verborgen** (tests/eingabe/01-laden-und-layout.spec.js)
  - Test timeout of 30000ms exceeded.
  - Screenshot: [artefakte/01-laden-und-layout-L-–-La-12c5b-e-Tastatur-bleibt-verborgen-webkit-ml0-107-1-retry1/test-finished-1.png](artefakte/01-laden-und-layout-L-–-La-12c5b-e-Tastatur-bleibt-verborgen-webkit-ml0-107-1-retry1/test-finished-1.png)
- **[chromium] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 0 ms nach Feldwechsel landet im neuen Feld** (tests/eingabe/05-fokus.spec.js)
  - Error: expect(received).toEqual(expected) // deep equality  - Expected  - 1 + Received  + 1    Object {
  - Hinweis: Ergebnis: 5 Wechsel: 5× im falschen Feld, 0× verloren
  - Screenshot: [artefakte/05-fokus-F-–-Fokus-und-Fel-3830e-echsel-landet-im-neuen-Feld-chromium-retry1/test-failed-1.png](artefakte/05-fokus-F-–-Fokus-und-Fel-3830e-echsel-landet-im-neuen-Feld-chromium-retry1/test-failed-1.png)
- **[firefox] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 0 ms nach Feldwechsel landet im neuen Feld** (tests/eingabe/05-fokus.spec.js)
  - Error: expect(received).toEqual(expected) // deep equality  - Expected  - 1 + Received  + 1    Object {
  - Hinweis: Ergebnis: 5 Wechsel: 2× im falschen Feld, 0× verloren
  - Screenshot: [artefakte/05-fokus-F-–-Fokus-und-Fel-3830e-echsel-landet-im-neuen-Feld-firefox-retry1/test-failed-1.png](artefakte/05-fokus-F-–-Fokus-und-Fel-3830e-echsel-landet-im-neuen-Feld-firefox-retry1/test-failed-1.png)
- **[webkit] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 0 ms nach Feldwechsel landet im neuen Feld** (tests/eingabe/05-fokus.spec.js)
  - Error: expect(received).toEqual(expected) // deep equality  - Expected  - 1 + Received  + 1    Object {
  - Hinweis: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
  - Screenshot: [artefakte/05-fokus-F-–-Fokus-und-Fel-3830e-echsel-landet-im-neuen-Feld-webkit-retry1/test-finished-1.png](artefakte/05-fokus-F-–-Fokus-und-Fel-3830e-echsel-landet-im-neuen-Feld-webkit-retry1/test-finished-1.png)
- **[sim-android-pixel7] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 0 ms nach Feldwechsel landet im neuen Feld** (tests/eingabe/05-fokus.spec.js)
  - Error: expect(received).toEqual(expected) // deep equality  - Expected  - 1 + Received  + 1    Object {
  - Hinweis: Ergebnis: 5 Wechsel: 5× im falschen Feld, 0× verloren
  - Screenshot: [artefakte/05-fokus-F-–-Fokus-und-Fel-3830e-echsel-landet-im-neuen-Feld-sim-android-pixel7-retry1/test-failed-1.png](artefakte/05-fokus-F-–-Fokus-und-Fel-3830e-echsel-landet-im-neuen-Feld-sim-android-pixel7-retry1/test-failed-1.png)
- **[sim-ios-iphone14] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 0 ms nach Feldwechsel landet im neuen Feld** (tests/eingabe/05-fokus.spec.js)
  - Error: expect(received).toEqual(expected) // deep equality  - Expected  - 1 + Received  + 1    Object {
  - Hinweis: Ergebnis: 5 Wechsel: 1× im falschen Feld, 0× verloren
  - Screenshot: [artefakte/05-fokus-F-–-Fokus-und-Fel-3830e-echsel-landet-im-neuen-Feld-sim-ios-iphone14-retry1/test-failed-1.png](artefakte/05-fokus-F-–-Fokus-und-Fel-3830e-echsel-landet-im-neuen-Feld-sim-ios-iphone14-retry1/test-failed-1.png)
- **[sim-ipad-quer] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 0 ms nach Feldwechsel landet im neuen Feld** (tests/eingabe/05-fokus.spec.js)
  - Error: expect(received).toEqual(expected) // deep equality  - Expected  - 1 + Received  + 1    Object {
  - Hinweis: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
  - Screenshot: [artefakte/05-fokus-F-–-Fokus-und-Fel-3830e-echsel-landet-im-neuen-Feld-sim-ipad-quer-retry1/test-finished-1.png](artefakte/05-fokus-F-–-Fokus-und-Fel-3830e-echsel-landet-im-neuen-Feld-sim-ipad-quer-retry1/test-finished-1.png)
- **[chromium] F – Fokus und Feldwechsel › F08 Erstfokus nach Laden: sofortige Eingabe landet im angeklickten Feld** (tests/eingabe/05-fokus.spec.js)
  - Error: expect(received).toEqual(expected) // deep equality  - Expected  - 1 + Received  + 1    Object {
  - Screenshot: [artefakte/05-fokus-F-–-Fokus-und-Fel-a897f-landet-im-angeklickten-Feld-chromium-retry1/test-failed-1.png](artefakte/05-fokus-F-–-Fokus-und-Fel-a897f-landet-im-angeklickten-Feld-chromium-retry1/test-failed-1.png)
- **[firefox] F – Fokus und Feldwechsel › F08 Erstfokus nach Laden: sofortige Eingabe landet im angeklickten Feld** (tests/eingabe/05-fokus.spec.js)
  - Error: expect(received).toEqual(expected) // deep equality  - Expected  - 1 + Received  + 1    Object {
  - Screenshot: [artefakte/05-fokus-F-–-Fokus-und-Fel-a897f-landet-im-angeklickten-Feld-firefox-retry1/test-finished-1.png](artefakte/05-fokus-F-–-Fokus-und-Fel-a897f-landet-im-angeklickten-Feld-firefox-retry1/test-finished-1.png)
- **[sim-android-pixel7] F – Fokus und Feldwechsel › F08 Erstfokus nach Laden: sofortige Eingabe landet im angeklickten Feld** (tests/eingabe/05-fokus.spec.js)
  - Error: expect(received).toEqual(expected) // deep equality  - Expected  - 1 + Received  + 1    Object {
  - Screenshot: [artefakte/05-fokus-F-–-Fokus-und-Fel-a897f-landet-im-angeklickten-Feld-sim-android-pixel7-retry1/test-failed-1.png](artefakte/05-fokus-F-–-Fokus-und-Fel-a897f-landet-im-angeklickten-Feld-sim-android-pixel7-retry1/test-failed-1.png)
- **[sim-ios-iphone14] F – Fokus und Feldwechsel › F08 Erstfokus nach Laden: sofortige Eingabe landet im angeklickten Feld** (tests/eingabe/05-fokus.spec.js)
  - Error: expect(received).toEqual(expected) // deep equality  - Expected  - 1 + Received  + 1    Object {
  - Screenshot: [artefakte/05-fokus-F-–-Fokus-und-Fel-a897f-landet-im-angeklickten-Feld-sim-ios-iphone14-retry1/test-failed-1.png](artefakte/05-fokus-F-–-Fokus-und-Fel-a897f-landet-im-angeklickten-Feld-sim-ios-iphone14-retry1/test-failed-1.png)
- **[sim-ios-iphone14] R – Responsive Darstellung › R02 Langer Ausdruck: Feld scrollt intern, Seite nicht** (tests/eingabe/07-responsive.spec.js)
  - Test timeout of 30000ms exceeded.
  - Screenshot: [artefakte/07-responsive-R-–-Responsi-55830--scrollt-intern-Seite-nicht-sim-ios-iphone14-retry1/test-finished-1.png](artefakte/07-responsive-R-–-Responsi-55830--scrollt-intern-Seite-nicht-sim-ios-iphone14-retry1/test-finished-1.png)

## Messwerte und Hinweise bestandener Tests

- [webkit] K – jede Taste einzeln (echter Klick/Tap) › K-Rücktaste löscht rückwärts, auch bei leerem Feld fehlerfrei: Umgebungsartefakt (kein Produktfehler): 1× AudioContext fehlt in dieser Engine-Umgebung
- [sim-ios-iphone14] K – jede Taste einzeln (echter Klick/Tap) › K-Rücktaste löscht rückwärts, auch bei leerem Feld fehlerfrei: Umgebungsartefakt (kein Produktfehler): 1× AudioContext fehlt in dieser Engine-Umgebung
- [sim-ipad-quer] K – jede Taste einzeln (echter Klick/Tap) › K-Rücktaste löscht rückwärts, auch bei leerem Feld fehlerfrei: Umgebungsartefakt (kein Produktfehler): 1× AudioContext fehlt in dieser Engine-Umgebung
- [webkit-ml0.101.0] K – jede Taste einzeln (echter Klick/Tap) › K-Rücktaste löscht rückwärts, auch bei leerem Feld fehlerfrei: Umgebungsartefakt (kein Produktfehler): 1× AudioContext fehlt in dieser Engine-Umgebung
- [webkit-ml0.107.1] K – jede Taste einzeln (echter Klick/Tap) › K-Rücktaste löscht rückwärts, auch bei leerem Feld fehlerfrei: Umgebungsartefakt (kein Produktfehler): 1× AudioContext fehlt in dieser Engine-Umgebung
- [chromium] K – jede Taste einzeln (echter Klick/Tap) › K-Bruchserialisierung: MathLive liefert einstellige Brüche ggf. kompakt (Schnittstellenbefund): value (roh): \frac73
- [firefox] K – jede Taste einzeln (echter Klick/Tap) › K-Bruchserialisierung: MathLive liefert einstellige Brüche ggf. kompakt (Schnittstellenbefund): value (roh): \frac73
- [webkit] K – jede Taste einzeln (echter Klick/Tap) › K-Bruchserialisierung: MathLive liefert einstellige Brüche ggf. kompakt (Schnittstellenbefund): value (roh): \frac73
- [sim-android-pixel7] K – jede Taste einzeln (echter Klick/Tap) › K-Bruchserialisierung: MathLive liefert einstellige Brüche ggf. kompakt (Schnittstellenbefund): value (roh): \frac73
- [sim-ios-iphone14] K – jede Taste einzeln (echter Klick/Tap) › K-Bruchserialisierung: MathLive liefert einstellige Brüche ggf. kompakt (Schnittstellenbefund): value (roh): \frac73
- [sim-ipad-quer] K – jede Taste einzeln (echter Klick/Tap) › K-Bruchserialisierung: MathLive liefert einstellige Brüche ggf. kompakt (Schnittstellenbefund): value (roh): \frac73
- [chromium-ml0.101.0] K – jede Taste einzeln (echter Klick/Tap) › K-Bruchserialisierung: MathLive liefert einstellige Brüche ggf. kompakt (Schnittstellenbefund): value (roh): \frac73
- [firefox-ml0.101.0] K – jede Taste einzeln (echter Klick/Tap) › K-Bruchserialisierung: MathLive liefert einstellige Brüche ggf. kompakt (Schnittstellenbefund): value (roh): \frac73
- [webkit-ml0.101.0] K – jede Taste einzeln (echter Klick/Tap) › K-Bruchserialisierung: MathLive liefert einstellige Brüche ggf. kompakt (Schnittstellenbefund): value (roh): \frac73
- [chromium-ml0.107.1] K – jede Taste einzeln (echter Klick/Tap) › K-Bruchserialisierung: MathLive liefert einstellige Brüche ggf. kompakt (Schnittstellenbefund): value (roh): \frac73
- [firefox-ml0.107.1] K – jede Taste einzeln (echter Klick/Tap) › K-Bruchserialisierung: MathLive liefert einstellige Brüche ggf. kompakt (Schnittstellenbefund): value (roh): \frac73
- [webkit-ml0.107.1] K – jede Taste einzeln (echter Klick/Tap) › K-Bruchserialisierung: MathLive liefert einstellige Brüche ggf. kompakt (Schnittstellenbefund): value (roh): \frac73
- [chromium] A – Testausdrücke › A10 (x³−2x)/(x²+1) physisch mit / : LaTeX: \frac{(x^3-2x)}{(x^2+1)}
- [firefox] A – Testausdrücke › A10 (x³−2x)/(x²+1) physisch mit / : LaTeX: \frac{(x^3-2x)}{(x^2+1)}
- [webkit] A – Testausdrücke › A10 (x³−2x)/(x²+1) physisch mit / : LaTeX: \frac{(x^3-2x)}{(x^2+1)}
- [sim-android-pixel7] A – Testausdrücke › A10 (x³−2x)/(x²+1) physisch mit / : LaTeX: \frac{(x^3-2x)}{(x^2+1)}
- [sim-ios-iphone14] A – Testausdrücke › A10 (x³−2x)/(x²+1) physisch mit / : LaTeX: \frac{(x^3-2x)}{(x^2+1)}
- [sim-ipad-quer] A – Testausdrücke › A10 (x³−2x)/(x²+1) physisch mit / : LaTeX: \frac{(x^3-2x)}{(x^2+1)}
- [chromium-ml0.101.0] A – Testausdrücke › A10 (x³−2x)/(x²+1) physisch mit / : LaTeX: \frac{(x^3-2x)}{(x^2+1)}
- [firefox-ml0.101.0] A – Testausdrücke › A10 (x³−2x)/(x²+1) physisch mit / : LaTeX: \frac{(x^3-2x)}{(x^2+1)}
- [webkit-ml0.101.0] A – Testausdrücke › A10 (x³−2x)/(x²+1) physisch mit / : LaTeX: \frac{(x^3-2x)}{(x^2+1)}
- [chromium-ml0.107.1] A – Testausdrücke › A10 (x³−2x)/(x²+1) physisch mit / : LaTeX: \frac{(x^3-2x)}{(x^2+1)}
- [firefox-ml0.107.1] A – Testausdrücke › A10 (x³−2x)/(x²+1) physisch mit / : LaTeX: \frac{(x^3-2x)}{(x^2+1)}
- [webkit-ml0.107.1] A – Testausdrücke › A10 (x³−2x)/(x²+1) physisch mit / : LaTeX: \frac{(x^3-2x)}{(x^2+1)}
- [chromium] A – Testausdrücke › A10b mehrstellige Exponenten: Verhalten von x^23 dokumentieren: x^23 ergibt: x^23
- [firefox] A – Testausdrücke › A10b mehrstellige Exponenten: Verhalten von x^23 dokumentieren: x^23 ergibt: x^23
- [webkit] A – Testausdrücke › A10b mehrstellige Exponenten: Verhalten von x^23 dokumentieren: x^23 ergibt: x^23
- [sim-android-pixel7] A – Testausdrücke › A10b mehrstellige Exponenten: Verhalten von x^23 dokumentieren: x^23 ergibt: x^23
- [sim-ios-iphone14] A – Testausdrücke › A10b mehrstellige Exponenten: Verhalten von x^23 dokumentieren: x^23 ergibt: x^23
- [sim-ipad-quer] A – Testausdrücke › A10b mehrstellige Exponenten: Verhalten von x^23 dokumentieren: x^23 ergibt: x^23
- [chromium-ml0.101.0] A – Testausdrücke › A10b mehrstellige Exponenten: Verhalten von x^23 dokumentieren: x^23 ergibt: x^23
- [firefox-ml0.101.0] A – Testausdrücke › A10b mehrstellige Exponenten: Verhalten von x^23 dokumentieren: x^23 ergibt: x^23
- [webkit-ml0.101.0] A – Testausdrücke › A10b mehrstellige Exponenten: Verhalten von x^23 dokumentieren: x^23 ergibt: x^23
- [chromium-ml0.107.1] A – Testausdrücke › A10b mehrstellige Exponenten: Verhalten von x^23 dokumentieren: x^23 ergibt: x^23
- [firefox-ml0.107.1] A – Testausdrücke › A10b mehrstellige Exponenten: Verhalten von x^23 dokumentieren: x^23 ergibt: x^23
- [webkit-ml0.107.1] A – Testausdrücke › A10b mehrstellige Exponenten: Verhalten von x^23 dokumentieren: x^23 ergibt: x^23
- [webkit] C – Cursor, Navigation, Löschen, Auswahl › C03 Rücktaste physisch einzeln und wiederholt bis leer: Umgebungsartefakt (kein Produktfehler): 1× AudioContext fehlt in dieser Engine-Umgebung
- [sim-ios-iphone14] C – Cursor, Navigation, Löschen, Auswahl › C03 Rücktaste physisch einzeln und wiederholt bis leer: Umgebungsartefakt (kein Produktfehler): 1× AudioContext fehlt in dieser Engine-Umgebung
- [sim-ipad-quer] C – Cursor, Navigation, Löschen, Auswahl › C03 Rücktaste physisch einzeln und wiederholt bis leer: Umgebungsartefakt (kein Produktfehler): 1× AudioContext fehlt in dieser Engine-Umgebung
- [webkit-ml0.101.0] C – Cursor, Navigation, Löschen, Auswahl › C03 Rücktaste physisch einzeln und wiederholt bis leer: Umgebungsartefakt (kein Produktfehler): 1× AudioContext fehlt in dieser Engine-Umgebung
- [webkit-ml0.107.1] C – Cursor, Navigation, Löschen, Auswahl › C03 Rücktaste physisch einzeln und wiederholt bis leer: Umgebungsartefakt (kein Produktfehler): 1× AudioContext fehlt in dieser Engine-Umgebung
- [chromium] C – Cursor, Navigation, Löschen, Auswahl › C06 Bruchstruktur vollständig löschen (virtuelle Rücktaste, begrenzte Anzahl): Rücktasten bis leer: 4
- [firefox] C – Cursor, Navigation, Löschen, Auswahl › C06 Bruchstruktur vollständig löschen (virtuelle Rücktaste, begrenzte Anzahl): Rücktasten bis leer: 4
- [webkit] C – Cursor, Navigation, Löschen, Auswahl › C06 Bruchstruktur vollständig löschen (virtuelle Rücktaste, begrenzte Anzahl): Rücktasten bis leer: 4
- [sim-android-pixel7] C – Cursor, Navigation, Löschen, Auswahl › C06 Bruchstruktur vollständig löschen (virtuelle Rücktaste, begrenzte Anzahl): Rücktasten bis leer: 4
- [sim-ios-iphone14] C – Cursor, Navigation, Löschen, Auswahl › C06 Bruchstruktur vollständig löschen (virtuelle Rücktaste, begrenzte Anzahl): Rücktasten bis leer: 4
- [sim-ipad-quer] C – Cursor, Navigation, Löschen, Auswahl › C06 Bruchstruktur vollständig löschen (virtuelle Rücktaste, begrenzte Anzahl): Rücktasten bis leer: 4
- [chromium-ml0.101.0] C – Cursor, Navigation, Löschen, Auswahl › C06 Bruchstruktur vollständig löschen (virtuelle Rücktaste, begrenzte Anzahl): Rücktasten bis leer: 4
- [firefox-ml0.101.0] C – Cursor, Navigation, Löschen, Auswahl › C06 Bruchstruktur vollständig löschen (virtuelle Rücktaste, begrenzte Anzahl): Rücktasten bis leer: 4
- [webkit-ml0.101.0] C – Cursor, Navigation, Löschen, Auswahl › C06 Bruchstruktur vollständig löschen (virtuelle Rücktaste, begrenzte Anzahl): Rücktasten bis leer: 4
- [chromium-ml0.107.1] C – Cursor, Navigation, Löschen, Auswahl › C06 Bruchstruktur vollständig löschen (virtuelle Rücktaste, begrenzte Anzahl): Rücktasten bis leer: 4
- [firefox-ml0.107.1] C – Cursor, Navigation, Löschen, Auswahl › C06 Bruchstruktur vollständig löschen (virtuelle Rücktaste, begrenzte Anzahl): Rücktasten bis leer: 4
- [webkit-ml0.107.1] C – Cursor, Navigation, Löschen, Auswahl › C06 Bruchstruktur vollständig löschen (virtuelle Rücktaste, begrenzte Anzahl): Rücktasten bis leer: 4
- [chromium] C – Cursor, Navigation, Löschen, Auswahl › C12 Pfeilnavigation durch Bruch: hinein, Nenner, hinaus, zurück: LaTeX nach Rücknavigation: \frac{1}{20}+3
- [firefox] C – Cursor, Navigation, Löschen, Auswahl › C12 Pfeilnavigation durch Bruch: hinein, Nenner, hinaus, zurück: LaTeX nach Rücknavigation: \frac{1}{20}+3
- [webkit] C – Cursor, Navigation, Löschen, Auswahl › C12 Pfeilnavigation durch Bruch: hinein, Nenner, hinaus, zurück: LaTeX nach Rücknavigation: \frac{1}{20}+3
- [sim-android-pixel7] C – Cursor, Navigation, Löschen, Auswahl › C12 Pfeilnavigation durch Bruch: hinein, Nenner, hinaus, zurück: LaTeX nach Rücknavigation: \frac{1}{20}+3
- [sim-ios-iphone14] C – Cursor, Navigation, Löschen, Auswahl › C12 Pfeilnavigation durch Bruch: hinein, Nenner, hinaus, zurück: LaTeX nach Rücknavigation: \frac{1}{20}+3
- [sim-ipad-quer] C – Cursor, Navigation, Löschen, Auswahl › C12 Pfeilnavigation durch Bruch: hinein, Nenner, hinaus, zurück: LaTeX nach Rücknavigation: \frac{1}{20}+3
- [chromium-ml0.101.0] C – Cursor, Navigation, Löschen, Auswahl › C12 Pfeilnavigation durch Bruch: hinein, Nenner, hinaus, zurück: LaTeX nach Rücknavigation: \frac{1}{20}+3
- [firefox-ml0.101.0] C – Cursor, Navigation, Löschen, Auswahl › C12 Pfeilnavigation durch Bruch: hinein, Nenner, hinaus, zurück: LaTeX nach Rücknavigation: \frac{1}{20}+3
- [webkit-ml0.101.0] C – Cursor, Navigation, Löschen, Auswahl › C12 Pfeilnavigation durch Bruch: hinein, Nenner, hinaus, zurück: LaTeX nach Rücknavigation: \frac{1}{20}+3
- [chromium-ml0.107.1] C – Cursor, Navigation, Löschen, Auswahl › C12 Pfeilnavigation durch Bruch: hinein, Nenner, hinaus, zurück: LaTeX nach Rücknavigation: \frac{1}{20}+3
- [firefox-ml0.107.1] C – Cursor, Navigation, Löschen, Auswahl › C12 Pfeilnavigation durch Bruch: hinein, Nenner, hinaus, zurück: LaTeX nach Rücknavigation: \frac{1}{20}+3
- [webkit-ml0.107.1] C – Cursor, Navigation, Löschen, Auswahl › C12 Pfeilnavigation durch Bruch: hinein, Nenner, hinaus, zurück: LaTeX nach Rücknavigation: \frac{1}{20}+3
- [webkit] F – Fokus und Feldwechsel › F03 Rückkehr in ein Feld setzt Eingabe fort: Umgebungsartefakt (kein Produktfehler): 1× AudioContext fehlt in dieser Engine-Umgebung
- [sim-ios-iphone14] F – Fokus und Feldwechsel › F03 Rückkehr in ein Feld setzt Eingabe fort: Umgebungsartefakt (kein Produktfehler): 1× AudioContext fehlt in dieser Engine-Umgebung
- [sim-ipad-quer] F – Fokus und Feldwechsel › F03 Rückkehr in ein Feld setzt Eingabe fort: Umgebungsartefakt (kein Produktfehler): 1× AudioContext fehlt in dieser Engine-Umgebung
- [webkit-ml0.101.0] F – Fokus und Feldwechsel › F03 Rückkehr in ein Feld setzt Eingabe fort: Umgebungsartefakt (kein Produktfehler): 1× AudioContext fehlt in dieser Engine-Umgebung
- [webkit-ml0.107.1] F – Fokus und Feldwechsel › F03 Rückkehr in ein Feld setzt Eingabe fort: Umgebungsartefakt (kein Produktfehler): 1× AudioContext fehlt in dieser Engine-Umgebung
- [chromium] F – Fokus und Feldwechsel › F05 Enter verändert den Inhalt nicht und erzeugt keinen Fehler: change-Ereignis bei Enter: true
- [firefox] F – Fokus und Feldwechsel › F05 Enter verändert den Inhalt nicht und erzeugt keinen Fehler: change-Ereignis bei Enter: true
- [webkit] F – Fokus und Feldwechsel › F05 Enter verändert den Inhalt nicht und erzeugt keinen Fehler: change-Ereignis bei Enter: true
- [sim-android-pixel7] F – Fokus und Feldwechsel › F05 Enter verändert den Inhalt nicht und erzeugt keinen Fehler: change-Ereignis bei Enter: true
- [sim-ios-iphone14] F – Fokus und Feldwechsel › F05 Enter verändert den Inhalt nicht und erzeugt keinen Fehler: change-Ereignis bei Enter: true
- [sim-ipad-quer] F – Fokus und Feldwechsel › F05 Enter verändert den Inhalt nicht und erzeugt keinen Fehler: change-Ereignis bei Enter: true
- [chromium-ml0.101.0] F – Fokus und Feldwechsel › F05 Enter verändert den Inhalt nicht und erzeugt keinen Fehler: change-Ereignis bei Enter: true
- [firefox-ml0.101.0] F – Fokus und Feldwechsel › F05 Enter verändert den Inhalt nicht und erzeugt keinen Fehler: change-Ereignis bei Enter: true
- [webkit-ml0.101.0] F – Fokus und Feldwechsel › F05 Enter verändert den Inhalt nicht und erzeugt keinen Fehler: change-Ereignis bei Enter: true
- [chromium-ml0.107.1] F – Fokus und Feldwechsel › F05 Enter verändert den Inhalt nicht und erzeugt keinen Fehler: change-Ereignis bei Enter: true
- [firefox-ml0.107.1] F – Fokus und Feldwechsel › F05 Enter verändert den Inhalt nicht und erzeugt keinen Fehler: change-Ereignis bei Enter: true
- [webkit-ml0.107.1] F – Fokus und Feldwechsel › F05 Enter verändert den Inhalt nicht und erzeugt keinen Fehler: change-Ereignis bei Enter: true
- [chromium-ml0.101.0] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 0 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [firefox-ml0.101.0] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 0 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [webkit-ml0.101.0] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 0 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [chromium-ml0.107.1] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 0 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [firefox-ml0.107.1] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 0 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [webkit-ml0.107.1] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 0 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [chromium] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 50 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [firefox] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 50 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [webkit] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 50 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [sim-android-pixel7] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 50 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [sim-ios-iphone14] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 50 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [sim-ipad-quer] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 50 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [chromium-ml0.101.0] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 50 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [firefox-ml0.101.0] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 50 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [webkit-ml0.101.0] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 50 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [chromium-ml0.107.1] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 50 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [firefox-ml0.107.1] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 50 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [webkit-ml0.107.1] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 50 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [chromium] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 100 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [firefox] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 100 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [webkit] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 100 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [sim-android-pixel7] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 100 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [sim-ios-iphone14] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 100 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [sim-ipad-quer] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 100 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [chromium-ml0.101.0] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 100 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [firefox-ml0.101.0] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 100 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [webkit-ml0.101.0] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 100 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [chromium-ml0.107.1] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 100 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [firefox-ml0.107.1] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 100 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [webkit-ml0.107.1] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 100 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [chromium] D – Diagnosebereich und Ladefehler › D03 Diagnose kopieren: Kopierergebnis: 20:15:47 Diagnose kopiert
- [firefox] D – Diagnosebereich und Ladefehler › D03 Diagnose kopieren: Kopierergebnis: 20:17:25 Diagnose kopiert
- [webkit] D – Diagnosebereich und Ladefehler › D03 Diagnose kopieren: Kopierergebnis: 20:19:25 Diagnose kopiert
- [sim-android-pixel7] D – Diagnosebereich und Ladefehler › D03 Diagnose kopieren: Kopierergebnis: 20:20:29 Diagnose kopiert
- [sim-ios-iphone14] D – Diagnosebereich und Ladefehler › D03 Diagnose kopieren: Kopierergebnis: 20:22:07 Diagnose kopiert
- [sim-ipad-quer] D – Diagnosebereich und Ladefehler › D03 Diagnose kopieren: Kopierergebnis: 20:23:52 Diagnose kopiert
- [chromium-ml0.101.0] D – Diagnosebereich und Ladefehler › D03 Diagnose kopieren: Kopierergebnis: 20:24:45 Diagnose kopiert
- [firefox-ml0.101.0] D – Diagnosebereich und Ladefehler › D03 Diagnose kopieren: Kopierergebnis: 20:26:06 Diagnose kopiert
- [webkit-ml0.101.0] D – Diagnosebereich und Ladefehler › D03 Diagnose kopieren: Kopierergebnis: 20:27:48 Diagnose kopiert
- [chromium-ml0.107.1] D – Diagnosebereich und Ladefehler › D03 Diagnose kopieren: Kopierergebnis: 20:28:39 Diagnose kopiert
- [firefox-ml0.107.1] D – Diagnosebereich und Ladefehler › D03 Diagnose kopieren: Kopierergebnis: 20:29:57 Diagnose kopiert
- [webkit-ml0.107.1] D – Diagnosebereich und Ladefehler › D03 Diagnose kopieren: Kopierergebnis: 20:31:45 Diagnose kopiert
- [chromium] R – Responsive Darstellung › R01 Viewports: keine Überbreite, Tastenzielgröße: Hinweis Zielgröße < 44 px: phone-320x568: min. 37.5×48.0 px
- [firefox] R – Responsive Darstellung › R01 Viewports: keine Überbreite, Tastenzielgröße: Hinweis Zielgröße < 44 px: phone-320x568: min. 37.5×48.0 px
- [webkit] R – Responsive Darstellung › R01 Viewports: keine Überbreite, Tastenzielgröße: Hinweis Zielgröße < 44 px: phone-320x568: min. 37.5×48.0 px
- [chromium-ml0.101.0] R – Responsive Darstellung › R01 Viewports: keine Überbreite, Tastenzielgröße: Hinweis Zielgröße < 44 px: phone-320x568: min. 37.5×48.0 px
- [firefox-ml0.101.0] R – Responsive Darstellung › R01 Viewports: keine Überbreite, Tastenzielgröße: Hinweis Zielgröße < 44 px: phone-320x568: min. 37.5×48.0 px
- [webkit-ml0.101.0] R – Responsive Darstellung › R01 Viewports: keine Überbreite, Tastenzielgröße: Hinweis Zielgröße < 44 px: phone-320x568: min. 37.5×48.0 px
- [chromium-ml0.107.1] R – Responsive Darstellung › R01 Viewports: keine Überbreite, Tastenzielgröße: Hinweis Zielgröße < 44 px: phone-320x568: min. 37.5×48.0 px
- [firefox-ml0.107.1] R – Responsive Darstellung › R01 Viewports: keine Überbreite, Tastenzielgröße: Hinweis Zielgröße < 44 px: phone-320x568: min. 37.5×48.0 px
- [webkit-ml0.107.1] R – Responsive Darstellung › R01 Viewports: keine Überbreite, Tastenzielgröße: Hinweis Zielgröße < 44 px: phone-320x568: min. 37.5×48.0 px
- [chromium] R – Responsive Darstellung › R03 Aktives Feld nach Tasteneingabe im sichtbaren Bereich: Feld D: {"y":34,"h":63,"vpH":720}
- [firefox] R – Responsive Darstellung › R03 Aktives Feld nach Tasteneingabe im sichtbaren Bereich: Feld D: {"y":34,"h":62,"vpH":720}
- [webkit] R – Responsive Darstellung › R03 Aktives Feld nach Tasteneingabe im sichtbaren Bereich: Feld D: {"y":36,"h":61,"vpH":720}
- [sim-android-pixel7] R – Responsive Darstellung › R03 Aktives Feld nach Tasteneingabe im sichtbaren Bereich: Feld D: {"y":493,"h":63,"vpH":839}
- [sim-ios-iphone14] R – Responsive Darstellung › R03 Aktives Feld nach Tasteneingabe im sichtbaren Bereich: Feld D: {"y":20,"h":61,"vpH":664}
- [sim-ipad-quer] R – Responsive Darstellung › R03 Aktives Feld nach Tasteneingabe im sichtbaren Bereich: Feld D: {"y":462,"h":61,"vpH":810}
- [chromium-ml0.101.0] R – Responsive Darstellung › R03 Aktives Feld nach Tasteneingabe im sichtbaren Bereich: Feld D: {"y":34,"h":60,"vpH":720}
- [firefox-ml0.101.0] R – Responsive Darstellung › R03 Aktives Feld nach Tasteneingabe im sichtbaren Bereich: Feld D: {"y":34,"h":60,"vpH":720}
- [webkit-ml0.101.0] R – Responsive Darstellung › R03 Aktives Feld nach Tasteneingabe im sichtbaren Bereich: Feld D: {"y":36,"h":60,"vpH":720}
- [chromium-ml0.107.1] R – Responsive Darstellung › R03 Aktives Feld nach Tasteneingabe im sichtbaren Bereich: Feld D: {"y":34,"h":63,"vpH":720}
- [firefox-ml0.107.1] R – Responsive Darstellung › R03 Aktives Feld nach Tasteneingabe im sichtbaren Bereich: Feld D: {"y":34,"h":62,"vpH":720}
- [webkit-ml0.107.1] R – Responsive Darstellung › R03 Aktives Feld nach Tasteneingabe im sichtbaren Bereich: Feld D: {"y":36,"h":61,"vpH":720}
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
- [firefox-ml0.107.1] Q01 QWERTZ-Tastencodes (Chromium/CDP)
- [webkit-ml0.107.1] Q01 QWERTZ-Tastencodes (Chromium/CDP)

Rohdaten: `ergebnis.json` (Playwright), `junit.xml`, `zusammenfassung.json`, HTML-Bericht `html/index.html`, Artefakte (Screenshots, Traces bei Fehlern) unter `artefakte/`.
