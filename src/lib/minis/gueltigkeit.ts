import { gueltigkeit, neuesRecht, iso, P } from '../engine';
import { T, heute, jahrOptions, moisOptions, monat, type L } from './_kit';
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
    const neu = neuesRecht(g.ablauf);
    return {
      head: [T(l, 'Gültig bis', 'Valid until'), T(l, `${ab}`, `${ab}`)],
      alert: g.gueltig ? (g.monateRest <= 12 ? T(l, `Noch ${g.monateRest} Monate: rechtzeitig einen neuen bestellen, wenn Sie verkaufen oder vermieten.`, `${g.monateRest} months left: order a new one in time if you sell or let.`) : undefined) : T(l, 'Abgelaufen: bei Verkauf oder Vermietung brauchen Sie einen neuen Ausweis.', 'Expired: you need a new certificate to sell or let.'),
      rows: [
        [T(l, 'Ausgestellt', 'Issued'), monat(iso(v.ausstellJahr, v.ausstellMonat), l)],
        [T(l, 'Gültigkeit', 'Validity'), T(l, `${P.recht.gueltigkeit_jahre} Jahre`, `${P.recht.gueltigkeit_jahre} years`)],
        [T(l, 'Noch gültig heute', 'Still valid today'), g.gueltig ? T(l, `ja, ${g.monateRest} Monate`, `yes, ${g.monateRest} months`) : T(l, 'nein', 'no')],
        [T(l, 'Ein neuer Ausweis folgt dem Recht', 'A new certificate follows the law'), neu ? T(l, 'ab 1.1.2027 (digital, neue Pflichtangaben)', 'from 1 Jan 2027 (digital, new details)') : T(l, 'bis Ende 2026', 'up to end-2026')],
      ],
      note: T(l, 'Der Ausweis verliert seine Gültigkeit früher, wenn nach einer größeren Änderung am Gebäude ein neuer berechnet werden muss.', 'It lapses earlier if a major change to the building requires a new calculation.'),
      sources: T(l, '§ 79 Abs. 3 und § 80 Abs. 2 GModG; Art. 9 Abs. 2 BGBl. 2026 I Nr. 226', 'ss. 79(3) and 80(2) GModG; Art. 9(2) Federal Law Gazette 2026 I no. 226'),
    };
  },
});
