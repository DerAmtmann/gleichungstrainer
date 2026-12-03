# Abnahme Version 1.0.0

| | |
|---|---|
| Datum | 2026-12-02 |
| Abgenommene Version | **1.0.0**, inhaltlich identisch mit 1.0.0-rc.2 (Commit d6277cd). Nur die Versionsnummer und diese Dokumentation sind neu. |
| Entscheidung des Auftraggebers | „Ja, jetzt abnehmen“, Antwort auf die Frage „Version 1.0.0 jetzt abnehmen (mit Vermerk ‚echte Handys ungeprüft‘)?“ |
| Online-Fassung | https://deramtmann.github.io/gleichungstrainer/ |
| Quellcode | Repository DerAmtmann/gleichungstrainer, Markierung `v1.0.0` |

## Grundlage
- **Abnahmematrix** (`01_Abnahmematrix.md`): mathematische, gestalterische und architektonische Kriterien erfüllt; technische Kriterien erfüllt in allen geprüften Umgebungen.
- **Phasenbericht 13** (`02_Phasenbericht_13.md`) mit allen tatsächlich ausgeführten Tests und Cloud-Läufen.

## Vermerk: ausdrücklich abgenommen mit folgenden Einschränkungen
1. **Reale Telefone und Tablets sind nicht geprüft**, ebenso echte Touch-Bedienung und Bildschirmleser.
   - Geprüft sind:
     - Chromium, Firefox, WebKit;
     - echtes Edge und Chrome (Windows);
     - echtes Safari (macOS);
     - emuliertes iPhone 14 und Pixel 7;
     - Android-Emulator.
   - Phase 5 bleibt offen. Sie wird nachgeholt, sobald Device Farm freigeschaltet ist; der tägliche Workflow `devicefarm-freischaltung.yml` prüft das automatisch.
2. Offene Befunde aus Phase 4.2, nur auf realen Geräten klärbar: Android mit Hardwaretastatur und Eingabe unmittelbar nach einem Tipp.
3. MathLive 0.107.1 gibt die Beschriftung der Eingabefelder nicht an sein internes Element weiter (Barrierefreiheit). Das liegt in der Bibliothek.
4. Gemischte Zahlen (2½) werden gemäß neuester Tastaturvorgabe nicht unterstützt und als unvollständige Eingabe (E03) abgelehnt.
5. Der Cloud-Lauf auf dem Apple-Silicon-Mac kam für 1.0.0-rc.1/-rc.2 mangels freier Rechner nicht zustande; zuletzt bestanden zu Phase 12. Der wöchentliche Lauf wiederholt ihn.

## Nachtrag 2026-12-03: reale Geräte (Phase 5)
Siehe `13_Phase-5/01_Reale_Geraete.md`.
- **iPhone 13 mini** (iOS 27.2.1): 14/14 bestanden in echtem Safari.
- **iPad 8. Generation** (iPadOS 18.6.2): 14/14 bestanden in echtem Safari.
- **Fingertest auf dem iPad** (Lauf 23):
  - Echte Tipps auf die Trainertasten wirken je genau einmal.
  - Befund: Die iPad-Bildschirmtastatur geht beim Antippen eines Feldes auf. Das ist wie im Original; keine Änderung.
- **Fingertest auf dem iPhone** (Lauf 24, in der Ecosia-App, also WebKit): Alle Tipps wirken je genau einmal, ein Wischen löst nichts aus.
- **Reales Android** (Läufe 26/27, Samsung Galaxy S10, Android 12, Chrome 158, geprüft mit Version 1.1.0):
  - Trainer und gebündelte Fassung je 32/32 bestanden.
  - Der Phase-4.2-Befund F07/F08 ist auf realer Hardware bestätigt: Bei einer Hardwaretastatur-Eingabe 0 ms nach einem Tipp gehen Zeichen verloren, ab 50 ms nicht mehr; nie landet ein Zeichen im falschen Feld. Im Trainer mit Bildschirmtastatur tritt das nicht auf; keine Korrektur nötig.
- **Weiterhin offen:** Bildschirmleser (VoiceOver, TalkBack).
- Kein Befund am Trainer, keine Korrekturversion nötig.

## Nach der Abnahme
- Änderungen nur noch als neue Version mit Änderungsprotokoll (`04_Versionsuebersicht.md`) und voller Regression (`npm test`, Cloud-Lauf).
- Ergebnisse von Phase 5 werden als Nachtrag zu dieser Abnahme dokumentiert. Falls sie Fehler zeigen, folgt eine Korrekturversion 1.0.x.
