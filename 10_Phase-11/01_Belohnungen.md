# Phase 11 – Übernahme der Belohnungsanimationen (Modul M10)

Stand: 2026-11-30 · freigegeben durch den Auftraggeber („Ja, Phase 11 starten“). Phase 5 (reale Geräte) bleibt weiterhin offen.

## Bestandsaufnahme der Referenz (§22)
Quelle: `01_Originale/Gleichungstrainer_P78_B201(2).html`. Die Datei wurde vollständig nach Belohnungen, Animationen, Tönen, GIFs, Vibration und Glückwunschtexten durchsucht. Gefunden wurde genau **eine** Belohnungssequenz, „Offline-Belohnung: vollständig im HTML, keine externen GIFs nötig“.

| Bestandteil | Original | Übernahme |
|---|---|---|
| Figuren | `rewardFigures = ["🦄","🎂","🎈","🌟","🏆","🎉"]` | `BELOHNUNGSFIGUREN`, gleiche Reihenfolge |
| Zufallsauswahl | `rewardFigures[Math.floor(Math.random()*6)]`, gleichverteilt | identisch (`waehleFigur`); `Math.random` wird wie im Original erst beim Aufruf gelesen |
| Grafische Elemente | Kreis `.reward-burst` (170 px, `role="img"`, `aria-label="Belohnung für die gelöste Aufgabe"`) mit Figur (82 px, Schatten) und vier Sternen ✨ ⭐ ⭐ ✨ | identisches Markup (`belohnungsHtml`) |
| Einblendung | `reward-pop` 0,55 s, `cubic-bezier(.2,.9,.3,1.25)`: von 25 % Größe und −8° über 108 % und 3° auf 100 % | wörtlich im Original-CSS (`src/design/original.css`) |
| Schweben der Figur | `reward-float` 1,2 s, endlos, hin und her (±3°, +4/−7 px) | wörtlich |
| Funkeln der Sterne | `reward-spark` 1,15 s, endlos, Verzögerungen 0 / 0,22 / 0,42 / 0,62 s | wörtlich |
| Handygröße (≤ 760 px) | Bereich 170 px, Kreis 155 px, Figur 72 px | wörtlich |
| Ort | `#successReward` direkt unter dem Verlauf (`#task`), `aria-live="polite"` | identisch (`trainer/index.html`) |
| Neustart der Einblendung | Reflow erzwingen, Animation kurz auf `none` setzen | identisch |
| Ausblenden | `hideReward()` bei jeder neuen Aufgabe (auch bei Levelwechsel): verstecken und leeren | `zuruecksetzen()` in jeder neuen Aufgabe |
| Texte | Die Belohnung selbst hat keinen Text. Der Erfolgstext steht in der Rückmeldung (M9). | unverändert |
| Töne, GIFs, Bewegungsreduktion | nicht vorhanden | nicht hinzugefügt (Vorgabe: nichts neu erfinden) |

## Modul
`src/belohnung/belohnungen.js` (M10, Version 0.8.0-entwurf) ist ohne Importe und kennt weder Mathematik noch MathLive.

| Funktion | Bedeutung |
|---|---|
| `erstelleBelohnung(bereich)` | richtet den Belohnungsbereich ein (Original `setupRewardArea`) |
| `zeige(aufgabenId)` | Original `showReward`; liefert die gezeigte Figur oder `null`, wenn diese Aufgabe schon belohnt wurde |
| `verberge()` | Original `hideReward` |
| `zuruecksetzen()` | neue Aufgabe: ausblenden und für die nächste Aufgabe freigeben |

Die **einzige Ergänzung** gegenüber dem Original: Je Aufgaben-Kennung gibt es höchstens eine Belohnung (§22 „keine doppelten Belohnungen“). Das Original hatte diese Sperre nicht.

Die Ablaufsteuerung (`src/oberflaeche/trainer.js`) gibt jeder Aufgabe eine fortlaufende Nummer. Sie ruft `zeige` nur auf, wenn der Lösungsabschluss (M8) `belohnung: true` meldet:
- eindeutige Lösung in Endform (P03);
- korrekt gerundete Lösung (P04);
- bei Sonderfällen erst die richtige Lösungsmenge (P05/P06), nicht schon die Aussage 5 = 7.

Für Hinweise (ungekürzter Bruch, nicht vereinfachte Zahl) gibt es keine Belohnung.

## Bilder
| Ansicht | Bild |
|---|---|
| Desktop 1366 × 768 | `bilder/belohnung-1366x768.png` |
| Smartphone 390 × 844 (Emulation Pixel 7) | `bilder/belohnung-390x844.png` |
