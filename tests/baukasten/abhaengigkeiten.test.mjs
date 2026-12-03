// Baukasten (Vorgabe §24) – Abhängigkeitsregeln, statisch über den Quelltext geprüft:
//  AB01 Kein Baukastenmodul importiert etwas außerhalb von src/baukasten/ (keine Rückgriffe auf Trainermodule).
//  AB02 Rechnen, Einlesen und Zufall (zahlen/, latex/, zufall/) kommen ohne Browser aus (kein document/window …).
//  AB03 Die öffentliche Schnittstelle (index.js) erreicht jedes Baukastenmodul und lädt in Node.js.
//  AB04 Der lineare Trainer bindet Baukastenmodule nur über deren Dateien in src/baukasten/ ein (keine Kopien).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, dirname, resolve, relative, sep } from 'node:path';

const WURZEL = resolve('src/baukasten');
const dateien = (d) => readdirSync(d).flatMap((n) => { const p = join(d, n); return statSync(p).isDirectory() ? dateien(p) : [p]; });
const js = (d) => dateien(d).filter((p) => p.endsWith('.js'));
const importe = (datei) => [...readFileSync(datei, 'utf8').matchAll(/(?:import|export)\s[^;]*?from\s+'([^']+)'|import\(\s*'([^']+)'\s*\)/g)].map((m) => m[1] ?? m[2]);

test('AB01 Baukastenmodule importieren nur aus src/baukasten/', () => {
  const verstoesse = [];
  for (const datei of js(WURZEL)) for (const ziel of importe(datei)) {
    const pfad = ziel.startsWith('.') ? resolve(dirname(datei), ziel) : ziel;
    if (!ziel.startsWith('.') || !(pfad + sep).startsWith(WURZEL + sep)) verstoesse.push(`${relative('.', datei)} → ${ziel}`);
  }
  assert.deepEqual(verstoesse, []);
});

test('AB02 zahlen/, latex/, zufall/ ohne Browserabhängigkeit', () => {
  const verboten = /\b(document|window|customElements|navigator|localStorage|HTMLElement)\b/;
  const treffer = ['zahlen', 'latex', 'zufall'].flatMap((d) => js(join(WURZEL, d)))
    .filter((f) => readFileSync(f, 'utf8').split('\n').some((z) => !/^\s*(\/\/|\*)/.test(z) && verboten.test(z)))
    .map((f) => relative('.', f));
  assert.deepEqual(treffer, []);
});

test('AB03 index.js erreicht jedes Modul und lädt in Node.js', async () => {
  const erreicht = new Set(importe(join(WURZEL, 'index.js')).map((z) => resolve(WURZEL, z)));
  const module = js(WURZEL).filter((f) => !f.endsWith(`${sep}index.js`));
  assert.deepEqual(module.filter((f) => !erreicht.has(f)).map((f) => relative('.', f)), []);
  const b = await import('../../src/baukasten/index.js');
  assert.equal(b.q(4, 6).plus(b.q(1, 3)).toString(), '1');
  assert.equal(typeof b.baueTastatur, 'function');
  assert.match(b.BAUKASTEN_VERSION, /^\d+\.\d+\.\d+$/);
});

test('AB04 keine Kopien von Baukastenmodulen außerhalb von src/baukasten/', () => {
  const namen = new Set(js(WURZEL).map((f) => f.split(sep).pop()).filter((n) => n !== 'index.js'));
  const kopien = js(resolve('src')).filter((f) => !(f + sep).startsWith(WURZEL + sep) && namen.has(f.split(sep).pop()));
  assert.deepEqual(kopien.map((f) => relative('.', f)), []);
});
