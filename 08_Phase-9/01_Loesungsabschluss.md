# Phase 9 – Lösungsabschluss (Modul M8)

Stand: 2026-11-29 · freigegeben durch den Auftraggeber („Ja, Phase 9 starten“). Phase 5 (reale Geräte) bleibt weiterhin offen.

## Dateien
| Datei | Inhalt |
|---|---|
| `src/abschluss/abschluss.js` | **M8**: `bewerteEndform(gleichung)`, `rundungsausnahme(soll, neu)`, `pruefeLoesungsmengeZu(gleichung, latex)` |
| `src/strategie/loesungsweg.js` | Lösungsweg mit Zustand `offen` → (`loesungsmenge`) → `abgeschlossen`; `gibLoesungsmenge(weg, latex)`; Belohnung genau einmal |
| `src/strategie/schritt.js`, `diagnose.js` | Rundungsausnahme beim abschließenden Isolieren, Diagnosen Z02/Z03 |

M8 hängt nur vom Kern M4 ab. M5 nutzt M8, umgekehrt nicht: Es gibt keine zyklischen Abhängigkeiten.

## Ablauf nach einem angenommenen Schritt
| Sichtbare Form der neuen Gleichung | Code | Zustand | Belohnung |
|---|---|---|---|
| Variable allein, andere Seite ganze Zahl, endliche Dezimalzahl (beliebig viele Stellen) oder vollständig gekürzter Bruch, z. B. x = 4, x = 0,25, x = −8/3, −5/7 = x | **P03** | abgeschlossen | ja, einmal |
| korrekt gerundete Endlösung beim Isolieren (siehe unten) | **P04** | abgeschlossen | ja, einmal |
| x = 4/6 | **B05** „Kürze den Bruch noch vollständig.“ | offen | nein |
| x = 6/3, x = 4/1, x = 0/5 | **B06** „Schreibe dein Ergebnis als ganze Zahl.“ | offen | nein |
| Variablenseite hat den Wert x, ist aber nicht sichtbar allein (1x, x+0, 2x−x, 3x/3, +x) | **L01** | offen | nein |
| Variable allein, Zahlenseite nicht vereinfacht (2+3, 6÷3, 1,50, 2,0, −0, 7/(−3), −(−3)) | **L02** | offen | nein |
| sichtbar variablenfreie Aussage (5 = 7, 0 = 0, 3 = 6/2) | P01/P02 | **loesungsmenge** | nein |
| sonst | P01/P02 | offen | nein |

- Ein richtiger, aber noch nicht fertiger Schritt wird übernommen. Der Schüler sieht den Hinweis (orange) statt der Erfolgsmeldung. Das entspricht dem Katalog: „korrekter unvollständiger Schritt darf übernommen werden, Aufgabe bleibt offen“.
- Geprüft wird die **sichtbare** Form, nicht nur die Normalform. Die Referenz hätte x = 2+3 als gelöst gewertet.
- Nach dem Abschluss werden weitere Eingaben mit dem internen Hinweis `aufgabe_abgeschlossen` abgewiesen. Eine zweite Belohnung gibt es nicht.

## Zulässige Rundung (§8.1) – eng begrenzte Abschlussregel
Eine gerundete Eingabe wird **nur** angenommen, wenn alle diese Bedingungen erfüllt sind:
1. Der Schritt ist eine Äquivalenzumformung (+, −, ·, ÷), **keine** Termumformung T.
2. Die Operation führt exakt auf „Variable = Zahl“, isoliert die Variable also tatsächlich.
3. Die exakte Lösung hat eine **nicht abbrechende** Dezimaldarstellung, zum Beispiel 2/3. Abbrechende Lösungen wie 3/8 = 0,375 sind exakt anzugeben.
4. Der Schüler schreibt „Variable = Dezimalzahl“ (oder umgekehrt) mit **genau zwei** Nachkommastellen.
5. Die Zahl ist die kaufmännisch gerundete Lösung (halbe Einheit vom Nullpunkt weg; −7/9 → −0,78). Der Vergleich ist exakt rational, ohne Gleitkomma.

Gespeichert wird der **exakte** Wert. Die Eingabe bleibt für die Anzeige erhalten (`anzeige` mit `\approx`, `ungefaehr: true`). So entsteht keine Äquivalenz zu einer nur näherungsweisen Aussage.

| Fall | Code |
|---|---|
| 3x = 2 → ÷3 → x = 0,67 | P04 |
| x = 0,66 (abgeschnitten), x = 0,7 bzw. 0,667 (auf eine andere Stellenzahl gerundet) | **Z03** „Runde dein Ergebnis korrekt auf zwei Nachkommastellen.“ |
| x = 0,76 oder x = 1 (weit daneben) | Rechenart, z. B. D01 |
| 3x = 1 → T → x = 0,33; x = 4/6 → T → x = 0,67 | **O02**: Eine Termumformung darf den Wert nicht verändern, sie ist kein Rundungsschlupfloch |
| 3x + 1 = 3 → ÷3 → x + 0,33 = 1; 6x = 4 → ÷3 → 2x = 1,33 | **Z02** „Rechne in den Zwischenschritten mit exakten Werten weiter.“ |
| 8x = 3 → ÷8 → x = 0,38 | abgelehnt (abbrechende Lösung 0,375 exakt verlangt) |

Kriterium für Z02: Die erwartete Seite hat nicht abbrechende Werte, die eingegebene Seite enthält eine Dezimalzahl, und beide Anteile weichen jeweils um weniger als 1/100 ab.

## Unlösbare und allgemeingültige Gleichungen (§18)
- Eine richtig erreichte variablenfreie Aussage wird übernommen. Die Aufgabe ist aber **nicht** abgeschlossen; der Zustand wird `loesungsmenge`. Die Oberfläche zeigt dann das Feld „L =“ mit der Frage aus §18.3. Weitere richtige Umformungen der Aussage bleiben möglich, etwa 5 = 7 → 0 = 2.
- Mit `gibLoesungsmenge(weg, latex)` gibt der Schüler die Menge an. Erlaubt ist das mit oder ohne „L=“ und mit ∅ (⚡-Taste, `\varnothing`), `\{\}` oder ℝ (`\mathbb{R}`).

| Angabe | Code |
|---|---|
| richtig ∅ bei falscher Aussage | **P05** „Richtig! Keine reelle Zahl erfüllt die Gleichung.“, Belohnung einmal |
| richtig ℝ bei wahrer Aussage | **P06** „Richtig! Jede reelle Zahl erfüllt die Gleichung.“, Belohnung einmal |
| die andere Menge | **L04** „Überlege, ob die entstandene Aussage wahr oder falsch ist.“; korrigierbar, Zustand bleibt |
| ∞, leer, Zahl, {0}, mehrere Symbole | **L05** |
| Variable noch sichtbar (auch 0x + 5 = 7) | **L03** „Forme die Gleichung zunächst so um, dass keine Variable mehr sichtbar ist.“ |

Die Sondertasten ∅ und ℝ existieren im Labor seit Phase 4.2. Sie sind immer sichtbar und verraten damit den Lösungstyp nicht (§18.4). Kurzanleitung und optische Einbindung folgen mit dem Design in Phase 10.

## Auslegungen und Entwurfsentscheidungen (nicht als Nutzerfreigabe ausgegeben)
| Punkt | Umsetzung | Grundlage |
|---|---|---|
| Ungekürzter Endbruch | Schritt übernommen, Hinweis B05, Aufgabe offen; die Referenz lehnte ab | Katalog („B05, akzeptiert, offen“) |
| Negative Brüche in der Endform | −\frac{7}{3} und \frac{-7}{3} gelten als fertig; \frac{7}{-3} → L02 | Pflichtenheft-Nachtrag „negative Nenner akzeptieren und normalisieren, didaktische Endform prüfen“ |
| Endnullen | 1,50 und 2,0 → L02 (Zahlenseite noch vereinfachen) | §17 „vollständig vereinfachte Zahl“ |
| Abbrechende Lösung mit mehr als zwei Stellen | exakt verlangt, Rundung unzulässig | §8.1 „bei nicht abbrechenden Dezimaldarstellungen“ |
| Rundung auf andere Stellenzahl / abgeschnitten | Z03 statt Rechenartfehler | Katalog „Z03 oder D01, Priorität festlegen“ – Z03, sobald die Eingabe als Rundung erkennbar ist |
| Anzeige gerundeter Schritt | Eingabe mit „=“ zugelassen, Darstellung mit ≈ | Pflichtenheft-Nachtrag (Entwurf) |
| Eingabe nach Abschluss | abgewiesen, keine zweite Belohnung | §18.5, Katalog „Belohnung genau einmal“ |
