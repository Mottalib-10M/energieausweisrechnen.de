import { abrechnungOk, P } from '../engine';
import { T, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Reichen Ihre Heizkostenabrechnungen?', 'Are your heating bills enough?'),
  cta: T(l, 'Ihre Effizienzklasse', 'Your efficiency class'),
  exemple: T(l, 'Beispiel: zwei Jahresabrechnungen, die letzte endete vor 8 Monaten', 'Example: two annual bills, the latest ended 8 months ago'),
  inputs: [
    { id: 'monate', label: T(l, 'Zusammenhängende Monate in den Abrechnungen', 'Consecutive months covered'), def: 24, unit: T(l, 'Monate', 'months'), max: 120 },
    { id: 'alter', label: T(l, 'Ende der letzten Abrechnung liegt zurück', 'Latest billing period ended'), def: 8, unit: T(l, 'Monate', 'months ago'), max: 120 },
    { id: 'neu', label: T(l, 'Ausstellung', 'Issue date'), def: 0, options: [{ value: '0', label: T(l, 'bis 31.12.2026', 'by 31 Dec 2026') }, { value: '1', label: T(l, 'ab 1.1.2027', 'from 1 Jan 2027') }] },
  ],
  run: (v) => {
    const r = abrechnungOk({ monate: v.monate, alterMonate: v.alter, neu: v.neu === 1 });
    return {
      verdict: true,
      head: [T(l, 'Abrechnungen ausreichend', 'Bills sufficient'), r.ok ? T(l, 'Ja', 'Yes') : T(l, 'Nein', 'No')],
      rows: [
        [T(l, 'Nötiger Zeitraum', 'Period needed'), T(l, `${r.noetig} Monate`, `${r.noetig} months`)],
        [T(l, 'Es fehlen', 'Missing'), T(l, `${r.fehlt} Monate`, `${r.fehlt} months`)],
        [T(l, 'Letzte Abrechnung höchstens', 'Latest bill at most'), T(l, `${P.recht.abrechnung_max_monate} Monate alt`, `${P.recht.abrechnung_max_monate} months old`)],
      ],
      alert: r.zuAlt ? T(l, 'Die jüngste Abrechnung ist zu alt: warten Sie die nächste ab oder lassen Sie einen Bedarfsausweis rechnen.', 'The latest bill is too old: wait for the next one or have a demand certificate calculated.') : !v.neu && r.fehlt > 0 && r.fehlt <= 12 ? T(l, 'Ab 1.1.2027 genügen zwei Jahre: mit diesen Abrechnungen ginge es dann.', 'From 1 Jan 2027 two years are enough: these bills would then do.') : undefined,
      sources: T(l, '§ 82 Abs. 4 GModG (36 Monate); § 82 Abs. 1 und 4 in der Fassung ab 1.1.2027 (zwei Jahre)', 's. 82(4) GModG (36 months); s. 82(1),(4) as from 1 Jan 2027 (two years)'),
    };
  },
});
