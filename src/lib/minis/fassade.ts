import { begZuschuss, P } from '../engine';
import { T, eur, type L } from './_kit';
import { weFeld, BEG_QUELLE } from './_beg';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Fassade dämmen: jetzt oder mit WPB-Bonus 2027?', 'Insulate the façade now or with the 2027 WPB bonus?'),
  cta: T(l, 'Gesamten Zuschuss berechnen', 'Work out the whole grant'),
  exemple: P.exemple.description[l],
  inputs: [
    { id: 'daemmung', label: T(l, 'Kosten Fassadendämmung brutto', 'Façade insulation cost incl. VAT'), def: P.exemple.valeurs.daemmung, unit: '€', max: 10000000 },
    { id: 'isfp', label: T(l, 'Sanierungsfahrplan vorhanden?', 'Roadmap in place?'), def: 1, options: [{ value: '1', label: T(l, 'Ja', 'Yes') }, { value: '0', label: T(l, 'Nein', 'No') }] },
    { id: 'wpb', label: T(l, 'Gehört das Haus zu den Worst Performing Buildings?', 'Is it a worst performing building?'), def: 1, options: [{ value: '1', label: T(l, 'Ja, laut Energieberater', 'Yes, per the adviser') }, { value: '0', label: T(l, 'Nein / unklar', 'No / unclear') }] },
    weFeld(l, true),
  ],
  run: (v) => {
    const a = { daemmung: v.daemmung, fenster: 0, anlage: 0, we: v.we, isfp: v.isfp === 1, wpb: v.wpb === 1 };
    const jetzt = begZuschuss({ ...a, antrag: '2026-12-01' });
    const spaeter = begZuschuss({ ...a, antrag: '2027-04-01' });
    const plus = spaeter.zuschuss - jetzt.zuschuss;
    return {
      verdict: true,
      head: [T(l, 'Warten auf 2027 bringt', 'Waiting for 2027 adds'), eur(plus, l)],
      rows: [[T(l, 'Antrag 2026', 'Apply in 2026'), eur(jetzt.zuschuss, l)], [T(l, 'Antrag ab Bonusstart 2027', 'Apply once the 2027 bonus starts'), eur(spaeter.zuschuss, l)]],
      alert: plus > 0 ? T(l, 'Der Start ist für das erste Quartal 2027 angekündigt, ein genaues Datum gibt es noch nicht: erst beantragen, dann Vertrag unterschreiben.', 'The start is announced for Q1 2027 without an exact date: apply first, then sign.') : T(l, 'Ohne iSFP oder ohne WPB-Einstufung bringt Warten nichts.', 'Without an iSFP or a WPB rating, waiting gains nothing.'),
      sources: BEG_QUELLE(l),
    };
  },
});
