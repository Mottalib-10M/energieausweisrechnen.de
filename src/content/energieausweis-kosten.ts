import { defineGuide } from '../lib/guide-types';

export default defineGuide({
  id: 'energieausweis-kosten',
  group: 'ausweis',
  order: 3,
  mini: 'kosten',
  tool: 'mini',
  miniHref: 'energieausweis-online-erstellen',
  related: ['energieausweis-online-erstellen', 'verbrauchsausweis-oder-bedarfsausweis', 'bedarfsausweis'],
  sources: ['adac', 'vzKosten', 'gmodg88', 'gmodg80'],
  de: {
    slug: 'energieausweis-kosten',
    nav: 'Kosten',
    card: 'Was ein Verbrauchs- oder Bedarfsausweis kostet und wann ein Angebot verdächtig ist.',
    title: 'Energieausweis Kosten 2026: Verbrauchs- und Bedarfsausweis',
    description: 'Was kostet ein Energieausweis 2026? Übliche Preise für Verbrauchs- und Bedarfsausweis, Einfamilien- und Mehrfamilienhaus, Warnzeichen bei Billigangeboten.',
    h1: 'Energieausweis Kosten: ist Ihr Angebot fair?',
    intro: 'Was darf ein Energieausweis kosten? Wählen Sie Ausweistyp und Gebäude und geben Sie den angebotenen Preis ein. Der Rechner vergleicht ihn mit den Richtwerten für 2026 und nennt Warnzeichen.',
    resume: (H) => `Einen amtlichen Preis für den Energieausweis gibt es nicht; das Honorar ist frei vereinbar. Als Orientierung nennt der ADAC (Stand 29.07.2026): Verbrauchsausweis für ein Einfamilienhaus ${H.eur(H.P.preise.verbrauch_efh[0])} bis ${H.eur(H.P.preise.verbrauch_efh[1])}, für ein Mehrfamilienhaus ${H.eur(H.P.preise.verbrauch_mfh[0])} bis ${H.eur(H.P.preise.verbrauch_mfh[1])}. Ein Bedarfsausweis kostet beim Einfamilienhaus ${H.eur(H.P.preise.bedarf_efh[0])} bis ${H.eur(H.P.preise.bedarf_efh[1])}, beim Mehrfamilienhaus ${H.eur(H.P.preise.bedarf_mfh[0])} bis ${H.eur(H.P.preise.bedarf_mfh[1])}. Die Verbraucherzentrale hält Angebote unter ${H.eur(H.P.preise.vz_billig)} für ein Warnzeichen. Der Preis hängt vom Typ, von der Größe des Hauses, von den vorhandenen Unterlagen und davon ab, ob der Aussteller vor Ort kommt. Begehen oder Fotos auswerten muss er in jedem Fall. Vermieter tragen die Kosten selbst; sie gehören nicht zu den umlegbaren Betriebskosten. Bei Eigentumswohnungen zahlt die Gemeinschaft den Ausweis für das ganze Gebäude, und jeder Eigentümer nutzt ihn für seine Wohnung, solange er gilt.`,
    faqs: (H) => [
      { q: 'Warum gibt es so große Preisunterschiede?', a: 'Weil der Aufwand stark schwankt. Ein Verbrauchsausweis aus vollständigen Abrechnungen ist in kurzer Zeit erstellt. Ein Bedarfsausweis für ein Haus ohne Pläne erfordert ein Aufmaß vor Ort, die Aufnahme jedes Bauteils und eine Berechnung nach Norm. Dazu kommen Fahrtkosten und die Frage, ob Modernisierungsempfehlungen individuell oder aus Textbausteinen stammen.' },
      { q: 'Kann ich die Kosten auf den Mieter umlegen?', a: 'Nein. Der Energieausweis dient der Vermarktung des Gebäudes und gehört nicht zu den Betriebskosten, die nach der Betriebskostenverordnung umgelegt werden dürfen. Auch eine Vereinbarung im Mietvertrag ändert daran nichts. Bei Eigentumswohnungen zahlt die Eigentümergemeinschaft den Ausweis aus dem gemeinsamen Hausgeld.' },
      { q: 'Wird der Energieausweis gefördert?', a: 'Der Ausweis allein nicht. Gefördert wird die Energieberatung für Wohngebäude mit Sanierungsfahrplan, der deutlich mehr leistet als ein Ausweis. Wer ohnehin sanieren will, bekommt beim Energieberater oft beides; der Zuschuss gilt dann für die Beratung, nicht für den Ausweis selbst.' },
      { q: 'Was ist bei Angeboten unter dem Richtwert zu prüfen?', a: 'Ob ein berechtigter Aussteller mit Namen genannt wird, ob der Ausweis eine Registriernummer bekommt und ob Ihr Haus den angebotenen Typ überhaupt haben darf. Ein billiger Verbrauchsausweis für ein Haus, das einen Bedarfsausweis braucht, ist rechtlich wertlos. Unser Online-Check prüft diese Punkte in einer Minute.' },
    ],
    body: (H) => `<h2>Energieausweis-Kosten: Richtwerte 2026</h2>
${H.table(['', 'Verbrauchsausweis', 'Bedarfsausweis'], [
  ['Einfamilienhaus', `${H.eur(H.P.preise.verbrauch_efh[0])} – ${H.eur(H.P.preise.verbrauch_efh[1])}`, `${H.eur(H.P.preise.bedarf_efh[0])} – ${H.eur(H.P.preise.bedarf_efh[1])}`],
  ['Mehrfamilienhaus', `${H.eur(H.P.preise.verbrauch_mfh[0])} – ${H.eur(H.P.preise.verbrauch_mfh[1])}`, `${H.eur(H.P.preise.bedarf_mfh[0])} – ${H.eur(H.P.preise.bedarf_mfh[1])}`],
], 'Richtwerte laut ADAC, Stand 29.07.2026 (keine amtlichen Werte)', ['l', 'r', 'r'])}
<p>Die Spannen stammen vom ${H.src('adac', 'ADAC')} und sind Marktbeobachtungen, keine Gebührenordnung. Die ${H.src('vzKosten', 'Verbraucherzentrale')} (Stand 09.10.2025) warnt vor Billigangeboten im Internet für weniger als ${H.eur(H.P.preise.vz_billig)}; einfache Verbrauchsausweise gebe es teilweise für knapp unter ${H.eur(H.P.preise.vz_einfach)}.</p>
<h2>Was den Preis treibt</h2>
<p>Erstens der Typ: ein Bedarfsausweis kostet ein Mehrfaches. Welcher zulässig ist, prüft ${H.a('verbrauchsausweis-oder-bedarfsausweis', 'unser Rechner zum Ausweistyp')}. Zweitens die Unterlagen: Baupläne, Baubeschreibung, Rechnungen über frühere Sanierungen senken den Aufwand. Drittens die Größe und die Zahl der Wohnungen. Viertens der Termin vor Ort. Das Gesetz schreibt Begehung oder Fotos vor; reine Formular-Ausweise ohne jede Prüfung des Gebäudes sind nicht zulässig.</p>
<h2>Wer ausstellen darf</h2>
<p>Die Ausstellungsberechtigung regelt ${H.src('gmodg88', '§ 88 GModG')}. Berechtigt sind unter anderem Architekten und Bauingenieure, Handwerksmeister bestimmter Gewerke und staatlich anerkannte Techniker mit Fortbildung sowie Energieberater. Nicht berechtigt sind Makler oder Verwalter als solche. Ein Ausweis von einer unberechtigten Person erfüllt die Pflicht aus ${H.src('gmodg80', '§ 80')} nicht.</p>
<h2>Online oder vor Ort?</h2>
<p>Online-Anbieter sind bei Verbrauchsausweisen am günstigsten. Das ist zulässig, solange ein berechtigter Aussteller Ihre Angaben plausibilisiert. Worauf Sie achten sollten, zeigt ${H.a('energieausweis-online-erstellen', 'der Online-Check')}. Für einen ${H.a('bedarfsausweis', 'Bedarfsausweis')} lohnt sich der Termin vor Ort fast immer, weil die Empfehlungen sonst allgemein bleiben.</p>
<h2>So sparen Sie, ohne Risiko</h2>
<p>Holen Sie zwei oder drei Angebote mit gleichem Leistungsumfang ein und fragen Sie ausdrücklich, ob eine Begehung, individuelle Modernisierungsempfehlungen und die Registrierung enthalten sind. Legen Sie alle Unterlagen bereit, bevor der Aussteller kommt: Grundrisse, Wohnflächenberechnung, Abrechnungen, Rechnungen über neue Fenster oder Dämmung. Wer ohnehin eine Sanierung plant, fragt einen Energieberater nach einem Paket aus Ausweis und Sanierungsfahrplan; der Fahrplan selbst wird vom BAFA bezuschusst. Ein Verbrauchsausweis lohnt sich nur, wenn er zulässig ist und Sie ihn bald brauchen; sonst ist ein Bedarfsausweis die bessere Grundlage für alle weiteren Entscheidungen.</p>`,
  },
  en: {
    slug: 'energy-certificate-cost',
    nav: 'Cost',
    card: 'What a consumption or demand certificate costs and when a quote looks suspicious.',
    title: 'Energy certificate cost in Germany 2026: both types',
    description: 'How much does a German energy certificate cost in 2026? Usual prices for consumption and demand certificates, houses and flats, red flags on cheap offers.',
    h1: 'Energy certificate cost: is your quote fair?',
    intro: 'What should an energy certificate cost? Choose the type and building and enter the quoted price. The tool compares it with the 2026 guide figures and flags warning signs.',
    resume: (H) => `There is no official price for an energy certificate; the fee is freely agreed. As a guide, ADAC quotes (as of 29 July 2026): a consumption certificate for a detached house costs €${H.num(H.P.preise.verbrauch_efh[0])} to €${H.num(H.P.preise.verbrauch_efh[1])}, for an apartment building €${H.num(H.P.preise.verbrauch_mfh[0])} to €${H.num(H.P.preise.verbrauch_mfh[1])}. A demand certificate costs €${H.num(H.P.preise.bedarf_efh[0])} to €${H.num(H.P.preise.bedarf_efh[1])} for a house and €${H.num(H.P.preise.bedarf_mfh[0])} to €${H.num(H.P.preise.bedarf_mfh[1])} for an apartment building. The consumer advice centre treats offers below €${H.num(H.P.preise.vz_billig)} as a warning sign. The price depends on the type, the size of the building, the documents available and whether the issuer visits. In any case the issuer must visit the building or assess photos of it that allow an assessment. Landlords bear the cost themselves; it is not a service charge they can pass on.`,
    faqs: (H) => [
      { q: 'Why do prices vary so much?', a: 'Because the effort varies widely. A consumption certificate from complete bills is done quickly. A demand certificate for a house without plans needs on-site measurements, a survey of every building part and a standardised calculation. Travel costs come on top, and so does the question whether the recommendations are tailored or taken from text templates.' },
      { q: 'Can I pass the cost on to my tenant?', a: 'No. The certificate serves to market the building and is not one of the operating costs that may be passed on under the operating costs ordinance. A clause in the lease does not change that. For flats in a jointly owned building, the owners’ association pays from the service charge.' },
      { q: 'Is the certificate subsidised?', a: 'Not on its own. What is subsidised is energy advice for residential buildings with a renovation roadmap, which goes much further than a certificate. Owners planning to renovate often get both from an energy adviser; the grant then covers the advice, not the certificate itself.' },
      { q: 'What should I check on offers below the guide price?', a: 'Whether a qualified issuer is named, whether the certificate gets a registration number and whether your building may have the offered type at all. A cheap consumption certificate for a house that needs a demand certificate is legally worthless. Our online check covers these points in a minute.' },
    ],
    body: (H) => `<h2>Energy certificate cost: guide prices 2026</h2>
${H.table(['', 'Consumption', 'Demand'], [
  ['Detached house', `€${H.num(H.P.preise.verbrauch_efh[0])} – €${H.num(H.P.preise.verbrauch_efh[1])}`, `€${H.num(H.P.preise.bedarf_efh[0])} – €${H.num(H.P.preise.bedarf_efh[1])}`],
  ['Apartment building', `€${H.num(H.P.preise.verbrauch_mfh[0])} – €${H.num(H.P.preise.verbrauch_mfh[1])}`, `€${H.num(H.P.preise.bedarf_mfh[0])} – €${H.num(H.P.preise.bedarf_mfh[1])}`],
], 'Guide values according to ADAC, as of 29 July 2026 (not official figures)', ['l', 'r', 'r'])}
<p>The ranges come from ${H.src('adac', 'ADAC')} and are market observations, not a fee schedule. The ${H.src('vzKosten', 'consumer advice centre')} (as of 9 October 2025) warns about bargain offers online for less than €${H.num(H.P.preise.vz_billig)}; simple consumption certificates are sometimes available for just under €${H.num(H.P.preise.vz_einfach)}.</p>
<h2>What drives the price</h2>
<p>First, the type: a demand certificate costs several times more. Which one is allowed is checked by ${H.a('verbrauchsausweis-oder-bedarfsausweis', 'our certificate type tool')}. Second, the documents: plans, a building description and invoices for earlier renovations reduce the work. Third, size and number of homes. Fourth, the site visit. The law requires a visit or photographs; pure form-based certificates with no check of the building are not lawful.</p>
<h2>Who may issue one</h2>
<p>The issuing qualification is set out in ${H.src('gmodg88', 'section 88 GModG')}. Qualified are, among others, architects and civil engineers, master craftsmen in certain trades, state-certified technicians with further training, and energy advisers. Estate agents or property managers are not qualified as such. A certificate from an unqualified person does not satisfy the duty under ${H.src('gmodg80', 'section 80')}.</p>
<h2>Online or on site?</h2>
<p>Online providers are cheapest for consumption certificates. That is lawful as long as a qualified issuer checks your data for plausibility. What to look for is shown by ${H.a('energieausweis-online-erstellen', 'the online check')}. For a ${H.a('bedarfsausweis', 'demand certificate')} a site visit is almost always worth it, since recommendations otherwise remain generic.</p>`,
  },
});
