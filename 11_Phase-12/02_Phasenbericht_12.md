# Phasenbericht Phase 12 – Zusammenführung

Datum: 2026-11-30 · Windows 11, Node.js 26.13.0, Playwright 1.65.1, MathLive 0.107.1, esbuild 0.28.2.

Mathematischer Kern, Generator, Schrittprüfung, Abschluss, Rückmeldetexte, Belohnungsmodul und Design sind unverändert.

## 1. Ergebnis
- **Ablaufsteuerung:** Alle Module laufen über die zentrale Ablaufsteuerung Z.
- **Zusammengeführte Fassung:** Der Trainer liegt als zusammengeführte HTML-Fassung vor (`npm run baue`).
- **Online-Fassung:** Er wird automatisch geprüft und auf GitHub Pages veröffentlicht.

Einzelheiten stehen in `01_Zusammenfuehrung.md`.

## 2. Tatsächlich ausgeführte Tests
| Test | Ergebnis |
|---|---|
| `npm run test:ablauf`: 10 000 Generatoraufgaben (2 000 je Level) vollständig über die Ablaufsteuerung gelöst, siehe unten | **9/9 bestanden** |
| Oberflächentests O, B, L gegen die Entwicklungsfassung (5 Projekte) und die gebündelte Fassung (4 Projekte: Chromium, Firefox, WebKit, simuliertes iPhone 14) | **194 bestanden, 1 Wiederholung, 3 bewusst übersprungen** (physische Tastatur auf simulierten Telefonen), Lauf `berichte/lauf-18-oberflaeche-gebuendelt`. Die Wiederholung: B01 im simulierten iPhone unter Volllast über 120 s. Seriell dreifach in beiden Fassungen ohne Wiederholung **6/6 bestanden**, je etwa 15 s (`berichte/lauf-18-b01-seriell`). |
| Gebündelte Fassung: lädt nur aus dem eigenen Verzeichnis (jede Anfrage jedes Tests geprüft) | bestanden |
| Online-Fassung lokal unter dem Unterpfad `/gleichungstrainer/` (wie GitHub Pages) im echten Edge 158 | Trainer WT01–WT05 5/5, Labor 11/11 |
| Mutationsproben, siehe unten | alle 5 erkannt |
| Regression: Originale 11/11, Design, Kern 54/54, Generator 20/20, Schrittprüfung 48/48, Abschluss 21/21, Belohnung 10/10 | bestanden |
| Regression Eingabelabor und Schnittstelle (Chromium, Firefox, WebKit) | **304 bestanden, ohne Wiederholung**, 2 übersprungen, Lauf `berichte/lauf-18-regression-labor` |

### Was der Zusammenspieltest prüft (10 000 Aufgaben)
**Lösungswege:**
- Die Wege werden mit der unabhängigen Bruchrechnung aus `tests/strategie/referenz.mjs` gebaut: T (Normalform) → Variable rechts weg → Konstante links weg → teilen.
- Bei Sonderfällen wird die Lösungsmenge eingegeben, in der Hälfte der Fälle zuerst falsch.
- Verteilung: 9 008 eindeutig lösbar, 558 unlösbar, 434 allgemeingültig.
- Insgesamt 72 223 Ereignisse, darunter 5 249 absichtliche Fehlversuche.

**Bei jedem Ereignis:**
- Eingangszustand unverändert, Ergebnis eingefroren.
- Höchstens ein Belohnungseffekt, nur beim Abschluss, mit der richtigen Aufgaben-Nummer, nie zweimal je Aufgabe.
- Fehlversuche ändern weder Verlauf noch Phase; die Eingaben bleiben zur Korrektur stehen.

**Bei jeder Aufgabe:**
- Belohnung genau einmal.
- Lösung gleich der Referenzlösung.
- Weiteres Prüfen nach dem Abschluss und veraltete Ereignisse bewirken nichts.

**Zusätzlich:**
- Doppelklick auf „Schritt prüfen“.
- Levelwechsel mitten in einer gelösten Aufgabe.
- Ungültige Level und Ereignisse.
- Z enthält keine Mathematik und keinen DOM-Zugriff.

### Mutationsproben (absichtlich eingebaute Fehler, danach zurückgesetzt)
| eingebauter Fehler | erkannt durch |
|---|---|
| Prüfung der Aufgaben-Nummer entfernt | Test „veraltete Ereignisse“ |
| Belohnungsstatus bei neuer Aufgabe nicht zurückgesetzt | Level-Tests (alle) |
| Sperre nach dem Abschluss entfernt | Level-Tests |
| falsche Aufgaben-Nummer an M10 übergeben | Level-Tests |
| gebündelte Seite ohne relativen MathLive-Pfad | gebündelte Oberflächentests |

### Fehler während der Entwicklung
1. Im neuen Zusammenspieltest wurde die Lösung falsch verglichen (Testfehler, nicht Trainer); korrigiert.
2. Eine lokale Prüfung der Online-Fassung schlug zunächst fehl, weil Git Bash unter Windows den Pfad `/gleichungstrainer` umschrieb. Danach blockierte ein liegengebliebener Server den Anschluss. Beides betraf nur die lokale Testumgebung; die Wiederholung bestand 5/5 und 11/11.

## 3. Nicht getestet / Einschränkungen
- Simulation: iPhone 14 und Pixel 7 sind Emulationen. Reale Telefone sind nicht getestet, Phase 5 bleibt offen. Die Online-Adresse erleichtert diese Tests, sobald Gerätezugang besteht.
- Die gebündelte Fassung läuft in echtem Safari erst mit dem Cloud-Lauf zu dieser Phase (neuer Schritt „Gebündelter Trainer in Safari“).
- Gemischte Zahl weiterhin vorläufig E03.
- Barrierefreiheit (Bildschirmleser, Bewegungsreduktion) folgt in Phase 13.

## 4. Gate
Phase 12 ist technisch abgeschlossen, sobald der Cloud-Lauf und die Veröffentlichung bestätigt sind (Nachtrag unten). Nächste wesentliche Phase ist **Phase 13 Abschließende Qualitätssicherung**, nur nach ausdrücklicher Freigabe.

## Nachtrag: Cloud-Lauf und Veröffentlichung (2026-11-30)
**Browsertests (Lauf 46373508139):** alle Jobs erfolgreich.

| Prüfung | Ergebnis |
|---|---|
| Linux (Kern bis Ablaufsteuerung) | 54, 20, 48, 21, 10 und 9 Tests bestanden |
| Linux, Playwright | Entwicklungs- und gebündelte Fassung in Chromium, Firefox und WebKit |
| Windows | echtes Edge und Chrome |
| Echtes Safari 26.6 (macOS 15.7, Intel) | Labor 11/11, Trainer 5/5, **gebündelter Trainer 5/5** |
| Echtes Safari 27.2 (macOS 26.7, Apple Silicon) | Labor 11/11, Trainer 5/5, **gebündelter Trainer 5/5** |

Die iOS-Simulatoren dienen wie bisher nur der Diagnose; ferngesteuerte Tipps wirken dort nicht.

**Pages (Lauf 46373508119):** Prüfung unter `/gleichungstrainer/` in Chrome 158 (Linux) bestanden, danach veröffentlicht.

**Prüfung der veröffentlichten Seite https://deramtmann.github.io/gleichungstrainer/:**
- MathLive 0.107.1 und alle Schriften kommen ausschließlich von dieser Adresse.
- 27 Tasten vorhanden, eine Level-1-Aufgabe wurde erzeugt.
- `tests/webdriver/trainer.test.mjs` gegen die veröffentlichte Adresse (`BASIS_URL`) im echten Edge 158: **5/5 bestanden**.

Ein eigener Schnelltest per Skript schlug zunächst fehl, weil er den Fokus künstlich setzte (`focus()` statt Klick); die Tasten landeten dadurch im falschen Feld. Das ist eine Grenze dieses Behelfs, kein Trainerbefund. Mit echten Klicks (WebDriver) bestand derselbe Ablauf. Phase 12 ist damit abgeschlossen.
