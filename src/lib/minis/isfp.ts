import { begZuschuss, ebw, P } from '../engine';
import { T, eur, type L } from './_kit';
import { weFeld, BEG_QUELLE } from './_beg';
import { lien } from './_kit';
import type { MiniSpec } from '../mini-types';
const V = P.exemple.valeurs;
export default (l: L): MiniSpec => ({
  title: T(l, 'Lohnt sich ein Sanierungsfahrplan für Sie?', 'Does a renovation roadmap pay off for you?'),
  cta: T(l, 'Zuschuss für die Beratung', 'Grant for the advice'),
  exemple: P.exemple.description[l],
  inputs: [
    { id: 'kosten', label: T(l, 'Geplante Kosten an der Hülle in einem Jahr', 'Planned envelope cost in one year'), def: V.daemmung + V.fenster, unit: '€', max: 10000000 },
    { id: 'honorar', label: T(l, 'Honorar für den Sanierungsfahrplan', 'Fee for the roadmap'), def: V.honorar, unit: '€', max: 100000 },
    weFeld(l, true),
  ],
  run: (v) => {
    const mit = begZuschuss({ daemmung: v.kosten, fenster: 0, anlage: 0, we: v.we, isfp: true, wpb: false });
    const ohne = begZuschuss({ daemmung: v.kosten, fenster: 0, anlage: 0, we: v.we, isfp: false, wpb: false });
    const b = ebw(v.honorar, v.we, false);
    const plus = mit.zuschuss - ohne.zuschuss - b.eigen;
    return {
      verdict: true,
      reponse: plus > 0 ? T(l, `Ja: unterm Strich ${eur(plus, l)} mehr`, `Yes: ${eur(plus, l)} better off overall`) : T(l, 'Nein, nicht bei diesen Kosten', 'No, not at this cost'),
      head: [T(l, 'Unterm Strich mit Sanierungsfahrplan', 'Net gain with a roadmap'), eur(plus, l)],
      rows: [
        [T(l, 'Mehr Zuschuss durch den Fahrplan', 'Extra grant from the roadmap'), eur(mit.zuschuss - ohne.zuschuss, l)],
        [T(l, 'Beratung nach BAFA-Zuschuss', 'Advice after BAFA grant'), eur(b.eigen, l)],
      ],
      details: [[T(l, 'Ab dieser Summe zählt der Bonus', 'Bonus counts from'), eur(mit.schwelle, l)]],
      alert: v.kosten < mit.schwelle ? T(l, 'Unter der Mindestsumme bringt der Fahrplan keinen Bonus, nur einen Plan.', 'Below the minimum the roadmap gives no bonus, only a plan.') : undefined,
      ensuite: plus > 0 ? { texte: T(l, 'Wählen Sie einen Berater aus der Energieeffizienz-Expertenliste. Er stellt den Antrag für die Beratung vor Beginn im BAFA-Portal; danach beantragen Sie die Arbeiten.', 'Choose an adviser from the energy efficiency expert list. They file the advice application on the BAFA portal before starting; after that you apply for the works.'), lien: lien(l, 'Zuschuss für die Beratung', 'Grant for the advice', 'isfp-foerderung') }
        : { texte: T(l, 'Beantragen Sie die Arbeiten ohne Fahrplan, beim BAFA vor Beginn der Arbeiten.', 'Apply for the works without a roadmap, to BAFA before work starts.'), lien: lien(l, 'Zuschuss für die Arbeiten', 'Grant for the works', 'bafa-foerderung') },
      note: T(l, `Der Plan gilt ${P.beg.isfp_jahre} Jahre: jede Etappe mit genug Kosten bekommt den Bonus erneut.`, `The roadmap counts for ${P.beg.isfp_jahre} years: every stage with enough cost gets the bonus again.`),
      sources: BEG_QUELLE(l),
    };
  },
});
