# Phase 13 – Abnahmematrix (Vorgabe §31)

Stand: 2026-12-02 · Version 1.0.0-rc.1 (Abnahmekandidat).

Jede Zeile nennt den Nachweis, also den Test und den Lauf, der tatsächlich ausgeführt wurde.

**Status:**
- **erfüllt**: durch Tests belegt.
- **erfüllt (Simulation)**: nur in Browser-Engines bzw. emulierten Telefonen belegt.
- **offen**: nicht belegbar ohne reale Geräte bzw. ohne Entscheidung des Auftraggebers.

## Mathematische Abnahme
| Kriterium | Status | Nachweis |
|---|---|---|
| Alle fünf Level funktionieren | erfüllt | Generator 50 000 Aufgaben (`tests/generator`); Zusammenspiel 10 000 Aufgaben aller Level vollständig gelöst (`tests/ablauf`, Phase 12); Oberfläche O08, E09 |
| Zahlenbereiche eingehalten | erfüllt | unabhängiger Prüfer je Aufgabe, 50 000 Aufgaben (`tests/generator/pruefer.test.mjs`), Konfiguration zentral (`src/konfiguration.js`) |
| Drei Lösungstypen | erfüllt | je Level 89,7–89,8 % eindeutig, 5,0–5,4 % unlösbar, 5,0 % allgemeingültig (`berichte/generator/STATISTIK.md`); Abschluss mit ∅/ℝ (`tests/abschluss`, O06/O07, B03) |
| Vier Klammertypen | erfüllt | Level 3: 39,4 / 30,9 / 20,2 / 9,5 % (Soll 40/30/20/10), Level 4/5 analog innerhalb der vorab festgelegten Toleranz; K01-Diagnose (`tests/strategie`) |
| Statistische Zielverteilungen | erfüllt | Toleranz vorab festgelegt: 4 Standardabweichungen, gesamt unter 1 % Fehlalarm (Bonferroni). Alle Vorgaben eingehalten; Größen ohne Vorgabe berichtet (Phase 7) |
| Schrittprüfung | erfüllt | 41 Einzelfälle, 10 000 Zufallswege mit 119 183 Gegenproben (`tests/strategie`) |
| Falsche Umformungen erkannt | erfüllt | jede Fehlerkategorie des Katalogs; „falsche Operation trotz gleicher Lösung“ → O01; Vergleich mit dem Original (`05_Referenz_kritisch.md`) |
| Individuelle Lösungswege | erfüllt | freie Reihenfolge, Seitenwechsel, mehrere Vereinfachungen in einem T-Schritt (`tests/strategie`, `tests/ablauf`) |
| Brüche und Dezimalzahlen | erfüllt | exakte Bruchrechnung (BigInt), Dezimalkomma, Kürzen (B05/B06), Rundung P04/Z02/Z03 (`tests/kern`, `tests/abschluss`: 8 989 Aufgaben) |
| Lösungsmenge | erfüllt | L = ∅ / L = ℝ erst nach sichtbarer Aussage; Belohnung genau einmal (`tests/abschluss`, `tests/ablauf`, B03) |

## Technische Abnahme
| Kriterium | Status | Nachweis |
|---|---|---|
| MathLive vollständig integriert | erfüllt | 0.107.1 fest; Eingabe, Verlauf, Lösung, Lösungsmenge |
| Keine konkurrierenden Editoren | erfüllt | nur `<math-field>`; kein `contenteditable` im Trainer (O01, BF02) |
| Cursorsteuerung auf vereinbarten Testgeräten | erfüllt (Simulation) / **offen (reale Telefone)** | E01, E02, E05–E07 in Chromium, Firefox, WebKit, simuliertem iPhone 14 und Pixel 7; Labor C01–C13; echtes Safari macOS (WT, Labor 11/11). Reale iOS-/Android-Geräte: Phase 5 offen |
| Rücktaste auf vereinbarten Testgeräten | erfüllt (Simulation) / **offen (reale Telefone)** | E03 (Ziffer, Variable, Rechenzeichen, wiederholt, leeres Feld), E05 (im Bruch, Bruch ganz), O03 |
| Löschfunktionen | erfüllt | E04 (Entf, Auswahl, alles auswählen), Labor C04–C09 |
| Virtuelle und physische Tastatur | erfüllt (Simulation) | E01, E04, E06, E08 (Wechsel im selben Feld), O04, BF03; Android-Emulator mit Hardwaretastatur: Befund aus Phase 4.2 offen |
| Wechsel zwischen Eingabefeldern | erfüllt | E09 (nach Fehler, nach angenommenem Schritt, nach Levelwechsel), O09, Labor F01–F08 |
| Responsive Darstellung | erfüllt | 7 Breiten 320–1366 px (L), Größenwechsel (E10), Sichtbarkeit des aktiven Feldes (E11). Einschränkung: sehr kleine Telefone, siehe Bericht |
| Keine bekannten kritischen Eingabefehler auf geprüften Geräten | erfüllt für die geprüften Umgebungen | keine offenen Fehler; die Liste der geprüften Umgebungen steht im Phasenbericht |

## Gestalterische Abnahme
| Kriterium | Status | Nachweis |
|---|---|---|
| Erscheinungsbild originalgetreu | erfüllt | Original-CSS Zeichen für Zeichen übernommen (`npm run test:design`); jede Abweichung begründet (`09_Phase-10/01_Design_und_Tastatur.md`) |
| Schriftarten und -größen | erfüllt | O01 (Messwerte), Verlauf 1,15 rem |
| Eingabefeldgrößen und Proportionen | erfüllt | 47 px Feldhöhe, Tasten 52 × 48 px (O01) |
| Hintergrundfarbauswahl | erfüllt | O08 (sechs Farben, sitzungsweise gespeichert) |
| Tastatur entspricht weitgehend der Referenz | erfüllt | Optik des Originals, Belegung nach neuester Vorgabe (27 Tasten, O01) |
| Mathematische Darstellung verbessert | erfüllt | MathLive-Satz in Aufgabe, Verlauf und Lösung |
| Belohnungssequenzen erhalten | erfüllt | Vergleich mit der ausgeführten Originaldatei für alle sechs Figuren (B01) |

## Architektonische Abnahme
| Kriterium | Status | Nachweis |
|---|---|---|
| Module getrennt | erfüllt | M1–M10 und Ablaufsteuerung Z in eigenen Ordnern; Prüfungen auf unerlaubte Importe (BN10, Ablauf-Test) |
| Gemeinsame Lösungsstrategie für alle Level | erfüllt | ein Kern, eine Schrittprüfung (`src/strategie`) |
| Zahlenbereiche und Wahrscheinlichkeiten zentral | erfüllt | `src/konfiguration.js` |
| Mathematik separat testbar | erfüllt | Node-Tests ohne Browser (`tests/kern`, `generator`, `strategie`, `abschluss`, `ablauf`) |
| MathLive-Eingabe separat testbar | erfüllt | Eingabelabor (`labor/ML-0.1.3`, `tests/eingabe`), Schnittstellentests (`tests/schnittstelle`) |
| Belohnungen unabhängig von der Mathematik | erfüllt | M10 ohne Importe (BN10) |
| Gezielte Änderungen möglich | erfüllt | Phasen 8–13 jeweils mit Änderungen an einzelnen Modulen und voller Regression |
| Schnittstellen dokumentiert | erfüllt | Kopfkommentare der Module; Phasendokumente `05_Phase-6` … `11_Phase-12` |

## Verbindliche Tests §27–§29 (Kurzfassung)
- **§27 Mathematik:**
  - alle genannten Zahl- und Fehlerarten mit richtigen und falschen Eingaben;
  - reproduzierbare Startwerte;
  - Selbsttests des Originals kritisch untersucht (`05_Referenz_kritisch.md`).
- **§28 Generator:**
  - 10 000 Aufgaben je Level, jede einzeln geprüft;
  - Statistik einschließlich verworfener Versuche (0) und Laufzeit (Median unter 0,1 ms).
- **§29 Eingabe:** Cursor, Löschen, Wechsel der Eingabeart, Testausdrücke und Responsivität im fertigen Trainer (E01–E12) sowie im Labor. Die zusätzlichen Ausdrücke x³−4x²+7 und (x³−2x)/(x²+1) prüft das Labor (A-Tests); sie gehören nicht zum linearen Trainer.
