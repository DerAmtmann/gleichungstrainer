// Führt alle Playwright-Projekte aus und erzeugt danach immer den deutschen Bericht (tools/bericht.mjs).
// Ersetzt „playwright test; node tools/bericht.mjs“ (der Strichpunkt trennt unter Windows-cmd keine Befehle).
// Exit-Code = Exit-Code von Playwright. Weitere Argumente werden an Playwright weitergereicht.
import { spawnSync } from 'node:child_process';
const opt = { stdio: 'inherit', shell: process.platform === 'win32' };
const pw = spawnSync('npx', ['playwright', 'test', ...process.argv.slice(2)], opt);
spawnSync(process.execPath, ['tools/bericht.mjs'], { stdio: 'inherit' });
process.exit(pw.status ?? 1);
