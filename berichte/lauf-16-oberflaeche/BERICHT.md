# Testbericht Eingabelabor – Lauf lauf-16-oberflaeche

| Angabe | Wert |
|---|---|
| Datum (UTC) | 2026-11-29T21:08:07.571Z |
| Dauer | 100 s |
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
| oberflaeche-chromium | lokale Browser-Engine (Playwright-Build, Windows) | 16 | 16 | 0 | 0 | 0 |
| oberflaeche-firefox | lokale Browser-Engine (Playwright-Build, Windows) | 16 | 16 | 0 | 0 | 0 |
| oberflaeche-webkit | lokale Browser-Engine (Playwright-Build, Windows) | 16 | 16 | 0 | 0 | 0 |
| oberflaeche-sim-iphone14 | SIMULIERT (Emulation, kein reales Gerät) | 16 | 15 | 0 | 0 | 1 |
| oberflaeche-sim-pixel7 | SIMULIERT (Emulation, kein reales Gerät) | 16 | 15 | 0 | 0 | 1 |

## Fehlgeschlagene Tests (0)

Keine.

## Messwerte und Hinweise bestandener Tests

- [oberflaeche-webkit] O – Trainer-Oberfläche › O03 Fehler: Rückmeldung rot, Verlauf und Eingaben bleiben, Korrektur möglich: Umgebung: 2× AudioContext fehlt (WebKit/Windows), ausgenommen
- [oberflaeche-sim-iphone14] O – Trainer-Oberfläche › O03 Fehler: Rückmeldung rot, Verlauf und Eingaben bleiben, Korrektur möglich: Umgebung: 2× AudioContext fehlt (WebKit/Windows), ausgenommen
- [oberflaeche-webkit] O – Trainer-Oberfläche › O05 Sondertaste T setzt die Termumformung, Klammer wird aufgelöst (P02); Klammerfehler K01: Umgebung: 1× AudioContext fehlt (WebKit/Windows), ausgenommen
- [oberflaeche-sim-iphone14] O – Trainer-Oberfläche › O05 Sondertaste T setzt die Termumformung, Klammer wird aufgelöst (P02); Klammerfehler K01: Umgebung: 1× AudioContext fehlt (WebKit/Windows), ausgenommen
- [oberflaeche-webkit] O – Trainer-Oberfläche › O06 Unlösbare Gleichung: Lösungsmengenfeld erscheint, ℝ falsch, ∅ (⚡) richtig: Umgebung: 1× AudioContext fehlt (WebKit/Windows), ausgenommen
- [oberflaeche-sim-iphone14] O – Trainer-Oberfläche › O06 Unlösbare Gleichung: Lösungsmengenfeld erscheint, ℝ falsch, ∅ (⚡) richtig: Umgebung: 1× AudioContext fehlt (WebKit/Windows), ausgenommen

## Übersprungen

- [oberflaeche-sim-iphone14] O – Trainer-Oberfläche › O04 Physische Tastatur: Eingabe, Enter wechselt zur Gleichung bzw. prüft, Variable y
- [oberflaeche-sim-pixel7] O – Trainer-Oberfläche › O04 Physische Tastatur: Eingabe, Enter wechselt zur Gleichung bzw. prüft, Variable y

Rohdaten: `ergebnis.json` (Playwright), `junit.xml`, `zusammenfassung.json`, HTML-Bericht `html/index.html`, Artefakte (Screenshots, Traces bei Fehlern) unter `artefakte/`.
