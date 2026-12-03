# Abnahme Version 1.1.0

| | |
|---|---|
| Datum | 2026-12-03 |
| Abgenommene Version | **1.1.0**. Sie ist inhaltlich identisch mit 1.1.0-rc.1 (Commit 5ab9a27); neu sind nur die Versionsnummer und diese Dokumentation. |
| Entscheidung des Auftraggebers | „Ja, abnehmen“ auf die Frage „Nehmen Sie Version 1.1.0 mit dem Baukasten ab?“ |
| Inhalt | Gemeinsamer Baukasten nach Vorgabe §24 (`src/baukasten/`), ohne Verhaltensänderung des Trainers. Einzelheiten stehen in `01_Baukasten.md`. |
| Online-Fassung | https://deramtmann.github.io/gleichungstrainer/ |
| Quellcode | Repository DerAmtmann/gleichungstrainer, Markierung `v1.1.0` |

## Grundlage
- **Regelprüfung AB01–AB04:** bestanden, mit Gegenprobe.
- **Prüfseite BK01–BK04:** 16/16 in Chromium, Firefox, WebKit und auf dem simulierten iPhone 14.
- **Volle Regression Lauf 25:**
  - Node-Tests alle bestanden.
  - 1 588 Browsertests bestanden.
  - Die 6 Fehlschläge und der wackelige Test sind ausschließlich die bekannten Laborbefunde F07/F08 aus Phase 4.2: MathLive 0.111.4 und `sim-android-pixel7`.
- **Cloud-Lauf zum Commit 5ab9a27:**
  - Linux (Chromium, Firefox, WebKit) und Windows (echtes Edge und Chrome): bestanden.
  - Pages-Bereitstellung: bestanden.

## Vermerk: abgenommen mit folgenden Einschränkungen
1. **macOS:** Beide macOS-Läufe (echtes Safari, iOS-Simulator) wurden abgebrochen, weil GitHub keinen Rechner zugeteilt hat. Es gibt also kein Testergebnis. Der wöchentliche Lauf wiederholt sie. Unabhängig davon bestand echtes Safari auf realem iPhone und iPad in Phase 5, allerdings mit Version 1.0.0.
2. **Reales Android** war zum Zeitpunkt der Abnahme ungeprüft. **Nachtrag 2026-12-03:** Version 1.1.0 wurde auf einem Samsung Galaxy S10 geprüft (Läufe 26/27). Trainer und gebündelte Fassung bestanden je 32/32. Einzelheiten stehen in `13_Phase-5/01_Reale_Geraete.md`.
3. **Der Formel-Einleser des Baukastens lehnt Potenzen ab** (E06), wie es der lineare Trainer verlangt. Künftige Trainer mit Potenzen erweitern ihn.
4. Die Einschränkungen der Abnahme 1.0.0 (`12_Phase-13/06_Abnahme.md`) gelten fort, soweit die Nachträge zu Phase 5 sie nicht aufgehoben haben.

## Nach der Abnahme
Änderungen erscheinen nur noch als neue Version, mit Änderungsprotokoll (`12_Phase-13/04_Versionsuebersicht.md`) und voller Regression.
