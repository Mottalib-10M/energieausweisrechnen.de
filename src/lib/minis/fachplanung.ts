import { fachplanung, P } from '../engine';
import { T, eur, pct, type L } from './_kit';
import { weFeld } from './_beg';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Baubegleitung durch den Energieberater nach Förderung', 'Adviser’s planning and site supervision after the grant'),
  cta: T(l, 'Zuschuss für die Arbeiten', 'Grant for the works'),
  exemple: T(l, 'Beispiel: Einfamilienhaus, Honorar 4.000 € für Planung und Baubegleitung', 'Example: house, €4,000 fee for planning and supervision'),
  inputs: [{ id: 'bb', label: T(l, 'Honorar Fachplanung und Baubegleitung', 'Fee for planning and supervision'), def: 4000, unit: '€', max: 1000000 }, weFeld(l)],
  run: (v) => {
    const f = fachplanung(v.bb, v.we);
    return {
      head: [T(l, 'Zuschuss', 'Grant'), eur(f.zuschuss, l)],
      rows: [[T(l, 'Sie zahlen selbst', 'You pay yourself'), eur(f.eigen, l)], [T(l, 'Gefördert wird höchstens', 'Funded at most'), eur(f.cap, l)]],
      details: [[T(l, 'Fördersatz', 'Rate'), pct(P.beg.fachplanung_satz, l, 0)]],
      ensuite: { texte: T(l, 'Beantragen Sie die Baubegleitung mit demselben BAFA-Antrag wie die Arbeiten, vor deren Beginn.', 'Apply for the supervision in the same BAFA application as the works, before they start.') },
      sources: T(l, 'Richtlinie BEG EM, Nr. 8.3.1 b und 8.4.7', 'BEG EM guideline, nos 8.3.1 b and 8.4.7'),
    };
  },
});
