# Tests ausführen (für Agenten/Entwickler – keine manuelle QA durch den Auftraggeber)

```powershell
npm ci
npx playwright install chromium firefox webkit
npm run test:integritaet      # Originale unverändert?
npx playwright test           # gesamte Matrix (startet den Server automatisch)
node tools/bericht.mjs        # BERICHT.md + zusammenfassung.json zum jüngsten Lauf
```

Einzelne Projekte: `npx playwright test --project=chromium`. Labor im Browser: `npm run serve`, dann `http://127.0.0.1:8178/labor/ML-0.1.3/` (Standard MathLive 0.107.1; `?ml=0.111.4` bzw. `?ml=0.101.0` zum Vergleich; ML-0.1.1/0.1.2 bleiben als Vorgängerstände erhalten).

Ergebnisse je Lauf unter `berichte/<lauf>/`: `BERICHT.md` (verständlich), `zusammenfassung.json`, `ergebnis.json`, `junit.xml` (maschinenlesbar), `html/` (interaktiv), `artefakte/` (Screenshots je Test, Traces bei Fehlern, Konsolen-/Netzwerkprotokolle).

Projekte: `chromium`, `firefox`, `webkit` (MathLive 0.107.1, festgelegt), `*-ml0.111.4`, `*-ml0.101.0` (Versionsvergleich), `sim-*` (Geräte-**Emulation**, keine realen Geräte), `original-ML-0.1.0-*` (Übergabeprüfung, lädt vom CDN).
