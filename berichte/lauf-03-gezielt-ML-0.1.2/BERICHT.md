# Testbericht Eingabelabor – Lauf lauf-03-gezielt-ML-0.1.2

| Angabe | Wert |
|---|---|
| Datum (UTC) | 2026-11-26T19:07:18.976Z |
| Dauer | 68 s |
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
| webkit | lokale Browser-Engine (Playwright-Build, Windows) | 5 | 2 | 3 | 0 | 0 |
| sim-ios-iphone14 | SIMULIERT (Emulation, kein reales Gerät) | 5 | 2 | 3 | 0 | 0 |
| chromium-ml0.107.1 | lokale Browser-Engine (Playwright-Build, Windows) | 5 | 4 | 1 | 0 | 0 |
| firefox-ml0.107.1 | lokale Browser-Engine (Playwright-Build, Windows) | 5 | 4 | 1 | 0 | 0 |
| webkit-ml0.107.1 | lokale Browser-Engine (Playwright-Build, Windows) | 5 | 1 | 4 | 0 | 0 |

## Fehlgeschlagene Tests (12)

- **[webkit] K – jede Taste einzeln (echter Klick/Tap) › K-Rücktaste löscht rückwärts, auch bei leerem Feld fehlerfrei** (tests/eingabe/02-einzeltasten.spec.js)
  - Error: Keine JavaScript-Seitenfehler  expect(received).toEqual(expected) // deep equality  - Expected  - 1 + Received  + 6
  - Screenshot: [artefakte/02-einzeltasten-K-–-jede-T-cb438--bei-leerem-Feld-fehlerfrei-webkit/test-finished-1.png](artefakte/02-einzeltasten-K-–-jede-T-cb438--bei-leerem-Feld-fehlerfrei-webkit/test-finished-1.png)
- **[sim-ios-iphone14] K – jede Taste einzeln (echter Klick/Tap) › K-Rücktaste löscht rückwärts, auch bei leerem Feld fehlerfrei** (tests/eingabe/02-einzeltasten.spec.js)
  - Error: Keine JavaScript-Seitenfehler  expect(received).toEqual(expected) // deep equality  - Expected  - 1 + Received  + 6
  - Screenshot: [artefakte/02-einzeltasten-K-–-jede-T-cb438--bei-leerem-Feld-fehlerfrei-sim-ios-iphone14/test-finished-1.png](artefakte/02-einzeltasten-K-–-jede-T-cb438--bei-leerem-Feld-fehlerfrei-sim-ios-iphone14/test-finished-1.png)
- **[webkit-ml0.107.1] K – jede Taste einzeln (echter Klick/Tap) › K-Rücktaste löscht rückwärts, auch bei leerem Feld fehlerfrei** (tests/eingabe/02-einzeltasten.spec.js)
  - Error: Keine JavaScript-Seitenfehler  expect(received).toEqual(expected) // deep equality  - Expected  - 1 + Received  + 6
  - Screenshot: [artefakte/02-einzeltasten-K-–-jede-T-cb438--bei-leerem-Feld-fehlerfrei-webkit-ml0-107-1/test-finished-1.png](artefakte/02-einzeltasten-K-–-jede-T-cb438--bei-leerem-Feld-fehlerfrei-webkit-ml0-107-1/test-finished-1.png)
- **[webkit] C – Cursor, Navigation, Löschen, Auswahl › C03 Rücktaste physisch einzeln und wiederholt bis leer** (tests/eingabe/04-cursor-loeschen.spec.js)
  - Error: Keine JavaScript-Seitenfehler  expect(received).toEqual(expected) // deep equality  - Expected  - 1 + Received  + 6
  - Screenshot: [artefakte/04-cursor-loeschen-C-–-Cur-77343-eln-und-wiederholt-bis-leer-webkit/test-finished-1.png](artefakte/04-cursor-loeschen-C-–-Cur-77343-eln-und-wiederholt-bis-leer-webkit/test-finished-1.png)
- **[sim-ios-iphone14] C – Cursor, Navigation, Löschen, Auswahl › C03 Rücktaste physisch einzeln und wiederholt bis leer** (tests/eingabe/04-cursor-loeschen.spec.js)
  - Error: Keine JavaScript-Seitenfehler  expect(received).toEqual(expected) // deep equality  - Expected  - 1 + Received  + 6
  - Screenshot: [artefakte/04-cursor-loeschen-C-–-Cur-77343-eln-und-wiederholt-bis-leer-sim-ios-iphone14/test-finished-1.png](artefakte/04-cursor-loeschen-C-–-Cur-77343-eln-und-wiederholt-bis-leer-sim-ios-iphone14/test-finished-1.png)
- **[webkit-ml0.107.1] C – Cursor, Navigation, Löschen, Auswahl › C03 Rücktaste physisch einzeln und wiederholt bis leer** (tests/eingabe/04-cursor-loeschen.spec.js)
  - Error: Keine JavaScript-Seitenfehler  expect(received).toEqual(expected) // deep equality  - Expected  - 1 + Received  + 6
  - Screenshot: [artefakte/04-cursor-loeschen-C-–-Cur-77343-eln-und-wiederholt-bis-leer-webkit-ml0-107-1/test-finished-1.png](artefakte/04-cursor-loeschen-C-–-Cur-77343-eln-und-wiederholt-bis-leer-webkit-ml0-107-1/test-finished-1.png)
- **[webkit] F – Fokus und Feldwechsel › F03 Rückkehr in ein Feld setzt Eingabe fort** (tests/eingabe/05-fokus.spec.js)
  - Error: Keine JavaScript-Seitenfehler  expect(received).toEqual(expected) // deep equality  - Expected  - 1 + Received  + 6
  - Screenshot: [artefakte/05-fokus-F-–-Fokus-und-Fel-99368-ein-Feld-setzt-Eingabe-fort-webkit/test-finished-1.png](artefakte/05-fokus-F-–-Fokus-und-Fel-99368-ein-Feld-setzt-Eingabe-fort-webkit/test-finished-1.png)
- **[sim-ios-iphone14] F – Fokus und Feldwechsel › F03 Rückkehr in ein Feld setzt Eingabe fort** (tests/eingabe/05-fokus.spec.js)
  - Error: Keine JavaScript-Seitenfehler  expect(received).toEqual(expected) // deep equality  - Expected  - 1 + Received  + 6
  - Screenshot: [artefakte/05-fokus-F-–-Fokus-und-Fel-99368-ein-Feld-setzt-Eingabe-fort-sim-ios-iphone14/test-finished-1.png](artefakte/05-fokus-F-–-Fokus-und-Fel-99368-ein-Feld-setzt-Eingabe-fort-sim-ios-iphone14/test-finished-1.png)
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

## Messwerte und Hinweise bestandener Tests


## Übersprungen


Rohdaten: `ergebnis.json` (Playwright), `junit.xml`, `zusammenfassung.json`, HTML-Bericht `html/index.html`, Artefakte (Screenshots, Traces bei Fehlern) unter `artefakte/`.
