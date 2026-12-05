// Druckansicht des Arbeitsblatts (1.3.0, Weg A „Druckansicht im Browser“, Entscheidung des Auftraggebers
// 2026-12-05): eine A4-Seite, oben die 20 Gleichungen (a) … (t) untereinander, unten die Lösungen auf dem
// Kopf; ohne Logo, ohne Namens-/Datumszeile und ohne Trennstrich unter dem Kopf (Wunsch nach Ansicht). Der Browser erzeugt daraus über „Drucken → Als PDF speichern“ die PDF-Datei. Formeln setzt MathLive
// (statischeFormel) wie im Trainer. Gestaltung: src/design/trainer.css, Abschnitt 10.
import { statischeFormel } from '../baukasten/eingabe/mathfeld.js';

const el = (tag, klasse, ...inhalt) => {
  const e = document.createElement(tag);
  if (klasse) e.className = klasse;
  e.append(...inhalt);
  return e;
};

const liste = (klasse, aufgaben, latex) => el('ol', klasse, ...aufgaben.map((a) =>
  el('li', '', el('span', 'druck-marke', `(${a.marke})`), statischeFormel(latex(a)))));

/** Füllt den Druckbereich mit einem Arbeitsblatt aus src/arbeitsblatt/arbeitsblatt.js */
export function fuelleDruckblatt(ziel, blatt) {
  ziel.replaceChildren(
    el('header', 'druck-kopf',
      el('div', 'druck-titel',
        el('h1', '', `Lineare Gleichungen – Level ${blatt.level}`),
        el('p', '', 'Löse die Gleichungen. Die Lösungen stehen kopfüber unten auf dem Blatt.')),
      el('p', 'druck-urheber', '© 2026 mathe-abc.de')),
    liste('druck-aufgaben', blatt.aufgaben, (a) => a.latex),
    el('section', 'druck-loesungen', el('h2', '', 'Lösungen'), liste('', blatt.aufgaben, (a) => a.loesung)),
  );
  ziel.dataset.seed = String(blatt.seed);
}

/** Druckdialog für das Arbeitsblatt öffnen; danach ist die Seite wieder der Trainer */
export async function druckeArbeitsblatt(ziel, blatt) {
  fuelleDruckblatt(ziel, blatt);
  await document.fonts?.ready;
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  const titel = document.title;
  // Der Titel wird im Druckdialog als Name der PDF-Datei vorgeschlagen
  document.title = `Lineare Gleichungen Level ${blatt.level} – mathe-abc.de`;
  document.body.classList.add('druckt');
  const ende = () => { document.body.classList.remove('druckt'); document.title = titel; };
  window.addEventListener('afterprint', ende, { once: true });
  window.print();
}
