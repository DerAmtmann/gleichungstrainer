# Version 1.2.1-rc.1: Fehlerkorrektur „Faktor 1 entfernen“

| | |
|---|---|
| Datum | 2026-12-04 |
| Anlass | Fehlerbericht des Auftraggebers vom 2026-12-04 |
| Grundlage | Version 1.2.0 (Markierung `v1.2.0`) |
| Status | **Abgenommen als 1.2.1 am 2026-12-04**, siehe `02_Abnahme_1.2.1.md` |

## Fehlerbericht
Aufgabe −7 − 6x = −5x:
1. Umformung „+ 6x“, umgeformte Gleichung −7 = 1x. Der Trainer nimmt das als richtig an, bestätigt es aber noch nicht als Lösung.
2. Umformung „: 1“, umgeformte Gleichung −7 = x. Der Trainer meldet „Deine Gleichung hat sich noch nicht verändert. Führe eine sinnvolle Umformung durch.“ Erwartet war: gelöst.

## Ursache
- **Schritt 1 ist gewolltes Verhalten.**
  - Die didaktische Endform verlangt die allein stehende Variable (x, nicht 1x).
  - Der Trainer meldet deshalb den Hinweis L01: „Deine Umformung ist richtig. Vereinfache den Term mit der Variablen noch vollständig.“
  - Unverändert.
- **Schritt 2 war ein Fehler.**
  - Die Schrittprüfung (M5) lehnte die Operationen +0, ·1 und ÷1 immer mit O04 ab, nach der Regel des Pflichtenheft-Nachtrags „+0/·1/÷1 nicht als Fortschritt übernehmen“.
  - Dabei wurde übersehen, dass „: 1“ in der Schule der übliche Schritt ist, um den Faktor 1 zu entfernen. Die Gleichung verändert sich dabei sichtbar (1x → x).
  - Die Meldung „hat sich noch nicht verändert“ war in diesem Fall sachlich falsch.
- Der alternative Weg über die Termumformung „T“ war schon vorher möglich. Er ist für Schüler aber nicht naheliegend.

## Änderung
In `src/strategie/schritt.js` (M5) wird eine Umformung mit „· 1“ oder „: 1“ angenommen, wenn zwei Bedingungen erfüllt sind:
- die umgeformte Gleichung ist sichtbar verändert, und
- sie ist seitenweise wertgleich.

Danach bewertet M8 die Endform wie bei jedem anderen Schritt, also z. B. mit P03 „gelöst“ samt Belohnung.

Unverändert bleibt:
- Eine unveränderte Gleichung wird weiterhin mit O04 abgelehnt, auch bei „· 1“ oder „: 1“.
- „+ 0“ wird weiterhin immer mit O04 abgelehnt.
- Eine falsche umgeformte Gleichung nach „: 1“ geht wie jeder andere Fehler in die Fehlerdiagnose.

## Tests
- **Neu O05** (`tests/strategie/schritt.test.mjs`):
  - Der gemeldete Weg in beiden Seitenreihenfolgen, mit „\div 1“, „:1“, „\cdot 1“ und „\div(1)“.
  - Abgrenzung: falsche Folgegleichung, „+0“ und ein Zwischenschritt 2 = 1x + 3 → 2 = x + 3 (angenommen, P01).
- **Neu V07** (`tests/oberflaeche/trainer.spec.js`): Der gemeldete Weg über die Bildschirmtastatur im echten Trainer, bis zur gelösten Aufgabe mit Belohnung im Bild. Bestanden in allen 9 Browserprojekten (Trainer und gebündelte Fassung).
- **Gegenprobe:** Ohne die Korrektur schlägt O05 fehl.
- **Bestehender Test O04** (unveränderte Gleichung, neutrale Operationen) besteht weiter.

## Ergebnis
Lauf 30, `npm test`, lokal unter Windows, 2026-12-04, 32 Minuten. Bericht: `berichte/lauf-30-version-1.2.1/BERICHT.md`.

- **Node-Tests:**
  - Integrität, Design und Baukasten 4/4;
  - Kern 54/54, Generator 20/20, Schrittprüfung 49/49 (mit O05), Abschluss 21/21;
  - Belohnung 10/10, Ablauf 9/9, Barrierefreiheit 2/2.
  - Alles bestanden.
- **Browsertests:** 1 642 bestanden, 6 fehlgeschlagen, 1 wackelig, 32 übersprungen.
  - Trainer, gebündelte Fassung, Schnittstelle und Baukasten: **478 bestanden, 0 fehlgeschlagen, 0 wackelig**, einschließlich V07.
  - Die 6 Fehlschläge und der wackelige Test sind ausschließlich die bekannten Laborbefunde F07/F08 aus Phase 4.2 (MathLive 0.111.4, `sim-android-pixel7`). Das ist dasselbe Bild wie in Lauf 29.

**Nicht geprüft:** echte Geräte mit dieser Version.
