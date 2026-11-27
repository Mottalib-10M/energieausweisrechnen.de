import { klasse, verbrauchKennwert, P } from '../engine';
import { T, num, pct, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
const V = P.exemple.valeurs;
export default (l: L): MiniSpec => ({
  title: T(l, 'Bedarf im Ausweis gegen Ihren Verbrauch', 'Demand on the certificate vs your use'),
  cta: T(l, 'Effizienzklasse im Detail', 'Efficiency class in detail'),
  exemple: P.exemple.description[l],
  sansEnsuite: 'Vergleich zur Information: keine Frist, kein Antrag, keine Pflicht hängt daran.',
  inputs: [
    { id: 'kennwert', label: T(l, 'Endenergiebedarf laut Ausweis', 'Final energy demand on the certificate'), def: V.kennwert, unit: 'kWh/m²', max: 2000 },
    { id: 'verbrauch', label: T(l, 'Ihr Verbrauch für Heizung und Warmwasser', 'Your use for heating and hot water'), def: V.verbrauch, unit: T(l, 'kWh/Jahr', 'kWh/year'), max: 10000000 },
    { id: 'wohnflaeche', label: T(l, 'Wohnfläche', 'Living area'), def: V.wohnflaeche, unit: 'm²', max: 100000 },
    { id: 'keller', label: T(l, 'Beheizter Keller?', 'Heated cellar?'), def: 0, options: [{ value: '0', label: T(l, 'Nein', 'No') }, { value: '1', label: T(l, 'Ja', 'Yes') }], avance: true },
  ],
  run: (v) => {
    const k = verbrauchKennwert({ kwh: v.verbrauch, wohnflaeche: v.wohnflaeche, keller: v.keller === 1, we: V.we, wwDezentral: false, neu: false });
    const diff = v.kennwert > 0 ? k.kennwert / v.kennwert - 1 : 0;
    return {
      head: [T(l, 'Ihr Verbrauch weicht ab um', 'Your use differs by'), pct(diff, l, 0)],
      rows: [
        [T(l, 'Bedarf (Ausweis)', 'Demand (certificate)'), `${num(v.kennwert, l)} kWh/m² · ${T(l, 'Klasse', 'class')} ${klasse(v.kennwert).klasse}`],
        [T(l, 'Ihr Verbrauch', 'Your use'), `${num(k.kennwert, l)} kWh/m² · ${T(l, 'Klasse', 'class')} ${klasse(k.kennwert).klasse}`],
        [T(l, 'Nutzfläche angesetzt', 'Floor area used'), `${num(k.nf, l)} m² (${T(l, 'Wohnfläche ×', 'living area ×')} ${num(k.faktor, l, 2)})`],
      ],
      note: T(l, 'Der Bedarf rechnet mit Normklima und Normnutzung; wer wenig heizt oder Räume leer lässt, verbraucht weniger.', 'Demand assumes standard climate and use; heating little or leaving rooms empty lowers actual use.'),
      sources: T(l, '§ 81, § 82 Abs. 2 GModG; Anlage 10', 'ss. 81, 82(2) GModG; annex 10'),
    };
  },
});
