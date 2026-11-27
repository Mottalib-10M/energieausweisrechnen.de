import { begZuschuss, P } from '../engine';
import { T, eur, type L } from './_kit';
import { weFeld, isfpFeld, wpbFeld, WPB_HINWEIS, BEG_QUELLE, ANTRAG, EXPERTE } from './_beg';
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
        [T(l, 'Sie zahlen selbst', 'You pay yourself'), eur(z.eigen, l)],
        [T(l, `Gefördert werden höchstens ${eur(z.cap, l)} im Jahr`, `At most ${eur(z.cap, l)} a year is funded`), T(l, `${eur(z.foerderfaehig, l)} von ${eur(z.summe, l)}`, `${eur(z.foerderfaehig, l)} of ${eur(z.summe, l)}`)],
        ...(z.wpbGilt ? [[T(l, 'Bonus für sehr schlechte Häuser', 'Bonus for very poor houses'), eur(z.wpbTeil, l)] as [string, string]] : z.wpbMoeglich > 0 ? [[T(l, 'Angekündigter Bonus für sehr schlechte Häuser (nicht mitgerechnet)', 'Announced bonus for very poor houses (not counted)'), eur(z.wpbMoeglich, l)] as [string, string]] : []),
      ],
      details: [
        [T(l, 'Grundförderung', 'Base grant'), eur(z.basis, l)],
        [T(l, 'Bonus für den Sanierungsfahrplan', 'Roadmap bonus'), z.isfpGilt ? eur(z.isfpTeil, l) : v.isfp !== 1 ? T(l, '0 € (kein Fahrplan)', '€0 (no roadmap)') : T(l, `0 € (erst ab ${eur(z.schwelle, l)} Kosten)`, `€0 (only from ${eur(z.schwelle, l)} of cost)`)],
        EXPERTE(l),
      ],
      alert: z.ungenutzt ? T(l, `Ein Posten unter ${eur(P.beg.min_invest, l)} ist nicht förderfähig.`, `An item under ${eur(P.beg.min_invest, l)} is not eligible.`) : z.summe > z.cap ? T(l, `Über ${eur(z.cap, l)} im Jahr: den Rest im nächsten Kalenderjahr beantragen.`, `Above ${eur(z.cap, l)} a year: apply for the rest next calendar year.`) : undefined,
      note: (z.wpbMoeglich > 0 && !z.wpbGilt ? WPB_HINWEIS(l) + ' ' : '') + T(l, 'Heizung hat eigene Sätze und ist hier nicht gerechnet.', 'Heating has its own rates and is not included.'),
      ensuite: { texte: ANTRAG(l) },
      sources: BEG_QUELLE(l),
    };
  },
});
