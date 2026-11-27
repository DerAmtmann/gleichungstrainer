# Testbericht Eingabelabor – Lauf lauf-12-android-emulator

| Angabe | Wert |
|---|---|
| Datum (UTC) | 2026-11-27T15:08:40.469Z |
| Dauer | 1335 s |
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
| android-emulator-chrome | Android-Emulator mit echtem Chrome für Android (kein reales Gerät) | 84 | 63 | 20 | 1 | 0 |

## Fehlgeschlagene Tests (21)

- **[android-emulator-chrome] A – Testausdrücke › A06 2,5x−1,75 physisch (Komma-Taste)** (tests/eingabe/03-ausdruecke.spec.js)
  - Error: expect(received).toBe(expected) // Object.is equality  Expected: "2{,}5x-1{,}75" Received: "2{,}{,}"
  - Screenshot: [artefakte/03-ausdruecke-A-–-Testausd-4e19a-−1-75-physisch-Komma-Taste--android-emulator-chrome-retry1/test-failed-1.png](artefakte/03-ausdruecke-A-–-Testausd-4e19a-−1-75-physisch-Komma-Taste--android-emulator-chrome-retry1/test-failed-1.png)
  - Screenshot: [artefakte/03-ausdruecke-A-–-Testausd-4e19a-−1-75-physisch-Komma-Taste--android-emulator-chrome-retry1/test-failed-2.png](artefakte/03-ausdruecke-A-–-Testausd-4e19a-−1-75-physisch-Komma-Taste--android-emulator-chrome-retry1/test-failed-2.png)
- **[android-emulator-chrome] A – Testausdrücke › A06b physisches Komma: Dezimalkomma auch nach Variable/Klammer und am Anfang dokumentieren** (tests/eingabe/03-ausdruecke.spec.js)
  - Error: expect(received).toBe(expected) // Object.is equality  Expected: "0{,}5" Received: ""
  - Hinweis: Komma-Verhalten: {"0,5":"",",5":",5","x,5":"x,5","3,0":"3{,}0"}
  - Screenshot: [artefakte/03-ausdruecke-A-–-Testausd-18496-und-am-Anfang-dokumentieren-android-emulator-chrome-retry1/test-failed-1.png](artefakte/03-ausdruecke-A-–-Testausd-18496-und-am-Anfang-dokumentieren-android-emulator-chrome-retry1/test-failed-1.png)
  - Screenshot: [artefakte/03-ausdruecke-A-–-Testausd-18496-und-am-Anfang-dokumentieren-android-emulator-chrome-retry1/test-failed-2.png](artefakte/03-ausdruecke-A-–-Testausd-18496-und-am-Anfang-dokumentieren-android-emulator-chrome-retry1/test-failed-2.png)
- **[android-emulator-chrome] A – Testausdrücke › A09 x³−4x²+7 physisch (Potenzen, automatisches Verlassen des Exponenten)** (tests/eingabe/03-ausdruecke.spec.js)
  - Error: expect(received).toBe(expected) // Object.is equality  Expected: "x^3-4x^2+7" Received: ""
  - Screenshot: [artefakte/03-ausdruecke-A-–-Testausd-eab6e-s-Verlassen-des-Exponenten--android-emulator-chrome-retry1/test-failed-1.png](artefakte/03-ausdruecke-A-–-Testausd-eab6e-s-Verlassen-des-Exponenten--android-emulator-chrome-retry1/test-failed-1.png)
  - Screenshot: [artefakte/03-ausdruecke-A-–-Testausd-eab6e-s-Verlassen-des-Exponenten--android-emulator-chrome-retry1/test-failed-2.png](artefakte/03-ausdruecke-A-–-Testausd-eab6e-s-Verlassen-des-Exponenten--android-emulator-chrome-retry1/test-failed-2.png)
- **[android-emulator-chrome] A – Testausdrücke › A10 (x³−2x)/(x²+1) physisch mit / ** (tests/eingabe/03-ausdruecke.spec.js)
  - Error: expect(received).toMatch(expected)  Expected pattern: /^\\frac\{\(?x\^3-2x\)?\}\{\(?x\^2\+1\)?\}$/ Received string:  "(\\frac{x}{(x^2+1)}"
  - Hinweis: LaTeX: (\frac{(x^2+1)}{\placeholder{}}
  - Screenshot: [artefakte/03-ausdruecke-A-–-Testausdrücke-A10-x³−2x-x²-1-physisch-mit--android-emulator-chrome-retry1/test-failed-1.png](artefakte/03-ausdruecke-A-–-Testausdrücke-A10-x³−2x-x²-1-physisch-mit--android-emulator-chrome-retry1/test-failed-1.png)
  - Screenshot: [artefakte/03-ausdruecke-A-–-Testausdrücke-A10-x³−2x-x²-1-physisch-mit--android-emulator-chrome-retry1/test-failed-2.png](artefakte/03-ausdruecke-A-–-Testausdrücke-A10-x³−2x-x²-1-physisch-mit--android-emulator-chrome-retry1/test-failed-2.png)
- **[android-emulator-chrome] A – Testausdrücke › A10b mehrstellige Exponenten: Verhalten von x^23 dokumentieren** (tests/eingabe/03-ausdruecke.spec.js)
  - Error: expect(received).toContain(expected) // indexOf  Expected value: "x^{}" Received array: ["x^23", "x^{23}"]
  - Hinweis: x^23 ergibt: x^2
  - Screenshot: [artefakte/03-ausdruecke-A-–-Testausd-b7d23-lten-von-x-23-dokumentieren-android-emulator-chrome-retry1/test-failed-2.png](artefakte/03-ausdruecke-A-–-Testausd-b7d23-lten-von-x-23-dokumentieren-android-emulator-chrome-retry1/test-failed-2.png)
  - Screenshot: [artefakte/03-ausdruecke-A-–-Testausd-b7d23-lten-von-x-23-dokumentieren-android-emulator-chrome-retry1/test-failed-1.png](artefakte/03-ausdruecke-A-–-Testausd-b7d23-lten-von-x-23-dokumentieren-android-emulator-chrome-retry1/test-failed-1.png)
- **[android-emulator-chrome] A – Testausdrücke › A14 Gleichung physisch 3x-7=2x+5** (tests/eingabe/03-ausdruecke.spec.js)
  - Error: expect(received).toBe(expected) // Object.is equality  Expected: "3x-7=2x+5" Received: ""
  - Screenshot: [artefakte/03-ausdruecke-A-–-Testausd-0890f-leichung-physisch-3x-7-2x-5-android-emulator-chrome-retry1/test-failed-1.png](artefakte/03-ausdruecke-A-–-Testausd-0890f-leichung-physisch-3x-7-2x-5-android-emulator-chrome-retry1/test-failed-1.png)
  - Screenshot: [artefakte/03-ausdruecke-A-–-Testausd-0890f-leichung-physisch-3x-7-2x-5-android-emulator-chrome-retry1/test-failed-2.png](artefakte/03-ausdruecke-A-–-Testausd-0890f-leichung-physisch-3x-7-2x-5-android-emulator-chrome-retry1/test-failed-2.png)
- **[android-emulator-chrome] A – Testausdrücke › A15 physisch * → ·, / → Bruch** (tests/eingabe/03-ausdruecke.spec.js)
  - Error: expect(received).toBe(expected) // Object.is equality  Expected: "3\\cdot4" Received: "\\cdot"
  - Screenshot: [artefakte/03-ausdruecke-A-–-Testausdrücke-A15-physisch-→-·-→-Bruch-android-emulator-chrome-retry1/test-failed-1.png](artefakte/03-ausdruecke-A-–-Testausdrücke-A15-physisch-→-·-→-Bruch-android-emulator-chrome-retry1/test-failed-1.png)
  - Screenshot: [artefakte/03-ausdruecke-A-–-Testausdrücke-A15-physisch-→-·-→-Bruch-android-emulator-chrome-retry1/test-failed-2.png](artefakte/03-ausdruecke-A-–-Testausdrücke-A15-physisch-→-·-→-Bruch-android-emulator-chrome-retry1/test-failed-2.png)
- **[android-emulator-chrome] A – Testausdrücke › A16 Wechsel virtuell/physisch innerhalb eines Ausdrucks** (tests/eingabe/03-ausdruecke.spec.js)
  - Error: expect(received).toBe(expected) // Object.is equality  Expected: "3x+5=11" Received: "3x5="
  - Screenshot: [artefakte/03-ausdruecke-A-–-Testausd-17e62-h-innerhalb-eines-Ausdrucks-android-emulator-chrome-retry1/test-failed-2.png](artefakte/03-ausdruecke-A-–-Testausd-17e62-h-innerhalb-eines-Ausdrucks-android-emulator-chrome-retry1/test-failed-2.png)
  - Screenshot: [artefakte/03-ausdruecke-A-–-Testausd-17e62-h-innerhalb-eines-Ausdrucks-android-emulator-chrome-retry1/test-failed-1.png](artefakte/03-ausdruecke-A-–-Testausd-17e62-h-innerhalb-eines-Ausdrucks-android-emulator-chrome-retry1/test-failed-1.png)
- **[android-emulator-chrome] C – Cursor, Navigation, Löschen, Auswahl › C01 Einfügen in der Mitte nach Pfeil links** (tests/eingabe/04-cursor-loeschen.spec.js)
  - Error: expect(received).toBe(expected) // Object.is equality  Expected: "3x7+5" Received: "3"
  - Screenshot: [artefakte/04-cursor-loeschen-C-–-Cur-ff9c1--der-Mitte-nach-Pfeil-links-android-emulator-chrome-retry1/test-failed-1.png](artefakte/04-cursor-loeschen-C-–-Cur-ff9c1--der-Mitte-nach-Pfeil-links-android-emulator-chrome-retry1/test-failed-1.png)
  - Screenshot: [artefakte/04-cursor-loeschen-C-–-Cur-ff9c1--der-Mitte-nach-Pfeil-links-android-emulator-chrome-retry1/test-failed-2.png](artefakte/04-cursor-loeschen-C-–-Cur-ff9c1--der-Mitte-nach-Pfeil-links-android-emulator-chrome-retry1/test-failed-2.png)
- **[android-emulator-chrome] C – Cursor, Navigation, Löschen, Auswahl › C02 Pos1/Home setzt Cursor an den Anfang** (tests/eingabe/04-cursor-loeschen.spec.js)
  - Error: expect(received).toBe(expected) // Object.is equality  Expected: "-3x+5" Received: "3x"
  - Screenshot: [artefakte/04-cursor-loeschen-C-–-Cur-6ed94--setzt-Cursor-an-den-Anfang-android-emulator-chrome-retry1/test-failed-1.png](artefakte/04-cursor-loeschen-C-–-Cur-6ed94--setzt-Cursor-an-den-Anfang-android-emulator-chrome-retry1/test-failed-1.png)
  - Screenshot: [artefakte/04-cursor-loeschen-C-–-Cur-6ed94--setzt-Cursor-an-den-Anfang-android-emulator-chrome-retry1/test-failed-2.png](artefakte/04-cursor-loeschen-C-–-Cur-6ed94--setzt-Cursor-an-den-Anfang-android-emulator-chrome-retry1/test-failed-2.png)
- **[android-emulator-chrome] C – Cursor, Navigation, Löschen, Auswahl › C03 Rücktaste physisch einzeln und wiederholt bis leer** (tests/eingabe/04-cursor-loeschen.spec.js)
  - Error: expect(received).toBe(expected) // Object.is equality  Expected: "3x+" Received: "3"
  - Screenshot: [artefakte/04-cursor-loeschen-C-–-Cur-77343-eln-und-wiederholt-bis-leer-android-emulator-chrome-retry1/test-failed-1.png](artefakte/04-cursor-loeschen-C-–-Cur-77343-eln-und-wiederholt-bis-leer-android-emulator-chrome-retry1/test-failed-1.png)
  - Screenshot: [artefakte/04-cursor-loeschen-C-–-Cur-77343-eln-und-wiederholt-bis-leer-android-emulator-chrome-retry1/test-failed-2.png](artefakte/04-cursor-loeschen-C-–-Cur-77343-eln-und-wiederholt-bis-leer-android-emulator-chrome-retry1/test-failed-2.png)
- **[android-emulator-chrome] C – Cursor, Navigation, Löschen, Auswahl › C04 Entf löscht vorwärts** (tests/eingabe/04-cursor-loeschen.spec.js)
  - Error: expect(received).toBe(expected) // Object.is equality  Expected: "x+5" Received: ""
  - Screenshot: [artefakte/04-cursor-loeschen-C-–-Cur-a22d5-hl-C04-Entf-löscht-vorwärts-android-emulator-chrome-retry1/test-failed-2.png](artefakte/04-cursor-loeschen-C-–-Cur-a22d5-hl-C04-Entf-löscht-vorwärts-android-emulator-chrome-retry1/test-failed-2.png)
  - Screenshot: [artefakte/04-cursor-loeschen-C-–-Cur-a22d5-hl-C04-Entf-löscht-vorwärts-android-emulator-chrome-retry1/test-failed-1.png](artefakte/04-cursor-loeschen-C-–-Cur-a22d5-hl-C04-Entf-löscht-vorwärts-android-emulator-chrome-retry1/test-failed-1.png)
- **[android-emulator-chrome] C – Cursor, Navigation, Löschen, Auswahl › C07 Auswahl mit Umschalt+Pfeil und Löschen** (tests/eingabe/04-cursor-loeschen.spec.js)
  - Error: expect(received).toBe(expected) // Object.is equality  Expected: "3x" Received: ""
  - Screenshot: [artefakte/04-cursor-loeschen-C-–-Cur-3b43b--Umschalt-Pfeil-und-Löschen-android-emulator-chrome-retry1/test-failed-2.png](artefakte/04-cursor-loeschen-C-–-Cur-3b43b--Umschalt-Pfeil-und-Löschen-android-emulator-chrome-retry1/test-failed-2.png)
  - Screenshot: [artefakte/04-cursor-loeschen-C-–-Cur-3b43b--Umschalt-Pfeil-und-Löschen-android-emulator-chrome-retry1/test-failed-1.png](artefakte/04-cursor-loeschen-C-–-Cur-3b43b--Umschalt-Pfeil-und-Löschen-android-emulator-chrome-retry1/test-failed-1.png)
- **[android-emulator-chrome] C – Cursor, Navigation, Löschen, Auswahl › C08 Alles auswählen und überschreiben** (tests/eingabe/04-cursor-loeschen.spec.js)
  - Error: expect(received).toBe(expected) // Object.is equality  Expected: "9" Received: ""
  - Screenshot: [artefakte/04-cursor-loeschen-C-–-Cur-fe227-auswählen-und-überschreiben-android-emulator-chrome-retry1/test-finished-2.png](artefakte/04-cursor-loeschen-C-–-Cur-fe227-auswählen-und-überschreiben-android-emulator-chrome-retry1/test-finished-2.png)
  - Screenshot: [artefakte/04-cursor-loeschen-C-–-Cur-fe227-auswählen-und-überschreiben-android-emulator-chrome-retry1/test-finished-1.png](artefakte/04-cursor-loeschen-C-–-Cur-fe227-auswählen-und-überschreiben-android-emulator-chrome-retry1/test-finished-1.png)
- **[android-emulator-chrome] C – Cursor, Navigation, Löschen, Auswahl › C10 Virtuelle Taste nutzt aktuelle Cursorposition** (tests/eingabe/04-cursor-loeschen.spec.js)
  - Error: expect(received).toBe(expected) // Object.is equality  Expected: "3x5" Received: "x"
  - Screenshot: [artefakte/04-cursor-loeschen-C-–-Cur-cf28a-tzt-aktuelle-Cursorposition-android-emulator-chrome-retry1/test-failed-1.png](artefakte/04-cursor-loeschen-C-–-Cur-cf28a-tzt-aktuelle-Cursorposition-android-emulator-chrome-retry1/test-failed-1.png)
  - Screenshot: [artefakte/04-cursor-loeschen-C-–-Cur-cf28a-tzt-aktuelle-Cursorposition-android-emulator-chrome-retry1/test-failed-2.png](artefakte/04-cursor-loeschen-C-–-Cur-cf28a-tzt-aktuelle-Cursorposition-android-emulator-chrome-retry1/test-failed-2.png)
- **[android-emulator-chrome] C – Cursor, Navigation, Löschen, Auswahl › C11 Virtuelle Rücktaste in der Mitte** (tests/eingabe/04-cursor-loeschen.spec.js)
  - Error: expect(received).toBe(expected) // Object.is equality  Expected: "13" Received: ""
  - Screenshot: [artefakte/04-cursor-loeschen-C-–-Cur-c066c-elle-Rücktaste-in-der-Mitte-android-emulator-chrome-retry1/test-failed-1.png](artefakte/04-cursor-loeschen-C-–-Cur-c066c-elle-Rücktaste-in-der-Mitte-android-emulator-chrome-retry1/test-failed-1.png)
  - Screenshot: [artefakte/04-cursor-loeschen-C-–-Cur-c066c-elle-Rücktaste-in-der-Mitte-android-emulator-chrome-retry1/test-failed-2.png](artefakte/04-cursor-loeschen-C-–-Cur-c066c-elle-Rücktaste-in-der-Mitte-android-emulator-chrome-retry1/test-failed-2.png)
- **[android-emulator-chrome] C – Cursor, Navigation, Löschen, Auswahl › C13 Cursor per Klick/Tap positionieren** (tests/eingabe/04-cursor-loeschen.spec.js)
  - Error: Atom "2" lokalisierbar  expect(received).not.toBeNull()  Received: null
  - Screenshot: [artefakte/04-cursor-loeschen-C-–-Cur-a766a-per-Klick-Tap-positionieren-android-emulator-chrome-retry1/test-failed-1.png](artefakte/04-cursor-loeschen-C-–-Cur-a766a-per-Klick-Tap-positionieren-android-emulator-chrome-retry1/test-failed-1.png)
  - Screenshot: [artefakte/04-cursor-loeschen-C-–-Cur-a766a-per-Klick-Tap-positionieren-android-emulator-chrome-retry1/test-failed-2.png](artefakte/04-cursor-loeschen-C-–-Cur-a766a-per-Klick-Tap-positionieren-android-emulator-chrome-retry1/test-failed-2.png)
- **[android-emulator-chrome] F – Fokus und Feldwechsel › F05 Enter verändert den Inhalt nicht und erzeugt keinen Fehler** (tests/eingabe/05-fokus.spec.js)
  - Error: expect(received).toBe(expected) // Object.is equality  Expected: "3x" Received: ""
  - Screenshot: [artefakte/05-fokus-F-–-Fokus-und-Fel-d6581-t-und-erzeugt-keinen-Fehler-android-emulator-chrome-retry1/test-failed-1.png](artefakte/05-fokus-F-–-Fokus-und-Fel-d6581-t-und-erzeugt-keinen-Fehler-android-emulator-chrome-retry1/test-failed-1.png)
  - Screenshot: [artefakte/05-fokus-F-–-Fokus-und-Fel-d6581-t-und-erzeugt-keinen-Fehler-android-emulator-chrome-retry1/test-failed-2.png](artefakte/05-fokus-F-–-Fokus-und-Fel-d6581-t-und-erzeugt-keinen-Fehler-android-emulator-chrome-retry1/test-failed-2.png)
- **[android-emulator-chrome] R – Responsive Darstellung › R02 Langer Ausdruck: Feld scrollt intern, Seite nicht** (tests/eingabe/07-responsive.spec.js)
  - Error: expect(received).toBe(expected) // Object.is equality  Expected: "12x+34-56x+78=90x-12+34x-56+78x-90+12x-34" Received: ""
  - Screenshot: [artefakte/07-responsive-R-–-Responsi-55830--scrollt-intern-Seite-nicht-android-emulator-chrome-retry1/test-failed-2.png](artefakte/07-responsive-R-–-Responsi-55830--scrollt-intern-Seite-nicht-android-emulator-chrome-retry1/test-failed-2.png)
  - Screenshot: [artefakte/07-responsive-R-–-Responsi-55830--scrollt-intern-Seite-nicht-android-emulator-chrome-retry1/test-failed-1.png](artefakte/07-responsive-R-–-Responsi-55830--scrollt-intern-Seite-nicht-android-emulator-chrome-retry1/test-failed-1.png)
- **[android-emulator-chrome] R – Responsive Darstellung › R03 Aktives Feld nach Tasteneingabe im sichtbaren Bereich** (tests/eingabe/07-responsive.spec.js)
  - TypeError: Cannot read properties of null (reading 'height')
  - Screenshot: [artefakte/07-responsive-R-–-Responsi-70a01-ngabe-im-sichtbaren-Bereich-android-emulator-chrome-retry1/test-failed-2.png](artefakte/07-responsive-R-–-Responsi-70a01-ngabe-im-sichtbaren-Bereich-android-emulator-chrome-retry1/test-failed-2.png)
  - Screenshot: [artefakte/07-responsive-R-–-Responsi-70a01-ngabe-im-sichtbaren-Bereich-android-emulator-chrome-retry1/test-failed-1.png](artefakte/07-responsive-R-–-Responsi-70a01-ngabe-im-sichtbaren-Bereich-android-emulator-chrome-retry1/test-failed-1.png)
- **[android-emulator-chrome] Q01 QWERTZ-Tastencodes (Chromium/CDP)** (tests/eingabe/08-qwertz.spec.js)
  - Error: expect(received).toBe(expected) // Object.is equality  Expected: "3z+(4{,}5-z)=y" Received: ""
  - Screenshot: [artefakte/08-qwertz-Q01-QWERTZ-Tastencodes-Chromium-CDP--android-emulator-chrome-retry1/test-failed-2.png](artefakte/08-qwertz-Q01-QWERTZ-Tastencodes-Chromium-CDP--android-emulator-chrome-retry1/test-failed-2.png)
  - Screenshot: [artefakte/08-qwertz-Q01-QWERTZ-Tastencodes-Chromium-CDP--android-emulator-chrome-retry1/test-failed-1.png](artefakte/08-qwertz-Q01-QWERTZ-Tastencodes-Chromium-CDP--android-emulator-chrome-retry1/test-failed-1.png)

## Messwerte und Hinweise bestandener Tests

- [android-emulator-chrome] K – jede Taste einzeln (echter Klick/Tap) › K-Bruchserialisierung: MathLive liefert einstellige Brüche ggf. kompakt (Schnittstellenbefund): value (roh): \frac73
- [android-emulator-chrome] C – Cursor, Navigation, Löschen, Auswahl › C06 Bruchstruktur vollständig löschen (virtuelle Rücktaste, begrenzte Anzahl): Rücktasten bis leer: 4
- [android-emulator-chrome] C – Cursor, Navigation, Löschen, Auswahl › C12 Pfeilnavigation durch Bruch: hinein, Nenner, hinaus, zurück: LaTeX nach Rücknavigation: \frac{1}{20}+3
- [android-emulator-chrome] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 0 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [android-emulator-chrome] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 50 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [android-emulator-chrome] F – Fokus und Feldwechsel › F07 Sofortige Eingabe 100 ms nach Feldwechsel landet im neuen Feld: Ergebnis: 5 Wechsel: 0× im falschen Feld, 0× verloren
- [android-emulator-chrome] D – Diagnosebereich und Ladefehler › D03 Diagnose kopieren: Kopierergebnis: 16:29:06 Diagnose kopiert

## Übersprungen


Rohdaten: `ergebnis.json` (Playwright), `junit.xml`, `zusammenfassung.json`, HTML-Bericht `html/index.html`, Artefakte (Screenshots, Traces bei Fehlern) unter `artefakte/`.
