# Quelltext des linearen Gleichungstrainers: Modulübersicht

Die Module tragen die Nummern aus dem Originalmasterprompt (§5). Abhängigkeiten laufen nur von oben nach unten. Die Oberfläche kennt keine Mathematik, und die Mathematik kennt weder DOM noch MathLive.

| Modul | Ordner / Datei | Aufgabe | Browser nötig |
|---|---|---|---|
| Oberfläche | `oberflaeche/trainer.js` | Verbindet Seite, Felder, Tastatur und Belohnung mit der Ablaufsteuerung und führt nur deren Effekte aus. | ja |
| Z Ablauf | `ablauf/ablauf.js` | Zustandsautomat: Level, Aufgabe, Phase, aktives Feld; aus Ereignissen werden Effekte. | nein |
| M1 Konfiguration | `konfiguration.js` | Alle veränderbaren Zahlenbereiche, Anteile und Level. | nein |
| M2 Design | `design/trainer.css` | Begründete Abweichungen vom Original-CSS (`baukasten/layout/original.css`). | – |
| M3 Generator | `generator/generator.js`, `pruefer.js` | Aufgaben je Level ohne Verwerfen ziehen; unabhängige Prüfung jeder Aufgabe über M4. | nein |
| M4 Kern | `kern/` | LaTeX lesen (über den Baukasten), exakte Normalform a·x + b, Lösungsmenge, Operationen, Ausgabe als LaTeX. | nein |
| M5 Schrittprüfung | `strategie/schritt.js`, `loesungsweg.js`, `diagnose.js` | Schritt annehmen oder ablehnen (allein über Werte), danach Fehlerdiagnose; Lösungsverlauf als unveränderlicher Zustand. | nein |
| M6 Eingabe | `baukasten/eingabe/mathfeld.js` | MathLive laden und einrichten, statische Formeln mit deutschem Vorlesetext. | ja |
| M7 Tastatur | `baukasten/tastatur/tastatur.js` + Belegung `tastatur/belegung.js` | Virtuelle Tastatur; die Belegung gibt der Trainer vor. | ja |
| M8 Abschluss | `abschluss/abschluss.js` | Endform (gelöst, Hinweis B05/B06/L01/L02), Rundung, Lösungsmenge ∅/ℝ. | nein |
| M9 Rückmeldung | `rueckmeldung/texte.js` | Schülertexte zu den Katalogcodes; die Prüfmodule liefern nur Codes. | nein |
| M10 Belohnung | `baukasten/belohnung/belohnungen.js` | Belohnungsfiguren des Originals, höchstens einmal je Aufgabe. | ja |
| Arbeitsblatt (1.3.0) | `arbeitsblatt/arbeitsblatt.js` + Druckansicht `oberflaeche/druckblatt.js` | 20 Gleichungen eines Levels (a) … (t) mit Lösungen aus M3/M4; Druckansicht einer A4-Seite, Lösungen kopfüber, PDF über den Druckdialog des Browsers. | nur die Druckansicht |

Was ein weiterer Trainer wiederverwenden kann, liegt in `baukasten/` (siehe `baukasten/README.md`). Fachliche Teile wie Kern, Generator, Schrittprüfung und Texte schreibt jeder Trainer selbst. Als Vorlage dienen die Ordner hier.

## Wo was zu ändern ist
- **Neue Aufgabenart oder Zahlenbereich:** `konfiguration.js`, dann `generator/`.
- **Neue Fehlermeldung:** Code im Katalog (`03_Dokumentation/03_Fehlermeldungen.md`), Erkennung in `strategie/diagnose.js` oder `abschluss/`, Text in `rueckmeldung/texte.js`.
- **Andere Tasten:** `tastatur/belegung.js`.
- **Arbeitsblatt (Anzahl, Kopf, Seitenmaße):** `arbeitsblatt/arbeitsblatt.js` (Anzahl), `oberflaeche/druckblatt.js` (Kopf und Text), `design/trainer.css` Abschnitt 10 (Seitenmaße).
- **Aussehen:** `design/trainer.css`. `baukasten/layout/original.css` ist eine wörtliche Kopie des Originals und wird nie von Hand geändert.
