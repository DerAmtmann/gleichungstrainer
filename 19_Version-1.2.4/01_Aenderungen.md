# Version 1.2.4-rc.1: Wurzeltaste mit echtem Wurzelzeichen

| | |
|---|---|
| Datum | 2026-12-04 |
| Anlass | Hinweis des Auftraggebers: Die Wurzeltaste der virtuellen Tastatur sah aus wie ein Wurzelzeichen, gefolgt von einem leeren Kästchen mit Überstrich. Gesucht war eine bessere Lösung mit MathLive oder LaTeX. |
| Grundlage | Version 1.2.3 (Markierung `v1.2.3`) |
| Status | **Abgenommen als 1.2.4 am 2026-12-04**, siehe `02_Abnahme_1.2.4.md` |

## Ursache
Die Beschriftung bestand bisher aus HTML-Ersatzzeichen (`src/tastatur/belegung.js`):
- dem Textzeichen √,
- einem Kästchen □,
- einer CSS-Linie über dem Kästchen.

Wurzelhaken und Überstrich waren deshalb nicht verbunden. Je nach Schrift saßen sie auch unterschiedlich hoch.

## Verglichene Varianten (Sichtprüfung im Browser)
Alle Varianten wurden von MathLive 0.107.1 als schreibgeschützte Formel auf der Taste gesetzt:

| Variante | LaTeX | Ergebnis |
|---|---|---|
| bisher | HTML √ + □ + Linie | Haken und Strich getrennt |
| **A (gewählt)** | `\sqrt{\square}` | Echtes Wurzelzeichen, der Strich reicht über das Kästchen. Es sieht so aus wie nach dem Einfügen im Eingabefeld. |
| B | `\sqrt{\placeholder{}}` | wie A, Kästchen etwas größer und blasser |
| C | `\sqrt{\phantom{0}}` | leere Wurzel ohne Kästchen, wirkt unvollständig |
| D | `\sqrt{x}` | missverständlich, die Taste fügt kein x ein |

## Änderung
- **`src/oberflaeche/trainer.js`:** Nach dem Laden von MathLive ersetzt der Trainer die Beschriftung der Wurzeltaste durch `statischeFormel('\sqrt{\square}')`. Das ist derselbe Weg wie beim Lösungsmengen-Symbol 𝕃 (seit 1.2.0), nur öffentliche MathLive-API.
  - Das Formelbild ist für Hilfsmittel verborgen (`aria-hidden`). Der Name der Taste für Bildschirmleser bleibt „Wurzel“.
  - Bis MathLive geladen ist, steht die bisherige Beschriftung als Ersatz da. Ohne MathLive ist die Tastatur ohnehin gesperrt.
- **`src/design/trainer.css`, Abschnitt 4:** Klicks auf das Formelbild gehen an die Taste (`pointer-events:none`).
- **Unverändert:**
  - Tastengröße (52 × 48 px wie die übrigen Tasten),
  - eingefügtes LaTeX (`\sqrt{#0}`),
  - Belegung und Reihenfolge der Tasten,
  - Bruchtaste,
  - das eingefrorene Labor ML-0.1.3.

## Tests
- **Erweitert O01** (`tests/oberflaeche/trainer.spec.js`). Die Wurzeltaste:
  - enthält genau eine MathLive-Formel `\sqrt{\square}` und keinen HTML-Ersatz mehr;
  - verbirgt die Formel für Hilfsmittel;
  - ist so groß wie die Taste „plus“;
  - fügt beim Klick auf das Formelbild eine Wurzel ein (Eingabe Wurzel, 2 → `\sqrt2`).
  - Bestanden in allen 9 Browserprojekten (Quell- und gebündelte Fassung).
- **Gegenprobe:** Ohne die Änderung in `trainer.js` schlägt O01 fehl (erwartet 1 Formel, gefunden 0).
- **Sichtprüfung** in der Quellfassung und der gebündelten Fassung (`dist/`): Die Taste zeigt das gesetzte Wurzelzeichen, die übrigen Tasten sind unverändert.

## Ergebnis
Lauf 39, `npm test`, lokal unter Windows, 2026-12-04, 34 Minuten. Bericht: `berichte/lauf-39-version-1.2.4/BERICHT.md`.

- **Node-Tests:** alle bestanden, einschließlich der Designprüfung und des Baukastens.
- **Browsertests:** 1 651 bestanden, 5 fehlgeschlagen, 2 wackelig, 32 übersprungen.
  - Trainer, gebündelte Fassung, Schnittstelle und Baukasten haben **keinen Fehlschlag und keinen wackeligen Test**.
  - Die 5 Fehlschläge sind ausschließlich die bekannten Laborbefunde F07/F08 aus Phase 4.2 (MathLive 0.111.4, `sim-android-pixel7`).
  - Die 2 wackeligen Tests liegen ebenfalls im eingefrorenen Labor (L04 unter WebKit mit MathLive 0.101.0, F08 unter Firefox mit MathLive 0.111.4). Beide bestanden in der Wiederholung. Das Labor nutzt die geänderten Dateien nicht.

**Nicht geprüft:** echte Geräte mit dieser Version. Geändert ist nur die Darstellung einer Tastenbeschriftung; die Gerätetests zu 1.2.1 liegen vor.
