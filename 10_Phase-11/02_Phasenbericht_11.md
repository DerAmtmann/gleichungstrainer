# Phasenbericht Phase 11 – Belohnungsanimationen

Datum: 2026-11-30 · Windows 11, Node.js 26.13.0, Playwright 1.65.1, MathLive 0.107.1.

Kern, Generator, Schrittprüfung, Abschluss, Design und Tastatur sind unverändert.

## 1. Ergebnis
Die Belohnungssequenz der Referenz ist als eigenständiges Modul M10 übernommen: Figuren, Sterne, Bewegungsabläufe, Zeiten und Zufallsauswahl. Sie erscheint genau einmal je Aufgabe und nur nach vollständig korrektem Abschluss. Bei ∅/ℝ erscheint sie erst nach der richtigen Lösungsmenge. Einzelheiten stehen in `01_Belohnungen.md`.

## 2. Tatsächlich ausgeführte Tests
| Test | Ergebnis |
|---|---|
| `npm run test:belohnung` (BN01–BN10, ohne Browser) | 10/10 bestanden |
| `tests/oberflaeche/belohnung.spec.js` (B01–B06) zusammen mit O01–O09 und L in Chromium, Firefox, WebKit, simuliertem iPhone 14 und simuliertem Pixel 7 | **108/108 bestanden, ohne Wiederholung**, 2 bewusst übersprungen (physische Tastatur auf simulierten Telefonen); Lauf `berichte/lauf-17-oberflaeche-belohnung` |
| Mutationsproben (absichtlich eingebaute Fehler, danach zurückgesetzt) | alle 4 erkannt, siehe unten |
| Regression: Originale 11/11, Design (Original-CSS unverändert), Kern 54/54, Generator 20/20, Schrittprüfung 48/48, Abschluss 21/21 | bestanden |
| Regression Eingabelabor und Schnittstelle (Chromium, Firefox, WebKit) | 302 bestanden, 2 Wiederholungen (WebKit S01 und S18: Zeitüberschreitung unter Parallellast, bekanntes Muster seit Phase 6), Lauf `berichte/lauf-17-regression-labor`. Dieselben WebKit-Tests seriell ohne Wiederholung: **18/18 bestanden** (`berichte/lauf-17-schnittstelle-webkit-seriell`). |

### Was die Tests prüfen
**Ohne Browser (BN01–BN10):**
- Die Figurenliste wird aus dem Quelltext der Referenz gelesen und verglichen.
- Das Markup von `showReward` wird aus der Referenz ausgewertet und für alle sechs Figuren verglichen.
- Die Animationsregeln sind im Original und im übernommenen CSS identisch.
- Auswahl und Randwerte stimmen.
- Gleichverteilung bei 60 000 Ziehungen: Chi² = 7,11, Grenze 20,5 bei α = 0,001.
- Höchstens eine Belohnung je Aufgabe; Verhalten von Ausblenden und Zurücksetzen.
- Das Modul hat keine Importe.

**Im Browser (B01–B06):**
- **B01 – Vergleich mit der ausgeführten Originaldatei:**
  - Das eigene `showReward()` der Referenz wird mit festem Zufallswert aufgerufen.
  - Verglichen werden für alle sechs Figuren je Element 22 berechnete Stilwerte: Maße, Lage, Schrift, Schatten, Animationsname, Dauer, Verlauf, Verzögerung, Wiederholung, Richtung und Füllmodus.
  - Außerdem die laufenden Animationen, das Markup, ARIA-Angaben und die Position direkt unter dem Verlauf.
  - Der Vergleich läuft in jedem Browser und jeder Bildschirmgröße der fünf Projekte, darunter die Handyregeln ≤ 760 px.
- **B02:** keine Belohnung für Zwischenschritte; nach der Lösung genau eine. Erneutes Prüfen (gesperrte Schaltfläche, Enter) löst nichts mehr aus.
- **B03:** Bei 5 = 7 und nach falschem ℝ keine Belohnung, erst nach ∅.
- **B04:** Hinweis „Kürze den Bruch“ ohne Belohnung; gerundete Lösung mit Belohnung.
- **B05:**
  - Neue Aufgabe und Levelwechsel blenden die Belohnung aus und leeren sie.
  - Die nächste Lösung belohnt erneut, mit allen sechs Animationen.
- **B06:** Die Belohnung passt bei 320, 390 und 1366 px auf den Bildschirm, ohne Überbreite.

### Mutationsproben
| eingebauter Fehler | erkannt durch |
|---|---|
| Sperre „einmal je Aufgabe“ entfernt | BN07, BN08 |
| Figur 🏆 durch 🏅 ersetzt | BN01 |
| Sterne im Markup vertauscht (s1 → s2) | B01 |
| Ausblenden bei neuer Aufgabe entfernt | B05 |

### Fehler während der Entwicklung (behoben)
1. Das Modul hatte `Math.random` beim Start einmal fest übernommen. Das Original liest es bei jeder Belohnung neu. B01 hat das gefunden: Die festgelegte Figur erschien nicht. Jetzt wird `Math.random` wie im Original beim Aufruf gelesen.
2. Die Testumgebung der Oberflächentests ist für beide Testdateien nach `tests/oberflaeche/fixture.js` ausgelagert. Es gibt keine inhaltliche Änderung der Phase-10-Tests.

## 3. Nicht getestet / Einschränkungen
- Simulation: iPhone 14 und Pixel 7 sind Emulationen. Reale Telefone sind nicht getestet, Phase 5 bleibt offen.
- Echtes Safari: Im Cloud-Lauf 46363883830 waren alle Jobs erfolgreich, darunter der neue Schritt „Belohnungen“ unter Linux. Der Trainer-Test WT01–WT05 bestand 5/5 in Safari 26.6 (macOS 15.7, Intel) und 5/5 in Safari 27.2 (macOS 26.7, Apple Silicon); der Kerntest bestand jeweils 11/11. Die Belohnung selbst wird im echten Safari nicht eigens verglichen; sie besteht nur aus Original-CSS und Markup. Die iOS-Simulatoren dienen wie bisher nur der Diagnose.
- Bewegungsreduktion („weniger Bewegung“ im System): Das Original hat dafür keine Regel, deshalb wurde keine ergänzt. Zur Prüfung in Phase 13 (Barrierefreiheit) vorgemerkt.
- Beobachtung aus den Bildschirmfotos, nicht aus dieser Phase: Bei 390 px rutscht das ✓ hinter der ersten Verlaufsgleichung in eine eigene Zeile. Das liegt am Verlaufsraster aus Phase 10 und wird in Phase 12 geprüft.

## 4. Gate
Phase 11 ist technisch abgeschlossen. Nächste wesentliche Phase ist **Phase 12 Zusammenführung** (alle Module im vollständigen Trainer, modulübergreifendes Zusammenspiel, gebündelte Nutzungsdatei bzw. Online-Version). Sie beginnt nur nach ausdrücklicher Freigabe.
