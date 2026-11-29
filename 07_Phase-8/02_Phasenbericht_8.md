# Phasenbericht Phase 8 – Lösungsstrategie und Schrittprüfung

Datum: 2026-11-29 · Schrittprüfung `0.5.0-entwurf` · Kern `0.3.0-entwurf` und Generator `0.4.0-entwurf` (beide unverändert) · Windows 11, Node.js 26.13.0, Playwright 1.65.1, MathLive 0.107.1 (Labor ML-0.1.3, unverändert).

## 1. Ergebnis
Eine gemeinsame Schrittprüfung für alle fünf Level (`src/strategie/`) prüft Termumformungen T und Äquivalenzumformungen mit +, −, · und ÷.
- Ein Schritt wird nur angenommen, wenn die neue Gleichung exakt zur angegebenen Operation passt. Gleiche Lösung allein genügt nie.
- Fehlerhafte Schritte erhalten eine Diagnose aus dem Fehlerkatalog. Eine spezifische Meldung gibt es nur bei exaktem Nachweis.
- Der Lösungsverlauf ist unveränderlich; ein Fehler kostet keinen bisherigen Schritt.
- Rechenzeit je Schritt: höchstens 1,1 ms.
- Entwurf und Auslegungen stehen in `01_Schrittpruefung.md`.

## 2. Tatsächlich ausgeführte Tests
| Test | Ergebnis |
|---|---|
| `tests/strategie/schritt.test.mjs`: Katalogbeispiele (Phase-8-Anteil), jede Fehlerkategorie mit positiven Gegenbeispielen, Variablen x/y/z, Brüche, Dezimalkomma, negative Faktoren, Seitenwechsel, Verlauf, Texte | **41/41 bestanden** |
| `tests/strategie/zufall.test.mjs`, 10.000 Generatoraufgaben (2.000 je Level): vollständige Lösungswege mit zufälligen Strategien und Umwegen; erwartete Gleichungen mit **unabhängiger** Bruchrechnung berechnet und selbst formatiert | **7/7 bestanden** – 51.327 korrekte Schritte angenommen; Endergebnis stimmt in jedem Fall mit der Generatorlösung bzw. dem Lösungstyp überein |
| darin 119.183 Gegenproben: nur eine Seite umgeformt (36.502 → stets A01), Rechenfehler (stets abgelehnt), **andere Operation mit gleicher Lösungsmenge** (stets abgelehnt, bei eindeutigen Gleichungen stets O01), Klammer typisch falsch aufgelöst (10.000 → stets K01) | **alle wie erwartet** |
| Fehldiagnose K01 bei Rechenfehlern außerhalb der Klammern (6.000 Fälle, Schranke vorab ≤ 2 %) | 23 Fälle = **0,38 %**. In diesen Fällen lässt sich der eingegebene Wert tatsächlich auch durch einen Klammerfehler erklären. |
| Robustheit: 20.000 zufällige LaTeX-Zeichenfolgen in beiden Feldern | kein Absturz; jeder Code hat einen Schülertext |
| `tests/schnittstelle/schritt-mathlive.spec.js` S12–S15: Eingabe über echte Tastenklicks bzw. Tastendrücke in MathLive, rohes LaTeX an die Schrittprüfung | **bestanden** in Chromium, Firefox, WebKit und im simulierten iPhone 14 (Lauf `berichte/lauf-14-schnittstelle-schritt`: 58 bestanden, 2 Wiederholungen bei älteren WebKit-Tests S01/S02 wegen Klick-Zeitüberschreitung unter Parallellast; seriell ohne Wiederholung 15/15, Lauf `lauf-14-webkit-seriell`) |
| Mutationsprobe: 5 absichtlich eingebaute Fehler (Annahme nach gleicher Lösungsmenge, O04 entfernt, A01 nie erkannt, Klammermodell unvollständig, Seitenwechsel nicht erkannt) | **alle 5 erkannt**, Originaldateien danach byteweise wiederhergestellt |
| Regression: Originale (11 Dateien), Kern 54/54, Generator 20/20 | bestanden |

Simulation: Das „iPhone 14“-Projekt ist eine Emulation, kein reales Gerät. Reale Geräte wurden nicht getestet, Phase 5 bleibt offen.

Fehler während der Entwicklung (alle behoben, Tests danach erneut ausgeführt):
1. **Schrittprüfung:**
   - 3x+5=8 → T → 8x=8 meldete zunächst O01, weil die Lösung zufällig gleich ist. Jetzt haben die exakt nachweisbaren Fehlermodelle K01 und T02 Vorrang (T02).
   - 3x=1 → T → x=0,33 meldete Z01. Bei zwei falschen Seiten ohne erkennbares Muster gilt jetzt O02.
   - T01 wurde auch gemeldet, wenn gar nichts zusammengefasst war. Jetzt nur noch, wenn die Zahl der gleichartigen Summanden sinkt.
   - Eine nur umgeschriebene Gleichung trotz echter Operation ergab bei unlösbaren Gleichungen D01. Jetzt O01.
2. **Tests, nicht Prüfung:**
   - Eine Gegenprobe hob die Operation zufällig wieder auf (·7 nach ÷7) oder traf bei Seiten mit Wert 0 genau die richtige Gleichung.
   - Ein Testerwartungswert für einen leeren Platzhalter war falsch.
   - In allen Fällen hatte die Prüfung recht.

## 3. Nicht getestet / Einschränkungen
- **Lösungsabschluss ist noch nicht enthalten (Phase 9):**
  - sichtbare Endform x = Zahl;
  - Kürzen (B05/B06);
  - zulässige Rundung (P04/Z03);
  - Lösungsmenge ∅/ℝ (L-Codes, P05/P06);
  - Belohnung.
  Bis dahin wird eine gerundete Endlösung als ungenau abgelehnt.
- Das Klammermodell erkennt je Schritt **eine** fehlerhaft aufgelöste Klammer. Mehrere gleichzeitig falsch aufgelöste Klammern erhalten die allgemeinere Meldung.
- Fehlermeldungen auf Satzebene (M9) sind nur als Grundbestand angelegt. Darstellung und Farben folgen mit der Oberfläche (Phase 10/12).
- Die Schrittprüfung ist noch nicht in eine Oberfläche eingebunden (Phase 12).
- Gemischte Zahl: vorläufig E03 (siehe `01_Schrittpruefung.md`).

## 4. Gate
Phase 8 ist technisch abgeschlossen. Nächste wesentliche Phase: **Phase 9 Lösungsabschluss**, nur nach ausdrücklicher Freigabe.
