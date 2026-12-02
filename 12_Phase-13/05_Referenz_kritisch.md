# Phase 13 – Kritische Untersuchung der Referenz und ihrer Selbsttests (Vorgabe §27)

Werkzeug: `tools/vergleich-original.mjs`, Ergebnis `berichte/vergleich-original/VERGLEICH.md`, automatisch erzeugt.

Das Original wurde nur im Browser ausgeführt und nicht verändert:
- Die Selbsttests wurden über seine eigenen Funktionen aufgerufen.
- Die Schrittprüfung wurde über seine eigene Oberfläche bedient: Felder füllen, „Schritt prüfen“ klicken.

## Eingebaute Selbsttests des Originals
| Selbsttest | Tatsächliches Ergebnis | Bewertung |
|---|---|---|
| `runSelfTest(1000)`: 5 000 Aufgaben, Anzeige äquivalent, Klammerzahl je Level, „automatischer Schritt“, Erkennung „x = a“ | ok, keine Fehler | Prüft nur **positive** Fälle. Der „automatische Schritt“ berechnet die erwartete Gleichung mit derselben Funktion, die er prüfen soll (Selbstbestätigung). Er prüft nie, ob falsche Schritte abgelehnt werden. Die Verteilungen (90/5/5, 40/30/20/10) und die Rundung werden nicht geprüft. |
| `testBracketPositions(500)`: Klammer am Anfang, in der Mitte und am Ende (Level 4) | ok | Prüft nur, dass jede Position vorkommt, nicht ihre Häufigkeit. |
| `testOperationSigns()`: Vorzeichen von „+5x−6“ usw. | **Fehler: „In dieser Aufgabe ist z die Lösungsvariable.“** | Der Test benutzt fest „x“, liest aber mit der Variablen der gerade zufällig erzeugten Aufgabe. Er schlägt deshalb immer dann fehl, wenn die aktuelle Aufgabe y oder z verwendet, also zufallsabhängig. |

Folgerung: Die Selbsttests des Originals belegen die mathematische Korrektheit nicht (§27). Die Neuentwicklung prüft deshalb mit einer **unabhängigen** Bruchrechnung (`tests/strategie/referenz.mjs`) und mit gezielt falschen Eingaben.

## Schrittprüfung: Original und Neuentwicklung an denselben 19 Fällen
- In **17 Fällen** entscheiden beide gleich (annehmen bzw. ablehnen, Abschluss, Belohnung).
- Die Schrittprüfung des Originals ist für Standardfälle also solide; das wurde ausdrücklich bewahrt.

| Fall | Original | neu | Begründung der Abweichung |
|---|---|---|---|
| 6x = 4 · :6 → x = 4/6 (richtig, ungekürzt) | **abgelehnt** (rot) | angenommen mit **Hinweis** B05 (orange), Aufgabe noch offen | Vorgabe: „Korrekt aber ungekürzt ist Hinweis, kein Abschluss“ (Architektur, Fehlerkatalog). Der Schritt selbst ist richtig und wird deshalb nicht als Fehler gewertet. |
| 3x + 5 = 3x + 7 · −3x → 5 = 7 | angenommen, danach keine Frage nach der Lösungsmenge | angenommen, **Lösungsmenge wird erfragt** (∅/ℝ), Belohnung erst danach | Vorgabe §18 (neue Lösungstypen) |

Weitere Unterschiede betreffen nur die Rückmeldung, nicht die Entscheidung:
- Die neue Prüfung nennt die Fehlerart genauer, z. B. K01 „Klammer nicht korrekt aufgelöst“ statt des allgemeinen Hinweises auf die Termumformung.
- Im Original erscheint die gerundete Lösung im Rückmeldetext als exakter Bruch („Lösung: x = 2/3“), obwohl der Schüler 0,67 eingegeben hat. Die Neuentwicklung zeigt „x ≈ 0,67“.
