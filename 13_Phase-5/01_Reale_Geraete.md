# Phase 5 – Prüfung auf realen Geräten (Nachtrag zur Abnahme 1.0.0)

Stand: 2026-12-03. Geprüft wurde die abgenommene Version 1.0.0, Online-Fassung https://deramtmann.github.io/gleichungstrainer/.

## Ausgangslage
- AWS Device Farm bleibt für das Konto des Auftraggebers gesperrt. Ursache ist eine Service Control Policy der AWS-verwalteten Organisation, Support-Fall 179582386400021 (siehe `04_Phase-4.2/08_Geraetetest_AWS.md`). Die tägliche Prüfung meldet am 2026-12-03 weiterhin „gesperrt“.
- Ersatzweg: Geräte des Auftraggebers per USB an den Entwicklungsrechner (Windows 11) anschließen.
  - **Android:** Chrome über adb und Playwright.
  - **iPhone/iPad:** Safari über die öffentliche Web-Inspector-Fernautomation mit dem quelloffenen Werkzeug pymobiledevice3 11.69.0. Es ist außerhalb des Repositorys installiert unter `C:\Users\ASB-NB\iOS-Werkzeuge`.

## Ergebnisse

| Lauf | Gerät | System / Browser | Ergebnis | Belege |
|---|---|---|---|---|
| 21 | iPhone 13 mini (iPhone14,4) | iOS 27.2.1, Safari 27.2, 375 × 664 CSS-Pixel | **14/14 bestanden** | `berichte/lauf-21-iphone13mini/` |
| 22 | iPad 8. Generation (iPad11,6) | iPadOS 18.6.2, Safari 18.6, 1080 × 740 CSS-Pixel | **14/14 bestanden** | `berichte/lauf-22-ipad8/` |
| – | Samsung Galaxy A04s | – | **nicht prüfbar**: Das Gerät wird per Google Family Link beaufsichtigt, der Entwicklermodus ist deshalb gesperrt („Aktion nicht zulässig“). Die Sperre wurde bewusst nicht umgangen. | – |

### Prüfpunkte (`geraetetest/ios_safari.py`)
1. **G01:** Der Trainer lädt, MathLive ist bereit.
2. **G02:** Die Seite läuft waagrecht nicht über.
3. **G03:** Alle 27 Tasten sind mindestens 40 × 40 CSS-Pixel groß.
4. **G04:** Die Tasteneingabe in „Operation“ und „neue Gleichung“ ergibt die erwarteten MathLive-Werte.
5. **G05:** Ein vollständiger Lösungsweg endet mit sichtbarer Belohnung.
6. **G06:** Ein falscher Schritt wird erkannt und gemeldet (D01).
7. **G07:** Die Rücktaste löscht ein Zeichen.
8. **G08:** Die Bruchtaste fügt einen Bruch mit Platzhalter ein.
9. **G09.1–5:** Alle fünf Level erzeugen Aufgaben.
10. **G10:** Es treten keine Seiten- oder Konsolenfehler auf, gemessen ab dem Laden der Seite.

Die Bildschirmfotos zeigen Design, Tastatur und Belohnung in der Original-Optik. Die Emoji-Figuren und die Rücktaste 🔙 erscheinen in Apples Emoji-Darstellung.

## Grenzen dieser Prüfung (ausdrücklich)
- **Echte Fingertipps auf iOS sind nicht geprüft.** Die Touch-Sequenzen der Safari-Fernautomation erreichen die Seite nicht.
  - Gemessen am 2026-12-03 mit `WebElement.touch()` und `performInteractionSequence` (Quelle „Touch“): Es kam kein pointer-, touch- oder click-Ereignis an.
  - Mausinteraktionen meldet iOS als „NotImplemented“.
  - Das ist dieselbe Grenze wie im iOS-Simulator (Phase 4.2).
- **Wie stattdessen bedient wurde:**
  - Tasten werden mit `element.click()` ausgelöst, also mit einem synthetischen Ereignis. Dabei läuft dieselbe Trainerlogik wie beim Tipp.
  - Der Feldwechsel wird mit einem nachgebildeten `pointerdown` angestoßen. iOS lässt ein programmatisches `focus()` ohne Nutzergeste nicht wirksam werden.
  - Geprüft sind damit Darstellung, MathLive, Ablauf, Rückmeldung und Belohnung in echtem Safari auf echter Hardware, nicht aber die Auslösung durch den Finger.
- Der Phase-4.2-Punkt „echter iOS-Tipp“ ließ sich mit diesem Verfahren nicht klären. Inzwischen ist er für iPadOS durch den Fingertest geklärt, siehe Lauf 23.
- **Bildschirmfotos auf dem iPad:** iPadOS 18.6.2 liefert für das Fensterfoto der Fernautomation „InternalError“. Deshalb wurden Elementfotos der ganzen Seite aufgenommen. Die Prüfungen betrifft das nicht.
- **Ablauf von Lauf 21:** Er lief mit dem Prüfprogramm vor den Ergänzungen „Geräteauswahl (GERAET)“ und „Ausweichfoto“. Die Prüfschritte sind unverändert.
- **Bildschirmleser:** VoiceOver wurde nicht geprüft.

## Lauf 23 – Fingertest auf dem iPad (2026-12-03)
**Verfahren:**
- Der Auftraggeber tippt auf dem iPad 8 (iPadOS 18.6.2) mit dem Finger eine vorgegebene Folge, und zwar in der normal geöffneten Trainerseite.
- `geraetetest/ios_fingertest.py` hängt sich über den Web-Inspektor an die Seite, ohne Fernautomation. Es setzt die Aufgabe x + 1 = 2 und zeichnet alle Ereignisse mit `isTrusted` auf, dazu die Feldwerte nach jedem Klick.
- Der Auftraggeber hat dabei nichts zu bewerten.
- Beleg: `berichte/lauf-23-ipad-fingertest/ergebnis-geraet.json`

**Ergebnis:**
1. **Echte Fingertipps auf die Trainertasten wirken:**
   - Die Tasten x, =, 3 und „Schritt prüfen“ lösten je genau einmal aus.
   - Jeder Tipp erzeugte die echte Folge `pointerdown (touch) → touchstart → pointerup → touchend → click`.
   - Es gab weder doppelte noch verlorene Eingaben.
   - Damit ist der offene Phase-4.2-Punkt „echter iOS-Tipp (pointerdown preventDefault → click?)“ für iPadOS **geklärt: click kommt an.**
2. **Feldwechsel per Tipp funktioniert:** Der Fokusverwalter folgte dem getippten Feld.
3. **Fehlerweg und Lösung:**
   - Die falsche Gleichung x = 3 wurde gemeldet.
   - Nach der Korrektur war die Aufgabe gelöst, mit Belohnung (Rückmeldung P03).
4. **Befund: Die iPad-Bildschirmtastatur geht beim Antippen eines Feldes auf.**
   - Der Auftraggeber bestätigt das.
   - Er hat „−1“ und die Korrektur auf „x = 1“ mit der iPad-Tastatur eingegeben; MathLive übernahm diese Eingaben korrekt.
   - Bewertung:
     - Das **Original verhält sich ebenso**, denn es verwendet `contenteditable`-Felder ohne Unterdrückung der Systemtastatur.
     - MathLive 0.107.1 setzt an seinem internen Eingabeelement zwar `inputmode=none`, iPadOS 18.6.2 zeigt die Tastatur trotzdem.
     - Eine Unterdrückung ginge nur über interne Editorstrukturen; die Projektregel verbietet das.
   - Ergebnis: keine Änderung. Das Verhalten ist dokumentiert. Ob es auf dem iPhone ebenso ist, wurde nicht per Fingertest geprüft.

## Lauf 24 – Fingertest auf dem iPhone (2026-12-03)
**Rahmen:**
- Gerät: iPhone 13 mini, iOS 27.2.1.
- Die Seite war in der Browser-App **Ecosia** geöffnet. Sie nutzt wie alle iOS-Browser WebKit (WKWebView), Safari selbst wurde für diesen Lauf also nicht verwendet.
- Das Aufzeichnungsprogramm nimmt seitdem jede App mit Web-Inspektor an, bevorzugt Safari und vermerkt die App im Ergebnis.
- Diesmal wurden **nur Trainertasten** benutzt.
- Beleg: `berichte/lauf-24-iphone-fingertest/ergebnis-geraet.json`

**Ergebnis:**
1. Alle sieben Tastentipps (−, 1, x, =, 1, „Schritt prüfen“) und der Feldwechsel wirkten **je genau einmal**.
   - Folge der Ereignisse: `pointerdown (touch) → touchstart → pointerup → touchend → mousedown → click`.
   - Feldwerte: „−“, dann „−1“, dann „x“, „x=“, „x=1“.
   - Danach war die Aufgabe gelöst, mit Belohnung (P03).
2. Eine **Wischbewegung**, die auf der Taste 9 begann, löste korrekt **keine** Eingabe aus: Es gab kein pointerup und keinen click.
3. Damit ist der Phase-4.2-Punkt „echter iOS-Tipp“ auch für das iPhone **geklärt**.

## Wiederholen
1. Am Gerät einschalten: Einstellungen → Apps → Safari → Erweitert → „Web-Inspektor“ und „Fernautomation“.
2. Das Gerät anschließen und „Vertrauen“ bestätigen.
3. Den Lauf starten:
   ```powershell
   $env:GERAET = "iPad"   # oder "iPhone"; entfällt bei nur einem Gerät
   C:\Users\ASB-NB\iOS-Werkzeuge\Scripts\python.exe -I geraetetest\ios_safari.py https://deramtmann.github.io/gleichungstrainer/ berichte\lauf-NN-geraet
   ```
