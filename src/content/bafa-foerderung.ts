import { defineGuide, type Helpers } from '../lib/guide-types';

const bsp = (H: Helpers) => {
  const V = H.P.exemple.valeurs;
  const a = { daemmung: V.daemmung, fenster: V.fenster, anlage: 0, we: V.we, wpb: false };
  return { V, mit: H.M.begZuschuss({ ...a, isfp: true }), ohne: H.M.begZuschuss({ ...a, isfp: false }) };
};

export default defineGuide({
  id: 'bafa-foerderung',
  group: 'foerderung',
  order: 1,
  mini: 'bafa',
  tool: 'mini',
  miniHref: 'bafa-einzelmassnahmen',
  related: ['bafa-einzelmassnahmen', 'sanierungsfahrplan', 'fenster-foerderung', 'kfw-foerderung-sanierung'],
  sources: ['begem', 'bafaHuelle'],
  de: {
    slug: 'bafa-foerderung',
    nav: 'BAFA-Zuschuss',
    card: 'Ihr Zuschuss für Dämmung, Fenster und Lüftung nach der BEG-Richtlinie 2026, mit iSFP-Bonus.',
    title: 'BAFA Förderung 2026: Zuschuss für Dämmung, Fenster, Lüftung',
    description: 'BAFA-Förderung 2026 für die Gebäudehülle: 15 % Zuschuss, Höchstgrenzen je Wohnung, iSFP-Bonus nur auf den Teil über der Grenze, WPB-Bonus geplant. Mit Rechner.',
    h1: 'BAFA-Förderung: Ihr Zuschuss für die Gebäudehülle',
    intro: 'Geben Sie die Kosten für Dämmung, Fenster und Lüftung ein und ob Sie einen Sanierungsfahrplan haben. Der Rechner zeigt den BAFA-Zuschuss nach der Richtlinie vom August 2026.',
    resume: (H) => {
      const b = bsp(H);
      return `Das BAFA fördert Einzelmaßnahmen an Wohngebäuden aus der Bundesförderung für effiziente Gebäude (BEG EM). Für Dämmung von Wand, Dach und Decken, neue Fenster und Außentüren sowie Lüftung und Steuerung gibt es ${H.pct(H.P.beg.satz_huelle, 0)} Zuschuss. Förderfähig sind je Gebäude und Kalenderjahr höchstens ${H.eur(H.P.beg.hoechst[0])} für die erste Wohnung, ${H.eur(H.P.beg.hoechst[1])} für die zweite bis sechste und ${H.eur(H.P.beg.hoechst[2])} ab der siebten. Mit Sanierungsfahrplan verdoppeln sich die Grenzen, und es gibt ${H.pct(H.P.beg.isfp_bonus, 0)} Bonus, aber nur auf den Teil der Kosten über der einfachen Grenze. <!--ex-->Im Beispielhaus kosten Fassade und Fenster ${H.eur(b.mit.summe)}: ohne Fahrplan ${H.eur(b.ohne.zuschuss)} Zuschuss, mit Fahrplan ${H.eur(b.mit.zuschuss)}.<!--/ex--> Der Antrag muss vor Vorhabenbeginn gestellt werden; dabei muss schon ein Vertrag vorliegen, der unter der Bedingung der Förderzusage geschlossen ist. Je Maßnahme sind mindestens ${H.eur(H.P.beg.min_invest)} nötig. Heizungen haben eigene Sätze und sind hier nicht gerechnet.`;
    },
    faqs: (H) => [
      { q: 'Warum bringt mir der iSFP-Bonus nichts?', a: `Weil der Bonus seit der Richtlinie vom August 2026 nur auf den Teil der Kosten gezahlt wird, der über der Höchstgrenze ohne Fahrplan liegt. Bei einer Wohnung sind das ${H.eur(H.P.beg.hoechst[0])}. Wer in einem Jahr weniger ausgibt, bekommt mit Fahrplan genauso viel Zuschuss wie ohne. Der Fahrplan lohnt sich dann erst bei größeren Etappen.` },
      { q: 'Wann muss ich den Antrag stellen?', a: 'Vor Beginn des Vorhabens. Als Beginn gilt der Abschluss eines Liefer- oder Leistungsvertrags ohne Vorbehalt. Bei Antragstellung muss ein Vertrag vorliegen, der unter aufschiebender oder auflösender Bedingung der Förderzusage steht. Planung und Energieberatung dürfen vorher stattfinden. Wer vorbehaltlos unterschreibt und dann beantragt, verliert den Zuschuss.' },
      { q: 'Kann ich den Zuschuss mit einem Kredit kombinieren?', a: `Ja, mit anderen öffentlichen Mitteln, solange die gesamte Förderung höchstens ${H.pct(H.P.beg.kumulierung_max, 0)} der förderfähigen Kosten erreicht. Nicht kombinierbar ist der Zuschuss mit dem Steuerbonus nach § 35c EStG für dieselbe Maßnahme. Auch die KfW-Effizienzhausförderung schließt den BAFA-Zuschuss für dieselben Kosten aus. Prüfen Sie deshalb vor dem Antrag, welcher Weg mehr bringt.` },
      { q: 'Gilt die Förderung auch für vermietete Häuser?', a: `Ja. Antragsberechtigt sind Eigentümer, auch Vermieter, Eigentümergemeinschaften und Unternehmen. Das Gebäude muss ein Bestandsgebäude sein: der Bauantrag oder die Bauanzeige muss mindestens ${H.P.beg.bestand_jahre} Jahre zurückliegen. Gefördert werden nur Maßnahmen an bestehenden Gebäuden, nicht am Neubau; dafür gibt es eigene Programme der KfW.` },
      { q: 'Was ist mit dem angekündigten WPB-Bonus?', a: `Für Häuser, die zu den energetisch schlechtesten gehören, sieht die Richtlinie einen Bonus von ${H.pct(H.P.beg.wpb_bonus, 0)} auf Dämmmaßnahmen vor, nur mit Sanierungsfahrplan und höchstens für ${H.P.beg.wpb_max_antraege} Anträge. Das BAFA nennt als Start voraussichtlich das erste Quartal 2027; ein Datum ist nicht veröffentlicht. Solange er nicht beantragt werden kann, rechnen wir ihn nicht in den Zuschuss ein.` },
    ],
    body: (H) => {
      const b = bsp(H);
      return `<h2>Was die BAFA-Förderung abdeckt</h2>
<p>Die ${H.src('begem', 'Richtlinie BEG Einzelmaßnahmen')} vom 17. August 2026 gilt für Anträge seit dem 21. Juli 2026 und läuft bis Ende 2030. Gefördert werden an Wohngebäuden die Dämmung von Außenwänden, Dach, oberster Geschossdecke und Kellerdecke, der Austausch von Fenstern und Außentüren, der sommerliche Wärmeschutz sowie Lüftungsanlagen und Mess-, Steuer- und Regelungstechnik. Jede Maßnahme muss die technischen Mindestanforderungen einhalten; bei Fenstern ist das ein Uw-Wert von höchstens ${H.num(H.P.tma.fenster, 2)} W/(m²K), siehe ${H.a('fenster-foerderung', 'Fenster-Förderung')}.</p>
<h2>So rechnet sich der Zuschuss</h2>
${H.table(['', 'ohne iSFP', 'mit iSFP'], [
  ['Kosten Fassade und Fenster', H.eur(b.ohne.summe), H.eur(b.mit.summe)],
  ['Förderfähig', H.eur(b.ohne.foerderfaehig), H.eur(b.mit.foerderfaehig)],
  [`Grundförderung ${H.pct(H.P.beg.satz_huelle, 0)}`, H.eur(b.ohne.basis), H.eur(b.mit.basis)],
  [`iSFP-Bonus ${H.pct(H.P.beg.isfp_bonus, 0)} auf den Teil über ${H.eur(b.mit.schwelle)}`, H.eur(0), H.eur(b.mit.isfpTeil)],
  ['Zuschuss', H.eur(b.ohne.zuschuss), H.eur(b.mit.zuschuss)],
], 'Beispielhaus, eine Wohnung, Antrag 2026', ['l', 'r', 'r'])}
<p>Ohne Fahrplan sind nur ${H.eur(H.P.beg.hoechst[0])} förderfähig; der Rest der Kosten bleibt ohne Zuschuss. Mit Fahrplan steigt die Grenze auf ${H.eur(H.P.beg.hoechst_isfp[0])}, und auf alles über ${H.eur(H.P.beg.hoechst[0])} gibt es zusätzlich den Bonus. Das ${H.src('bafaHuelle', 'BAFA')} beschreibt diese Rechnung mit eigenen Beispielen. Wie viel Rahmen Ihnen im laufenden Jahr noch bleibt, zeigt ${H.a('bafa-einzelmassnahmen', 'der Rechner zur Höchstgrenze')}.</p>
<h2>Ablauf in vier Schritten</h2>
<p>Erstens: einen Energieeffizienz-Experten oder Fachbetrieb einbinden, der die technische Projektbeschreibung erstellt. Zweitens: Vertrag mit Förder-Vorbehalt schließen und den Antrag im BAFA-Portal stellen, bevor die Arbeiten beginnen. Drittens: nach dem Zuwendungsbescheid die Maßnahme umsetzen, innerhalb des Bewilligungszeitraums von ${H.P.beg.bewilligung_monate} Monaten ab Bescheid. Viertens: Verwendungsnachweis mit Rechnungen einreichen; dann zahlt das BAFA aus.</p>
<h2>Lohnt sich der Fahrplan?</h2>
<p>Das hängt davon ab, ob Sie in einem Jahr mehr als die einfache Grenze investieren. ${H.a('sanierungsfahrplan', 'Der iSFP-Rechner')} stellt Mehrzuschuss und Beratungskosten gegenüber. Wer das ganze Haus auf einen Effizienzhaus-Standard bringen will, vergleicht mit der KfW: ${H.a('kfw-foerderung-sanierung', 'KfW oder BAFA')}.</p>`;
    },
  },
  en: {
    slug: 'bafa-grant',
    nav: 'BAFA grant',
    card: 'Your grant for insulation, windows and ventilation under the 2026 BEG guideline, with iSFP bonus.',
    title: 'BAFA grant 2026: insulation, windows and ventilation',
    description: 'BAFA grant 2026 for the building envelope in Germany: 15% grant, ceilings per home, iSFP bonus only above the ceiling, WPB bonus announced. With calculator.',
    h1: 'BAFA grant: your subsidy for the building envelope',
    intro: 'Enter the costs for insulation, windows and ventilation and whether you have a renovation roadmap. The tool shows the BAFA grant under the guideline of August 2026.',
    resume: (H) => {
      const b = bsp(H);
      return `BAFA, the Federal Office for Economic Affairs and Export Control, funds individual measures on residential buildings under the federal programme for efficient buildings (BEG EM). Insulating walls, roofs and ceilings, new windows and outer doors, and ventilation and controls get a ${H.pct(H.P.beg.satz_huelle, 0)} grant. Eligible cost per building and calendar year is capped at €${H.num(H.P.beg.hoechst[0])} for the first home, €${H.num(H.P.beg.hoechst[1])} each for the second to sixth and €${H.num(H.P.beg.hoechst[2])} from the seventh. With a renovation roadmap (iSFP) the ceilings double and there is a ${H.pct(H.P.beg.isfp_bonus, 0)} bonus, but only on the part of the cost above the simple ceiling. <!--ex-->In the example house, façade and windows cost €${H.num(b.mit.summe)}: €${H.num(b.ohne.zuschuss)} grant without a roadmap, €${H.num(b.mit.zuschuss)} with one.<!--/ex--> You must apply before the project starts, and a contract concluded subject to the grant approval must already exist when you apply. Each measure needs at least €${H.num(H.P.beg.min_invest)}. Heating has its own rates and is not included here.`;
    },
    faqs: (H) => [
      { q: 'Why does the iSFP bonus give me nothing?', a: `Because since the August 2026 guideline the bonus is paid only on the part of the cost above the ceiling without a roadmap. For one home that is €${H.num(H.P.beg.hoechst[0])}. Anyone spending less in a year gets the same grant with or without a roadmap. The roadmap then only pays off for larger stages.` },
      { q: 'When must I apply?', a: 'Before the project starts. The start is the signing of an unconditional supply or service contract. When you apply, a contract subject to a condition of the grant approval must already exist. Planning and energy advice may come first. Anyone who signs unconditionally and applies afterwards loses the grant.' },
      { q: 'Can I combine the grant with a loan?', a: `Yes, with other public funds, as long as total support stays at or below ${H.pct(H.P.beg.kumulierung_max, 0)} of eligible cost. The grant cannot be combined with the section 35c income tax credit for the same measure. KfW efficiency house funding also rules out the BAFA grant for the same cost.` },
      { q: 'Does it apply to rented-out houses?', a: `Yes. Owners may apply, including landlords, owners’ associations and companies. The building must be an existing one: the planning application or notice must be at least ${H.P.beg.bestand_jahre} years old. Only measures on existing buildings are funded, not new builds; KfW has separate programmes for those.` },
      { q: 'What about the announced WPB bonus?', a: `For houses among the worst performers the guideline provides an extra ${H.pct(H.P.beg.wpb_bonus, 0)} on insulation, only with a roadmap and for at most ${H.P.beg.wpb_max_antraege} applications. BAFA expects the start in the first quarter of 2027; no date has been published. Until it can be applied for, we do not count it in the grant.` },
    ],
    body: (H) => {
      const b = bsp(H);
      return `<h2>What is funded</h2>
<p>The ${H.src('begem', 'BEG individual measures guideline')} of 17 August 2026 applies to applications since 21 July 2026 and runs until end-2030. On residential buildings it funds insulation of outer walls, roof, top-floor ceiling and basement ceiling, replacement of windows and outer doors, summer heat protection, and ventilation and control systems. Each measure must meet the technical minimum requirements; for windows that is a Uw value of at most ${H.num(H.P.tma.fenster, 2)} W/(m²K), see ${H.a('fenster-foerderung', 'window grants')}.</p>
<h2>How the grant is calculated</h2>
${H.table(['', 'without iSFP', 'with iSFP'], [
  ['Façade and windows cost', `€${H.num(b.ohne.summe)}`, `€${H.num(b.mit.summe)}`],
  ['Eligible', `€${H.num(b.ohne.foerderfaehig)}`, `€${H.num(b.mit.foerderfaehig)}`],
  [`Base grant ${H.pct(H.P.beg.satz_huelle, 0)}`, `€${H.num(b.ohne.basis)}`, `€${H.num(b.mit.basis)}`],
  [`iSFP bonus ${H.pct(H.P.beg.isfp_bonus, 0)} on the part above €${H.num(b.mit.schwelle)}`, '€0', `€${H.num(b.mit.isfpTeil)}`],
  ['Grant', `€${H.num(b.ohne.zuschuss)}`, `€${H.num(b.mit.zuschuss)}`],
], 'Example house, one home, application in 2026', ['l', 'r', 'r'])}
<p>Without a roadmap only €${H.num(H.P.beg.hoechst[0])} is eligible; the rest of the cost gets no grant. With a roadmap the ceiling rises to €${H.num(H.P.beg.hoechst_isfp[0])}, and everything above €${H.num(H.P.beg.hoechst[0])} also gets the bonus. ${H.src('bafaHuelle', 'BAFA')} describes this calculation with its own examples. How much room you have left this year is shown by ${H.a('bafa-einzelmassnahmen', 'the ceiling tool')}.</p>
<h2>Four steps</h2>
<p>First: bring in an energy efficiency expert or a specialist firm to draw up the technical project description. Second: sign a contract subject to the grant and apply on the BAFA portal before work starts. Third: after the grant notice, carry out the work, within the ${H.P.beg.bewilligung_monate}-month approval period from the notice. Fourth: submit proof of use with invoices; BAFA then pays out.</p>
<h2>Is the roadmap worth it?</h2>
<p>That depends on whether you invest more than the simple ceiling in a year. ${H.a('sanierungsfahrplan', 'The iSFP tool')} weighs the extra grant against the advice cost. Anyone bringing the whole house to an efficiency house standard should compare with KfW: ${H.a('kfw-foerderung-sanierung', 'KfW or BAFA')}.</p>`;
    },
  },
});
