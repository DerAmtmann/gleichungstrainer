// Playwright-Konfiguration – Android-Emulator mit ECHTEM Chrome für Android (Stufe 2).
// Voraussetzung: laufender Emulator (oder per USB verbundenes Gerät mit USB-Debugging), adb erreichbar.
// Start:  npm run test:android   (Emulator vorher: npm run android:start)
// Hinweis: Echtes Android-Betriebssystem und echter Browser, aber virtuelle Hardware –
// kein Ersatz für Tests auf realen Geräten (Stufe 4).
import { defineConfig } from '@playwright/test';
import basis from './playwright.config.js';

process.env.PW_ANDROID = '1';
process.env.ANDROID_HOME ??= `${process.env.USERPROFILE}/Android/Sdk`;
process.env.LAUF ??= `android-${new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19)}`;
const LAUF_DIR = `berichte/${process.env.LAUF}`;

export default defineConfig({
  ...basis,
  // Ein Gerät, ein Browser: Tests nacheinander
  fullyParallel: false,
  workers: 1,
  timeout: 60_000,
  outputDir: `${LAUF_DIR}/artefakte`,
  reporter: [
    ['list'],
    ['json', { outputFile: `${LAUF_DIR}/ergebnis.json` }],
    ['junit', { outputFile: `${LAUF_DIR}/junit.xml` }],
    ['html', { outputFolder: `${LAUF_DIR}/html`, open: 'never' }],
  ],
  projects: [
    {
      name: 'android-emulator-chrome',
      testDir: 'tests/eingabe',
      use: { hasTouch: true, isMobile: true, locale: 'de-DE' },
    },
  ],
});
