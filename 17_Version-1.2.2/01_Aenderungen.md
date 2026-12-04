# Version 1.2.2-rc.1: Ausgewählter Hintergrund-Farbkreis zeigt seine Farbe

| | |
|---|---|
| Datum | 2026-12-04 |
| Anlass | Beobachtung bei der Geräteprüfung (Lauf 36), Entscheidung des Auftraggebers „Ja, Farbe zeigen“ |
| Grundlage | Version 1.2.1 (Markierung `v1.2.1`) |
| Status | **Abgenommen als 1.2.2 am 2026-12-04**, siehe `02_Abnahme_1.2.2.md` |

## Befund
- Der ausgewählte Kreis der Hintergrundfarbe war schwarz gefüllt, mit Ring, statt in seiner Farbe.
- **Ursache:** Das Original-CSS enthält die allgemeine Regel `button.active{background:#171717}`. Sie ist für die Level-Knöpfe gedacht, ist aber spezifischer als `.bg-swatch{background:var(--swatch)}` und färbt deshalb auch den Farbkreis.
- Das Verhalten war identisch mit der Originaldatei.

## Änderung
- Ergänzt wird eine Regel in `src/design/trainer.css`, Abschnitt 9 (M2): `.bg-swatch.active{background:var(--swatch);border-color:rgba(0,0,0,.18)}`.
- Der ausgewählte Kreis zeigt damit seine Farbe. Markiert bleibt er durch den Ring aus dem Original (`outline:2px solid #555`).
- `original.css`, die wörtliche Kopie des Originals, bleibt unverändert. Das prüft die Designprüfung.
- Die bewusste Abweichung vom Original ist auf Wunsch des Auftraggebers.

## Tests
- **Neu V08** (`tests/oberflaeche/trainer.spec.js`):
  - Nach Auswahl des ersten bzw. vierten Kreises zeigen alle sechs Kreise ihre eigene Farbe.
  - Genau ein Kreis ist ausgewählt, und dieser trägt den Ring.
  - Bestanden in allen 9 Browserprojekten.
- **Gegenprobe:** Ohne die neue Regel schlägt V08 fehl. Erwartet war `rgb(246, 247, 249)`, gemessen `rgb(23, 23, 23)`.
- **Sichtprüfung im Browser:** Ausgewählt ist Pastellblau, der Kreis zeigt Pastellblau mit dunklem Ring.

## Ergebnis
Lauf 37, `npm test`, lokal unter Windows, 2026-12-04, 34 Minuten. Bericht: `berichte/lauf-37-version-1.2.2/BERICHT.md`.

- **Node-Tests:** alle bestanden. Das gilt auch für die Designprüfung, `original.css` ist also unverändert.
- **Browsertests:** 1 651 bestanden, 5 fehlgeschlagen, 2 wackelig, 32 übersprungen.
  - Die 5 Fehlschläge und ein wackeliger Test sind die bekannten Laborbefunde F07/F08 aus Phase 4.2 (MathLive 0.111.4, `sim-android-pixel7`).
  - **Der zweite wackelige Test ist BF03** (Bedienung nur mit der Tastatur), gebündelte Fassung in Playwright-WebKit: Zeitüberschreitung beim ersten Versuch, bestanden bei der Wiederholung.
  - Gezielte Gegenprobe zu BF03 in WebKit (Trainer und gebündelte Fassung, ohne Wiederholung):
    - mit der Änderung 1 Fehlschlag in 12 Durchläufen;
    - **ohne die Änderung (Stand 1.2.1) 2 Fehlschläge in 20 Durchläufen.**
  - Der Wackler besteht also unabhängig von dieser Version. Er gehört zu den gelegentlichen Zeitüberschreitungen von Playwright-WebKit unter Windows, die seit 1.2.0 dokumentiert sind und auch 1.1.0 zeigte.
  - In Chromium und Firefox besteht BF03 stets.

**Nicht geprüft:** echte Geräte mit dieser Version. Die Änderung ist eine einzelne Farbregel; die Gerätetests zu 1.2.1 liegen vor.
