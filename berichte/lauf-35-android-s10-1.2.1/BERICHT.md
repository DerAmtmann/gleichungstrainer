# Testbericht Eingabelabor – Lauf lauf-35-android-s10-1.2.1

| Angabe | Wert |
|---|---|
| Datum (UTC) | 2026-12-04T17:00:17.381Z |
| Dauer | 914 s |
| System | Windows_NT 10.0.26300 (x64) |
| Node.js | v26.13.0 |
| Playwright | 1.65.1 |
| MathLive | Standard 0.107.1; Vergleich 0.111.4, 0.101.0 |
| Engines | Chromium 159.0.8154.6, Firefox 159.0, WebKit 27.2 |
| Befehl | `npx playwright test (Konfiguration: playwright.android.config.js)` |

> **Einordnung:** Alle Läufe fanden lokal unter Windows statt. „sim-*“-Projekte sind Geräte-*Emulationen* (Viewport, Touch-Ereignisse, User-Agent) und **keine realen Gerätetests**. WebKit unter Windows ist **nicht** Safari auf macOS/iOS. **Ausnahme:** „android-real-*“-Projekte liefen auf einem realen Android-Telefon per USB (siehe `13_Phase-5/01_Reale_Geraete.md`).

## Ergebnis je Projekt

| Projekt | Art | Gesamt | PASS | FAIL | FLAKY | SKIPPED |
|---|---|---:|---:|---:|---:|---:|
| android-real-chrome | REALES GERÄT (Android-Telefon per USB, echtes Chrome) | 84 | 82 | 2 | 0 | 0 |
| android-real-trainer | REALES GERÄT (Android-Telefon per USB, echtes Chrome) | 46 | 38 | 0 | 0 | 8 |
| android-real-trainer-gebuendelt | REALES GERÄT (Android-Telefon per USB, echtes Chrome) | 46 | 38 | 0 | 0 | 8 |

## Fehlgeschlagene Tests (2)

- **[android-real-chrome] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 0 ms nach Feldwechsel landet im neuen Feld** (tests/eingabe/05-fokus.spec.js)
  - Error: expect(received).toEqual(expected) // deep equality  - Expected  - 1 + Received  + 1    Object {
  - Hinweis: Ergebnis: 5 Wechsel: 0× im falschen Feld, 5× verloren
  - Screenshot: [artefakte/05-fokus-F-–-Fokus-und-Fel-3830e-echsel-landet-im-neuen-Feld-android-real-chrome-retry1/test-failed-1.png](artefakte/05-fokus-F-–-Fokus-und-Fel-3830e-echsel-landet-im-neuen-Feld-android-real-chrome-retry1/test-failed-1.png)
  - Screenshot: [artefakte/05-fokus-F-–-Fokus-und-Fel-3830e-echsel-landet-im-neuen-Feld-android-real-chrome-retry1/test-failed-2.png](artefakte/05-fokus-F-–-Fokus-und-Fel-3830e-echsel-landet-im-neuen-Feld-android-real-chrome-retry1/test-failed-2.png)
- **[android-real-chrome] F – Fokus und Feldwechsel › F08 Erstfokus nach Laden: sofortige Eingabe landet im angeklickten Feld** (tests/eingabe/05-fokus.spec.js)
  - Error: expect(received).toEqual(expected) // deep equality  - Expected  - 1 + Received  + 1    Object {
  - Screenshot: [artefakte/05-fokus-F-–-Fokus-und-Fel-a897f-landet-im-angeklickten-Feld-android-real-chrome-retry1/test-failed-1.png](artefakte/05-fokus-F-–-Fokus-und-Fel-a897f-landet-im-angeklickten-Feld-android-real-chrome-retry1/test-failed-1.png)
  - Screenshot: [artefakte/05-fokus-F-–-Fokus-und-Fel-a897f-landet-im-angeklickten-Feld-android-real-chrome-retry1/test-failed-2.png](artefakte/05-fokus-F-–-Fokus-und-Fel-a897f-landet-im-angeklickten-Feld-android-real-chrome-retry1/test-failed-2.png)

## Messwerte und Hinweise bestandener Tests

- [android-real-chrome] K – jede Taste einzeln (echter Klick/Tap) › K-Bruchserialisierung: MathLive liefert einstellige Brüche ggf. kompakt (Schnittstellenbefund): value (roh): \frac73
- [android-real-chrome] A – Testausdrücke › A06b physisches Komma: Dezimalkomma auch nach Variable/Klammer und am Anfang dokumentieren: Komma-Verhalten: {"0,5":"0{,}5",",5":",5","x,5":"x,5","3,0":"3{,}0"}
- [android-real-chrome] A – Testausdrücke › A10 (x³−2x)/(x²+1) physisch mit / : LaTeX: \frac{(x^3-2x)}{(x^2+1)}
- [android-real-chrome] A – Testausdrücke › A10b mehrstellige Exponenten: Verhalten von x^23 dokumentieren: x^23 ergibt: x^23
- [android-real-chrome] C – Cursor, Navigation, Löschen, Auswahl › C06 Bruchstruktur vollständig löschen (virtuelle Rücktaste, begrenzte Anzahl): Rücktasten bis leer: 4
- [android-real-chrome] C – Cursor, Navigation, Löschen, Auswahl › C12 Pfeilnavigation durch Bruch: hinein, Nenner, hinaus, zurück: LaTeX nach Rücknavigation: \frac{1}{20}+3
- [android-real-chrome] F – Fokus und Feldwechsel › F05 Enter verändert den Inhalt nicht und erzeugt keinen Fehler: change-Ereignis bei Enter: true
- [android-real-chrome] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 50 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [android-real-chrome] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 100 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [android-real-chrome] D – Diagnosebereich und Ladefehler › D03 Diagnose kopieren: Kopierergebnis: 18:05:38 Diagnose kopiert
- [android-real-chrome] R – Responsive Darstellung › R03 Aktives Feld nach Tasteneingabe im sichtbaren Bereich: Feld D: {"y":50,"h":60,"vpH":722}
- [android-real-trainer] BF – Barrierefreiheit › BF01 axe-core in allen Zuständen: Start, Fehler, Hinweis, Lösungsmenge, gelöst mit Belohnung: axe bekannt (Start): aria-input-field-name: #operation,span[aria-label=""] | aria-input-field-name: #nextEq,.ML__keyboard-sink[role="textbox"][aria-autocomplete="none"] | nested-interactive: #operation | nested-interactive: #nextEq · axe bekannt (Fehlermeldung): aria-input-field-name: #operation,span[aria-label=""] | nested-interactive: #operation | nested-interactive: #nextEq · axe bekannt (Hinweis): aria-input-field-name: #operation,.ML__keyboard-sink[aria-label=""][role="textbox"] | aria-input-field-name: #nextEq,.ML__keyboard-sink[aria-label=""][role="textbox"] | nested-interactive: #operation | nested-interactive: #nextEq · axe bekannt (Lösungsmenge): aria-input-field-name: #operation,.ML__keyboard-sink[role="textbox"][aria-autocomplete="none"] | aria-input-field-name: #nextEq,.ML__keyboard-sink[aria-label=""][role="textbox"] | aria-input-field-name: #menge,.ML__keyboard-sink[aria-label=""][role="textbox"] | nested-interactive: #operation | nested-interactive: #nextEq | nested-interactive: #menge · axe bekannt (gelöst mit Belohnung): aria-input-field-name: #menge,.ML__keyboard-sink[aria-label=""][role="textbox"] | nested-interactive: #menge
- [android-real-trainer-gebuendelt] BF – Barrierefreiheit › BF01 axe-core in allen Zuständen: Start, Fehler, Hinweis, Lösungsmenge, gelöst mit Belohnung: axe bekannt (Start): aria-input-field-name: #operation,span[aria-label=""] | aria-input-field-name: #nextEq,.ML__keyboard-sink[role="textbox"][aria-autocomplete="none"] | nested-interactive: #operation | nested-interactive: #nextEq · axe bekannt (Fehlermeldung): aria-input-field-name: #operation,span[aria-label=""] | nested-interactive: #operation | nested-interactive: #nextEq · axe bekannt (Hinweis): aria-input-field-name: #operation,.ML__keyboard-sink[aria-label=""][role="textbox"] | aria-input-field-name: #nextEq,.ML__keyboard-sink[aria-label=""][role="textbox"] | nested-interactive: #operation | nested-interactive: #nextEq · axe bekannt (Lösungsmenge): aria-input-field-name: #operation,.ML__keyboard-sink[role="textbox"][aria-autocomplete="none"] | aria-input-field-name: #nextEq,.ML__keyboard-sink[aria-label=""][role="textbox"] | aria-input-field-name: #menge,.ML__keyboard-sink[aria-label=""][role="textbox"] | nested-interactive: #operation | nested-interactive: #nextEq | nested-interactive: #menge · axe bekannt (gelöst mit Belohnung): aria-input-field-name: #menge,.ML__keyboard-sink[aria-label=""][role="textbox"] | nested-interactive: #menge
- [android-real-trainer] E – Eingabe im Trainer (§29) › E05 Bruch: Zähler, Wechsel in den Nenner per Klick/Tipp, Struktur verlassen, im Nenner löschen, Bruch ganz löschen: Rücktasten bis Bruch gelöscht: 7
- [android-real-trainer-gebuendelt] E – Eingabe im Trainer (§29) › E05 Bruch: Zähler, Wechsel in den Nenner per Klick/Tipp, Struktur verlassen, im Nenner löschen, Bruch ganz löschen: Rücktasten bis Bruch gelöscht: 7
- [android-real-trainer] E – Eingabe im Trainer (§29) › E11 Sichtbarkeit des aktiven Feldes beim Tippen auf der virtuellen Tastatur (gemessen): Feld sichtbar beim Tippen: [{"b":411,"h":722,"feldOben":337,"feldUnten":384,"tasteOben":623,"hoehe":722,"sichtbar":true}]
- [android-real-trainer-gebuendelt] E – Eingabe im Trainer (§29) › E11 Sichtbarkeit des aktiven Feldes beim Tippen auf der virtuellen Tastatur (gemessen): Feld sichtbar beim Tippen: [{"b":411,"h":722,"feldOben":337,"feldUnten":384,"tasteOben":623,"hoehe":722,"sichtbar":true}]

## Übersprungen

- [android-real-trainer] BF – Barrierefreiheit › BF03 Bedienung nur mit der Tastatur: Tab erreicht alle Bedienelemente, Aufgabe lösbar ohne Maus
- [android-real-trainer-gebuendelt] BF – Barrierefreiheit › BF03 Bedienung nur mit der Tastatur: Tab erreicht alle Bedienelemente, Aufgabe lösbar ohne Maus
- [android-real-trainer] BF – Barrierefreiheit › BF04 Sichtbarer Tastaturfokus auf Knöpfen und Tasten
- [android-real-trainer-gebuendelt] BF – Barrierefreiheit › BF04 Sichtbarer Tastaturfokus auf Knöpfen und Tasten
- [android-real-trainer] E – Eingabe im Trainer (§29) › E01 Cursor: Anfang (Pos1), Ende, Mitte mit Pfeiltasten (physisch)
- [android-real-trainer-gebuendelt] E – Eingabe im Trainer (§29) › E01 Cursor: Anfang (Pos1), Ende, Mitte mit Pfeiltasten (physisch)
- [android-real-trainer] E – Eingabe im Trainer (§29) › E04 Entf, Auswahl löschen, alles auswählen und überschreiben (physisch)
- [android-real-trainer-gebuendelt] E – Eingabe im Trainer (§29) › E04 Entf, Auswahl löschen, alles auswählen und überschreiben (physisch)
- [android-real-trainer] E – Eingabe im Trainer (§29) › E06 Bruch physisch: „/“, Pfeil in den Nenner, Pfeil hinaus
- [android-real-trainer-gebuendelt] E – Eingabe im Trainer (§29) › E06 Bruch physisch: „/“, Pfeil in den Nenner, Pfeil hinaus
- [android-real-trainer] E – Eingabe im Trainer (§29) › E08 Wechsel virtuelle ↔ physische Tastatur im selben Feld
- [android-real-trainer-gebuendelt] E – Eingabe im Trainer (§29) › E08 Wechsel virtuelle ↔ physische Tastatur im selben Feld
- [android-real-trainer] E – Eingabe im Trainer (§29) › E10 Fenstergröße ändern: Eingabe bleibt erhalten, keine Überbreite, aktives Feld bleibt aktiv
- [android-real-trainer-gebuendelt] E – Eingabe im Trainer (§29) › E10 Fenstergröße ändern: Eingabe bleibt erhalten, keine Überbreite, aktives Feld bleibt aktiv
- [android-real-trainer] O – Trainer-Oberfläche › O04 Physische Tastatur: Eingabe, Enter wechselt zur Gleichung bzw. prüft, Variable y
- [android-real-trainer-gebuendelt] O – Trainer-Oberfläche › O04 Physische Tastatur: Eingabe, Enter wechselt zur Gleichung bzw. prüft, Variable y

Rohdaten: `ergebnis.json` (Playwright), `junit.xml`, `zusammenfassung.json`, HTML-Bericht `html/index.html`, Artefakte (Screenshots, Traces bei Fehlern) unter `artefakte/`.
