import { kfw261, P, type Stufe } from '../engine';
import { T, eur, pct, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
const ST: Stufe[] = ['85', '70', '55', '40', 'denkmal'];
const yn = (l: L) => [{ value: '0', label: T(l, 'Nein', 'No') }, { value: '1', label: T(l, 'Ja', 'Yes') }];
export default (l: L): MiniSpec => ({
  title: T(l, 'Ihr Tilgungszuschuss im KfW-Kredit 261', 'Your repayment grant on KfW loan 261'),
  cta: T(l, 'Effizienzhaus oder Einzelmaßnahmen?', 'Efficiency house or single measures?'),
  exemple: T(l, 'Beispiel: Einfamilienhaus, Kredit 120.000 € für Effizienzhaus 55', 'Example: house, €120,000 loan for efficiency house 55'),
  inputs: [
    { id: 'stufe', label: T(l, 'Effizienzhaus-Stufe nach Sanierung', 'Efficiency house level after works'), def: 0, choisir: T(l, 'Stufe wählen', 'Choose the level'), options: ST.map((s, i) => ({ value: String(i + 1), label: s === 'denkmal' ? T(l, 'Denkmal', 'Listed') : `EH ${s}` })) },
    { id: 'kredit', label: T(l, 'Kreditbetrag', 'Loan amount'), def: P.exemple.valeurs.kredit, unit: '€', max: 100000000 },
    { id: 'nh', label: T(l, 'Nachhaltigkeits-Klasse (QNG PLUS)?', 'Sustainability class (QNG PLUS)?'), def: 0, options: yn(l), avance: true },
    { id: 'wpb', label: T(l, 'Worst Performing Building?', 'Worst performing building?'), def: 0, options: yn(l), avance: true },
    { id: 'sersan', label: T(l, 'Serielle Sanierung?', 'Serial renovation?'), def: 0, options: yn(l), avance: true },
    { id: 'we', label: T(l, 'Wohnungen', 'Homes'), def: P.exemple.valeurs.we, max: 500, avance: true },
  ],
  run: (v) => {
    const r = kfw261({ stufe: ST[v.stufe - 1] ?? '55', nh: v.nh === 1, wpb: v.wpb === 1, sersan: v.sersan === 1, kredit: v.kredit, we: v.we });
    return {
      head: [T(l, 'Tilgungszuschuss', 'Repayment grant'), eur(r.zuschuss, l)],
      rows: [[T(l, 'Satz', 'Rate'), pct(r.satz, l, 0)], [T(l, 'Kredit angesetzt', 'Loan counted'), eur(r.kredit, l)], [T(l, 'Zurückzuzahlen', 'To repay'), eur(r.rest, l)]],
      alert: r.satz === 0 ? T(l, 'Für diese Stufe gibt es seit September 2026 keinen Tilgungszuschuss mehr, nur den Kredit.', 'Since September 2026 this level gets no repayment grant, only the loan.') : v.wpb && !r.wpbGilt ? T(l, 'Der WPB-Bonus gilt nur für EH 70, 55 und 40.', 'The WPB bonus applies only to EH 70, 55 and 40.') : undefined,
      note: T(l, `Kredit höchstens ${eur(P.kfw261.kredit_max, l)} je Wohnung. Zinsen tagesaktuell bei der KfW; Antrag über die Hausbank vor Vorhabenbeginn.`, `Loan capped at ${eur(P.kfw261.kredit_max, l)} per home. Interest set daily by KfW; apply through your bank before starting.`),
      sources: T(l, 'KfW-Merkblatt 261, Stand 09/2026, gültig ab 24.09.2026', 'KfW information sheet 261, 09/2026, valid from 24 Sep 2026'),
    };
  },
});
