import { begZuschuss, P } from '../engine';
import { T, eur, type L } from './_kit';
import { weFeld, wpbFeld, WPB_HINWEIS, BEG_QUELLE } from './_beg';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Fassade dämmen: Ihr Zuschuss heute, und was angekündigt ist', 'Façade insulation: your grant today, and what is announced'),
  cta: T(l, 'Gesamten Zuschuss berechnen', 'Work out the whole grant'),
  exemple: P.exemple.description[l],
  inputs: [
    { id: 'daemmung', label: T(l, 'Kosten Fassadendämmung brutto', 'Façade insulation cost incl. VAT'), def: P.exemple.valeurs.daemmung, unit: '€', max: 10000000 },
    { id: 'isfp', label: T(l, 'Sanierungsfahrplan vorhanden?', 'Roadmap in place?'), def: 1, options: [{ value: '1', label: T(l, 'Ja', 'Yes') }, { value: '0', label: T(l, 'Nein', 'No') }] },
    wpbFeld(l),
    weFeld(l, true),
  ],
  run: (v) => {
    const z = begZuschuss({ daemmung: v.daemmung, fenster: 0, anlage: 0, we: v.we, isfp: v.isfp === 1, wpb: v.wpb === 1 });
    return {
      head: [T(l, 'BAFA-Zuschuss nach heutigem Stand', 'BAFA grant as things stand'), eur(z.zuschuss, l)],
      rows: [
        [T(l, 'Grundförderung', 'Base grant'), eur(z.basis, l)],
        [T(l, 'Bonus für den Sanierungsfahrplan', 'Roadmap bonus'), z.isfpGilt ? eur(z.isfpTeil, l) : v.isfp !== 1 ? T(l, '0 € (kein Fahrplan)', '€0 (no roadmap)') : T(l, `0 € (erst ab ${eur(z.schwelle, l)} Kosten)`, `€0 (only from ${eur(z.schwelle, l)} of cost)`)],
        [T(l, 'Angekündigter Bonus für sehr schlechte Häuser (nicht mitgerechnet)', 'Announced bonus for very poor houses (not counted)'), z.wpbMoeglich > 0 ? eur(z.wpbMoeglich, l) : T(l, 'keiner', 'none')],
        [T(l, 'Ihr Eigenanteil', 'Your share'), eur(z.eigen, l)],
      ],
      alert: z.wpbMoeglich > 0 ? WPB_HINWEIS(l) : v.wpb === 1 ? T(l, 'Der angekündigte Bonus für sehr schlechte Häuser setzt einen Sanierungsfahrplan voraus.', 'The announced bonus for very poor houses requires a renovation roadmap.') : undefined,
      note: T(l, 'Wer auf den Bonus warten will: vorher keinen Vertrag ohne Förder-Vorbehalt unterschreiben.', 'If you want to wait for the bonus: do not sign a contract without a grant condition first.'),
      sources: BEG_QUELLE(l) + T(l, ' (Webseite gelesen am 26.11.2026)', ' (website read 26 Nov 2026)'),
    };
  },
});
