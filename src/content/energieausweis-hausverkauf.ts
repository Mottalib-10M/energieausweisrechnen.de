import { defineGuide } from '../lib/guide-types';

export default defineGuide({
  id: 'energieausweis-hausverkauf',
  group: 'pflichten',
  order: 2,
  mini: 'verkauf',
  tool: 'mini',
  miniHref: 'home',
  related: ['energieausweis-pflicht', 'energieausweis-2027', 'energieausweis-kosten'],
  sources: ['gmodg80', 'gmodg87', 'gmodg108', 'bgbl226', 'vzPflicht'],
  de: {
    slug: 'energieausweis-hausverkauf',
    nav: 'Hausverkauf',
    card: 'Inserat, Besichtigung, Übergabe: was Verkäufer wann mit dem Energieausweis tun müssen.',
    title: 'Energieausweis beim Hausverkauf: die Pflichten im Überblick',
    description: 'Energieausweis beim Hausverkauf: Pflichtangaben im Inserat, Vorlage bei der Besichtigung, Übergabe nach dem Kaufvertrag, neue Regeln ab 2027, Bußgeld.',
    h1: 'Energieausweis beim Hausverkauf: Ihr Fahrplan',
    intro: 'Für den Energieausweis beim Hausverkauf: sagen Sie, ob Sie inserieren und Besichtigungen planen und wann der Ausweis ausgestellt wurde. Der Rechner listet die Schritte, die das Gesetz von Ihnen verlangt.',
    resume: (H) => `Wer ein Haus oder eine Wohnung verkauft, hat drei Pflichten rund um den Energieausweis. Erstens im Inserat: wer in kommerziellen Medien wie Immobilienportalen oder Zeitungen wirbt, muss Pflichtangaben aus dem Ausweis nennen, darunter Ausweisart, Kennwert, Energieträger, Baujahr und Effizienzklasse. Zweitens bei der Besichtigung: der Ausweis wird spätestens dort vorgelegt oder sichtbar ausgehängt; ohne Besichtigung unverzüglich, spätestens auf Verlangen. Drittens nach dem Kaufvertrag: der Verkäufer übergibt den Ausweis oder eine Kopie unverzüglich. Für Ausweise, die ab 2027 ausgestellt werden, gilt im Inserat eine geänderte Liste; für ältere Ausweise gilt die bisherige Liste fort. Bis Ende 2026 muss beim Verkauf eines Hauses mit höchstens zwei Wohnungen zudem der Käufer ein Beratungsgespräch zum Ausweis führen, wenn es unentgeltlich angeboten wird; ab 2027 entfällt diese Pflicht. Jeder Verstoß kann mit bis zu ${H.eur(H.P.recht.bussgeld_ausweis)} geahndet werden.`,
    faqs: (H) => [
      { q: 'Muss der Ausweis schon im Inserat stehen?', a: 'Der Ausweis selbst nicht, wohl aber seine wichtigsten Angaben, sobald ein gültiger Ausweis vorliegt und Sie in kommerziellen Medien inserieren. Dazu zählen etwa Immobilienportale und Zeitungen. Verantwortlich ist, wer die Veröffentlichung der Anzeige verantwortet: Verkäufer, Vermieter oder Makler. Auch außerhalb kommerzieller Medien sind die Angaben für Interessenten nützlich.' },
      { q: 'Wer haftet, wenn der Makler die Angaben vergisst?', a: 'Die Pflicht trifft Verkäufer, Vermieter und Makler, je nachdem, wer die Veröffentlichung der Anzeige verantwortet; auch die Vorlage bei der Besichtigung kann der Makler übernehmen. Beide können ein Bußgeld riskieren. Geben Sie dem Makler deshalb den Ausweis frühzeitig und prüfen Sie das Inserat vor der Veröffentlichung.' },
      { q: 'Läuft mein Ausweis während des Verkaufs ab, was dann?', a: 'Maßgeblich ist, dass bei Besichtigung und Übergabe ein gültiger Ausweis vorliegt. Läuft er vorher ab, brauchen Sie einen neuen. Prüfen Sie das Ablaufdatum deshalb vor dem Inserat: ein Verkauf zieht sich oft über Monate, und ein neuer Ausweis braucht Zeit.' },
      { q: 'Gilt das auch beim Verkauf an Verwandte?', a: 'Ja. Das Gesetz unterscheidet nicht danach, an wen Sie verkaufen. Auch beim Verkauf an Kinder oder Geschwister muss der Ausweis vorgelegt und übergeben werden. Anders ist es bei Schenkung und Erbschaft: das sind keine Verkäufe, die Vorlagepflicht greift dann nicht.' },
    ],
    body: (H) => `<h2>Energieausweis beim Hausverkauf, Schritt 1: das Inserat</h2>
<p>${H.src('gmodg87', '§ 87 GModG')} verlangt in Immobilienanzeigen in kommerziellen Medien die Angabe von Ausweisart, Energiebedarf oder -verbrauch, wesentlichem Energieträger, Baujahr und, bei Wohngebäuden, der Effizienzklasse. Diese Pflicht greift, wenn zum Zeitpunkt der Anzeige ein Ausweis vorliegt. Vorliegen muss er spätestens zur Besichtigung, deshalb sollten Sie ihn vor dem Inserat bestellen.</p>
<p>Mit dem ${H.src('bgbl226', 'Änderungsgesetz')} ändert sich die Liste für Ausweise, die ab 2027 ausgestellt werden: sie nennt dann Art des Ausweises, Ausstellungsdatum, Jahres-Primärenergiebedarf, Effizienzklasse, Baujahr und wesentliche Energieträger. Für Ausweise von vor 2027 bleibt es nach der Übergangsregel bei der bisherigen Liste.</p>
<h2>Schritt 2: die Besichtigung</h2>
<p>Nach ${H.src('gmodg80', '§ 80 Abs. 4 GModG')} legen Sie den Ausweis spätestens bei der Besichtigung vor oder hängen ihn deutlich sichtbar aus. Bei Einzelbesichtigungen reicht es, ihn zu zeigen. Findet keine Besichtigung statt, etwa bei Verkauf aus der Ferne, legen Sie ihn unverzüglich vor, spätestens wenn der Interessent ihn verlangt.</p>
<h2>Schritt 3: die Übergabe</h2>
<p>Nach dem Abschluss des Kaufvertrags übergeben Sie den Ausweis oder eine Kopie unverzüglich. In der Praxis geschieht das beim Notartermin. Lassen Sie sich die Übergabe im Vertrag oder schriftlich bestätigen.</p>
<h2>Bis Ende 2026: Hinweis auf Beratung</h2>
<p>Beim Verkauf eines Wohngebäudes mit höchstens zwei Wohnungen muss der Käufer nach Übergabe des Ausweises bis Ende 2026 ein informatorisches Beratungsgespräch zum Ausweis führen, wenn ein solches Gespräch unentgeltlich angeboten wird. Die Reform streicht diese Regel ab 2027. Die übrigen Änderungen erklärt ${H.a('energieausweis-2027', 'die Seite zum neuen Recht')}.</p>
<h2>Bußgeld</h2>
<p>Fehlende Angaben im Inserat, ein nicht vorgelegter oder nicht übergebener Ausweis sind nach ${H.src('gmodg108', '§ 108 GModG')} Ordnungswidrigkeiten mit einem Rahmen bis ${H.eur(H.P.recht.bussgeld_ausweis)}. Die ${H.src('vzPflicht', 'Verbraucherzentrale')} rät Käufern, auf dem Ausweis zu bestehen. Ob Sie überhaupt einen brauchen, prüft ${H.a('energieausweis-pflicht', 'der Pflicht-Rechner')}; die Preise stehen unter ${H.a('energieausweis-kosten', 'Kosten')}.</p>`,
  },
  en: {
    slug: 'energy-certificate-house-sale',
    nav: 'Selling a house',
    card: 'Advert, viewing, handover: what sellers must do with the certificate, and when.',
    title: 'Energy certificate when selling a house: step by step',
    description: 'Energy certificate when selling a home in Germany: mandatory details in the advert, showing it at the viewing, handover after the contract, rules from 2027.',
    h1: 'Energy certificate when selling: your timeline',
    intro: 'Selling a house? Say whether you will advertise and hold viewings, and when your energy certificate was issued. The tool lists the steps the law requires of you.',
    resume: (H) => `Anyone selling a house or flat has three duties concerning the energy certificate. First, in the advert: those advertising in commercial media such as property portals or newspapers must give mandatory details from the certificate, including type, energy value, fuel, year of construction and efficiency class. Second, at the viewing: the certificate must be shown or clearly displayed there at the latest; without a viewing, promptly and at the latest on request. Third, after the purchase contract: the seller hands over the certificate or a copy promptly. For certificates issued from 2027 a revised list applies in adverts; for older certificates the former list still applies. Until end-2026, when a house with at most two homes is sold, the buyer must also have an advisory talk on the certificate if one is offered free of charge; this duty falls away from 2027. Each breach can be fined up to €${H.num(H.P.recht.bussgeld_ausweis)}.`,
    faqs: (H) => [
      { q: 'Must the certificate be in the advert?', a: 'Not the certificate itself, but its key details, as soon as a valid certificate exists and you advertise in commercial media. These include property portals and newspapers. Responsibility lies with whoever is responsible for publishing the advert: seller, landlord or agent. Outside commercial media the details are still useful to prospective buyers.' },
      { q: 'Who is liable if the estate agent leaves the details out?', a: 'The duty falls on sellers, landlords and agents, depending on who is responsible for publishing the advert; the agent may also handle showing the certificate at viewings. Both can be fined. Give the agent the certificate early and check the advert before it goes online.' },
      { q: 'What if my certificate expires during the sale?', a: 'What matters is that a valid certificate exists at the viewing and handover. If it expires before then, you need a new one. Check the expiry date before advertising: a sale often takes months, and a new certificate takes time.' },
      { q: 'Does this apply when selling to relatives?', a: 'Yes. The law does not distinguish by buyer. When selling to children or siblings, the certificate must still be shown and handed over. Gifts and inheritance are different: they are not sales, so the duty to show the certificate does not apply.' },
    ],
    body: (H) => `<h2>Energy certificate when selling a house, step 1: the advert</h2>
<p>${H.src('gmodg87', 'Section 87 GModG')} requires property adverts in commercial media to state the certificate type, energy demand or consumption, main fuel, year of construction and, for residential buildings, the efficiency class. The duty applies if a certificate exists when the advert is placed. It must exist by the viewing at the latest, so order it before advertising.</p>
<p>The ${H.src('bgbl226', 'amending act')} changes the list for certificates issued from 2027: it then names the type of certificate, issue date, annual primary energy demand, efficiency class, year of construction and main fuels. For certificates issued before 2027, the transitional rule keeps the former list.</p>
<h2>Step 2: the viewing</h2>
<p>Under ${H.src('gmodg80', 'section 80(4) GModG')} you show the certificate at the viewing at the latest or display it clearly. At individual viewings showing it is enough. Without a viewing, for example when selling from a distance, you present it promptly, at the latest when the prospective buyer asks.</p>
<h2>Step 3: the handover</h2>
<p>After the purchase contract is signed you hand over the certificate or a copy promptly. In practice this happens at the notary appointment. Have the handover confirmed in the contract or in writing.</p>
<h2>Until end-2026: advisory talk</h2>
<p>When a residential building with at most two homes is sold, the buyer must, after receiving the certificate, have an informative advisory talk on the certificate until end-2026, if such a talk is offered free of charge. The reform removes this rule from 2027. The other changes are explained on ${H.a('energieausweis-2027', 'the page on the new rules')}.</p>
<h2>Fines</h2>
<p>Missing details in the advert, or a certificate not shown or not handed over, are administrative offences under ${H.src('gmodg108', 'section 108 GModG')} with fines of up to €${H.num(H.P.recht.bussgeld_ausweis)}. The ${H.src('vzPflicht', 'consumer advice centre')} advises buyers to insist on the certificate. Whether you need one at all is checked by ${H.a('energieausweis-pflicht', 'the duty tool')}; prices are under ${H.a('energieausweis-kosten', 'costs')}.</p>`,
  },
});
