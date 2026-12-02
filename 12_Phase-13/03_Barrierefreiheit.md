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

## Umgesetzt nach Freigabe des Auftraggebers (2026-12-02, „Ja, umsetzen“)
1. **Kontrast** (WCAG AA, mindestens 4,5 : 1), gemessen mit axe-core auf dem Standardhintergrund und allen sechs wählbaren Hintergründen (BF05):

   | Text | vorher | jetzt |
   |---|---|---|
   | „Wähle einen ruhigen Farbton …“ (12 px) | #777, 4,2 : 1 (Standardhintergrund #e4e8f0: 3,9 : 1) | #616161, mindestens 4,5 : 1 |
   | „Mathematische Eingabe“ | #777, 4,5 : 1 knapp darunter | #616161 |
   | Platzhalter in den Feldern | #888, 3,5 : 1 | #757575, 4,6 : 1 |

   Der ursprüngliche Vorschlag #6b6b6b reichte auf dem voreingestellten Seitenhintergrund nicht (4,33 : 1, im Test gefunden); deshalb #616161.
2. **Bewegung** (WCAG 2.2.2): Bei „Bewegung reduzieren“ im System erscheint die Belohnung mit der Einblendung des Originals (reward-pop) und steht danach still, ohne Schweben und Funkeln. Ohne diese Einstellung ist alles unverändert wie im Original; B01 vergleicht weiterhin mit der ausgeführten Originaldatei. Nachweis: B07.

Umsetzung: `src/design/trainer.css` Abschnitt 9 und `src/eingabe/mathfeld.js` (Platzhalter). Das Original-CSS bleibt unverändert (`npm run test:design`). Gegenproben: Rücknahme der Bewegungsregel bzw. der Textfarbe wird von B07 bzw. BF01/BF05 erkannt.
