# Versionsübersicht und Änderungsprotokoll (Vorgabe §30)

Je Version: geänderte Module, Anlass, behobene Fehler, neue Funktionen, Tests, Ergebnisse und Einschränkungen. Einzelheiten stehen jeweils im Phasenbericht. Das Eingabelabor hat ein eigenes Protokoll (`04_Phase-4.2/03_Aenderungsprotokoll.md`).

| Version | Phase / Commit | Geänderte Module | Neu / behoben | Tests (Ergebnis) | Einschränkungen |
|---|---|---|---|---|---|
| ML-0.1.3 | 4.2 | Eingabelabor | MathLive 0.107.1 festgelegt; Fokusabgleich (Befund F07) | Labormatrix Chromium/Firefox/WebKit/Edge/Chrome, Android-Emulator; echtes Safari macOS 11/11 | reale Telefone offen (Phase 5) |
| 0.3.0 | 6 | M4 Kern (`src/kern`) | exakte Brüche, AST, Normalform, drei Lösungstypen | Kern 54/54, Schnittstelle MathLive | – |
| 0.4.0 | 7 / 259d442 | M1, M3 | Generator, unabhängiger Prüfer | 50 000 Aufgaben, Statistik in Toleranz | – |
| 0.5.0 | 8 / 75b0a02 | M5, M9 | Schrittprüfung, Fehlerdiagnose, Textkatalog | 41 Fälle, 10 000 Wege, 119 183 Gegenproben | gemischte Zahl vorläufig E03 |
| 0.6.0 | 9 / 32b250e | M8 | Endform, Kürzen, Rundung, ∅/ℝ | Abschluss 15 + 8 989 Aufgaben | – |
| 0.7.0 | 10 / 264b79e | M2, M6, M7, Oberfläche | Originaldesign, Tastatur, Trainer | 78/78 in 5 Projekten, echtes Safari 5/5 | – |
| 0.8.0 | 11 / af40863 | M10 | Belohnungen 1:1 aus dem Original, einmal je Aufgabe | 108/108, Vergleich mit Originaldatei | – |
| 0.9.0 | 12 / 5c2be8d | Z (`src/ablauf`), Bau, Pages | Ablaufsteuerung, gebündelte Fassung, Online-Fassung | 10 000 Aufgaben über Z, 194 Oberflächentests, echtes Safari 5/5 + 5/5 | – |
| **1.0.0-rc.1** | 13 | M6 (Formeldarstellung, Platzhalter), Tests, `npm test` | Barrierefreiheit der Formeln (inert + deutscher Vorlesetext), Platzhalter in Originalfarbe; Eingabetests §29 im Trainer (E01–E12), Barrierefreiheitstests (BF01–BF04), Vergleich mit dem Original; behoben: `npm test` lief unter Windows nicht (Strichpunkt) | siehe `02_Phasenbericht_13.md` | reale Telefone (Phase 5) |
| **1.0.0-rc.2** | 13 (Freigabe 2026-12-02) | M2 (`trainer.css` Abschnitt 9), M6 (Platzhalterfarbe) | Kontrast WCAG AA für zwei Hinweistexte und den Platzhalter; ruhige Belohnung bei „Bewegung reduzieren“ | B07, BF05, Regression Oberfläche und gebündelte Fassung | reale Telefone (Phase 5) |
| **1.0.0** | Abnahme 2026-12-02 | – (inhaltlich = 1.0.0-rc.2) | Abnahme durch den Auftraggeber („Ja, jetzt abnehmen“), Markierung `v1.0.0` | wie 1.0.0-rc.2 | abgenommen mit Vermerk: reale Telefone ungeprüft (Phase 5), siehe `06_Abnahme.md` |
| **1.1.0-rc.1** | Baukasten (§24), 2026-12-03 | neuer Ordner `src/baukasten/` (Rechnen, LaTeX-Einlesen, Zufall, Eingabe, Tastatur, Belohnung, Layout); Tastenbelegung des Trainers nach `src/tastatur/belegung.js` | wiederverwendbare Module getrennt vom linearen Trainer, Tastatur mit frei wählbarer Belegung; **keine Verhaltensänderung** für Schüler | AB01–AB04, BK01–BK04 (16/16), volle Regression Lauf 25 (1 588 bestanden, nur bekannte Laborbefunde F07/F08), siehe `14_Baukasten/01_Baukasten.md` | abgenommen als 1.1.0 |
| **1.1.0** | Abnahme 2026-12-03 | – (inhaltlich = 1.1.0-rc.1) | Abnahme durch den Auftraggeber („Ja, abnehmen“), Markierung `v1.1.0` | wie 1.1.0-rc.1 | macOS-Cloud-Lauf mangels Rechner offen, reales Android offen, siehe `14_Baukasten/02_Abnahme_1.1.0.md` |
| **1.2.0-rc.1** | Änderungswünsche des Auftraggebers, 2026-12-04 | Oberfläche (`trainer.js`, `index.html`), M2 (`trainer.css`), M9 (vier Rückmeldetexte) | „umgeformte Gleichung“ statt „neue Gleichung“; Fokusrahmen des Umformungsfelds rundum sichtbar; „✓ gelöst“ entfällt; 𝕃 mit Doppelstrich (MathLive); behoben: Belohnung auf kleinen Bildschirmen außerhalb des Bildes | V01–V06, volle Regression Lauf 29 (1 633 bestanden, nur bekannte Laborbefunde F07/F08), siehe `15_Version-1.2.0/01_Aenderungen.md` | abgenommen als 1.2.0 |
| **1.2.0** | Abnahme 2026-12-04 | – (inhaltlich = 1.2.0-rc.1) | Abnahme durch den Auftraggeber („Ja, abnehmen“), Markierung `v1.2.0` | wie 1.2.0-rc.1 | reale Geräte mit dieser Version nicht erneut geprüft, Bildschirmleser offen, siehe `15_Version-1.2.0/02_Abnahme_1.2.0.md` |
