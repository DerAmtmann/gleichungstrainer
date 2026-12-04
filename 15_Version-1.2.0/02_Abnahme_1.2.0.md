# Abnahme Version 1.2.0

| | |
|---|---|
| Datum | 2026-12-04 |
| Abgenommene Version | **1.2.0**. Sie ist inhaltlich identisch mit 1.2.0-rc.1 (Commit 805ca75); neu sind nur die Versionsnummer und diese Dokumentation. |
| Entscheidung des Auftraggebers | „Ja, abnehmen“ auf die Frage „Nehmen Sie Version 1.2.0 ab?“ |
| Inhalt | Fünf Layout-Änderungen nach Durchsicht durch den Auftraggeber. Einzelheiten stehen in `01_Aenderungen.md`. |
| Online-Fassung | https://deramtmann.github.io/gleichungstrainer/ |
| Quellcode | Repository DerAmtmann/gleichungstrainer, Markierung `v1.2.0` |

## Inhalt der Version
1. Im Gleichungsfeld steht „umgeformte Gleichung“ (Platzhalter, Feldname und vier Rückmeldungen).
2. Der Fokusrahmen des Umformungsfelds ist in allen Leveln rundum sichtbar.
3. „✓ gelöst“ hinter der letzten Verlaufszeile entfällt.
4. Die Lösungsmenge wird mit 𝕃 (Doppelstrich, MathLive `\mathbb{L}`) bezeichnet.
5. Behoben: Auf kleinen Bildschirmen erschien die Belohnung außerhalb des sichtbaren Bereichs. Jetzt rollt die Seite bei Bedarf, sodass Belohnung und Rückmeldung zu sehen sind.

## Grundlage
- **Neue Tests V01–V06** bestanden, mit Gegenproben.
- **Volle Regression Lauf 29:**
  - Node-Tests alle bestanden.
  - 1 633 Browsertests bestanden; Trainer, gebündelte Fassung, Schnittstelle und Baukasten 469/469.
  - Die 6 Fehlschläge und der wackelige Test sind ausschließlich die bekannten Laborbefunde F07/F08 aus Phase 4.2: MathLive 0.111.4 und `sim-android-pixel7`.
- **Sichtprüfung im Browser** in Laptop- und Handygröße (375 × 812).

## Vermerk: abgenommen mit folgenden Einschränkungen
1. **Reale Geräte** (iPhone, iPad, Android-Telefon) wurden mit dieser Version nicht erneut geprüft. Zuletzt bestanden sie mit 1.0.0 (iOS) bzw. 1.1.0 (Android), siehe `13_Phase-5/01_Reale_Geraete.md`. Eine Wiederholung ist jederzeit wie in Phase 5 möglich.
2. **Bildschirmleser** (VoiceOver, TalkBack) sind weiterhin ungeprüft.
3. Die Einschränkungen der Abnahmen 1.0.0 und 1.1.0 gelten fort, soweit Nachträge sie nicht aufgehoben haben.

## Nach der Abnahme
Änderungen erscheinen nur noch als neue Version, mit Änderungsprotokoll (`12_Phase-13/04_Versionsuebersicht.md`) und voller Regression.
