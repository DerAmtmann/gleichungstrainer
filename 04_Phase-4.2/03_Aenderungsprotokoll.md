# Änderungsprotokoll

## ML-0.1.3 (Phase 4.2) – 2026-11-26
Anlass: Nutzerentscheidung „MathLive 0.107.1 pinnen“.

| Änderung | Anlass |
|---|---|
| `package.json`: `mathlive` = **0.107.1** (exakt); Vergleich `mathlive-0111` = 0.111.4, `mathlive-0101` = 0.101.0 | Versionsentscheidung; 0.111.4 bleibt für Regressionsbeobachtung künftiger Updates |
| Labor-Standardversion 0.107.1 | dto. |
| Eigener Komma-`keydown`-Handler entfernt, stattdessen dokumentiertes `MathfieldElement.decimalSeparator=','` | keine konkurrierenden Tastaturereignisse (Masterprompt §3.2) |

Komma-Verhalten (gemessen, alle Engines): `0,5` → `0{,}5`, `3,0` → `3{,}0`; `,5` → `,5` und `x,5` → `x,5` (gewöhnliches Komma, kein Dezimalkomma) → Parser (Phase 6) muss das als unvollständige Eingabe (E03) behandeln. Die virtuelle Komma-Taste fügt unverändert `{,}` ein.

## ML-0.1.2 (Phase 4.2) – 2026-11-26
Geändertes Modul: Eingabelabor (`labor/ML-0.1.2/index.html`), abgeleitet aus ML-0.1.1 (bleibt erhalten).

| Fehler (reproduziert) | Ursache | Korrektur | Test |
|---|---|---|---|
| Nach Tab zeigt das Labor weiter Feld A als aktiv, virtuelle Tasten schreiben in A, obwohl B den Fokus hat (nur MathLive 0.107.1, alle Engines) | MathLive 0.107.1 löst beim Tab-Wechsel **kein** `focus`/`focusin` aus (Sonde: 0 Ereignisse; 0.101.0/0.111.4: alle) | Aktives Feld zusätzlich bei `focusout` (nach Ereignisschleife) und unmittelbar vor jeder virtuellen Taste aus `document.activeElement` ableiten; `focus` zusätzlich zu `focusin` | F04 jetzt in allen Versionen bestanden |

Geprüft und verworfen: `MathfieldElement.plonkSound=null`/`keypressSound=null` gegen den AudioContext-Fehler – wirkungslos, weil MathLive im Plonk-Pfad `audioContext` vor der Tonprüfung anspricht. Zurückgenommen (keine ungeprüfte Designänderung an Tönen).

Testinfrastruktur: `retries: 1` – nur beim zweiten Versuch bestandene Tests erscheinen als FLAKY. AudioContext-Seitenfehler wird nur dann als „Umgebungsartefakt“ annotiert (nicht verschwiegen), wenn die Engine tatsächlich kein `AudioContext` besitzt (Playwright-WebKit unter Windows); jeder andere Seitenfehler lässt den Test scheitern.

## ML-0.1.1 (Phase 4.2) – 2026-11-26
Geändertes Modul: Eingabelabor (`labor/ML-0.1.1/index.html`), abgeleitet aus dem unveränderten `02_Entwicklung/MathLive-Test-ML-0.1.0.html`.

| Änderung | Anlass |
|---|---|
| MathLive lokal statt CDN, Auswahl `?ml=0.111.4 \| 0.107.1 \| 0.101.0`, Standard 0.111.4 | reproduzierbare, fest versionierte Umgebung; CDN-Pfad `dist/` existiert in neuen Versionen nicht |
| Angezeigte Version aus `MathfieldElement.version` statt fest im HTML | tatsächliche Version nachweisen |
| Unbekannte Version / Ladefehler → klare Fehlermeldung, Tasten bleiben gesperrt | kontrollierter Ladeausfall (Test D05/D06) |
| Diagnosetext enthält tatsächliche Version | Diagnose |

Unverändert übernommen: Feld- und Tastenaufbau (27 Tasten), Adapter, Komma-Behandlung, Fokuslogik, Diagnosefunktionen.

Neu (Infrastruktur): `package.json` + `package-lock.json` (exakte Versionen), `tools/server.mjs`, `tools/pruefe-originale.mjs`, `tools/bericht.mjs`, `playwright.config.js`, `tests/` (Eingabetests, Übergabeprüfung).

Offen für die nächste Laborversion (nach Versionsentscheidung): eigener Komma-`keydown`-Handler durch dokumentiertes `MathfieldElement.decimalSeparator=','` ersetzen und erneut testen.
