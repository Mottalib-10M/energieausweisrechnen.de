import { gueltigkeit, neuesRecht, iso, P } from '../engine';
import { T, heute, jahrOptions, moisOptions, monat, lien, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
const V = P.exemple.valeurs;
export default (l: L): MiniSpec => ({
  title: T(l, 'Bis wann gilt Ihr Energieausweis?', 'How long is your certificate valid?'),
  cta: T(l, 'Welchen Ausweis Sie brauchen', 'Which certificate you need'),
  exemple: P.exemple.description[l],
  inputs: [
    { id: 'ausstellJahr', label: T(l, 'Ausgestellt im Jahr', 'Issued in'), def: V.ausstellJahr, options: jahrOptions(2014, 2027) },
    { id: 'ausstellMonat', label: T(l, 'Monat der Ausstellung', 'Month of issue'), def: V.ausstellMonat, options: moisOptions(l) },
  ],
  run: (v) => {
    const g = gueltigkeit(v.ausstellJahr, v.ausstellMonat, heute());
    const ab = monat(g.ablauf, l);
    return {
      reponse: g.gueltig ? T(l, `Gültig bis ${ab}`, `Valid until ${ab}`) : T(l, `Achtung: abgelaufen seit ${ab}`, `Warning: expired since ${ab}`),
      head: [T(l, 'Ausgestellt', 'Issued'), monat(iso(v.ausstellJahr, v.ausstellMonat), l)],
      alert: g.gueltig ? (g.monateRest <= 12 ? T(l, `Noch ${g.monateRest} Monate gültig.`, `${g.monateRest} months left.`) : undefined) : T(l, 'Wohnen Sie selbst darin und verkaufen oder vermieten nicht? Dann müssen Sie nichts tun.', 'Living there yourself, not selling or letting? Then you need do nothing.'),
      rows: [[T(l, 'Gültigkeit', 'Validity'), T(l, `${P.recht.gueltigkeit_jahre} Jahre ab Ausstellung`, `${P.recht.gueltigkeit_jahre} years from issue`)]],
      details: [
        [T(l, 'Neuer Ausweis', 'New certificate'), neuesRecht(heute()) ? T(l, 'wird nach den Regeln ab 1.1.2027 ausgestellt (digital, neue Pflichtangaben)', 'issued under the rules from 1 Jan 2027 (digital, new details)') : T(l, 'bis 31.12.2026 ausgestellt: alte Regeln; ab 1.1.2027: neue Regeln (digital, neue Pflichtangaben)', 'issued by 31 Dec 2026: old rules; from 1 Jan 2027: new rules (digital, new details)')],
        [T(l, 'Welcher Typ', 'Which type'), T(l, 'Verbrauchs- oder Bedarfsausweis: hängt vom Baujahr und vom Ausstellungsdatum ab', 'consumption or demand certificate: depends on the year built and the issue date')],
      ],
      ensuite: g.gueltig && g.monateRest > 12
        ? { texte: T(l, 'Nichts zu tun. Erst wenn Sie nach Ablauf verkaufen oder vermieten, brauchen Sie einen neuen.', 'Nothing to do. You only need a new one if you sell or let after it expires.') }
        : { texte: T(l, 'Nur wenn Sie verkaufen oder vermieten: neuen Ausweis vor dem Inserat bestellen.', 'Only if you sell or let: order a new certificate before you advertise.'), lien: lien(l, 'Welcher Ausweis für Ihr Haus', 'Which certificate for your house', 'verbrauchsausweis-oder-bedarfsausweis') },
      note: T(l, 'Der Ausweis verliert seine Gültigkeit früher, wenn nach einer größeren Änderung am Gebäude ein neuer berechnet werden muss.', 'It lapses earlier if a major change to the building requires a new calculation.'),
      sources: T(l, '§ 79 Abs. 3 und § 80 Abs. 2 GModG; Art. 9 Abs. 2 BGBl. 2026 I Nr. 226', 'ss. 79(3) and 80(2) GModG; Art. 9(2) Federal Law Gazette 2026 I no. 226'),
    };
  },
});
