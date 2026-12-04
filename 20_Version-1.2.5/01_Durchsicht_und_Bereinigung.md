# Version 1.2.5-rc.1: Durchsicht des Quelltexts und Bereinigung

| | |
|---|---|
| Datum | 2026-12-04 |
| Anlass | Wunsch des Auftraggebers: Den gesamten Trainer und seinen Quelltext durchsehen, die Module klar erkennbar machen, kürzen, wo es die Lesbarkeit für folgende Trainer verbessert, alles auf Plausibilität prüfen und einen sauberen Schlussstrich unter die aktuelle Version ziehen. |
| Grundlage | Version 1.2.4 (Markierung `v1.2.4`) |
| Status | **Abgenommen als 1.2.5 am 2026-12-04**, siehe `02_Abnahme_1.2.5.md` |
| Verhalten für Schüler | **unverändert.** Jede Änderung ist eine reine Bereinigung. |

## 1. Durchgesehen
Gelesen wurden alle Quelldateien unter `src/` (rund 2 700 Zeilen JavaScript und CSS) und `trainer/index.html`. Die Werkzeuge in `tools/` wurden nur auf ihre Rolle geprüft. `src/baukasten/layout/original.css` ist eine wörtliche Kopie des Originals; die Designprüfung bestätigt das, und die Datei bleibt unangetastet.

## 2. Sind die Module klar erkennbar?
Ja. Jede Datei nennt in ihrer ersten Zeile ihr Modul (M1–M10, Z). Die Trennung hält:

- **Mathematik ohne DOM und MathLive:**
  - Kern M4,
  - Schrittprüfung M5,
  - Abschluss M8,
  - Generator M3,
  - Ablauf Z.
  - Alle laufen in Node.js und werden dort getestet.
- **Annahme und Diagnose sind getrennt.** Über Annahme oder Ablehnung entscheidet allein `schritt.js` über exakte Werte. `diagnose.js` läuft erst nach einer Ablehnung und wählt nur die Meldung.
- **Erkennung und Sprache sind getrennt.** Die Prüfmodule liefern Codes, die Texte stehen nur in `rueckmeldung/texte.js`.
- **Die Oberfläche** führt nur Effekte der Ablaufsteuerung aus und enthält keine Prüflogik.
- **Der Baukasten** importiert nichts außerhalb von `src/baukasten/`. Das prüft der Test AB01–AB04.

Was fehlte, war eine Übersicht an einer Stelle. **Neu ist deshalb `src/README.md`:** eine Tabelle Modul → Ordner → Aufgabe, dazu „wo was zu ändern ist“.

## 3. Kürzungen und Bereinigungen (ohne Verhaltensänderung)
| Datei | Änderung |
|---|---|
| `strategie/diagnose.js` | Eigene Kopie `werteGl` entfernt, stattdessen `werte` aus dem Kern. Zwei gleiche Funktionen `eindeutig`/`eindeutigAffin` zu einer zusammengeführt. Die Hilfsfunktion `zuordnungen` in `diagnoseTermumformung` eingebettet; ihr Kommentar beschrieb etwas, das sie nicht tat. Ungenutzte Liste `PRIORITAET_AE` und Export `_prioritaeten` entfernt. |
| `strategie/schritt.js` | Eigene Kopie `werteGl` entfernt, stattdessen `werte` aus dem Kern. |
| `kern/gleichung.js` | `terminAusToken` heißt jetzt `termAusToken` (Tippfehler). Doppelten Export `Affin` entfernt; `Affin` kommt wie bisher über `kern/index.js` aus `affin.js`. |
| `generator/generator.js` | Ungenutzten Parameter `max` der Faltung und den fachfremden Export `Rational` entfernt. |
| `kern/index.js`, `strategie/index.js`, `abschluss/index.js`, `ablauf/ablauf.js`, `generator/generator.js`, `baukasten/belohnung/belohnungen.js` | Veraltete, nirgends genutzte Versionskonstanten entfernt (z. B. `KERN_VERSION = '0.3.0-entwurf'` in Version 1.2.4). Maßgeblich ist allein die Version in `package.json`. `BAUKASTEN_VERSION` bleibt, weil der Baukasten eigenständig versioniert wird. |
| `baukasten/eingabe/mathfeld.js` | Zwei Einträge der Vorlesewörter entfernt, die nie erreicht wurden (`\sqrt` und `\placeholder` werden vorher eigens behandelt). |
| `baukasten/latex/fehler.js` | Kommentar verwies auf eine nie angelegte Datei `feedback.js`; richtig ist `rueckmeldung/texte.js`. |

Bewusst **nicht gekürzt:**
- **Generator:** Die dichte Zähl- und Faltungslogik ist durch 50 000 Aufgaben und die Verteilungsstatistik abgesichert. Ein Umbau brächte Risiko ohne Nutzen für Schüler.
- **Fokus- und Rolllogik der Oberfläche:** Die ausführlichen Kommentare dort erklären reale Gerätebefunde und verhindern, dass ein späterer Umbau sie wieder einführt.
- **Werkzeuge für AWS Device Farm** (`tools/devicefarm.mjs`, Workflows): zurzeit gesperrt, aber dokumentiert und ohne Einfluss auf den Trainer.

## 4. Plausibilitätsprüfung: Befunde
1. **Offen, Entscheidung des Auftraggebers nötig:** In `strategie/diagnose.js` gilt für die Hilfsfunktion `hatDezimal` jeder Bruch als „enthält eine Dezimalzahl“. Das betrifft nur die Auswahl der Fehlermeldung, nie die Annahme eines Schritts. Beispiele:

   | Schritt | Meldung jetzt | Meldung bei wörtlicher Prüfung auf Dezimalzahlen |
   |---|---|---|
   | x + ⅓ = 2 \| T → x + 33/100 = 2 | O02 „Wert der Seiten darf sich nicht verändern“ | B01 „Überprüfe deine Bruchrechnung“ |
   | 3x = 1 \| : 3 → x = 33/100 | Z02 „Rechne in den Zwischenschritten mit exakten Werten weiter“ | D01 „Division nicht korrekt“ |

   Ob 33/100 als „gerundet“ gelten soll, ist eine didaktische Frage. In 1.2.5 bleibt das Verhalten unverändert; der Code nennt die Besonderheit jetzt ausdrücklich.
2. **Geprüft und plausibel:**
   - Annahme nur über exakte Werte;
   - +0 bleibt O04, ·1 und :1 sind nur bei sichtbarer Änderung erlaubt (1.2.1);
   - Rundung nur beim abschließenden Isolieren und nur auf zwei Stellen;
   - Belohnung höchstens einmal je Aufgabe (doppelt abgesichert in Ablauf und Belohnungsmodul);
   - veraltete Ereignisse werden ignoriert;
   - Lösungsmengen-Phase nur bei sichtbar variablenfreier Aussage.
3. **Kleinigkeiten, bewusst belassen:**
   - Der Text zu T06 ist im Katalog vorhanden, wird aber zurzeit von keiner Diagnose erzeugt. Er bleibt für die Vollständigkeit des Katalogs.
   - Die Liste der Level steht in `ablauf.js` und in `konfiguration.js` (fünf Level, unverändert seit Phase 7).

## 5. Tests
- **Node-Tests:** alle bestanden (Kern 54, Generator 20, Schrittprüfung 49, Abschluss 21, Belohnung 10, Ablauf 9, Barrierefreiheit 2, Baukasten 4, Designprüfung).
- **Verhaltensvergleich vor und nach der Bereinigung** an den vier Grenzfällen aus Befund 1 (Schrittprüfung direkt aufgerufen): gleiche Codes.
- **Volle Regression:** Lauf 40, `npm test`, lokal unter Windows, 2026-12-04, 33 Minuten. Bericht: `berichte/lauf-40-version-1.2.5/BERICHT.md`.
  - 1 650 Browsertests bestanden, 5 fehlgeschlagen, 3 wackelig, 32 übersprungen.
  - Die 5 Fehlschläge sind ausschließlich die bekannten Laborbefunde F07/F08 aus Phase 4.2.
  - Wackelig waren:
    - zwei Labortests (L04 auf dem simulierten iPhone, F07 unter WebKit mit MathLive 0.111.4);
    - S16 der Schnittstelle unter WebKit, mit einer Zeitüberschreitung von 30 s.
  - **Gegenprobe zu S16**, je 10 Wiederholungen ohne Neuversuch: mit 1.2.5 9/10 bestanden, mit dem unveränderten Quelltext von 1.2.4 ebenfalls 9/10. Die gelegentliche Zeitüberschreitung bestand also schon vorher. Sie gehört zu den bekannten WebKit-Zeitüberschreitungen unter Windows und ist keine Folge der Bereinigung.
  - Trainer und gebündelte Fassung haben keinen Fehlschlag.
