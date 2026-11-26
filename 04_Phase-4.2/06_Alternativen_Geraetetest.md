# Alternativen zu BrowserStack für reale Gerätetests

Anlass: Auftraggeber lehnt BrowserStack Automate (~175 $/Monat) als zu teuer ab (2026-11-26).
Preise vom 26.11.2026, soweit nicht anders vermerkt von den offiziellen Anbieterseiten gelesen; vor einer Bestellung erneut prüfen.

## Grundgedanke: Kampagnen statt Abo
Reale Geräte werden nicht laufend gebraucht, sondern an wenigen Abnahmepunkten: Eingabeabnahme (Phase 4.5/5), Design/Tastatur (Phase 10) und Endabnahme (Phase 13). Alles andere läuft kostenlos lokal (Playwright-Matrix, bereits vorhanden). Ein kurzfristig buchbarer, monatlich kündbarer Dienst für jeweils einen Monat genügt.

## Optionen

| Option | Reale Geräte? | Kosten | Bewertung |
|---|---|---|---|
| **TestingBot – 14-Tage-Testzugang** | ja: Safari auf echten iPhones/iPads, Chrome auf echten Android-Geräten (Appium); Chrome auf echtem Android auch mit Playwright; Tunnel für lokale Seiten | **0 €** (laut FAQ ohne Kreditkarte; Minutenkontingent nicht angegeben) | **Empfohlen als erster Schritt** – erste echte Gerätetests ohne Kosten |
| **TestingBot Automated, monatlich** | ja (wie oben), 1 parallele Sitzung, 1000 Automatisierungsminuten/Monat | **70 €/Monat** monatlich kündbar (50 €/Monat bei Jahreszahlung), zzgl. 21 % MwSt. ohne USt-ID | Für Abnahmekampagnen: 3 Kampagnen ≈ 210 € netto statt ~2.100 $/Jahr |
| **AWS Device Farm** | ja (Appium, Web-Apps auf echten iOS/Android-Geräten) | **1.000 Gerätminuten einmalig kostenlos**, danach 0,17 $/Minute | Gute Ergänzung; AWS-Konto mit Zahlungsmittel nötig; Seite muss öffentlich erreichbar sein (kein lokaler Tunnel dokumentiert, nur VPC) |
| TestingBot Pay-as-you-go | laut Seite „Geräte + Simulatoren/Emulatoren“, nicht ausdrücklich reale Geräte | 60 € für 1.000 Minuten, verfällt nicht | Erst nach Klärung beim Anbieter, ob reale Geräte enthalten sind |
| **Android-Emulator lokal** (Android SDK, echter Chrome für Android) | **nein** – Emulator, aber echte Android-Browser-Engine statt Desktop-Emulation | 0 €; ca. 5–10 GB Download, Admin-Rechte zum Aktivieren der Windows-Hypervisor-Plattform, Neustart | Sinnvolle kostenlose Zwischenstufe; ersetzt keine realen Geräte. Rechner geeignet: Virtualisierung im BIOS aktiv, 16 GB RAM, 230 GB frei; Hypervisor derzeit nicht aktiv |
| iOS-Simulator (Safari) über GitHub-Actions-macOS | **nein** – Simulator, aber echtes iOS-Safari-WebKit | ggf. 0 € (öffentliches Repository; Freiminuten nicht verifiziert) | Erfordert GitHub-Konto und git; später prüfbar |

Nicht verifiziert: Verfügbarkeit von Samsung Internet und Firefox für Android bei TestingBot/AWS.

## Testzugang TestingBot – Bedingungen (gelesen 26.11.2026)
- Keine Kreditkarte nötig (Preis-FAQ und Registrierungsseite). Ohne hinterlegtes Zahlungsmittel kann nichts abgebucht werden; ob der Zugang danach abläuft oder herabgestuft wird, steht auf keiner Seite ausdrücklich. Kostenpflichtig wird es nur durch eine aktive Buchung („upgrade“).
- Laufzeit widersprüchlich: Preis-FAQ „14 Tage“, Registrierungsseite „28 Tage“.
- Umfang laut Registrierungsseite: **100 Testminuten**, 1 parallele Sitzung. Ob reale Geräte im Testzugang enthalten sind, ist **nicht angegeben** → erste Prüfung nach Anmeldung.
- Registrierung: Firmenname, E-Mail, Passwort, Vor-/Nachname, Zustimmung zu AGB/Datenschutz; alternativ Google/GitHub-Anmeldung. Ohne aktives Abo kann ein Konto nach 180 Tagen Inaktivität gelöscht werden (AGB §11).
- Folge für die Planung: 100 Minuten reichen nur für einen Kernsatz von Tests auf etwa 4–5 Geräten, nicht für die volle Matrix.

## Vorgeschlagener Ablauf
1. **Jetzt, kostenlos:** TestingBot-Testzugang (14 Tage). Der Auftraggeber legt das Konto selbst an (E-Mail-Bestätigung) und setzt `TESTINGBOT_KEY` und `TESTINGBOT_SECRET` als Benutzer-Umgebungsvariablen – nie im Chat oder in Dateien. Der Agent ergänzt die Testsuite um einen WebdriverIO/Appium-Lauf auf realen Geräten (iPhone Safari, iPad Safari, Android Chrome, ggf. Android-Tablet), prüft vorher die tatsächlich verfügbare Gerätematrix und berichtet je Gerät (real, Anbieter, OS-/Browserversion, Datum).
2. **Wenn das Testkontingent nicht reicht:** einen Monat TestingBot Automated (70 € + MwSt.) nur nach ausdrücklicher Freigabe, danach kündigen. Alternativ AWS Device Farm mit 1.000 Freiminuten.
3. **Optional, kostenlos:** Android-Emulator lokal für schnelle Zwischenprüfungen mit echtem Android-Chrome (Freigabe für Download und Admin-Einstellung nötig).

## Quellen
- https://testingbot.com/pricing · https://testingbot.com/features/automation/appium · https://testingbot.com/features/automation/playwright
- https://aws.amazon.com/device-farm/pricing/ · https://docs.aws.amazon.com/devicefarm/latest/developerguide/welcome.html
