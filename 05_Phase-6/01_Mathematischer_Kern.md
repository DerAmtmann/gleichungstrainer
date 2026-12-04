# Phase 6 – Mathematischer Kern (Modul M4)

Stand: 2026-11-29 · Version `0.3.0-entwurf` (Versionsreihe Testplan: ML-0.3.0 Kern)
Vorgezogen auf ausdrücklichen Wunsch des Auftraggebers („Ja, Phase 6 starten“, 2026-11-29), **während Phase 5 (Eingabeabnahme) noch offen ist** – Restpunkt: reale iPhone/iPad/Android-Geräte (AWS Device Farm, wartet auf Freischaltung). Die Eingabeabnahme wird dadurch **nicht** als bestanden ausgewiesen.

## Zweck und Abgrenzung
Ein gemeinsamer Kern für alle fünf Level: liest das LaTeX aus MathLive, bewahrt die sichtbare Struktur (AST) und berechnet daraus die exakte affine Normalform `a·x + b`. Unabhängig von DOM und MathLive, in Node.js ohne Oberfläche testbar (Original §5, Modul 4).

Nicht Teil von Phase 6 (eigene, spätere Phasen): Aufgabengenerator (7), Schrittprüfung und Fehlerdiagnose (8), Lösungsabschluss/Endform/Rundungsregeln (9), Schülertexte (M9). Der Kern liefert dafür die Bausteine, trifft aber **keine** didaktische Entscheidung über Schritte.

## Dateien (`src/kern/`)
| Datei | Inhalt |
|---|---|
| `rational.js` | exakte Brüche mit BigInt: gekürzt, Nenner > 0, `plus/minus/mal/durch`, Vergleich, endliche Dezimalzahl erkennen, Dezimaltext mit Komma, **Rundung mit Halbwerten vom Nullpunkt weg** (−0,125 → −0,13) |
| `latex-tokenizer.js` | kontrollierte Tokenisierung, rekursiv für `\frac`, Gruppen, Exponenten; technische Grenzen |
| `parser.js` | Token → AST (Summe, Produkt, Klammer, Bruch, Vorzeichen, Zahl, Variable) |
| `affin.js` | AST → exakte Normalform `a·x+b`; strukturelle Linearitätsprüfung |
| `gleichung.js` | öffentliche Schnittstelle: Term, Gleichung, Operation, Lösungsmenge, Analyse, Vergleich |
| `format.js` | Ausgabe als LaTeX nach Schreibkonventionen (§14) |
| `fehler.js` | Fehlerobjekt mit Katalog-ID (`03_Dokumentation/03_Fehlermeldungen.md`) und interner Ursache |
| `index.js` | Sammelexport |

Keine Abhängigkeiten, kein `eval`, kein Gleitkomma in der Mathematik.

## Schnittstelle
```js
import { leseGleichung, leseOperation, leseLoesungsmenge, wendeAn, werte, vergleicheSeiten } from './src/kern/index.js';
const g = leseGleichung(String.raw`3(2x-4)+5x+5=4x+7`, 'x');
g.analyse;            // { typ: 'eindeutig', loesung: Rational(2) }
g.links.ast;          // sichtbare Struktur (Klammer, Faktor, Summanden in Eingabereihenfolge)
g.links.wert;         // Affin { a: 11, b: -7 }
const op = leseOperation('-5x-6', 'x');   // Addition von (−5x−6) auf beiden Seiten
wendeAn(werte(g), op);                    // erwartete Folgegleichung (exakt)
```
Alle `lese…`-Funktionen werfen bei unzulässiger Eingabe einen `KernFehler {code, detail}`; die `pruefe…`-Varianten liefern stattdessen `{ok:false, fehler}`.

**Lösungstypen** (Original §6): `eindeutig` (mit exakter Lösung `(d−b)/(a−c)`), `unloesbar` (L = ∅), `allgemeingueltig` (L = ℝ).

**Beides wird bewahrt** (Original §3.3): `\frac{4}{6}` und `\frac{2}{3}` haben denselben Wert, aber unterschiedliche ASTs – Grundlage für die spätere Prüfung „vollständig gekürzt“ (B05) in Phase 9.

**Operationen** (Feld A): `T`, `+Term`, `−Term` (Vorzeichen gehört zum ganzen Term: „−5x−6“), `·Zahl`, `÷Zahl` (auch `:` und `/`). Multiplikator/Divisor nur rationale Konstante ≠ 0.

## Gelesene MathLive-Formen (in Phase 4.2 gemessen, in Phase 6 mit echtem MathLive gegengeprüft)
Dezimalkomma `{,}`; `,` ohne Ziffer davor → unvollständig (E03); `\cdot`, `\div`, `:`, `/`, `*`; `\frac{a}{b}` und Kurzform `\frac73`; `\placeholder{}` → E03; `\sqrt` und `^` → E06; `\mathbb{R}`, `\varnothing`; Leerraum- und Größenbefehle (`\,`, `\left(`, `\mleft(`) werden ignoriert.

## Prüfreihenfolge (dokumentierte Entscheidung)
1. Tokenisierung/technische Grenzen/unbekannte Zeichen → E03 · 2. leere Platzhalter → E03 · 3. Gleichheitszeichen ≠ 1 → E04 · 4. fremde Variable, **jedes** Vorkommen → E05 · 5. Potenz/Wurzel → E06 · 6. ∅/ℝ/Vergleichszeichen im Term → E03 · 7. Syntax → E03 · 8. Auswertung: Produkt zweier variablenhaltiger Faktoren → E06, variabler Divisor/Nenner → E07, Divisor 0 → E08.
Bei Operationen zusätzlich: leer → E01, kein Rechenzeichen → O03, Faktor mit Variable → E10, Faktor 0 → E09.

## Entscheidungen, die NICHT als Nutzerfreigabe gelten
| Punkt | Umsetzung jetzt | Begründung |
|---|---|---|
| Gemischte Zahl `2\frac12` (physisch eingebbar) | abgelehnt als unvollständig (E03, `gemischte_zahl_mehrdeutig`); `2\cdot\frac12` ist eindeutig zulässig | Entscheidung des Auftraggebers 2026-12-04: gemischte Zahlen entfallen, Ablehnung bleibt endgültig; still als Produkt 2·½ = 1 zu lesen, wäre für Schüler irreführend |
| Linearität strukturell | `(x−x)(x+1)` → E06, `\frac{2}{x−x+1}` → E07 | Original §13/§15.3: keine Produkte variabler Terme, keine Division durch variablenhaltige Terme |
| Potenzen auch mit Zahlen (`2^3`) | E06 | Katalog E06 „Potenz/Wurzel nicht zulässig“ |
| Eckige Klammern `[ ]` | wie runde Klammern | mathematisch eindeutig; Tastatur hat sie nicht, physisch möglich |
| Dezimalpunkt `.` | wie Komma | MathLive wandelt `.` ohnehin in `{,}` (Phase 4.2); nur für programmatisch gesetzte Werte |
| Verschachtelte Klammern in Schülerschritten | zulässig, wenn linear | Original §13: Ausgangsstruktur ≠ Zulässigkeit von Zwischenschritten |
| Technische Grenzen | 2000 Zeichen, 1000 Token, 30 Ziffern je Zahl, Verschachtelung 40 | Ressourcenschutz, nicht mit Generatorgrenzen verwechseln |

## Behobene Fehler der Referenzdatei (Regressionstests)
| Referenz P78/B201 | Kern | Test |
|---|---|---|
| Tokenizer prüfte nur das erste Variablenvorkommen | jedes Vorkommen, auch in Brüchen/Gruppen | F05, Z03 |
| `Math.round` rundete −0,125 zu −0,12 | BigInt-Rundung, Halbwerte vom Nullpunkt weg | R06 |
| Dezimalzahlen über `Number(…)*10^k` (Gleitkomma) | exakt aus den Ziffern | Z04, R02 |
| Regex/Zeichenketten statt Struktur | AST, Struktur bleibt erhalten | Z03, T08 |
| Rundungs-Schlupfloch bei T (3x=1 → x=0,33) | Seitenwerte exakt verschieden | V03 |
