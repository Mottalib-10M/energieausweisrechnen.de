import { hoechstgrenze, P } from '../engine';
import { T, eur, lien, type L } from './_kit';
import { weFeld, BEG_QUELLE } from './_beg';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Wie viel Förderrahmen bleibt Ihnen dieses Jahr?', 'How much eligible cost is left this year?'),
  cta: T(l, 'Zuschuss berechnen', 'Work out the grant'),
  exemple: P.exemple.description[l],
  inputs: [
    weFeld(l),
    { id: 'isfp', label: T(l, 'Sanierungsfahrplan (iSFP) vorhanden?', 'Renovation roadmap (iSFP) in place?'), def: 0, options: [{ value: '0', label: T(l, 'Nein', 'No') }, { value: '1', label: T(l, 'Ja', 'Yes') }] },
    { id: 'bereits', label: T(l, 'Dieses Jahr schon beantragt', 'Already applied for this year'), def: 0, unit: '€', max: 10000000 },
  ],
  run: (v) => {
    const cap = hoechstgrenze(v.we, v.isfp === 1);
    const rest = Math.max(0, cap - v.bereits);
    return {
      head: [T(l, 'Noch förderfähig im Kalenderjahr', 'Eligible cost left this calendar year'), eur(rest, l)],
      rows: [
        [T(l, 'Höchster Zuschuss darauf', 'Largest grant on it'), eur(rest * (P.beg.satz_huelle + (v.isfp ? P.beg.isfp_bonus : 0)), l)],
        [T(l, 'Höchstgrenze des Gebäudes', 'Building ceiling'), eur(cap, l)],
      ],
      details: [[T(l, 'Mindestinvestition je Maßnahme', 'Minimum per measure'), eur(P.beg.min_invest, l)]],
      ensuite: { texte: T(l, 'Größere Vorhaben lassen sich auf Kalenderjahre verteilen: für jedes Jahr ein eigener Antrag beim BAFA, jeweils vor Beginn der Arbeiten.', 'Larger projects can be spread over calendar years: one BAFA application per year, each before that work starts.'), lien: lien(l, 'Zuschuss berechnen', 'Work out the grant', 'bafa-foerderung') },
      note: v.isfp ? T(l, 'Mit Sanierungsfahrplan gilt die höhere Grenze nur, wenn Sie mindestens die Grenze ohne Fahrplan investieren; der Bonus gilt nur auf den Teil darüber.', 'With a roadmap the higher ceiling applies only if you spend at least the ceiling without one; the bonus covers only the part above it.') : T(l, 'Die Grenze gilt je Gebäude und Kalenderjahr, egal wie viele Anträge.', 'The ceiling is per building and calendar year, however many applications.'),
      sources: BEG_QUELLE(l),
    };
  },
});
