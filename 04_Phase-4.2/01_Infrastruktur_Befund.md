# Befund verfügbare Infrastruktur (Phase 4.2)

Stand: 2026-11-26, erhoben durch tatsächliche Befehlsausführung auf dem Arbeitsrechner.

| Komponente | Befund | Bewertung |
|---|---|---|
| Betriebssystem | Windows 11 Education 10.0.26200 | lokale Tests möglich |
| Node.js / npm | v26.13.0 / 11.20.0 | ausreichend (package.json: engines ≥ 22) |
| Python | 3.12.10 | nicht benötigt |
| Git | **nicht installiert** | Blocker für CLAUDE.md-Regel „Git verwenden“; Installation braucht Freigabe (z. B. `winget install Git.Git`) |
| npm-Registry / Internet | erreichbar (HTTP 200) | Installation möglich |
| MathLive | lokal installiert, exakt gepinnt: 0.111.4 (Standard), 0.107.1, 0.101.0 (Vergleich) | package-lock.json vorhanden |
| Playwright | @playwright/test 1.65.1 mit Chromium, Firefox, WebKit installiert | lokale Browsertests laufen |
| Lokaler HTTP-Server | `tools/server.mjs` (ohne Abhängigkeiten, 127.0.0.1:8178) | läuft, von Playwright automatisch gestartet |
| Java / adb / Appium | nicht installiert | für lokale Realgeräte ohnehin keine Geräte vorhanden |
| Externe Gerätecloud | **keine Zugangsdaten** (keine BROWSERSTACK_*/LAMBDATEST_*/SAUCE_* Umgebungsvariablen) | Blocker für reale Gerätetests |
| Reale Geräte | Auftraggeber stellt keine bereit | nur über kostenpflichtigen Anbieter |

## Übergabeprüfung
- Alle 11 Dateien des Übergabepakets stimmen mit `DATEILISTE_SHA256.txt` überein (`npm run test:integritaet`).
- Originale (`01_Originale`, `02_Entwicklung`, `03_Dokumentation`) bleiben unverändert; Entwicklung in `labor/`, `tests/`, `tools/`.
- Der Original-Prototyp ML-0.1.0 lädt MathLive 0.101.0 tatsächlich vom CDN und ist bedienbar (Test P01 in Chromium/Firefox/WebKit).
