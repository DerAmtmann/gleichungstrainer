# Phasenbericht Phase 6 – Mathematischer Kern

Datum: 2026-11-29 · Kern `0.3.0-entwurf` · MathLive 0.107.1 (unverändert) · Labor ML-0.1.3 (unverändert)
Umgebung: Windows 11, Node.js 26.13.0, Playwright 1.65.1 (Chromium 159, Firefox 159, WebKit 27.2). Cloud (GitHub Actions, Linux): Kern- und Schnittstellentests bei jedem Push.

## 1. Ergebnis
Der Kern liest alle in Phase 4.2 gemessenen MathLive-Ausgaben, rechnet exakt und unterscheidet die drei Lösungstypen. Unzulässige Eingaben ergeben die Katalog-IDs E01–E10, O03 und L05. Einzelheiten: `01_Mathematischer_Kern.md`.

## 2. Tatsächlich ausgeführte Tests
| Lauf | Befehl | Ergebnis |
|---|---|---|
| Kern-Unittests (Original §27) | `npm run test:kern` | **50/50 bestanden** (`berichte/kern/junit.xml`) |
| Zufallstests gegen unabhängige Referenz, Seeds 20261129, 1, 42, 4711, 987654321 | ebenda | **4/4 bestanden**: 20.000 Terme, 20.000 Gleichungen (13.251 eindeutig, 4.704 unlösbar, 2.045 allgemeingültig), 2.000 eingeschleuste Fehler, 10.000 Rundläufe (`berichte/kern/zufallstests.json`) |
| Mutationsprobe (Wirksamkeit der Tests) | 4 absichtlich eingebaute Fehler | **alle 4 erkannt** (Rundung 1, Nichtlinearität 2, nur erste Variable 2, Vorzeichen 23 fehlschlagende Tests); danach Original wiederhergestellt, 54/54 |
| Schnittstelle MathLive → Kern (echte Klicks/Tastendrücke, rohes LaTeX) | `npm run test:schnittstelle` | **44/44 bestanden** (11 Fälle × Chromium, Firefox, WebKit, simuliertes iPhone 14) – `berichte/lauf-13-schnittstelle-kern/BERICHT.md` |
| Regression Eingabelabor | `playwright test --project=chromium --project=firefox --project=webkit` | siehe Abschnitt 4 |

Die Zufallstests berechnen den erwarteten Wert jedes Ausdrucks mit einer eigenen Bruchrechnung im Test (nicht mit dem Kern) – keine Selbstbestätigung (Testplan „Mathematische QA“).

Während der Entwicklung gefundene und behobene Fehler – beide lagen im **Test**, nicht im Kern:
1. Zufallsgenerator schrieb `x\cdotx`; das ist auch in echtem TeX der unbekannte Befehl `\cdotx`. MathLive schreibt `\cdot x` → Generator korrigiert.
2. Schnittstellentest S08: Nach der Wurzeltaste blieb der Cursor in der Wurzel (`\sqrt{x=2}`); der Kern meldete zu Recht E04. Der Fall bleibt als zusätzliche Prüfung erhalten, der Wurzelfall wird jetzt nach Pfeil-rechts geprüft.

## 3. Nicht getestet / Einschränkungen
- Reale Geräte: nicht Teil dieser Phase; Eingabeabnahme (Phase 5) bleibt offen.
- Simuliertes iPhone ist **kein** reales Gerät; WebKit unter Windows ist nicht Safari.
- Schrittprüfung, Fehlerdiagnose, Endform und Rundungsregeln: Phase 8/9. Der Kern liefert die Werte, die Folgegleichung einer Operation und den Seitenvergleich (inkl. Seitenwechsel); entschieden wird dort.
- Offene fachliche Entscheidung „gemischte Zahl“ (siehe `01_Mathematischer_Kern.md`).

## 4. Regression
Geändert wurden außerhalb des Kerns nur Testkonfiguration (neue Projekte `schnittstelle-*`), Berichtswerkzeug (Kennzeichnung `-sim-` als Simulation), npm-Skripte und CI. Labor und MathLive unverändert.
Eingabetests Chromium/Firefox/WebKit (`berichte/lauf-13-regression-desktop/BERICHT.md`): **249 bestanden, 0 fehlgeschlagen, 1 FLAKY, 2 übersprungen** (wie bisher, umgebungsbedingt). FLAKY: `[webkit] K-Bruch`, Zeitüberschreitung im ersten Versuch unter Parallellast (bekannter Befund 7 aus Phase 4.2). Einzeln wiederholt (5×, seriell, ohne Wiederholungsversuch): 10/10 bestanden.

## 5. Cloud (GitHub Actions, Linux, Node 24)
Erster Lauf (Commit f1d0efd): Kernschritt fehlgeschlagen ohne lesbare Ursache. Wahrscheinlich nimmt Node 24 bei `node --test` kein Verzeichnis an (gleicher Befund wie in Phase 4.2); lokal lief Node 26. Behoben durch eine explizite Dateiliste und eine öffentliche Ergebnis-Annotation. Zweiter Lauf (Commit 79eb5f8): Linux-Job **bestanden**, Annotation „kern – bestanden 54, fehlgeschlagen 0“. Im selben Job bestanden die Eingabetests und die Schnittstellentests in Chromium, Firefox und WebKit.

## 6. Gate
Phase 6 ist technisch abgeschlossen. Nächste wesentliche Phase: **Phase 7 Aufgabengenerator** – nur nach ausdrücklicher Freigabe.
