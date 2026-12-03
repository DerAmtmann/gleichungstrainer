// Playwright-Konfiguration – Phase 4.2 Eingabelabor.
// Alle Projekte laufen LOKAL. Die Mobilprojekte sind EMULATIONEN (Viewport, Touch, UA)
// und ausdrücklich KEINE realen Gerätetests.
import { defineConfig, devices } from '@playwright/test';

// Ein Lauf-Ordner pro Testlauf; Variable wird an Worker vererbt.
process.env.LAUF ??= new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
const LAUF_DIR = `berichte/${process.env.LAUF}`;
const PORT = Number(process.env.PORT || 8178);

const eingabe = { testDir: 'tests/eingabe' };

export default defineConfig({
  timeout: 30_000,
  expect: { timeout: 7_000 },
  fullyParallel: true,
  // Eine Wiederholung: Ein Test, der erst beim 2. Versuch besteht, wird im Bericht als FLAKY
  // (instabil) ausgewiesen – nie als PASS. Deterministische Fehler schlagen weiterhin fehl.
  retries: 1,
  workers: process.env.CI ? 2 : 4,
  outputDir: `${LAUF_DIR}/artefakte`,
  reporter: [
    ['list'],
    ['json', { outputFile: `${LAUF_DIR}/ergebnis.json` }],
    ['junit', { outputFile: `${LAUF_DIR}/junit.xml` }],
    ['html', { outputFolder: `${LAUF_DIR}/html`, open: 'never' }],
  ],
  use: {
    baseURL: `http://127.0.0.1:${PORT}`,
    screenshot: 'on',
    trace: 'retain-on-failure',
    locale: 'de-DE',
  },
  webServer: {
    command: 'node tools/server.mjs',
    url: `http://127.0.0.1:${PORT}/__versionen`,
    reuseExistingServer: !process.env.CI,
    stdout: 'pipe',
  },
  projects: [
    // Desktop-Engines (lokal installierte Playwright-Builds, nicht die Markenbrowser)
    { name: 'chromium', ...eingabe, use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', ...eingabe, use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', ...eingabe, use: { ...devices['Desktop Safari'] } },
    // Phase 6: Schnittstelle MathLive → mathematischer Kern (echte Eingabe, Kern in Node)
    { name: 'schnittstelle-chromium', testDir: 'tests/schnittstelle', use: { ...devices['Desktop Chrome'] } },
    { name: 'schnittstelle-firefox', testDir: 'tests/schnittstelle', use: { ...devices['Desktop Firefox'] } },
    { name: 'schnittstelle-webkit', testDir: 'tests/schnittstelle', use: { ...devices['Desktop Safari'] } },
    { name: 'schnittstelle-sim-iphone14', testDir: 'tests/schnittstelle', use: { ...devices['iPhone 14'] } },
    // Phase 10: Trainer-Oberfläche (Design, Tastatur, Ablauf)
    { name: 'oberflaeche-chromium', testDir: 'tests/oberflaeche', use: { ...devices['Desktop Chrome'] } },
    { name: 'oberflaeche-firefox', testDir: 'tests/oberflaeche', use: { ...devices['Desktop Firefox'] } },
    { name: 'oberflaeche-webkit', testDir: 'tests/oberflaeche', use: { ...devices['Desktop Safari'] } },
    { name: 'oberflaeche-sim-iphone14', testDir: 'tests/oberflaeche', use: { ...devices['iPhone 14'] } },
    { name: 'oberflaeche-sim-pixel7', testDir: 'tests/oberflaeche', use: { ...devices['Pixel 7'] } },
    // Phase 12: gebündelte Nutzungsfassung (dist/, vorher „npm run baue“) mit denselben Oberflächentests
    // Baukasten (§24): Prüfseite mit fremder Tastenbelegung, nur src/baukasten/
    { name: 'baukasten-chromium', testDir: 'tests/baukasten-browser', use: { ...devices['Desktop Chrome'] } },
    { name: 'baukasten-firefox', testDir: 'tests/baukasten-browser', use: { ...devices['Desktop Firefox'] } },
    { name: 'baukasten-webkit', testDir: 'tests/baukasten-browser', use: { ...devices['Desktop Safari'] } },
    { name: 'baukasten-sim-iphone14', testDir: 'tests/baukasten-browser', use: { ...devices['iPhone 14'] } },
    { name: 'gebuendelt-chromium', testDir: 'tests/oberflaeche', use: { ...devices['Desktop Chrome'], trainerPfad: '/dist/' } },
    { name: 'gebuendelt-firefox', testDir: 'tests/oberflaeche', use: { ...devices['Desktop Firefox'], trainerPfad: '/dist/' } },
    { name: 'gebuendelt-webkit', testDir: 'tests/oberflaeche', use: { ...devices['Desktop Safari'], trainerPfad: '/dist/' } },
    { name: 'gebuendelt-sim-iphone14', testDir: 'tests/oberflaeche', use: { ...devices['iPhone 14'], trainerPfad: '/dist/' } },
    // Echte Markenbrowser, soweit auf dem Rechner installiert (temporäres Profil, keine Nutzerdaten).
    // Fehlt ein Browser, schlägt nur dieses Projekt fehl; mit OHNE_MARKENBROWSER=1 abschaltbar.
    ...(process.env.OHNE_MARKENBROWSER ? [] : [
      { name: 'edge', ...eingabe, use: { ...devices['Desktop Edge'], channel: 'msedge' } },
      { name: 'chrome', ...eingabe, use: { ...devices['Desktop Chrome'], channel: 'chrome' } },
    ]),
    // Simulierte Mobilgeräte – KEINE realen Geräte
    { name: 'sim-android-pixel7', ...eingabe, use: { ...devices['Pixel 7'] } },
    { name: 'sim-ios-iphone14', ...eingabe, use: { ...devices['iPhone 14'] } },
    { name: 'sim-ipad-quer', ...eingabe, use: { ...devices['iPad (gen 7) landscape'] } },
    // Standard: MathLive 0.107.1 (festgelegt). Versionsvergleich: 0.101.0 = Prototyp-Stand,
    // 0.111.4 = neueste Version (Fokusregression ab 0.108 – Beobachtung für spätere Updates)
    ...['0.101.0', '0.111.4'].flatMap((v) => [
      { name: `chromium-ml${v}`, ...eingabe, use: { ...devices['Desktop Chrome'], mlVersion: v } },
      { name: `firefox-ml${v}`, ...eingabe, use: { ...devices['Desktop Firefox'], mlVersion: v } },
      { name: `webkit-ml${v}`, ...eingabe, use: { ...devices['Desktop Safari'], mlVersion: v } },
    ]),
    // Übergabeprüfung: unveränderter Original-Prototyp ML-0.1.0 (lädt MathLive vom CDN)
    ...['chromium', 'firefox', 'webkit'].map((b) => ({
      name: `original-ML-0.1.0-${b}`,
      testDir: 'tests/prototyp',
      use: { ...devices[{ chromium: 'Desktop Chrome', firefox: 'Desktop Firefox', webkit: 'Desktop Safari' }[b]] },
    })),
  ],
});
