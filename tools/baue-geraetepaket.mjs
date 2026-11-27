// Baut das Testpaket für AWS Device Farm (Typ APPIUM_WEB_NODE_TEST_PACKAGE):
//   geraetetest/ → npm pack (mit mitgelieferten Abhängigkeiten) → .tgz → ZIP
// Ausgabe: berichte/geraetepaket/geraetetest.zip und testspec.yml
// Voraussetzung: `npm ci` in geraetetest/ wurde ausgeführt (node_modules vorhanden). ZIP via `zip` (Linux/macOS)
// oder PowerShell Compress-Archive (Windows).
import { execFileSync } from 'node:child_process';
import { mkdirSync, rmSync, copyFileSync, readdirSync, existsSync } from 'node:fs';
import { join, resolve } from 'node:path';

const AUS = resolve('berichte/geraetepaket');
rmSync(AUS, { recursive: true, force: true });
mkdirSync(AUS, { recursive: true });
if (!existsSync('geraetetest/node_modules/webdriverio')) throw new Error('geraetetest/node_modules fehlt – zuerst „npm ci --prefix geraetetest“');

const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';
// relativer Zielpfad (Windows-Shell und Leerzeichen im Projektpfad)
execFileSync(npm, ['pack', '--pack-destination', '../berichte/geraetepaket'], { cwd: 'geraetetest', stdio: 'inherit', shell: process.platform === 'win32' });
const tgz = readdirSync(AUS).find((f) => f.endsWith('.tgz'));
if (!tgz) throw new Error('npm pack lieferte kein .tgz');

const zip = join(AUS, 'geraetetest.zip');
if (process.platform === 'win32') {
  execFileSync('powershell', ['-NoProfile', '-Command', `Compress-Archive -Path '${join(AUS, tgz)}' -DestinationPath '${zip}'`], { stdio: 'inherit' });
} else {
  execFileSync('zip', ['-j', zip, join(AUS, tgz)], { stdio: 'inherit' });
}
copyFileSync('geraetetest/testspec.yml', join(AUS, 'testspec.yml'));
console.log(`Testpaket: ${zip} (enthält ${tgz}); Testspezifikation: ${join(AUS, 'testspec.yml')}`);
