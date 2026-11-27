import { begZuschuss, steuerbonus, P } from '../engine';
import { T, eur, type L } from './_kit';
import { ANTRAG } from './_beg';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'BAFA-Zuschuss oder Steuerbonus für Ihre Fenster?', 'BAFA grant or tax credit for your windows?'),
  cta: T(l, 'Fördervoraussetzungen der Fenster', 'Window requirements'),
  exemple: P.exemple.description[l],
  inputs: [
    { id: 'kosten', label: T(l, 'Kosten Fenstertausch brutto', 'Window replacement cost incl. VAT'), def: P.exemple.valeurs.fenster, unit: '€', max: 10000000 },
    { id: 'selbst', label: T(l, 'Bewohnen Sie das Haus selbst?', 'Do you live in it yourself?'), def: 1, options: [{ value: '1', label: T(l, 'Ja', 'Yes') }, { value: '0', label: T(l, 'Nein, vermietet', 'No, let') }] },
    { id: 'isfp', label: T(l, 'Sanierungsfahrplan vorhanden?', 'Roadmap in place?'), def: 0, options: [{ value: '0', label: T(l, 'Nein', 'No') }, { value: '1', label: T(l, 'Ja', 'Yes') }], avance: true },
  ],
  run: (v) => {
    const z = begZuschuss({ daemmung: 0, fenster: v.kosten, anlage: 0, we: P.exemple.valeurs.we, isfp: v.isfp === 1, wpb: false });
    const s = v.selbst ? steuerbonus(v.kosten) : undefined;
    const besser = s && s.summe > z.zuschuss ? 'steuer' : 'bafa';
    return {
      verdict: true,
      reponse: besser === 'steuer' ? T(l, 'Mehr bringt der Steuerbonus', 'The tax credit pays more') : T(l, 'Mehr bringt der BAFA-Zuschuss', 'The BAFA grant pays more'),
      head: [T(l, 'Vorteil', 'Advantage'), eur(Math.abs((s?.summe ?? 0) - z.zuschuss), l)],
      rows: [
        [T(l, 'BAFA-Zuschuss', 'BAFA grant'), eur(z.zuschuss, l)],
        [T(l, 'Steuerbonus über drei Jahre', 'Tax credit over three years'), s ? eur(s.summe, l) : T(l, 'nur bei Selbstnutzung', 'owner-occupiers only')],
        ...(s ? [[T(l, 'davon Jahr 1 / 2 / 3', 'year 1 / 2 / 3'), s.jahre.map((x) => eur(x, l)).join(' / ')] as [string, string]] : []),
      ],
      ensuite: besser === 'steuer' ? { texte: T(l, 'Keinen BAFA-Antrag stellen. Lassen Sie die Fenster von einem Fachbetrieb einbauen und verlangen Sie dessen Bescheinigung für die Steuererklärung.', 'Do not apply to BAFA. Have a specialist firm fit the windows and ask for its certificate for your tax return.') } : { texte: ANTRAG(l) },
      note: T(l, `Entweder oder: wer den Zuschuss nimmt, verliert den Steuerbonus für diese Fenster. Steuerbonus nur bei mehr als ${P.st35c.alter_jahre} Jahre altem Haus und Abschluss bis Ende 2029; er setzt Einkommensteuer in dieser Höhe voraus.`, `One or the other: taking the grant rules out the credit for these windows. The credit needs a home over ${P.st35c.alter_jahre} years old, work finished by end-2029, and enough income tax to offset.`),
      sources: T(l, '§ 35c, § 52 Abs. 35a EStG; Richtlinie BEG EM, Nr. 8.4.1', 'ss. 35c, 52(35a) EStG; BEG EM guideline, no. 8.4.1'),
    };
  },
});
