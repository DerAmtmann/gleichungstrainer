# Abnahme Version 1.2.3

| | |
|---|---|
| Datum | 2026-12-04 |
| Abgenommene Version | **1.2.3**. Sie ist inhaltlich identisch mit 1.2.3-rc.1 (Commit accede0); neu sind nur die Versionsnummer und diese Dokumentation. |
| Entscheidung des Auftraggebers | „Ja, abnehmen“ auf die Frage „Nehmen Sie Version 1.2.3 ab?“ |
| Inhalt | Die Taste „Leere Menge“ ist mit ∅ statt ⚡ beschriftet, die Kurzanleitung (Punkt 6) erwähnt den Blitz nicht mehr. Einzelheiten stehen in `01_Aenderungen.md`. |
| Online-Fassung | https://deramtmann.github.io/gleichungstrainer/ |
| Quellcode | Repository DerAmtmann/gleichungstrainer, Markierung `v1.2.3` |

## Grundlage
- **Erweiterter Test O01** besteht in 9 Browserprojekten, mit Gegenprobe.
- **Volle Regression Lauf 38:**
  - Node-Tests alle bestanden.
  - 1 652 Browsertests bestanden, 0 wackelig.
  - Die 6 Fehlschläge sind ausschließlich die bekannten Laborbefunde F07/F08 aus Phase 4.2.

## Vermerk: abgenommen mit folgenden Einschränkungen
1. **Reale Geräte** wurden mit dieser Version nicht erneut geprüft. Die Gerätetests zu 1.2.1 sind vollständig, siehe `13_Phase-5/01_Reale_Geraete.md`.
2. **Die gesprochene Ausgabe von VoiceOver und TalkBack** ist nicht geprüft, weil sie nicht automatisierbar ist.
3. Die Einschränkungen der früheren Abnahmen gelten fort, soweit Nachträge sie nicht aufgehoben haben.

## Nach der Abnahme
Änderungen erscheinen nur noch als neue Version, mit Änderungsprotokoll (`12_Phase-13/04_Versionsuebersicht.md`) und voller Regression.
