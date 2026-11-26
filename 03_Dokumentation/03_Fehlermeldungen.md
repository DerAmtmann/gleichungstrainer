# Zentraler Fehler- und Rückmeldungskatalog
Rekonstruktion und Ergänzung aus Nutzerwunsch und verfügbaren Architekturbeispielen. Der vollständige frühere Tabellenwortlaut ist nicht verfügbar. Bekannte IDs und Texte soweit vorhanden übernommen; weitere IDs sind Vorschläge, keine behauptete Freigabe. Keine künstliche Aufteilung von Klammerfehlern nach einzelnen Denkfehlern. Ein Schülertext je Kategorie, intern detaillierte Ursachen möglich.

| ID | Fehler / Situation | Einheitlicher Schülertext |
|---|---|---|
| E01 | Operation fehlt | Gib zuerst eine Umformungsoperation ein. |
| E02 | Folgegleichung fehlt | Gib die neue Gleichung ein. |
| E03 | Syntax, offene Klammer, leerer Bruch, fehlender Operand | Deine Eingabe ist noch unvollständig. Überprüfe den mathematischen Ausdruck. |
| E04 | kein oder mehrere Gleichheitszeichen | Die neue Gleichung muss genau ein Gleichheitszeichen enthalten. |
| E05 | falsche Variable, auch gemischt | Verwende nur die Lösungsvariable dieser Aufgabe. |
| E06 | nichtlinear, Potenz/Wurzel nicht zulässig | In diesem Trainer sind nur lineare Terme zulässig. |
| E07 | variabler Nenner oder Divisor | Du darfst hier nicht durch einen Term mit einer Variablen dividieren. |
| E08 | Division durch null | Durch null darf nicht dividiert werden. |
| E09 | Multiplikation mit null | Die Multiplikation mit null ist keine Äquivalenzumformung. |
| E10 | variabler Multiplikator | Multipliziere hier nur mit einer von null verschiedenen Zahl. |
| O01 | Folgegleichung passt nicht zur Operation | Deine neue Gleichung passt nicht zur angegebenen Umformung. Überprüfe deine Umformungsoperation. |
| O02 | T verändert Seitenwert, keine konkretere Diagnose | Bei einer Termumformung darf sich der Wert der einzelnen Gleichungsseiten nicht verändern. Überprüfe deine angegebene Umformung. |
| O03 | Operation fehlt/ungültiges Format | Beginne die Umformung mit +, −, · oder ÷ oder verwende T. |
| O04 | keine tatsächliche Veränderung | Deine Gleichung hat sich noch nicht verändert. Führe eine sinnvolle Umformung durch. |
| A01 | nur eine Seite umgeformt, jede Rechenart | Du musst die angegebene Umformung auf beiden Seiten der Gleichung durchführen. |
| A02 | Addition fehlerhaft | Die Addition wurde nicht korrekt durchgeführt. Überprüfe die Terme und ihre Vorzeichen. |
| A03 | Subtraktion fehlerhaft | Die Subtraktion wurde nicht korrekt durchgeführt. Überprüfe die Terme und ihre Vorzeichen. |
| M01 | Multiplikation fehlerhaft | Die Multiplikation wurde nicht korrekt durchgeführt. Überprüfe, ob du alle Summanden richtig multipliziert hast. |
| D01 | Division fehlerhaft, auch letzte Division, falscher Quotient oder nur einzelne Summanden | Die Division wurde nicht korrekt durchgeführt. Überprüfe, durch welche Zahl du dividieren musst und berechne das Ergebnis erneut. |
| K01 | Klammerauflösen: Faktor vergessen, falsches Produkt, Minusklammer, Vorzeichen, Summand ausgelassen | Die Klammer wurde nicht korrekt aufgelöst. Überprüfe das Ausmultiplizieren und die Vorzeichen. |
| T01 | gleichartige Terme falsch zusammengefasst | Die gleichartigen Terme wurden nicht korrekt zusammengefasst. |
| T02 | ungleichartige Terme zusammengefasst | Fasse nur gleichartige Terme zusammen. |
| T06 | sonstige falsche Termumformung | Die Termumformung ist nicht korrekt. Der Wert der Terme darf sich dabei nicht verändern. |
| V01 | eindeutig isolierter Vorzeichenfehler ohne spezifischere Kategorie | Überprüfe die Vorzeichen deiner Terme. |
| B01 | Bruchrechnung fehlerhaft | Überprüfe deine Bruchrechnung. |
| B05 | korrekter, nicht vollständig gekürzter Endbruch (Hinweis) | Dein Ergebnis ist richtig. Kürze den Bruch noch vollständig. |
| B06 | korrekter Bruch mit Nenner 1 (Hinweis) | Schreibe dein Ergebnis als ganze Zahl. |
| Z01 | Dezimalrechnung fehlerhaft | Überprüfe deine Rechnung mit den Dezimalzahlen. |
| Z02 | vorzeitig gerundet | Rechne in den Zwischenschritten mit exakten Werten weiter. |
| Z03 | falsche Endrundung | Runde dein Ergebnis korrekt auf zwei Nachkommastellen. |
| L01 | korrekter Schritt, Variable noch nicht sichtbar isoliert (Hinweis) | Deine Umformung ist richtig. Vereinfache den Term mit der Variablen noch vollständig. |
| L02 | korrekte Zahlenseite noch nicht vereinfacht (Hinweis) | Dein Ergebnis ist richtig. Vereinfache die Zahlenseite noch vollständig. |
| L03 | Lösungsmenge zu früh | Forme die Gleichung zunächst so um, dass keine Variable mehr sichtbar ist. |
| L04 | falsche Lösungsmenge | Überlege, ob die entstandene Aussage wahr oder falsch ist. |
| L05 | ungültiges Lösungsmengensymbol | Gib die passende Lösungsmenge an: die leere Menge oder die reellen Zahlen. |
| F01 | nicht sicher klassifizierbarer Fehler | Überprüfe deine Umformung und berechne die neue Gleichung erneut. |
| P01 | korrekte Äquivalenzumformung | Richtig – diese Äquivalenzumformung stimmt. |
| P02 | korrekte Termumformung | Richtig – der Term wurde äquivalent umgeformt. |
| P03 | eindeutige Lösung fertig | Richtig – die Gleichung ist vollständig gelöst. |
| P04 | zulässige Rundung fertig | Richtig – dein Ergebnis ist korrekt gerundet. |
| P05 | keine Lösung | Richtig! Keine reelle Zahl erfüllt die Gleichung. |
| P06 | alle reellen Zahlen | Richtig! Jede reelle Zahl erfüllt die Gleichung. |

## Diagnosepriorität (Vorschlag)
Syntax/Definitionsbereich zuerst. Mathematische Prüfung vor heuristischer Diagnose. Bei falschem Schritt: nachweislich einseitige Operation A01; erkennbare falsch aufgelöste Klammer K01; eindeutig abweichende Operation O01; dann spezifische Rechenart bzw. T-Kategorie; allgemeine Auffangmeldung bei Mehrdeutigkeit. Keine Klammermeldung nur weil irgendwo eine Klammer vorkommt. Bei mehreren Fehlern eine hilfreiche Meldung, keine Behauptung über Gedanken des Schülers. Fehler rot, Hinweise orange (Entwurf), Erfolg grün; korrekter unvollständiger Schritt darf übernommen werden, Aufgabe bleibt offen. Kein Fehlertext verrät vollständige Lösung. IDs intern, Schüler sieht Text.

## Beispieltests (alle mit korrekter Variable x)
| Alt | Op | Neu | Erwartung |
|---|---|---|---|
| 3(2x−4)=18 | T | 6x−4=18 | K01 |
| 3(2x−4)=18 | T | 6x+12=18 | K01 |
| −(2x−4)=18 | T | −2x−4=18 | K01 |
| 3(2x−4)=18 | T | 6x−12=18 | P02 |
| 5x+2x=21 | T | 3x=21 | T01 |
| 3x+6=15 | −6 | 3x=15 | A01 |
| 3x+6=15 | ÷3 | x+6=5 | D01 |
| 3x=9 | ÷3 | x=6 | D01 |
| 3x+6=15 | ÷3 | x+2=5 | P01 |
| 3x+6=15 | −6 | x=3 | O01 (gleiche Lösung genügt nicht) |
| 6x=4 | ÷6 | x=4/6 | B05, akzeptiert, offen |
| 6x=4 | ÷6 | x=2/3 | P03 |
| 3x=2 | ÷3 | x=0,67 | P04, intern 2/3 |
| 3x=2 | ÷3 | x=0,66 | Z03 oder D01 nach eindeutiger Diagnose; Priorität festlegen |
| 3x=1 | T | x=0,33 | ablehnen |
| 3x=9 | ÷0 | x=3 | E08 |
| 3x=9 | ·0 | 0=0 | E09 |
| x=4 | T | x+y=4 | E05 |
| 3x+5=3x+7 | −3x | 5=7 | akzeptiert, L-Eingabe, keine Belohnung |
| 5=7 | L | ℝ | L04 |
| 5=7 | L | ∅ | P05, einmalige Belohnung |

Jede Kategorie mit positiven Gegenbeispielen und Varianten aller Level, Variablen, Vorzeichen, Brüche, Seitenwechsel testen. Testdaten und produktive Funktion getrennt; keine fest programmierten Musterantworten im Trainer.
