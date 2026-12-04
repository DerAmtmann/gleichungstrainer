# Abnahme Version 1.2.1

| | |
|---|---|
| Datum | 2026-12-04 |
| Abgenommene Version | **1.2.1**. Sie ist inhaltlich identisch mit 1.2.1-rc.1 (Commit d230bbf); neu sind nur die Versionsnummer und diese Dokumentation. |
| Entscheidung des Auftraggebers | „Ja, abnehmen“ auf die Frage „Nehmen Sie Version 1.2.1 ab?“ |
| Inhalt | Fehlerkorrektur: Die Umformung „· 1“ bzw. „: 1“ entfernt den Faktor 1 und wird angenommen, z. B. −7 = 1x → −7 = x (gelöst). Einzelheiten stehen in `01_Aenderungen.md`. |
| Online-Fassung | https://deramtmann.github.io/gleichungstrainer/ |
| Quellcode | Repository DerAmtmann/gleichungstrainer, Markierung `v1.2.1` |

## Grundlage
- **Neue Tests:** O05 (Schrittprüfung) und V07 (Oberfläche, 9 Browserprojekte) bestanden, mit Gegenprobe.
- **Volle Regression Lauf 30:**
  - Node-Tests alle bestanden.
  - 1 642 Browsertests bestanden; Trainer, gebündelte Fassung, Schnittstelle und Baukasten 478/478.
  - Die 6 Fehlschläge und der wackelige Test sind ausschließlich die bekannten Laborbefunde F07/F08 aus Phase 4.2.

## Vermerk: abgenommen mit folgenden Einschränkungen
1. **Reale Geräte** wurden mit dieser Version nicht erneut geprüft. Die Prüfung ist zusammen mit VoiceOver/TalkBack vorgesehen, sobald die Geräte vorliegen.
2. **Bildschirmleser** (VoiceOver, TalkBack) sind weiterhin ungeprüft.
3. Die Einschränkungen der früheren Abnahmen gelten fort, soweit Nachträge sie nicht aufgehoben haben.

## Nach der Abnahme
Änderungen erscheinen nur noch als neue Version, mit Änderungsprotokoll (`12_Phase-13/04_Versionsuebersicht.md`) und voller Regression.
