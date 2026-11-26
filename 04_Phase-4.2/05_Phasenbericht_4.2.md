# Phasenbericht 4.2 – Machbarkeit und Testinfrastruktur

Stand 2026-11-26 · Laborversion **ML-0.1.3** · **MathLive 0.107.1 exakt gepinnt** (Nutzerentscheidung) · maßgeblicher Lauf `berichte/lauf-08-vollmatrix-ML-0.1.3/` (BERICHT.md, zusammenfassung.json, ergebnis.json, junit.xml, html/, Screenshots je Test). Vorgängerlauf mit 0.111.4 als Standard: `berichte/lauf-06-vollmatrix-ML-0.1.2/`.

## 1. Was tatsächlich ausgeführt wurde
- Übergabe verifiziert: 11/11 SHA-256 identisch; Originale nach allen Arbeiten erneut unverändert.
- Reproduzierbare Umgebung: `package.json` + `package-lock.json`; MathLive 0.107.1 (Standard) sowie 0.111.4 und 0.101.0 als Vergleich lokal; Playwright 1.65.1 (Chromium 159, Firefox 159, WebKit 27.2); eigener HTTP-Server ohne Abhängigkeiten.
- Automatisierte Eingabetests mit echten Maus-, Touch- und Tastaturereignissen; Ergebnisprüfung ausschließlich über die öffentliche MathLive-API. 84 Testfälle × 12 Projekte + Original-Prototyp in 3 Engines = **1011 Testausführungen** (Lauf 08). Eine automatische Wiederholung; nur beim 2. Versuch bestandene Tests werden als FLAKY ausgewiesen.

## 2. Ergebnis (Lauf 08)

| MathLive | Umgebung | PASS | FAIL | FLAKY | SKIPPED |
|---|---|---:|---:|---:|---:|
| **0.107.1** | Chromium / Firefox / WebKit (lokal, Windows) | 250 | **0** | 0 | 2 |
| **0.107.1** | **simuliert:** Pixel 7, iPhone 14, iPad quer | 248 | 1 | 1 | 2 |
| 0.101.0 | Chromium / Firefox / WebKit | 250 | 0 | 0 | 2 |
| 0.111.4 | Chromium / Firefox / WebKit | 245 | 4 | 1 | 2 |
| 0.101.0 (CDN) | Original ML-0.1.0, 3 Engines | 3 | 0 | 0 | 0 |

SKIPPED = QWERTZ-Test (nur in Chromium per CDP simulierbar).

- **0.107.1, Desktop-Engines:** alle Prüfungen bestanden.
- **0.107.1, Pixel-7-Emulation:** F07 (0 ms) FAIL, F08 FLAKY – siehe Befund 2.
- **0.111.4:** F07/F08 – Fokusregression ab 0.108 (Zeichen landen im vorherigen Feld). Bleibt als Frühwarnprojekt für spätere Updates in der Matrix.

## 3. Bestandene Kernprüfungen (0.107.1, Chromium/Firefox/WebKit)
- Alle 27 Tasten einzeln mit exaktem LaTeX; = doppelt breit; keine Gemischte-Zahl-Taste; ⚡ fügt `\varnothing` (∅) ein, kein Blitz; 🔙 über `deleteBackward`.
- Alle Testausdrücke aus Masterprompt §29 (virtuell und physisch), Brüche inkl. verschachtelt, Nenner per Tap/Klick und Pfeiltaste, Wurzel, Potenzen, Dezimalkomma (virtuell, physisch über `decimalSeparator`, QWERTZ-Codes in Chromium).
- Cursor Anfang/Mitte/Ende, Pfeile, Pos1, Auswahl (Umschalt+Pfeil, Strg+A), Rücktaste/Entf einzeln, wiederholt, im Nenner, ganze Bruchstruktur (4 Rücktasten), leeres Feld, Klick-/Tap-Positionierung.
- Fokuswechsel A/B/C/D, virtuelle Tasten behalten Feld und Cursor, Wechsel virtuell/physisch, Tab, Enter (Inhalt unverändert), Klick außerhalb, sofortiges Tippen nach Klick (0/50/100 ms).
- Diagnose: Version, Testausdrücke, Leeren, Kopieren, kontrollierter Ladeausfall, unbekannte Version.
- Responsiv 320–1920 px: keine horizontale Seitenüberbreite, lange Ausdrücke scrollen im Feld.

## 4. Befunde
1. **Fokusregression ab MathLive 0.108** → Anlass der Versionsentscheidung (Details `02_MathLive_API_und_Version.md`).
2. **Touch-Tap + sofortige Hardwaretastatur (nur Android-Emulation):** Unmittelbar (0 ms) nach Tap gehen Zeichen verloren. Gezielter Vergleich (`berichte/lauf-09-pixel7-touch-*`, je 3 Wiederholungen): 0.101.0 verliert bis ≥ 100 ms, **0.107.1 nur bei 0 ms**, 0.111.4 schreibt bei 0 ms ins falsche Feld. Erstfokus direkt nach Laden (F08) in allen Versionen betroffen. Ob das auf realen Android-Geräten mit Tastatur auftritt, ist nur auf realen Geräten klärbar → Prüfpunkt für Phase 4.3/4.5.
3. **Tab bei 0.107.1:** löst kein `focus`/`focusin` aus → im Labor über `document.activeElement` behoben (ML-0.1.2).
4. **Schnittstelle Phase 6:** einstellige Brüche kompakt `\frac73`; Dezimalkomma `{,}` nur nach Ziffern, sonst gewöhnliches `,` (z. B. `,5`, `x,5`) → als unvollständig behandeln; Klammern bleiben erhalten; Exponent endet nach einer Ziffer.
5. **Tastengröße bei 320 px:** 37,5 × 48 px (WCAG-AA ≥ 24 px erfüllt, 44-px-Empfehlung nicht); ab 375 px erfüllt. Thema für Phase 10, unverändert.
6. **AudioContext:** MathLive greift beim „Plonk“-Ton ungeprüft auf Web Audio zu; im Playwright-WebKit unter Windows nicht vorhanden → als Umgebungsartefakt annotiert, nicht unterdrückt.
7. **Testinfrastruktur:** sporadische Zeitüberschreitungen in WebKit-Projekten unter Parallellast (seriell 0/30) – erscheinen ggf. als FLAKY.

## 5. Ausdrücklich NICHT getestet
- **Reale Geräte** (iPhone/iPad Safari, Android Chrome/Samsung Internet/Firefox, macOS Safari, Edge, Markenbrowser): kein Gerätecloud-Zugang → Blocker, siehe `04_Externe_Geraeteanbindung.md`.
- Native Bildschirmtastaturen, echte Touch-Gesten, physische QWERTZ-Hardware, AltGr.
- Simulierte Mobilprojekte sind **keine** Gerätetests; WebKit unter Windows ist **nicht** Safari.
- Keine Git-Versionierung (git nicht installiert).

## 6. Gate-Entscheidung
Phase 4.2 (lokale Infrastruktur, lokale Eingabetests, Versionsfestlegung) ist abgeschlossen. Phase 4.3 (externe reale Geräte) ist **blockiert** bis zur Kosten-/Zugangsfreigabe. Phase 5/6 werden nicht begonnen.
