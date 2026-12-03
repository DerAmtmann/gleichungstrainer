// M4 – kontrollierte Tokenisierung des von MathLive (0.107.1) gelieferten LaTeX.
// Kein eval, keine Regex-„Mathematik“: Strukturen (\frac, Gruppen, Exponenten) werden rekursiv
// als verschachtelte Token gelesen, damit die sichtbare Struktur im AST erhalten bleibt.
//
// Belegte MathLive-Ausgaben (04_Phase-4.2/02_MathLive_API_und_Version.md, 05_Phasenbericht_4.2.md):
//   Dezimalkomma `{,}` (nur nach Ziffern), `\cdot`, `\div`, `\frac{a}{b}` und Kurzform `\frac73`,
//   `\placeholder{}`, `\sqrt{…}`, `x^3`, `\mathbb{R}`, `\varnothing`, Klammern `(` `)` wörtlich.
import { CODES, fehler } from './fehler.js';

export const GRENZEN = Object.freeze({
  // Technische Ressourcengrenzen für Eingaben – NICHT die didaktischen Generatorgrenzen.
  maxZeichen: 2000,
  maxZiffernJeZahl: 30,
  maxTiefe: 40,
  maxToken: 1000,
});

const LEERRAUM_BEFEHLE = new Set([',', ';', ':', '!', ' ', 'quad', 'qquad', 'enspace', 'thinspace', 'medspace', 'thickspace']);
const VERGLEICHE = new Set(['ne', 'neq', 'le', 'leq', 'ge', 'geq', 'lt', 'gt', 'approx', 'equiv', 'Leftrightarrow', 'iff']);
const TEXT_BEFEHLE = new Set(['text', 'mathrm', 'mathit', 'textrm', 'textit', 'operatorname', 'mathbf', 'textbf', 'mathsf']);
const GROESSEN = new Set(['left', 'right', 'mleft', 'mright', 'bigl', 'bigr', 'Bigl', 'Bigr', 'big', 'Big', 'biggl', 'biggr']);

/**
 * @param {string} latex
 * @returns {Array<object>} Token
 */
export function tokenisiere(latex) {
  if (typeof latex !== 'string') throw fehler(CODES.UNVOLLSTAENDIG, 'keine_zeichenkette');
  if (latex.length > GRENZEN.maxZeichen) throw fehler(CODES.UNVOLLSTAENDIG, 'grenze_zeichen');
  const zaehler = { token: 0 };
  return lies(latex, 0, zaehler);
}

function lies(s, tiefe, zaehler) {
  if (tiefe > GRENZEN.maxTiefe) throw fehler(CODES.UNVOLLSTAENDIG, 'grenze_tiefe');
  const out = [];
  const push = (t) => {
    if (++zaehler.token > GRENZEN.maxToken) throw fehler(CODES.UNVOLLSTAENDIG, 'grenze_token');
    out.push(t);
  };
  let i = 0;

  // Liest ein TeX-Argument: {Gruppe}, ein Befehl oder genau ein Zeichen (\frac73 → 7 | 3).
  const argumentText = () => {
    while (i < s.length && /\s/.test(s[i])) i++;
    if (i >= s.length) throw fehler(CODES.UNVOLLSTAENDIG, 'argument_fehlt');
    if (s[i] === '{') {
      const ende = schliessendeKlammer(s, i);
      const inhalt = s.slice(i + 1, ende);
      i = ende + 1;
      return inhalt;
    }
    if (s[i] === '\\') {
      const m = s.slice(i).match(/^\\([A-Za-z]+|.)/);
      i += m[0].length;
      return m[0];
    }
    if (s[i] === '}') throw fehler(CODES.UNVOLLSTAENDIG, 'argument_fehlt');
    return s[i++];
  };
  const argument = () => lies(argumentText(), tiefe + 1, zaehler);

  while (i < s.length) {
    const c = s[i];

    if (/\s/.test(c) || c === '~') { i++; continue; }

    // Zahl (Ziffern, optional Dezimalkomma {,} bzw. , oder . zwischen Ziffern)
    if (/\d/.test(c)) {
      let ganz = '';
      while (i < s.length && /\d/.test(s[i])) ganz += s[i++];
      let nachkomma = null;
      const rest = s.slice(i);
      const komma = rest.match(/^(\{,\}|,|\.)/);
      if (komma) {
        const nach = rest.slice(komma[0].length).match(/^\d+/);
        if (!nach) throw fehler(CODES.UNVOLLSTAENDIG, 'komma_ohne_nachkommastellen');
        nachkomma = nach[0];
        i += komma[0].length + nachkomma.length;
        if (/^(\{,\}|,|\.)\d/.test(s.slice(i))) throw fehler(CODES.UNVOLLSTAENDIG, 'mehrere_kommas');
      }
      if (ganz.length + (nachkomma?.length ?? 0) > GRENZEN.maxZiffernJeZahl) throw fehler(CODES.UNVOLLSTAENDIG, 'grenze_ziffern');
      push({ t: 'zahl', ganz, nachkomma });
      continue;
    }

    if (/[A-Za-z]/.test(c)) { push({ t: 'buchstabe', v: c }); i++; continue; }

    switch (c) {
      case '+': push({ t: 'op', v: '+' }); i++; continue;
      case '-': case '−': case '–': push({ t: 'op', v: '-' }); i++; continue;
      case '*': case '·': case '×': case '⋅': push({ t: 'op', v: 'mal' }); i++; continue;
      case ':': case '÷': push({ t: 'op', v: 'geteilt' }); i++; continue;
      case '/': push({ t: 'op', v: 'schraeg' }); i++; continue;
      case '(': case '[': push({ t: 'auf', v: c }); i++; continue;
      case ')': case ']': push({ t: 'zu', v: c }); i++; continue;
      case '=': push({ t: 'gleich' }); i++; continue;
      case '<': case '>': case '≤': case '≥': case '≠': case '≈': push({ t: 'vergleich' }); i++; continue;
      case '∅': push({ t: 'leer' }); i++; continue;
      case 'ℝ': push({ t: 'reell' }); i++; continue;
      case ',': throw fehler(CODES.UNVOLLSTAENDIG, 'komma_ohne_ziffer');
      case '^': i++; push({ t: 'hoch', inhalt: argument() }); continue;
      case '_': i++; argumentText(); push({ t: 'tief' }); continue;
      case '}': throw fehler(CODES.UNVOLLSTAENDIG, 'klammer_geschweift');
      case '{': {
        if (s.startsWith('{,}', i)) throw fehler(CODES.UNVOLLSTAENDIG, 'komma_ohne_ziffer');
        const ende = schliessendeKlammer(s, i);
        push({ t: 'gruppe', inhalt: lies(s.slice(i + 1, ende), tiefe + 1, zaehler) });
        i = ende + 1;
        continue;
      }
      case '\\': {
        const m = s.slice(i).match(/^\\([A-Za-z]+|.)/);
        if (!m) throw fehler(CODES.UNVOLLSTAENDIG, 'befehl_unvollstaendig');
        const name = m[1];
        i += m[0].length;
        if (LEERRAUM_BEFEHLE.has(name)) continue;
        if (name === 'cdot' || name === 'times' || name === 'ast') { push({ t: 'op', v: 'mal' }); continue; }
        if (name === 'div') { push({ t: 'op', v: 'geteilt' }); continue; }
        if (name === 'frac' || name === 'dfrac' || name === 'tfrac') {
          const zaehlerTok = argument();
          const nennerTok = argument();
          push({ t: 'bruch', zaehler: zaehlerTok, nenner: nennerTok });
          continue;
        }
        if (name === 'sqrt') {
          while (i < s.length && /\s/.test(s[i])) i++;
          if (s[i] === '[') { const e = s.indexOf(']', i); if (e < 0) throw fehler(CODES.UNVOLLSTAENDIG, 'wurzel'); i = e + 1; }
          push({ t: 'wurzel', inhalt: argument() });
          continue;
        }
        if (name === 'placeholder') {
          while (i < s.length && /\s/.test(s[i])) i++;
          if (s[i] === '[') { const e = s.indexOf(']', i); if (e >= 0) i = e + 1; }
          if (s[i] === '{') argumentText();
          push({ t: 'platzhalter' });
          continue;
        }
        if (name === 'varnothing' || name === 'emptyset') { push({ t: 'leer' }); continue; }
        if (name === 'R') { push({ t: 'reell' }); continue; }
        if (name === 'mathbb') {
          const inhalt = argumentText().trim();
          if (inhalt === 'R') { push({ t: 'reell' }); continue; }
          throw fehler(CODES.UNVOLLSTAENDIG, 'mathbb_unbekannt', { inhalt });
        }
        if (TEXT_BEFEHLE.has(name)) { for (const t of argument()) push(t); continue; }
        if (GROESSEN.has(name)) {
          while (i < s.length && /\s/.test(s[i])) i++;
          const d = s.slice(i).match(/^(\(|\)|\[|\]|\.|\\[{}]|\\lbrace|\\rbrace|\\lparen|\\rparen|\||\\vert)/);
          if (!d) throw fehler(CODES.UNVOLLSTAENDIG, 'begrenzer_fehlt');
          i += d[0].length;
          const z = { '\\lparen': '(', '\\rparen': ')' }[d[0]] ?? d[0];
          if (z === '(' || z === '[') push({ t: 'auf', v: z });
          else if (z === ')' || z === ']') push({ t: 'zu', v: z });
          else if (z === '.') { /* unsichtbarer Begrenzer */ }
          else throw fehler(CODES.UNVOLLSTAENDIG, 'begrenzer_unzulaessig', { begrenzer: z });
          continue;
        }
        if (name === 'lparen') { push({ t: 'auf', v: '(' }); continue; }
        if (name === 'rparen') { push({ t: 'zu', v: ')' }); continue; }
        if (VERGLEICHE.has(name)) { push({ t: 'vergleich' }); continue; }
        throw fehler(CODES.UNVOLLSTAENDIG, 'unbekannter_befehl', { befehl: name });
      }
      default:
        throw fehler(CODES.UNVOLLSTAENDIG, 'unbekanntes_zeichen', { zeichen: c });
    }
  }
  return out;
}

function schliessendeKlammer(s, start) {
  let tiefe = 0;
  for (let j = start; j < s.length; j++) {
    if (s[j] === '\\') { j++; continue; }
    if (s[j] === '{') tiefe++;
    else if (s[j] === '}' && --tiefe === 0) return j;
  }
  throw fehler(CODES.UNVOLLSTAENDIG, 'klammer_geschweift');
}
