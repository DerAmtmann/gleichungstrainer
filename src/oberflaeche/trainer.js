// Oberfläche des Trainers (Phase 10): verbindet Design (M2), MathLive-Eingabe (M6), Tastatur (M7)
// mit Generator (M3), Schrittprüfung (M5), Abschluss (M8), Rückmeldetexten (M9) und Belohnungen (M10).
// Enthält KEINE mathematische Prüfung – alle Entscheidungen kommen aus den Modulen.
// Ablauf nach Original §15: Operation rechts vom Umformungsstrich, neue Gleichung, „Schritt prüfen“.
import { ladeMathLive, richteEingabefeldEin, statischeFormel, statischeGleichung, wert, leere } from '../eingabe/mathfeld.js';
import { baueTastatur, Fokusverwalter } from '../tastatur/tastatur.js';
import { erzeugeAufgabe } from '../generator/generator.js';
import { zufallsquelle, neuerSeed } from '../generator/zufall.js';
import { starteLoesungsweg, versucheSchritt, gibLoesungsmenge } from '../strategie/index.js';
import { zahlZuLatex } from '../kern/index.js';
import { text, art } from '../rueckmeldung/texte.js';
import { erstelleBelohnung } from '../belohnung/belohnungen.js';

const $ = (id) => document.getElementById(id);
const zustand = { level: 1, aufgabe: null, aufgabenNr: 0, weg: null, bereit: false, belohnungen: 0 };
const belohnungen = erstelleBelohnung($('successReward'));

// ---------------------------------------------------------------- Felder
const opFeld = document.createElement('math-field');
opFeld.id = 'operation';
opFeld.className = 'mathfield';
opFeld.setAttribute('aria-label', 'Äquivalenzumformung');
const glFeld = $('nextEq'), mengeFeld = $('menge');
const fokus = new Fokusverwalter();

// ---------------------------------------------------------------- Verlauf (Original renderHistory)
function zeileHtml(i, schritt, letzte) {
  const line = document.createElement('div');
  line.className = 'historyline';
  Object.assign(line.style, { display: 'grid', gridTemplateColumns: 'minmax(0,1fr) 260px', gap: '18px', alignItems: 'center', marginBottom: '10px' });
  const ewrap = document.createElement('div');
  ewrap.className = 'history-equation';
  const zeichen = document.createElement('span');
  zeichen.setAttribute('aria-hidden', 'true');
  if (i > 0) { zeichen.className = 'equiv-sign'; zeichen.textContent = '⇔'; } else zeichen.className = 'equiv-spacer';
  const e = document.createElement('div');
  e.className = 'history-eq';
  e.append(statischeGleichung(schritt.anzeige));
  ewrap.append(zeichen, e);

  const rechts = document.createElement('div');
  rechts.className = 'opwrap';
  const bar = document.createElement('span');
  bar.className = 'bar';
  bar.textContent = '|';
  rechts.append(bar);
  const w = zustand.weg;
  if (letzte && w.zustand !== 'abgeschlossen') rechts.append(opFeld);
  else if (letzte) {
    const fertig = document.createElement('span');
    fertig.className = 'usedop';
    fertig.textContent = '✓ gelöst';
    rechts.append(fertig);
  } else {
    const used = document.createElement('span');
    used.className = 'usedop history-op';
    used.append(statischeFormel(w.schritte[i + 1].operation.latex));
    rechts.append(used);
  }
  line.append(ewrap, rechts);
  return line;
}

function zeigeVerlauf() {
  const task = $('task');
  task.replaceChildren(...zustand.weg.schritte.map((s, i, a) => zeileHtml(i, s, i === a.length - 1)));
  const z = zustand.weg.zustand;
  $('nextRow').hidden = z === 'abgeschlossen';
  $('mengenZeile').hidden = !(z === 'loesungsmenge' || (z === 'abgeschlossen' && zustand.weg.loesungsmenge));
  mengeFeld.readOnly = z === 'abgeschlossen';
  $('check').disabled = !zustand.bereit || z === 'abgeschlossen';
}

// ---------------------------------------------------------------- Rückmeldung
function rueckmeldung(ergebnis) {
  const fb = $('feedback');
  fb.className = 'feedback ' + { erfolg: 'good', hinweis: 'hint', fehler: 'bad' }[art(ergebnis.code)];
  fb.replaceChildren(document.createTextNode(text(ergebnis.code)));
  fb.dataset.code = ergebnis.code;
  const v = zustand.weg.variable;
  if (ergebnis.code === 'P03' || ergebnis.code === 'P04') {
    const loesung = ergebnis.code === 'P04'
      ? `${v}\\approx ${zahlZuLatex(ergebnis.gerundet.wert, { dezimal: true })}`
      : `${v}=${zahlZuLatex(ergebnis.abschluss.wert)}`;
    const span = document.createElement('span');
    span.className = 'solution-math';
    span.append(statischeFormel(loesung));
    fb.append(document.createTextNode(' Lösung: '), span, document.createTextNode('.'));
  }
}

function belohnung() {
  // M10 erhält nur die Kennung der vollständig gelösten Aufgabe; je Aufgabe höchstens eine Belohnung.
  const figur = belohnungen.zeige(zustand.aufgabenNr);
  if (figur === null) return;
  zustand.belohnungen++;
  document.dispatchEvent(new CustomEvent('trainer-belohnung', { detail: { anzahl: zustand.belohnungen, figur } }));
}

// ---------------------------------------------------------------- Aktionen
function neueAufgabe(vorgabe) {
  zustand.aufgabe = vorgabe ?? erzeugeAufgabe(zustand.level, zufallsquelle(neuerSeed()));
  zustand.weg = starteLoesungsweg(zustand.aufgabe);
  zustand.aufgabenNr++;
  zustand.belohnungen = 0;
  belohnungen.zuruecksetzen();
  for (const f of [opFeld, glFeld, mengeFeld]) leere(f);
  const fb = $('feedback');
  fb.className = 'feedback'; fb.textContent = ''; delete fb.dataset.code;
  zeigeVerlauf();
  if (zustand.bereit) fokus.fokussiere(opFeld);
}

function pruefe() {
  if (!zustand.bereit) return;
  const w = zustand.weg;
  if (w.zustand === 'abgeschlossen') return;
  let r;
  if (w.zustand === 'loesungsmenge' && !wert(opFeld).trim() && !wert(glFeld).trim()) {
    r = gibLoesungsmenge(w, wert(mengeFeld));
  } else {
    r = versucheSchritt(w, wert(opFeld), wert(glFeld));
  }
  rueckmeldung(r.ergebnis);
  if (r.weg !== w) {
    zustand.weg = r.weg;
    leere(opFeld); leere(glFeld);
    zeigeVerlauf();
    if (r.weg.zustand === 'loesungsmenge') fokus.fokussiere(mengeFeld);
    else if (r.weg.zustand === 'offen') fokus.fokussiere(opFeld);
  } else {
    const ziel = { operation: opFeld, gleichung: glFeld, loesungsmenge: mengeFeld }[r.ergebnis.feld];
    if (ziel && w.zustand !== 'abgeschlossen') fokus.fokussiere(ziel);
  }
  if (r.ergebnis.belohnung) belohnung();
}

function sondertaste(name) {
  if (name === 'termumformung') {
    if (zustand.weg.zustand === 'abgeschlossen') return;
    opFeld.value = 'T';
    fokus.fokussiere(opFeld);
  }
}

// ---------------------------------------------------------------- Hintergrund (Original, unverändert)
function hintergrund() {
  const swatches = document.querySelectorAll('.bg-swatch');
  let gespeichert = null;
  try { gespeichert = sessionStorage.getItem('gleichungen-bg'); } catch { /* privat */ }
  const setze = (farbe, knopf) => {
    document.body.style.backgroundColor = farbe;
    document.documentElement.style.setProperty('--field-focus', farbe);
    swatches.forEach((b) => b.classList.toggle('active', b === knopf));
    try { sessionStorage.setItem('gleichungen-bg', farbe); } catch { /* privat */ }
  };
  swatches.forEach((b) => b.addEventListener('click', () => setze(b.dataset.bg, b)));
  const treffer = [...swatches].find((b) => b.dataset.bg === gespeichert);
  if (treffer) setze(gespeichert, treffer);
}

// ---------------------------------------------------------------- Start
async function start() {
  hintergrund();
  document.querySelectorAll('.lvl').forEach((b) => b.addEventListener('click', () => {
    zustand.level = Number(b.dataset.level);
    document.querySelectorAll('.lvl').forEach((x) => x.classList.toggle('active', x === b));
    neueAufgabe();
  }));
  $('newTask').addEventListener('click', () => neueAufgabe());
  $('check').addEventListener('click', pruefe);
  baueTastatur($('mathKeypad'), { fokus, sonder: sondertaste, bereit: () => zustand.bereit });
  try {
    await ladeMathLive();
  } catch (e) {
    const p = $('ladefehler'); p.hidden = false;
    p.textContent = 'Die mathematische Eingabe konnte nicht geladen werden. Bitte die Seite neu laden.';
    throw e;
  }
  // Das Operationsfeld wurde vor dem Laden von MathLive erzeugt (noch nicht im Dokument):
  // erst zum MathLive-Element aufwerten, dann konfigurieren (sonst verdecken eigene Eigenschaften die API).
  customElements.upgrade(opFeld);
  richteEingabefeldEin(opFeld, { platzhalter: 'Äquivalenzumformung' });
  richteEingabefeldEin(glFeld, { platzhalter: 'neue Gleichung' });
  richteEingabefeldEin(mengeFeld);
  for (const f of [opFeld, glFeld, mengeFeld]) fokus.registriere(f);
  // Enter (Entwurf): im Operationsfeld weiter zur Gleichung, sonst „Schritt prüfen“
  const enter = (f, aktion) => f.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.ctrlKey && !e.altKey) { e.preventDefault(); e.stopPropagation(); aktion(); }
  }, { capture: true });
  enter(opFeld, () => fokus.fokussiere(glFeld));
  enter(glFeld, pruefe);
  enter(mengeFeld, pruefe);
  zustand.bereit = true;
  neueAufgabe();
  document.documentElement.dataset.bereit = '1';
}

// Schnittstelle für automatisierte Tests (lesend bzw. feste Aufgaben; keine Prüflogik)
window.trainerTest = Object.freeze({
  zustand: () => ({ level: zustand.level, latex: zustand.aufgabe?.latex, variable: zustand.weg?.variable, weg: zustand.weg?.zustand, schritte: zustand.weg?.schritte.length, belohnungen: zustand.belohnungen, feedback: $('feedback').dataset.code ?? null, aktiv: fokus.aktiv()?.id ?? null }),
  setzeAufgabe: (latex, variable = 'x') => neueAufgabe({ latex, variable }),
});

start();
