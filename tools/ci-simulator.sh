#!/usr/bin/env bash
# CI-Hilfe (macOS): startet ein iOS-Simulatorgerät (iPhone oder iPad), wartet bis es vollständig hochgefahren ist,
# aktiviert die Safari-Fernsteuerung (Remote Automation, auf echten Geräten unter Einstellungen > Safari >
# Erweitert) und gibt die Geräte-UDID auf stdout aus. Jede Phase wird als GitHub-Annotation gemeldet.
# Aufruf: UDID=$(bash tools/ci-simulator.sh iPhone)
set -uo pipefail
TYP="$1"   # iPhone | iPad
melde() { echo "::notice title=Simulator ${TYP}::$1" >&2; }
fehler() { echo "::error title=Simulator ${TYP}::$1" >&2; exit 1; }
t0=$SECONDS

LISTE=$(xcrun simctl list devices available -j 2>&1) || fehler "simctl list fehlgeschlagen: ${LISTE:0:300}"
AUSWAHL=$(printf '%s' "$LISTE" | node -e '
  let s=""; process.stdin.on("data",d=>s+=d).on("end",()=>{
    const j=JSON.parse(s).devices; const typ=process.argv[1];
    const rts=Object.keys(j).filter(k=>/iOS/.test(k)).sort((a,b)=>b.localeCompare(a,undefined,{numeric:true}));
    for (const rt of rts) { const d=j[rt].find(x=>x.isAvailable && x.name.startsWith(typ)); if (d) { console.log(d.udid+" "+d.name+" ("+rt.replace(/.*SimRuntime\./,"")+")"); return; } }
    console.log("KEIN "+rts.join(",")); });' "$TYP")
case "$AUSWAHL" in KEIN*) fehler "Kein ${TYP}-Gerät verfügbar. iOS-Laufzeiten: ${AUSWAHL#KEIN }";; esac
UDID=${AUSWAHL%% *}
melde "Gerät: ${AUSWAHL#* }"

xcrun simctl boot "$UDID" 2>/dev/null
if ! out=$(xcrun simctl bootstatus "$UDID" -b 2>&1); then fehler "Hochfahren fehlgeschlagen nach $((SECONDS-t0)) s: ${out: -300}"; fi
melde "hochgefahren nach $((SECONDS-t0)) s"

# Safari-Fernsteuerung einschalten (Schlüssel je nach iOS-Version unterschiedlich; beide setzen ist harmlos)
for k in RemoteAutomationEnabled WebKitRemoteAutomationEnabled; do
  xcrun simctl spawn "$UDID" defaults write com.apple.mobilesafari "$k" -bool YES 2>/dev/null || true
done
if ! out=$(xcrun simctl launch "$UDID" com.apple.mobilesafari 2>&1); then melde "Safari-Start meldet: ${out: -200}"; else melde "Safari gestartet nach $((SECONDS-t0)) s"; fi
sleep 5
echo "$UDID"
