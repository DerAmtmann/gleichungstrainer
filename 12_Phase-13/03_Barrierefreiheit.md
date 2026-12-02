# Phase 13 – Barrierefreiheit

Prüfwerkzeug: axe-core 4.14.1 (über @axe-core/playwright 4.14.0, gepinnt), Regeln WCAG 2.0/2.1/2.2, Stufen A und AA. Geprüft wird in allen Zuständen des Trainers: Start, Fehlermeldung, Hinweis, Lösungsmenge, gelöst mit Belohnung (`tests/oberflaeche/barrierefreiheit.spec.js`, BF01–BF04).

Mit Bildschirmlesern (VoiceOver, TalkBack, NVDA) wurde **nicht** geprüft: Reale Geräte sind nicht verfügbar, und eine Simulation ersetzt das nicht. Siehe Einschränkungen.

## Behoben in Phase 13
| Befund | Ursache | Behebung | Nachweis |
|---|---|---|---|
| Jede Formel in Aufgabe, Verlauf und Lösung erschien Bildschirmlesern als unbeschriftetes Eingabefeld (axe: `aria-input-field-name`, `nested-interactive`; bei gelöster Aufgabe 6 Stück) | Formeln werden als schreibgeschützte MathLive-Felder dargestellt; MathLive legt darin ein eigenes Eingabeelement an | Die Formelfelder sind jetzt `inert` und für Hilfsmittel ausgeblendet. Stattdessen trägt jede Formel einen **deutschen Vorlesetext**, z. B. „minus 3 Klammer auf 2 x minus 5 Klammer zu gleich 1 durch 2 x“ (`sprechtext` in M6). | axe ohne Befund für Formeln; SP01/SP02, BF02. **Bildvergleich vorher/nachher: 0 abweichende Pixel** (1366 px und 390 px) |
| Platzhaltertext „Äquivalenzumformung“ / „neue Gleichung“ war heller als im Original (#bdbdbd, Kontrast 1,9 : 1) | MathLive-Standardfarbe | Originalfarbe #888 und Serifenschrift über das dokumentierte LaTeX `\textcolor`/`\textrm` | Kontrast jetzt 3,5 : 1 wie im Original (Messung axe) |

## Erfüllt (geprüft)
- **Sprache:** `lang="de"`.
- **Beschriftungen:**
  - Alle 27 Tasten und alle Knöpfe haben einen Namen (z. B. „Bruch“, „Leere Menge“).
  - Die Eingabefelder heißen „Äquivalenzumformung“, „neue Gleichung“ und „Lösungsmenge“.
- **Rückmeldungen:**
  - Die Rückmeldung ist ein Statusbereich (`role="status"`).
  - Die Belohnung wird höflich angesagt (`aria-live="polite"`, „Belohnung für die gelöste Aufgabe“).
- **Bedienung nur mit der Tastatur** (BF03, Chromium, Firefox, WebKit):
  - Tab erreicht in sinnvoller Reihenfolge Farbwahl, Level, „Neue Aufgabe“, Operation, Gleichung, „Schritt prüfen“ und alle 27 Tasten.
  - Eine Aufgabe ist ohne Maus lösbar.
  - Virtuelle Tasten lassen sich mit Enter bzw. Leertaste auslösen.
- **Sichtbarer Fokus:** Alle sichtbaren Knöpfe zeigen einen Fokusrahmen (BF04).

## Bekannte Abweichungen
Diese Abweichungen sind im Test einzeln benannt und werden nicht stillschweigend ausgeblendet.

| Befund | Bewertung |
|---|---|
| Die drei **Eingabefelder** melden ihr internes Eingabeelement ohne Namen (`aria-input-field-name`, `nested-interactive`) | MathLive 0.107.1 gibt die Beschriftung des Feldes nicht an sein internes Element im Shadow-DOM weiter. Beheben ließe sich das nur über interne Editorstrukturen, was die Projektregel verbietet. Ob Bildschirmleser die Feldnamen dennoch ansagen, ist nur auf realen Geräten prüfbar. Eine neuere MathLive-Version könnte es beheben; sie wäre ein eigener Versionswechsel mit voller Eingaberegression. |
| **Kontrast** kleiner grauer Texte aus dem Original | **Entscheidung des Auftraggebers offen**, siehe unten |
| **Dauerbewegung der Belohnung** (Figur schwebt, Sterne funkeln endlos) | **Entscheidung des Auftraggebers offen**, siehe unten |

## Zur Entscheidung (nicht umgesetzt, weil Originalgestaltung)
1. **Kontrast:** Folgende Texte des Originals liegen unter dem WCAG-AA-Mindestwert von 4,5 : 1.

   | Text | Farbe | Kontrast | Vorschlag |
   |---|---|---|---|
   | „Wähle einen ruhigen Farbton …“ (12 px) | #777 | 4,2 : 1 | #6b6b6b → etwa 5,0 : 1 auf den hellen Hintergründen |
   | „Mathematische Eingabe“ | #777 | 4,5 : 1 knapp darunter | #6b6b6b |
   | Platzhalter in den Feldern | #888 | 3,5 : 1 | #757575 → etwa 4,6 : 1 |

   Die Änderung wäre kaum sichtbar.
2. **Bewegung:** Die Belohnung bewegt sich endlos. WCAG 2.2.2 (Stufe A) verlangt bei automatischer Bewegung über 5 Sekunden eine Möglichkeit, sie anzuhalten. Vorschlag: Wenn im Gerät „Bewegung reduzieren“ eingestellt ist, erscheint die Belohnung wie bisher mit der Einblendung, danach aber ruhig, ohne Schweben und Funkeln. Für alle anderen bleibt sie unverändert wie im Original.
