// Oberfläche des Trainers (Phase 10, ab Phase 12 Darstellungsschicht der zentralen Ablaufsteuerung Z):
// verbindet Design (M2), MathLive-Eingabe (M6), Tastatur (M7), Rückmeldetexte (M9) und Belohnungen (M10)
// mit der Ablaufsteuerung (src/ablauf), die Generator (M3), Schrittprüfung (M5) und Abschluss (M8) koordiniert.
// Enthält KEINE mathematische Prüfung und keinen eigenen Ablaufzustand – sie führt nur Effekte aus.
// Ablauf nach Original §15: Operation rechts vom Umformungsstrich, umgeformte Gleichung, „Schritt prüfen“.
import { ladeMathLive, richteEingabefeldEin, statischeFormel, statischeGleichung, wert, leere } from '../baukasten/eingabe/mathfeld.js';
import { baueTastatur, Fokusverwalter } from '../baukasten/tastatur/tastatur.js';
import { BELEGUNG_LINEAR } from '../tastatur/belegung.js';
import { erstelleAblauf, verarbeite } from '../ablauf/ablauf.js';
import { zahlZuLatex } from '../kern/index.js';
import { text, art } from '../rueckmeldung/texte.js';
import { erstelleBelohnung } from '../baukasten/belohnung/belohnungen.js';

const $ = (id) => document.getElementById(id);
let z = erstelleAblauf({ level: 1 });   // einziger Ablaufzustand (Z)
let bereit = false;                       // MathLive geladen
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
  const w = z.weg;
  // 1.2.0: Nach dem Lösen bleibt rechts nichts stehen (vorher „| ✓ gelöst“); Rückmeldesatz und
  // Belohnung zeigen den Abschluss bereits (Wunsch des Auftraggebers).
  // Ein unsichtbarer Platzhalter in den Maßen des bisherigen Textes (trainer.css, .loesungs-platzhalter)
  // hält das Layout exakt wie in 1.1.0: Ohne ihn „zitterte“ die Seite in WebKit nach dem Lösen um 1 px
  // (gemessen bis 14 Rollereignisse je Sekunde; Diagnose 2026-12-04).
  if (letzte && w.zustand === 'abgeschlossen') {
    const halter = document.createElement('span');
    halter.className = 'usedop loesungs-platzhalter';
    halter.setAttribute('aria-hidden', 'true');
    rechts.append(halter);
    line.classList.add('geloest'); // 1.2.6: Häkchen nach der fertigen Gleichung (trainer.css)
    line.append(ewrap, rechts);
    return line;
  }
  const bar = document.createElement('span');
  bar.className = 'bar';
  bar.textContent = '|';
  rechts.append(bar);
  if (letzte) {
    rechts.append(opFeld);
    line.classList.add('eingabezeile'); // Platz für den Fokusrahmen (trainer.css, Abschnitt 3)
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
  task.replaceChildren(...z.weg.schritte.map((s, i, a) => zeileHtml(i, s, i === a.length - 1)));
  $('nextRow').hidden = z.phase === 'geloest';
  $('mengenZeile').hidden = !(z.phase === 'loesungsmenge' || (z.phase === 'geloest' && z.weg.loesungsmenge));
  mengeFeld.readOnly = z.phase === 'geloest';
  $('check').disabled = !bereit || z.phase === 'geloest';
}

// ---------------------------------------------------------------- Rückmeldung
function rueckmeldung(ergebnis) {
  const fb = $('feedback');
  if (!ergebnis) { fb.className = 'feedback'; fb.textContent = ''; delete fb.dataset.code; return; }
  fb.className = 'feedback ' + { erfolg: 'good', hinweis: 'hint', fehler: 'bad' }[art(ergebnis.code)];
  fb.replaceChildren(document.createTextNode(text(ergebnis.code)));
  fb.dataset.code = ergebnis.code;
  const v = z.weg.variable;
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

function belohnung(aufgabenNr) {
  // M10 erhält nur die Nummer der vollständig gelösten Aufgabe; je Aufgabe höchstens eine Belohnung.
  const figur = belohnungen.zeige(aufgabenNr);
  if (figur === null) return;
  // 1.2.0: Auf kleinen Bildschirmen steht die Seite nach dem Tippen auf „Schritt prüfen“ unten bei der
  // Tastatur, die Belohnung erscheint darüber außerhalb des Bildes (Meldung des Auftraggebers zu ∅/ℝ,
  // ebenso bei eindeutiger Lösung). Deshalb wird – nur falls nötig und so wenig wie möglich – so gerollt,
  // dass Belohnung und Rückmeldesatz zu sehen sind; passt beides nicht, hat die Belohnung Vorrang.
  // Sofort statt sanft: sanftes Rollen brach in WebKit ab (Diagnose 2026-12-04).
  const rand = 8;
  const oben = $('successReward').getBoundingClientRect().top;
  const unten = $('feedback').getBoundingClientRect().bottom;
  let weg = 0;
  if (unten > window.innerHeight - rand) weg = unten - window.innerHeight + rand;
  if (oben - weg < rand) weg = oben - rand;
  if (Math.abs(weg) >= 1) window.scrollBy(0, weg);
  document.dispatchEvent(new CustomEvent('trainer-belohnung', { detail: { anzahl: z.belohnungen, aufgabenNr, figur } }));
}

// ---------------------------------------------------------------- Ereignisse → Ablaufsteuerung → Effekte
const FELDER = { operation: opFeld, gleichung: glFeld, menge: mengeFeld };
function sende(ereignis) {
  const r = verarbeite(z, ereignis);
  z = r.zustand;
  for (const e of r.effekte) {
    if (e.art === 'anzeigen') zeigeVerlauf();
    else if (e.art === 'rueckmeldung') rueckmeldung(e.ergebnis);
    else if (e.art === 'leeren') e.felder.forEach((f) => leere(FELDER[f]));
    else if (e.art === 'fokus') { if (bereit && FELDER[e.feld]) fokus.fokussiere(FELDER[e.feld]); }
    else if (e.art === 'belohnungAus') belohnungen.zuruecksetzen();
    else if (e.art === 'belohnung') belohnung(e.aufgabenNr);
  }
}

const neueAufgabe = (vorgabe) => sende({ typ: 'neueAufgabe', vorgabe });
function pruefe() {
  if (!bereit) return;
  sende({ typ: 'pruefen', aufgabenNr: z.aufgabenNr, operation: wert(opFeld), gleichung: wert(glFeld), menge: wert(mengeFeld) });
}

function sondertaste(name) {
  if (name === 'termumformung') {
    if (z.phase === 'geloest') return;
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
    document.querySelectorAll('.lvl').forEach((x) => x.classList.toggle('active', x === b));
    sende({ typ: 'level', level: Number(b.dataset.level) });
  }));
  $('newTask').addEventListener('click', () => neueAufgabe());
  $('check').addEventListener('click', pruefe);
  baueTastatur($('mathKeypad'), { fokus, sonder: sondertaste, bereit: () => bereit }, BELEGUNG_LINEAR);
  try {
    // gebündelte bzw. veröffentlichte Fassung: MathLive relativ zur Seite (tools/baue-trainer.mjs)
    await ladeMathLive(document.querySelector('meta[name="mathlive-pfad"]')?.content);
  } catch (e) {
    const p = $('ladefehler'); p.hidden = false;
    p.textContent = 'Die mathematische Eingabe konnte nicht geladen werden. Bitte die Seite neu laden.';
    throw e;
  }
  // Das Operationsfeld wurde vor dem Laden von MathLive erzeugt (noch nicht im Dokument):
  // erst zum MathLive-Element aufwerten, dann konfigurieren (sonst verdecken eigene Eigenschaften die API).
  customElements.upgrade(opFeld);
  richteEingabefeldEin(opFeld, { platzhalter: 'Äquivalenzumformung' });
  richteEingabefeldEin(glFeld, { platzhalter: 'umgeformte Gleichung' });
  richteEingabefeldEin(mengeFeld);
  // 1.2.0: Lösungsmengen-Symbol mit Doppelstrich (\mathbb{L}) wie ℝ auf der Taste, gesetzt von MathLive
  document.querySelector('.mengen-L').replaceChildren(statischeFormel('\\mathbb{L}='));
  // 1.2.4: Wurzeltaste mit echtem Wurzelzeichen, gesetzt von MathLive (vorher √ + □ mit Überstrich aus HTML).
  // Den Namen für Hilfsmittel trägt weiterhin die Taste (aria-label „Wurzel“); die Formel ist nur Bild.
  const wurzelBild = statischeFormel('\\sqrt{\\square}');
  wurzelBild.setAttribute('aria-hidden', 'true');
  wurzelBild.classList.add('tasten-formel');
  document.querySelector('#mathKeypad .root-key')?.replaceChildren(wurzelBild);
  for (const f of [opFeld, glFeld, mengeFeld]) fokus.registriere(f);
  // Enter (Entwurf): im Operationsfeld weiter zur Gleichung, sonst „Schritt prüfen“
  const enter = (f, aktion) => f.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.ctrlKey && !e.altKey) { e.preventDefault(); e.stopPropagation(); aktion(); }
  }, { capture: true });
  enter(opFeld, () => fokus.fokussiere(glFeld));
  enter(glFeld, pruefe);
  enter(mengeFeld, pruefe);
  bereit = true;
  neueAufgabe();
  document.documentElement.dataset.bereit = '1';
}

// Schnittstelle für automatisierte Tests (lesend bzw. feste Aufgaben; keine Prüflogik)
window.trainerTest = Object.freeze({
  zustand: () => ({ level: z.level, aufgabenNr: z.aufgabenNr, phase: z.phase, latex: z.aufgabe?.latex, variable: z.weg?.variable, weg: z.weg?.zustand, schritte: z.weg?.schritte.length, belohnungen: z.belohnungen, feedback: $('feedback').dataset.code ?? null, aktiv: fokus.aktiv()?.id ?? null }),
  setzeAufgabe: (latex, variable = 'x') => neueAufgabe({ latex, variable }),
});

start();
