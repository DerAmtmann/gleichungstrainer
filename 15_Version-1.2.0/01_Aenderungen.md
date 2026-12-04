# Version 1.2.0-rc.1: Layout-Änderungen nach Durchsicht durch den Auftraggeber

| | |
|---|---|
| Datum | 2026-12-04 |
| Anlass | Fünf Änderungswünsche und Anmerkungen des Auftraggebers zum Layout (Nachricht vom 2026-12-04) |
| Grundlage | Version 1.1.0 (Markierung `v1.1.0`) |
| Status | **Abgenommen als 1.2.0 am 2026-12-04**, siehe `02_Abnahme_1.2.0.md` |

## Die fünf Punkte

| Nr. | Wunsch des Auftraggebers | Ursache / Befund | Änderung | Modul, Datei |
|---|---|---|---|---|
| 1 | Im Gleichungsfeld soll „umgeformte Gleichung“ statt „neue Gleichung“ stehen. | Platzhalter und Name für Bildschirmleser stammten aus dem Original. | Platzhalter und Name heißen jetzt „umgeformte Gleichung“. Damit Schülerinnen und Schüler nur einen Begriff sehen, nennen auch die vier Rückmeldungen E02, E04, O01 und F01 das Feld so. Die Kurzanleitung sagte bereits „umgeformte Gleichung“. | M6, M9: `src/oberflaeche/trainer.js`, `trainer/index.html`, `src/rueckmeldung/texte.js` |
| 2 | Der Highlight-Rahmen im Äquivalenzumformungsfeld ist in Level 1 und 2 nur links sichtbar. | Die Verlaufszeile schneidet überstehende Inhalte ab (Original-CSS `overflow-y:hidden; overflow-x:auto`). Der Fokusrahmen liegt 4 px außerhalb des Feldes, und das Feld stößt oben, rechts und unten bündig an die Zeile. Deshalb blieb nur die linke Seite übrig. Betroffen waren alle Level, in denen die Zeile nicht höher als das Feld ist. | Die Eingabezeile erhält 5 px Innenabstand mit gleich großen negativen Außenabständen. Lage und Größe aller Elemente bleiben unverändert. `original.css` (wörtliche Kopie des Originals) bleibt unberührt. | M2: `src/design/trainer.css`, Abschnitt 3; Klasse `eingabezeile` in `src/oberflaeche/trainer.js` |
| 3 | Bei gelöster Gleichung soll das zusätzliche „✓ gelöst“ entfallen. | Eine **leere** letzte Zeile ließ die Seite in WebKit nach dem Lösen fortlaufend um 1 px pendeln: bis 14 Rollereignisse je Sekunde auf dem simulierten iPhone, in 1.1.0 keines. Ohne Text bestimmt allein die Formel die Zeilenhöhe. | In der letzten Verlaufszeile steht rechts sichtbar nichts mehr, auch kein Umformungsstrich. Den Platz belegt ein unsichtbarer CSS-Platzhalter in den Maßen des bisherigen Textes. Er steht nicht im Text und ist für Bildschirmleser ausgeblendet, das Layout entspricht damit exakt 1.1.0. Die grünen Häkchen hinter den akzeptierten Zwischenschritten (Original) bleiben. | Oberfläche: `src/oberflaeche/trainer.js`; M2: `trainer.css` (`.loesungs-platzhalter`) |
| 4 | Das „L“ der Lösungsmenge braucht den Doppelstrich. | Das Zeichen war ein gewöhnliches „L“. | **Entscheidung: MathLive.** 𝕃 wird als `\mathbb{L}=` gesetzt, mit derselben Formeldarstellung wie ℝ auf der Taste und im Eingabefeld. Schrift und Größe passen dadurch zueinander. Bis MathLive geladen ist, steht das Unicode-Zeichen 𝕃 (U+1D543) als Ersatz. Für Bildschirmleser bleibt das Zeichen ausgeblendet, das Feld heißt weiterhin „Lösungsmenge“. | M6: `trainer/index.html`, `src/oberflaeche/trainer.js` |
| 5 | Bei unlösbaren und allgemeingültigen Gleichungen fehlt die Belohnungsanimation. | **Bestätigt, Ursache gefunden.** Die Belohnung wurde ausgelöst, erschien auf kleinen Bildschirmen aber **außerhalb des sichtbaren Bereichs**. Wer unten auf ⚡/ℝ und „Schritt prüfen“ tippt, sieht den unteren Teil der Seite, und die Figur erscheint weiter oben, oberhalb der Lösungsmengen-Zeile. Bei ∅/ℝ ist der Abstand durch diese Zeile größer. Auf dem simulierten iPhone 14 betraf das auch normal gelöste Aufgaben. Die bisherigen Tests prüften nur „sichtbar im Dokument“, nicht „im Bild“. Erst der neue Test V03–V05 deckte es auf. | Erscheint die Belohnung, wird die Seite, nur falls nötig und so wenig wie möglich, so gerollt, dass Belohnung und Rückmeldesatz zu sehen sind. Passt beides nicht, hat die Belohnung Vorrang. Gerollt wird sofort, weil sanftes Rollen in WebKit abbrach. Die Belohnung selbst (Baukasten, 1:1 aus dem Original) bleibt unverändert. | Oberfläche: `src/oberflaeche/trainer.js` (`belohnung`) |

## Tests
- **Neu, Block „V – Änderungen 1.2.0“ in `tests/oberflaeche/trainer.spec.js`:**
  - **V01:** Feldname, Platzhalter, Rückmeldung E02.
  - **V02:** Der Fokusrahmen passt in allen fünf Levels auf allen vier Seiten in die Zeile.
  - **V03–V05:** je für ∅ und ℝ, mit 𝕃 als `\mathbb{L}=`, Belohnung im Bild und ohne „gelöst“.
  - **V06:** Bei eindeutiger Lösung sind Belohnung und Rückmeldesatz im Bild.
- **Gegenproben:**
  - Ohne die CSS-Korrektur schlägt V02 fehl („Level 1, oben“).
  - Ohne das Rollen schlagen V03–V06 auf dem simulierten iPhone 14 fehl (Figur außerhalb des Bildes, Sichtanteil 0).
  - Danach wurde der Zustand jeweils wiederhergestellt.
- **Diagnose zur Ruhe der Seite** (Messung der Rollereignisse und Elementbewegungen je Sekunde, 1.1.0 gegen neu, auf dem simulierten iPhone und in WebKit):
  - Neu tritt nirgends Pendeln auf.
  - Das Wackeln nach dem ersten Schritt auf dem simulierten iPhone, das schon 1.1.0 zeigte (6–10 Bewegungen), tritt nicht mehr auf.
  - Vereinzelte Zeitüberschreitungen von Playwright-WebKit unter Windows gab es in beiden Fassungen. Die Wiederholung im regulären Lauf fängt sie ab.
- **Angepasst** an den neuen Wortlaut bzw. an das entfallene „✓ gelöst“: O02, O03, BF02, WebDriver-Trainertest.
- **Volle Regression:** siehe Abschnitt „Ergebnis“.

## Ergebnis
Lauf 29, `npm test`, lokal unter Windows, 2026-12-04, 32 Minuten. Bericht: `berichte/lauf-29-version-1.2.0/BERICHT.md`.

- **Node-Tests:**
  - Integrität, Design (Original-CSS wörtlich) und Baukasten 4/4;
  - Kern 54/54, Generator 20/20, Schrittprüfung 48/48, Abschluss 21/21;
  - Belohnung 10/10, Ablauf 9/9, Barrierefreiheit 2/2.
  - Alles bestanden.
- **Browsertests:** 1 633 bestanden, 6 fehlgeschlagen, 1 wackelig, 32 übersprungen.
  - Trainer, gebündelte Fassung, Schnittstelle und Baukasten (`oberflaeche-*`, `gebuendelt-*`, `schnittstelle-*`, `baukasten-*`): **469 bestanden, 0 fehlgeschlagen, 0 wackelig**, einschließlich der neuen Tests V01–V06.
  - Die 6 Fehlschläge und der wackelige Test sind ausschließlich die bekannten Laborbefunde F07/F08 aus Phase 4.2: MathLive 0.111.4 und `sim-android-pixel7`. Das ist dasselbe Bild wie in Lauf 25 (1.1.0).
- **Ein früherer Durchlauf derselben Regression** (vor der Korrektur von Punkt 5) fand den Fehler „Belohnung außerhalb des Bildes“ auf dem simulierten iPhone 14. Daraus entstand die Korrektur zu Punkt 5.
- **Sichtprüfung im Browser:**
  - Laptopgröße: Fokusrahmen rundum, 𝕃 mit Doppelstrich, kein „✓ gelöst“.
  - Handygröße 375 × 812: Nach dem Tipp auf „Schritt prüfen“ rollt die Seite von der Tastatur hoch, Belohnung und Rückmeldung sind zu sehen.

**Nicht geprüft:** echte Geräte mit dieser Version. Bei Bedarf lassen sich iPhone, iPad und Android-Handy wie in Phase 5 erneut anschließen.
