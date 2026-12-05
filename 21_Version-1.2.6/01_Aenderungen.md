# Version 1.2.6 (rc.2): Schutz der Nutzungsfassung, Urheberrechtsvermerk und Wünsche nach dem Lösen

| | |
|---|---|
| Datum | 2026-12-04 (rc.1), 2026-12-05 (rc.2) |
| Anlass | Frage des Auftraggebers, wie sich der Quelltext beim Hochladen auf eine eigene Homepage vor dem Kopieren schützen lässt. Er wählte: Code verkleinern und verschleiern, Urheberrechtsvermerk, MathLive-Lizenzhinweis. Außerdem soll das Repository privat werden. |
| Grundlage | Version 1.2.5 (Markierung `v1.2.5`) |
| Status | **abgenommen als 1.2.6** (2026-12-05), siehe `02_Abnahme_1.2.6.md` |
| Entscheidungen des Auftraggebers | Urheber zunächst „Dennier Eigenverlag“, mit rc.2 geändert in „mathe-abc.de“. Erlaubt ist nur die Nutzung: „Nutzung im Unterricht und zum Üben erlaubt; Kopieren, Verändern und Weitergeben des Programmcodes nicht gestattet.“ |

## Grenzen des Schutzes (dem Auftraggeber so erklärt)
Ein Browser muss den Programmcode herunterladen, um ihn auszuführen. Vollständig verhindern lässt sich das Kopieren daher nicht.

- **Verkleinern** macht den Code kaum lesbar und schwer weiterzuentwickeln. Eine unveränderte Kopie bleibt möglich.
- **Der Vermerk** macht das Urheberrecht sichtbar. Es besteht ohnehin, ohne Anmeldung.
- **Der wirksamste Schritt** ist, den Quelltext selbst nicht öffentlich zu zeigen: Repository privat, auf die Homepage nur die gebündelte Fassung `dist/`.

## Änderungen
| Datei | Änderung |
|---|---|
| `tools/baue-trainer.mjs` | Die Nutzungsfassung (`dist/index.html`, ebenso die Pages-Fassung) wird verkleinert gebaut: JavaScript ohne Kommentare und mit kurzen Namen, CSS verkleinert. Die Entwicklungskommentare der Seite entfallen. Am Anfang stehen der Vermerk als HTML-Kommentar und als Skriptkommentar. Größe 124 KB → 82 KB. Die Prüfung, dass die Seite sich nur an den eingesetzten Stellen von `trainer/index.html` unterscheidet, bleibt. |
| `trainer/index.html` | Seitenfuß `footer.rechtehinweis` mit Vermerk und MathLive-Hinweis. |
| `src/design/trainer.css`, Abschnitt 9 | Seitenfuß klein (12 px) in #616161 wie die übrigen Hinweistexte (Kontrast WCAG AA). |

- **Der Quellcode in `src/` bleibt unverändert lesbar** und ist die Entwicklungsgrundlage. `src/baukasten/layout/original.css` bleibt die wörtliche Kopie des Originals; verkleinert wird nur die gebaute Fassung.
- **MathLive-Lizenz (MIT):** Der Lizenztext `LICENSE.txt` liegt in jeder Fassung unter `vendor/mathlive/0.107.1/`. Der Seitenfuß und der Skriptvermerk nennen MathLive und die Lizenz.

## Für die eigene Homepage
1. Hochladen nur den **Inhalt des Ordners `dist/`**: `index.html` und den Ordner `vendor/`. Der Ordner `vendor` muss neben `index.html` liegen.
2. Nie hochladen: `src/`, `tests/`, `trainer/`, die Dokumentation oder das Repository.

## Repository privat stellen (Schritt des Auftraggebers)
Folgen, die vorher bekannt sein sollten (GitHub-Bedingungen, Stand nach meinem Kenntnisstand):
- **GitHub Pages:** Mit einem kostenlosen Konto ist die Online-Fassung aus einem privaten Repository nicht möglich. Die Adresse `deramtmann.github.io/gleichungstrainer` wird dann nicht mehr ausgeliefert. Die Trainer laufen künftig auf der eigenen Homepage.
- **Automatische Tests (GitHub Actions):** Für private Repositories gibt es ein kostenloses Monatskontingent an Minuten; macOS-Läufe zählen mehrfach. Ohne hinterlegte Zahlungsart bzw. mit Ausgabengrenze 0 entstehen keine Kosten, die Läufe stoppen dann nur. Die lokalen Tests (`npm test`) sind davon unabhängig.
- **Bereits Veröffentlichtes** kann schon kopiert worden sein. Privat stellen wirkt nur für die Zukunft.

## Nachtrag (rc.1): Abstände nach dem Lösen und zweites Häkchen
> **Mit rc.2 überholt:** Das zweite Häkchen ist auf Wunsch des Auftraggebers wieder entfernt (siehe unten). Die Korrektur des Platzhalters bleibt.
**Meldung des Auftraggebers** (Bildschirmfoto, schmale Ansicht): Nach der richtigen Lösung lag viel Platz zwischen dem Häkchen und der fertigen Gleichung und noch einmal viel Platz bis zur Belohnung. Gewünscht: beide Abstände kleiner, dazu ein Häkchen nach der fertigen Gleichung. Den Quellcode dabei möglichst wenig verändern.

**Ursache, ein Fehler aus 1.2.0:**
- Seit 1.2.0 steht in der letzten Zeile ein unsichtbarer Platzhalter in den Maßen des früheren „✓ gelöst“.
- Er lag in der nur 18 px breiten Spalte für den Umformungsstrich und brach dort Zeichen für Zeichen um.
- Bei 620 px Breite wurde die letzte Zeile dadurch 207 statt 68 px hoch. Die Gleichung stand senkrecht in der Mitte.
- Daher kamen beide Abstände, der über und der unter der Gleichung.

**Änderung (zusammen 3 Zeilen Code):**

| Datei | Änderung |
|---|---|
| `src/design/trainer.css`, Abschnitt 3 | `.loesungs-platzhalter{grid-column:2}`: Der Platzhalter steht in der Textspalte wie früher „✓ gelöst“. Außerdem `.historyline.geloest .history-equation:after`: Häkchen nach der fertigen Gleichung, Form und Farbe wörtlich wie das Häkchen des Originals nach jedem angenommenen Schritt. |
| `src/oberflaeche/trainer.js` | Die letzte Zeile erhält nach dem Lösen die Klasse `geloest`. |

**Gemessen** bei 620 px Breite:
- letzte Zeile 207 → 68 px (so hoch wie die übrigen Zeilen);
- Abstand von der Gleichung zur Belohnung 12 px statt rund 100 px.

Das Häkchen erscheint auch nach einer richtig angegebenen Lösungsmenge ∅ oder ℝ, weil auch dann die letzte Zeile gelöst ist.

## Tests (rc.1)
- **Neu V09** (`tests/oberflaeche/trainer.spec.js`), bestanden in allen 9 Browserprojekten:
  - Seitenfuß sichtbar, mit Vermerk und MathLive-Hinweis, Farbe #616161.
  - Zusätzlich in der gebündelten Fassung:
    - Skript beginnt mit dem Vermerk und ist verkleinert (weniger als 10 Zeilen);
    - keine Entwicklungskommentare;
    - HTML-Vermerk vorhanden;
    - `LICENSE.txt` von MathLive abrufbar.
- **Gegenprobe:** Ohne den Seitenfuß schlägt V09 fehl.
- **Neu V10**, bestanden in allen 9 Browserprojekten. Geprüft wird bei 620, 390 und 1280 px Breite je ein vollständiger Lösungsweg:
  - die letzte Zeile ist nicht höher als die erste;
  - der Abstand zur Belohnung liegt unter 40 px;
  - Häkchen stehen nach beiden Zeilen.
- **Gegenprobe:** Ohne die Änderung schlägt V10 fehl (letzte Zeile 207 px bei 620 px Breite, wie im Bildschirmfoto).
- **Sichtprüfung** der gebündelten Fassung im Browser: Der Seitenfuß steht klein und grau unter dem Arbeitsblatt, die Tastatur ist unverändert.
- **Volle Regression:** Lauf 41, `npm test`, lokal unter Windows, 2026-12-05, 34 Minuten. Bericht: `berichte/lauf-41-version-1.2.6/BERICHT.md`.
  - Node-Tests alle bestanden, einschließlich der Designprüfung (original.css wörtlich).
  - 1 667 Browsertests bestanden, 6 fehlgeschlagen, 3 wackelig, 32 übersprungen.
  - Die 6 Fehlschläge sind ausschließlich die bekannten Laborbefunde F07/F08 aus Phase 4.2, in den Projekten mit MathLive 0.111.4 und `sim-android-pixel7`. Diesmal schlug F07 auch unter WebKit mit 0.111.4 fehl; das ist derselbe Befund.
  - Wackelig waren:
    - L04 und F08 im eingefrorenen Labor;
    - S16 der Schnittstelle auf dem simulierten iPhone. Das ist dieselbe gelegentliche Zeitüberschreitung, die schon mit 1.2.4 auftritt (siehe 1.2.5).
  - Trainer und gebündelte (jetzt verkleinerte) Fassung haben **keinen Fehlschlag und keinen wackeligen Test**.
  - Ein erster Start von Lauf 41 wurde abgebrochen, weil während des Laufs die Meldung zu den Abständen kam. Gewertet ist nur der vollständige zweite Lauf.

## rc.2: Sechs Wünsche des Auftraggebers (2026-12-05, Bildschirmfoto)
| Nr. | Wunsch | Umsetzung |
|---|---|---|
| 1 | Die ÷-Taste der Zifferntastatur des Notebooks ergab im Umformungsfeld einen Bruch. | `trainer.js`: Das Umformungsfeld fängt die Taste `NumpadDivide` ab (dokumentiertes Tastaturereignis) und fügt über die öffentliche MathLive-Methode `insert` das Zeichen `\div` ein. Strg/Alt-Kombinationen bleiben unberührt. Die Schrägstrich-Taste der Haupttastatur ergibt weiterhin einen Bruch wie bisher. |
| 2 | Auf der ÷-Taste der Bildschirmtastatur lag der untere Punkt näher am Strich als der obere. | Das Zeichen der Taste setzt jetzt MathLive (`\div`), genauso wie seit 1.2.4 die Wurzeltaste: symmetrische Punktabstände. Es ist für Bildschirmleser ausgeblendet, die Taste behält ihre Beschriftung „geteilt durch“. |
| 3 | Kurzanleitung Punkt 3 soll nennen, dass „T“ auch für das Kürzen eines Bruchs eingegeben wird. | `trainer/index.html`: „(z. B. Klammern auflösen, Terme zusammenfassen oder einen Bruch kürzen)“. |
| 4 | Die Belohnung war nur kurz animiert und dann ein Standbild. | **Ursache:** Auf dem Notebook ist in Windows „Animationseffekte“ ausgeschaltet. Der Browser meldet daher „Bewegung reduzieren“, und die Regel aus Phase 13 hielt die Figur nach dem Einblenden an. **Entscheidung des Auftraggebers:** „Kurz animieren, dann ruhig“. **Umsetzung** (`trainer.css`, Abschnitt 9): Bei „Bewegung reduzieren“ schwebt die Figur 4 × 1,2 s = 4,8 s und die Sterne funkeln höchstens 4,07 s, danach Stillstand. Das liegt innerhalb der 5 s, die WCAG 2.2.2 erlaubt. Ohne diese Einstellung läuft die Animation unverändert endlos wie im Original. |
| 5 | Das Häkchen nach der fertigen Gleichung soll weg. An seine Stelle soll der Satz „Richtig – die Gleichung ist vollständig gelöst.“ rücken, vor die Belohnung. Die Lösung soll z. B. „z = −5/4 = −1,25“ lauten. | Das Häkchen aus rc.1 ist entfernt (eine CSS-Regel, eine Zeile in `trainer.js`). Die Rückmeldung steht nach dem Lösen einer Gleichung direkt unter der fertigen Gleichung und vor der Belohnung; mit einer neuen Aufgabe kehrt sie an ihren alten Platz über „Prüfen“ zurück. Das bleibt dasselbe Statuselement für Bildschirmleser, es wird nur verschoben. Die Lösung lautet jetzt: ganze Zahl „x = 3“; abbrechender Bruch „x = 9/2 = 4,5“; nicht abbrechender Bruch „x = 1/3 ≈ 0,33“ (zwei Nachkommastellen nach Rundungsregel §8.1). Das Einrollen zur Belohnung berücksichtigt Satz und Belohnung zusammen. Lösungsmengen ∅ und ℝ bleiben, wo sie waren. |
| 6 | „© 2026 Dennier Eigenverlag“ wird „© 2026 mathe-abc.de“. | Seitenfuß, Skriptvermerk und HTML-Vermerk der Nutzungsfassung. |

### Tests (rc.2)
- **V10 neu gefasst** (bei 620, 390 und 1280 px Breite):
  - die letzte Zeile ist nicht höher als die erste;
  - ein Häkchen steht nur nach dem Umformungsschritt, nicht nach der fertigen Gleichung;
  - die Rückmeldung steht zwischen Aufgabe und Belohnung, beide Abstände unter 40 px;
  - die Lösung ist „x = 9/2 = 4,5“;
  - nach „Neue Aufgabe“ steht die Rückmeldung wieder vor „Prüfen“.
- **V11 neu:**
  - 2x = 6 ergibt „x = 3“;
  - 3x = 1, gerundet gelöst, ergibt „x = 1/3 ≈ 0,33“;
  - die ÷-Taste der Zifferntastatur ergibt im Umformungsfeld `\div` und keinen Bruch;
  - die Bildschirmtaste ÷ zeigt das MathLive-Zeichen und ist für Bildschirmleser ausgeblendet.
- **B01 angepasst:** Vor der Belohnung steht jetzt die Rückmeldung (beabsichtigt).
- **B07 angepasst:** Bei „Bewegung reduzieren“ laufen alle sechs Animationen höchstens 5 s, die Figur länger als 4 s; nach 5,2 s läuft nichts mehr. Ohne die Einstellung bleibt alles unverändert.
- **Gezielte Läufe:** V09, V10, V11, B01 und B07 bestanden in allen 9 Browserprojekten. V11 lief unter WebKit 3 × 2 ohne Fehlschlag.
- **Gegenproben:**
  - V10 und V11 schlagen mit dem `trainer.js` von rc.1 fehl: Lösung „x ≈ 0,33“ statt „x = 1/3 ≈ 0,33“; ÷ der Zifferntastatur ergibt einen Bruch.
- **Echte Taste:** Die ÷-Taste der Zifferntastatur wurde simuliert (Playwright, `NumpadDivide`), nicht auf dem Notebook selbst gedrückt.
- **Volle Regression:** Lauf 42, `npm test`, lokal unter Windows, 2026-12-05, 41 Minuten. Bericht: `berichte/lauf-42-version-1.2.6/BERICHT.md`.
  - Node-Tests alle bestanden, einschließlich Designprüfung.
  - 1 675 Browsertests bestanden, 6 fehlgeschlagen, 4 wackelig, 32 übersprungen.
  - Die 6 Fehlschläge sind wieder nur die bekannten Laborbefunde F07/F08 (MathLive 0.111.4, `sim-android-pixel7`).
  - Wackelig waren:
    - F08 im Labor (Firefox, 0.111.4);
    - S12 der Schnittstelle auf dem simulierten iPhone;
    - B06 (simuliertes iPhone);
    - BF03 (gebündelt, WebKit).
  - Die beiden letzten sind Zeitüberschreitungen nach 30 s und bestanden im zweiten Versuch.
  - **Nachprüfung:**
    - B06 bestand 5 × 5 ohne Wiederholung.
    - BF03 schlug unter WebKit 2-mal in 10 Läufen fehl.
    - Mit dem unveränderten Stand `v1.2.5` schlug BF03 ebenfalls 2-mal in 16 Läufen fehl. Es ist also eine schon bestehende Zeitüberschreitung unter WebKit (Windows) und keine Folge von rc.2.
    - Die Tab-Reihenfolge ist unverändert.
