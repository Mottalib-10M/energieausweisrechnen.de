import { kfw261, begZuschuss, P, type Stufe } from '../engine';
import { T, eur, pct, type L } from './_kit';
import { ANTRAG } from './_beg';
import type { MiniSpec } from '../mini-types';
const ST: Stufe[] = ['85', '70', '55', '40'];
export default (l: L): MiniSpec => ({
  title: T(l, 'Effizienzhaus (KfW) oder Einzelmaßnahmen (BAFA)?', 'Efficiency house (KfW) or single measures (BAFA)?'),
  cta: T(l, 'Tilgungszuschuss im Detail', 'Repayment grant in detail'),
  exemple: P.exemple.description[l],
  inputs: [
    { id: 'kosten', label: T(l, 'Sanierungskosten an der Hülle', 'Envelope renovation cost'), def: P.exemple.valeurs.daemmung + P.exemple.valeurs.fenster, unit: '€', max: 100000000 },
    { id: 'stufe', label: T(l, 'Erreichbare Effizienzhaus-Stufe', 'Reachable efficiency house level'), def: 0, choisir: T(l, 'Stufe wählen', 'Choose the level'), options: ST.map((s, i) => ({ value: String(i + 1), label: `EH ${s}` })) },
    { id: 'isfp', label: T(l, 'Sanierungsfahrplan vorhanden?', 'Roadmap in place?'), def: 1, options: [{ value: '1', label: T(l, 'Ja', 'Yes') }, { value: '0', label: T(l, 'Nein', 'No') }] },
  ],
  run: (v) => {
    const we = P.exemple.valeurs.we;
    const k = kfw261({ stufe: ST[v.stufe - 1] ?? '55', nh: false, wpb: false, sersan: false, kredit: v.kosten, we });
    const b = begZuschuss({ daemmung: v.kosten, fenster: 0, anlage: 0, we, isfp: v.isfp === 1, wpb: false });
    const kfw = k.zuschuss > b.zuschuss;
    return {
      verdict: true,
      reponse: kfw ? T(l, 'Mehr bringt der KfW-Kredit 261 (Effizienzhaus)', 'KfW loan 261 (efficiency house) pays more') : T(l, 'Mehr bringen die BAFA-Zuschüsse für Einzelmaßnahmen', 'BAFA grants for single measures pay more'),
      head: [T(l, 'Vorteil', 'Advantage'), eur(Math.abs(k.zuschuss - b.zuschuss), l)],
      rows: [[T(l, 'KfW 261 Tilgungszuschuss', 'KfW 261 repayment grant'), eur(k.zuschuss, l)], [T(l, 'BAFA-Zuschuss (Hülle)', 'BAFA grant (envelope)'), eur(b.zuschuss, l)]],
      ensuite: kfw ? { texte: T(l, 'Ein Energieberater aus der amtlichen Expertenliste plant die Sanierung. Den Kredit beantragen Sie bei einer Bank Ihrer Wahl, bevor das Vorhaben beginnt.', 'An energy adviser from the official expert list plans the renovation. You apply for the loan at a bank of your choice before the project starts.') }
        : { texte: ANTRAG(l) },
      note: T(l, `Beides für dieselben Kosten geht nicht. Das Effizienzhaus verlangt meist auch eine neue Heizung mit mindestens ${pct(P.kfw261.ee_anteil, l, 0)} erneuerbarer Wärme, die hier nicht gerechnet ist.`, `You cannot claim both for the same cost. An efficiency house usually also needs heating with at least ${pct(P.kfw261.ee_anteil, l, 0)} renewable heat, not counted here.`),
      sources: T(l, 'Richtlinie BEG EM, Nr. 8.6; KfW-Merkblatt 261, Stand 09/2026', 'BEG EM guideline, no. 8.6; KfW information sheet 261, 09/2026'),
    };
  },
});
