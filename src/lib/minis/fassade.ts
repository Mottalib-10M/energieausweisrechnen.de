import { begZuschuss, P } from '../engine';
import { T, eur, num, pct, lien, type L } from './_kit';
import { weFeld, wpbFeld, WPB_HINWEIS, BEG_QUELLE, ANTRAG, EXPERTE } from './_beg';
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
    const mitPlan = v.isfp === 1 ? undefined : begZuschuss({ daemmung: v.daemmung, fenster: 0, anlage: 0, we: v.we, isfp: true, wpb: false });
    // L'argent d'abord (règle du 27/11) : ce que paie la personne, ce qui compte pour le plafond, puis l'écart en euros ; le barème en détails.
    const rows: Array<[string, string]> = [
      [T(l, 'Sie zahlen selbst', 'You pay yourself'), eur(z.eigen, l)],
      [T(l, `Gefördert werden höchstens ${eur(z.cap, l)} im Jahr`, `At most ${eur(z.cap, l)} a year is funded`), T(l, `${eur(z.foerderfaehig, l)} von ${eur(z.summe, l)}`, `${eur(z.foerderfaehig, l)} of ${eur(z.summe, l)}`)],
    ];
    if (mitPlan && mitPlan.zuschuss > z.zuschuss) rows.push([T(l, 'Mit Sanierungsfahrplan bekämen Sie', 'With a renovation roadmap you would get'), eur(mitPlan.zuschuss, l)]);
    else if (z.wpbMoeglich > 0) rows.push([T(l, 'Angekündigter Bonus für sehr schlechte Häuser (nicht mitgerechnet)', 'Announced bonus for very poor houses (not counted)'), eur(z.wpbMoeglich, l)]);
    return {
      head: [T(l, 'BAFA-Zuschuss nach heutigem Stand', 'BAFA grant as things stand'), eur(z.zuschuss, l)],
      rows,
      details: [
        [T(l, 'Grundförderung', 'Base grant'), `${pct(P.beg.satz_huelle, l, 0)} × ${eur(z.foerderfaehig, l)} = ${eur(z.basis, l)}`],
        [T(l, 'Bonus für den Sanierungsfahrplan', 'Roadmap bonus'), z.isfpGilt ? eur(z.isfpTeil, l) : v.isfp !== 1 ? T(l, '0 € (kein Fahrplan)', '€0 (no roadmap)') : T(l, `0 € (erst ab ${eur(z.schwelle, l)} Kosten)`, `€0 (only from ${eur(z.schwelle, l)} of cost)`)],
        [T(l, 'Bedingung', 'Condition'), T(l, `Wand nach der Dämmung mit U-Wert (Wärmeverlust) höchstens ${num(P.tma.aussenwand, l, 2)} W/(m²K)`, `wall U value (heat loss) after insulation at most ${num(P.tma.aussenwand, l, 2)} W/(m²K)`)],
        EXPERTE(l),
      ],
      alert: z.wpbMoeglich > 0 ? WPB_HINWEIS(l) : v.wpb === 1 ? T(l, 'Der angekündigte Bonus für sehr schlechte Häuser setzt einen Sanierungsfahrplan voraus.', 'The announced bonus for very poor houses requires a renovation roadmap.') : undefined,
      note: v.wpb === 1 ? T(l, 'Wer auf den Bonus warten will: vorher keinen Vertrag unterschreiben, der auch ohne Förderzusage gilt.', 'If you want to wait for the bonus: do not sign a contract that holds even without grant approval.') : undefined,
      ensuite: { texte: ANTRAG(l), lien: lien(l, 'Zuschuss für alle Arbeiten', 'Grant for all the works', 'bafa-foerderung') },
      sources: BEG_QUELLE(l) + T(l, ' (Webseite gelesen am 26.11.2026)', ' (website read 26 Nov 2026)'),
    };
  },
});
