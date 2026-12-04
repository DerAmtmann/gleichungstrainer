# Phase 8 – Lösungsstrategie und Schrittprüfung (Modul M5)

Stand: 2026-11-29 · freigegeben durch den Auftraggeber („Ja, Phase 8 starten“). Phase 5 (reale Geräte) bleibt weiterhin offen.

## Dateien
| Datei | Inhalt |
|---|---|
| `src/strategie/schritt.js` | `pruefeSchritt({vorher, operation, folge, variable})`: Annahme oder Ablehnung eines Schritts |
| `src/strategie/diagnose.js` | Fehlerdiagnose **nach** einer Ablehnung (Fehlermodelle, Prioritäten) |
| `src/strategie/loesungsweg.js` | unveränderlicher Lösungsverlauf: `starteLoesungsweg(aufgabe)`, `versucheSchritt(weg, op, folge)` |
| `src/rueckmeldung/texte.js` | Grundbestand von M9: Schülertexte zu allen Katalogcodes, getrennt von der Erkennung |

Die Module gelten gemeinsam für alle fünf Level. Sie arbeiten nur über den exakten Kern M4, ohne DOM und ohne MathLive. Eingabe ist das rohe LaTeX der Felder A (Operation) und B (neue Gleichung).

## Ergebnis eines Schritts
```js
{ ok: true,  code: 'P01' | 'P02', art, operation, gleichung, vertauscht, nurSeitenwechsel }
{ ok: false, code: 'E01'…'O04', detail, feld: 'operation' | 'gleichung' }
```
Die Schrittprüfung liefert nur den Code. Den Schülertext bestimmt M9. Über `feld` weiß die Oberfläche, welches Eingabefeld zu korrigieren ist.

## Wann ein Schritt angenommen wird (§15, §15.1–15.3)
| Operation | angenommen, wenn |
|---|---|
| `+Term`, `−Term` (beliebiger linearer Term) | jede Seite der neuen Gleichung ist wertgleich mit „alte Seite + Term“, direkt oder mit vertauschten Seiten |
| `·Zahl`, `÷Zahl` (rationale Zahl ≠ 0, auch Bruch, Dezimalzahl, negativ) | jede Seite ist wertgleich mit „alte Seite · Zahl“ bzw. „÷ Zahl“, direkt oder vertauscht |
| `T` (Termumformung) | jede Seite behält ihren Wert, direkt oder vertauscht, und die Gleichung ist sichtbar verändert |

- **Gleiche Lösungsmenge genügt nie.** Gibt der Schüler „−6“ an und schreibt eine Gleichung, die zu einer anderen Umformung passt, wird abgelehnt, auch wenn die Lösung stimmt (O01).
- Das führende Vorzeichen gehört zum ganzen Term: „−5x−6“ heißt, auf beiden Seiten (−5x−6) addieren (wie in der Referenz).
- Multiplikation mit 0 (E09), Division durch 0 (E08), Division durch einen Term mit Variable (E07) und Multiplikation mit einem Term mit Variable (E10) werden schon beim Lesen der Operation abgelehnt (Kern M4).
- **Keine Veränderung (O04):** Eine strukturell identische Folgegleichung wird nicht als neuer Schritt übernommen, auch nicht mit anderen Leerzeichen. Das gilt ebenso für neutrale Operationen wie +0, +0x, ·1, ÷1 oder ·2/2.
- Jeder angenommene Schritt erhält die Lösungsmenge, weil er exakt wertgleich zur angewendeten Operation ist. Eine unbemerkte Veränderung der Lösungsmenge (§15.3) ist damit ausgeschlossen. Der Massentest prüft das zusätzlich mit einer unabhängigen Rechnung.
- Ein abgelehnter Schritt verändert weder den Verlauf noch die aktuelle Gleichung. Akzeptierte Schritte sind eingefroren (`Object.freeze`).

## Prüfreihenfolge
1. Operation fehlt → **E01**
2. Operation lesen → **O03**, E03–E10
3. neue Gleichung fehlt → **E02**
4. neue Gleichung lesen → E03–E08
5. unverändert oder neutrale Operation → **O04**
6. Annahme → **P01** (Äquivalenzumformung) bzw. **P02** (Termumformung)
7. sonst Diagnose

## Diagnose (erst nach der Ablehnung)
Grundsatz: Eine spezifische Meldung gibt es nur, wenn der eingegebene Wert sich **exakt** durch das jeweilige Fehlermodell erklären lässt. Es gibt kein Epsilon und keine Klammermeldung, nur weil eine Klammer vorkommt. Die Diagnose entscheidet nie über Annahme oder Ablehnung.

**Äquivalenzumformung** (Priorität von oben nach unten):

| Code | Bedingung |
|---|---|
| A01 | eine Seite korrekt umgeformt, die andere unverändert (auch mit Seitenwechsel) |
| O01 | beide Seiten nur umgeschrieben (Werte unverändert) trotz echter Operation |
| K01 | eine Seite hat eine Klammer weniger, und ihr Wert entspricht „Klammer typisch falsch aufgelöst, dann Operation angewendet“ |
| O01 | neue Gleichung hat dieselbe Lösung, passt aber nicht zur Operation (nur bei eindeutig lösbaren Gleichungen; bei ∅/ℝ wären alle Fehler „gleiche Lösungsmenge“) |
| A02 / A03 / M01 / D01 | sonst nach Rechenart: Addition, Subtraktion, Multiplikation, Division |

**Termumformung T:**

| Code | Bedingung |
|---|---|
| K01 | Klammermodell erklärt den Wert einer Seite, und diese Seite hat weniger Klammern |
| T02 | Modell „ungleichartige Terme zusammengefasst“ erklärt den Wert (3x+5 → 8x oder 8; auch einzelne Summanden) |
| O01 | neue Gleichung äquivalent, aber Seitenwerte verändert (z. B. im Kopf auf beiden Seiten gerechnet) |
| T01 | Fehler liegt nur im Variablen- bzw. nur im Zahlanteil, und es wurden tatsächlich gleichartige Terme zusammengefasst |
| V01 | genau ein Summand der neuen Seite hat das falsche Vorzeichen |
| B01 / Z01 | Bruch- bzw. Dezimalrechnung beteiligt, nur eine Seite falsch |
| O02 | sonst |

Die Modelle K01 und T02 haben Vorrang vor O01. Beispiel: Bei 3x+5=8 → 8x=8 ist die Lösung zufällig gleich (x = 1), der Wert erklärt sich aber exakt durch das Zusammenfassen ungleichartiger Terme.

**Klammermodell K01.** Die Seite ist linear in jeder Klammer: Seite = R + F · Klammer. R und F werden durch Einsetzen von 0 und 1 für die Klammer exakt bestimmt. Damit funktioniert das Modell auch bei Minusklammern, Plusklammern, negativen Faktoren, Klammern mitten im Term und Brüchen. Als Fehler zählt, wenn ein innerer Summand statt mit F mit −F, 1 oder −1 multipliziert wird. Das deckt ab: Faktor vergessen, Vorzeichenfehler, Minusklammer nur am ersten Summanden, Minus ganz ignoriert. Modelliert wird je Schritt eine fehlerhafte Klammer. Klammern mit variablem Faktor oder in Nennern entfallen.

## Auslegungen und Entwurfsentscheidungen (nicht als Nutzerfreigabe ausgegeben)
| Punkt | Umsetzung | Grundlage |
|---|---|---|
| Seitenwechsel bei Äquivalenzumformungen | zulässig, wie in der Referenz (`sameEquationEitherOrder`) | §15.3 „bewährte Trainerlogik“ |
| Seitenwechsel mit T | zulässig, auch als **reiner Seitenwechsel** (Ergebnisfeld `nurSeitenwechsel`); die Referenz erlaubte bei T keinen Seitenwechsel | Pflichtenheft-Nachtrag, Entwurf „Reiner Seitenwechsel mit T“; mathematisch konsistent, da jede Seite ihren Wert behält |
| Neutrale Operationen | +0, ·1, ÷1 → O04, kein Fortschritt | Pflichtenheft-Nachtrag (Entwurf) |
| Umgeschriebene Gleichung trotz Operation | O01 | §15.1 |
| Rundung | in Phase 8 nie angenommen; die eng begrenzte Ausnahme beim abschließenden Isolieren folgt in Phase 9 (M8). Rundung mit T bleibt abgelehnt (3x=1 → T → x=0,33: O02) | Pflichtenheft „nicht als T-Schlupfloch“; Katalogbeispiel |
| Ungekürzter Endbruch | x=4/6 nach ÷6 ist ein exakt richtiger Schritt (P01); Hinweis B05 und Abschluss folgen in Phase 9 | Katalog B05 „akzeptiert, offen“ |
| O02 und T06 | gleichbedeutend im Katalog; verwendet wird O02, T06 bleibt als Text erhalten | Katalog |
| Gemischte Zahl `2\frac12` | **E03** („unvollständig“), **endgültig: Entscheidung des Auftraggebers 2026-12-04, gemischte Zahlen entfallen** (viele Schüler verwirrt). Bis dahin vorläufig. Befund: Die Originaldatei hatte eine eigene Taste für gemischte Zahlen und las 2 ½ als 2 + ½. Die neueste Tastaturvorgabe streicht diese Taste („nicht mehr benötigt“). Physisch eingetippt bleibt `2\frac12` mehrdeutig. | Auftraggeber hat Phase 8 ohne Entscheidung freigegeben; Empfehlung beibehalten, Änderung jederzeit mit einer Zeile möglich |

## Kritische Prüfung der Referenzdatei (§27)
Übernommen wurden:
- Operation und Folgegleichung werden gemeinsam geprüft.
- Seitenwechsel ist bei Äquivalenzumformungen erlaubt.
- Das führende Vorzeichen gehört zum ganzen Term.
- Eine Termumformung erhält beide Seitenwerte.

Nicht übernommen wurden:
- **Die Referenz verrät die Lösung.** Bei einem falschen Schritt nannte sie die erwartete Gleichung („Die angegebene Umformung führt auf …“). Das widerspricht §23 („nicht unnötig den Lösungsweg verraten“).
- **Rundung als T-Schlupfloch.** Die Referenz nahm bei T eine gerundete Endlösung an.
- **„Unverändert“ nur als Text verglichen.** Ein Neuschreiben mit anderer Schreibweise galt als Veränderung. Neutrale Operationen wie +0 wurden als Fortschritt übernommen.
- **„Gelöst“ nur nach Normalform erkannt** (`solvedValue`). Damit hätte auch x = 2+3 als fertig gegolten. Die sichtbare Endform prüft Phase 9.
- **Gleitkomma beim Rundungsvergleich** (`Math.round(… + Number.EPSILON)`). Hier wird alles exakt gerechnet.
- **Keine Diagnose** von Einseitigkeit (A01), Klammerfehlern (K01) oder Zusammenfassungsfehlern (T01/T02). Die Referenz gab nur allgemeine Meldungen.
