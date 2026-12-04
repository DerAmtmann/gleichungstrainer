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
| 26/27 | Samsung Galaxy S10 (SM-G973F) | Android 12, Chrome 158, 411 × 722 CSS-Pixel | **146 bestanden**, 2 fehlgeschlagen: der bekannte Laborbefund F07/F08 bei 0 ms, kein Trainerbefund; Trainer 32/32 | `berichte/lauf-27-android-s10/` |
| 31 | iPad 8. Generation (iPad11,6), **Version 1.2.1** | iPadOS 18.6.2, Safari 18.6, 1080 × 740 CSS-Pixel | **19/19 bestanden** (G01–G14, inklusive der Prüfpunkte zu 1.2.0 und 1.2.1) | `berichte/lauf-31-ipad-1.2.1/` |
| 32 | iPad 8. Generation (iPad11,6), **Version 1.2.1** | iPadOS 18.6.2, Safari 18.6 – Bedienungshilfen (VoiceOver-Grundlage) | **15/15 bestanden** (B01–B15) | `berichte/lauf-32-ipad-voiceover/` |
| 33 | iPhone 13 mini (iPhone14,4), **Version 1.2.1** | iOS 27.2.1, Safari 27.2, 375 × 664 CSS-Pixel | **19/19 bestanden** (G01–G14) | `berichte/lauf-33-iphone-1.2.1/` |
| 34 | iPhone 13 mini (iPhone14,4), **Version 1.2.1** | iOS 27.2.1, Safari 27.2 – Bedienungshilfen (VoiceOver-Grundlage) | **15/15 bestanden** (B01–B15) | `berichte/lauf-34-iphone-voiceover/` |
| 35 | Samsung Galaxy S10 (SM-G973F), **Version 1.2.1** | Android 12, Chrome 158, 411 CSS-Pixel breit | **158 bestanden**, 2 fehlgeschlagen: der bekannte Laborbefund F07/F08 bei 0 ms, kein Trainerbefund; Trainer und gebündelte Fassung je 38/38 (8 nur für Desktop übersprungen), einschließlich V01–V07 | `berichte/lauf-35-android-s10-1.2.1/` |
| 36 | Samsung Galaxy S10 (SM-G973F), **Version 1.2.1** | Android 12, Chrome 158 – Bedienungshilfen-Baum (TalkBack-Grundlage) | **15/15 bestanden** (B01–B15) | `berichte/lauf-36-android-talkback-grundlage/` |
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
11. Ab Lauf 31 (Version 1.2.x) zusätzlich:
    - **G11:** Das Gleichungsfeld heißt „umgeformte Gleichung“ (Name und Platzhalter).
    - **G12:** Das Umformungsfeld hat in allen fünf Leveln rundum mindestens 4 px Platz für den Fokusrahmen. Gemessen wurden 5 px.
    - **G13:** Bei ∅ und ℝ steht 𝕃 als `\mathbb{L}`, die Belohnung ist im Bild, und „gelöst“ steht nicht mehr da.
    - **G14:** Der Weg −7 = 1x, „: 1“, −7 = x wird als Lösung bestätigt.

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
- **Bildschirmleser:** Bis Lauf 31 wurde VoiceOver nicht geprüft. Zu Lauf 32 siehe unten.

## Lauf 32 – Bildschirmleser auf dem iPad (2026-12-04, Version 1.2.1)
**Verfahren** (`geraetetest/ios_bedienungshilfen.py`):
- Über den Web-Inspektor von Safari wird für jedes Element abgefragt, was WebKit auf dem Gerät für die Bedienungshilfen berechnet: Rolle, vorgelesener Name, ausgeblendet, Live-Bereich. Der Protokollbefehl dafür ist `DOM.getAccessibilityPropertiesForNode`.
- Genau diese Daten erhält VoiceOver. Die Reihenfolge ist die Dokumentreihenfolge, also die Reihenfolge beim Wischen nach rechts.
- Geprüft werden sechs Zustände: Start, falscher Schritt, richtiger Schritt, gelöst, Lösungsmenge und Ergebnis der Lösungsmenge. Alle Bäume liegen als `baum-*.json` im Bericht.

**Ergebnis 15/15:**
- **Tasten und Felder:**
  - Alle 27 Tasten sind Schalter mit deutschem Namen, etwa „Rücktaste“, „Klammer auf“ und „Leere Menge“ für ⚡.
  - Kein Schalter ist unbenannt.
  - Die Eingabefelder heißen „Äquivalenzumformung“, „umgeformte Gleichung“ und „Lösungsmenge“.
- **Aufgabe und Verlauf:**
  - Die Aufgabe wird gesprochen, z. B. „3 x plus 5 gleich 11“, ebenso der Verlauf („minus 5“, „3 x gleich 6“).
  - Es gibt keine LaTeX-Reste in vorgelesenen Namen.
  - 𝕃 wird nicht doppelt vorgelesen.
- **Ansagen im Live-Bereich:**
  - Rückmeldungen stehen in einem Live-Bereich (`status`, höflich) und werden ohne Fokuswechsel angesagt, auch die Fehlermeldung.
  - Die Lösung wird als Satz plus Formel „x gleich 2“ angesagt.
  - Die Belohnung ist ein einziges Bild mit dem Namen „Belohnung für die gelöste Aufgabe“, keine Folge einzelner Emoji.

**Grenzen:**
- **Was nicht geprüft ist:**
  - Die tatsächliche Sprachausgabe von VoiceOver, also Aussprache und Zeitpunkt der Ansagen.
  - Die VoiceOver-Gesten (Wischen, Doppeltippen).
  - Beides lässt sich vom Rechner aus nicht auslösen.
- **Bedienungshilfen-Prüfung von Apple:** Sie würde VoiceOver-Fokuswechsel nachbilden, verlangt aber den Entwicklermodus am Gerät und einen Tunnel mit Administratorrechten. Deshalb wurde sie nicht benutzt.
- **Geprüfte Seite:**
  - Web-Inspektor-Sitzungen sind auf ferngesteuerten Seiten gesperrt, gemessen am 2026-12-04.
  - Geprüft wurde deshalb ein bereits offener Safari-Tab mit dem Trainer. Er wurde neu geladen und zeigte damit Version 1.2.1.
  - Andere Tabs blieben unberührt.

## Läufe 33 und 34 – iPhone mit Version 1.2.1 (2026-12-04)
- **Lauf 33:** Echtes Safari auf dem iPhone 13 mini, **19/19 bestanden**.
  - Auf dem kleinen Bildschirm (375 × 664 CSS-Pixel) ist die Belohnung bei ∅ und ℝ jetzt im sichtbaren Bereich (G13).
  - Damit ist Punkt 5 der Änderungen 1.2.0 auch auf echter Hardware bestätigt.
- **Lauf 34:** Bildschirmleser-Grundlage, Verfahren wie Lauf 32, **15/15 bestanden**, mit denselben Namen und Ansagen wie auf dem iPad.
  - Auf dem iPhone war kein Safari-Tab mit dem Trainer offen.
  - Das Prüfskript hat deshalb den einzigen, **leeren** Safari-Tab benutzt und dort den Trainer geladen.
  - Tabs mit anderen Seiten werden vom Skript nie benutzt.
- **Grenzen:** wie Lauf 32. Die gesprochene Ausgabe und die VoiceOver-Gesten sind nicht geprüft.

## Läufe 35 und 36 – Galaxy S10 mit Version 1.2.1 (2026-12-04)
- **Lauf 35:** Dieselbe Testsammlung wie Lauf 27, jetzt mit den Tests V01–V07 zu den Versionen 1.2.0 und 1.2.1.
  - Ergebnis: 158 bestanden.
  - Fehlgeschlagen sind nur F07 und F08: Eingabe 0 ms nach dem Feldwechsel über eine Hardwaretastatur. Das ist der bekannte Laborbefund aus Phase 4.2, unverändert seit Lauf 27.
- **Lauf 36:** Bildschirmleser-Grundlage mit `geraetetest/android_bedienungshilfen.mjs`.
  - Ausgelesen wird der Bedienungshilfen-Baum, den Chrome auf dem Gerät berechnet (`Accessibility.getFullAXTree`). Aus ihm erzeugt Chrome die Knoten, die TalkBack vorliest.
  - Die Prüfpunkte B01–B15 sind dieselben wie auf iPad und iPhone. Ergebnis: **15/15**.
  - Namen und Ansagen sind identisch mit iOS, z. B. „3 x plus 5 gleich 11“ und für den Live-Bereich „Richtig – die Gleichung ist vollständig gelöst. Lösung: x gleich 2.“
  - TalkBack blieb ausgeschaltet, am Gerät wurde nichts verändert.
- **Korrektur am Prüfskript, kein Trainerbefund:**
  - Im ersten Durchlauf wurden die Tasten per Skript-`click()` ausgelöst, „Schritt prüfen“ aber per echtem Tipp. Diese Mischung kann ein Mensch nicht erzeugen, und der Tipp löste keine Prüfung aus (B07 fehlgeschlagen).
  - Seitdem bedient das Skript alles per Tipp wie die regulären Gerätetests.
- **Grenzen:** Die Sprachausgabe von TalkBack und die TalkBack-Gesten sind nicht geprüft.

### Versuch mit eingeschaltetem TalkBack (2026-12-04, mit Zustimmung des Auftraggebers)
- **Einschalten:** Samsung TalkBack 13.1 wurde per adb eingeschaltet (`enabled_accessibility_services`, `accessibility_enabled`). TalkBack war danach gebunden und sprach.
- **Sprachausgabe:** Die Sprachausgabe (Samsung TTS, Deutsch) schreibt den gesprochenen Text nur als Prüfsumme ins Systemprotokoll. Mitlesen ist so nicht möglich.
- **Bedienung:** Per Kabel erzeugte Eingaben erreichen TalkBack nicht:
  - Wischgesten (`input swipe`) gehen direkt an Chrome, die Seite scrollt nur.
  - Die Tastenkombination Alt + Pfeil rechts (`input keycombination`) bewirkt nichts.
  - Android reicht nachgebildete Eingaben am Eingabefilter der Bedienungshilfen vorbei.
- **Ergebnis:** Die echte TalkBack-Bedienung ist ohne gerootetes Gerät nicht automatisierbar. Es bleibt bei der Prüfung des Bedienungshilfen-Baums (Lauf 36), aus dem TalkBack seine Ansagen bildet.
- **Ausschalten:** Danach wurde TalkBack ausgeschaltet. Der Ausgangszustand ist wiederhergestellt und geprüft: `enabled_accessibility_services` null, `accessibility_enabled` 0, `touch_exploration_enabled` 0, kein Dienst gebunden.

### Beobachtung (kein Gerätebefund): ausgewählter Farbkreis schwarz
- **Befund:** Der ausgewählte Hintergrund-Farbkreis erscheint schwarz gefüllt mit Ring statt in seiner Farbe.
- **Ursache:** Das Original-CSS enthält die allgemeine Regel `button.active{background:#171717}`. Sie ist spezifischer als `.bg-swatch{background:var(--swatch)}`.
- **Geltungsbereich:** Das Verhalten ist identisch mit der Originaldatei und tritt auf allen Geräten auf.
- **Nachtrag:** Auf Entscheidung des Auftraggebers zeigt der Kreis ab Version 1.2.2 seine Farbe, siehe `17_Version-1.2.2/01_Aenderungen.md`.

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

## Läufe 26 und 27 – reales Android-Telefon (2026-12-03)

**Gerät:** Samsung Galaxy S10 (SM-G973F), Android 12, Chrome 158 für Android. Die echte Fenstergröße beträgt 411 × 722 CSS-Pixel. Der Anschluss erfolgte per USB mit adb, Playwright `_android`. Geprüft wurde Version 1.1.0, also der aktuelle Stand, vom Entwicklungsrechner über `adb reverse` ausgeliefert.

**Geprüfte Projekte** (`playwright.android.config.js` mit `ANDROID_GERAET=real`):
- `android-real-chrome`: das Eingabelabor, 84 Tests, mit MathLive 0.107.1, Fokus, Tastatur und Responsive-Prüfungen.
- `android-real-trainer`: der Trainer aus `trainer/index.html`, 40 Tests.
- `android-real-trainer-gebuendelt`: die gebündelte Fassung aus `dist/`, also dieselbe Datei wie online, 40 Tests.

| Lauf | Ergebnis | Bericht |
|---|---|---|
| 26 | 141 bestanden, 7 fehlgeschlagen, 16 übersprungen | `berichte/lauf-26-android-s10/BERICHT.md` |
| 27 (nach Korrektur der Testumgebung) | **146 bestanden, 2 fehlgeschlagen (F07 bei 0 ms, F08), 16 übersprungen** | `berichte/lauf-27-android-s10/BERICHT.md` |

**Übersprungen** wurden je Trainerprojekt die 8 Tests, die nur für Maus und Hardwaretastatur gelten, wie in den Simulationen.

### Korrekturen an der Testumgebung (kein Trainerbefund)
Der erste Lauf deckte Annahmen der Testumgebung auf, die nur in Emulationen zutreffen. Trainer und Baukasten blieben unverändert.

1. **Benachrichtigungsrecht:** Es existiert erst ab Android 13. Die Freigabe ist jetzt optional (`tests/hilfen.js`).
2. **favicon.ico:** Chrome für Android fragt die Datei selbst an. Der Prüfserver hat sie nicht, und die 404-Meldung wurde als Konsolenfehler gezählt; dadurch schlugen 81 Tests fehl. Diese eine Browser-Anfrage ist jetzt ausgenommen (`tests/oberflaeche/fixture.js`). Fehler der Seite selbst werden weiterhin gezählt.
3. **Fenstergröße:** Auf einem realen Gerät gibt es keinen emulierten Viewport, `page.viewportSize()` liefert `null`. Deshalb wird jetzt die Fenstergröße `innerWidth` × `innerHeight` gemessen. Das betraf R03, E11 und B01.
4. **B01, Vergleich mit der Originaldatei:** Chrome für Android pausiert Hintergrund-Tabs, und der abwechselnde Zugriff auf zwei Tabs blieb hängen. Jetzt werden erst alle sechs Sollwerte aus dem Original gelesen und danach wird der Trainer geprüft. Die Prüfinhalte sind unverändert, die Desktop-Regression ist bestanden (Punkt 5).
5. **Desktop-Regression der geänderten Tests**, Lauf 28 (`berichte/lauf-28-regression-geraetetest/BERICHT.md`), 14 Projekte:
   - 750 bestanden, 2 fehlgeschlagen, 1 wackelig, 27 übersprungen.
   - Alle Trainerprojekte `oberflaeche-*` und `gebuendelt-*` bestanden vollständig, einschließlich B01.
   - Die 2 Fehlschläge sind der bekannte Befund F07/F08 in `sim-android-pixel7`.
   - Wackelig war L04 in WebKit unter Windows: einmalig eine Zeitüberschreitung beim Laden, die Wiederholung bestand. Der Test ist von den Änderungen nicht berührt.
6. Die Projekte heißen bei realem Gerät `android-real-*`, beim Emulator weiter `android-emulator-*`. Der Bericht kennzeichnet sie als **REALES GERÄT** (`tools/bericht.mjs`).

### Ergebnisse am realen Gerät
- **Trainer und gebündelte Fassung:** jeweils **32/32 bestanden**. Geprüft wurden Eingabe über die Trainertasten, Feldwechsel, Rückmeldungen, Lösungsabschluss, alle Level und Belohnungen. Die Belohnung gleicht für alle sechs Figuren der laufenden Originaldatei (B01).
- **E11, Sichtbarkeit beim Tippen:** Das aktive Feld liegt bei 337–384 px und damit oberhalb der Trainertastatur, die bei 623 px beginnt. Es bleibt sichtbar.
- **R03:** Das Laborfeld bleibt nach einer Tasteneingabe sichtbar (y = 50, Höhe 60, Fensterhöhe 722).
- **F07/F08, Phase-4.2-Befund 2:** Bisher war er nur in der Emulation beobachtet. Jetzt ist er **auf realer Hardware bestätigt**:
  - Erfolgt eine Hardwaretastatur-Eingabe **0 ms** nach dem Antippen eines Feldes, gehen Zeichen verloren: 5 von 5 bei F07. Bei F08 erschien direkt nach dem Laden „23“ statt „123“.
  - Schon ab **50 ms** und bei 100 ms ging **nichts** verloren (je 5/5).
  - In keinem Fall landete ein Zeichen im **falschen** Feld.
  - **Bewertung:** Im Unterricht wird auf dem Telefon die Bildschirmtastatur des Trainers benutzt, und dort tritt der Effekt nicht auf (Trainerprojekte 32/32). Eine Hardwaretastatur am Telefon mit Eingabe in derselben Millisekunde wie der Tipp ist praktisch ausgeschlossen. Die Fachprüfung kann nicht verfälscht werden, weil nie ein Zeichen ins falsche Feld gerät. **Keine Korrekturversion nötig.** Der Befund bleibt als bekannte Grenze von MathLive 0.107.1 dokumentiert.

### Grenzen
- Die Eingaben wurden über Playwright als Touch- und Tastaturereignisse über das Chrome-DevTools-Protokoll ausgelöst, nicht durch einen Finger. Ein Fingertest wie in Lauf 23/24 wurde auf Android nicht durchgeführt. Auf iOS bestätigte er die automatisierten Ergebnisse vollständig.
- Bildschirmleser (TalkBack) wurde nicht geprüft.
- **Geräteeinstellungen:**
  - Für Playwright wurde im Chrome des Telefons mit Zustimmung des Auftraggebers die Option „Enable command line on non-rooted devices“ eingeschaltet (`chrome://flags`). Sie kann dort jederzeit wieder auf „Default“ gestellt werden.
  - „Bildschirm bleibt beim Laden an“ wurde während des Laufs eingeschaltet und danach zurückgesetzt.
- Das zweite Android-Gerät, ein Galaxy A04s, bleibt wegen Family Link nicht prüfbar (siehe oben).

## Wiederholen
**Android:**
1. USB-Debugging einschalten, das Gerät anschließen und den Rechner zulassen.
2. Im Chrome des Telefons unter `chrome://flags` die Option „Enable command line on non-rooted devices“ aktivieren.
3. Den Lauf starten:
   ```powershell
   $env:ANDROID_GERAET = "real"; $env:LAUF = "lauf-NN-android"; npx playwright test -c playwright.android.config.js
   ```

**iPhone/iPad:**
1. Am Gerät einschalten: Einstellungen → Apps → Safari → Erweitert → „Web-Inspektor“ und „Fernautomation“.
2. Das Gerät anschließen und „Vertrauen“ bestätigen.
3. Den Lauf starten:
   ```powershell
   $env:GERAET = "iPad"   # oder "iPhone"; entfällt bei nur einem Gerät
   C:\Users\ASB-NB\iOS-Werkzeuge\Scripts\python.exe -I geraetetest\ios_safari.py https://deramtmann.github.io/gleichungstrainer/ berichte\lauf-NN-geraet
   ```
4. Bildschirmleser-Prüfung (Android: `node geraetetest/android_bedienungshilfen.mjs URL berichte/lauf-NN-talkback`). Für iOS ist Voraussetzung ein Safari-Tab, der den Trainer bereits zeigt.
   ```powershell
   C:\Users\ASB-NB\iOS-Werkzeuge\Scripts\python.exe -I geraetetest\ios_bedienungshilfen.py https://deramtmann.github.io/gleichungstrainer/ berichte\lauf-NN-voiceover
   ```
