import { defineGuide, type Helpers } from '../lib/guide-types';

const tab = (H: Helpers) => {
  const de = H.lang === 'de';
  const rows = [1, 2, 4, 6, 8, 12].map((we) => [H.num(we), de ? H.eur(H.M.hoechstgrenze(we, false)) : `€${H.num(H.M.hoechstgrenze(we, false))}`, de ? H.eur(H.M.hoechstgrenze(we, true)) : `€${H.num(H.M.hoechstgrenze(we, true))}`]);
  return H.table(de ? ['Wohnungen', 'ohne iSFP', 'mit iSFP'] : ['Homes', 'without iSFP', 'with iSFP'], rows, de ? 'Höchstgrenze förderfähiger Kosten je Kalenderjahr' : 'Ceiling on eligible cost per calendar year', ['r', 'r', 'r']);
};

export default defineGuide({
  id: 'bafa-einzelmassnahmen',
  group: 'foerderung',
  order: 2,
  mini: 'hoechst',
  tool: 'mini',
  miniHref: 'bafa-foerderung',
  related: ['bafa-foerderung', 'sanierungsfahrplan', 'fassadendaemmung-kosten'],
  sources: ['begem', 'bafaHuelle'],
  de: {
    slug: 'bafa-einzelmassnahmen',
    nav: 'Höchstgrenzen',
    card: 'Wie viel förderfähige Kosten Ihrem Gebäude im laufenden Kalenderjahr noch bleiben.',
    title: 'BAFA Einzelmaßnahmen: Höchstgrenzen 2026 je Wohnung und Jahr',
    description: 'BEG Einzelmaßnahmen: förderfähige Kosten je Gebäude und Kalenderjahr nach Wohnungen, mit und ohne Sanierungsfahrplan, Mindestinvestition. Mit Rechner.',
    h1: 'BAFA-Einzelmaßnahmen: wie viel Rahmen bleibt Ihnen?',
    intro: 'Für BAFA-Einzelmaßnahmen geben Sie die Zahl der Wohnungen ein und was Sie in diesem Jahr schon beantragt haben. Der Rechner zeigt, wie viele Kosten noch förderfähig sind und welcher Zuschuss darauf höchstens möglich ist.',
    resume: (H) => `Die BEG-Richtlinie begrenzt die förderfähigen Kosten für Einzelmaßnahmen je Gebäude und Kalenderjahr, nicht je Antrag. Die Grenze wächst mit der Zahl der Wohnungen: ${H.eur(H.P.beg.hoechst[0])} für die erste, je ${H.eur(H.P.beg.hoechst[1])} für die zweite bis sechste, je ${H.eur(H.P.beg.hoechst[2])} ab der siebten. Mit einem individuellen Sanierungsfahrplan gelten ${H.eur(H.P.beg.hoechst_isfp[0])}, ${H.eur(H.P.beg.hoechst_isfp[1])} und ${H.eur(H.P.beg.hoechst_isfp[2])}, aber nur, wenn die Kosten die Grenze ohne Fahrplan erreichen. Ein Haus mit drei Wohnungen muss also mindestens ${H.eur(H.M.hoechstgrenze(3, false))} investieren, damit die höhere Grenze und der Bonus greifen. Jede Maßnahme muss mindestens ${H.eur(H.P.beg.min_invest)} kosten. Wer mehr ausgeben will als die Grenze erlaubt, verteilt die Arbeiten auf zwei Kalenderjahre und stellt zwei Anträge. Heizungsmaßnahmen haben einen eigenen Rahmen und zählen hier nicht mit. Betrifft eine Maßnahme nicht das ganze Gebäude, zählen nur die Wohnungen, an denen gearbeitet wird.`,
    faqs: (H) => [
      { q: 'Gilt die Grenze je Antrag oder je Jahr?', a: 'Je Gebäude und Kalenderjahr. Mehrere Anträge im selben Jahr teilen sich denselben Rahmen. Maßgeblich ist das Jahr der Antragstellung. Wer im Dezember eine Maßnahme beantragt und im Januar die nächste, nutzt zwei Jahresrahmen. Das kann bei großen Sanierungen einen erheblichen Unterschied machen.' },
      { q: 'Zählt eine Eigentumswohnung als eine Wohnung?', a: 'Für Maßnahmen am Gemeinschaftseigentum, etwa die Fassade, beantragt die Eigentümergemeinschaft für das ganze Gebäude; die Grenze richtet sich nach allen Wohnungen. Für Maßnahmen im Sondereigentum, etwa Fenster einer Wohnung, gilt der Rahmen für diese eine Wohnung, sofern die Fenster zum Sondereigentum gehören.' },
      { q: 'Was passiert mit Kosten über der Grenze?', a: 'Sie bleiben ohne Zuschuss, sind aber nicht verloren: Sie können die Arbeiten teilen und den Rest im nächsten Kalenderjahr beantragen. Für dieselben Kosten den Steuerbonus zu nehmen, ist nicht möglich, wenn für die Maßnahme ein Zuschuss gewährt wurde. Bei getrennten Maßnahmen kann das anders sein.' },
      { q: 'Warum muss ich für den iSFP-Bonus erst so viel ausgeben?', a: `Die Richtlinie knüpft die höhere Grenze an eine Mindestinvestition in Höhe der Grenze ohne Fahrplan. Der Bonus von ${H.pct(H.P.beg.isfp_bonus, 0)} gilt dann nur für den Teil darüber. So soll der Bonus große Sanierungsschritte belohnen statt kleiner Einzelmaßnahmen, die ohnehin gefördert werden.` },
    ],
    body: (H) => `<h2>BAFA-Einzelmaßnahmen: die Grenzen nach Wohnungen</h2>
<p>Die Staffel steht in Nummer 8.3.1 der ${H.src('begem', 'Richtlinie BEG EM')}. Sie gilt für die Gebäudehülle, die Anlagentechnik außer Heizung und die Heizungsoptimierung zusammen.</p>
${tab(H)}
<h2>Die Mindestinvestition für den Fahrplan-Bonus</h2>
<p>Die doppelte Grenze mit Sanierungsfahrplan gilt nur, wenn die förderfähigen Kosten die einfache Grenze erreichen. Das ${H.src('bafaHuelle', 'BAFA')} erklärt das mit eigenen Beispielen: Bei einem Haus mit drei Wohnungen liegt die Schwelle bei ${H.eur(H.M.hoechstgrenze(3, false))}. Investiert die Eigentümergemeinschaft weniger, gibt es keinen Bonus, auch wenn ein Fahrplan vorliegt. Ob sich der Fahrplan dennoch lohnt, prüft ${H.a('sanierungsfahrplan', 'der iSFP-Rechner')}.</p>
<h2>Den Rahmen über zwei Jahre nutzen</h2>
<p>Weil die Grenze je Kalenderjahr gilt, kann die Aufteilung einer Sanierung mehr Zuschuss bringen. Beispiel: Fassade in diesem Jahr, Fenster und Dach im nächsten. Jede Etappe braucht einen eigenen Antrag vor Beginn. Bei der Planung hilft der ${H.a('bafa-foerderung', 'BAFA-Rechner')}, der Grundförderung und Boni je Etappe zeigt. Für Dämmung an sehr schlechten Häusern ist ein Zusatzbonus (WPB-Bonus) angekündigt, aber noch nicht beantragbar; den Stand zeigt ${H.a('fassadendaemmung-kosten', 'der Rechner zur Fassadendämmung')}.</p>
<h2>Was nicht in den Rahmen fällt</h2>
<p>Die Kosten für Fachplanung und Baubegleitung haben eine eigene Grenze und mindern den Rahmen für die Maßnahmen nicht. Heizungen werden über eigene Sätze und, beim Heizungstausch, über die KfW gefördert; sie sind nicht Gegenstand dieser Seite.</p>`,
  },
  en: {
    slug: 'bafa-individual-measures',
    nav: 'Ceilings',
    card: 'How much eligible cost your building has left in the current calendar year.',
    title: 'BAFA individual measures: 2026 ceilings per home and year',
    description: 'BEG individual measures in Germany: eligible cost per building and calendar year by number of homes, with and without a roadmap, minimum spend. Calculator.',
    h1: 'BAFA individual measures: how much room is left?',
    intro: 'For BAFA individual measures, enter the number of homes and what you have already applied for this year. The tool shows how much cost is still eligible and the largest grant possible on it.',
    resume: (H) => `The BEG guideline caps eligible cost for individual measures per building and calendar year, not per application. The ceiling grows with the number of homes: €${H.num(H.P.beg.hoechst[0])} for the first, €${H.num(H.P.beg.hoechst[1])} each for the second to sixth, €${H.num(H.P.beg.hoechst[2])} each from the seventh. With an individual renovation roadmap (iSFP) the figures are €${H.num(H.P.beg.hoechst_isfp[0])}, €${H.num(H.P.beg.hoechst_isfp[1])} and €${H.num(H.P.beg.hoechst_isfp[2])}, but only if costs reach the ceiling without a roadmap. A building with three homes must therefore invest at least €${H.num(H.M.hoechstgrenze(3, false))} before the higher ceiling and the bonus apply. Each measure must cost at least €${H.num(H.P.beg.min_invest)}. Anyone wanting to spend more than the ceiling allows spreads the work over two calendar years with two applications. Heating measures have their own ceiling and are not counted here.`,
    faqs: (H) => [
      { q: 'Is the ceiling per application or per year?', a: 'Per building and calendar year. Several applications in the same year share the same room. The year of application is decisive. Applying for one measure in December and the next in January uses two annual ceilings. For large renovations that can make a considerable difference.' },
      { q: 'Does a flat count as one home?', a: 'For work on common property, such as the façade, the owners’ association applies for the whole building and the ceiling follows all homes. For work on a single flat’s private property, such as its windows where they belong to that flat, the ceiling for that one home applies.' },
      { q: 'What happens to costs above the ceiling?', a: 'They get no grant but are not lost: you can split the work and apply for the rest in the next calendar year. Taking the tax credit for the same costs is not possible once a grant has been awarded for the measure. For separate measures the position can differ.' },
      { q: 'Why must I spend so much before the iSFP bonus applies?', a: `The guideline ties the higher ceiling to a minimum investment equal to the ceiling without a roadmap. The ${H.pct(H.P.beg.isfp_bonus, 0)} bonus then applies only to the part above it. The bonus is meant to reward large renovation steps rather than small single measures.` },
    ],
    body: (H) => `<h2>BAFA individual measures: ceilings by number of homes</h2>
<p>The scale is in number 8.3.1 of the ${H.src('begem', 'BEG EM guideline')}. It covers the building envelope, systems other than heating, and heating optimisation together.</p>
${tab(H)}
<h2>The minimum spend for the roadmap bonus</h2>
<p>The doubled ceiling with a roadmap applies only if eligible cost reaches the simple ceiling. ${H.src('bafaHuelle', 'BAFA')} explains this with its own examples: for a building with three homes the threshold is €${H.num(H.M.hoechstgrenze(3, false))}. If the owners’ association invests less, there is no bonus even with a roadmap. Whether the roadmap still pays is checked by ${H.a('sanierungsfahrplan', 'the iSFP tool')}.</p>
<h2>Using the ceiling over two years</h2>
<p>Because the ceiling applies per calendar year, splitting a renovation can bring a larger grant. Example: façade this year, windows and roof next year. Each stage needs its own application before work starts. The ${H.a('bafa-foerderung', 'BAFA tool')} helps with planning by showing base grant and bonuses per stage. For insulation on very poor houses an extra bonus (WPB bonus) is announced but not open yet; the current position is shown by ${H.a('fassadendaemmung-kosten', 'the façade insulation tool')}.</p>
<h2>What falls outside the ceiling</h2>
<p>Costs for specialist planning and site supervision have their own ceiling and do not reduce the room for the measures. Heating is funded at its own rates and, for heating replacement, through KfW; it is not covered on this page.</p>`,
  },
});
