# Externe Geräteanbindung (Phase 4.3 – vorbereitet, blockiert)

> **Aktualisierung 2026-11-26:** BrowserStack vom Auftraggeber als zu teuer abgelehnt. Kostengünstige Alternativen und Vorgehen siehe `06_Alternativen_Geraetetest.md`.

## Stand
- Keine Zugangsdaten vorhanden (keine Umgebungsvariablen `BROWSERSTACK_USERNAME`/`BROWSERSTACK_ACCESS_KEY` o. ä.). **Es wurde kein externer Test ausgeführt.**
- Keine kostenpflichtige Aktion durchgeführt, kein Konto angelegt.

## Technische Randbedingungen
- Playwright steuert reale **iOS-Safari**-Browser nicht; dafür braucht man Selenium/Appium (WebDriver/XCUITest) auf echten iPhones/iPads eines Anbieters. Für reale Android-Chrome-Geräte bieten Anbieter teils Playwright, sonst ebenfalls Appium/Selenium.
- Die Testfälle sind deshalb so gebaut, dass Eingaben über echte Klick/Tap/Tastenereignisse erfolgen und Ergebnisse nur über die öffentliche MathLive-API gelesen werden – sie lassen sich auf WebdriverIO/Appium übertragen.
- Localhost wird über den Tunnel des Anbieters (z. B. BrowserStack Local) erreicht; alternativ eine freigegebene Testbereitstellung.

## Recherchierte Kosten (Stand 26.11.2026, unverbindlich)
Offizielle BrowserStack-Preisseite (gelesen): Live „Desktop & Mobile“ ab 39 $/Monat (jährlich) – das ist **manuelles** Testen. Die Automate-Preise konnten von der offiziellen Seite nicht eindeutig wörtlich gelesen werden; Sekundärquellen nennen ca. **175 $/Monat (jährlich) für Automate Desktop & Mobile mit 1 Parallelsitzung** bzw. ~199 $/Monat für App Automate. Sauce Labs Real Device Cloud und LambdaTest/TestMu AI Real Device Automation werden mit ca. 199 $/Monat je Parallelsitzung (jährlich) angegeben. Kostenlose Testkontingente von Automate sind nicht bestätigt. **Vor einer Bestellung Preis und Gerätematrix direkt beim Anbieter bestätigen.**

## Minimal benötigte Freigabe des Auftraggebers
1. Entscheidung für einen Anbieter (Empfehlung: BrowserStack Automate „Desktop & Mobile“, 1 Parallelsitzung, monatlich kündbar falls angeboten) und Kostenfreigabe.
2. Konto anlegen und Zugangsdaten **selbst** als Benutzer-Umgebungsvariablen setzen (nie in Chat oder Dateien):
   `BROWSERSTACK_USERNAME`, `BROWSERSTACK_ACCESS_KEY`.
3. Danach führt der Agent aus: Verfügbarkeitsprüfung der Gerätematrix, Tunnel, Smoke-Test, dann die Eingabetests auf realen Geräten – mit Bericht je Gerät (real, Anbieter, OS-/Browserversion, Datum).
