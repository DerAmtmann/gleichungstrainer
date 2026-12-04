# Abnahme Version 1.2.5

| | |
|---|---|
| Datum | 2026-12-04 |
| Abgenommene Version | **1.2.5**. Sie ist inhaltlich identisch mit 1.2.5-rc.1 (Commit f257b07); neu sind nur die Versionsnummer und diese Dokumentation. |
| Entscheidung des Auftraggebers | „Ja, abnehmen“ auf die Frage „Nehmen Sie Version 1.2.5 ab?“ |
| Inhalt | Durchsicht des gesamten Quelltexts, Modulübersicht `src/README.md`, Bereinigung ohne Verhaltensänderung. Einzelheiten stehen in `01_Durchsicht_und_Bereinigung.md`. |
| Bedeutung | **Schlussstrich unter die Versionsreihe 1.2.** Die nächste wesentliche Phase beginnt nur nach ausdrücklicher Freigabe. |
| Online-Fassung | https://deramtmann.github.io/gleichungstrainer/ |
| Quellcode | Repository DerAmtmann/gleichungstrainer, Markierung `v1.2.5` |

## Grundlage
- **Node-Tests:** alle bestanden.
- **Verhaltensvergleich vor und nach der Bereinigung:** gleiche Codes.
- **Volle Regression Lauf 40:**
  - 1 650 Browsertests bestanden.
  - Die 5 Fehlschläge sind ausschließlich die bekannten Laborbefunde F07/F08.
  - Die Zeitüberschreitung von S16 unter WebKit tritt mit 1.2.4 gleich häufig auf (je 9/10).

## Vermerk: abgenommen mit folgenden Einschränkungen
1. **Reale Geräte** wurden mit dieser Version nicht erneut geprüft. Die Gerätetests zu 1.2.1 sind vollständig, siehe `13_Phase-5/01_Reale_Geraete.md`.
2. **Die gesprochene Ausgabe von VoiceOver und TalkBack** ist nicht geprüft, weil sie nicht automatisierbar ist.
3. **Befund `hatDezimal` bleibt offen:** In der Fehlerdiagnose zählt ein Bruch wie eine Dezimalzahl. Das betrifft nur die Auswahl der Meldung. Eine Änderung erfolgt nur auf Entscheidung des Auftraggebers in einer eigenen Version.
4. Die Einschränkungen der früheren Abnahmen gelten fort, soweit Nachträge sie nicht aufgehoben haben.

## Nach der Abnahme
Änderungen erscheinen nur noch als neue Version, mit Änderungsprotokoll (`12_Phase-13/04_Versionsuebersicht.md`) und voller Regression.
