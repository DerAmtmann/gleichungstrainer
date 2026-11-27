# Stufe 4: Tests auf realen Geräten (AWS Device Farm)

Stand: 2026-11-27 · vorbereitet, **noch nicht ausgeführt** (wartet auf die Schritte des Auftraggebers).

## Zweck
Zwei Fragen lassen sich nur auf echten Geräten beantworten (siehe 07_Dauerhafte_Testumgebung.md):
1. **iPhone/iPad:** Löst ein echter Finger-Tipp auf eine Trainer-Taste zuverlässig die Eingabe aus? (Tasten verhindern bei `pointerdown` das Standardverhalten und fügen bei `click` ein.)
2. Allgemein: Verhalten von Fokus, Feldwechsel, Darstellung und System-Bildschirmtastatur auf echter Hardware.

## Ablauf (automatisch)
1. **GitHub Pages** veröffentlicht eine Testkopie des Labors ML-0.1.3: `https://deramtmann.github.io/gleichungstrainer/labor/ML-0.1.3/`
   (in der Kopie ist nur der Pfad `/vendor/` um `/gleichungstrainer` ergänzt; das Build-Skript prüft, dass sonst nichts abweicht; vor jeder Veröffentlichung laufen die Kerntests gegen die Kopie).
2. Der Workflow **„Gerätetest (reale Geräte, manuell)“** baut das Testpaket (`geraetetest/`), lädt es zu AWS Device Farm und startet je einen Lauf auf
   - einem iPhone (iOS ≥ 17), einem iPad (iPadOS ≥ 17), einem Android-Smartphone (Android ≥ 13)
   – jeweils das gerade gut verfügbare Gerät, echtes Safari bzw. Chrome.
3. Die Tests G00–G10 bedienen den Trainer **ausschließlich per Touch** (iOS: nativer Bildschirmtipp über `nativeWebTap`; Android: Touch-Zeigeraktionen) und lesen das Ergebnis über die MathLive-API.
4. Ergebnisse je Gerät erscheinen als Annotationen am Workflow-Lauf (öffentlich lesbar) und als Artefakt (Protokolle, Bildschirmfotos).

Lokal vorab geprüft (Android-Emulator, Appium 3.9.1 + UiAutomator2, echte Touch-Ereignisse gegen die Pages-Kopie): **G00–G10 11/11 bestanden**; Ereignisfolge beim Tipp `pointerdown(verhindert) → touchstart → pointerup → touchend → click`. Auf iOS noch nicht prüfbar (das ist der Zweck dieser Stufe).

## Kosten und Schutz
- AWS Device Farm: **1.000 Geräteminuten einmalig frei**, danach 0,17 $/Minute (Quelle: https://aws.amazon.com/device-farm/pricing/).
- Ein Standardlauf: höchstens 3 Geräte × 12 min = **36 Geräteminuten** (Zeitlimit je Gerät; erfahrungsgemäß deutlich weniger) → rund 27 Standardläufe aus dem Freikontingent.
- **Kostenschutz im Skript:** Vor jedem Start werden die verbleibenden Freiminuten abgefragt. Reichen sie nicht für den ungünstigsten Fall, bricht der Lauf ab, **bevor** etwas gestartet wird. Kostenpflichtige Minuten nur, wenn der Auftraggeber den Workflow manuell mit `kosten_erlaubt = ja` startet.
- Zusätzlich: AWS-Budgetalarm (siehe Schritt 3).

## Einmalige Schritte des Auftraggebers
Zugangsdaten werden **nie** in den Chat, in Dateien oder Protokolle geschrieben – nur in GitHub-Secrets.

**1. GitHub Pages einschalten** (1 Minute)
GitHub → Repository `gleichungstrainer` → **Settings** → links **Pages** → bei „Build and deployment / Source“ **„GitHub Actions“** wählen. (Keine weitere Eingabe nötig.)

**2. AWS-Konto anlegen** (ca. 10 Minuten) – https://aws.amazon.com/ → „Konto erstellen“. AWS verlangt ein Zahlungsmittel und eine Telefonbestätigung. Support-Plan: „Basic (kostenlos)“. Empfohlen: Für den Hauptzugang (Root) die Zwei-Faktor-Anmeldung (MFA) aktivieren.

**3. Budgetalarm einrichten** (2 Minuten) – AWS-Konsole → Suche „Budgets“ → „Create budget“ → Vorlage **„Monthly cost budget“** → Betrag **5 USD** → Ihre E-Mail-Adresse → erstellen. (Warnt per E-Mail, sobald Kosten entstehen; Freiminuten zählen nicht als Kosten.)

**4. Eigenen Zugang nur für Gerätetests anlegen** (3 Minuten)
AWS-Konsole → Suche „IAM“ → **Users** → **Create user** → Name `gleichungstrainer-geraetetest` → „Attach policies directly“ → Richtlinie **`AWSDeviceFarmFullAccess`** anhaken → erstellen.
Dann den Benutzer öffnen → **Security credentials** → **Create access key** → Verwendung „Application running outside AWS“ → Schlüssel erzeugen. Das Fenster zeigt **Access key ID** und **Secret access key** (nur einmal sichtbar).

**5. Schlüssel als GitHub-Secrets hinterlegen** (2 Minuten)
GitHub → Repository → **Settings** → **Secrets and variables** → **Actions** → **New repository secret**:
- Name `AWS_ACCESS_KEY_ID`, Wert: die Access key ID
- Name `AWS_SECRET_ACCESS_KEY`, Wert: der Secret access key

Danach Bescheid geben („Schritte erledigt“) – **ohne** die Schlüssel zu nennen. Der Entwickler startet den Lauf, wertet aus und berichtet.

## Widerruf
Zugang jederzeit löschbar: IAM → Users → `gleichungstrainer-geraetetest` → Access key deaktivieren/löschen; GitHub-Secrets löschen.
