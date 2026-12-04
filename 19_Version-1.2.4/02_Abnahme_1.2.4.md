# Abnahme Version 1.2.4

| | |
|---|---|
| Datum | 2026-12-04 |
| Abgenommene Version | **1.2.4**. Sie ist inhaltlich identisch mit 1.2.4-rc.1 (Commit db172b9); neu sind nur die Versionsnummer und diese Dokumentation. |
| Entscheidung des Auftraggebers | „Ja, abnehmen“ auf die Frage „Nehmen Sie Version 1.2.4 ab?“ |
| Inhalt | Die Wurzeltaste zeigt ein von MathLive gesetztes Wurzelzeichen (`\sqrt{\square}`) statt des HTML-Ersatzes √ + □ mit Überstrich. Einzelheiten stehen in `01_Aenderungen.md`. |
| Online-Fassung | https://deramtmann.github.io/gleichungstrainer/ |
| Quellcode | Repository DerAmtmann/gleichungstrainer, Markierung `v1.2.4` |

## Grundlage
- **Erweiterter Test O01** besteht in 9 Browserprojekten, mit Gegenprobe.
- **Volle Regression Lauf 39:**
  - Node-Tests alle bestanden.
  - 1 651 Browsertests bestanden.
  - Die 5 Fehlschläge sind ausschließlich die bekannten Laborbefunde F07/F08 aus Phase 4.2.
  - Die 2 wackeligen Tests liegen ebenfalls im eingefrorenen Labor.

## Vermerk: abgenommen mit folgenden Einschränkungen
1. **Reale Geräte** wurden mit dieser Version nicht erneut geprüft. Die Gerätetests zu 1.2.1 sind vollständig, siehe `13_Phase-5/01_Reale_Geraete.md`.
2. **Die gesprochene Ausgabe von VoiceOver und TalkBack** ist nicht geprüft, weil sie nicht automatisierbar ist.
3. Die Einschränkungen der früheren Abnahmen gelten fort, soweit Nachträge sie nicht aufgehoben haben.

## Nach der Abnahme
Änderungen erscheinen nur noch als neue Version, mit Änderungsprotokoll (`12_Phase-13/04_Versionsuebersicht.md`) und voller Regression.
