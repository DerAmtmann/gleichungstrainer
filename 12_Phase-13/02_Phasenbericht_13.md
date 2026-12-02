# Phasenbericht Phase 13 – Abschließende Qualitätssicherung

Datum: 2026-12-02 · Version 1.0.0-rc.1 · Windows 11, Node.js 26.13.0, Playwright 1.65.1, MathLive 0.107.1, esbuild 0.28.2, axe-core 4.14.1.

## 1. Ergebnis
Alle Abnahmekriterien aus §31 sind geprüft (`01_Abnahmematrix.md`).
- Mathematische, gestalterische und architektonische Kriterien: **erfüllt**.
- Technische Kriterien: in allen verfügbaren Umgebungen **erfüllt**. Dazu gehören:
  - Chromium, Firefox und WebKit;
  - echtes Edge und Chrome unter Windows;
  - echtes Safari auf zwei Macs;
  - emuliertes iPhone und Pixel sowie der Android-Emulator.
- **Offen** bleibt nur der Nachweis auf **realen Telefonen und Tablets** (Phase 5). Dazu kommen zwei Gestaltungsfragen zur Barrierefreiheit, die der Auftraggeber entscheidet (`03_Barrierefreiheit.md`).

## 2. Änderungen in Phase 13
| Bereich | Änderung | Grund |
|---|---|---|
| M6 Formeldarstellung | Statische Formeln sind nicht mehr bedienbar (`inert`) und tragen einen deutschen Vorlesetext | axe-Befund: je Formel ein unbeschriftetes Eingabefeld für Bildschirmleser. Bildvergleich: 0 abweichende Pixel |
| M6 Platzhalter | Farbe #888 und Serifenschrift wie im Original | Gestaltungsabweichung entdeckt: MathLive stellte heller dar (#bdbdbd) |
| `npm test` | plattformunabhängig (`tools/browsertests.mjs`) | Der Gesamtbefehl brach unter Windows ab (Strichpunkt); in der Cloud (Linux) war er nicht betroffen |
| Tests | `tests/oberflaeche/eingabe.spec.js` (E01–E12), `barrierefreiheit.spec.js` (BF01–BF04), `tests/barrierefreiheit/sprechtext.test.mjs`, `tools/vergleich-original.mjs` | §27, §29, Barrierefreiheit |
| Werkzeuge | @axe-core/playwright 4.14.0 (Entwicklungsabhängigkeit, gepinnt) | automatische Prüfung auf Barrierefreiheit |

Mathematischer Kern, Generator, Schrittprüfung, Abschluss, Belohnungen und Ablaufsteuerung sind **unverändert**.

## 3. Tatsächlich ausgeführte Tests
| Test | Ergebnis |
|---|---|
| **Vollständige Regression** `npm test`: alle Node-Testsätze, dann alle 30 Playwright-Projekte (Labor mit drei MathLive-Versionen, Schnittstelle, Oberfläche, gebündelte Fassung, echtes Edge und Chrome, Pixel-7-Emulation), Lauf `berichte/lauf-19-gesamt` | Node: Originale 11/11, Design, Kern 54, Generator 20, Schrittprüfung 48, Abschluss 21, Belohnung 10, Ablauf 9, Vorlesetexte 2 – alle bestanden. Playwright: **1 549 bestanden**, 5 erst bei Wiederholung, 7 fehlgeschlagen, 32 bewusst übersprungen, siehe unten |
| Die 7 Fehlschläge | **alle bekannte Befunde aus Phase 4.2**, kein neuer Fehler: F07/F08 in den Frühwarnprojekten für die **nicht gewählte** MathLive-Version 0.111.4 (Fokusregression ab 0.108) und F07/F08 in der Pixel-7-Emulation (Eingabe 0 ms nach einem Tipp). Dazu kommt BF03 in Firefox; das war ein Testfehler und ist behoben (siehe unten). |
| Die 5 Wiederholungen | Zeitüberschreitungen unter Volllast (WebKit, simuliertes iPhone), bekanntes Muster |
| BF03 nach der Korrektur, je dreimal in Chromium, Firefox, WebKit und gebündelt Firefox | **12/12 bestanden** (`berichte/lauf-19-bf03-wiederholung`) |
| Eingabetests E01–E12 in 5 Projekten | bestanden. Die Tipp-Tests (E02, E05, E07) im simulierten iPhone/Pixel und gebündelt wurden dreifach wiederholt: 27/27 bestanden |
| Barrierefreiheit BF01–BF04 in 5 Projekten | bestanden; bekannte Abweichungen einzeln benannt (`03_Barrierefreiheit.md`) |
| Vergleich mit dem Original, 19 Fälle, und Selbsttests des Originals | `berichte/vergleich-original/VERGLEICH.md`; Auswertung in `05_Referenz_kritisch.md` |
| Sicherheitsprüfung des Repositorys (alle versionierten Dateien und die gesamte Git-Historie) auf Zugangsschlüssel, Token, private Schlüssel, Passwörter, 12-stellige Kontonummern, E-Mail-Adressen | **keine Funde**. Die Autorenangabe der Commits ist neutral („Gleichungstrainer-Entwicklung“). |

### Befunde und Behebungen in dieser Phase
1. **Barrierefreiheit der Formeln:** behoben, siehe oben.
2. **Platzhalterfarbe** wich vom Original ab: behoben.
3. **`npm test` unter Windows:** behoben.
4. **Testfehler, nicht Trainer:**
   - E05 im simulierten iPhone: Positionen wurden zu früh nach der Tasteneingabe gelesen, vor dem neuen Layout.
   - BF03: Die nächste Taste wurde zu früh fokussiert; nach jeder virtuellen Taste kehrt der Fokus gewollt ins Feld zurück.
   - Kurzform `\frac73` von MathLive als gleichwertig zugelassen.
   - Tab-Reihenfolge las Knopfkennungen statt Namen.

   Alle korrigiert und wiederholt bestanden.
5. Zwei Hilfsskripte schlugen zunächst fehl, weil das Bash-Werkzeug doppelte Backslashes verkürzt. Das betraf nur die Testumgebung.

### Messung: Sichtbarkeit des Eingabefeldes auf Telefonen (§29)
Vom Gleichungsfeld bis zur untersten Taste sind es 626 px, im Trainer genauso wie im Original.
- Auf Telefonen mit mindestens 640 px nutzbarer Höhe passen Feld und ganze Tastatur gleichzeitig ins Bild: 320×640, iPhone 14 (664), Pixel 7 (839).
- Auf sehr kleinen Geräten (iPhone SE, 568 px) muss man beim Wechsel zwischen den oberen und unteren Tastenreihen etwas scrollen. Das gilt im Original genauso; das Design wurde deshalb nicht verändert.

## 4. Nicht getestet / Einschränkungen
- **Reale Telefone und Tablets** (iOS Safari, Android Chrome), **Bildschirmleser** (VoiceOver, TalkBack, NVDA) und echte Touch-Bedienung sind nicht getestet. Grund: Device Farm ist im AWS-Konto weiter gesperrt (Support-Fall offen); andere Anbieter hat der Auftraggeber abgelehnt bzw. sie sind kostenpflichtig. Die Online-Adresse ist für solche Tests vorbereitet.
- Offene Befunde aus Phase 4.2, nur auf realen Geräten klärbar:
  - Eingabe in den ersten Millisekunden nach einem Tipp (Android-Emulation);
  - Android mit Hardwaretastatur.
- MathLive gibt die Feldbeschriftung nicht an sein internes Element weiter. Das liegt in der Bibliothek.
- Gemischte Zahl (2½): weiterhin vorläufig als unvollständige Eingabe (E03) abgelehnt, entsprechend der neuesten Tastaturvorgabe ohne Taste dafür.

## 5. Gate
Phase 13 ist technisch abgeschlossen, sobald der Cloud-Lauf bestätigt ist (Nachtrag unten).

Zur Abnahme braucht es:
1. **Entscheidung:** Barrierefreiheits-Anpassungen (Kontrast, ruhigere Belohnung bei „Bewegung reduzieren“) übernehmen oder Originalgestaltung behalten.
2. **Abnahme** als 1.0.0, entweder jetzt mit der dokumentierten Einschränkung „reale Telefone ungeprüft“ oder nach Phase 5.

## Nachtrag: Cloud-Läufe und Veröffentlichung (2026-12-02)
**Erster Lauf (46936424950):**
- Windows (echtes Edge und Chrome), Safari (Intel und Apple Silicon) und alle Node-Testsätze bestanden.
- Der Playwright-Schritt unter Linux schlug fehl. Welcher Test betroffen war, ist ohne Anmeldung nicht lesbar; Logs und Artefakte erfordern ein GitHub-Login, und Zugangsdaten werden dafür bewusst nicht verwendet.
- Abhilfe: Neuer CI-Schritt `tools/ci-playwright-annotation.mjs`. Er meldet fehlgeschlagene und wiederholte Playwright-Tests künftig als öffentlich lesbare Annotationen.

**Zweiter Lauf (46948161593)** mit unverändertem Trainer:

| Prüfung | Ergebnis |
|---|---|
| Linux, Playwright | **532 bestanden, 0 fehlgeschlagen, 0 wiederholt**, 2 übersprungen |
| Linux, Node-Testsätze | alle bestanden |
| Windows | echtes Edge und Chrome bestanden |
| Echtes Safari 26.6 (macOS 15.7, Intel) | Labor 11/11, Trainer 5/5, gebündelter Trainer 5/5 |
| Apple-Silicon-Mac (macos-latest) | **abgebrochen** nach 15 Minuten ohne ausgeführten Schritt (bekannte Kapazitätsengpässe dieser Runner). Zuletzt bestanden im Lauf zu Phase 12 (Safari 27.2: 11/11, 5/5, 5/5). Der nächste wöchentliche Lauf (montags) prüft ihn automatisch erneut. |

Die iOS-Simulatoren dienen wie bisher nur der Diagnose.

Die einmalige Linux-Abweichung im ersten Lauf ist damit nicht reproduziert. Ihre Ursache bleibt unbekannt; künftige Fälle werden durch die neuen Annotationen sichtbar.

**Veröffentlichung:**
- Pages-Lauf erfolgreich.
- Die Online-Fassung https://deramtmann.github.io/gleichungstrainer/ enthält die Phase-13-Änderungen.
- Trainer-Test im echten Edge 158 gegen die Online-Adresse: **5/5 bestanden**.

## Nachtrag: Barrierefreiheits-Anpassungen (1.0.0-rc.2, Freigabe „Ja, umsetzen“, 2026-12-02)
Der Auftraggeber hat beide offenen Punkte freigegeben. Umsetzung und Nachweise stehen in `03_Barrierefreiheit.md`:
- **Kontrast:** #616161 für zwei Hinweistexte, #757575 für den Platzhalter. BF05 prüft den Standardhintergrund und alle sechs wählbaren Hintergründe ohne Befund.
- **Belohnung bei „Bewegung reduzieren“:** nach der Einblendung ruhig (B07). Ohne diese Einstellung bleibt sie unverändert; B01 vergleicht weiter mit der Originaldatei.
- **Befund im Test:** Der zunächst vorgeschlagene Grauton #6b6b6b reichte auf dem voreingestellten Seitenhintergrund nicht (4,33 : 1); deshalb #616161.
- **Gegenproben:** Die Rücknahme der Bewegungsregel bzw. der Textfarbe wird erkannt.

Lokale Regression: Oberfläche und gebündelte Fassung in 9 Projekten, **336 bestanden, 0 fehlgeschlagen, 0 Wiederholungen**, 24 bewusst übersprungen (`berichte/lauf-20-oberflaeche-rc2`); Original-CSS unverändert. Cloud-Lauf folgt unten.

**Cloud-Lauf zu 1.0.0-rc.2 (46958161933):**

| Prüfung | Ergebnis |
|---|---|
| Linux, Playwright | **544 bestanden, 0 fehlgeschlagen, 0 wiederholt** |
| Linux, alle Node-Testsätze | bestanden |
| Windows | echtes Edge und Chrome bestanden |
| Echtes Safari 26.6 (Intel) | 11/11, Trainer 5/5, gebündelt 5/5 |
| Apple-Silicon-Mac | wieder **abgebrochen**; der Auftrag erhielt binnen 15 Minuten keinen Rechner (kein Rechnername, 0 Schritte ausgeführt). Kein Testergebnis; zuletzt bestanden zu Phase 12. Erneut im wöchentlichen Lauf. |

**Online:** Pages erfolgreich. Die Online-Fassung enthält die neuen Farben. Der Trainer-Test im echten Edge gegen die Online-Adresse bestand **5/5**.

## Abnahme
Vom Auftraggeber am 2026-12-02 als **Version 1.0.0** abgenommen („Ja, jetzt abnehmen“), mit dem Vermerk „reale Telefone ungeprüft“. Abnahmeprotokoll: `06_Abnahme.md`. Phase 5 bleibt offen.
