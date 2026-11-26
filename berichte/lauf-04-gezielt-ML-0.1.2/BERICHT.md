# Testbericht Eingabelabor – Lauf lauf-04-gezielt-ML-0.1.2

| Angabe | Wert |
|---|---|
| Datum (UTC) | 2026-11-26T19:09:52.547Z |
| Dauer | 155 s |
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
| chromium | lokale Browser-Engine (Playwright-Build, Windows) | 14 | 12 | 2 | 0 | 0 |
| webkit | lokale Browser-Engine (Playwright-Build, Windows) | 14 | 14 | 0 | 0 | 0 |
| sim-ios-iphone14 | SIMULIERT (Emulation, kein reales Gerät) | 14 | 12 | 2 | 0 | 0 |
| chromium-ml0.107.1 | lokale Browser-Engine (Playwright-Build, Windows) | 14 | 14 | 0 | 0 | 0 |
| firefox-ml0.107.1 | lokale Browser-Engine (Playwright-Build, Windows) | 14 | 14 | 0 | 0 | 0 |
| webkit-ml0.107.1 | lokale Browser-Engine (Playwright-Build, Windows) | 14 | 13 | 1 | 0 | 0 |

## Fehlgeschlagene Tests (5)

- **[webkit-ml0.107.1] C – Cursor, Navigation, Löschen, Auswahl › C03 Rücktaste physisch einzeln und wiederholt bis leer** (tests/eingabe/04-cursor-loeschen.spec.js)
  - Test timeout of 30000ms exceeded.
- **[chromium] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 0 ms nach Feldwechsel landet im neuen Feld** (tests/eingabe/05-fokus.spec.js)
  - Error: expect(received).toEqual(expected) // deep equality  - Expected  - 1 + Received  + 1    Object {
  - Hinweis: Ergebnis: 5 Wechsel: 5× im falschen Feld, 0× verloren
  - Screenshot: [artefakte/05-fokus-F-–-Fokus-und-Fel-3830e-echsel-landet-im-neuen-Feld-chromium/test-failed-1.png](artefakte/05-fokus-F-–-Fokus-und-Fel-3830e-echsel-landet-im-neuen-Feld-chromium/test-failed-1.png)
- **[sim-ios-iphone14] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 0 ms nach Feldwechsel landet im neuen Feld** (tests/eingabe/05-fokus.spec.js)
  - Error: expect(received).toEqual(expected) // deep equality  - Expected  - 1 + Received  + 1    Object {
  - Hinweis: Ergebnis: 5 Wechsel: 2× im falschen Feld, 0× verloren
  - Screenshot: [artefakte/05-fokus-F-–-Fokus-und-Fel-3830e-echsel-landet-im-neuen-Feld-sim-ios-iphone14/test-failed-1.png](artefakte/05-fokus-F-–-Fokus-und-Fel-3830e-echsel-landet-im-neuen-Feld-sim-ios-iphone14/test-failed-1.png)
- **[chromium] F – Fokus und Feldwechsel › F08 Erstfokus nach Laden: sofortige Eingabe landet im angeklickten Feld** (tests/eingabe/05-fokus.spec.js)
  - Error: expect(received).toEqual(expected) // deep equality  - Expected  - 1 + Received  + 1    Object {
  - Screenshot: [artefakte/05-fokus-F-–-Fokus-und-Fel-a897f-landet-im-angeklickten-Feld-chromium/test-failed-1.png](artefakte/05-fokus-F-–-Fokus-und-Fel-a897f-landet-im-angeklickten-Feld-chromium/test-failed-1.png)
- **[sim-ios-iphone14] F – Fokus und Feldwechsel › F08 Erstfokus nach Laden: sofortige Eingabe landet im angeklickten Feld** (tests/eingabe/05-fokus.spec.js)
  - Error: expect(received).toEqual(expected) // deep equality  - Expected  - 1 + Received  + 1    Object {
  - Screenshot: [artefakte/05-fokus-F-–-Fokus-und-Fel-a897f-landet-im-angeklickten-Feld-sim-ios-iphone14/test-failed-1.png](artefakte/05-fokus-F-–-Fokus-und-Fel-a897f-landet-im-angeklickten-Feld-sim-ios-iphone14/test-failed-1.png)

## Messwerte und Hinweise bestandener Tests

- [webkit] K – jede Taste einzeln (echter Klick/Tap) › K-Rücktaste löscht rückwärts, auch bei leerem Feld fehlerfrei: Umgebungsartefakt (kein Produktfehler): 1× AudioContext fehlt in dieser Engine-Umgebung
- [sim-ios-iphone14] K – jede Taste einzeln (echter Klick/Tap) › K-Rücktaste löscht rückwärts, auch bei leerem Feld fehlerfrei: Umgebungsartefakt (kein Produktfehler): 1× AudioContext fehlt in dieser Engine-Umgebung
- [webkit-ml0.107.1] K – jede Taste einzeln (echter Klick/Tap) › K-Rücktaste löscht rückwärts, auch bei leerem Feld fehlerfrei: Umgebungsartefakt (kein Produktfehler): 1× AudioContext fehlt in dieser Engine-Umgebung
- [webkit] C – Cursor, Navigation, Löschen, Auswahl › C03 Rücktaste physisch einzeln und wiederholt bis leer: Umgebungsartefakt (kein Produktfehler): 1× AudioContext fehlt in dieser Engine-Umgebung
- [sim-ios-iphone14] C – Cursor, Navigation, Löschen, Auswahl › C03 Rücktaste physisch einzeln und wiederholt bis leer: Umgebungsartefakt (kein Produktfehler): 1× AudioContext fehlt in dieser Engine-Umgebung
- [webkit] F – Fokus und Feldwechsel › F03 Rückkehr in ein Feld setzt Eingabe fort: Umgebungsartefakt (kein Produktfehler): 1× AudioContext fehlt in dieser Engine-Umgebung
- [sim-ios-iphone14] F – Fokus und Feldwechsel › F03 Rückkehr in ein Feld setzt Eingabe fort: Umgebungsartefakt (kein Produktfehler): 1× AudioContext fehlt in dieser Engine-Umgebung
- [webkit-ml0.107.1] F – Fokus und Feldwechsel › F03 Rückkehr in ein Feld setzt Eingabe fort: Umgebungsartefakt (kein Produktfehler): 1× AudioContext fehlt in dieser Engine-Umgebung
- [chromium] F – Fokus und Feldwechsel › F05 Enter verändert den Inhalt nicht und erzeugt keinen Fehler: change-Ereignis bei Enter: true
- [webkit] F – Fokus und Feldwechsel › F05 Enter verändert den Inhalt nicht und erzeugt keinen Fehler: change-Ereignis bei Enter: true
- [sim-ios-iphone14] F – Fokus und Feldwechsel › F05 Enter verändert den Inhalt nicht und erzeugt keinen Fehler: change-Ereignis bei Enter: true
- [chromium-ml0.107.1] F – Fokus und Feldwechsel › F05 Enter verändert den Inhalt nicht und erzeugt keinen Fehler: change-Ereignis bei Enter: true
- [firefox-ml0.107.1] F – Fokus und Feldwechsel › F05 Enter verändert den Inhalt nicht und erzeugt keinen Fehler: change-Ereignis bei Enter: true
- [webkit-ml0.107.1] F – Fokus und Feldwechsel › F05 Enter verändert den Inhalt nicht und erzeugt keinen Fehler: change-Ereignis bei Enter: true
- [webkit] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 0 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [chromium-ml0.107.1] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 0 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [firefox-ml0.107.1] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 0 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [webkit-ml0.107.1] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 0 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [chromium] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 50 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [webkit] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 50 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [sim-ios-iphone14] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 50 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [chromium-ml0.107.1] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 50 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [firefox-ml0.107.1] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 50 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [webkit-ml0.107.1] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 50 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [chromium] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 100 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [webkit] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 100 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [sim-ios-iphone14] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 100 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [chromium-ml0.107.1] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 100 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [firefox-ml0.107.1] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 100 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [webkit-ml0.107.1] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 100 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren

## Übersprungen


Rohdaten: `ergebnis.json` (Playwright), `junit.xml`, `zusammenfassung.json`, HTML-Bericht `html/index.html`, Artefakte (Screenshots, Traces bei Fehlern) unter `artefakte/`.
