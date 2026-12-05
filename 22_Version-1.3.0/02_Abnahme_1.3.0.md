# Abnahme Version 1.3.0

| | |
|---|---|
| Datum | 2026-12-05 |
| Abgenommene Version | **1.3.0**. Sie ist inhaltlich identisch mit 1.3.0-rc.1 (Commit 6e6e5f0); neu sind nur die Versionsnummer und diese Dokumentation. |
| Entscheidung des Auftraggebers | „Ich nehme 1.3.0 ab und danach führe die Abschlussprüfung durch.“ |
| Inhalt | Arbeitsblatt: 20 Gleichungen des gewählten Levels mit Lösungen als einseitiges PDF über den Druckdialog. Behoben: Die Gleichungshälften stehen jetzt auf einer Grundlinie. Einzelheiten stehen in `01_Arbeitsblatt.md`. |
| Quellcode | Repository DerAmtmann/gleichungstrainer, Markierung `v1.3.0` |

## Grundlage
- Node-Tests alle bestanden, einschließlich AW01–AW03.
- Volle Regression Lauf 43: 1 706 Browsertests bestanden. Die 6 Fehlschläge sind ausschließlich die bekannten Laborbefunde F07/F08. Trainer und gebündelte Fassung ohne Fehlschlag und ohne wackeligen Test.

## Vermerk: abgenommen mit folgenden Einschränkungen
1. **Reale Geräte** wurden mit dieser Version nicht geprüft, ebenso nicht der echte Druckdialog. Beides folgt in der Abschlussprüfung (1.3.1).
2. **Code-Durchsicht** der Änderungen seit 1.2.5 folgt in der Abschlussprüfung.
3. **Befund `hatDezimal` bleibt offen** bis zur Entscheidung des Auftraggebers.
4. Das Repository ist noch öffentlich.

## Nach der Abnahme
Auftrag: Abschlussprüfung vor der Veröffentlichung als Version 1.3.1.
