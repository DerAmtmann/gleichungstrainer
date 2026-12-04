# Abnahme Version 1.2.2

| | |
|---|---|
| Datum | 2026-12-04 |
| Abgenommene Version | **1.2.2**. Sie ist inhaltlich identisch mit 1.2.2-rc.1 (Commit 4cbf61d); neu sind nur die Versionsnummer und diese Dokumentation. |
| Entscheidung des Auftraggebers | „Ja, abnehmen“ auf die Frage „Nehmen Sie Version 1.2.2 ab?“ |
| Inhalt | Der ausgewählte Hintergrund-Farbkreis zeigt seine Farbe statt schwarz. Das ist eine bewusste Abweichung vom Original. Einzelheiten stehen in `01_Aenderungen.md`. |
| Online-Fassung | https://deramtmann.github.io/gleichungstrainer/ |
| Quellcode | Repository DerAmtmann/gleichungstrainer, Markierung `v1.2.2` |

## Grundlage
- **Neuer Test V08** besteht in 9 Browserprojekten, mit Gegenprobe.
- **Volle Regression Lauf 37:**
  - Node-Tests alle bestanden.
  - 1 651 Browsertests bestanden.
  - Fehlgeschlagen und wackelig sind nur die bekannten Laborbefunde F07/F08.
  - Ein BF03-Wackler in Playwright-WebKit ist auch ohne die Änderung nachgewiesen.

## Vermerk: abgenommen mit folgenden Einschränkungen
1. **Reale Geräte** wurden mit dieser Version nicht erneut geprüft. Die Gerätetests zu 1.2.1 sind vollständig (iPad, iPhone, Galaxy S10, je mit Bildschirmleser-Grundlage), siehe `13_Phase-5/01_Reale_Geraete.md`.
2. **Die gesprochene Ausgabe von VoiceOver und TalkBack** ist nicht geprüft, weil sie nicht automatisierbar ist.
3. Die Einschränkungen der früheren Abnahmen gelten fort, soweit Nachträge sie nicht aufgehoben haben.

## Nach der Abnahme
Änderungen erscheinen nur noch als neue Version, mit Änderungsprotokoll (`12_Phase-13/04_Versionsuebersicht.md`) und voller Regression.
