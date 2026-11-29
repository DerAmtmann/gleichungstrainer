# Phasenbericht Phase 10 – Design und Tastatur

Datum: 2026-11-29 · Windows 11, Node.js 26.13.0, Playwright 1.65.1, MathLive 0.107.1. Kern, Generator, Schrittprüfung und Abschluss sind unverändert. Das Labor ML-0.1.3 ist unverändert.

## 1. Ergebnis
Der Trainer läuft unter `/trainer/` im Originaldesign mit MathLive-Eingabe und der Tastatur nach Ihrer neuesten Vorgabe. Alle bisherigen Module sind angebunden. Ein Schüler kann jede Aufgabe aller Level vollständig lösen:
- Schritt eingeben und prüfen;
- Rückmeldung erhalten, Fehler korrigieren;
- Abschluss erreichen;
- bei Sonderfällen die Lösungsmenge über ∅/ℝ angeben.

Das Original-CSS wird automatisch und byte-genau aus der Referenzdatei übernommen. Alle Abweichungen sind einzeln begründet (`01_Design_und_Tastatur.md`).

## 2. Tatsächlich ausgeführte Tests
| Test | Ergebnis |
|---|---|
| `npm run test:design`: `src/design/original.css` = `<style>`-Block der Referenzdatei (SHA-256 der Quelle = registrierte Prüfsumme) | bestanden |
| `tests/oberflaeche/trainer.spec.js` O01–O09 und L (7 Bildschirmgrößen 320–1366 px), siehe unten | **78/78 bestanden, ohne Wiederholung**, 2 bewusst übersprungen (physische Tastatur auf simulierten Telefonen) – Lauf `berichte/lauf-16-oberflaeche` |
| dieselben WebKit-Tests seriell, dreifach wiederholt (`--repeat-each=3`, ohne Wiederholung) | 93/93 bestanden |
| `tests/webdriver/trainer.test.mjs` WT01–WT05 (für echtes Safari in der Cloud), lokal im echten Edge 158 | 5/5 bestanden |
| **Cloud (GitHub Actions, Lauf 46311314588):** Trainer WT01–WT05 im **echten Safari** | **5/5 in Safari 26.6 (macOS 15.7, Intel) und 5/5 in Safari 27.2 (macOS 26.7, Apple Silicon)** |
| Cloud: Linux (Kern, Generator, Schrittprüfung, Abschluss, Oberfläche in Chromium/Firefox/WebKit, Labor), Windows (echtes Edge und Chrome) | alle Jobs erfolgreich |
| Regression Eingabelabor und Schnittstelle (Chromium, Firefox, WebKit) | 267 bestanden, 1 Wiederholung (WebKit L04, Zeitüberschreitung unter Parallellast – bekannt seit Phase 6) – Lauf `berichte/lauf-16-regression-labor` |
| Regression Originale 11/11, Kern 54/54, Generator 20/20, Schrittprüfung 48/48, Abschluss 21/21 | bestanden |

Die Oberflächentests O01–O09 prüfen in Chromium, Firefox, WebKit, simuliertem iPhone 14 und simuliertem Pixel 7, ohne Seiten- oder Konsolenfehler:
- Aufbau: Originalwerte, 27 Tasten in Vorgabereihenfolge, doppelt breites =, Operationsfeld rechts vom Strich.
- Vollständiger Lösungsweg mit virtueller Tastatur bis „vollständig gelöst“; Belohnungssignal genau einmal.
- Fehler: rote Meldung, Verlauf und Eingaben bleiben erhalten, Korrektur mit 🔙.
- Physische Tastatur:
  - Enter wechselt bzw. prüft;
  - „/“ ergibt einen Bruch, „:“ eine Division;
  - Variable y.
- T-Taste, Klammerfehler K01, richtige Termumformung.
- Unlösbare Gleichung: Lösungsmengenfeld erscheint, ℝ falsch, ⚡ (∅) richtig.
- Allgemeingültige Gleichung mit ℝ; gerundete Lösung mit ≈ im Verlauf; ungekürzter Bruch als orangefarbener Hinweis.
- Level, neue Aufgabe, Hintergrundfarbe auch nach Neuladen.
- Virtuelle Tasten behalten Fokus und Zielfeld.

Die Layouttests prüfen 320, 360, 390, 414, 768, 1024 und 1366 px Breite:
- keine Überbreite;
- alle 27 Tasten im Bild;
- kleinste Taste mindestens 40 px.

Simulation: iPhone 14 und Pixel 7 sind Emulationen, keine realen Geräte. Das echte Safari unter macOS ist im Cloud-Lauf bestanden. Die iOS-Simulatoren dienen weiterhin nur der Diagnose: Ferngesteuerte Tipps wirken dort nicht (Befund seit Phase 4.2), daher schlagen dort wie bisher die Tippproben fehl. Reale Telefone sind nicht getestet, Phase 5 bleibt offen.

**Umgebungsgrenze:** Playwright-WebKit unter Windows hat kein AudioContext; MathLive greift beim Löschen ungeprüft darauf zu (Befund seit Phase 4.2). Nur diese eine Meldung, nur in dieser Umgebung, ist von der Prüfung „keine Konsolenfehler“ ausgenommen und wird im Bericht vermerkt. Echtes Safari besitzt AudioContext.

Fehler während der Entwicklung (behoben, Tests danach erneut ausgeführt):
1. **Oberfläche:** Das Operationsfeld wurde vor dem Laden von MathLive erzeugt. Eingaben waren dadurch nicht lesbar („Gib zuerst eine Umformungsoperation ein“). Behoben durch `customElements.upgrade` vor der Konfiguration.
2. **Oberfläche:** MathLive-Felder waren 58 statt 47 px hoch; der Innenabstand ist jetzt angepasst.
3. **Oberfläche:** Lange Gleichungen wurden bei 320 px abgeschnitten bzw. liefen unter das Operationsfeld. Jetzt brechen sie nach „=“ um.
4. **Tests, nicht Oberfläche:**
   - fehlende Reaktionszeit nach einem Feldwechsel per Enter;
   - Cursor nach einem Klick in der Feldmitte statt am Ende;
   - eine Rücktaste zu viel.

## 3. Nicht getestet / Einschränkungen
- Belohnungsanimationen: Phase 11.
- Eine gebündelte Einzeldatei bzw. Online-Veröffentlichung des Trainers fehlt noch: Phase 12. Der Trainer lädt MathLive derzeit vom Projektserver.
- Gemischte Zahl: weiterhin vorläufig E03.
- Die Formeln im Verlauf sind schreibgeschützte MathLive-Felder; für Bildschirmleser ist das noch nicht eigens geprüft (Phase 13).

## 4. Gate
Phase 10 ist technisch abgeschlossen. Nächste wesentliche Phase: **Phase 11 Übernahme der Belohnungsanimationen**, nur nach ausdrücklicher Freigabe.
