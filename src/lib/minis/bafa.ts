import { begZuschuss, P } from '../engine';
import { T, eur, type L } from './_kit';
import { weFeld, isfpFeld, wpbFeld, WPB_HINWEIS, BEG_QUELLE } from './_beg';
import type { MiniSpec } from '../mini-types';
const V = P.exemple.valeurs;
export default (l: L): MiniSpec => ({
  title: T(l, 'Ihr BAFA-Zuschuss für Dämmung, Fenster, Lüftung', 'Your BAFA grant for insulation, windows, ventilation'),
  cta: T(l, 'Ihre Höchstgrenze im Jahr', 'Your yearly ceiling'),
  exemple: P.exemple.description[l],
  inputs: [
    { id: 'daemmung', label: T(l, 'Dämmung (Wand, Dach, Decke)', 'Insulation (wall, roof, ceiling)'), def: V.daemmung, unit: '€', max: 10000000 },
    { id: 'fenster', label: T(l, 'Fenster und Außentüren', 'Windows and outer doors'), def: V.fenster, unit: '€', max: 10000000 },
    { id: 'anlage', label: T(l, 'Lüftung, Steuerung (ohne Heizung)', 'Ventilation, controls (no heating)'), def: V.anlage, unit: '€', max: 10000000, avance: true },
    weFeld(l, true), isfpFeld(l),
    wpbFeld(l, 0, true),
  ],
  run: (v) => {
    const z = begZuschuss({ daemmung: v.daemmung, fenster: v.fenster, anlage: v.anlage, we: v.we, isfp: v.isfp === 1, wpb: v.wpb === 1 });
    return {
      head: [T(l, 'BAFA-Zuschuss', 'BAFA grant'), eur(z.zuschuss, l)],
      rows: [
        [T(l, 'Förderfähig', 'Eligible cost'), `${eur(z.foerderfaehig, l)} ${T(l, 'von', 'of')} ${eur(z.summe, l)}`],
        [T(l, 'Grundförderung', 'Base grant'), eur(z.basis, l)],
        [T(l, 'Bonus für den Sanierungsfahrplan', 'Roadmap bonus'), z.isfpGilt ? eur(z.isfpTeil, l) : v.isfp !== 1 ? T(l, '0 € (kein Fahrplan)', '€0 (no roadmap)') : T(l, `0 € (erst ab ${eur(z.schwelle, l)} Kosten)`, `€0 (only from ${eur(z.schwelle, l)} of cost)`)],
        ...(z.wpbGilt ? [[T(l, 'Bonus für sehr schlechte Häuser', 'Bonus for very poor houses'), eur(z.wpbTeil, l)] as [string, string]] : z.wpbMoeglich > 0 ? [[T(l, 'Angekündigter Bonus für sehr schlechte Häuser (nicht mitgerechnet)', 'Announced bonus for very poor houses (not counted)'), eur(z.wpbMoeglich, l)] as [string, string]] : []),
        [T(l, 'Ihr Eigenanteil', 'Your share'), eur(z.eigen, l)],
      ],
      alert: z.ungenutzt ? T(l, `Ein Posten unter ${eur(P.beg.min_invest, l)} ist nicht förderfähig.`, `An item under ${eur(P.beg.min_invest, l)} is not eligible.`) : z.summe > z.cap ? T(l, `Über ${eur(z.cap, l)} im Jahr: den Rest im nächsten Kalenderjahr beantragen.`, `Above ${eur(z.cap, l)} a year: apply for the rest next calendar year.`) : undefined,
      note: (z.wpbMoeglich > 0 && !z.wpbGilt ? WPB_HINWEIS(l) + ' ' : '') + T(l, 'Antrag vor Vorhabenbeginn, mit einem Vertrag unter Förder-Vorbehalt. Heizung hat eigene Sätze und ist hier nicht gerechnet.', 'Apply before the project starts, with a contract subject to the grant. Heating has its own rates and is not included.'),
      sources: BEG_QUELLE(l),
    };
  },
});
