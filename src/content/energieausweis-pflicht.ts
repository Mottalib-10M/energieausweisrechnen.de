import { defineGuide } from '../lib/guide-types';

export default defineGuide({
  id: 'energieausweis-pflicht',
  group: 'pflichten',
  order: 1,
  mini: 'pflicht',
  tool: 'mini',
  miniHref: 'verbrauchsausweis-oder-bedarfsausweis',
  related: ['verbrauchsausweis-oder-bedarfsausweis', 'energieausweis-hausverkauf', 'energieausweis-2027'],
  sources: ['gmodg80', 'gmodg79', 'gmodg3', 'gmodg108', 'bgbl226', 'vzPflicht'],
  de: {
    slug: 'energieausweis-pflicht',
    nav: 'Pflicht',
    card: 'Verkauf, Vermietung, Neubau: wann das Gesetz einen Energieausweis verlangt.',
    title: 'Energieausweis Pflicht 2026 und 2027: wer ihn braucht',
    description: 'Energieausweis Pflicht: bei Verkauf, Neuvermietung, Neubau. Ausnahmen für kleine Gebäude und Baudenkmäler, was sich am 1.1.2027 ändert, Bußgeld. Mit Prüfung.',
    h1: 'Energieausweis Pflicht: brauchen Sie einen?',
    intro: 'Wählen Sie Ihren Anlass und die Fläche des Gebäudes. Der Rechner sagt, ob das Gesetz einen Energieausweis verlangt, nach dem Recht bis Ende 2026 oder ab dem 1. Januar 2027.',
    resume: (H) => `Einen Energieausweis brauchen Sie nicht für das Wohnen im eigenen Haus, sondern bei einem Anlass: Verkauf, Neuvermietung, Verpachtung, Leasing und Neubau. Ab dem 1. Januar 2027 zählt auch die Verlängerung eines Mietvertrags. Grundlage ist § 80 des Gebäudemodernisierungsgesetzes (GModG), so heißt das frühere Gebäudeenergiegesetz seit dem 29. Juli 2026. Ausgenommen sind kleine Gebäude mit höchstens ${H.num(H.P.recht.klein_m2)} m² Nutzfläche; ab 2027 gilt die Grenze »unter ${H.num(H.P.recht.klein_m2)} m²«. Baudenkmäler sind bis Ende 2026 bei Verkauf und Vermietung befreit, ab 2027 nicht mehr. Ein vorhandener, noch gültiger Ausweis genügt: er gilt ${H.P.recht.gueltigkeit_jahre} Jahre. Wer beim Verkauf oder bei der Vermietung keinen Ausweis vorlegt, riskiert ein Bußgeld bis ${H.eur(H.P.recht.bussgeld_ausweis)}. Mieter und Käufer haben einen Anspruch darauf, ihn spätestens bei der Besichtigung zu sehen, und nach Vertragsschluss erhalten sie ihn oder eine Kopie.`,
    faqs: (H) => [
      { q: 'Brauche ich einen Energieausweis, wenn ich selbst im Haus wohne?', a: 'Nein. Solange Sie das Haus weder verkaufen noch vermieten, verpachten oder verleasen, verlangt das Gesetz keinen Ausweis. Die Pflicht hängt am Anlass, nicht am Eigentum. Wer neu baut, braucht dagegen immer einen Ausweis, auch wenn er selbst einzieht. Freiwillig können Sie jederzeit einen ausstellen lassen, etwa um den Zustand des Hauses einzuschätzen.' },
      { q: 'Gilt die Pflicht auch für eine Eigentumswohnung?', a: 'Ja. Für eine einzelne Wohnung gilt der Ausweis des ganzen Gebäudes; einen eigenen Ausweis nur für die Wohnung gibt es bei Wohngebäuden nicht. Die Eigentümergemeinschaft lässt ihn ausstellen, die Verwaltung stellt ihn bereit. Verkaufen oder vermieten Sie die Wohnung, legen Sie diesen Gebäudeausweis vor, solange er gültig ist.' },
      { q: 'Was gilt für Baudenkmäler?', a: `Bis zum 31. Dezember 2026 sind Baudenkmäler bei Verkauf und Vermietung von der Vorlagepflicht ausgenommen. Mit der Reform entfällt diese Ausnahme: ab dem 1. Januar 2027 brauchen auch Eigentümer eines Denkmals einen Ausweis, wenn sie verkaufen oder neu vermieten. Für kleine Gebäude unter ${H.num(H.P.recht.klein_m2)} m² bleibt es bei der Befreiung.` },
      { q: 'Wie hoch ist das Bußgeld ohne Energieausweis?', a: `Bis zu ${H.eur(H.P.recht.bussgeld_ausweis)}. Ordnungswidrig handelt, wer den Ausweis beim Verkauf oder bei der Vermietung nicht, nicht vollständig oder nicht rechtzeitig vorlegt oder übergibt, und wer in einer Immobilienanzeige die Pflichtangaben weglässt. Zuständig sind die Landesbehörden; die Höhe im Einzelfall hängt von den Umständen ab.` },
      { q: 'Muss ich bei einer Mietvertragsverlängerung einen Ausweis zeigen?', a: 'Bis Ende 2026 nicht: die Verlängerung eines bestehenden Mietvertrags ist kein Anlass. Ab dem 1. Januar 2027 nennt das Gesetz die Verlängerung ausdrücklich neben Verkauf und Neuvermietung. Wer einen Vertrag ab 2027 verlängert, sollte also einen gültigen Ausweis bereithalten und ihn dem Mieter vorlegen.' },
    ],
    body: (H) => `<h2>Die Anlässe, die eine Pflicht auslösen</h2>
<p>Das Gesetz verlangt den Ausweis in drei Lagen. Erstens beim Neubau: der Bauherr lässt ihn nach Fertigstellung ausstellen. Zweitens beim Verkauf eines Gebäudes, einer Wohnung oder eines Erbbaurechts. Drittens bei Neuvermietung, Verpachtung oder Leasing. Rechtsgrundlage ist ${H.src('gmodg80', '§ 80 GModG')}. Die ${H.P.recht.gueltigkeit_jahre}-jährige Gültigkeit steht in ${H.src('gmodg79', '§ 79 GModG')}.</p>
<p>Mit dem ${H.src('bgbl226', 'Änderungsgesetz vom 23. Juli 2026')} kommt ab 2027 ein vierter Anlass hinzu: die Verlängerung eines Miet-, Pacht- oder Leasingvertrags. Wer mehrere Jahre an denselben Mieter vermietet hat, ohne je einen Ausweis gezeigt zu haben, muss ab dann handeln.</p>
<h2>Die Ausnahmen</h2>
<p>Kleine Gebäude sind ausgenommen. Die Definition steht in ${H.src('gmodg3', '§ 3 GModG')}: bis Ende 2026 höchstens ${H.num(H.P.recht.klein_m2)} m² Nutzfläche, ab 2027 weniger als ${H.num(H.P.recht.klein_m2)} m². Ein Gartenhaus oder ein kleines Ferienhaus fällt also meist heraus; genau ${H.num(H.P.recht.klein_m2)} m² sind ab 2027 nicht mehr befreit.</p>
<p>Baudenkmäler sind bis Ende 2026 ausgenommen, ab 2027 nicht mehr. Das ist eine der wenigen Änderungen, die den Kreis der Pflichtigen erweitert. Wer ein Denkmal 2027 verkaufen will, sollte den Ausweis früh bestellen, weil der Aussteller bei Denkmälern oft mehr Zeit braucht.</p>
<h2>Was »vorlegen« genau bedeutet</h2>
<p>Der Ausweis muss spätestens bei der Besichtigung vorliegen, ausgehängt oder gezeigt. Findet keine Besichtigung statt, legen Sie ihn unverzüglich vor, spätestens auf Verlangen. Nach dem Vertragsschluss übergeben Sie das Original oder eine Kopie. Die Schritte beim Verkauf erklärt ${H.a('energieausweis-hausverkauf', 'unsere Seite zum Hausverkauf')}. Welcher Typ zulässig ist, prüft ${H.a('verbrauchsausweis-oder-bedarfsausweis', 'der Rechner Verbrauchs- oder Bedarfsausweis')}.</p>
<h2>Bußgeld und Durchsetzung</h2>
<p>Die Ordnungswidrigkeiten listet ${H.src('gmodg108', '§ 108 GModG')}: fehlender, unvollständiger oder verspäteter Ausweis, fehlende Pflichtangaben in Anzeigen. Der Rahmen reicht bis ${H.eur(H.P.recht.bussgeld_ausweis)}. Die ${H.src('vzPflicht', 'Verbraucherzentrale')} weist darauf hin, dass Kontrollen selten sind, Käufer und Mieter sich aber auf das Fehlen berufen können. Was sich 2027 im Einzelnen ändert, steht auf ${H.a('energieausweis-2027', 'der Seite zum neuen Recht')}.</p>`,
  },
  en: {
    slug: 'energy-certificate-duty',
    nav: 'Who needs one',
    card: 'Sale, letting, new build: when the law requires an energy certificate.',
    title: 'Energy certificate duty in Germany 2026 and 2027 rules',
    description: 'When a German energy certificate is mandatory: sale, new letting, new build. Exemptions for small and listed buildings, what changes on 1 Jan 2027, fines. Check',
    h1: 'Energy certificate duty: do you need one?',
    intro: 'Pick your situation and the floor area. The calculator tells you whether German law requires an energy certificate, under the rules up to end-2026 or from 1 January 2027.',
    resume: (H) => `You do not need an energy certificate (Energieausweis) just to live in your own home. The duty arises on a trigger: sale, new letting, lease or leasing, and new construction. From 1 January 2027, extending a lease also counts. The legal basis is section 80 of the Building Modernisation Act (GModG), the new name of the former Buildings Energy Act since 29 July 2026. Small buildings are exempt: up to ${H.num(H.P.recht.klein_m2)} m² of usable floor area until end-2026, under ${H.num(H.P.recht.klein_m2)} m² from 2027. Listed buildings are exempt on sale and letting up to end-2026, but no longer from 2027. An existing certificate is enough as long as it is valid; it lasts ${H.P.recht.gueltigkeit_jahre} years. Selling or letting without showing one can cost a fine of up to €${H.num(H.P.recht.bussgeld_ausweis)}. Buyers and tenants are entitled to see it at the viewing at the latest.`,
    faqs: (H) => [
      { q: 'Do I need a certificate if I live in the house myself?', a: 'No. As long as you do not sell, let, lease out or lease the house, the law requires no certificate. The duty is tied to the trigger, not to ownership. A new build always needs one, even if the owner moves in. You can still have one issued voluntarily at any time, for example to assess the condition of the house.' },
      { q: 'Does the duty apply to a flat I own?', a: 'Yes. A flat uses the certificate for the whole building; residential buildings have no separate certificate per flat. The owners’ association has it issued and the property manager provides it. When you sell or let the flat, you show that building certificate, as long as it is still valid.' },
      { q: 'What about listed buildings?', a: `Until 31 December 2026 listed buildings are exempt from the duty on sale and letting. The reform removes this exemption: from 1 January 2027 owners of a listed building also need a certificate when they sell or let anew. Small buildings under ${H.num(H.P.recht.klein_m2)} m² remain exempt.` },
      { q: 'How large is the fine without a certificate?', a: `Up to €${H.num(H.P.recht.bussgeld_ausweis)}. It is an administrative offence not to show or hand over the certificate on sale or letting, to do so incompletely or too late, or to leave the mandatory details out of a property advert. The federal states enforce it, and the amount in each case depends on the circumstances.` },
      { q: 'Must I show a certificate when extending a lease?', a: 'Not until end-2026: extending an existing lease is not a trigger. From 1 January 2027 the law names extensions explicitly next to sales and new lettings. Anyone extending a lease from 2027 should therefore have a valid certificate ready and show it to the tenant.' },
    ],
    body: (H) => `<h2>Energy certificate duty: the triggers</h2>
<p>The law requires a certificate in three situations. First, new construction: the developer has it issued on completion. Second, the sale of a building, a flat or a heritable building right. Third, a new letting, lease or leasing. The legal basis is ${H.src('gmodg80', 'section 80 GModG')}; the ${H.P.recht.gueltigkeit_jahre}-year validity is in ${H.src('gmodg79', 'section 79 GModG')}.</p>
<p>The ${H.src('bgbl226', 'amending act of 23 July 2026')} adds a fourth trigger from 2027: extending a rental, lease or leasing contract. Landlords who have let to the same tenant for years without ever showing a certificate will need to act then.</p>
<h2>The exemptions</h2>
<p>Small buildings are exempt. The definition is in ${H.src('gmodg3', 'section 3 GModG')}: up to ${H.num(H.P.recht.klein_m2)} m² of usable floor area until end-2026, less than ${H.num(H.P.recht.klein_m2)} m² from 2027. A garden house or small holiday cabin is usually outside the scope; exactly ${H.num(H.P.recht.klein_m2)} m² is no longer exempt from 2027.</p>
<p>Listed buildings are exempt until end-2026, not from 2027. This is one of the few changes that widens the circle of people affected. If you plan to sell a listed building in 2027, order the certificate early, as issuers often need more time for such buildings.</p>
<h2>What “show” means in practice</h2>
<p>The certificate must be available at the viewing at the latest, displayed or shown. Without a viewing, you show it promptly and at the latest on request. After the contract you hand over the original or a copy. The steps of a sale are on ${H.a('energieausweis-hausverkauf', 'our page on selling a house')}. Which type is allowed is checked by ${H.a('verbrauchsausweis-oder-bedarfsausweis', 'the consumption or demand certificate tool')}.</p>
<h2>Fines and enforcement</h2>
<p>The offences are listed in ${H.src('gmodg108', 'section 108 GModG')}: a missing, incomplete or late certificate and missing details in adverts. The fine can reach €${H.num(H.P.recht.bussgeld_ausweis)}. The ${H.src('vzPflicht', 'consumer advice centre')} notes that checks are rare, but buyers and tenants can rely on the omission. What exactly changes in 2027 is on ${H.a('energieausweis-2027', 'the page on the new rules')}.</p>`,
  },
});
