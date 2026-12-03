// M3 – reproduzierbare Zufallsquelle (sfc32, 32-Bit-Zustand aus einem Startwert).
// Für Tests mit festem Seed; im Trainer mit zufälligem Seed (crypto) – der Seed wird je Aufgabe gespeichert.

export function zufallsquelle(seed = neuerSeed()) {
  let a = 0x9e3779b9, b = 0x243f6a88, c = 0xb7e15162, d = seed >>> 0;
  const naechste = () => {
    a >>>= 0; b >>>= 0; c >>>= 0; d >>>= 0;
    const t = (a + b) | 0;
    a = b ^ (b >>> 9);
    b = (c + (c << 3)) | 0;
    c = (c << 21) | (c >>> 11);
    d = (d + 1) | 0;
    const e = (t + d) | 0;
    c = (c + e) | 0;
    return (e >>> 0) / 4294967296;
  };
  for (let i = 0; i < 15; i++) naechste(); // Einschwingen
  const q = {
    seed: seed >>> 0,
    zahl: naechste,
    /** ganze Zahl in [min, max] */
    ganz: (min, max) => min + Math.floor(naechste() * (max - min + 1)),
    wahl: (liste) => liste[Math.floor(naechste() * liste.length)],
    /** Index nach Gewichten (nichtnegative Zahlen, Summe > 0) */
    gewichtet(gewichte) {
      let summe = 0;
      for (const w of gewichte) summe += w;
      if (!(summe > 0)) throw new Error('Gewichtete Auswahl ohne zulässige Möglichkeit');
      let r = naechste() * summe;
      for (let i = 0; i < gewichte.length; i++) {
        if (gewichte[i] <= 0) continue;
        r -= gewichte[i];
        if (r < 0) return i;
      }
      for (let i = gewichte.length - 1; i >= 0; i--) if (gewichte[i] > 0) return i; // Rundungsrest
      return -1;
    },
    /** Fisher-Yates, in place */
    mische(feld) {
      for (let i = feld.length - 1; i > 0; i--) {
        const j = Math.floor(naechste() * (i + 1));
        [feld[i], feld[j]] = [feld[j], feld[i]];
      }
      return feld;
    },
  };
  return q;
}

export function neuerSeed() {
  const c = globalThis.crypto;
  if (c?.getRandomValues) return c.getRandomValues(new Uint32Array(1))[0];
  return Math.floor(Math.random() * 4294967296);
}
