# Phase 12 – Zusammenführung

Stand: 2026-11-30 · freigegeben durch den Auftraggeber („Ja, Phase 12 starten“, Frage: „Phase 12 (Zusammenführung und Online-Version) jetzt starten?“). Phase 5 (reale Geräte) bleibt weiterhin offen.

## Ergebnis
1. **Zentrale Ablaufsteuerung Z** (`src/ablauf/ablauf.js`): Alle Module sind über einen einzigen Zustandsautomaten verbunden.
2. **Zusammengeführte Nutzungsfassung** (`npm run baue` → `dist/`): eine HTML-Datei mit allen eigenen Modulen und dem gesamten CSS, daneben MathLive 0.107.1.
3. **Online-Fassung** auf GitHub Pages unter **https://deramtmann.github.io/gleichungstrainer/**. Sie wird bei jeder Änderung automatisch gebaut und vor der Veröffentlichung geprüft. Die Testkopie des Eingabelabors für reale Geräte bleibt unter `…/labor/ML-0.1.3/` erreichbar.

Der modulare Quellcode in `src/` bleibt die Entwicklungsgrundlage (§25); `dist/` und `_site/` werden nur erzeugt und nicht versioniert.

## Architektur nach der Zusammenführung
```text
trainer/index.html ─ Darstellung (M2: src/design)
src/oberflaeche/trainer.js ─ Darstellungsschicht: liest Eingaben, sendet Ereignisse, führt Effekte aus
   │  Ereignisse: level · neueAufgabe · pruefen(aufgabenNr, operation, gleichung, menge)
   ▼
src/ablauf/ablauf.js (Z) ─ einziger Ablaufzustand, ohne DOM und ohne Mathematik
   ├─ Generator M3 (src/generator)      neue Aufgabe je Level
   ├─ Schrittprüfung M5 (src/strategie) Schritt annehmen/ablehnen, Diagnose
   └─ Abschluss M8 (src/abschluss)      Endform, Rundung, Lösungsmenge, „belohnung“
   │  Effekte: anzeigen · rueckmeldung · leeren · fokus · belohnung(aufgabenNr) · belohnungAus
   ▼
M6 MathLive-Eingabe · M7 Tastatur · M9 Texte · M10 Belohnungen
```

Der Ablaufzustand umfasst Level, Aufgabe, Aufgaben-Nummer, Phase und Lösungsweg (mit Verlauf). Hinzu kommen aktives Feld, letzte Rückmeldung und der Belohnungsstatus.

| Phase | entspricht (Architektur) |
|---|---|
| `schritt` | EDITING_STEP |
| `loesungsmenge` | AWAITING_SOLUTION_SET |
| `geloest` | SOLVED |

Absicherungen (Architekturvorgabe „Doppelklick und asynchrone Ereignisse gegen veraltete taskId absichern“):
- Jedes Prüfereignis trägt die Aufgaben-Nummer. Veraltete Ereignisse und Ereignisse nach dem Abschluss ändern nichts.
- Abgelehnte Schritte ändern Verlauf und Eingaben nicht.
- Belohnung höchstens einmal je Aufgabe, zweifach gesichert: in Z und in M10.
- Ein Levelwechsel startet einen neuen Aufgabenzyklus.

Die Darstellungsschicht hält keinen eigenen Ablaufzustand mehr. Bisher lag er in `trainer.js` (Vorstufe aus Phase 10).

## Gebündelte Fassung (`tools/baue-trainer.mjs`)
- Bündelung mit **esbuild 0.28.2**: neue Entwicklungsabhängigkeit, exakt gepinnt, im Lockfile, nicht in der Nutzungsfassung enthalten. Das Bündel ist nicht verkleinert, damit es lesbar bleibt.
- `dist/index.html`, etwa 119 KB:
  - Seite aus `trainer/index.html`;
  - Original-CSS und `trainer.css` eingebettet;
  - alle Module als ein Skript.
- Das Bauskript prüft, dass sich die Seite außer an den drei Einsetzungsstellen um kein Zeichen von `trainer/index.html` unterscheidet.
- `dist/vendor/mathlive/0.107.1/` enthält MathLive samt Schriften (etwa 1,4 MB) und wird **relativ** eingebunden. So läuft die Fassung unter jeder Adresse und jedem Unterpfad, ohne fremde Server (kein CDN, keine Datenübertragung an Dritte).
- Eine vollständig eigenständige Offline-Datei ist laut Vorgabe nicht erforderlich. Sie wäre mit eingebetteten Schriften und MathLive etwa 2 MB groß und wurde deshalb nicht gebaut.

## Online-Fassung (GitHub Pages, kostenlos für öffentliche Repositories)
Workflow `.github/workflows/pages.yml`, ausgelöst bei Änderungen an `src/`, `trainer/`, `labor/` und an den Bauskripten:
1. `npm ci`, Unversehrtheit der Originale, Original-CSS-Prüfung.
2. Bauen (`tools/baue-pages.mjs`):
   - Trainer als Startseite;
   - Labor-Testkopie unverändert;
   - MathLive einmal unter `vendor/`.
3. Vor der Veröffentlichung unter dem echten Unterpfad `/gleichungstrainer/` in Chrome prüfen:
   - Labor (11 Tests);
   - Trainer WT01–WT05.
4. Nur wenn alles besteht: veröffentlichen.

## Geprüfte Beobachtung aus Phase 11
Das ✓ hinter bestätigten Verlaufsgleichungen steht in einer eigenen Zeile unter der Gleichung. Das ist **Verhalten des Originals** auf allen Bildschirmbreiten, in der ausgeführten Referenzdatei nachgemessen:
- Die Regel `.historyline:not(:last-child) .history-equation:after` setzt das ✓ als drittes Element in ein zweispaltiges Raster.
- Rasterzeilen bei 390 px und 1366 px: „Gleichung“ und „27 px“ (✓).

Es wurde deshalb bewusst nicht geändert (Bestandsschutz §20).
