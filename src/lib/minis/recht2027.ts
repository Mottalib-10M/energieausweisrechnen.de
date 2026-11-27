import { neuesRecht, iso, P } from '../engine';
import { T, jahrOptions, moisOptions, lien, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
const V = P.exemple.valeurs;
export default (l: L): MiniSpec => ({
  title: T(l, 'Welches Recht gilt für Ihren Ausweis?', 'Which rules apply to your certificate?'),
  cta: T(l, 'Brauchen Sie einen Ausweis?', 'Do you need one?'),
  exemple: P.exemple.description[l],
  inputs: [
    { id: 'jahr', label: T(l, 'Ausstellung (geplant) im Jahr', 'Issued (or planned) in'), def: 2027, options: jahrOptions(2017, 2028) },
    { id: 'monat', label: T(l, 'Monat', 'Month'), def: 2, options: moisOptions(l) },
    { id: 'nutzung', label: T(l, 'Gebäude', 'Building'), def: 0, choisir: T(l, 'Nutzung wählen', 'Choose the use'), options: [{ value: '1', label: T(l, 'nur Wohnen', 'homes only') }, { value: '2', label: T(l, 'auch Gewerbe', 'also commercial') }] },
  ],
  run: (v) => {
    const neu = neuesRecht(iso(v.jahr, v.monat));
    const rows: Array<[string, string]> = neu ? [
      [T(l, 'Form', 'Format'), T(l, 'digital, maschinenlesbar; Papier auf Wunsch', 'digital, machine-readable; paper on request')],
      [T(l, 'Ausweistyp', 'Type'), v.nutzung === 1 ? T(l, 'freie Wahl', 'free choice') : T(l, 'Bedarfsausweis', 'demand certificate')],
      [T(l, 'Verbrauchsdaten', 'Consumption data'), T(l, `${P.recht.verbrauch_jahre_2027} Jahre`, `${P.recht.verbrauch_jahre_2027} years`)],
      [T(l, 'Baudenkmal', 'Listed building'), T(l, 'nicht mehr ausgenommen', 'no longer exempt')],
    ] : [
      [T(l, 'Form', 'Format'), T(l, 'Papier oder PDF', 'paper or PDF')],
      [T(l, 'Ausweistyp', 'Type'), T(l, `Bedarfsausweis für Häuser unter ${P.recht.we_bedarf_unter} Wohnungen mit Bauantrag vor November 1977`, `demand certificate for buildings under ${P.recht.we_bedarf_unter} homes applied for before November 1977`)],
      [T(l, 'Verbrauchsdaten', 'Consumption data'), T(l, `${P.recht.verbrauch_monate_2026} Monate`, `${P.recht.verbrauch_monate_2026} months`)],
      [T(l, 'Baudenkmal', 'Listed building'), T(l, 'bei Verkauf und Vermietung ausgenommen', 'exempt on sale and letting')],
    ];
    return {
      head: [T(l, 'Es gilt', 'Applicable law'), neu ? T(l, 'neues Recht ab 1.1.2027', 'new rules from 1 Jan 2027') : T(l, 'Recht bis 31.12.2026', 'rules up to 31 Dec 2026')],
      rows: [...rows, [T(l, 'Gültigkeit', 'Validity'), T(l, `${P.recht.gueltigkeit_jahre} Jahre, auch für alte Ausweise`, `${P.recht.gueltigkeit_jahre} years, old ones stay valid`)]],
      ensuite: { texte: T(l, 'Prüfen Sie, welcher Ausweistyp für Ihr Haus zu diesem Datum zulässig ist.', 'Check which certificate type your house may use on that date.'), lien: lien(l, 'Welcher Ausweis für Ihr Haus', 'Which certificate for your house', 'verbrauchsausweis-oder-bedarfsausweis') },
      sources: T(l, 'BGBl. 2026 I Nr. 226, Art. 2 Nr. 31–34 und Art. 9 Abs. 2', 'Federal Law Gazette 2026 I no. 226, Art. 2 nos 31–34 and Art. 9(2)'),
    };
  },
});
