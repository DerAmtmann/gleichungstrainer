# Version 1.3.0 (rc.1): Arbeitsblatt mit 20 Gleichungen und Lösungen zum Ausdrucken

| | |
|---|---|
| Datum | 2026-12-05 |
| Anlass | Wunsch des Auftraggebers: Viele Schülerinnen und Schüler rechnen lieber auf Papier und vergleichen danach mit vorhandenen Lösungen. |
| Grundlage | Version 1.2.6 (Markierung `v1.2.6`) |
| Status | **abgenommen als 1.3.0** (2026-12-05), siehe `02_Abnahme_1.3.0.md` |

## Entscheidungen des Auftraggebers (2026-12-05)
- **Technischer Weg A, Druckansicht im Browser.** Der Browser erzeugt die PDF-Datei selbst über „Drucken → Als PDF speichern“. Es kommt kein PDF-Programmpaket hinzu und kein Server.
- **Platzierung:**
  - Zuerst: „Neue Aufgabe“ in eine neue Zeile unter „Level 1“, der neue Knopf rechts daneben.
  - **Nach Ansicht geändert** (der Knopf war mit dem langen Text sehr groß): „Neue Aufgabe“ bleibt rechts neben „Level 5“, der neue Knopf steht allein in einer eigenen Zeile.
  - **Zweite Ansicht:** Der Knopf heißt „Erzeuge 20 Aufgaben im gewählten Level mit Lösungen als PDF-Datei“. Er steht allein in der Zeile **über** „Level 1 … Level 5, Neue Aufgabe“.
- **Blatt:**
  - nur eine Seite;
  - die Gleichungen untereinander, durchnummeriert von (a) bis (t);
  - die Lösungen auf derselben Seite unten und auf dem Kopf.
- **Nach Ansicht des Blatts:**
  - kein Logo;
  - keine Zeile für Name und Datum;
  - kein waagerechter Strich unter dem Arbeitsauftrag;
  - die Marken (a)–(t) 2 pt kleiner, so groß wie der Arbeitsauftrag „Löse die Gleichungen. …“ (10 pt statt 12 pt).
  - im Arbeitsauftrag „kopfüber“ statt „auf dem Kopf“: „Löse die Gleichungen. Die Lösungen stehen kopfüber unten auf dem Blatt.“

## Aufbau
| Teil | Datei | Aufgabe |
|---|---|---|
| Daten | `src/arbeitsblatt/arbeitsblatt.js` (neu, ohne DOM) | `erstelleArbeitsblatt(level, {seed})` zieht 20 Aufgaben aus demselben Generator wie der Trainer. Jede Aufgabe ist dort schon selbst geprüft. Gleiche Blattnummer (Seed) ergibt das gleiche Blatt. |
| Lösungsform | `src/kern/format.js` | `loesungZuLatex` ist neu im Kern, gemeinsam für Rückmeldung und Blatt: x = 3, x = 9/2 = 4,5, x = 1/3 ≈ 0,33. Bisher stand dieselbe Logik in `trainer.js` (1.2.6). Gleichungen ohne Lösung bzw. mit allen Lösungen zeigen 𝕃 = ∅ bzw. 𝕃 = ℝ. |
| Druckansicht | `src/oberflaeche/druckblatt.js` (neu) | Baut die Seite: Kopf mit Titel „Lineare Gleichungen – Level n“, Arbeitsauftrag und „© 2026 mathe-abc.de“; die Aufgaben; den Lösungsblock. Dann öffnet sie den Druckdialog. Formeln setzt MathLive (`statischeFormel`) wie im Trainer. Der Seitentitel wird währenddessen zum Dateinamen-Vorschlag „Lineare Gleichungen Level n – mathe-abc.de“. |
| Seite | `trainer/index.html` | Neuer Knopf am Anfang der Knopfleiste, danach ein Umbruch-Element, leerer Druckbereich `#druckblatt` (für Hilfsmittel verborgen). |
| Gestaltung | `src/design/trainer.css`, Abschnitt 10 | Knopfleiste, Druckbereich und A4-Maße (Ränder oben/unten 10 mm, links/rechts 12 mm). Die Lösungen sind um 180° gedreht, in 4 Spalten zu 5 Zeilen. |
| Verbindung | `src/oberflaeche/trainer.js` | Ein Klick-Ereignis für den Knopf, das gewählte Level kommt aus der Ablaufsteuerung. |

**Knopfleiste:**
- Die Zeilen entstehen jetzt aus dem unteren Außenabstand der Knöpfe statt aus `gap`. So erzeugt das leere Umbruch-Element keine doppelte Lücke.
- Gemessen bleiben die Abstände wie im Original:
  - zwischen den Knöpfen und Zeilen 8 px, bis 650 px Breite 6 px;
  - über der Leiste 18 px, darunter 16 px.

**Drucken:**
- Nur über den Knopf zeigt der Druck das Arbeitsblatt allein.
- Ein gewöhnliches Drucken der Seite (Strg+P) zeigt den Trainer wie bisher. Neu gilt dabei aber auch A4 mit den Rändern oben.
- Kopf- und Fußzeilen des Browsers (Adresse, Datum) lassen sich nur im Druckdialog abschalten, nicht aus der Seite heraus.

**Seitenhöhe gemessen** (Chromium, Druckansicht): Die Aufgaben stehen nie mit Brüchen auf dem Blatt; geprüft an 5 × 300 Blättern. Ihre Zeilenhöhe ist daher fest. Ohne Namenszeile ist die Reserve größer: Die Aufgaben stehen gleichmäßig verteilt auf rund 750 px Höhe, gebraucht werden rund 680 px.

## Behoben: Gleichungshälften nicht auf einer Grundlinie
**Meldung des Auftraggebers** mit Bildschirmfoto der Aufgabe −8 = −8z − 1: Die linke Seite stand deutlich tiefer als die rechte. Auch die Folgezeilen sollten geprüft werden.

**Ursache, seit Phase 10:**
- Aufgabe und Verlaufszeilen bestehen aus zwei MathLive-Formeln, damit lange Gleichungen nach dem „=“ umbrechen können (`statischeGleichung`).
- Beide Formeln wurden als Kästen mittig ausgerichtet (`align-items:center`), nicht an der Schriftgrundlinie.
- Gemessen an der Schrift im Bildschirmfoto lag die linke Seite bis zu 1,8 px tiefer: Chromium/Edge bis 1,8 px, Firefox und WebKit bis 1,3 px, je nach Breite und Anzeigeskalierung von Windows.

**Änderung (`trainer.css`, Abschnitt 8, eine Angabe):** `align-items:baseline`. Beide Hälften stehen jetzt auf derselben Grundlinie.

**Gemessen danach:** 0,0 px Versatz, bei der Aufgabe und im Verlauf, in Chromium, Firefox und WebKit, bei 1000 und 390 px Breite, bei 100, 150 und 200 % Skalierung.

## Tests
- **Neu, Node:** `tests/arbeitsblatt/arbeitsblatt.test.mjs`, als `npm run test:arbeitsblatt` Teil von `npm test`.
  - **AW01:** 20 Aufgaben (a)–(t) je Level; gleiche Blattnummer ergibt das gleiche Blatt.
  - **AW02:** In 5 × 200 Blättern stimmt jede Lösung mit der unabhängigen Rechnung des Kerns überein; alle drei Lösungsarten kommen vor.
  - **AW03:** Lösungsform wie im Trainer.
- **Neu, Browser:** `tests/oberflaeche/arbeitsblatt.spec.js`, in allen 9 Browserprojekten bestanden.
  - **AB01**, bei 1280, 620 und 390 px Breite:
    - Neue Aufgabe rechts neben Level 5 (bei 390 px brechen die Knöpfe wie in 1.2.6 um);
    - Arbeitsblatt-Knopf „Erzeuge 20 Aufgaben …“ allein in der Zeile über den Leveln, links bündig mit Level 1;
    - Abstände wie im Original, keine Überbreite;
    - gleiche Optik wie „Neue Aufgabe“.
  - **AB02:**
    - Ein Klick öffnet den Druckdialog genau einmal.
    - Titel, (a)–(t) bei Aufgaben und Lösungen und die Formeln stimmen genau mit dem Blatt aus derselben Blattnummer überein.
    - Kein Logo, keine Namenszeile, kein Strich unter dem Kopf.
    - Die Marken (a)–(t) sind so groß wie der Arbeitsauftrag.
    - Die Lösungen sind um 180° gedreht.
    - Am Bildschirm ist das Blatt unsichtbar; nach dem Drucken ist die Seite wieder der Trainer mit gleichem Level und Titel.
  - **AB03**, nur Chromium am Desktop, weil nur dort Playwright PDFs erzeugt; geprüft an je 3 Blättern pro Level 1–5:
    - In der Druckansicht ist nur das Blatt sichtbar.
    - Die Aufgaben enden vor den Lösungen.
    - Alles liegt innerhalb der Seite, keine Formel ragt über den Rand.
    - Das erzeugte PDF hat **genau eine Seite**.
- **Sichtprüfung** der Druckansicht in Level 1, 3, 4 und 5 (Bildschirmfotos, vergrößert), zuletzt Level 1 und 5 nach den Änderungen:
  - Kopf, 20 Zeilen und der Lösungsblock auf dem Kopf mit gestrichelter Trennlinie;
  - die Formeln sind sauber gesetzt.
  - Farbsäume in den Bildschirmfotos sind Kantenglättung des Bildschirms; im PDF sind die Formeln Vektorschrift.
- **Neu V12** (`tests/oberflaeche/trainer.spec.js`), in allen 9 Browserprojekten bestanden.
  - Bei 1280 und 390 px Breite wird die Aufgabe −8 = −8z − 1 geprüft und dazu die Verlaufszeile nach einem Schritt.
  - Ober- und Unterkante der Ziffern müssen links und rechts auf höchstens 0,6 px gleich liegen. Gemessen wird an der Schrift im Bildschirmfoto, ohne MathLive-Interna.
  - **Gegenprobe:** Mit der alten Ausrichtung schlägt V12 fehl (1,1 bzw. 1,5 px).
- **Bestehende Tests:**
  - alle Node-Tests bestanden;
  - Designprüfung bestanden (`original.css` wörtlich);
  - alle Oberflächentests in Chromium (Entwicklungs- und gebündelte Fassung) bestanden, 106.
- **Nicht geprüft:**
  - der echte Druckdialog: Er lässt sich nicht automatisieren, der Test ersetzt `window.print`;
  - das Drucken aus Safari auf iPad/iPhone und aus Firefox auf echten Geräten.
- **Volle Regression:** Lauf 43, `npm test`, lokal unter Windows, 2026-12-05, 36 Minuten. Bericht: `berichte/lauf-43-version-1.3.0/BERICHT.md`.
  - Node-Tests alle bestanden, einschließlich AW01–AW03 und der Designprüfung.
  - 1 706 Browsertests bestanden, 6 fehlgeschlagen, 2 wackelig, 39 übersprungen.
  - Die 6 Fehlschläge sind ausschließlich die bekannten Laborbefunde F07/F08 (MathLive 0.111.4, `sim-android-pixel7`).
  - Wackelig waren F07 im Labor (WebKit, 0.111.4) und S01 der Schnittstelle auf dem simulierten iPhone.
  - Trainer und gebündelte Fassung haben **keinen Fehlschlag und keinen wackeligen Test**.
  - Drei frühere Starts von Lauf 43 wurden abgebrochen, weil während des Laufs Änderungswünsche kamen. Gewertet ist nur der vollständige letzte Lauf.
  - In einem gezielten Lauf überschritt AB02 auf dem simulierten iPhone (gebündelt) einmal die Zeit beim Tippen. Danach bestand es in allen Läufen, auch in Lauf 43.
