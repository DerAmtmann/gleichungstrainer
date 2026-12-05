# Abnahme Version 1.2.6

| | |
|---|---|
| Datum | 2026-12-05 |
| Abgenommene Version | **1.2.6**. Sie ist inhaltlich identisch mit 1.2.6-rc.2 (Commit 3b563af); neu sind nur die Versionsnummer und diese Dokumentation. |
| Entscheidung des Auftraggebers | „Ja, abnehmen“ auf die Frage „Nehmen Sie Version 1.2.6 ab?“ |
| Inhalt | Schutz der Nutzungsfassung (verkleinert, Vermerk „© 2026 mathe-abc.de“, MathLive-Lizenzhinweis); Abstände nach dem Lösen behoben; Rückmeldung direkt unter der fertigen Gleichung mit Lösung als Bruch und Dezimalzahl; ÷ der Zifferntastatur und ÷-Taste; Kurzanleitung Punkt 3; Belohnung bei „Bewegung reduzieren“ knapp 5 s animiert. Einzelheiten stehen in `01_Aenderungen.md`. |
| Online-Fassung | https://deramtmann.github.io/gleichungstrainer/ (solange das Repository öffentlich ist) |
| Quellcode | Repository DerAmtmann/gleichungstrainer, Markierung `v1.2.6` |

## Grundlage
- **Node-Tests:** alle bestanden.
- **Volle Regression Lauf 42:**
  - 1 675 Browsertests bestanden.
  - Die 6 Fehlschläge sind ausschließlich die bekannten Laborbefunde F07/F08.
  - Die gelegentliche Zeitüberschreitung von BF03 unter WebKit tritt mit 1.2.5 gleich häufig auf.

## Vermerk: abgenommen mit folgenden Einschränkungen
1. **Reale Geräte** wurden mit dieser Version nicht erneut geprüft. Die Gerätetests zu 1.2.1 sind vollständig, siehe `13_Phase-5/01_Reale_Geraete.md`.
2. **Die ÷-Taste der Zifferntastatur** ist automatisiert nachgestellt (Playwright), nicht auf dem Notebook des Auftraggebers gedrückt.
3. **Das Repository ist noch öffentlich.** Privat stellen ist der Schritt des Auftraggebers; danach prüft der Agent Hochladen und Erreichbarkeit.
4. **Befund `hatDezimal` bleibt offen**, wie bei 1.2.5.
5. Die Einschränkungen der früheren Abnahmen gelten fort, soweit Nachträge sie nicht aufgehoben haben.

## Nach der Abnahme
- Änderungen erscheinen nur noch als neue Version, mit Änderungsprotokoll (`12_Phase-13/04_Versionsuebersicht.md`) und voller Regression.
- **Als Nächstes geplant:** das Arbeitsblatt-Modul (Aufgaben mit Lösungen zum Ausdrucken). Der Bau beginnt erst nach ausdrücklicher Freigabe und nach Klärung von Platzierung, Rechenraum, Logo und LaTeX-Datei.
