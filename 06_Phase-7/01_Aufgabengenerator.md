# Phase 7 – Aufgabengenerator (Module M1 Konfiguration, M3 Generator)

Stand: 2026-11-29 · freigegeben durch den Auftraggeber („Ja, Phase 7 starten“). Phase 5 (reale Geräte) bleibt weiterhin offen.

## Dateien
| Datei | Inhalt |
|---|---|
| `src/konfiguration.js` | **M1**: alle Zahlenbereiche, Wahrscheinlichkeiten, Klammertypen/-faktoren, Lösungsarten, Level – keine verstreuten Zahlenwerte |
| `src/generator/generator.js` | **M3**: `erzeugeAufgabe(level, zufall)`, `erzeugeAufgaben(level, anzahl, seed)` |
| `src/generator/pruefer.js` | unabhängige Prüfung jeder Aufgabe aus ihrem LaTeX-Text (über den Kern M4) |
| `src/generator/zufall.js` | reproduzierbare Zufallsquelle (Seed je Aufgabe gespeichert) |

## Ausgabe
```js
{ id, level, variable: 'x'|'y'|'z', latex: '3x+5+2(x-4)=7x+9',
  loesung: { typ: 'eindeutig', wert: Rational, kategorie: 'ganz'|'dezimal'|'bruch', latex } | { typ: 'unloesbar'|'allgemeingueltig' },
  grundgleichung: { links: {a,b}, rechts: {a,b} },
  metadaten: { seed, seiten (Summanden mit Klammertyp, Faktor, Inhalt), verworfeneVersuche: 0, pruefung, dauerMs } }
```
Das LaTeX ist MathLive-Eingabeformat und wird vom Kern exakt gelesen.

## Konstruktion ohne Verwerfen (Original §19, §19.2)
1. **Kategorien mit vorgeschriebener Häufigkeit zuerst**, fest und ohne spätere Änderung: Variable, Lösungstyp (90/5/5), je Klammer der Klammertyp (40/30/20/10) und der Faktor (gleichverteilt im Typ), die Seite mit der Besonderheit des Levels.
2. **Lösungsart** (ganzzahlig / eine Nachkommastelle / Bruch, je 1/3, Entwurf).
3. Nur Level 4: **optionale äußere Summanden** (je 50 %, Entwurf) – gewählt nur unter den Varianten, die mit den bereits gewählten Klammern, dem Lösungstyp und der Lösungsart realisierbar sind. Ihre Häufigkeit ist nicht vorgeschrieben; so bleiben die vorgeschriebenen Verteilungen unverändert.
4. **Lösungswert** gleichverteilt unter den mit dieser Struktur realisierbaren Werten der Lösungsart.
5. **Zahlenwerte**: Für die feste Struktur wird die Anzahl *aller* zulässigen Belegungen exakt gezählt; gezogen wird eine davon gleichverteilt. Es gibt keine Zufallsversuche, keine Endlosschleifen und kein Lockern von Zahlenbereichen. Die Zählung nutzt, dass Variablen- und Konstantenanteile unabhängig sind; eine Faltung je Seite genügt.
6. Darstellung (§14): Koeffizient/Faktor ±1 nicht geschrieben, Plusklammer am Seitenanfang ohne „+“, zufällige Summandenreihenfolge (Klammer am Anfang/in der Mitte/am Ende), zufällige Reihenfolge im Klammerinhalt.
7. **Selbstprüfung vor Ausgabe** (`pruefer.js`, §19.1): Das LaTeX wird mit dem Kern gelesen. Daraus werden Struktur je Level, sichtbare Zahlenbereiche, Klammertypen, Produktbetrag ≤ 100, Grundgleichung, Lösungstyp und Lösungsart neu bestimmt. Eine Abweichung bricht ab, statt eine falsche Aufgabe auszugeben.

**Realisierbarkeit vollständig nachgewiesen** (Test G00): Für jede Kombination vorgeschriebener Kategorien gibt es zu jedem Lösungstyp und jeder Lösungsart zulässige Aufgaben – Level 3: 20, Level 4: 400, Level 5: 8.000 Klammerfaktor-Kombinationen. Nicht realisierbar sind nur einzelne Level-4-Varianten ohne äußere Summanden, z. B. `10(…)=7(…)` als allgemeingültige Gleichung; diese werden in Schritt 3 ausgelassen.

## Auslegungen und Entwurfsentscheidungen (nicht als Nutzerfreigabe ausgegeben)
| Punkt | Umsetzung | Grundlage |
|---|---|---|
| Grundgleichung auch in Klammerleveln | zusammengefasste Seiten: Koeffizient ±10, Konstante ±20 (Klammerbeiträge werden durch äußere Summanden ausgeglichen) | §7.1 „zugrunde liegende Grundgleichung“, §19 „Grundgleichung umgestalten“; so auch die Referenzdatei |
| Lösungsarten disjunkt | Bruch = gekürzt, \|Zähler\| ≤ 9, Nenner 2–9, **ohne** Werte mit einer Nachkommastelle (½ zählt als 0,5) | §8 (Kategorien „alternativ“) |
| Verteilung der Lösungsarten | je 1/3, Wert gleichverteilt in der Art | keine Vorgabe (§28.3) – zu untersuchen |
| Level 1 allgemeingültig | nur `ax=ax` (sichtbare Variable), nicht `5=5` | §10 „bevorzuge sichtbare Variable“ |
| Level 1 unlösbar | Einzelsummand stets Variablenterm (`3x=3x+5`); mit Konstante mathematisch unmöglich | §10 |
| Level 2 allgemeingültig | beide Seiten aus denselben Summanden, Reihenfolge zufällig (`3x+5=5+3x` oder `3x+5=3x+5`) | §10, mathematisch zwingend |
| Level 4 optionale Summanden | je 50 %, nur realisierbare Varianten | §10 „optional“ |
| Klammerfaktor im Typ | gleichverteilt | §11 „erst Typ, dann Faktor“ |
| Lösung 0 | zulässig, selten (1 von 41 ganzzahligen Werten); mit Einzelsummand-Variablenterm in Level 1 unmöglich | §8 |

## Kritische Prüfung der Referenzdatei (§27)
Der Referenzgenerator wich in mehreren Punkten von den Vorgaben ab: Faktor gleichverteilt aus {−4…−1, 1…4} (`bracketFactor`). Daraus folgen Klammertypen 37,5/37,5/12,5/12,5 % statt 40/30/20/10 und Faktoren nur bis ±4 statt ±10. Innere Werte lagen bei ±4/±8 statt ±10. Lösungen wurden mit Verwerfen und Rekursion gezogen (`solution`), Zufall kam aus `Math.random` ohne reproduzierbaren Seed. Diese Logik wurde nicht übernommen, das Prinzip „Lösung zuerst, dann Gleichung“ schon.
