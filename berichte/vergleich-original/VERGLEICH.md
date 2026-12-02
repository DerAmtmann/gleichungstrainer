# Vergleich Referenz P78/B201 ↔ neue Schrittprüfung (automatisch erzeugt, tools/vergleich-original.mjs)

Datum: 2026-12-02. Original im Browser (Chromium) über die eigene Oberfläche bedient; neu über src/strategie.

## Eingebaute Selbsttests des Originals (tatsächlich ausgeführt)

```json
{
  "runSelfTest": {
    "ok": true,
    "total": 5000,
    "level1": 1000,
    "level2": 1000,
    "level3": 1000,
    "level4": 1000,
    "level5": 1000,
    "steps": 5000,
    "solvedChecks": 10000,
    "errors": []
  },
  "testBracketPositions": {
    "ok": true,
    "positions": {
      "first": true,
      "middle": true,
      "last": true
    }
  },
  "testOperationSigns": "In dieser Aufgabe ist z die Lösungsvariable."
}
```

## Gleiche Fälle in beiden Fassungen

| Fall | fachliche Erwartung | Original | neu |
|---|---|---|---|
| 3x+6=15 | -6 → 3x=9 | richtiger Schritt → annehmen | angenommen: „Richtig – diese Äquivalenzumformung stimmt.“ | angenommen (P01) |
| 3x+6=15 | -6 → x=3 | falsche Operation trotz gleicher Lösung → ablehnen | abgelehnt: „Die Lösung ist zwar richtig, aber sie entsteht nicht durch die angegebene Umformung. Prüfe“ | abgelehnt (O01) |
| 3x+6=15 | :3 → x+6=5 | nur ein Summand geteilt → ablehnen | abgelehnt: „Noch nicht richtig: Die angegebene Umformung führt auf x + 2 = 5.“ | abgelehnt (D01) |
| 2x+2=8 | T → x+1=4 | T mit Wertänderung (gleiche Lösung) → ablehnen | abgelehnt: „Noch nicht richtig: Bei einer Termumformung muss jede Seite für sich denselben Wert behalt“ | abgelehnt (O01) |
| 3x+6=15 | T → 3x+6=15 | T ohne jede Änderung → ablehnen | abgelehnt: „Bei einer Termumformung muss der Term tatsächlich verändert werden, z. B. eine Klammer auf“ | abgelehnt (O04) |
| 3(x-2)=9 | T → 3x-6=9 | Klammer richtig aufgelöst → annehmen | angenommen: „Richtig – der Term wurde äquivalent umgeformt.“ | angenommen (P02) |
| 3(x-2)=9 | T → 3x-2=9 | Klammerfehler → ablehnen | abgelehnt: „Noch nicht richtig: Bei einer Termumformung muss jede Seite für sich denselben Wert behalt“ | abgelehnt (K01) |
| 3x+6=15 | *0 → 0=0 | Multiplikation mit 0 → ablehnen | abgelehnt: „Multiplikation mit 0 ist keine Äquivalenzumformung.“ | abgelehnt (E09) |
| 3x+6=15 | :0 → 3x+6=15 | Division durch 0 → ablehnen | abgelehnt: „Division durch 0 ist nicht erlaubt.“ | abgelehnt (E08) |
| 3x+6=15 | *x → 3xx+6x=15x | nichtlinear (·x) → ablehnen | abgelehnt: „Hier nur mit einer Zahl multiplizieren.“ | abgelehnt (E10) |
| 3x+6=15 | -6 → 3y=9 | falsche Variable → ablehnen | abgelehnt: „In dieser Aufgabe ist x die Lösungsvariable.“ | abgelehnt (E05) |
| 3x=2 | :3 → x=0,67 | korrekt gerundet (2 Stellen) → Abschluss | angenommen + Belohnung: „Richtig – die Gleichung ist vollständig gelöst. Lösung: 𝑥=23.“ | angenommen (P04) + Belohnung |
| 3x=2 | :3 → x=0,66 | falsch gerundet → ablehnen | abgelehnt: „Noch nicht richtig: Prüfe das Ergebnis deiner angegebenen Äquivalenzumformung noch einmal.“ | abgelehnt (Z03) |
| 3x=2 | :3 → x=0,7 | auf 1 Stelle gerundet → ablehnen | abgelehnt: „Noch nicht richtig: Prüfe das Ergebnis deiner angegebenen Äquivalenzumformung noch einmal.“ | abgelehnt (Z03) |
| 6x=4 | :6 → x=4/6 | richtig, aber ungekürzt → kein Abschluss (Hinweis) | abgelehnt: „Die Lösung ist mathematisch richtig, aber der Bruch ist noch nicht vollständig gekürzt. Kü“ | angenommen (B05) |
| 4x=2 | :4 → x=0,5 | exakte Dezimalzahl → Abschluss | angenommen + Belohnung: „Richtig – die Gleichung ist vollständig gelöst. Lösung: 𝑥=12.“ | angenommen (P03) + Belohnung |
| 2,5x=5 | :2,5 → x=2 | Dezimalkomma → Abschluss | angenommen + Belohnung: „Richtig – die Gleichung ist vollständig gelöst. Lösung: 𝑥=2.“ | angenommen (P03) + Belohnung |
| 3x+5=3x+7 | -3x → 5=7 | unlösbar: Aussage → Lösungsmenge erfragen, noch keine Belohnung | angenommen: „Richtig – diese Äquivalenzumformung stimmt.“ | angenommen (P01), Lösungsmenge erfragt |
| x+2=5 | -2 → 3=x | Seitenwechsel → Abschluss | angenommen + Belohnung: „Richtig – die Gleichung ist vollständig gelöst. Lösung: 𝑥=3.“ | angenommen (P03) + Belohnung |
