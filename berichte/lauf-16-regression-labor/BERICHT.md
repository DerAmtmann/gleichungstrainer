# Testbericht Eingabelabor – Lauf lauf-16-regression-labor

| Angabe | Wert |
|---|---|
| Datum (UTC) | 2026-11-29T21:12:52.176Z |
| Dauer | 221 s |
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
| chromium | lokale Browser-Engine (Playwright-Build, Windows) | 84 | 84 | 0 | 0 | 0 |
| firefox | lokale Browser-Engine (Playwright-Build, Windows) | 84 | 83 | 0 | 0 | 1 |
| webkit | lokale Browser-Engine (Playwright-Build, Windows) | 84 | 82 | 0 | 1 | 1 |
| schnittstelle-chromium | lokale Browser-Engine (Playwright-Build, Windows) | 18 | 18 | 0 | 0 | 0 |

## Fehlgeschlagene Tests (1)

- **[webkit] L – Laden, Version, Tastaturlayout › L04 MathLive-eigene virtuelle Tastatur bleibt verborgen** (tests/eingabe/01-laden-und-layout.spec.js)
  - Test timeout of 30000ms exceeded.
  - Screenshot: [artefakte/01-laden-und-layout-L-–-La-12c5b-e-Tastatur-bleibt-verborgen-webkit-retry1/test-finished-1.png](artefakte/01-laden-und-layout-L-–-La-12c5b-e-Tastatur-bleibt-verborgen-webkit-retry1/test-finished-1.png)

## Messwerte und Hinweise bestandener Tests

- [webkit] K – jede Taste einzeln (echter Klick/Tap) › K-Rücktaste löscht rückwärts, auch bei leerem Feld fehlerfrei: Umgebungsartefakt (kein Produktfehler): 1× AudioContext fehlt in dieser Engine-Umgebung
- [chromium] K – jede Taste einzeln (echter Klick/Tap) › K-Bruchserialisierung: MathLive liefert einstellige Brüche ggf. kompakt (Schnittstellenbefund): value (roh): \frac73
- [firefox] K – jede Taste einzeln (echter Klick/Tap) › K-Bruchserialisierung: MathLive liefert einstellige Brüche ggf. kompakt (Schnittstellenbefund): value (roh): \frac73
- [webkit] K – jede Taste einzeln (echter Klick/Tap) › K-Bruchserialisierung: MathLive liefert einstellige Brüche ggf. kompakt (Schnittstellenbefund): value (roh): \frac73
- [chromium] A – Testausdrücke › A06b physisches Komma: Dezimalkomma auch nach Variable/Klammer und am Anfang dokumentieren: Komma-Verhalten: {"0,5":"0{,}5",",5":",5","x,5":"x,5","3,0":"3{,}0"}
- [firefox] A – Testausdrücke › A06b physisches Komma: Dezimalkomma auch nach Variable/Klammer und am Anfang dokumentieren: Komma-Verhalten: {"0,5":"0{,}5",",5":",5","x,5":"x,5","3,0":"3{,}0"}
- [webkit] A – Testausdrücke › A06b physisches Komma: Dezimalkomma auch nach Variable/Klammer und am Anfang dokumentieren: Komma-Verhalten: {"0,5":"0{,}5",",5":",5","x,5":"x,5","3,0":"3{,}0"} · Umgebungsartefakt (kein Produktfehler): 1× AudioContext fehlt in dieser Engine-Umgebung
- [chromium] A – Testausdrücke › A10 (x³−2x)/(x²+1) physisch mit / : LaTeX: \frac{(x^3-2x)}{(x^2+1)}
- [firefox] A – Testausdrücke › A10 (x³−2x)/(x²+1) physisch mit / : LaTeX: \frac{(x^3-2x)}{(x^2+1)}
- [webkit] A – Testausdrücke › A10 (x³−2x)/(x²+1) physisch mit / : LaTeX: \frac{(x^3-2x)}{(x^2+1)}
- [chromium] A – Testausdrücke › A10b mehrstellige Exponenten: Verhalten von x^23 dokumentieren: x^23 ergibt: x^23
- [firefox] A – Testausdrücke › A10b mehrstellige Exponenten: Verhalten von x^23 dokumentieren: x^23 ergibt: x^23
- [webkit] A – Testausdrücke › A10b mehrstellige Exponenten: Verhalten von x^23 dokumentieren: x^23 ergibt: x^23
- [webkit] C – Cursor, Navigation, Löschen, Auswahl › C03 Rücktaste physisch einzeln und wiederholt bis leer: Umgebungsartefakt (kein Produktfehler): 1× AudioContext fehlt in dieser Engine-Umgebung
- [chromium] C – Cursor, Navigation, Löschen, Auswahl › C06 Bruchstruktur vollständig löschen (virtuelle Rücktaste, begrenzte Anzahl): Rücktasten bis leer: 4
- [firefox] C – Cursor, Navigation, Löschen, Auswahl › C06 Bruchstruktur vollständig löschen (virtuelle Rücktaste, begrenzte Anzahl): Rücktasten bis leer: 4
- [webkit] C – Cursor, Navigation, Löschen, Auswahl › C06 Bruchstruktur vollständig löschen (virtuelle Rücktaste, begrenzte Anzahl): Rücktasten bis leer: 4
- [chromium] C – Cursor, Navigation, Löschen, Auswahl › C12 Pfeilnavigation durch Bruch: hinein, Nenner, hinaus, zurück: LaTeX nach Rücknavigation: \frac{1}{20}+3
- [firefox] C – Cursor, Navigation, Löschen, Auswahl › C12 Pfeilnavigation durch Bruch: hinein, Nenner, hinaus, zurück: LaTeX nach Rücknavigation: \frac{1}{20}+3
- [webkit] C – Cursor, Navigation, Löschen, Auswahl › C12 Pfeilnavigation durch Bruch: hinein, Nenner, hinaus, zurück: LaTeX nach Rücknavigation: \frac{1}{20}+3
- [webkit] F – Fokus und Feldwechsel › F03 Rückkehr in ein Feld setzt Eingabe fort: Umgebungsartefakt (kein Produktfehler): 1× AudioContext fehlt in dieser Engine-Umgebung
- [chromium] F – Fokus und Feldwechsel › F05 Enter verändert den Inhalt nicht und erzeugt keinen Fehler: change-Ereignis bei Enter: true
- [firefox] F – Fokus und Feldwechsel › F05 Enter verändert den Inhalt nicht und erzeugt keinen Fehler: change-Ereignis bei Enter: true
- [webkit] F – Fokus und Feldwechsel › F05 Enter verändert den Inhalt nicht und erzeugt keinen Fehler: change-Ereignis bei Enter: true
- [chromium] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 0 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [firefox] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 0 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [webkit] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 0 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [chromium] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 50 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [firefox] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 50 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [webkit] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 50 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [chromium] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 100 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [firefox] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 100 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [webkit] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 100 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [chromium] D – Diagnosebereich und Ladefehler › D03 Diagnose kopieren: Kopierergebnis: 22:13:26 Diagnose kopiert
- [firefox] D – Diagnosebereich und Ladefehler › D03 Diagnose kopieren: Kopierergebnis: 22:14:37 Diagnose kopiert
- [webkit] D – Diagnosebereich und Ladefehler › D03 Diagnose kopieren: Kopierergebnis: 22:16:08 Diagnose kopiert
- [chromium] R – Responsive Darstellung › R01 Viewports: keine Überbreite, Tastenzielgröße: Hinweis Zielgröße < 44 px: phone-320x568: min. 37.5×48.0 px
- [firefox] R – Responsive Darstellung › R01 Viewports: keine Überbreite, Tastenzielgröße: Hinweis Zielgröße < 44 px: phone-320x568: min. 37.5×48.0 px
- [webkit] R – Responsive Darstellung › R01 Viewports: keine Überbreite, Tastenzielgröße: Hinweis Zielgröße < 44 px: phone-320x568: min. 37.5×48.0 px
- [chromium] R – Responsive Darstellung › R03 Aktives Feld nach Tasteneingabe im sichtbaren Bereich: Feld D: {"y":34,"h":63,"vpH":720}
- [firefox] R – Responsive Darstellung › R03 Aktives Feld nach Tasteneingabe im sichtbaren Bereich: Feld D: {"y":34,"h":62,"vpH":720}
- [webkit] R – Responsive Darstellung › R03 Aktives Feld nach Tasteneingabe im sichtbaren Bereich: Feld D: {"y":36,"h":61,"vpH":720}
- [schnittstelle-chromium] S – Lösungsabschluss mit MathLive-Eingaben › S16 eindeutige Lösung: gekürzter Bruch physisch, ungekürzter Hinweis, gerundete Dezimalzahl virtuell: LaTeX a: \div6 · LaTeX b: x=0{,}67 · LaTeX b: x=0{,}66
- [schnittstelle-chromium] S – Lösungsabschluss mit MathLive-Eingaben › S17 unlösbar: Aussage, ℝ falsch, ∅ (⚡-Taste) richtig: LaTeX a: -3x · LaTeX b: 5=7 · LaTeX d: \mathbb{R} · LaTeX d: \varnothing
- [schnittstelle-chromium] S – Lösungsabschluss mit MathLive-Eingaben › S18 allgemeingültig: ℝ-Taste richtig, Variable z: LaTeX a: -2z · LaTeX b: 1=1 · LaTeX d: \varnothing · LaTeX d: \mathbb{R}
- [schnittstelle-chromium] S – MathLive-LaTeX wird vom Kern exakt gelesen › S01 Grundgleichung virtuell: LaTeX b: 3x-7=2x+5
- [schnittstelle-chromium] S – MathLive-LaTeX wird vom Kern exakt gelesen › S02 Klammer mit negativem Faktor virtuell: LaTeX b: -3(2x-5)=x+1
- [schnittstelle-chromium] S – MathLive-LaTeX wird vom Kern exakt gelesen › S03 Bruch virtuell, Nenner per Tap/Klick: LaTeX b: \frac{2x+3}{5}=7
- [schnittstelle-chromium] S – MathLive-LaTeX wird vom Kern exakt gelesen › S04 einstelliger Bruch physisch (MathLive-Kurzform \frac73): LaTeX b: 3x=\frac73
- [schnittstelle-chromium] S – MathLive-LaTeX wird vom Kern exakt gelesen › S05 Dezimalkomma virtuell und physisch: LaTeX b: 2{,}5x-1{,}75=0 · LaTeX c: 0{,}5x=1{,}25
- [schnittstelle-chromium] S – MathLive-LaTeX wird vom Kern exakt gelesen › S06 Malpunkt virtuell und physisch (*), Minusklammer, Variable y: LaTeX b: 3\cdot y-(y-4)=10 · LaTeX c: 2\cdot(z+1)=2z+2
- [schnittstelle-chromium] S – MathLive-LaTeX wird vom Kern exakt gelesen › S07 unlösbar virtuell: LaTeX b: 3x+5=3x+7
- [schnittstelle-chromium] S – MathLive-LaTeX wird vom Kern exakt gelesen › S08 Fehlerfälle: leerer Bruch E03, Potenz E06, Wurzel E06, fremde Variable E05, Komma ohne Ziffer E03: LaTeX b: \frac{=3}{\placeholder{}} · LaTeX c: x^2=4 · LaTeX a: \sqrt{x=2} · LaTeX a: \sqrt{x}=2 · LaTeX d: x+y=4
- [schnittstelle-chromium] S – MathLive-LaTeX wird vom Kern exakt gelesen › S09 Komma ohne vorangehende Ziffer physisch → E03: LaTeX b: x=,5
- [schnittstelle-chromium] S – MathLive-LaTeX wird vom Kern exakt gelesen › S10 Operationen aus Feld A: T, −5x−6, ÷3, ·(−2): LaTeX a: T · LaTeX a: -5x-6 · LaTeX a: \div3 · LaTeX a: \cdot(-2) · LaTeX a: \cdot0 · LaTeX a: \div x
- [schnittstelle-chromium] S – Schrittprüfung mit MathLive-Eingaben › S12 Äquivalenzumformung −6 richtig, einseitig, falsche Operation: LaTeX a: -6 · LaTeX b: 3x=9 · LaTeX a: -6 · LaTeX b: 3x=15 · LaTeX a: -6 · LaTeX b: x=3
- [schnittstelle-chromium] S – Schrittprüfung mit MathLive-Eingaben › S13 Termumformung T: Klammer richtig und falsch aufgelöst, Seitenwechsel: LaTeX a: T · LaTeX b: -6x+12=18 · LaTeX a: T · LaTeX b: -6x-4=18 · LaTeX a: T · LaTeX b: 18=-3(2x-4)
- [schnittstelle-chromium] S – Schrittprüfung mit MathLive-Eingaben › S14 Division mit Bruchergebnis, Multiplikation mit negativer Zahl, Variable z: LaTeX a: \div6 · LaTeX b: z=\frac46 · LaTeX a: \cdot(-1) · LaTeX b: z=-3
- [schnittstelle-chromium] S – Schrittprüfung mit MathLive-Eingaben › S15 Fehlerfälle über die Tastatur: ÷0, ·0, fremde Variable, unvollständig: LaTeX a: \div0 · LaTeX b: x=3 · LaTeX a: \cdot0 · LaTeX b: 0=0 · LaTeX a: T · LaTeX b: x+y=4 · LaTeX a: \div3 · LaTeX b: x=\frac{\placeholder{}}{\placeholder{}}

## Übersprungen

- [firefox] Q01 QWERTZ-Tastencodes (Chromium/CDP)
- [webkit] Q01 QWERTZ-Tastencodes (Chromium/CDP)

Rohdaten: `ergebnis.json` (Playwright), `junit.xml`, `zusammenfassung.json`, HTML-Bericht `html/index.html`, Artefakte (Screenshots, Traces bei Fehlern) unter `artefakte/`.
