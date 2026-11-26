# Testbericht Eingabelabor – Lauf lauf-02-vollmatrix

| Angabe | Wert |
|---|---|
| Datum (UTC) | 2026-11-26T18:45:59.812Z |
| Dauer | 1170 s |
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
| firefox | lokale Browser-Engine (Playwright-Build, Windows) | 83 | 81 | 1 | 0 | 1 |
| webkit | lokale Browser-Engine (Playwright-Build, Windows) | 83 | 78 | 4 | 0 | 1 |
| sim-android-pixel7 | SIMULIERT (Emulation, kein reales Gerät) | 83 | 81 | 2 | 0 | 0 |
| sim-ios-iphone14 | SIMULIERT (Emulation, kein reales Gerät) | 83 | 77 | 5 | 0 | 1 |
| sim-ipad-quer | SIMULIERT (Emulation, kein reales Gerät) | 83 | 79 | 3 | 0 | 1 |
| chromium-ml0.101.0 | lokale Browser-Engine (Playwright-Build, Windows) | 83 | 83 | 0 | 0 | 0 |
| firefox-ml0.101.0 | lokale Browser-Engine (Playwright-Build, Windows) | 83 | 82 | 0 | 0 | 1 |
| webkit-ml0.101.0 | lokale Browser-Engine (Playwright-Build, Windows) | 83 | 79 | 3 | 0 | 1 |
| chromium-ml0.107.1 | lokale Browser-Engine (Playwright-Build, Windows) | 83 | 82 | 1 | 0 | 0 |
| firefox-ml0.107.1 | lokale Browser-Engine (Playwright-Build, Windows) | 83 | 81 | 1 | 0 | 1 |
| webkit-ml0.107.1 | lokale Browser-Engine (Playwright-Build, Windows) | 83 | 78 | 4 | 0 | 1 |
| original-ML-0.1.0-chromium | Übergabeprüfung Original-Prototyp (CDN) | 1 | 1 | 0 | 0 | 0 |
| original-ML-0.1.0-firefox | Übergabeprüfung Original-Prototyp (CDN) | 1 | 1 | 0 | 0 | 0 |
| original-ML-0.1.0-webkit | Übergabeprüfung Original-Prototyp (CDN) | 1 | 1 | 0 | 0 | 0 |

## Fehlgeschlagene Tests (26)

- **[sim-ios-iphone14] L – Laden, Version, Tastaturlayout › L04 MathLive-eigene virtuelle Tastatur bleibt verborgen** (tests/eingabe/01-laden-und-layout.spec.js)
  - Test timeout of 30000ms exceeded.
- **[webkit] K – jede Taste einzeln (echter Klick/Tap) › K-Rücktaste löscht rückwärts, auch bei leerem Feld fehlerfrei** (tests/eingabe/02-einzeltasten.spec.js)
  - Error: Keine JavaScript-Seitenfehler  expect(received).toEqual(expected) // deep equality  - Expected  - 1 + Received  + 6
  - Screenshot: [artefakte/02-einzeltasten-K-–-jede-T-cb438--bei-leerem-Feld-fehlerfrei-webkit/test-finished-1.png](artefakte/02-einzeltasten-K-–-jede-T-cb438--bei-leerem-Feld-fehlerfrei-webkit/test-finished-1.png)
- **[sim-ios-iphone14] K – jede Taste einzeln (echter Klick/Tap) › K-Rücktaste löscht rückwärts, auch bei leerem Feld fehlerfrei** (tests/eingabe/02-einzeltasten.spec.js)
  - Error: Keine JavaScript-Seitenfehler  expect(received).toEqual(expected) // deep equality  - Expected  - 1 + Received  + 6
  - Screenshot: [artefakte/02-einzeltasten-K-–-jede-T-cb438--bei-leerem-Feld-fehlerfrei-sim-ios-iphone14/test-finished-1.png](artefakte/02-einzeltasten-K-–-jede-T-cb438--bei-leerem-Feld-fehlerfrei-sim-ios-iphone14/test-finished-1.png)
- **[sim-ipad-quer] K – jede Taste einzeln (echter Klick/Tap) › K-Rücktaste löscht rückwärts, auch bei leerem Feld fehlerfrei** (tests/eingabe/02-einzeltasten.spec.js)
  - Error: Keine JavaScript-Seitenfehler  expect(received).toEqual(expected) // deep equality  - Expected  - 1 + Received  + 6
  - Screenshot: [artefakte/02-einzeltasten-K-–-jede-T-cb438--bei-leerem-Feld-fehlerfrei-sim-ipad-quer/test-finished-1.png](artefakte/02-einzeltasten-K-–-jede-T-cb438--bei-leerem-Feld-fehlerfrei-sim-ipad-quer/test-finished-1.png)
- **[webkit-ml0.101.0] K – jede Taste einzeln (echter Klick/Tap) › K-Rücktaste löscht rückwärts, auch bei leerem Feld fehlerfrei** (tests/eingabe/02-einzeltasten.spec.js)
  - Error: Keine JavaScript-Seitenfehler  expect(received).toEqual(expected) // deep equality  - Expected  - 1 + Received  + 6
  - Screenshot: [artefakte/02-einzeltasten-K-–-jede-T-cb438--bei-leerem-Feld-fehlerfrei-webkit-ml0-101-0/test-finished-1.png](artefakte/02-einzeltasten-K-–-jede-T-cb438--bei-leerem-Feld-fehlerfrei-webkit-ml0-101-0/test-finished-1.png)
- **[webkit-ml0.107.1] K – jede Taste einzeln (echter Klick/Tap) › K-Rücktaste löscht rückwärts, auch bei leerem Feld fehlerfrei** (tests/eingabe/02-einzeltasten.spec.js)
  - Error: Keine JavaScript-Seitenfehler  expect(received).toEqual(expected) // deep equality  - Expected  - 1 + Received  + 6
  - Screenshot: [artefakte/02-einzeltasten-K-–-jede-T-cb438--bei-leerem-Feld-fehlerfrei-webkit-ml0-107-1/test-finished-1.png](artefakte/02-einzeltasten-K-–-jede-T-cb438--bei-leerem-Feld-fehlerfrei-webkit-ml0-107-1/test-finished-1.png)
- **[webkit] C – Cursor, Navigation, Löschen, Auswahl › C03 Rücktaste physisch einzeln und wiederholt bis leer** (tests/eingabe/04-cursor-loeschen.spec.js)
  - Error: Keine JavaScript-Seitenfehler  expect(received).toEqual(expected) // deep equality  - Expected  - 1 + Received  + 6
  - Screenshot: [artefakte/04-cursor-loeschen-C-–-Cur-77343-eln-und-wiederholt-bis-leer-webkit/test-finished-1.png](artefakte/04-cursor-loeschen-C-–-Cur-77343-eln-und-wiederholt-bis-leer-webkit/test-finished-1.png)
- **[sim-ios-iphone14] C – Cursor, Navigation, Löschen, Auswahl › C03 Rücktaste physisch einzeln und wiederholt bis leer** (tests/eingabe/04-cursor-loeschen.spec.js)
  - Error: Keine JavaScript-Seitenfehler  expect(received).toEqual(expected) // deep equality  - Expected  - 1 + Received  + 6
  - Screenshot: [artefakte/04-cursor-loeschen-C-–-Cur-77343-eln-und-wiederholt-bis-leer-sim-ios-iphone14/test-finished-1.png](artefakte/04-cursor-loeschen-C-–-Cur-77343-eln-und-wiederholt-bis-leer-sim-ios-iphone14/test-finished-1.png)
- **[sim-ipad-quer] C – Cursor, Navigation, Löschen, Auswahl › C03 Rücktaste physisch einzeln und wiederholt bis leer** (tests/eingabe/04-cursor-loeschen.spec.js)
  - Error: Keine JavaScript-Seitenfehler  expect(received).toEqual(expected) // deep equality  - Expected  - 1 + Received  + 6
  - Screenshot: [artefakte/04-cursor-loeschen-C-–-Cur-77343-eln-und-wiederholt-bis-leer-sim-ipad-quer/test-finished-1.png](artefakte/04-cursor-loeschen-C-–-Cur-77343-eln-und-wiederholt-bis-leer-sim-ipad-quer/test-finished-1.png)
- **[webkit-ml0.101.0] C – Cursor, Navigation, Löschen, Auswahl › C03 Rücktaste physisch einzeln und wiederholt bis leer** (tests/eingabe/04-cursor-loeschen.spec.js)
  - Error: Keine JavaScript-Seitenfehler  expect(received).toEqual(expected) // deep equality  - Expected  - 1 + Received  + 6
  - Screenshot: [artefakte/04-cursor-loeschen-C-–-Cur-77343-eln-und-wiederholt-bis-leer-webkit-ml0-101-0/test-finished-1.png](artefakte/04-cursor-loeschen-C-–-Cur-77343-eln-und-wiederholt-bis-leer-webkit-ml0-101-0/test-finished-1.png)
- **[webkit-ml0.107.1] C – Cursor, Navigation, Löschen, Auswahl › C03 Rücktaste physisch einzeln und wiederholt bis leer** (tests/eingabe/04-cursor-loeschen.spec.js)
  - Error: Keine JavaScript-Seitenfehler  expect(received).toEqual(expected) // deep equality  - Expected  - 1 + Received  + 6
  - Screenshot: [artefakte/04-cursor-loeschen-C-–-Cur-77343-eln-und-wiederholt-bis-leer-webkit-ml0-107-1/test-finished-1.png](artefakte/04-cursor-loeschen-C-–-Cur-77343-eln-und-wiederholt-bis-leer-webkit-ml0-107-1/test-finished-1.png)
- **[webkit] F – Fokus und Feldwechsel › F03 Rückkehr in ein Feld setzt Eingabe fort** (tests/eingabe/05-fokus.spec.js)
  - Error: Keine JavaScript-Seitenfehler  expect(received).toEqual(expected) // deep equality  - Expected  - 1 + Received  + 6
  - Screenshot: [artefakte/05-fokus-F-–-Fokus-und-Fel-99368-ein-Feld-setzt-Eingabe-fort-webkit/test-finished-1.png](artefakte/05-fokus-F-–-Fokus-und-Fel-99368-ein-Feld-setzt-Eingabe-fort-webkit/test-finished-1.png)
- **[sim-ios-iphone14] F – Fokus und Feldwechsel › F03 Rückkehr in ein Feld setzt Eingabe fort** (tests/eingabe/05-fokus.spec.js)
  - Error: Keine JavaScript-Seitenfehler  expect(received).toEqual(expected) // deep equality  - Expected  - 1 + Received  + 6
  - Screenshot: [artefakte/05-fokus-F-–-Fokus-und-Fel-99368-ein-Feld-setzt-Eingabe-fort-sim-ios-iphone14/test-finished-1.png](artefakte/05-fokus-F-–-Fokus-und-Fel-99368-ein-Feld-setzt-Eingabe-fort-sim-ios-iphone14/test-finished-1.png)
- **[sim-ipad-quer] F – Fokus und Feldwechsel › F03 Rückkehr in ein Feld setzt Eingabe fort** (tests/eingabe/05-fokus.spec.js)
  - Error: Keine JavaScript-Seitenfehler  expect(received).toEqual(expected) // deep equality  - Expected  - 1 + Received  + 6
  - Screenshot: [artefakte/05-fokus-F-–-Fokus-und-Fel-99368-ein-Feld-setzt-Eingabe-fort-sim-ipad-quer/test-finished-1.png](artefakte/05-fokus-F-–-Fokus-und-Fel-99368-ein-Feld-setzt-Eingabe-fort-sim-ipad-quer/test-finished-1.png)
- **[webkit-ml0.101.0] F – Fokus und Feldwechsel › F03 Rückkehr in ein Feld setzt Eingabe fort** (tests/eingabe/05-fokus.spec.js)
  - Error: Keine JavaScript-Seitenfehler  expect(received).toEqual(expected) // deep equality  - Expected  - 1 + Received  + 6
  - Screenshot: [artefakte/05-fokus-F-–-Fokus-und-Fel-99368-ein-Feld-setzt-Eingabe-fort-webkit-ml0-101-0/test-finished-1.png](artefakte/05-fokus-F-–-Fokus-und-Fel-99368-ein-Feld-setzt-Eingabe-fort-webkit-ml0-101-0/test-finished-1.png)
- **[webkit-ml0.107.1] F – Fokus und Feldwechsel › F03 Rückkehr in ein Feld setzt Eingabe fort** (tests/eingabe/05-fokus.spec.js)
  - Error: Keine JavaScript-Seitenfehler  expect(received).toEqual(expected) // deep equality  - Expected  - 1 + Received  + 6
  - Screenshot: [artefakte/05-fokus-F-–-Fokus-und-Fel-99368-ein-Feld-setzt-Eingabe-fort-webkit-ml0-107-1/test-finished-1.png](artefakte/05-fokus-F-–-Fokus-und-Fel-99368-ein-Feld-setzt-Eingabe-fort-webkit-ml0-107-1/test-finished-1.png)
- **[chromium-ml0.107.1] F – Fokus und Feldwechsel › F04 Tab wechselt zum nächsten Feld, physische Eingabe folgt** (tests/eingabe/05-fokus.spec.js)
  - Error: expect(locator).toHaveText(expected) failed  Locator:  locator('#active') Expected: "B" Received: "A" Timeout:  7000ms
  - Screenshot: [artefakte/05-fokus-F-–-Fokus-und-Fel-cdd66-eld-physische-Eingabe-folgt-chromium-ml0-107-1/test-failed-1.png](artefakte/05-fokus-F-–-Fokus-und-Fel-cdd66-eld-physische-Eingabe-folgt-chromium-ml0-107-1/test-failed-1.png)
- **[firefox-ml0.107.1] F – Fokus und Feldwechsel › F04 Tab wechselt zum nächsten Feld, physische Eingabe folgt** (tests/eingabe/05-fokus.spec.js)
  - Error: expect(locator).toHaveText(expected) failed  Locator:  locator('#active') Expected: "B" Received: "A" Timeout:  7000ms
  - Screenshot: [artefakte/05-fokus-F-–-Fokus-und-Fel-cdd66-eld-physische-Eingabe-folgt-firefox-ml0-107-1/test-failed-1.png](artefakte/05-fokus-F-–-Fokus-und-Fel-cdd66-eld-physische-Eingabe-folgt-firefox-ml0-107-1/test-failed-1.png)
- **[webkit-ml0.107.1] F – Fokus und Feldwechsel › F04 Tab wechselt zum nächsten Feld, physische Eingabe folgt** (tests/eingabe/05-fokus.spec.js)
  - Error: expect(locator).toHaveText(expected) failed  Locator:  locator('#active') Expected: "B" Received: "A" Timeout:  7000ms
  - Screenshot: [artefakte/05-fokus-F-–-Fokus-und-Fel-cdd66-eld-physische-Eingabe-folgt-webkit-ml0-107-1/test-failed-1.png](artefakte/05-fokus-F-–-Fokus-und-Fel-cdd66-eld-physische-Eingabe-folgt-webkit-ml0-107-1/test-failed-1.png)
- **[chromium] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 0 ms nach Feldwechsel landet im neuen Feld** (tests/eingabe/05-fokus.spec.js)
  - Error: expect(received).toEqual(expected) // deep equality  - Expected  - 1 + Received  + 1    Object {
  - Hinweis: Ergebnis: 5 Wechsel: 5× im falschen Feld, 0× verloren
  - Screenshot: [artefakte/05-fokus-F-–-Fokus-und-Fel-3830e-echsel-landet-im-neuen-Feld-chromium/test-failed-1.png](artefakte/05-fokus-F-–-Fokus-und-Fel-3830e-echsel-landet-im-neuen-Feld-chromium/test-failed-1.png)
- **[firefox] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 0 ms nach Feldwechsel landet im neuen Feld** (tests/eingabe/05-fokus.spec.js)
  - Error: expect(received).toEqual(expected) // deep equality  - Expected  - 1 + Received  + 1    Object {
  - Hinweis: Ergebnis: 5 Wechsel: 4× im falschen Feld, 0× verloren
  - Screenshot: [artefakte/05-fokus-F-–-Fokus-und-Fel-3830e-echsel-landet-im-neuen-Feld-firefox/test-failed-1.png](artefakte/05-fokus-F-–-Fokus-und-Fel-3830e-echsel-landet-im-neuen-Feld-firefox/test-failed-1.png)
- **[webkit] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 0 ms nach Feldwechsel landet im neuen Feld** (tests/eingabe/05-fokus.spec.js)
  - Error: expect(received).toEqual(expected) // deep equality  - Expected  - 1 + Received  + 1    Object {
  - Hinweis: Ergebnis: 5 Wechsel: 1× im falschen Feld, 0× verloren
  - Screenshot: [artefakte/05-fokus-F-–-Fokus-und-Fel-3830e-echsel-landet-im-neuen-Feld-webkit/test-failed-1.png](artefakte/05-fokus-F-–-Fokus-und-Fel-3830e-echsel-landet-im-neuen-Feld-webkit/test-failed-1.png)
- **[sim-android-pixel7] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 0 ms nach Feldwechsel landet im neuen Feld** (tests/eingabe/05-fokus.spec.js)
  - Error: expect(received).toEqual(expected) // deep equality  - Expected  - 1 + Received  + 1    Object {
  - Hinweis: Ergebnis: 5 Wechsel: 5× im falschen Feld, 0× verloren
  - Screenshot: [artefakte/05-fokus-F-–-Fokus-und-Fel-3830e-echsel-landet-im-neuen-Feld-sim-android-pixel7/test-failed-1.png](artefakte/05-fokus-F-–-Fokus-und-Fel-3830e-echsel-landet-im-neuen-Feld-sim-android-pixel7/test-failed-1.png)
- **[sim-ios-iphone14] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 0 ms nach Feldwechsel landet im neuen Feld** (tests/eingabe/05-fokus.spec.js)
  - Error: expect(received).toEqual(expected) // deep equality  - Expected  - 1 + Received  + 1    Object {
  - Hinweis: Ergebnis: 5 Wechsel: 1× im falschen Feld, 0× verloren
  - Screenshot: [artefakte/05-fokus-F-–-Fokus-und-Fel-3830e-echsel-landet-im-neuen-Feld-sim-ios-iphone14/test-failed-1.png](artefakte/05-fokus-F-–-Fokus-und-Fel-3830e-echsel-landet-im-neuen-Feld-sim-ios-iphone14/test-failed-1.png)
- **[chromium] F – Fokus und Feldwechsel › F08 Erstfokus nach Laden: sofortige Eingabe landet im angeklickten Feld** (tests/eingabe/05-fokus.spec.js)
  - Error: expect(received).toEqual(expected) // deep equality  - Expected  - 1 + Received  + 1    Object {
  - Screenshot: [artefakte/05-fokus-F-–-Fokus-und-Fel-a897f-landet-im-angeklickten-Feld-chromium/test-failed-1.png](artefakte/05-fokus-F-–-Fokus-und-Fel-a897f-landet-im-angeklickten-Feld-chromium/test-failed-1.png)
- **[sim-android-pixel7] F – Fokus und Feldwechsel › F08 Erstfokus nach Laden: sofortige Eingabe landet im angeklickten Feld** (tests/eingabe/05-fokus.spec.js)
  - Error: expect(received).toEqual(expected) // deep equality  - Expected  - 1 + Received  + 1    Object {
  - Screenshot: [artefakte/05-fokus-F-–-Fokus-und-Fel-a897f-landet-im-angeklickten-Feld-sim-android-pixel7/test-failed-1.png](artefakte/05-fokus-F-–-Fokus-und-Fel-a897f-landet-im-angeklickten-Feld-sim-android-pixel7/test-failed-1.png)

## Messwerte und Hinweise bestandener Tests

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
- [sim-ipad-quer] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 0 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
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
- [chromium] D – Diagnosebereich und Ladefehler › D03 Diagnose kopieren: Kopierergebnis: 19:46:57 Diagnose kopiert
- [firefox] D – Diagnosebereich und Ladefehler › D03 Diagnose kopieren: Kopierergebnis: 19:48:30 Diagnose kopiert
- [webkit] D – Diagnosebereich und Ladefehler › D03 Diagnose kopieren: Kopierergebnis: 19:50:35 Diagnose kopiert
- [sim-android-pixel7] D – Diagnosebereich und Ladefehler › D03 Diagnose kopieren: Kopierergebnis: 19:51:52 Diagnose kopiert
- [sim-ios-iphone14] D – Diagnosebereich und Ladefehler › D03 Diagnose kopieren: Kopierergebnis: 19:53:38 Diagnose kopiert
- [sim-ipad-quer] D – Diagnosebereich und Ladefehler › D03 Diagnose kopieren: Kopierergebnis: 19:55:42 Diagnose kopiert
- [chromium-ml0.101.0] D – Diagnosebereich und Ladefehler › D03 Diagnose kopieren: Kopierergebnis: 19:56:47 Diagnose kopiert
- [firefox-ml0.101.0] D – Diagnosebereich und Ladefehler › D03 Diagnose kopieren: Kopierergebnis: 19:58:27 Diagnose kopiert
- [webkit-ml0.101.0] D – Diagnosebereich und Ladefehler › D03 Diagnose kopieren: Kopierergebnis: 20:00:27 Diagnose kopiert
- [chromium-ml0.107.1] D – Diagnosebereich und Ladefehler › D03 Diagnose kopieren: Kopierergebnis: 20:01:33 Diagnose kopiert
- [firefox-ml0.107.1] D – Diagnosebereich und Ladefehler › D03 Diagnose kopieren: Kopierergebnis: 20:03:12 Diagnose kopiert
- [webkit-ml0.107.1] D – Diagnosebereich und Ladefehler › D03 Diagnose kopieren: Kopierergebnis: 20:05:07 Diagnose kopiert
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
