// M4 – Fehlerobjekt des mathematischen Kerns.
// `code` verweist auf den zentralen Katalog (03_Dokumentation/03_Fehlermeldungen.md);
// Schülertexte liegen NICHT hier, sondern in M9 (src/rueckmeldung/texte.js).
// `detail` ist eine interne, maschinenlesbare Ursache (für Tests und Diagnose, nicht für Schüler).

export const CODES = Object.freeze({
  OPERATION_FEHLT: 'E01',
  GLEICHUNG_FEHLT: 'E02',
  UNVOLLSTAENDIG: 'E03',
  GLEICHHEITSZEICHEN: 'E04',
  FALSCHE_VARIABLE: 'E05',
  NICHTLINEAR: 'E06',
  VARIABLER_NENNER: 'E07',
  DIVISION_DURCH_NULL: 'E08',
  MULTIPLIKATION_MIT_NULL: 'E09',
  VARIABLER_FAKTOR: 'E10',
  OPERATION_FORMAT: 'O03',
  LOESUNGSMENGE_SYMBOL: 'L05',
});

export class KernFehler extends Error {
  /** @param {string} code Katalog-ID @param {string} detail interne Ursache */
  constructor(code, detail, info = {}) {
    super(`${code}: ${detail}`);
    this.name = 'KernFehler';
    this.code = code;
    this.detail = detail;
    this.info = info;
  }
}

export const fehler = (code, detail, info) => new KernFehler(code, detail, info);

/** Führt fn aus und liefert {ok:true, ...wert} oder {ok:false, fehler:{code,detail,info}}. */
export function ergebnis(fn) {
  try {
    return { ok: true, ...fn() };
  } catch (e) {
    if (e instanceof KernFehler) return { ok: false, fehler: { code: e.code, detail: e.detail, info: e.info } };
    throw e;
  }
}
