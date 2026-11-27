# Dauerhafte, nahezu kostenfreie Testumgebung für alle Mathematiktrainer

Vorgabe des Auftraggebers (2026-11-26): dauerhaft nutzbar, für mehrere Trainer (Gleichungs-, Nullstellen-, Termtrainer u. a.) wiederverwendbar, **höchstens 8 € pro Monat** zusätzlich.

## Ehrliche Einordnung
Für höchstens 8 € im Monat gibt es kein Abo mit realen Geräten; das günstigste kostet 20–70 €. Wir prüfen daher dauerhaft die **echten Browser-Engines auf ihren echten Betriebssystemen** kostenlos und setzen **reale Geräte nur punktuell** vor einer Freigabe an die Schülerinnen und Schüler ein, finanziert aus Freikontingenten bzw. Einzelminuten.

## Vier Stufen

| Stufe | Was wird geprüft | Echtheit | Kosten |
|---|---|---|---|
| 1. Lokal (vorhanden) | Chromium, Firefox, WebKit unter Windows; Geräte-Emulation | Engines, nicht Markenbrowser | 0 € |
| 2. Android-Emulator lokal | **echtes Chrome für Android** in Android (Playwright, „experimentell“), auch Hoch-/Querformat und Tablet-Größen | echtes Android + echter Browser, virtuelle Hardware | 0 €; einmalig Admin-Freigabe (Windows-Hypervisor-Plattform), ca. 5–10 GB |
| 3. GitHub Actions (Cloud) | **echtes Safari auf macOS**, **Safari im iOS-/iPadOS-Simulator** (laut Apple safaridriver vorgesehen, praktisch noch zu prüfen), **echtes Edge und Chrome auf Windows** | echte Browser auf echten Betriebssystemen; iOS als Simulator | 0 € bei öffentlichem Repository; privat: 12 $ Freikontingent/Monat (~190 macOS-Minuten). **Ohne hinterlegtes Zahlungsmittel wird die Nutzung beim Erreichen des Kontingents gesperrt, nicht berechnet** |
| 4. Reale Geräte punktuell | echte iPhones/iPads/Android-Geräte, echte Touch-Bedienung | real | AWS Device Farm: 1.000 Minuten einmalig frei, danach 0,17 $/Minute. Budgetrahmen 8 €/Monat ≈ 45 Gerätminuten/Monat im Mittel. AWS-Budgetalarm bei 5 € einrichten. |

## Umsetzungsstand (2026-11-27)
| Baustein | Stand | Nachweis |
|---|---|---|
| git, Repository | öffentlich auf GitHub: `DerAmtmann/gleichungstrainer` (kein Zahlungsmittel nötig, Actions für öffentliche Repositories kostenlos) | `git log` |
| Echtes Edge 158 / Chrome 157 (lokal installiert) | in Playwright-Matrix, **168/168 bestanden** | `berichte/lauf-10-edge-chrome/` |
| WebDriver-Kerntests (für Safari) | 11 Tests (W00 Diagnose, W01–W10); lokal in echtem Chrome und Edge bestanden | `npm run test:webdriver` |
| GitHub-Actions-Workflow | läuft bei jeder Änderung und **wöchentlich** (Mo 05:17 UTC). Läufe 1–11 am 2026-11-27 | `.github/workflows/browsertests.yml`, Ergebnisse als öffentliche Annotationen |
| Linux (Chromium, Firefox, WebKit) | Playwright-Suite **in allen Läufen bestanden** | GitHub Actions |
| Windows (echtes Edge, echtes Chrome) | Playwright-Suite **in allen Läufen bestanden** | GitHub Actions |
| **Echtes Safari macOS** | **Safari 26.6 / macOS 15.7 (Intel) und Safari 27.2 / macOS 26.7 (Apple Silicon): WebDriver-Kerntests 11/11 bestanden** (Läufe 8–11). Apple-Silicon-Macs bei GitHub oft ausgelastet → Intel- und Apple-Silicon-Mac parallel | Annotationen `safari` |
| Safari im iOS-Simulator (iPhone 17 Pro, iPad Pro 13", iOS 26.2/26.5) | Simulator startet, Sitzung entsteht (gelegentlich Zeitüberlauf). Laden, Version, 27 Tasten, keine Überbreite **bestanden**. Eingabetests **nicht aussagekräftig**: Diagnose W00 zeigt, dass ferngesteuerte Tipps im Simulator **kein einziges Ereignis** (kein `pointerdown`/`touchstart`/`click`) an der Seite auslösen; per Skript ausgelöste Taste fügt korrekt ein („8“). ⇒ Grenze der safaridriver-Simulatorsteuerung, **kein Trainerbefund**. Schritte bleiben als Diagnose (dürfen fehlschlagen) | Annotationen `safari-iphone-sim`, `safari-ipad-sim`, `Diagnose …` |
| **Offener iOS-Prüfpunkt (Stufe 4, vor Schülerfreigabe zwingend)** | Die Trainer-Tasten rufen bei `pointerdown` `preventDefault()` auf (Fokus bleibt im Formelfeld) und fügen erst bei `click` ein. Ob ein **echter Finger-Tipp** unter iOS/iPadOS dabei zuverlässig `click` auslöst, ist ungeprüft – nur auf realem iPhone/iPad nachweisbar | – |
| Android-Emulator, Einrichtung | Befehle: `npm run android:start`, `npm run test:android`, `npm run android:stop`. JDK 21 und Android-Kommandozeilenwerkzeuge unter `%USERPROFILE%\Android` installiert (nicht unter `AppData`: die als App-Paket installierte Claude-App wird dort von Windows in einen privaten Paketordner umgeleitet, den andere Programme nicht sehen); eingerichtet (Hypervisor war bereits aktiv; Lizenzen in neuer Android-CLI ohne separate Abfrage) | – |
| Android-Emulator, Ergebnis (2026-11-27) | Pixel 7, Android 16, **echtes Chrome 133** (im Abbild mitgeliefert, ohne Play Store nicht aktualisierbar), Playwright `_android`. **Alle Tests mit Antippen und Trainer-Bildschirmtastatur bestanden.** Tests mit physischen Tastenereignissen (Tippen, Pfeile, Rück-/Entf-/Eingabetaste) **schlagen im Emulator fehl** (lauf-11: 67/14/3, lauf-12: 63/20/1). Befund: Die `keydown`-Ereignisse erreichen das Feld, MathLive fügt aber nichts ein (kein `input`-Ereignis); gilt für CDP- und `adb input`-Tasten. Behobene Störquellen: Chrome-Dialog „notifications“ (nahm den Fensterfokus), Übersetzungsleiste. **Ursache ungeklärt** (Emulator/Software-Grafik oder MathLive mit Hardwaretastatur auf Android) → Prüfpunkt Stufe 4: Android-Tablet mit Bluetooth-Tastatur | `berichte/lauf-11-android-emulator/`, `berichte/lauf-12-android-emulator/` |
| AWS Device Farm (Stufe 4) | **vorbereitet** (2026-11-27): Pages-Testkopie, Touch-Tests G00–G10 (lokal im Emulator 11/11), Workflow mit Kostenschutz; wartet auf AWS-Konto und Secrets des Auftraggebers | `04_Phase-4.2/08_Geraetetest_AWS.md` |

## Was dauerhaft bleibt
- Eine gemeinsame Testsuite-Struktur, wiederverwendbar für alle Trainer (MathLive-Eingabe, Tastatur, Responsivität); trainerspezifische Fachtests getrennt.
- Ein Befehl startet Stufen 1–2 lokal; Stufe 3 läuft automatisch bei jeder Änderung in GitHub; Stufe 4 nur auf ausdrückliche Freigabe vor einer Veröffentlichung.

## Restrisiko (offen benannt)
Stufen 1–3 decken Browser-Engines und Betriebssysteme gut ab, aber nicht die echte Hardware (Touch-Latenz, native Bildschirmtastatur, Hersteller-Browser wie Samsung Internet). Diese Lücke schließt nur Stufe 4 – deshalb dort mindestens je ein iPhone, ein iPad und ein Android-Gerät vor jeder Freigabe an Schüler.

## Was der Auftraggeber einmalig tun muss
1. Freigabe: git installieren (`winget install Git.Git`).
2. Kostenloses GitHub-Konto anlegen (ohne Zahlungsmittel → keine Kosten möglich); Entscheidung öffentliches oder privates Repository.
3. Freigabe für Android-SDK-Download und einmaliges Aktivieren der Windows-Hypervisor-Plattform (Adminrechte, Neustart).
4. Erst später (vor der ersten Schülerfreigabe): AWS-Konto für Stufe 4 – erfordert ein Zahlungsmittel; Budgetalarm wird eingerichtet.

## Quellen
- GitHub Actions Abrechnung: https://docs.github.com/en/billing/concepts/product-billing/github-actions
- Playwright Android: https://playwright.dev/docs/api/class-android
- AWS Device Farm Preise: https://aws.amazon.com/device-farm/pricing/
- Safari WebDriver (Simulator-Unterstützung noch praktisch zu prüfen): https://developer.apple.com/documentation/webkit/testing-with-webdriver-in-safari
