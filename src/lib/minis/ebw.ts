import { ebw, P } from '../engine';
import { T, eur, type L } from './_kit';
import { weFeld } from './_beg';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Was zahlt das BAFA für Ihre Energieberatung?', 'What BAFA pays for your energy advice'),
  cta: T(l, 'Lohnt sich der Sanierungsfahrplan?', 'Is the roadmap worth it?'),
  exemple: P.exemple.description[l],
  inputs: [
    { id: 'honorar', label: T(l, 'Honorar des Energieberaters (brutto)', 'Adviser’s fee (gross)'), def: P.exemple.valeurs.honorar, unit: '€', max: 100000 },
    weFeld(l),
    { id: 'weg', label: T(l, 'Eigentümergemeinschaft mit Vortrag in der Versammlung?', 'Owners’ association with presentation at the meeting?'), def: 0, options: [{ value: '0', label: T(l, 'Nein', 'No') }, { value: '1', label: T(l, 'Ja', 'Yes') }], avance: true },
  ],
  run: (v) => {
    const b = ebw(v.honorar, v.we, v.weg === 1);
    return {
      head: [T(l, 'BAFA-Zuschuss', 'BAFA grant'), eur(b.zuschuss, l)],
      rows: [[T(l, 'Sie zahlen selbst', 'You pay yourself'), eur(b.eigen, l)], [T(l, 'Höchstbetrag für Ihr Haus', 'Cap for your building'), eur(b.max, l)]],
      ensuite: { texte: T(l, 'Wählen Sie einen Berater aus der Energieeffizienz-Expertenliste. Er stellt den Antrag vor Beginn im BAFA-Portal; der Zuschuss wird mit seinem Honorar verrechnet.', 'Choose an adviser from the energy efficiency expert list. They file the application on the BAFA portal before starting; the grant is set against the fee.') },
      sources: T(l, 'BAFA, Bundesförderung Energieberatung für Wohngebäude', 'BAFA, federal grant for energy advice on residential buildings'),
    };
  },
});
