# Testbericht Eingabelabor – Lauf lauf-07-komma-vorpruefung

| Angabe | Wert |
|---|---|
| Datum (UTC) | 2026-11-26T19:41:58.918Z |
| Dauer | 35 s |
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
| chromium | lokale Browser-Engine (Playwright-Build, Windows) | 7 | 7 | 0 | 0 | 0 |
| firefox | lokale Browser-Engine (Playwright-Build, Windows) | 7 | 6 | 0 | 0 | 1 |
| webkit | lokale Browser-Engine (Playwright-Build, Windows) | 7 | 6 | 0 | 0 | 1 |

## Fehlgeschlagene Tests (0)

Keine.

## Messwerte und Hinweise bestandener Tests

- [chromium] A – Testausdrücke › A06b physisches Komma: Dezimalkomma auch nach Variable/Klammer und am Anfang dokumentieren: Komma-Verhalten: {"0,5":"0{,}5",",5":",5","x,5":"x,5","3,0":"3{,}0"}
- [firefox] A – Testausdrücke › A06b physisches Komma: Dezimalkomma auch nach Variable/Klammer und am Anfang dokumentieren: Komma-Verhalten: {"0,5":"0{,}5",",5":",5","x,5":"x,5","3,0":"3{,}0"}
- [webkit] A – Testausdrücke › A06b physisches Komma: Dezimalkomma auch nach Variable/Klammer und am Anfang dokumentieren: Komma-Verhalten: {"0,5":"0{,}5",",5":",5","x,5":"x,5","3,0":"3{,}0"} · Umgebungsartefakt (kein Produktfehler): 1× AudioContext fehlt in dieser Engine-Umgebung

## Übersprungen

- [firefox] Q01 QWERTZ-Tastencodes (Chromium/CDP)
- [webkit] Q01 QWERTZ-Tastencodes (Chromium/CDP)

Rohdaten: `ergebnis.json` (Playwright), `junit.xml`, `zusammenfassung.json`, HTML-Bericht `html/index.html`, Artefakte (Screenshots, Traces bei Fehlern) unter `artefakte/`.
