// M9 (Grundbestand) – Schülertexte zu den Katalogcodes (03_Dokumentation/03_Fehlermeldungen.md).
// Erkennung (M4/M5/M8) und Sprache sind getrennt (Original §5 Modul 9): Prüfmodule liefern nur Codes.
// Hinweise zur Darstellung: Fehler rot, Hinweise orange (Entwurf), Erfolg grün.
export const TEXTE = Object.freeze({
  E01: 'Gib zuerst eine Umformungsoperation ein.',
  E02: 'Gib die umgeformte Gleichung ein.',
  E03: 'Deine Eingabe ist noch unvollständig. Überprüfe den mathematischen Ausdruck.',
  E04: 'Die umgeformte Gleichung muss genau ein Gleichheitszeichen enthalten.',
  E05: 'Verwende nur die Lösungsvariable dieser Aufgabe.',
  E06: 'In diesem Trainer sind nur lineare Terme zulässig.',
  E07: 'Du darfst hier nicht durch einen Term mit einer Variablen dividieren.',
  E08: 'Durch null darf nicht dividiert werden.',
  E09: 'Die Multiplikation mit null ist keine Äquivalenzumformung.',
  E10: 'Multipliziere hier nur mit einer von null verschiedenen Zahl.',
  O01: 'Deine umgeformte Gleichung passt nicht zur angegebenen Umformung. Überprüfe deine Umformungsoperation.',
  O02: 'Bei einer Termumformung darf sich der Wert der einzelnen Gleichungsseiten nicht verändern. Überprüfe deine angegebene Umformung.',
  O03: 'Beginne die Umformung mit +, −, · oder ÷ oder verwende T.',
  O04: 'Deine Gleichung hat sich noch nicht verändert. Führe eine sinnvolle Umformung durch.',
  A01: 'Du musst die angegebene Umformung auf beiden Seiten der Gleichung durchführen.',
  A02: 'Die Addition wurde nicht korrekt durchgeführt. Überprüfe die Terme und ihre Vorzeichen.',
  A03: 'Die Subtraktion wurde nicht korrekt durchgeführt. Überprüfe die Terme und ihre Vorzeichen.',
  M01: 'Die Multiplikation wurde nicht korrekt durchgeführt. Überprüfe, ob du alle Summanden richtig multipliziert hast.',
  D01: 'Die Division wurde nicht korrekt durchgeführt. Überprüfe, durch welche Zahl du dividieren musst und berechne das Ergebnis erneut.',
  K01: 'Die Klammer wurde nicht korrekt aufgelöst. Überprüfe das Ausmultiplizieren und die Vorzeichen.',
  T01: 'Die gleichartigen Terme wurden nicht korrekt zusammengefasst.',
  T02: 'Fasse nur gleichartige Terme zusammen.',
  T06: 'Die Termumformung ist nicht korrekt. Der Wert der Terme darf sich dabei nicht verändern.',
  V01: 'Überprüfe die Vorzeichen deiner Terme.',
  B01: 'Überprüfe deine Bruchrechnung.',
  B05: 'Dein Ergebnis ist richtig. Kürze den Bruch noch vollständig.',
  B06: 'Schreibe dein Ergebnis als ganze Zahl.',
  Z01: 'Überprüfe deine Rechnung mit den Dezimalzahlen.',
  Z02: 'Rechne in den Zwischenschritten mit exakten Werten weiter.',
  Z03: 'Runde dein Ergebnis korrekt auf zwei Nachkommastellen.',
  L01: 'Deine Umformung ist richtig. Vereinfache den Term mit der Variablen noch vollständig.',
  L02: 'Dein Ergebnis ist richtig. Vereinfache die Zahlenseite noch vollständig.',
  L03: 'Forme die Gleichung zunächst so um, dass keine Variable mehr sichtbar ist.',
  L04: 'Überlege, ob die entstandene Aussage wahr oder falsch ist.',
  L05: 'Gib die passende Lösungsmenge an: die leere Menge oder die reellen Zahlen.',
  F01: 'Überprüfe deine Umformung und berechne die umgeformte Gleichung erneut.',
  P01: 'Richtig – diese Äquivalenzumformung stimmt.',
  P02: 'Richtig – der Term wurde äquivalent umgeformt.',
  P03: 'Richtig – die Gleichung ist vollständig gelöst.',
  P04: 'Richtig – dein Ergebnis ist korrekt gerundet.',
  P05: 'Richtig! Keine reelle Zahl erfüllt die Gleichung.',
  P06: 'Richtig! Jede reelle Zahl erfüllt die Gleichung.',
});

/** Art der Rückmeldung für die Farbgebung */
export function art(code) {
  if (/^P/.test(code)) return 'erfolg';
  if (['B05', 'B06', 'L01', 'L02'].includes(code)) return 'hinweis';
  return 'fehler';
}

/** Schülertext; unbekannte Codes fallen auf die allgemeine Meldung F01 zurück (kein Absturz). */
export const text = (code) => TEXTE[code] ?? TEXTE.F01;
