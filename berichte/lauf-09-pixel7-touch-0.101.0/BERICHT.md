# Testbericht Eingabelabor – Lauf lauf-09-pixel7-touch-0.101.0

| Angabe | Wert |
|---|---|
| Datum (UTC) | 2026-11-26T20:00:01.353Z |
| Dauer | 22 s |
| System | Windows_NT 10.0.26200 (x64) |
| Node.js | v26.13.0 |
| Playwright | 1.65.1 |
| MathLive | Standard 0.107.1; Vergleich 0.111.4, 0.101.0 |
| Engines | Chromium 159.0.8154.6, Firefox 159.0, WebKit 27.2 |
| Befehl | `npx playwright test (Konfiguration: playwright.config.js)` |

> **Einordnung:** Alle Läufe fanden lokal unter Windows statt. „sim-*“-Projekte sind Geräte-*Emulationen* (Viewport, Touch-Ereignisse, User-Agent) und **keine realen Gerätetests**. WebKit unter Windows ist **nicht** Safari auf macOS/iOS. Reale Geräte: nicht getestet (siehe Phasenbericht).

## Ergebnis je Projekt

| Projekt | Art | Gesamt | PASS | FAIL | FLAKY | SKIPPED |
|---|---|---:|---:|---:|---:|---:|
| sim-android-pixel7 | SIMULIERT (Emulation, kein reales Gerät) | 12 | 0 | 12 | 0 | 0 |

## Fehlgeschlagene Tests (12)

- **[sim-android-pixel7] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 0 ms nach Feldwechsel landet im neuen Feld** (tests/eingabe/05-fokus.spec.js)
  - Error: expect(received).toEqual(expected) // deep equality  - Expected  - 1 + Received  + 1    Object {
  - Hinweis: Ergebnis: 5 Wechsel: 0× im falschen Feld, 5× verloren
  - Screenshot: [artefakte/05-fokus-F-–-Fokus-und-Fel-3830e-echsel-landet-im-neuen-Feld-sim-android-pixel7/test-failed-1.png](artefakte/05-fokus-F-–-Fokus-und-Fel-3830e-echsel-landet-im-neuen-Feld-sim-android-pixel7/test-failed-1.png)
- **[sim-android-pixel7] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 0 ms nach Feldwechsel landet im neuen Feld** (tests/eingabe/05-fokus.spec.js)
  - Error: expect(received).toEqual(expected) // deep equality  - Expected  - 1 + Received  + 1    Object {
  - Hinweis: Ergebnis: 5 Wechsel: 0× im falschen Feld, 5× verloren
  - Screenshot: [artefakte/05-fokus-F-–-Fokus-und-Fel-3830e-echsel-landet-im-neuen-Feld-sim-android-pixel7-repeat1/test-failed-1.png](artefakte/05-fokus-F-–-Fokus-und-Fel-3830e-echsel-landet-im-neuen-Feld-sim-android-pixel7-repeat1/test-failed-1.png)
- **[sim-android-pixel7] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 0 ms nach Feldwechsel landet im neuen Feld** (tests/eingabe/05-fokus.spec.js)
  - Error: expect(received).toEqual(expected) // deep equality  - Expected  - 1 + Received  + 1    Object {
  - Hinweis: Ergebnis: 5 Wechsel: 0× im falschen Feld, 5× verloren
  - Screenshot: [artefakte/05-fokus-F-–-Fokus-und-Fel-3830e-echsel-landet-im-neuen-Feld-sim-android-pixel7-repeat2/test-failed-1.png](artefakte/05-fokus-F-–-Fokus-und-Fel-3830e-echsel-landet-im-neuen-Feld-sim-android-pixel7-repeat2/test-failed-1.png)
- **[sim-android-pixel7] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 50 ms nach Feldwechsel landet im neuen Feld** (tests/eingabe/05-fokus.spec.js)
  - Error: expect(received).toEqual(expected) // deep equality  - Expected  - 1 + Received  + 1    Object {
  - Hinweis: Ergebnis: 5 Wechsel: 0× im falschen Feld, 5× verloren
  - Screenshot: [artefakte/05-fokus-F-–-Fokus-und-Fel-b3b3b-echsel-landet-im-neuen-Feld-sim-android-pixel7/test-failed-1.png](artefakte/05-fokus-F-–-Fokus-und-Fel-b3b3b-echsel-landet-im-neuen-Feld-sim-android-pixel7/test-failed-1.png)
- **[sim-android-pixel7] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 50 ms nach Feldwechsel landet im neuen Feld** (tests/eingabe/05-fokus.spec.js)
  - Error: expect(received).toEqual(expected) // deep equality  - Expected  - 1 + Received  + 1    Object {
  - Hinweis: Ergebnis: 5 Wechsel: 0× im falschen Feld, 5× verloren
  - Screenshot: [artefakte/05-fokus-F-–-Fokus-und-Fel-b3b3b-echsel-landet-im-neuen-Feld-sim-android-pixel7-repeat1/test-failed-1.png](artefakte/05-fokus-F-–-Fokus-und-Fel-b3b3b-echsel-landet-im-neuen-Feld-sim-android-pixel7-repeat1/test-failed-1.png)
- **[sim-android-pixel7] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 50 ms nach Feldwechsel landet im neuen Feld** (tests/eingabe/05-fokus.spec.js)
  - Error: expect(received).toEqual(expected) // deep equality  - Expected  - 1 + Received  + 1    Object {
  - Hinweis: Ergebnis: 5 Wechsel: 0× im falschen Feld, 5× verloren
  - Screenshot: [artefakte/05-fokus-F-–-Fokus-und-Fel-b3b3b-echsel-landet-im-neuen-Feld-sim-android-pixel7-repeat2/test-failed-1.png](artefakte/05-fokus-F-–-Fokus-und-Fel-b3b3b-echsel-landet-im-neuen-Feld-sim-android-pixel7-repeat2/test-failed-1.png)
- **[sim-android-pixel7] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 100 ms nach Feldwechsel landet im neuen Feld** (tests/eingabe/05-fokus.spec.js)
  - Error: expect(received).toEqual(expected) // deep equality  - Expected  - 1 + Received  + 1    Object {
  - Hinweis: Ergebnis: 5 Wechsel: 0× im falschen Feld, 5× verloren
  - Screenshot: [artefakte/05-fokus-F-–-Fokus-und-Fel-5f82f-echsel-landet-im-neuen-Feld-sim-android-pixel7/test-failed-1.png](artefakte/05-fokus-F-–-Fokus-und-Fel-5f82f-echsel-landet-im-neuen-Feld-sim-android-pixel7/test-failed-1.png)
- **[sim-android-pixel7] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 100 ms nach Feldwechsel landet im neuen Feld** (tests/eingabe/05-fokus.spec.js)
  - Error: expect(received).toEqual(expected) // deep equality  - Expected  - 1 + Received  + 1    Object {
  - Hinweis: Ergebnis: 5 Wechsel: 0× im falschen Feld, 5× verloren
  - Screenshot: [artefakte/05-fokus-F-–-Fokus-und-Fel-5f82f-echsel-landet-im-neuen-Feld-sim-android-pixel7-repeat1/test-failed-1.png](artefakte/05-fokus-F-–-Fokus-und-Fel-5f82f-echsel-landet-im-neuen-Feld-sim-android-pixel7-repeat1/test-failed-1.png)
- **[sim-android-pixel7] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 100 ms nach Feldwechsel landet im neuen Feld** (tests/eingabe/05-fokus.spec.js)
  - Error: expect(received).toEqual(expected) // deep equality  - Expected  - 1 + Received  + 1    Object {
  - Hinweis: Ergebnis: 5 Wechsel: 0× im falschen Feld, 5× verloren
  - Screenshot: [artefakte/05-fokus-F-–-Fokus-und-Fel-5f82f-echsel-landet-im-neuen-Feld-sim-android-pixel7-repeat2/test-failed-1.png](artefakte/05-fokus-F-–-Fokus-und-Fel-5f82f-echsel-landet-im-neuen-Feld-sim-android-pixel7-repeat2/test-failed-1.png)
- **[sim-android-pixel7] F – Fokus und Feldwechsel › F08 Erstfokus nach Laden: sofortige Eingabe landet im angeklickten Feld** (tests/eingabe/05-fokus.spec.js)
  - Error: expect(received).toEqual(expected) // deep equality  - Expected  - 1 + Received  + 1    Object {
  - Screenshot: [artefakte/05-fokus-F-–-Fokus-und-Fel-a897f-landet-im-angeklickten-Feld-sim-android-pixel7/test-failed-1.png](artefakte/05-fokus-F-–-Fokus-und-Fel-a897f-landet-im-angeklickten-Feld-sim-android-pixel7/test-failed-1.png)
- **[sim-android-pixel7] F – Fokus und Feldwechsel › F08 Erstfokus nach Laden: sofortige Eingabe landet im angeklickten Feld** (tests/eingabe/05-fokus.spec.js)
  - Error: expect(received).toEqual(expected) // deep equality  - Expected  - 1 + Received  + 1    Object {
  - Screenshot: [artefakte/05-fokus-F-–-Fokus-und-Fel-a897f-landet-im-angeklickten-Feld-sim-android-pixel7-repeat1/test-failed-1.png](artefakte/05-fokus-F-–-Fokus-und-Fel-a897f-landet-im-angeklickten-Feld-sim-android-pixel7-repeat1/test-failed-1.png)
- **[sim-android-pixel7] F – Fokus und Feldwechsel › F08 Erstfokus nach Laden: sofortige Eingabe landet im angeklickten Feld** (tests/eingabe/05-fokus.spec.js)
  - Error: expect(received).toEqual(expected) // deep equality  - Expected  - 1 + Received  + 1    Object {
  - Screenshot: [artefakte/05-fokus-F-–-Fokus-und-Fel-a897f-landet-im-angeklickten-Feld-sim-android-pixel7-repeat2/test-failed-1.png](artefakte/05-fokus-F-–-Fokus-und-Fel-a897f-landet-im-angeklickten-Feld-sim-android-pixel7-repeat2/test-failed-1.png)

## Messwerte und Hinweise bestandener Tests


## Übersprungen


Rohdaten: `ergebnis.json` (Playwright), `junit.xml`, `zusammenfassung.json`, HTML-Bericht `html/index.html`, Artefakte (Screenshots, Traces bei Fehlern) unter `artefakte/`.
