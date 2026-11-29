# Phase 10 – Übernahme des Designs und der Tastatur (Module M2, M6, M7)

Stand: 2026-11-29 · freigegeben durch den Auftraggeber („Ja, Phase 10 starten“). Phase 5 (reale Geräte) bleibt weiterhin offen.

## Ergebnis
Unter `/trainer/` läuft der Trainer im Originaldesign:
- **Eingabe:** MathLive 0.107.1 mit der Tastatur gemäß Ihrer neuesten Vorgabe.
- **Logik:** Aufgaben kommen aus dem Generator (Phase 7). Schritte werden geprüft (Phase 8), der Abschluss erkannt (Phase 9).
- **Ablauf wie im Original:**
  1. Ausgangsgleichung.
  2. Rechts vom Umformungsstrich „|“ das Feld für die Äquivalenzumformung.
  3. Darunter „⇔“ und das Feld für die neue Gleichung.
  4. „Schritt prüfen“, dann Rückmeldung.
  5. Der Verlauf wächst mit ✓ hinter jeder bestätigten Gleichung.

Start lokal: `npm run serve`, dann `http://127.0.0.1:8178/trainer/`.

| Ansicht | Bild |
|---|---|
| Desktop 1366 × 768 | `bilder/trainer-1366x768.png` |
| Smartphone 390 × 844 (Emulation) | `bilder/trainer-390x844.png` |
| kleinstes Smartphone 320 × 640 (Emulation) | `bilder/trainer-320x640.png` |

## Dateien
| Datei | Modul | Inhalt |
|---|---|---|
| `src/design/original.css` | M2 | **Original-CSS wörtlich**, automatisch aus der Referenzdatei übernommen (`tools/baue-design.mjs`). `npm run test:design` prüft bei jedem Lauf, dass die Datei unverändert dem Original entspricht (SHA-256 der Quelle im Dateikopf). |
| `src/design/trainer.css` | M2 | alle Anpassungen, jede einzeln begründet (siehe unten) |
| `src/eingabe/mathfeld.js` | M6 | MathLive laden und konfigurieren; Eingabefelder; statische Darstellung (Aufgabe, Verlauf, Lösung) |
| `src/tastatur/tastatur.js` | M7 | 27 Tasten als Konfiguration, Anbindung über `insert`/`executeCommand`, Fokusverwaltung, Sondertaste T |
| `src/oberflaeche/trainer.js` | (Vorstufe Z) | verbindet Oberfläche und Module; enthält keine Prüflogik |
| `trainer/index.html` | – | Aufbau, Überschriften und Texte aus der Referenz |

## Was aus dem Original übernommen wurde
- **Unverändert übernommen:**
  - Schrift, Größen, Abstände und Farben;
  - Überschrift und Untertitel;
  - sechs Hintergrundfarben (sitzungsweise gespeichert);
  - Kurzanleitung, Levelauswahl und „Neue Aufgabe“;
  - Blatt (`.sheet`), Verlaufszeilen (Raster „Gleichung | Operation“), ⇔-Zeichen, Umformungsstrich, ✓;
  - Rückmeldefarben grün/rot;
  - dunkle Schaltfläche „Schritt prüfen“;
  - Tastenoptik (`.number-pad`, `.operator-pad`, `.mathkey`) und alle responsiven Regeln.
- **Gemessen:**
  - Eingabefelder 47 px hoch wie im Original;
  - Tasten 52 × 48 px;
  - Seitenbreite max. 900 px;
  - Prüfen-Schaltfläche 620 × 48 px.
- **Tastatur gemäß neuester Vorgabe** (Screenshot, Pflichtenheft-Nachtrag):
  - links 7 8 9 / 4 5 6 / 1 2 3 / 🔙 0 ,
  - rechts + − · ÷ / ( ) Bruch Wurzel / 𝑥 𝑦 𝑧 T / ℝ ⚡ = (doppelt breit);
  - 27 Tasten, keine Taste für gemischte Zahlen.

  Die Optik der Tasten stammt aus dem Original.
- **Sondertaste T:** setzt wie im Original „T“ in das Operationsfeld und setzt den Fokus dorthin.
- **∅ und ℝ:** ⚡ fügt ∅ ein, ℝ die reellen Zahlen.
  - Beide Tasten sind immer sichtbar und verraten den Lösungstyp nicht (§18.4).
  - Die Kurzanleitung erklärt beide Symbole (neuer Punkt 6, §18.4).

## Begründete Änderungen gegenüber dem Original (§20)
| Änderung | Grund |
|---|---|
| Eingabefelder sind MathLive-Felder statt `contenteditable` | Vorgabe §3: MathLive verwaltet Cursor, Auswahl und Eingabe. Die Felder tragen die Originalklasse `.mathfield` (Rahmen, Radius, Schrift). Der Innenabstand oben/unten ist auf 3,5 px verringert, weil MathLive eigene Innenabstände mitbringt. So bleibt die Feldhöhe exakt 47 px wie im Original. |
| Mathematische Darstellung in Aufgabe und Verlauf durch MathLive (schreibgeschützte Felder) | §20: Die mathematische Darstellung ist vom Bestandsschutz ausgenommen und soll durch MathLive verbessert werden. Schriftgröße wie im Original (`.history-eq`, 1,15 rem). |
| Lange Gleichungen werden nach dem „=“ umgebrochen; notfalls scrollt nur die Gleichungszelle | Die Referenz brach Text um. MathLive 0.107.1 bricht innerhalb einer Formel nicht um. Ohne diese Lösung lief die Gleichung bei 320 px unter das Operationsfeld (im Test gefunden und behoben). |
| Kurzanleitung: Punkt 6 zu ∅/ℝ, Hinweis ohne „gemischte Zahlen“ | §18.4 verlangt die Erklärung; die neueste Tastaturvorgabe streicht die Taste für gemischte Zahlen |
| Lösungsmengenzeile „Welche Bedeutung hat dein Ergebnis für die Lösungsmenge der Gleichung?“ mit „L =“ und Eingabefeld | §18.3; Optik der Eingabezeile |
| Hinweisfarbe orange (`#9a4a00`) | Fehlerkatalog „Hinweise orange (Entwurf)“; das Original kannte nur grün/rot |
| MathLive-eigene Tastatur, Menü und Töne ausgeschaltet | eigene Tastatur nach Vorgabe; nur dokumentierte Mittel (CSS-Parts `virtual-keyboard-toggle`, `menu-toggle`; `mathVirtualKeyboardPolicy`; Ton-Eigenschaften) |
| Enter (Entwurf): im Operationsfeld weiter zur Gleichung, in der Gleichung bzw. Lösungsmenge „Schritt prüfen“ | Pflichtenheft-Nachtrag führt das Enter-Verhalten als offenen Entwurf; das Original verhinderte nur den Zeilenumbruch |
| Auswahlkreis der aktiven Hintergrundfarbe erscheint dunkel | **unverändert aus dem Original** (die allgemeine Regel `button.active` färbt auch den aktiven Farbkreis). Bewusst nicht geändert; Anpassung möglich, wenn gewünscht. |

Mathematik wird nirgends im Oberflächencode geprüft. Die Oberfläche gibt das rohe LaTeX der MathLive-Felder an die Module weiter und zeigt deren Codes über die zentralen Texte (M9).

## Physische Tastatur (§21.1)
| Eingabe | Verhalten |
|---|---|
| Ziffern, Variablen, + − | direkt |
| `*` | Malpunkt |
| `/` | Bruch |
| `:` | Division |
| `,` | Dezimalkomma |
| Pfeiltasten, Rücktaste, Entf, Auswahl | MathLive |
| Tab | Feldwechsel; Fokusabgleich wegen des 0.107.1-Befunds aus Phase 4.2 |
| Enter | siehe oben |

Getestet mit der deutschen QWERTZ-Belegung (Playwright, `de-DE`).

## Noch nicht enthalten
- Belohnungssequenzen: Phase 11. Die Oberfläche löst das Belohnungssignal bereits genau einmal je Aufgabe aus.
- Gebündelte Einzeldatei bzw. Veröffentlichung: Phase 12.
