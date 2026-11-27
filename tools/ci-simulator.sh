#!/usr/bin/env bash
# CI-Hilfe (macOS): startet ein iOS-Simulatorgerät (iPhone oder iPad), wartet bis es vollständig hochgefahren ist,
# öffnet Safari einmal und gibt die Geräte-UDID aus. Ohne vorgestartetes Gerät läuft safaridriver in einen
# Zeitüberlauf („Finding or launching a compatible remote Safari …“).
# Aufruf: UDID=$(bash tools/ci-simulator.sh iPhone)
set -euo pipefail
TYP="$1"   # iPhone | iPad
# Neuestes verfügbares iOS-Laufzeitsystem, erstes passendes Gerät
UDID=$(xcrun simctl list devices available -j | node -e '
  let s=""; process.stdin.on("data",d=>s+=d).on("end",()=>{
    const j=JSON.parse(s).devices; const typ=process.argv[1];
    const rts=Object.keys(j).filter(k=>/iOS/.test(k)).sort((a,b)=>b.localeCompare(a,undefined,{numeric:true}));
    for (const rt of rts) { const d=j[rt].find(x=>x.isAvailable && x.name.startsWith(typ)); if (d) { console.error(`${d.name} (${rt.replace(/.*SimRuntime\./,"")})`); console.log(d.udid); return; } }
    process.exit(1);
  });' "$TYP")
xcrun simctl boot "$UDID" 2>/dev/null || true
xcrun simctl bootstatus "$UDID" -b >&2
xcrun simctl launch "$UDID" com.apple.mobilesafari >&2 || true
sleep 5
echo "$UDID"
