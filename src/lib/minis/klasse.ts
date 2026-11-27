import { klasse, verbrauchKennwert, P } from '../engine';
import { T, num, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
const V = P.exemple.valeurs;
export default (l: L): MiniSpec => ({
  title: T(l, 'Welche Effizienzklasse hat Ihr Haus?', 'What is your home’s efficiency class?'),
  cta: T(l, 'Bedarf gegen Verbrauch', 'Demand vs actual use'),
  exemple: P.exemple.description[l],
  sansEnsuite: 'Schätzung zur Information: keine Frist und kein Antrag hängen an ihr; im Ausweis zählt die Berechnung des Ausstellers.',
  inputs: [
    { id: 'verbrauch', label: T(l, 'Heizenergie pro Jahr (Gas, Öl, Strom …)', 'Heating energy a year (gas, oil, power …)'), def: V.verbrauch, unit: 'kWh', max: 10000000 },
    { id: 'wohnflaeche', label: T(l, 'Wohnfläche', 'Living area'), def: V.wohnflaeche, unit: 'm²', max: 100000 },
    { id: 'ww', label: T(l, 'Warmwasser im Verbrauch enthalten?', 'Hot water included in that figure?'), def: 1, options: [{ value: '1', label: T(l, 'Ja (zentral)', 'Yes (central)') }, { value: '0', label: T(l, 'Nein (Durchlauferhitzer)', 'No (electric heaters)') }], avance: true },
    { id: 'keller', label: T(l, 'Beheizter Keller?', 'Heated cellar?'), def: 0, options: [{ value: '0', label: T(l, 'Nein', 'No') }, { value: '1', label: T(l, 'Ja', 'Yes') }], avance: true },
  ],
  run: (v) => {
    const k = verbrauchKennwert({ kwh: v.verbrauch, wohnflaeche: v.wohnflaeche, keller: v.keller === 1, we: V.we, wwDezentral: v.ww === 0, neu: false });
    const c = klasse(k.kennwert);
    return {
      head: [T(l, 'Effizienzklasse', 'Efficiency class'), c.klasse],
      rows: [
        [T(l, 'Kennwert', 'Energy value'), `${num(k.kennwert, l)} kWh/(m²·a)`],
        [T(l, 'Bis zur nächstbesseren Klasse', 'To the next better class'), c.besser ? `${num(c.bisBesser, l)} kWh/m² ${T(l, 'weniger', 'less')} (${c.besser})` : T(l, 'beste Klasse', 'best class')],
        [T(l, 'Nutzfläche angesetzt', 'Floor area used'), `${num(k.nf, l)} m²`],
      ],
      note: k.ww ? T(l, `Ohne zentrales Warmwasser werden ${num(k.ww, l)} kWh/m² pauschal aufgeschlagen.`, `Without central hot water a flat ${num(k.ww, l)} kWh/m² is added.`) : T(l, 'Schätzung aus Ihrem Verbrauch, ohne Witterungsbereinigung: der Ausweis kann leicht abweichen.', 'Estimate from your use, without weather adjustment: the certificate may differ slightly.'),
      sources: T(l, '§ 86, § 82 Abs. 2 GModG; Anlage 10', 'ss. 86, 82(2) GModG; annex 10'),
    };
  },
});
