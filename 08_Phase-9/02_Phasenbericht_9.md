# Phasenbericht Phase 9 – Lösungsabschluss

Datum: 2026-11-29 · Abschluss `0.6.0-entwurf` · Kern und Generator unverändert · Windows 11, Node.js 26.13.0, Playwright 1.65.1, MathLive 0.107.1 (Labor ML-0.1.3, unverändert).

## 1. Ergebnis
Der Trainer erkennt jetzt den Abschluss aller drei Lösungstypen:
- eindeutige Lösung in sichtbar fertiger Form;
- unlösbare Gleichung mit L = ∅;
- allgemeingültige Gleichung mit L = ℝ.

Dazu kommen:
- Hinweise für richtige, aber noch nicht fertige Ergebnisse (kürzen, als ganze Zahl schreiben, vereinfachen);
- die zulässige Rundung als eng begrenzte Abschlussregel.

Die Belohnung wird bei jeder Aufgabe genau einmal ausgelöst. Entwurf und Auslegungen stehen in `01_Loesungsabschluss.md`.

## 2. Tatsächlich ausgeführte Tests
| Test | Ergebnis |
|---|---|
| `tests/abschluss/abschluss.test.mjs`: Endformen (P03, B05, B06, L01, L02), Katalogbeispiele, Rundung (P04, Z03, Z02, kein T-Schlupfloch, abbrechende Lösungen exakt), ∅/ℝ mit L03/L04/L05, Belohnung einmal | **15/15 bestanden** |
| `tests/abschluss/zufall.test.mjs`: alle 8.989 eindeutig lösbaren Aufgaben aus 10.000 Generatoraufgaben, abschließende Division mit unabhängig berechneter Erwartung | **6/6 bestanden** – gekürzt 12.028 × P03, ungekürzt 8.184 × B05/B06, korrekt gerundet 2.089 × P04, abgeschnitten bzw. eine Stelle 3.176 × Z03, unzulässige Rundung abbrechender Lösungen 432 × abgelehnt, Rundung mit T stets abgelehnt |
| `tests/strategie/zufall.test.mjs` erweitert: 10.000 vollständige Lösungswege | **bestanden** – 9.004 eindeutige enden mit P03 und genau einer Belohnung; 498 unlösbare und 498 allgemeingültige erreichen das Lösungsmengenfeld, falsche Menge → L04 (korrigierbar), richtige → P05/P06 mit genau einer Belohnung, danach keine weitere Eingabe |
| Regression Phase 8: Schrittprüfung 48/48 (Katalog, 119.183 Gegenproben, Fuzzing) | bestanden |
| `tests/schnittstelle/abschluss-mathlive.spec.js` S16–S18 und S01–S15: Bruch physisch, Dezimalkomma und Rundung virtuell, ∅- und ℝ-Taste | **72/72 bestanden** in Chromium, Firefox, WebKit und im simulierten iPhone 14, ohne Wiederholung (Lauf `berichte/lauf-15-schnittstelle-abschluss`) |
| Mutationsprobe: 7 absichtlich eingebaute Fehler (ungekürzt gilt als gelöst, Rundung bei abbrechender Lösung, abgeschnitten statt gerundet, Aussage sofort abgeschlossen, Lösungsmenge ungeprüft, Belohnung bei jedem Schritt, Endform nur nach Normalform) | **alle 7 erkannt**, Originale danach byteweise wiederhergestellt |
| Regression: Originale (11 Dateien), Kern 54/54, Generator 20/20 | bestanden |

Simulation: Das „iPhone 14“-Projekt ist eine Emulation, kein reales Gerät. Reale Geräte wurden nicht getestet, Phase 5 bleibt offen.

Fehler während der Entwicklung (behoben, Tests danach erneut ausgeführt):
1. **Prüfung:** „x = 0,7“ für 2/3 meldete zunächst D01. Diese Eingabe ist richtig gerundet, nur auf eine Stelle zu wenig. Jetzt gilt Z03; ebenso für 0,667.
2. **Tests, nicht Prüfung:**
   - Ein Backslash-Fehler im Testcode schrieb `\mathbb` falsch.
   - Ein Testfall „3x = 6 → T → x = 6/3“ war fachlich falsch. Die Prüfung hat ihn zu Recht abgelehnt, weil das keine Termumformung ist.

## 3. Nicht getestet / Einschränkungen
- Die Oberfläche fehlt noch:
  - Einblenden des Felds „L =“ mit der Frage aus §18.3;
  - ≈-Darstellung im Verlauf;
  - Farben der Hinweise;
  - Kurzanleitung zu ∅ und ℝ.

  Die Logik liefert dafür alle Angaben (`zustand`, `anzeige`, `ungefaehr`, Codes). Umsetzung in Phase 10 (Design/Tastatur) und Phase 12 (Zusammenführung).
- Die Belohnungsanimation selbst folgt in Phase 11. Hier ist nur nachgewiesen, dass das Signal genau einmal kommt.
- Gemischte Zahl: weiterhin vorläufig E03.

## 4. Gate
Phase 9 ist technisch abgeschlossen. Nächste wesentliche Phase: **Phase 10 Übernahme des Designs und der Tastatur**, nur nach ausdrücklicher Freigabe.
