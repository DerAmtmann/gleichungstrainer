# Phasenbericht Phase 7 – Aufgabengenerator

Datum: 2026-11-29 · Generator `0.4.0-entwurf` · Kern `0.3.0-entwurf` (unverändert) · Windows 11, Node.js 26.13.0; Cloud: GitHub Actions Linux, Node 24.

## 1. Ergebnis
Ein gemeinsamer Generator erzeugt Aufgaben für alle fünf Level nach Original §§7–12 und §19. Jede Aufgabe wird vor der Ausgabe unabhängig geprüft. Verworfene Versuche: 0. Laufzeit im Median unter 0,1 ms je Aufgabe, höchstens 6,5 ms (erste Aufgabe einer neuen Struktur). Die Benutzeroberfläche kann also nicht einfrieren.

## 2. Tatsächlich ausgeführte Tests (`npm run test:generator`, `berichte/generator/`)
| Test | Ergebnis |
|---|---|
| G00 vollständige Realisierbarkeit aller Pflichtkombinationen (L1–L5, 8.420 Klammerkombinationen) | bestanden |
| G1–G5: je **10.000 Aufgaben pro Level (50.000)**, jede einzeln geprüft: Level, Struktur, Klammeranzahl und -verteilung, Pflicht-/optionale Summanden, Zahlenbereiche, Klammertypen, Variable, Linearität, Lösungstyp, Lösungswert/-art, Darstellung | **50.000/50.000 bestanden** |
| Lösung zusätzlich mit eigener Bruchrechnung aus den sichtbaren Summanden nachgerechnet (Einsetzen; Eindeutigkeit; Sonderfälle an drei Stellen) | bestanden |
| S01 Lösungstypen 90/5/5 je Level | bestanden (z. B. L4: 89,8 / 5,2 / 5,0 %) |
| S02 Klammertypen 40/30/20/10 je Level, je Klammer | bestanden (L3: 39,4/30,9/20,2/9,5 %, n = 10.000; L4: 39,7/30,8/19,8/9,8 %, n = 20.000; L5: 39,9/29,9/20,3/9,8 %, n = 30.000) |
| S03 Faktoren in Typ A/B gleich verteilt | bestanden |
| S04 Variablen, Seitenwahl je 1/3 bzw. 1/2 | bestanden |
| S05 Lösungsarten je 1/3 | bestanden |
| S06 Reihenfolgen, alle vier Vorzeichenkombinationen in Klammern (je ≈ 25 %), Klammerpositionen Anfang/Mitte/Ende, Lösungsvorzeichen | bestanden |
| S07 Reproduzierbarkeit (gleicher Seed → gleiche Aufgaben), Laufzeit | bestanden |
| P01–P07 Prüfer lehnt fehlerhafte Aufgaben ab (Struktur, Bereiche, Schreibweise, Lösung, fremde Variable, Nichtlinearität) | 7/7 bestanden |
| Mutationsprobe Generator (4 absichtlich eingebaute Fehler) | **alle 4 erkannt**, danach Original wiederhergestellt |
| Regression Kern (`npm run test:kern`) | 54/54 bestanden |

**Toleranzen**, vorab im Testkopf festgelegt: |beobachtet − Soll| ≤ 4·√(p(1−p)/n). Das entspricht etwa 6·10⁻⁵ Irrtumswahrscheinlichkeit je Größe und bei rund 120 Größen weniger als 1 % insgesamt (Bonferroni). Größen ohne Vorgabe werden berichtet und nur auf grobe Einseitigkeit geprüft. Die vollständige Statistik steht in `berichte/generator/STATISTIK.md`.

Fehler während der Entwicklung:
1. **Generator:** Mehrere Level-4-Varianten ohne äußere Summanden sind mathematisch nicht realisierbar; die erste Fassung brach dann ab. Behoben durch die nachgelagerte, realisierbarkeitsabhängige Wahl der optionalen Summanden (siehe `01_Aufgabengenerator.md`).
2. **Tests, nicht Generator:**
   - Die Mindestquote für die Lösung 0 war zu hoch angesetzt; erwartet sind etwa 0,6 %.
   - Zwei von Hand gerechnete Erwartungswerte im Prüfertest waren falsch.
   - In beiden Fällen hatte der Prüfer recht.

## 3. Nicht getestet / Einschränkungen
- Auslegungen und Entwurfsentscheidungen: `01_Aufgabengenerator.md`. Die wichtigste: Die Grenzen der Grundgleichung (±10/±20) gelten auch für die zusammengefassten Seiten der Klammerlevel.
- Der Generator ist noch nicht in eine Oberfläche eingebunden (Phase 12). Schrittprüfung: Phase 8.
- Phase 5 (reale Geräte) bleibt offen.

## 4. Gate
Phase 7 ist technisch abgeschlossen. Nächste wesentliche Phase: **Phase 8 Lösungsstrategie und Schrittprüfung** – nur nach ausdrücklicher Freigabe. Vorher zu klären: die gemischte Zahl (Phase-6-Bericht).
