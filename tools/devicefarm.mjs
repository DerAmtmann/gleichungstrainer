// Steuert einen Gerätetestlauf auf AWS Device Farm über die AWS-CLI (Region us-west-2).
// Zugangsdaten ausschließlich aus Umgebungsvariablen (AWS_ACCESS_KEY_ID / AWS_SECRET_ACCESS_KEY), in GitHub als
// Repository-Secrets hinterlegt – nie in Dateien, Protokollen oder im Chat.
//
// KOSTENSCHUTZ: Vor dem Start werden die verbleibenden Freiminuten (trialMinutes) abgefragt. Reicht der
// ungünstigste Fall (Geräte × Zeitlimit) nicht, bricht das Skript ab – außer KOSTEN_ERLAUBT=ja.
//
// Aufruf: node tools/devicefarm.mjs   (Umgebung: GERAETE=standard|iphone|ipad|android, ZEITLIMIT_MIN=12,
//          KOSTEN_ERLAUBT=nein, PAKET=berichte/geraetepaket)
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync, readFileSync, existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const REGION = 'us-west-2';
const PROJEKT = 'Gleichungstrainer';
const ZEITLIMIT = Number(process.env.ZEITLIMIT_MIN || 12);
const KOSTEN_ERLAUBT = (process.env.KOSTEN_ERLAUBT || 'nein') === 'ja';
const PAKET = process.env.PAKET || 'berichte/geraetepaket';
const AUS = 'berichte/geraete';
const warte = (ms) => new Promise((r) => setTimeout(r, ms));
const melde = (art, titel, text) => console.log(`::${art} title=${titel}::${String(text).replace(/%/g, '%25').replace(/\r?\n/g, '%0A')}`);

// Fehler sichtbar machen (öffentliche Annotation), Kontonummern (12 Ziffern) geschwärzt
process.on('uncaughtException', (e) => {
  const text = `${e.stderr || ''} ${e.message || e}`.replace(/\b\d{12}\b/g, '************').slice(0, 1500);
  melde('error', 'AWS', text);
  process.exit(1);
});

function aws(...args) {
  const out = execFileSync('aws', ['devicefarm', ...args, '--region', REGION, '--output', 'json'], { encoding: 'utf8', maxBuffer: 64 << 20 });
  return out.trim() ? JSON.parse(out) : {};
}

// Geräteauswahl: je Eintrag ein eigener Lauf mit genau einem Gerät (hohe Verfügbarkeit, aktuelle Systeme)
const AUSWAHL = {
  iphone: { name: 'iPhone', filters: [
    { attribute: 'PLATFORM', operator: 'EQUALS', values: ['IOS'] },
    { attribute: 'FORM_FACTOR', operator: 'EQUALS', values: ['PHONE'] },
    { attribute: 'OS_VERSION', operator: 'GREATER_THAN_OR_EQUALS', values: ['17'] },
    { attribute: 'AVAILABILITY', operator: 'EQUALS', values: ['HIGHLY_AVAILABLE'] }] },
  ipad: { name: 'iPad', filters: [
    { attribute: 'PLATFORM', operator: 'EQUALS', values: ['IOS'] },
    { attribute: 'FORM_FACTOR', operator: 'EQUALS', values: ['TABLET'] },
    { attribute: 'OS_VERSION', operator: 'GREATER_THAN_OR_EQUALS', values: ['17'] },
    { attribute: 'AVAILABILITY', operator: 'EQUALS', values: ['HIGHLY_AVAILABLE'] }] },
  android: { name: 'Android-Smartphone', filters: [
    { attribute: 'PLATFORM', operator: 'EQUALS', values: ['ANDROID'] },
    { attribute: 'FORM_FACTOR', operator: 'EQUALS', values: ['PHONE'] },
    { attribute: 'OS_VERSION', operator: 'GREATER_THAN_OR_EQUALS', values: ['13'] },
    { attribute: 'AVAILABILITY', operator: 'EQUALS', values: ['HIGHLY_AVAILABLE'] }] },
};
const gewaehlt = { standard: ['iphone', 'ipad', 'android'], iphone: ['iphone'], ipad: ['ipad'], android: ['android'] }[process.env.GERAETE || 'standard'];
if (!gewaehlt) throw new Error(`Unbekannte Geräteauswahl ${process.env.GERAETE}`);

// 0) Diagnose der Kontosperre (nur lesend, kostenlos): gleiche Anfrage an zwei Regionen. Ein „explicit deny in a
//    service control policy“ nur außerhalb der Heimatregion belegt die Regionsbindung des Kontos.
if (process.env.REGIONSDIAGNOSE) {
  for (const r of ['eu-north-1', 'us-west-2']) {
    let ergebnis;
    try { execFileSync('aws', ['ec2', 'describe-regions', '--region', r, '--output', 'json'], { encoding: 'utf8', stdio: 'pipe' }); ergebnis = 'erlaubt'; }
    catch (e) { const t = String(e.stderr || e.message); ergebnis = /service control policy/i.test(t) ? 'GESPERRT durch Service Control Policy (Konto/Region)' : /no identity-based policy|not authorized/i.test(t) ? 'nur durch fehlende IAM-Berechtigung verweigert (Region selbst offen)' : t.replace(/\b\d{12}\b/g, '************').slice(0, 300); }
    melde('notice', `Region ${r}`, ergebnis);
  }
  process.exit(0);
}

// 1) Kostenschutz
const konto = aws('get-account-settings').accountSettings || {};
const frei = konto.trialMinutes?.remaining ?? 0;
const hoechstens = gewaehlt.length * ZEITLIMIT;
melde('notice', 'Kosten', `Freiminuten verbleibend: ${frei}. Dieser Lauf: höchstens ${hoechstens} Geräteminuten (${gewaehlt.length} Gerät(e) × ${ZEITLIMIT} min).`);
if (frei < hoechstens && !KOSTEN_ERLAUBT) {
  melde('error', 'Kosten', `Abgebrochen: Freiminuten (${frei}) reichen nicht für ${hoechstens} min. Es wurde nichts gestartet. Nur mit ausdrücklicher Freigabe (kosten_erlaubt=ja) fortsetzen.`);
  process.exit(2);
}

// 2) Projekt (einmalig angelegt, danach wiederverwendet)
let projekt = (aws('list-projects').projects || []).find((p) => p.name === PROJEKT);
if (!projekt) projekt = aws('create-project', '--name', PROJEKT, '--default-job-timeout-minutes', String(ZEITLIMIT)).project;

// 3) Hochladen
async function lade(datei, typ) {
  const u = aws('create-upload', '--project-arn', projekt.arn, '--name', datei.split('/').pop(), '--type', typ).upload;
  execFileSync('curl', ['--silent', '--show-error', '--fail', '-T', datei, u.url]);
  for (let i = 0; i < 120; i++) {
    const s = aws('get-upload', '--arn', u.arn).upload;
    if (s.status === 'SUCCEEDED') return s.arn;
    if (s.status === 'FAILED') { melde('error', `Upload ${typ}`, `${s.metadata || ''} ${s.message || ''}`.trim()); process.exit(1); }
    await warte(5000);
  }
  throw new Error(`Upload ${typ} nicht verarbeitet`);
}
const zip = join(PAKET, 'geraetetest.zip');
if (!existsSync(zip)) throw new Error(`${zip} fehlt – zuerst tools/baue-geraetepaket.mjs`);
const paketArn = await lade(zip, 'APPIUM_WEB_NODE_TEST_PACKAGE');
const specArn = await lade(join(PAKET, 'testspec.yml'), 'APPIUM_WEB_NODE_TEST_SPEC');

// 4) Läufe starten (je Gerätetyp einer, parallel)
const laeufe = gewaehlt.map((k) => {
  const a = AUSWAHL[k];
  const r = aws('schedule-run', '--project-arn', projekt.arn, '--name', `Eingabelabor ${a.name} ${new Date().toISOString().slice(0, 16)}`,
    '--test', JSON.stringify({ type: 'APPIUM_WEB_NODE', testPackageArn: paketArn, testSpecArn: specArn }),
    '--device-selection-configuration', JSON.stringify({ filters: a.filters, maxDevices: 1 }),
    '--execution-configuration', JSON.stringify({ jobTimeoutMinutes: ZEITLIMIT })).run;
  return { k, name: a.name, arn: r.arn };
});

// 5) Warten und auswerten
mkdirSync(AUS, { recursive: true });
let fehler = 0, minuten = 0;
for (const l of laeufe) {
  let run;
  for (let i = 0; i < 240; i++) { run = aws('get-run', '--arn', l.arn).run; if (run.status === 'COMPLETED') break; await warte(15000); }
  minuten += run.deviceMinutes?.total ?? 0;
  const jobs = aws('list-jobs', '--arn', l.arn).jobs || [];
  for (const j of jobs) {
    const geraet = `${j.device?.name} (${j.device?.platform} ${j.device?.os})`;
    const ordner = join(AUS, `${l.k}`);
    mkdirSync(ordner, { recursive: true });
    // Kundenartefakte (Inhalt von $DEVICEFARM_LOG_DIR) und Bildschirmfotos herunterladen
    let ausgabe = '';
    for (const typ of ['FILE', 'SCREENSHOT']) {
      for (const a of aws('list-artifacts', '--arn', j.arn, '--type', typ).artifacts || []) {
        const ziel = join(ordner, `${a.name}.${a.extension}`.replace(/[^\w.\-]/g, '_'));
        try { execFileSync('curl', ['--silent', '--fail', '-o', ziel, a.url]); } catch { continue; }
        if (a.type === 'CUSTOMER_ARTIFACT') {
          try { execFileSync('unzip', ['-o', '-q', ziel, '-d', join(ordner, 'protokoll')]); } catch {}
        }
      }
    }
    const suche = (d) => { for (const f of existsSync(d) ? readdirSync(d, { withFileTypes: true }) : []) {
      const p = join(d, f.name); if (f.isDirectory()) { const r = suche(p); if (r) return r; } else if (f.name === 'test-ausgabe.txt') return p; } };
    const datei = suche(join(ordner, 'protokoll'));
    if (datei) ausgabe = readFileSync(datei, 'utf8');
    const zeilen = ausgabe.split(/\r?\n/);
    const tests = zeilen.filter((z) => /^[✔✖] G\d/.test(z)).map((z) => z.replace(/\s*\([\d.]+ms\)$/, ''));
    const hinweise = zeilen.filter((z) => /^# (Gerät|Diagnose|Darstellung)/.test(z));
    const details = zeilen.filter((z) => /^\s+(actual|expected):|^\s+[+-] /.test(z)).slice(0, 25);
    const ok = j.result === 'PASSED';
    if (!ok) fehler++;
    melde(ok ? 'notice' : 'error', `Gerät ${l.name}`, [`${geraet}: ${j.result}`, ...hinweise, ...tests, ...details].join('\n').slice(0, 3800) || `${geraet}: ${j.result} (keine Testausgabe)`);
  }
  if (!jobs.length) { fehler++; melde('error', `Gerät ${l.name}`, `Kein Gerät gestartet: ${run.result} ${run.message || ''}`); }
}
melde('notice', 'Kosten', `Verbrauchte Geräteminuten: ${minuten}. Freiminuten danach: ${(aws('get-account-settings').accountSettings || {}).trialMinutes?.remaining ?? '?'}`);
writeFileSync(join(AUS, 'zusammenfassung.json'), JSON.stringify({ laeufe, minuten, fehler }, null, 2));
process.exit(fehler ? 1 : 0);
