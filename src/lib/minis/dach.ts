import { geschossdecke, P } from '../engine';
import { T, num, jahrOptions, moisOptions, monat, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Müssen Sie die oberste Geschossdecke dämmen?', 'Must you insulate the top-floor ceiling?'),
  cta: T(l, 'Zuschuss für die Dämmung', 'Grant for the insulation'),
  exemple: T(l, 'Beispiel: Einfamilienhaus, 2026 gekauft, Verkäufer wohnte dort schon 2002', 'Example: house bought in 2026, seller lived there in 2002'),
  inputs: [
    { id: 'we', label: T(l, 'Wohnungen im Haus', 'Homes in the building'), def: P.exemple.valeurs.we, max: 500 },
    { id: 'selbst', label: T(l, 'Hat der Eigentümer am 1.2.2002 selbst dort gewohnt?', 'Did the owner live there on 1 Feb 2002?'), def: 1, options: [{ value: '1', label: T(l, 'Ja', 'Yes') }, { value: '0', label: T(l, 'Nein', 'No') }] },
    { id: 'wechsel', label: T(l, 'Seitdem verkauft, geerbt, verschenkt?', 'Sold, inherited or given since?'), def: 1, options: [{ value: '1', label: T(l, 'Ja', 'Yes') }, { value: '0', label: T(l, 'Nein', 'No') }] },
    { id: 'wj', label: T(l, 'Erster Eigentümerwechsel im Jahr', 'First change of owner in'), def: 2026, options: jahrOptions(2002, 2027), showIf: (v) => v.wechsel === 1 },
    { id: 'wm', label: T(l, 'Monat', 'Month'), def: 5, options: moisOptions(l), showIf: (v) => v.wechsel === 1 },
  ],
  run: (v) => {
    const g = geschossdecke({ we: v.we, selbst2002: v.selbst === 1, wechsel: v.wechsel === 1, wechselJahr: v.wj, wechselMonat: v.wm });
    return {
      verdict: true,
      head: [T(l, 'Dämmpflicht', 'Duty to insulate'), g.pflicht ? (g.frist ? T(l, `Ja, bis ${monat(g.frist, l)}`, `Yes, by ${monat(g.frist, l)}`) : T(l, 'Ja, schon jetzt', 'Yes, already')) : T(l, 'Nein', 'No')],
      rows: [
        [T(l, 'Ziel', 'Target'), `U ≤ ${num(P.recht.geschoss_u, l, 2)} W/(m²K)`],
        [T(l, 'Erfüllt auch durch', 'Also met by'), T(l, 'gedämmtes Dach darüber', 'an insulated roof above')],
        [T(l, 'Für den BAFA-Zuschuss nötig', 'Needed for the BAFA grant'), `U ≤ ${num(P.tma.geschossdecke, l, 2)} W/(m²K)`],
      ],
      alert: g.pflicht ? T(l, `Gilt nur, wenn die Decke den Mindestwärmeschutz nicht erfüllt. Verstoß: Bußgeld bis ${num(P.recht.bussgeld_daemmung, l)} €.`, `Applies only if the ceiling misses the minimum insulation. Breach: fine of up to €${num(P.recht.bussgeld_daemmung, l)}.`) : undefined,
      note: T(l, 'In Häusern mit höchstens zwei Wohnungen, von denen der Eigentümer eine selbst bewohnt, entfällt die Pflicht, soweit sich die Dämmung nicht in angemessener Frist durch die Ersparnis bezahlt macht.', 'In houses with at most two homes, one of them owner-occupied, the duty lapses where the insulation does not pay for itself through savings within a reasonable period.'),
      sources: T(l, '§ 35 Abs. 1, 3 und 4, § 108 GModG; Technische Mindestanforderungen BEG EM', 'ss. 35(1),(3),(4) and 108 GModG; BEG EM technical requirements'),
    };
  },
});
