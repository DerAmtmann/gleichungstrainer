# Testbericht Eingabelabor – Lauf lauf-14-schnittstelle-schritt

| Angabe | Wert |
|---|---|
| Datum (UTC) | 2026-11-29T19:33:27.598Z |
| Dauer | 112 s |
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
| schnittstelle-chromium | lokale Browser-Engine (Playwright-Build, Windows) | 15 | 15 | 0 | 0 | 0 |
| schnittstelle-firefox | lokale Browser-Engine (Playwright-Build, Windows) | 15 | 15 | 0 | 0 | 0 |
| schnittstelle-webkit | lokale Browser-Engine (Playwright-Build, Windows) | 15 | 13 | 0 | 2 | 0 |
| schnittstelle-sim-iphone14 | SIMULIERT (Emulation, kein reales Gerät) | 15 | 15 | 0 | 0 | 0 |

## Fehlgeschlagene Tests (2)

- **[schnittstelle-webkit] S – MathLive-LaTeX wird vom Kern exakt gelesen › S01 Grundgleichung virtuell** (tests/schnittstelle/kern-mathlive.spec.js)
  - Test timeout of 30000ms exceeded.
  - Hinweis: LaTeX b: 3x-7=2x+5
  - Screenshot: [../2026-11-29T19-33-27/artefakte/kern-mathlive-S-–-MathLive-c35cf-S01-Grundgleichung-virtuell-schnittstelle-webkit-retry1/test-finished-1.png](../2026-11-29T19-33-27/artefakte/kern-mathlive-S-–-MathLive-c35cf-S01-Grundgleichung-virtuell-schnittstelle-webkit-retry1/test-finished-1.png)
- **[schnittstelle-webkit] S – MathLive-LaTeX wird vom Kern exakt gelesen › S02 Klammer mit negativem Faktor virtuell** (tests/schnittstelle/kern-mathlive.spec.js)
  - Test timeout of 30000ms exceeded.
  - Hinweis: LaTeX b: -3(2x-5)=x+1
  - Screenshot: [../2026-11-29T19-33-27/artefakte/kern-mathlive-S-–-MathLive-be960-t-negativem-Faktor-virtuell-schnittstelle-webkit-retry1/test-finished-1.png](../2026-11-29T19-33-27/artefakte/kern-mathlive-S-–-MathLive-be960-t-negativem-Faktor-virtuell-schnittstelle-webkit-retry1/test-finished-1.png)

## Messwerte und Hinweise bestandener Tests

- [schnittstelle-chromium] S – MathLive-LaTeX wird vom Kern exakt gelesen › S01 Grundgleichung virtuell: LaTeX b: 3x-7=2x+5
- [schnittstelle-firefox] S – MathLive-LaTeX wird vom Kern exakt gelesen › S01 Grundgleichung virtuell: LaTeX b: 3x-7=2x+5
- [schnittstelle-sim-iphone14] S – MathLive-LaTeX wird vom Kern exakt gelesen › S01 Grundgleichung virtuell: LaTeX b: 3x-7=2x+5
- [schnittstelle-chromium] S – MathLive-LaTeX wird vom Kern exakt gelesen › S02 Klammer mit negativem Faktor virtuell: LaTeX b: -3(2x-5)=x+1
- [schnittstelle-firefox] S – MathLive-LaTeX wird vom Kern exakt gelesen › S02 Klammer mit negativem Faktor virtuell: LaTeX b: -3(2x-5)=x+1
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

## Übersprungen


Rohdaten: `ergebnis.json` (Playwright), `junit.xml`, `zusammenfassung.json`, HTML-Bericht `html/index.html`, Artefakte (Screenshots, Traces bei Fehlern) unter `artefakte/`.
