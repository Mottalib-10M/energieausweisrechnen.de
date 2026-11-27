import { defineGuide, type Helpers } from '../lib/guide-types';

const tab = (H: Helpers) => {
  const de = H.lang === 'de';
  const T = H.P.tma;
  const rows: Array<[string, number]> = de
    ? [['Fenster, Balkon- und Terrassentüren', T.fenster], ['Dachflächenfenster', T.dachfenster], ['Barrierearme oder einbruchhemmende Fenster', T.fenster_barrierearm], ['Ertüchtigung vorhandener Fenster', T.fenster_ertuechtigung], ['Fenster an Baudenkmälern', T.fenster_denkmal], ['Außentüren', T.tuer]]
    : [['Windows, balcony and patio doors', T.fenster], ['Roof windows', T.dachfenster], ['Step-free or burglar-resistant windows', T.fenster_barrierearm], ['Upgrading existing windows', T.fenster_ertuechtigung], ['Windows in listed buildings', T.fenster_denkmal], ['Outer doors', T.tuer]];
  return H.table(de ? ['Bauteil', 'U-Wert höchstens W/(m²K)'] : ['Element', 'U value at most W/(m²K)'], rows.map(([a, b]) => [a, H.num(b, 2)]), de ? 'Technische Mindestanforderungen BEG EM' : 'BEG EM technical minimum requirements', ['l', 'r']);
};
const bsp = (H: Helpers) => H.M.begZuschuss({ daemmung: 0, fenster: H.P.exemple.valeurs.fenster, anlage: 0, we: H.P.exemple.valeurs.we, isfp: false, wpb: false });

export default defineGuide({
  id: 'fenster-foerderung',
  group: 'bauteile',
  order: 1,
  mini: 'fenster',
  tool: 'mini',
  miniHref: 'fenster-austauschen-kosten',
  related: ['fenster-austauschen-kosten', 'bafa-foerderung', 'energieberater-kosten'],
  sources: ['begem', 'bafaHuelle'],
  de: {
    slug: 'fenster-foerderung',
    nav: 'Fenster-Förderung',
    card: 'Ob Ihre neuen Fenster den Uw-Wert für den BAFA-Zuschuss erreichen und was er bringt.',
    title: 'Fenster Förderung 2026: Uw-Wert und BAFA-Zuschuss prüfen',
    description: 'Förderung neuer Fenster 2026: welcher Uw-Wert nötig ist, Sonderwerte für Dachfenster und Denkmal, 15 % Zuschuss, kein WPB-Bonus für Fenster. Mit Prüfung.',
    h1: 'Fenster-Förderung: erreicht Ihr Angebot den Uw-Wert?',
    intro: 'Wählen Sie die Art der Fenster, geben Sie den Uw-Wert aus dem Angebot und die Kosten ein. Der Rechner prüft die Mindestanforderung und zeigt den Zuschuss.',
    resume: (H) => `Neue Fenster werden vom BAFA nur gefördert, wenn sie einen bestimmten Wärmedurchgangskoeffizienten einhalten. Für normale Fenster sowie Balkon- und Terrassentüren liegt die Grenze bei einem Uw-Wert von ${H.num(H.P.tma.fenster, 2)} W/(m²K), für Dachfenster bei ${H.num(H.P.tma.dachfenster, 2)}, für barrierearme oder einbruchhemmende Fenster bei ${H.num(H.P.tma.fenster_barrierearm, 2)}, an Baudenkmälern bei ${H.num(H.P.tma.fenster_denkmal, 2)}. Der Uw-Wert gilt für das ganze Fenster mit Rahmen, nicht nur für das Glas. Erreicht das Angebot die Grenze, gibt es ${H.pct(H.P.beg.satz_huelle, 0)} Zuschuss auf die förderfähigen Kosten, mit Sanierungsfahrplan unter Umständen mehr. <!--ex-->Für unser Beispielhaus mit Fenstern für ${H.eur(H.P.exemple.valeurs.fenster)} sind das ${H.eur(bsp(H).zuschuss)}.<!--/ex--> Der ab 2027 geplante Bonus für Worst Performing Buildings gilt nur für Dämmung, nicht für Fenster. Selbstnutzer können statt des Zuschusses den Steuerbonus wählen; beides für dieselben Fenster geht nicht, und welcher Weg mehr bringt, hängt von Kosten und Steuerlast ab.`,
    faqs: (H) => [
      { q: 'Wo finde ich den Uw-Wert?', a: 'Im Angebot oder in der technischen Beschreibung des Fensterbauers, meist als Uw mit dem Zusatz W/(m²K). Achten Sie darauf, dass es der Wert für das ganze Fenster ist und nicht der Ug-Wert der Verglasung. Der Ug-Wert ist immer besser als der Uw-Wert, weil der Rahmen mehr Wärme verliert als das Glas.' },
      { q: 'Muss ich auch die Wand dämmen, wenn ich Fenster tausche?', a: 'Für den Zuschuss nicht. Der Energieeffizienz-Experte muss aber prüfen, dass nach dem Tausch kein Schimmel droht. Sind die neuen Fenster deutlich dichter und besser gedämmt als die Wand, kann ein Lüftungskonzept nötig sein. Das gehört zur technischen Projektbeschreibung des Antrags.' },
      { q: 'Werden auch Haustüren gefördert?', a: `Ja, Außentüren gehören zu den förderfähigen Maßnahmen an der Hülle. Für sie gilt ein eigener Höchstwert von ${H.num(H.P.tma.tuer, 2)} W/(m²K). Eine Haustür allein erreicht die Mindestinvestition von ${H.eur(H.P.beg.min_invest)} leicht; der Antrag läuft wie bei Fenstern über einen Energieeffizienz-Experten, der die technische Projektbeschreibung erstellt.` },
      { q: 'Lohnt es sich, auf den WPB-Bonus 2027 zu warten?', a: 'Für Fenster nicht. Der Bonus für Worst Performing Buildings gilt nach der Richtlinie nur für Dämmmaßnahmen. Wer Fenster und Fassade zusammen plant, kann aber die Fassade erst beantragen, wenn der Bonus gestartet ist, und die Fenster schon vorher, sofern die Reihenfolge technisch passt und die Anschlüsse an die spätere Dämmung bedacht sind.' },
    ],
    body: (H) => `<h2>Die Mindestwerte</h2>
${tab(H)}
<p>Die Werte stehen in den technischen Mindestanforderungen zur ${H.src('begem', 'Richtlinie BEG EM')} vom August 2026. Ein Energieeffizienz-Experte prüft vor dem Antrag, dass das Angebot sie einhält, und bestätigt es nach dem Einbau.</p>
<h2>Was förderfähig ist</h2>
<p>Gefördert werden die Fenster selbst, der Einbau und die Arbeiten, die für den fachgerechten Einbau notwendig sind. Welche Nebenkosten im Einzelnen dazugehören, regelt die Liste der förderfähigen Kosten des BAFA; fragen Sie im Zweifel den Energieeffizienz-Experten. Die Mindestinvestition beträgt ${H.eur(H.P.beg.min_invest)}. Die Kosten zählen zur jährlichen Höchstgrenze für Einzelmaßnahmen, bei einem Einfamilienhaus ${H.eur(H.P.beg.hoechst[0])}, mit Sanierungsfahrplan ${H.eur(H.P.beg.hoechst_isfp[0])}. Den Zuschuss für Fenster zusammen mit Dämmung rechnet ${H.a('bafa-foerderung', 'der BAFA-Rechner')}.</p>
<h2>Kein WPB-Bonus für Fenster</h2>
<p>Das ${H.src('bafaHuelle', 'BAFA')} beschreibt den für das erste Quartal 2027 angekündigten Bonus für Worst Performing Buildings als Bonus auf Dämmung. Fenster sind davon ausgenommen. Für sie bleibt es bei der Grundförderung und, ab der Mindestsumme, beim iSFP-Bonus.</p>
<h2>Zuschuss oder Steuerbonus</h2>
<p>Wer selbst im Haus wohnt, kann statt des Zuschusses ${H.pct(H.P.st35c.s[0] + H.P.st35c.s[1] + H.P.st35c.s[2], 0)} der Kosten über drei Jahre von der Einkommensteuer abziehen. Beides für dieselben Fenster geht nicht. Was mehr bringt, vergleicht ${H.a('fenster-austauschen-kosten', 'der Rechner zum Fenstertausch')}. Die Begleitung durch den Experten wird zusätzlich gefördert, siehe ${H.a('energieberater-kosten', 'Energieberater-Kosten')}.</p>`,
  },
  en: {
    slug: 'window-grant',
    nav: 'Window grant',
    card: 'Whether your new windows meet the Uw value for the BAFA grant, and what it brings.',
    title: 'Window grant in Germany 2026: check Uw value and BAFA aid',
    description: 'Grants for new windows in Germany 2026: the Uw value required, special values for roof windows and listed buildings, 15% grant, no WPB bonus. Check your quote.',
    h1: 'Window grant: does your quote meet the Uw value?',
    intro: 'Choose the type of window, enter the Uw value from the quote and the cost. The tool checks the minimum requirement and shows the grant.',
    resume: (H) => `BAFA only funds new windows that meet a set heat transfer coefficient. For standard windows and balcony or patio doors the limit is a Uw value of ${H.num(H.P.tma.fenster, 2)} W/(m²K); for roof windows ${H.num(H.P.tma.dachfenster, 2)}; for step-free or burglar-resistant windows ${H.num(H.P.tma.fenster_barrierearm, 2)}; and for listed buildings ${H.num(H.P.tma.fenster_denkmal, 2)}. The Uw value covers the whole window including the frame, not just the glass. If the quote meets the limit, there is a ${H.pct(H.P.beg.satz_huelle, 0)} grant on eligible cost, possibly more with a renovation roadmap. <!--ex-->For our example house with windows costing €${H.num(H.P.exemple.valeurs.fenster)} that is €${H.num(bsp(H).zuschuss)}.<!--/ex--> The worst performing building bonus planned from 2027 applies to insulation only, not to windows. Owner-occupiers can choose the tax credit instead of the grant; both for the same windows is not possible, and which route pays more depends on the cost and the tax bill.`,
    faqs: (H) => [
      { q: 'Where do I find the Uw value?', a: 'In the quote or the window maker’s technical description, usually as Uw with the unit W/(m²K). Make sure it is the value for the whole window, not the Ug value of the glazing. The Ug value is always better than the Uw value, because the frame loses more heat than the glass.' },
      { q: 'Must I insulate the wall when replacing windows?', a: 'Not for the grant. But the energy efficiency expert must check that no mould risk arises after the replacement. If the new windows are much tighter and better insulated than the wall, a ventilation concept may be needed. That is part of the technical project description in the application.' },
      { q: 'Are front doors funded too?', a: `Yes, outer doors are eligible envelope measures. They have their own maximum of ${H.num(H.P.tma.tuer, 2)} W/(m²K). A front door alone easily reaches the €${H.num(H.P.beg.min_invest)} minimum; the application runs through an energy efficiency expert as for windows, who draws up the technical project description.` },
      { q: 'Is it worth waiting for the 2027 WPB bonus?', a: 'Not for windows. Under the guideline the worst performing building bonus applies only to insulation. If you plan windows and façade together, you can apply for the façade once the bonus has started and for the windows earlier, provided the sequence works technically and the junctions with the later insulation are planned.' },
    ],
    body: (H) => `<h2>Window grant: the minimum values</h2>
${tab(H)}
<p>The values are in the technical minimum requirements of the ${H.src('begem', 'BEG EM guideline')} of August 2026. An energy efficiency expert checks before the application that the quote meets them and confirms it after installation.</p>
<h2>What is eligible</h2>
<p>Funding covers the windows themselves, installation and the work needed to fit them properly. Which ancillary costs are included in detail is set by BAFA’s list of eligible costs; ask the energy efficiency expert if unsure. The minimum spend is €${H.num(H.P.beg.min_invest)}. Costs count towards the annual ceiling for individual measures, €${H.num(H.P.beg.hoechst[0])} for a detached house or €${H.num(H.P.beg.hoechst_isfp[0])} with a roadmap. The grant for windows combined with insulation is calculated by ${H.a('bafa-foerderung', 'the BAFA tool')}.</p>
<h2>No WPB bonus for windows</h2>
<p>${H.src('bafaHuelle', 'BAFA')} describes the worst performing building bonus, announced for the first quarter of 2027, as a bonus on insulation. Windows are excluded. They keep the base grant and, above the minimum, the iSFP bonus.</p>
<h2>Grant or tax credit</h2>
<p>Owner-occupiers can instead deduct ${H.pct(H.P.st35c.s[0] + H.P.st35c.s[1] + H.P.st35c.s[2], 0)} of the cost from income tax over three years. Both for the same windows is not possible. Which pays more is compared by ${H.a('fenster-austauschen-kosten', 'the window replacement tool')}. Supervision by the expert is funded on top, see ${H.a('energieberater-kosten', 'energy adviser costs')}.</p>`,
  },
});
