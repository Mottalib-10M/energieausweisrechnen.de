import { defineGuide, type Helpers } from '../lib/guide-types';

const bsp = (H: Helpers) => {
  const V = H.P.exemple.valeurs;
  const kosten = V.daemmung + V.fenster;
  const a = { daemmung: kosten, fenster: 0, anlage: 0, we: V.we, wpb: false };
  const mit = H.M.begZuschuss({ ...a, isfp: true });
  const ohne = H.M.begZuschuss({ ...a, isfp: false });
  const b = H.M.ebw(V.honorar, V.we, false);
  return { V, kosten, mit, ohne, b, netto: mit.zuschuss - ohne.zuschuss - b.eigen };
};

export default defineGuide({
  id: 'sanierungsfahrplan',
  group: 'beratung',
  order: 1,
  mini: 'isfp',
  tool: 'mini',
  miniHref: 'isfp-foerderung',
  related: ['isfp-foerderung', 'bafa-foerderung', 'bafa-einzelmassnahmen', 'energieberater-kosten'],
  sources: ['begem', 'bafaHuelle', 'bafaEbw'],
  de: {
    slug: 'sanierungsfahrplan',
    nav: 'Sanierungsfahrplan',
    card: 'Ob sich ein individueller Sanierungsfahrplan (iSFP) für Ihre Kosten rechnet, nach Beratungszuschuss.',
    title: 'Sanierungsfahrplan (iSFP): lohnt er sich für Ihre Sanierung?',
    description: 'Individueller Sanierungsfahrplan: wann der iSFP-Bonus greift, was die Beratung nach BAFA-Zuschuss kostet, wie lange er gilt. Mit Rechner für den Nettogewinn.',
    h1: 'Lohnt sich ein Sanierungsfahrplan für Sie?',
    intro: 'Geben Sie die Kosten ein, die Sie in einem Jahr an der Gebäudehülle planen, und das Honorar für den Sanierungsfahrplan. Der Rechner zeigt, ob der Mehrzuschuss die Beratung bezahlt.',
    resume: (H) => {
      const b = bsp(H);
      return `Der individuelle Sanierungsfahrplan (iSFP) ist ein Gutachten eines Energieberaters, das die Sanierung eines Hauses in sinnvolle Schritte teilt. Er bringt zwei Vorteile bei der BAFA-Förderung: die Höchstgrenze der förderfähigen Kosten verdoppelt sich, und auf den Teil über der einfachen Grenze gibt es ${H.pct(H.P.beg.isfp_bonus, 0)} Bonus. Beides greift aber erst, wenn Sie in einem Kalenderjahr mindestens die einfache Grenze investieren, bei einem Einfamilienhaus ${H.eur(H.P.beg.hoechst[0])}. Die Beratung selbst bezuschusst das BAFA mit ${H.pct(H.P.ebw.satz, 0)}, höchstens ${H.eur(H.P.ebw.max_12)} bei Ein- und Zweifamilienhäusern. <!--ex-->Im Beispiel kostet die Sanierung ${H.eur(b.kosten)}: der Fahrplan bringt ${H.eur(b.mit.zuschuss - b.ohne.zuschuss)} mehr Zuschuss, die Beratung kostet nach Zuschuss ${H.eur(b.b.eigen)}, unterm Strich bleiben ${H.eur(b.netto)}.<!--/ex--> Der Fahrplan gilt ${H.P.beg.isfp_jahre} Jahre für den Bonus, also auch für spätere Etappen. Der größte Teil des Vorteils kommt dabei oft nicht vom Bonus selbst, sondern von der doppelten Höchstgrenze.`;
    },
    faqs: (H) => [
      { q: 'Was steht in einem Sanierungsfahrplan?', a: 'Eine Bestandsaufnahme des Hauses, eine Reihenfolge der Maßnahmen von der Dämmung bis zur Heizung, Kosten- und Einsparschätzungen und die Effizienzklasse nach jedem Schritt. Dazu kommt ein Umsetzungsplan für die erste Maßnahme. Der Fahrplan wird mit einer vorgegebenen Software erstellt und Ihnen in einem Gespräch erläutert.' },
      { q: 'Wie lange gilt der iSFP-Bonus?', a: `Ein Fahrplan berechtigt ${H.P.beg.isfp_jahre} Jahre zum Bonus. Voraussetzung ist, dass die beantragte Maßnahme im Fahrplan vorgesehen ist. Sie können die Schritte also über viele Jahre verteilen und für jeden Antrag den Bonus nutzen, solange die Kosten im jeweiligen Jahr die Mindestsumme erreichen.` },
      { q: 'Lohnt sich der Fahrplan auch ohne Bonus?', a: 'Oft ja, als Planungsgrundlage. Wer in der falschen Reihenfolge saniert, etwa zuerst eine große Heizung und dann die Dämmung, zahlt doppelt. Der Fahrplan verhindert das. Finanziell rechnet er sich direkt aber nur, wenn Sie in einem Jahr mindestens die einfache Höchstgrenze investieren.' },
      { q: 'Gibt es den angekündigten WPB-Bonus ohne Fahrplan?', a: `In der Regel nein. Der für das erste Quartal 2027 angekündigte Bonus für Worst Performing Buildings von ${H.pct(H.P.beg.wpb_bonus, 0)} auf Dämmung setzt einen geförderten Sanierungsfahrplan voraus; ausgenommen sind nur Eigentümer, die den Fahrplan nicht beantragen dürfen. Wer an einem sehr schlechten Haus dämmen will, sollte den Fahrplan deshalb früh beauftragen; er darf vor dem Förderantrag erstellt werden und gilt dann auch für die folgenden Etappen.` },
    ],
    body: (H) => {
      const b = bsp(H);
      return `<h2>Der Sanierungsfahrplan im Beispiel</h2>
${H.table(['', 'Betrag'], [
  ['Kosten der Etappe', H.eur(b.kosten)],
  ['Zuschuss ohne Fahrplan', H.eur(b.ohne.zuschuss)],
  ['Zuschuss mit Fahrplan', H.eur(b.mit.zuschuss)],
  ['Beratung nach BAFA-Zuschuss', H.eur(b.b.eigen)],
  ['Gewinn durch den Fahrplan', H.eur(b.netto)],
], 'Beispielhaus, eine Wohnung, Antrag 2026', ['l', 'r'])}
<p>Die Werte folgen aus Nummer 8.3.1 und 8.4.2 der ${H.src('begem', 'Richtlinie BEG EM')}. Das ${H.src('bafaHuelle', 'BAFA')} stellt klar, dass der Bonus nur auf den Teil der Kosten über der Grenze ohne Fahrplan gezahlt wird. Wie das für andere Summen und für Mehrfamilienhäuser aussieht, rechnet der Rechner oben; die Grenzen nach Wohnungen zeigt ${H.a('bafa-einzelmassnahmen', 'die Seite zu den Höchstgrenzen')}.</p>
<h2>Wann der Fahrplan sich nicht rechnet</h2>
<p>Wer in einem Jahr weniger als ${H.eur(H.P.beg.hoechst[0])} je Einfamilienhaus investiert, bekommt mit Fahrplan nicht mehr Zuschuss als ohne. Viele Ratgeber beschreiben den Bonus noch als Aufschlag auf alle Kosten; seit der Richtlinie 2026 ist das falsch. Planen Sie deshalb Etappen so, dass jede mindestens die Grenze erreicht, oder nehmen Sie den Fahrplan als reine Planungshilfe.</p>
<h2>Wer den Fahrplan erstellt</h2>
<p>Nur Energieberater aus der Energieeffizienz-Expertenliste dürfen einen geförderten Fahrplan erstellen. Der Berater stellt den Antrag auf den Beratungszuschuss beim ${H.src('bafaEbw', 'BAFA')}; der Zuschuss wird mit seinem Honorar verrechnet. Das Haus muss mindestens ${H.P.ebw.alter_jahre} Jahre alt sein. Was die Beratung kostet und was das BAFA übernimmt, zeigt ${H.a('isfp-foerderung', 'die Seite zur iSFP-Förderung')}. Für die Baubegleitung der Maßnahmen gibt es einen eigenen Zuschuss, siehe ${H.a('energieberater-kosten', 'Energieberater-Kosten')}. Den Zuschuss für die Arbeiten rechnet ${H.a('bafa-foerderung', 'der BAFA-Rechner')}.</p>`;
    },
  },
  en: {
    slug: 'renovation-roadmap',
    nav: 'Renovation roadmap',
    card: 'Whether an individual renovation roadmap (iSFP) pays off for your costs, after the advice grant.',
    title: 'Renovation roadmap (iSFP): is it worth it for your project?',
    description: 'Individual renovation roadmap: when the iSFP bonus applies, what the advice costs after the BAFA grant, how long it lasts. With a net gain calculator.',
    h1: 'Is a renovation roadmap worth it for you?',
    intro: 'Enter the envelope costs you plan in one year and the fee for the roadmap. The tool shows whether the extra grant pays for the advice.',
    resume: (H) => {
      const b = bsp(H);
      return `The individual renovation roadmap (individueller Sanierungsfahrplan, iSFP) is a report by an energy adviser that splits a house renovation into sensible steps. It brings two advantages for BAFA funding: the ceiling on eligible cost doubles, and the part above the simple ceiling gets a ${H.pct(H.P.beg.isfp_bonus, 0)} bonus. Both apply only if you invest at least the simple ceiling in a calendar year, which for a detached house is €${H.num(H.P.beg.hoechst[0])}. BAFA subsidises the advice itself at ${H.pct(H.P.ebw.satz, 0)}, capped at €${H.num(H.P.ebw.max_12)} for one- and two-family houses. <!--ex-->In the example the renovation costs €${H.num(b.kosten)}: the roadmap brings €${H.num(b.mit.zuschuss - b.ohne.zuschuss)} more grant, the advice costs €${H.num(b.b.eigen)} after the grant, leaving a net €${H.num(b.netto)}.<!--/ex--> The roadmap counts for the bonus for ${H.P.beg.isfp_jahre} years, so later stages benefit too.`;
    },
    faqs: (H) => [
      { q: 'What is in a renovation roadmap?', a: 'A survey of the house, a sequence of measures from insulation to heating, cost and savings estimates, and the efficiency class after each step. There is also an implementation plan for the first measure. The roadmap is produced with prescribed software and explained to you in a meeting.' },
      { q: 'How long does the iSFP bonus last?', a: `A roadmap qualifies for the bonus for ${H.P.beg.isfp_jahre} years. The measure applied for must be part of the roadmap. You can spread the steps over many years and use the bonus for each application, as long as costs in that year reach the minimum.` },
      { q: 'Is the roadmap worth it without the bonus?', a: 'Often yes, as a planning basis. Renovating in the wrong order, for example a large heating system first and insulation later, means paying twice. The roadmap prevents that. In direct financial terms it only pays if you invest at least the simple ceiling in a year.' },
      { q: 'Is the announced WPB bonus available without a roadmap?', a: `As a rule, no. The ${H.pct(H.P.beg.wpb_bonus, 0)} worst performing building bonus on insulation, announced for the first quarter of 2027, requires a funded renovation roadmap; the only exception is owners who are not allowed to apply for one. Anyone planning to insulate a very poor house should commission the roadmap early; it may be drawn up before the grant application and then covers later stages too.` },
    ],
    body: (H) => {
      const b = bsp(H);
      return `<h2>The calculation in the example</h2>
${H.table(['', 'Amount'], [
  ['Cost of the stage', `€${H.num(b.kosten)}`],
  ['Grant without roadmap', `€${H.num(b.ohne.zuschuss)}`],
  ['Grant with roadmap', `€${H.num(b.mit.zuschuss)}`],
  ['Advice after BAFA grant', `€${H.num(b.b.eigen)}`],
  ['Gain from the roadmap', `€${H.num(b.netto)}`],
], 'Example house, one home, application in 2026', ['l', 'r'])}
<p>The figures follow from numbers 8.3.1 and 8.4.2 of the ${H.src('begem', 'BEG EM guideline')}. ${H.src('bafaHuelle', 'BAFA')} makes clear that the bonus is paid only on the part of the cost above the ceiling without a roadmap. Other amounts and apartment buildings are handled by the tool above; ceilings by number of homes are on ${H.a('bafa-einzelmassnahmen', 'the ceilings page')}.</p>
<h2>When the roadmap does not pay</h2>
<p>Anyone investing less than €${H.num(H.P.beg.hoechst[0])} per detached house in a year gets no more grant with a roadmap than without. Many guides still describe the bonus as a top-up on all costs; since the 2026 guideline that is wrong. Plan stages so that each reaches the ceiling, or treat the roadmap as a pure planning aid.</p>
<h2>Who draws up the roadmap</h2>
<p>Only energy advisers on the official energy efficiency expert list may produce a funded roadmap. The adviser applies to ${H.src('bafaEbw', 'BAFA')} for the advice grant, which is set against the fee. The house must be at least ${H.P.ebw.alter_jahre} years old. What the advice costs and what BAFA covers is shown on ${H.a('isfp-foerderung', 'the iSFP funding page')}. Supervision of the works has its own grant, see ${H.a('energieberater-kosten', 'energy adviser costs')}. The grant for the works is calculated by ${H.a('bafa-foerderung', 'the BAFA tool')}.</p>`;
    },
  },
});
