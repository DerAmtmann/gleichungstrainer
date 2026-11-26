# Qualitätssicherung und Entwicklungsplan

## Verbindliche QA-Regeln
QS-01 KI verantwortet technische QA; QS-02 keine Gerätebereitstellung durch Auftraggeber; QS-03 keine manuellen technischen Tests durch Auftraggeber; QS-04 weitestgehend automatisierte Browser-/Gerätetests; QS-05 externe Dienste nach Freigabe; QS-06 tatsächliches Testprotokoll je Version; QS-07 Fehler beheben und erneut testen; QS-08 nicht ausgeführte Tests nie als bestanden ausweisen; QS-09 Phase erst nach Pflichtprüfungen und Freigabe abschließen.

## Phasen und Gates
| Phase | Aufgabe | Stand / Abnahme |
|---|---|---|
| 1 | Bestandsaufnahme | konzeptionell abgeschlossen, historische Tests nicht erneut verifiziert |
| 2 | Konsolidiertes Pflichtenheft und Fehlerkatalog | konzeptionell bearbeitet, spätere Nutzeränderungen eingearbeitet |
| 3 | Softwarearchitektur | Entwurf erstellt; Nutzer beauftragte Phase 4 |
| 4.1 | MathLive-Eingabelabor | ML-0.1.0 vorhanden, nur historische Syntaxprüfung |
| 4.2 | Testinfrastruktur | START: lokale Installation, Server, Browser-Engines, Smoke-Test |
| 4.3 | Externe Test-API | Zugang, reale Geräte, Netzwerk-Tunnel und Fähigkeiten nachweisen |
| 4.4 | Automatisierte Eingabetests | Testfälle ausführen, Ergebnisse sichern |
| 4.5 | Browser- und Gerätetests | Matrix tatsächlich ausführen |
| 4.6 | Korrekturen/Regression | alle Pflichtprüfungen bestehen |
| 5 | Technische Abnahme Eingabe | dokumentierter Nachweis, ausdrückliche Nutzerfreigabe vor Phase 6 |
| 6 | Mathematischer Kern | exakte Rationale, AST, Parser, drei Lösungstypen, Tests |
| 7 | Generator | 10.000 je Level mindestens, unabhängige Struktur-/Lösungsprüfung, Statistik |
| 8 | Lösungsstrategie/Fehlerdiagnose | produktiver Validator, freie Wege, Fehlerkatalog, Regression |
| 9 | Lösungsabschluss | isolierte Variable, Brüche, Rundung, Sonderfälle und L |
| 10 | Design/Tastatur | Originalvergleich, responsive Integration, Eingaberegression |
| 11 | Belohnungen | Originalanimationen, exakt einmal pro Aufgabe |
| 12 | Zusammenführung | vollständiger Trainer, End-to-End, modulare Quellen und Nutzungsdatei |
| 13 | Endabnahme | alle fachlichen, technischen, gestalterischen und architektonischen Kriterien aus Original §31 |

Jede wesentliche Phase endet mit Dateien, Änderungsprotokoll, Testnachweis, bekannten Einschränkungen und ausdrücklicher Freigabe. ML-0.1.0 Eingabelabor; ML-0.2.0 freigegebene Eingabe; ML-0.3.0 Kern; ML-0.4.0 Generator; ML-0.5.0 Strategie; ML-0.6.0 Abschluss; ML-0.7.0 Design; ML-0.8.0 Belohnung; ML-0.9.0 Integration; ML-1.0.0 Endabnahme (Versionsvorschlag).

## Infrastruktur
Node.js LTS, npm lockfile, MathLive lokal installiert und exakt gepinnt, HTTP-Server, Playwright (Chromium, Firefox, WebKit), Vitest oder Node-Test-Runner, Git. GitHub Actions optional für reproduzierbare CI. BrowserStack Automate oder Alternative; reale mobile Browser ggf. über Appium/Selenium statt Playwright, abhängig vom tatsächlich unterstützten Anbieter. Vor Nutzung Kosten und konkrete Plattformen prüfen. Kein Anspruch, dass ein bestimmter Tarif alle Geräte abdeckt. Teste lokale App über sicheren Anbieter-Tunnel oder freigegebene Testbereitstellung. Secrets über Umgebungsvariablen; keine Zugangsdaten im ZIP. Bei Blocker lokal weiterarbeiten, aber Realgeräte-Gate nicht umgehen. Keine manuelle QA an Auftraggeber delegieren.

## Vorgeschlagene Matrix (tatsächliche Verfügbarkeit nachweisen)
Windows 11 Chrome, Edge, Firefox, Edge Tablet-Viewport; macOS Safari, Chrome, zusätzlich Firefox gemäß ursprünglichem Ziel; iPhone Safari/Chrome; iPad Safari/Chrome; Android Smartphone Chrome/Samsung Internet/Firefox; Android Tablet Chrome. Die frühere 13er-Matrix war ein Vorschlag, hier um ursprünglich gewünschte Firefox-Konfigurationen ergänzt. Desktop-Viewport ist kein physisches Tablet. WebKit auf Linux ist nicht Safari auf iOS/macOS. Browsername, Engine, OS, Version, Gerät, real/emuliert, Datum und Anbieter pro Lauf erfassen. Hoch-/Querformat, kleine und große Viewports; keine falschen Gleichsetzungen. Nicht verfügbare Kombinationen als Blocker/Abweichung dokumentieren und Freigabe einholen.

## Eingabeabnahme Phase 4/5
- Alle 27 Tasten einzeln und in Kombination: Ziffern, +−·÷, Komma, x/y/z, =, Klammern, T, ℝ, ⚡→∅, 🔙, Bruch, Wurzel. Keine gemischte-Zahl-Taste. Doppelt breites =. Prüfe tatsächliches LaTeX und sichtbare Ausgabe.
- Bruch einfügen, Zähler/Nenner bearbeiten, zwischen beiden wechseln, Struktur verlassen, verschachtelte Brüche, negative Brüche, Auswahl in Bruch/Wurzel; Wurzel einfügen/bearbeiten/verlassen, Potenzen physisch eingeben.
- Cursor Anfang/Ende/Mitte, Pfeile, Touchpositionierung, Auswahl, Rücktaste einzelner Zeichen und Strukturen, wiederholtes Löschen, leeres Feld, Entf. Keine eigene Cursorlogik.
- Fokuswechsel A/B/C/D, virtuelle Tasten behalten Ziel und Cursor, physische Eingabe, Wechsel beider Eingabearten, QWERTZ, Tab/Enter, keine unbeabsichtigte native Tastatur; später nach Fehler, akzeptiertem Schritt, Levelwechsel erneut testen.
- Testausdrücke 3x−7=2x+5; (2x+3)/5 als Bruch; −7/3; 2,5x−1,75; −3(2x−5); (2x−3)+(4x+7); x³−4x²+7; (x³−2x)/(x²+1); verschachtelter Bruch; Wurzel; ∅ und ℝ. Prüfe auch echte Tastendrücke statt ausschließlich setValue.
- Responsive: kleine Smartphones, Tablets hoch/quer, Desktop/Notebook, Resize, lange Ausdrücke, sichtbares aktives Feld, kein unbeabsichtigtes horizontales Scrollen der Seite, Touchziele, Tastatur ein/aus.
- Diagnose: tatsächliche Version, aktives Feld, LaTeX, Ereignisse, Laden/Leeren/Kopieren, verständlicher Ladefehler. Browserkonsole und Netzwerkfehler erfassen. Teste Ladeausfall kontrolliert.
- Screenshots und DOM/LaTeX-Assertions kombinieren; keine Tests, die nur auf Klick ohne Ergebnisprüfung beruhen. Reale Touch-/Fokusinteraktion über Anbieter testen. Bei nicht automatisierbaren Eigenschaften Einschränkung offenlegen.

## Mathematische QA und Statistik
Original §§27–29 vollständig umsetzen. Rationale positive/negative/Null, Brüche gekürzt/ungekürzt, Dezimalzahlen, Rundung inkl. negativer Halbwerte, Klammerarten und Vorzeichen, Termzusammenfassung, alle Lösungstypen, Nulloperationen, variable Nenner, fremde Variablen, Nichtlinearität, falsche Operation trotz gleicher Lösung, T, Abschluss. Teste korrekte und falsche Eingaben. Unabhängige Referenzprüfung und reproduzierbare Seeds; keine Selbstbestätigung durch dieselbe Generatorfunktion. Mindestens 50.000 Aufgaben insgesamt (10.000 je Level), jede Aufgabe prüfen. Statistische Toleranzen vorab definieren (z.B. begründete Konfidenzgrenzen, Mehrfachtests berücksichtigen); 90/5/5 pro Level, 40/30/20/10 je Klammerlevel, Variablen, Lösungsvorzeichen/-format, Klammerposition/-faktor/-vorzeichen, Summandenreihenfolge, Seitenwechsel, optionale Struktur, Retry-Rate und Laufzeit. Keine zusätzliche feste Verteilung eindeutiger Lösungsformate. Regressionen aus Bestandsaufnahme und Fehlerkatalog verpflichtend. Frühere vorgeschlagene Testanzahlen (100 Tastatur, 200 MathLive, 100 Fokus, 200 Brüche, 30 Viewports, 100.000 Generator, 10.000 Schritte, 1.000 Diagnose, 500 Abschluss, 50 Belohnung) sind unverbindliche Zielgrößen; Abdeckung wichtiger als Anzahl.

## Berichtsvorlage je Lauf
Version/Commit; Datum; Umgebung/Abhängigkeiten; exakte Befehle; Test-ID und Erwartung; tatsächliches Ergebnis; PASS/FAIL/BLOCKED/NOT RUN; Anzahl bestanden/fehlgeschlagen/übersprungen; Seeds; Logs/Screenshots/Trace; reale oder simulierte Geräte; Fehlerursache; Korrektur; erneuter Lauf; verbleibende Einschränkungen; Gate-Entscheidung. Rohberichte und reproduzierbare Tests speichern. Keine Erfolgsmeldung ohne Ausführung. Bei Fehler erst reproduzierbaren Test ergänzen, gezielt korrigieren, gesamten relevanten Regressionssatz erneut ausführen.
