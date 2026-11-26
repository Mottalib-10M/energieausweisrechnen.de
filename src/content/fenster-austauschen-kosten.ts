import { defineGuide, type Helpers } from '../lib/guide-types';

const bsp = (H: Helpers) => {
  const k = H.P.exemple.valeurs.fenster;
  const z = H.M.begZuschuss({ daemmung: 0, fenster: k, anlage: 0, we: H.P.exemple.valeurs.we, isfp: false, wpb: false, antrag: '2026-12-01' });
  const s = H.M.steuerbonus(k);
  return { k, z, s };
};

export default defineGuide({
  id: 'fenster-austauschen-kosten',
  group: 'bauteile',
  order: 2,
  mini: 'steuer',
  tool: 'mini',
  miniHref: 'fenster-foerderung',
  related: ['fenster-foerderung', 'bafa-foerderung', 'dach-sanieren-kosten'],
  sources: ['estg35c', 'estg52', 'begem'],
  de: {
    slug: 'fenster-austauschen-kosten',
    nav: 'Fenstertausch',
    card: 'Ob beim Fenstertausch der BAFA-Zuschuss oder der Steuerbonus nach § 35c EStG mehr bringt.',
    title: 'Fenster austauschen: BAFA-Zuschuss oder Steuerbonus 35c?',
    description: 'Fenster austauschen und Kosten senken: BAFA-Zuschuss oder Steuerermäßigung nach § 35c EStG, Voraussetzungen, Höchstbeträge, Frist bis Ende 2029. Mit Vergleich.',
    h1: 'Fenstertausch: Zuschuss oder Steuerbonus?',
    intro: 'Geben Sie die Kosten für den Fenstertausch ein und ob Sie selbst im Haus wohnen. Der Rechner vergleicht den BAFA-Zuschuss mit der Steuerermäßigung über drei Jahre.',
    resume: (H) => {
      const b = bsp(H);
      return `Für neue Fenster gibt es zwei staatliche Hilfen, die sich gegenseitig ausschließen. Der BAFA-Zuschuss beträgt ${H.pct(H.P.beg.satz_huelle, 0)} der förderfähigen Kosten und steht Eigentümern, Vermietern und Gemeinschaften offen; er muss vor Vorhabenbeginn beantragt werden, mit einem Vertrag unter Förder-Vorbehalt. Die Steuerermäßigung nach § 35c EStG gilt nur für das selbst bewohnte eigene Haus, das älter als ${H.P.st35c.alter_jahre} Jahre ist. Sie mindert die Einkommensteuer um ${H.pct(H.P.st35c.s[0], 0)} der Kosten im Jahr des Abschlusses, ${H.pct(H.P.st35c.s[1], 0)} im Folgejahr und ${H.pct(H.P.st35c.s[2], 0)} im dritten Jahr, zusammen bis zu ${H.eur(H.P.st35c.gesamt)} je Objekt. Für Fenster für ${H.eur(b.k)} bringt der Zuschuss ${H.eur(b.z.zuschuss)}, der Steuerbonus ${H.eur(b.s.summe)}. Der Steuerbonus braucht keinen Antrag vorab, aber eine Bescheinigung des Fachbetriebs und genug Einkommensteuer, um wirksam zu werden. Er gilt für Maßnahmen, die bis Ende 2029 abgeschlossen sind.`;
    },
    faqs: (H) => [
      { q: 'Warum ist der Steuerbonus oft höher?', a: `Weil er zusammen ${H.pct(H.P.st35c.s[0] + H.P.st35c.s[1] + H.P.st35c.s[2], 0)} der Kosten erstattet, der Zuschuss ohne Sanierungsfahrplan nur ${H.pct(H.P.beg.satz_huelle, 0)}. Der Zuschuss kommt aber nach dem Verwendungsnachweis und ohne Steuerlast; der Steuerbonus verteilt sich über drei Jahre und setzt voraus, dass Sie in jedem Jahr genug Einkommensteuer zahlen.` },
      { q: 'Kann ich den Steuerbonus nachträglich wählen?', a: 'Ja, wenn Sie keinen Zuschuss für dieselben Fenster beantragt oder erhalten haben. Der Steuerbonus wird erst mit der Steuererklärung für das Jahr des Abschlusses geltend gemacht. Dagegen lässt sich der BAFA-Zuschuss nicht nachholen, wenn der Vertrag schon ohne Förder-Vorbehalt unterschrieben ist.' },
      { q: 'Gilt der Steuerbonus für eine vermietete Wohnung?', a: 'Nein. Begünstigt ist nur ein zu eigenen Wohnzwecken genutztes eigenes Gebäude oder eine eigene Wohnung. Vermieter setzen die Kosten stattdessen als Werbungskosten an und können den BAFA-Zuschuss nutzen. Für eine an Angehörige unentgeltlich überlassene Wohnung gelten Sonderregeln, die Sie mit Ihrer Steuerberatung klären.' },
      { q: 'Zählen die Kosten des Energieberaters mit?', a: `Ja. Beim Steuerbonus mindern Kosten für einen BAFA-zugelassenen Energieberater, der die Maßnahme plant oder begleitet, die Steuer sogar um ${H.pct(H.P.st35c.berater, 0)}. Beim Zuschuss gibt es für Fachplanung und Baubegleitung ebenfalls die Hälfte, über die BEG mit eigener Obergrenze und im selben Antrag.` },
    ],
    body: (H) => {
      const b = bsp(H);
      return `<h2>Fenster austauschen: die beiden Wege im Vergleich</h2>
${H.table(['', 'BAFA-Zuschuss', 'Steuerbonus § 35c'], [
  ['Wer', 'Eigentümer, Vermieter, Gemeinschaften', 'nur Selbstnutzer'],
  ['Höhe', H.pct(H.P.beg.satz_huelle, 0), `${H.pct(H.P.st35c.s[0], 0)} + ${H.pct(H.P.st35c.s[1], 0)} + ${H.pct(H.P.st35c.s[2], 0)}`],
  ['Obergrenze', `${H.eur(H.P.beg.hoechst[0])} Kosten je Jahr und Wohnung`, `${H.eur(H.P.st35c.gesamt)} Steuerermäßigung je Objekt`],
  ['Antrag', 'vor Vorhabenbeginn', 'mit der Steuererklärung'],
  ['Beispiel Fenster', H.eur(b.z.zuschuss), H.eur(b.s.summe)],
], 'Zuschuss und Steuerbonus für neue Fenster', ['l', 'l', 'l'])}
<h2>Voraussetzungen des Steuerbonus</h2>
<p>${H.src('estg35c', '§ 35c EStG')} verlangt ein eigenes, selbst bewohntes Gebäude in der EU oder im EWR, das bei der Maßnahme älter als ${H.P.st35c.alter_jahre} Jahre ist; maßgeblich ist der Beginn der Herstellung. Die Fenster muss ein Fachunternehmen einbauen und nach amtlichem Muster bescheinigen. Nach ${H.src('estg52', '§ 52 Abs. 35a EStG')} gilt die Regel für Maßnahmen, die vor dem 1. Januar 2030 abgeschlossen sind. Die technischen Anforderungen an die Fenster stehen in einer eigenen Verordnung; sie entsprechen weitgehend denen der Förderung.</p>
<h2>Voraussetzungen des Zuschusses</h2>
<p>Die ${H.src('begem', 'Richtlinie BEG EM')} verlangt einen Antrag vor Vorhabenbeginn, einen Energieeffizienz-Experten und den Uw-Wert aus den technischen Mindestanforderungen. Ob Ihre Fenster ihn einhalten, prüft ${H.a('fenster-foerderung', 'der Fenster-Rechner')}. Wer Fenster und Dämmung zusammen beantragt, nutzt den ${H.a('bafa-foerderung', 'BAFA-Rechner')}.</p>
<h2>Was Sie bedenken sollten</h2>
<p>Der Steuerbonus wirkt nur, soweit Sie Einkommensteuer zahlen. Rentner mit geringer Steuer oder Eigentümer mit Verlusten nutzen ihn oft nicht voll. Der Zuschuss bringt weniger, ist aber sicher und sofort. Wer eine größere Sanierung über mehrere Jahre plant, kann Maßnahmen aufteilen: etwa Fenster über den Steuerbonus, die Dämmung des Dachs mit Zuschuss, siehe ${H.a('dach-sanieren-kosten', 'Dach sanieren')}. Dieselbe Maßnahme darf aber nie doppelt gefördert werden.</p>`;
    },
  },
  en: {
    slug: 'window-replacement-cost',
    nav: 'Window replacement',
    card: 'Whether the BAFA grant or the section 35c tax credit pays more when replacing windows.',
    title: 'Window replacement in Germany: BAFA grant or tax credit?',
    description: 'Replacing windows in Germany: BAFA grant or tax reduction under section 35c of the Income Tax Act, conditions, caps, works finished by end-2029. Compare.',
    h1: 'Window replacement: grant or tax credit?',
    intro: 'Enter the cost of the window replacement and whether you live in the house. The tool compares the BAFA grant with the tax reduction over three years.',
    resume: (H) => {
      const b = bsp(H);
      return `Two forms of state support exist for new windows, and they exclude each other. The BAFA grant is ${H.pct(H.P.beg.satz_huelle, 0)} of eligible cost and is open to owners, landlords and associations; it must be applied for before the project starts. The tax reduction under section 35c of the Income Tax Act applies only to your own home that you live in and that is more than ${H.P.st35c.alter_jahre} years old. It reduces income tax by ${H.pct(H.P.st35c.s[0], 0)} of the cost in the year of completion, ${H.pct(H.P.st35c.s[1], 0)} in the following year and ${H.pct(H.P.st35c.s[2], 0)} in the third year, up to €${H.num(H.P.st35c.gesamt)} per property in total. For windows costing €${H.num(b.k)} the grant brings €${H.num(b.z.zuschuss)}, the tax credit €${H.num(b.s.summe)}. The tax credit needs no prior application, but a certificate from the installer and enough income tax to take effect. It applies to work completed by end-2029.`;
    },
    faqs: (H) => [
      { q: 'Why is the tax credit often higher?', a: `Because it refunds ${H.pct(H.P.st35c.s[0] + H.P.st35c.s[1] + H.P.st35c.s[2], 0)} of the cost in total, whereas the grant without a roadmap is ${H.pct(H.P.beg.satz_huelle, 0)}. The grant is paid after proof of use and needs no tax bill; the credit is spread over three years and assumes you pay enough income tax in each of them.` },
      { q: 'Can I choose the tax credit afterwards?', a: 'Yes, if you have not applied for or received a grant for the same windows. The credit is claimed in the tax return for the year of completion. The BAFA grant, by contrast, cannot be claimed after the fact once a contract has been signed without a grant condition.' },
      { q: 'Does the tax credit apply to a flat I let?', a: 'No. Only a building or flat you own and use as your own home qualifies. Landlords instead deduct the cost as income-related expenses and can use the BAFA grant. Special rules apply to homes left to relatives free of charge; clarify those with your tax adviser.' },
      { q: 'Do energy adviser costs count?', a: `Yes. Under the tax credit, costs for a BAFA-approved energy adviser who plans or supervises the measure even reduce tax by ${H.pct(H.P.st35c.berater, 0)}. Under the grant, planning and supervision are also funded at half, through the BEG with their own cap.` },
    ],
    body: (H) => {
      const b = bsp(H);
      return `<h2>Window replacement: the two routes compared</h2>
${H.table(['', 'BAFA grant', 'Tax credit s. 35c'], [
  ['Who', 'owners, landlords, associations', 'owner-occupiers only'],
  ['Amount', H.pct(H.P.beg.satz_huelle, 0), `${H.pct(H.P.st35c.s[0], 0)} + ${H.pct(H.P.st35c.s[1], 0)} + ${H.pct(H.P.st35c.s[2], 0)}`],
  ['Cap', `€${H.num(H.P.beg.hoechst[0])} cost per year and home`, `€${H.num(H.P.st35c.gesamt)} tax reduction per property`],
  ['Application', 'before the project starts', 'with the tax return'],
  ['Example windows', `€${H.num(b.z.zuschuss)}`, `€${H.num(b.s.summe)}`],
], 'Grant and tax credit for new windows', ['l', 'l', 'l'])}
<h2>Conditions of the tax credit</h2>
<p>${H.src('estg35c', 'Section 35c EStG')} requires your own home in the EU or EEA, used as your own residence and more than ${H.P.st35c.alter_jahre} years old when the work is done, counted from the start of construction. A specialist firm must install the windows and certify them on the official form. Under ${H.src('estg52', 'section 52(35a) EStG')} the rule covers work completed before 1 January 2030. The technical requirements for the windows are set in a separate ordinance and largely match those of the grant.</p>
<h2>Conditions of the grant</h2>
<p>The ${H.src('begem', 'BEG EM guideline')} requires an application before the project starts, an energy efficiency expert and the Uw value from the technical minimum requirements. Whether your windows meet it is checked by ${H.a('fenster-foerderung', 'the window tool')}. For windows and insulation together, use ${H.a('bafa-foerderung', 'the BAFA tool')}.</p>
<h2>Points to weigh</h2>
<p>The tax credit only works to the extent you pay income tax. Retirees with little tax or owners with losses often cannot use it fully. The grant brings less but is certain and immediate. Anyone planning a larger renovation over several years can split measures: for example windows via the tax credit, roof insulation with a grant, see ${H.a('dach-sanieren-kosten', 'roof renovation')}. The same measure may never be funded twice.</p>`;
    },
  },
});
