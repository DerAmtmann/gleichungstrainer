# Bestandsaufnahme und Architektur (rekonstruierter Stand Phase 1–3)

## Phase 1 – Befunde
Referenz P78/B201 ist gestalterisch und didaktisch wertvoll, aber mathematische Eingabe, DOM, Cursor, Löschung und globaler Zustand sind eng gekoppelt. Keine Übernahme des eigenen Editors. Generatorprinzip, freie Lösungswege, Design und Belohnungen bewahren; Mathematik und Editor neu modularisieren. Frühere Analyse berichtete Node-Extraktionstests mit 50.000 Aufgaben (10.000 je Level), 50.000 Schrittprüfungen und 100.000 Lösungsprüfungen ohne Fehler in vorhandenen Selbsttests; gezielte Gegenbeispiele fanden dennoch Defekte. Diese Zahlen sind historische Chatangaben, keine mitgelieferten Rohprotokolle, nicht erneut verifiziert. Reproduzieren, nicht als Abnahme zählen.

| Befund | Regression |
|---|---|
| Tokenizer prüft nur erstes Variablenvorkommen, ersetzt alle x/y/z | x+y=4 in x-Aufgabe ablehnen |
| Math.round bei negativen Halbwerten | −0,125 auf zwei Stellen → −0,13 (übliche schulische Rundung) |
| Rundungs-Schlupfloch bei T | 3x=1, T, x=0,33 ablehnen |
| Test-API und produktive T-Prüfung divergieren | Einheitlicher produktiver Validator, T 3(x+2)=9 → 3x+6=9 akzeptieren |
| solvedValue akzeptiert unsimplifizierte Endform | x=2+3 und 2x−x=5 nicht abschließen |
| Bruchregex übersieht komplexe Strukturen | AST statt Regex, x=4/6 noch nicht fertig |
| Gerundetes Ergebnis als exakte Gleichheit dargestellt | intern 2/3 behalten, x≈0,67 anzeigen |
| Mehrere divergierende Validierungswege | gemeinsame produktive Prüffunktion |

## Module und Schnittstellen
| Modul | Verantwortung / Schnittstelle |
|---|---|
| M1 config.js | getLevelConfig(level), Zahlenbereiche, Wahrscheinlichkeiten, technische Limits |
| M2 design.css / Layout | reine Darstellung aus Zustand, keine Mathematik |
| M3 generator.js | generateTask(level,rng), konstruktiv, unabhängiger Validator |
| M4 mathematik.js | parseEquation(latex,variable), analyzeEquation(eq), AST und exakte affine Normalform |
| M5 loesungsstrategie.js | validateStep(context), diagnoseError(context), Operation und Folgeschritt prüfen |
| M6 mathlive-eingabe.js | createField, getLatex, setLatex, insertLatex, executeCommand, focus, clear, setReadOnly, renderStatic, destroy; eigene Adaptermethoden, keine behaupteten MathLive-APIs |
| M7 tastatur.js | handleKey(keyId), deklarative Tasten, Fokusmanager |
| M8 loesungsabschluss.js | checkCompletion(context), Endform, Rundung, Lösungsmenge |
| M9 feedback.js | getFeedback(code), zentraler Katalog |
| M10 belohnungen.js | showReward(taskId), hideReward, resetReward, Originalanimationen |
| Z trainer.js | dispatch(event), zentraler Zustand, koordiniert Module |

ES-Module, Node.js, Git, Playwright, Vitest als technische Vorschläge. Keine zyklischen Abhängigkeiten. M4 unabhängig von DOM/MathLive; M3/M5/M8 verwenden M4 und Konfiguration; M7 nur Adapter und Tastenkonfiguration; M2 Darstellung und Adapter; M9 und M10 eigenständig. Z orchestriert. Modulare Entwicklungsdateien erhalten, automatisiert gebündelte HTML-Nutzungsdatei angestrebt, online genügt. Keine unnötigen Frameworks.

## Mathematik und Datenfluss
LaTeX → kontrollierte Tokenisierung → struktureller AST (Klammern, Brüche, Vorzeichen, Summanden bleiben sichtbar) → exakte affine Normalform a*x+b. Kein eval. BigInt-Rationale {numerator,denominator}, gekürzt, Nenner positiv; JSON als Dezimalstrings. add/subtract/multiply/divide/negate/equals/compare/gcd/normalize/round/fromDecimal. Technische Ressourcenlimits für Eingaben, nicht mit Generatorgrenzen verwechseln. Prüfe MathLive-LaTeX-Varianten, implizite Multiplikation, Dezimalkomma und Platzhalter. Wurzeln/Potenzen im Eingabelabor möglich, nicht als lineare Fachaufgaben.

Aufgabe {id,level,variable,equationLatex,solution:{type,numerator,denominator},metadata:{bracketCount,bracketTypes,seed}}. Generator wählt Lösungstyp und Struktur zuerst; eindeutige Lösung s mittels d=(a−c)s+b konstruieren; Sonderfälle gleiche Koeffizienten. Bei Klammeraufgaben sichtbare Struktur gezielt konstruieren; gewählte Kategorien bei Retry nicht still ändern. Beispiel 7x+5=4x+7 → 2/3; 3(2x−4)+5x+5=4x+7 → 2.

Schrittprüfung: alte Gleichung, Operation, neue Gleichung. Addition u*x+v ergibt (a+u)x+b+v=(c+u)x+d+v; Multiplikation/Division skalieren beide Seiten. T erhält beide Seitenwerte, echte strukturelle Veränderung. Vergleich auch mit erlaubtem Seitenwechsel. Fehlerdiagnose erst nach Ablehnung; keine falsche Ablehnung durch Heuristik. Rundung als eng begrenzte Ausnahme vor endgültiger Ablehnung prüfen; kein pauschales Epsilon. Exakter Wert und angezeigte Approximation getrennt speichern. M8 prüft sichtbare Endform, nicht nur Normalform. Korrekt aber ungekürzt ist Hinweis, kein Abschluss. Keine Belohnung für Zwischenschritt.

Prüfergebnis {accepted,completed,feedback:{code,type},diagnostic:{category,confidence},nextEquation} plus expliziter Abschlusszustand und exakte Daten. Confidence eindeutig/strukturell/mehrdeutig. Fehlerdiagnose nie als Ersatz mathematischer Prüfung. Bei Mehrdeutigkeit allgemeine Meldung.

Zustände INITIALIZING → GENERATING → EDITING_STEP → VALIDATING → ACCEPTED → EDITING_STEP oder AWAITING_SOLUTION_SET oder SOLVED. Fehler zurück zum Eingabestatus, Entwurf bleibt korrigierbar; akzeptierte Historie unverändert. Zustand {phase,level,taskId,variable,originalEquation,currentEquation,steps,solution,activeField,feedbackCode,rewardShown}. Doppelklick und asynchrone Ereignisse gegen veraltete taskId absichern. Belohnung höchstens einmal. Levelwechsel startet neuen Aufgabenzyklus. Keine mathematische Wahrheit aus DOM ableiten.

## Eingabetechnik
MathLive als alleiniger Editor und mathematische Darstellung. Adapter kapselt öffentliche API. Eigene HTML-Tasten sind zulässig, sofern sie nur MathLive-Befehle auslösen; alternativ native konfigurierbare MathLive-Tastatur nach praktischer Prüfung. Fokusmanager merkt aktives Feld, Cursor bleibt MathLive. Physische und virtuelle Tastatur gleichwertig, Touch, QWERTZ, Auswahl, Pfeile, Backspace, Delete, Tab, Enter. T, ℝ, ∅ fachlich über definierte Schnittstellen. Native mobile Tastatur nicht zwingend; unbeabsichtigtes Öffnen vermeiden. Allgemeine Eingabebasis für spätere Trainer, keine vorzeitige Implementierung anderer Fächer.

## Phase 4.1 – vorhandener Prototyp
Datei 02_Entwicklung/MathLive-Test-ML-0.1.0.html: vier math-field A Operation, B Gleichung, C allgemeine Eingabe, D Lösungsmenge; 27 Tasten; sechs Testausdrücke; Fokusmarkierung, LaTeX, Ereignisprotokoll, Kopieren, Leeren. MathLive 0.101.0 CDN, eigene HTML-Tasten, pointerdown preventDefault, insert/executeCommand, manuelle VirtualKeyboardPolicy. Keine Fachlogik. Frühere Syntaxprüfung als bestanden berichtet, CDN konnte nicht geladen werden; tatsächliche Editorfunktion und Browser/Realgeräte ungetestet. Version, CDN-Pfad, Templates #0/#?, Befehle, Fokus, Komma, T und Clipboard kritisch praktisch prüfen. Nicht als fertig übernehmen. Version darf begründet aktualisiert werden, dann exakt pinnen. Originalprototyp erhalten.
