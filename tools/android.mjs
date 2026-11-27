// Startet/stoppt den lokalen Android-Emulator für Stufe 2 der Testumgebung.
// SDK-Ort: ANDROID_HOME oder %USERPROFILE%\Android\Sdk (bewusst NICHT unter AppData, siehe
// 04_Phase-4.2/07_Dauerhafte_Testumgebung.md). Gerät: AVD_NAME oder „gt_phone“ (Pixel 7, Android 16).
import { spawn, execFileSync } from 'node:child_process';
import { join } from 'node:path';

const SDK = process.env.ANDROID_HOME || join(process.env.USERPROFILE || process.env.HOME, 'Android', 'Sdk');
const ADB = join(SDK, 'platform-tools', 'adb');
const EMU = join(SDK, 'emulator', 'emulator');
const AVD = process.env.AVD_NAME || 'gt_phone';
const warte = (ms) => new Promise((r) => setTimeout(r, ms));
const adb = (...a) => { try { return execFileSync(ADB, a, { encoding: 'utf8' }).trim(); } catch { return ''; } };

const befehl = process.argv[2];
if (befehl === 'start') {
  if (adb('shell', 'getprop', 'sys.boot_completed') === '1') { console.log('Emulator läuft bereits.'); process.exit(0); }
  const p = spawn(EMU, ['-avd', AVD, '-no-window', '-no-audio', '-no-snapshot-save', '-gpu', 'swiftshader_indirect', '-no-boot-anim'],
    { detached: true, stdio: 'ignore', env: { ...process.env, ANDROID_HOME: SDK, ANDROID_SDK_ROOT: SDK } });
  p.unref();
  console.log(`Starte Emulator ${AVD} …`);
  for (let s = 0; s < 300; s += 5) {
    await warte(5000);
    if (adb('shell', 'getprop', 'sys.boot_completed') === '1') {
      const chrome = (adb('shell', 'dumpsys', 'package', 'com.android.chrome').match(/versionName=(\S+)/) || [])[1];
      console.log(`Bereit nach ${s + 5} s – Android ${adb('shell', 'getprop', 'ro.build.version.release')}, Chrome ${chrome}`);
      process.exit(0);
    }
  }
  console.error('Emulator nicht innerhalb von 5 Minuten bereit.'); process.exit(1);
} else if (befehl === 'stop') {
  adb('emu', 'kill'); console.log('Emulator beendet.');
} else {
  console.error('Aufruf: node tools/android.mjs start|stop'); process.exit(2);
}
