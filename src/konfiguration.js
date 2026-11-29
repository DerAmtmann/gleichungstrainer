// M1 Zentrale Konfiguration – alle veränderbaren mathematischen und didaktischen Rahmenbedingungen.
// Quellen: Originalmasterprompt §§7–12, Pflichtenheft-Nachtrag. Keine verstreuten Zahlenwerte im Generator.

export const KONFIG = Object.freeze({
  variablen: ['x', 'y', 'z'],

  // §9 Lösungstypen je Level (langfristige Zielverteilung)
  loesungstypen: { eindeutig: 0.90, unloesbar: 0.05, allgemeingueltig: 0.05 },

  // §7.1 Grundgleichung (zusammengefasste Seiten a·x+b), ganzzahlig
  grund: { koeffizient: 10, konstante: 20 },
  // §7.2 sichtbare Summanden außerhalb von Klammern (ganzzahlig, ≠ 0)
  aussen: { koeffizient: 20, konstante: 20 },
  // §7.3 Klammern (ganzzahlig, ≠ 0)
  klammer: { faktor: 10, innenKoeffizient: 10, innenKonstante: 10 },

  // §11 Klammertypen (je einzelne Klammer) und ihre Faktoren
  klammertypen: {
    A: { anteil: 0.40, name: 'positiver Zahlenfaktor', faktoren: [2, 3, 4, 5, 6, 7, 8, 9, 10] },
    B: { anteil: 0.30, name: 'negativer Zahlenfaktor', faktoren: [-10, -9, -8, -7, -6, -5, -4, -3, -2] },
    C: { anteil: 0.20, name: 'Minusklammer', faktoren: [-1] },
    D: { anteil: 0.10, name: 'Plusklammer', faktoren: [1] },
  },

  // §8 eindeutige Lösungen: |Lösung| ≤ 20; drei (hier disjunkt gezählte) Kategorien.
  // Keine vorgeschriebene Verteilung (§28.3) – Entwurf: Kategorie gleich wahrscheinlich, Wert gleich wahrscheinlich.
  loesung: {
    betragMax: 20,
    kategorien: { ganz: 1 / 3, dezimal: 1 / 3, bruch: 1 / 3 },
    dezimalStellen: 1,
    bruch: { zaehlerBetragMax: 9, nennerMin: 2, nennerMax: 9 },
  },

  // §10 Level. Seitenbeschreibung: klammern = Anzahl, variable/konstante außerhalb:
  //   'pflicht' (sichtbar, ≠ 0) | 'fehlt' | 'optional' (je 50 %, Entwurf)
  level: {
    1: { name: 'Einfache lineare Gleichungen', klammern: 0 },
    2: { name: 'Vier Summanden', klammern: 0 },
    3: { name: 'Eine Klammer', klammern: 1 },
    4: { name: 'Je eine Klammer auf beiden Seiten', klammern: 2 },
    5: { name: 'Drei Klammern', klammern: 3 },
  },
  optionalVorhanden: 0.5,
  // Level 1: Seite mit dem einzelnen Summanden besteht aus Variablenterm oder Konstante (je 50 %)
  level1EinzelVariable: 0.5,
});
