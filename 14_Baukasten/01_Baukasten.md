# Baukasten für Mathematiktrainer (Version 1.1.0, abgenommen 2026-12-03)

| | |
|---|---|
| Datum | 2026-12-03 |
| Freigabe | Der Auftraggeber wählte am 2026-12-03 „Gemeinsamer Baukasten“ als nächsten Schritt. Den Android-Gerätetest holen wir parallel nach. |
| Grundlage | Vorgabe §24 „Wiederverwendbarkeit für zukünftige Mathematiktrainer“ (Originalmasterprompt) |
| Ziel | Die wiederverwendbaren Module stehen getrennt vom linearen Trainer. Für Schülerinnen und Schüler ändert sich nichts. |

## Umsetzung
Neuer Ordner `src/baukasten/` mit öffentlicher Schnittstelle `index.js` und Beschreibung `README.md`. Die Dateien wurden mit `git mv` verschoben, ihre Versionsgeschichte bleibt also erhalten.

| §24-Baustein | vorher | jetzt |
|---|---|---|
| Exakte rationale Arithmetik | `src/kern/rational.js` | `src/baukasten/zahlen/rational.js` |
| MathLive-Eingabe, mathematische Darstellung | `src/eingabe/mathfeld.js` | `src/baukasten/eingabe/mathfeld.js` |
| Einlesen von LaTeX (Tokenisierer, Parser, Fehlerobjekt) | `src/kern/latex-tokenizer.js`, `parser.js`, `fehler.js` | `src/baukasten/latex/` |
| Tastatur | `src/tastatur/tastatur.js` mit fest eingebauter Belegung | `src/baukasten/tastatur/tastatur.js`. Die Belegung ist jetzt ein **Parameter**; die des linearen Trainers steht in `src/tastatur/belegung.js`. |
| Belohnungsanimationen | `src/belohnung/belohnungen.js` | `src/baukasten/belohnung/belohnungen.js` |
| Layout-Grundstruktur | `src/design/original.css` | `src/baukasten/layout/original.css` (wörtlich aus dem Original, `npm run test:design`) |
| Zufall | `src/generator/zufall.js` | `src/baukasten/zufall/zufall.js` |
| Technische Testfunktionen | – | Regelprüfung `tests/baukasten/` und Prüfseite mit fremder Belegung `tests/baukasten-browser/`. Die Gerätewerkzeuge `geraetetest/ios_*.py` sind ohnehin trainerunabhängig. |

**Bewusst beim linearen Trainer geblieben** (Begründung in `src/baukasten/README.md`):
- die lineare Auswertung `src/kern/affin.js`, `gleichung.js`, `format.js`;
- `src/design/trainer.css`;
- Generator, Schrittprüfung, Abschluss, Rückmeldetexte und Ablauf.

**Programmänderungen:**
- Die Tastatur nimmt die Belegung als dritten Parameter entgegen. Ohne Belegung bricht sie mit einer klaren Meldung ab.
- `bereit` und `sonder` sind optional.
- Sonst wurden nur Importpfade und Kommentare angepasst; Logik, Texte und Gestaltung sind unverändert.

## Prüfungen
- **AB01–AB04** (`npm run test:baukasten`):
  - Kein Baukastenmodul greift auf Trainermodule zu.
  - Rechnen, Einlesen und Zufall kommen ohne Browser aus.
  - Die Schnittstelle erreicht alle Module.
  - Es gibt keine Kopien von Baukastenmodulen.
  - **Gegenprobe:** Ein absichtlich eingefügter Import `../../kern/index.js` samt `document`-Zugriff in `rational.js` wurde von AB01 und AB02 erkannt (2 Fehlschläge). Danach wurde der Zustand wiederhergestellt.
- **BK01–BK04:** Prüfseite mit eigener Belegung (9 Tasten, u. a. Quadrat- und Sondertaste) in Chromium, Firefox, WebKit und dem simulierten iPhone 14: **16/16 bestanden**.
- **Volle Regression** (`npm run test`): Ergebnis siehe Abschnitt „Regression“.

## Regression
Lauf 25, `npm run test`, lokal unter Windows, 2026-12-03, Dauer 33 Minuten. Bericht: `berichte/lauf-25-baukasten-regression/BERICHT.md`.

- **Node-Tests:**
  - Integrität, Design (Original-CSS wörtlich) und Baukasten 4/4;
  - Kern 54/54, Generator 20/20, Schrittprüfung 48/48, Abschluss 21/21;
  - Belohnung 10/10, Ablauf 9/9, Barrierefreiheit 2/2.
  - Alles bestanden.
- **Browsertests:** 1 588 bestanden, 6 fehlgeschlagen, 1 wackelig, 32 übersprungen.
  - **Trainer, Schnittstelle, gebündelte Fassung und Baukasten:** alle bestanden in Chromium, Firefox und WebKit, also oberflaeche-*, gebuendelt-*, schnittstelle-* und baukasten-*. Die simulierten Geräte überspringen wie bisher je 8 Tests, die nur für Maus und Tastatur gelten.
  - **Die 6 Fehlschläge und der wackelige Test** sind ausschließlich die bekannten Dauerbefunde F07/F08 aus Phase 4.2:
    - Sie betreffen das Eingabelabor mit der verworfenen MathLive-Version 0.111.4 (Projekte `*-ml0.111.4`) und die Emulation `sim-android-pixel7`.
    - Sie betreffen weder den Trainer noch den Baukasten und traten vor dem Umbau ebenso auf.
- **Erster Durchlauf:** Er fand einen einzigen weiteren Fehlschlag. Der Ablauftest schrieb die erlaubten Importe der Ablaufsteuerung wörtlich vor, und das Zufallsmodul liegt jetzt in `src/baukasten/zufall/`. Die Erwartung wurde angepasst; die Regel „keine Mathematik, kein DOM“ gilt unverändert.

**Ergebnis:** Der Umbau ändert das Verhalten des Trainers nicht. Der Baukasten ist eigenständig nutzbar und gegen Rückgriffe auf Trainermodule abgesichert.
