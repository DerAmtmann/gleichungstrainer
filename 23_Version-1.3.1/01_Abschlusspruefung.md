# Version 1.3.1: Abschlussprüfung vor der Veröffentlichung (rc.1 bis rc.4)

| | |
|---|---|
| Datum | 2026-12-05 |
| Anlass | Frage des Auftraggebers, ob der Trainer veröffentlichungsreif ist; Auftrag: „Ich nehme 1.3.0 ab und danach führe die Abschlussprüfung durch.“ |
| Grundlage | Version 1.3.0 (Markierung `v1.3.0`) |
| Status | **Abnahme offen** |

## 1. Code-Durchsicht der Änderungen seit 1.2.5
Durchgesehen wurde der vollständige Unterschied `v1.2.5` → `v1.3.0` in `src/`, `tools/` und `trainer/index.html`: 9 Dateien, rund 200 Zeilen.

**Ergebnis:**
- Kein Rechen- oder Ablauffehler.
- Kein Zugriff auf MathLive-Interna; nur öffentliche Methoden (`insert`, `value`) und dokumentierte Ereignisse.
- Die Module bleiben getrennt: Das Arbeitsblatt (Daten) kommt ohne DOM aus, die Druckansicht liegt in der Oberfläche, die Lösungsform im Kern.

**Bereinigt, ohne Verhaltensänderung:**
- Kommentar zur reduzierten Bewegung (`trainer.css`, Abschnitt 9b) auf den Stand von 1.2.6 gebracht. Vorher stand dort noch „danach ruhig“ ohne die 5 s.
- Überlange Kommentarzeilen in `druckblatt.js` und `trainer.css`, Abschnitt 10, umbrochen; „auf dem Kopf“ → „kopfüber“ wie auf dem Blatt.
- `src/README.md` nennt kein Logo mehr.
- `zweiStellen` in `kern/format.js` wird nur in der Datei selbst genutzt und ist nicht mehr exportiert.

**Offen gelassen** (nur auf echtem Gerät beurteilbar, siehe 3): Unter iOS wird `window.print()` nach zwei Bildwechseln aufgerufen, damit die Formeln gesetzt sind.

## 2. Befund `hatDezimal` (offen seit 1.2.5) entschieden
- **Entscheidung des Auftraggebers:** „Bruch ist kein Runden“.
- **Änderung** in `strategie/diagnose.js`: Beim Suchen nach Dezimalzahlen werden Zähler und Nenner eines Bruchs durchsucht. Vorher galt jeder Bruch als Treffer.
- **Wirkung:** Nur die Auswahl der Fehlermeldung ändert sich. Ob ein Schritt angenommen wird, bleibt gleich.

| Schritt | vorher | jetzt |
|---|---|---|
| 3x = 1 \| : 3 → x = 33/100 | Z02 „mit exakten Werten weiterrechnen“ | D01 „Division nicht korrekt“ |
| x + ⅓ = 2 \| T → x + 33/100 = 2 | O02 | B01 „Überprüfe deine Bruchrechnung“ |
| 3x = 1 \| : 3 → x = 0,33 | P04 (gerundet, gelöst) | unverändert P04 |

- **Neuer Test O06** (`tests/strategie/schritt.test.mjs`). Er prüft die Beispiele oben, dazu eine Kommazahl im Bruch, die weiterhin als Dezimalzahl zählt. **Gegenprobe:** Mit dem alten Verhalten schlägt O06 fehl (Z02 statt D01).

## 3. Reales Gerät: iPad in echtem Safari
- **Gerät:** iPad (iPad11,6, iPadOS 18.6.2), per USB, Fernautomation von Safari (`geraetetest/ios_safari.py`).
- **Geprüft wurde die Online-Fassung** mit dem Stand dieser Version (Commit 9e50964).
- **Lauf 44:** **21/21 bestanden**. Bericht und Bildschirmfotos liegen in `berichte/lauf-44-ipad-1.3.1/`.
  - G01–G14 wie bisher: Laden, Tasten, Eingabe, Lösen, Fehlermeldung, Level 1–5, ∅/ℝ, Fokusrahmen, Faktor 1.
  - **neu G15:** Die Lösung erscheint als Bruch und Dezimalzahl (x = 9/2 = 4,5).
  - **neu G16, Arbeitsblatt:**
    - Der Knopf steht allein über Level 1.
    - Ein Klick baut 20 Aufgaben (a)–(t) und 20 Lösungen; die Formeln sind gesetzt, die Lösungen gedreht.
    - Der Titel für den Dateinamen wird gesetzt.
    - Danach ist die Seite wieder der Trainer.
  - Es gab keine Seiten- oder Konsolenfehler.
- **Grenzen:**
  - Die Fernautomation stellt keine echten Fingertipps zu.
  - Der echte Druckdialog wurde nicht bedient: `window.print` wird im Test nur gezählt. Ob iPadOS das Blatt beim echten Drucken bzw. Teilen als PDF einseitig ausgibt, ist damit **nicht geprüft**.
- **Bildschirmleser-Prüfung (`ios_bedienungshilfen.py`):**
  - Sie hing nach der Fernautomation ohne Ausgabe und wurde nach 400 s abgebrochen. **Nicht geprüft**, gewertet nur der Stand mit 1.2.1 (15/15).
  - Wahrscheinliche Ursache: Das Skript braucht einen normalen Safari-Tab, Safari war aber noch im Automationsmodus. Das ist aus Phase 5 bekannt.
  - Neu für Hilfsmittel ist nur ein gewöhnlicher Knopf mit sichtbarem Text. Den Druckbereich verbirgt `aria-hidden`.
- **iPhone und Galaxy S10** standen nicht zur Verfügung. Zuletzt geprüft wurden sie mit 1.2.1.
- **Beobachtung im Bildschirmfoto:**
  - In Safari auf dem iPad sind die Beschriftungen aller Knöpfe der Leiste blau (Systemfarbe von Safari), nicht schwarz.
  - Ursache ist das Original-CSS: `button{…}` setzt keine Textfarbe, das Original zeigt dasselbe.
  - Der Auftraggeber hat entschieden: „Knopftext schwarz“. Umgesetzt in 1.3.1-rc.2, siehe 6.

## 4. Volle Regression
**Lauf 45**, `npm test`, lokal unter Windows, 2026-12-05, 37 Minuten. Bericht: `berichte/lauf-45-version-1.3.1/BERICHT.md`.
- Node-Tests alle bestanden, einschließlich O06, AW01–AW03 und der Designprüfung.
- 1 706 Browsertests bestanden, 4 fehlgeschlagen, 4 wackelig, 39 übersprungen.
- Die 4 Fehlschläge und 3 der wackeligen Tests sind ausschließlich die bekannten Laborbefunde F07/F08 (MathLive 0.111.4, `sim-android-pixel7`).
- **Wackelig im Trainer: B02 unter WebKit**, Zeitüberschreitung nach 30 s beim Klicken, im zweiten Versuch bestanden.
  - Nachprüfung je 8 × in `oberflaeche-webkit` und `gebuendelt-webkit` ohne Wiederholung: 2 von 16 fehlgeschlagen.
  - Mit dem unveränderten Stand `v1.3.0`: 1 von 16.
  - Es ist dieselbe bestehende Zeitüberschreitung des Playwright-WebKit unter Windows wie bei BF03 (seit 1.2.2 bekannt), keine Folge von 1.3.1.
  - Auf dem echten iPad (Safari) bestand der gesamte Ablauf, siehe 3.

## 5. Stand der Veröffentlichungsreife
| Punkt | Stand |
|---|---|
| Fachlich (Kern, Generator, Schrittprüfung, Abschluss, alle 5 Level) | geprüft, keine offenen Befunde |
| Code-Durchsicht | erledigt (1.2.5 vollständig, 1.3.1 für alle Änderungen danach) |
| Offener Befund `hatDezimal` | entschieden und umgesetzt |
| Browser (Chromium, Edge, Chrome, Firefox, WebKit) | volle Regression ohne Trainerbefund |
| Reales Gerät | 1.3.1-rc.4: iPad 24/24 (Lauf 49), iPhone 24/24 (Lauf 50); Galaxy S10 zuletzt mit 1.2.1 |
| Echter Druckdialog, Bildschirmleser-Sprachausgabe | nicht automatisierbar, nicht geprüft |
| Datenschutz im Trainer | keine Cookies, kein Tracking, keine Anfragen an fremde Server (jeder Oberflächentest prüft das); nur die Hintergrundfarbe in sessionStorage |
| Repository privat | Schritt des Auftraggebers, offen |
| Homepage: Inhalt von `dist/` hochladen, Impressum und Datenschutzerklärung der Homepage | Schritt des Auftraggebers; danach prüft der Agent die Online-Fassung von außen |

## 6. Version 1.3.1-rc.2: Knopftext schwarz
- **Entscheidung des Auftraggebers:** „Knopftext schwarz“ (Beobachtung aus 3).
- **Änderung:** eine Regel in `src/design/trainer.css`, Abschnitt 9: `button{color:inherit}`. Begründete Abweichung vom Original; `original.css` bleibt unverändert (Designprüfung bestanden).
- **Wirkung:**
  - Alle Knöpfe und Tasten (Arbeitsblatt, Level, Neue Aufgabe, Tastatur) zeigen ihre Beschriftung in der Schriftfarbe der Seite, #171717.
  - Vorher: Chromium/Firefox #000, WebKit 80 % Schwarz, Safari auf iPad/iPhone Systemblau.
  - Der ausgewählte Level-Knopf und „Schritt prüfen“ bleiben weiß, weil ihre Regeln spezifischer sind.
- **Neuer Test V13** (`tests/oberflaeche/trainer.spec.js`): in allen 9 Browserprojekten bestanden. **Gegenprobe:** Ohne die Regel schlägt V13 in Chromium und WebKit fehl.
- **Gerätetest:** G17 in `geraetetest/ios_safari.py` prüft die Farbe in echtem Safari – **Lauf 47, echtes iPad, Online-Fassung (Commit fe14ab0): 22/22 bestanden**, G17 `rgb(23, 23, 23)`.
  - Bildschirmfoto `berichte/lauf-47-ipad-1.3.1-rc2/08-knopfleiste.png`: Arbeitsblatt-, Level- und „Neue Aufgabe“-Knopf schwarz beschriftet, Level 5 (ausgewählt) weiß auf Schwarz.- **Volle Regression Lauf 46** (`npm test`, lokal unter Windows, 2026-12-05, 38 Minuten, `berichte/lauf-46-version-1.3.1/BERICHT.md`):
  - Node-Tests alle bestanden.
  - 1 715 Browsertests bestanden, 5 fehlgeschlagen, 3 wackelig, 39 übersprungen.
  - Fehlschläge und 2 der wackeligen Tests sind ausschließlich die bekannten Laborbefunde F07/F08 (MathLive 0.111.4, `sim-android-pixel7`).
  - Wackelig im Trainer: E07 unter `gebuendelt-webkit`, Zeitüberschreitung nach 30 s beim Klicken, im zweiten Versuch bestanden. Das ist dieselbe bekannte Zeitüberschreitung des Playwright-WebKit unter Windows wie bei B02/BF03 (siehe 4).

## 7. Version 1.3.1-rc.3: Reihenfolge Satz und Belohnung bei ∅ und ℝ
- **Meldung des Auftraggebers** (beim iPad-Lauf 47 beobachtet): Bei Gleichungen ohne Lösung oder mit allen reellen Zahlen als Lösung erschien erst die Belohnung, darunter der Abschlusssatz. Abgesprochen ist: erst der Satz, darunter die Belohnung.
- **Ursache:** In 1.2.6 wurde der Satz nur bei eindeutiger Lösung vor die Belohnung gesetzt; bei ∅/ℝ blieb er über „Schritt prüfen“, die Belohnung aber unter der Aufgabe (Bildschirmfoto `berichte/lauf-47-ipad-1.3.1-rc2/06-P06.png`).
- **Änderung** in `src/oberflaeche/trainer.js`, `rueckmeldung`: Bei ∅/ℝ rückt die Belohnung direkt unter den Satz. Reihenfolge jetzt: Lösungsweg, 𝕃-Zeile mit Eingabe, Satz, Belohnung, „Schritt prüfen“. Mit einer neuen Aufgabe kehrt der Belohnungsplatz unter die Aufgabe zurück. Bei eindeutiger Lösung ändert sich nichts.
- **Tests:**
  - V03–V05 (P05, P06) prüfen jetzt die Lage der vier Elemente, die Sichtbarkeit des Satzes und die Rückkehr bei neuer Aufgabe; mit V06, V10, V13 in allen 9 Browserprojekten bestanden.
  - **Gegenprobe:** Ohne die Korrektur schlagen V03–V05 für P05 und P06 fehl.
  - Gerätetest: neu G18 in `geraetetest/ios_safari.py` (Reihenfolge auf dem echten iPad).

## 8. Version 1.3.1-rc.4: Gleichheitszeichen mittig
- **Meldung des Auftraggebers:** Das Gleichheitszeichen steht nicht mittig; rechts ist mehr Abstand als links. Zu prüfen in allen dargestellten Gleichungen und in den Eingabefeldern.
- **Messung** im Bildschirmfoto (Tintenspalten links und rechts vom „=“, Chromium und WebKit, Schrift 12 / 18,4 / 30 px):

| Darstellung | links | rechts | Befund |
|---|---|---|---|
| eine Formel (Eingabefelder, Lösungsangabe im Satz, Arbeitsblatt) | 7 px | 7 px | mittig; Abstand von MathLive, wächst mit der Schrift |
| Aufgabe und Verlauf vorher (zwei Hälften) | 7 px | 14 px | **nicht mittig** |
| Aufgabe und Verlauf jetzt | 7 px | 7–7,5 px | mittig (Abweichung zur einen Formel ≤ 0,5 px) |

- **Ursache:** nicht MathLive oder LaTeX, sondern unsere Teilung der Gleichung in zwei Formeln (seit Phase 10, damit lange Gleichungen auf schmalen Bildschirmen nach dem „=“ umbrechen). Dabei stoßen die festen Innenränder beider Felder aneinander (zusammen rund 12 px, unabhängig von der Schriftgröße).
- **Änderung** in `src/design/trainer.css`, Abschnitt 8: Die linke Hälfte gibt diese Ränder zurück und behält den mit der Schrift wachsenden Abstand: `margin-right:calc(0.29em - 12px)`. Bricht die Gleichung um, wirkt der Rand am Zeilenende und verschiebt nichts.
- **Neuer Test V14:** Die geteilte Gleichung muss so breit gezeichnet sein wie dieselbe Gleichung als eine Formel an derselben Stelle (± 1,5 px), in Aufgabe und Verlauf, bei 1 280 und 390 px Breite.
  - In allen 9 Browserprojekten bestanden.
  - **Gegenprobe:** Ohne die Korrektur schlägt V14 fehl (geteilt 133 px, eine Formel 126 px).
- **Volle Regression Lauf 48** (rc.4, `npm test`, lokal unter Windows, 2026-12-05, 39 Minuten, `berichte/lauf-48-version-1.3.1/BERICHT.md`). Ein erster Lauf 48 mit rc.3 wurde für diese Korrektur abgebrochen und verworfen.
  - Node-Tests alle bestanden.
  - 1 725 Browsertests bestanden, 5 fehlgeschlagen, 2 wackelig, 39 übersprungen.
  - Fehlschläge und wackelige Tests sind ausschließlich die bekannten Laborbefunde F07/F08 (MathLive 0.111.4, `sim-android-pixel7`). Kein Trainerbefund.
- **Echtes iPad, Lauf 49** (Online-Fassung, Commit 278e36d): **24/24 bestanden**, darunter G17 (Knopftext) und G18 (Reihenfolge bei ∅ und ℝ).
  - Bildschirmfotos `berichte/lauf-49-ipad-1.3.1-rc4/`: `06-P05.png`/`06-P06.png` zeigen 𝕃-Zeile, Satz, Belohnung, „Schritt prüfen“; `05-level-5.png` zeigt das „=“ mittig.
- **Echtes iPhone, Lauf 50** (iPhone14,4, iOS 27.2.1, Safari, Online-Fassung Commit 278e36d, Bildschirm 375 × 664 CSS-Pixel): **24/24 bestanden**, gleicher Gerätetest wie beim iPad (G01–G18).
  - Bildschirmfotos `berichte/lauf-50-iphone-1.3.1-rc4/`. `06-P05.png`: 𝕃-Zeile, Satz, Belohnung, „Schritt prüfen“; das „=“ in „3x + 5 = 3x + 7“ und „5 = 7“ steht mittig. `05-level-5.png` zeigt die Tastatur, nicht die lange Gleichung.
  - Grenzen wie beim iPad: keine echten Fingertipps, kein echter Druckdialog; Bildschirmleser nicht geprüft. Galaxy S10 stand nicht zur Verfügung (zuletzt 1.2.1).
- **Beobachtung (Simulation, kein Gerätebefund):** Bei 375 px ist eine lange Level-5-Aufgabe (z. B. 5(−2x−7)+7x+18 = −3+7(−3x−6)−5(−5x−9)−8x) breiter als ihre Zelle. Sie bricht nach dem „=“ um; Zeilenenden werden angeschnitten und lassen sich in der Zelle waagerecht scrollen, wie im Original vorgesehen (`trainer.css`, Abschnitt 8). Mit und ohne die Korrektur aus rc.4 identisch, also nicht neu. Nicht geändert.
