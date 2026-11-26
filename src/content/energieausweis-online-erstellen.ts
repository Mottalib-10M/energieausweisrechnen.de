import { defineGuide } from '../lib/guide-types';

export default defineGuide({
  id: 'energieausweis-online-erstellen',
  group: 'ausweis',
  order: 4,
  mini: 'online',
  tool: 'mini',
  miniHref: 'verbrauchsausweis-erstellen',
  related: ['energieausweis-kosten', 'verbrauchsausweis-erstellen', 'verbrauchsausweis-oder-bedarfsausweis'],
  sources: ['gmodg84', 'gmodg83', 'gmodg85', 'gmodg98', 'gmodg88', 'gmodg108', 'bgbl226', 'vzKosten'],
  de: {
    slug: 'energieausweis-online-erstellen',
    nav: 'Online-Ausweis',
    card: 'Fünf Prüfpunkte, an denen Sie einen rechtssicheren Online-Energieausweis erkennen.',
    title: 'Energieausweis online erstellen: so prüfen Sie den Anbieter',
    description: 'Energieausweis online erstellen lassen: zulässig, wenn ein berechtigter Aussteller prüft. Registriernummer, Typ, Fotos des Hauses, Preis: Check in fünf Fragen.',
    h1: 'Energieausweis online: ist Ihr Angebot rechtssicher?',
    intro: 'Bevor Sie einen Energieausweis online erstellen lassen, beantworten Sie fünf Fragen zum Angebot. Der Rechner zeigt, wo ein Ausweis die gesetzlichen Anforderungen verfehlen könnte.',
    resume: (H) => `Ein Energieausweis darf online bestellt werden. Das Gesetz schreibt nicht vor, dass der Aussteller das Haus selbst betritt: er darf sich stattdessen Fotos geben lassen, die eine Beurteilung erlauben. Er muss aber berechtigt sein, die Angaben des Eigentümers mit Sorgfalt prüfen und darf sie nicht ungeprüft übernehmen, wenn sie offensichtlich falsch sind. Jeder Ausweis erhält eine Registriernummer bei der Registrierstelle. Reine Formular-Ausweise ohne Begehung und ohne Bilder sind nicht zulässig. Diese Pflicht gilt schon heute und steht ab 2027 in § 83 des Gesetzes. Seriöse Anbieter sagen vor der Bestellung, welche Bilder sie brauchen. Der häufigste Fehler bei Online-Bestellungen ist der falsche Typ: ein Verbrauchsausweis für ein Haus, das bis Ende 2026 einen Bedarfsausweis braucht. Ein solcher Ausweis erfüllt die Pflicht nicht. Die Verbraucherzentrale nennt Preise unter ${H.eur(H.P.preise.vz_billig)} ein Warnzeichen.`,
    faqs: (H) => [
      { q: 'Ist ein Online-Energieausweis genauso gültig?', a: `Ja, wenn er korrekt ausgestellt ist. Es gibt keinen Unterschied zwischen einem Ausweis aus dem Internet und einem vom Ingenieur vor Ort, solange ein berechtigter Aussteller unterschreibt, der Typ zulässig ist und die Registriernummer eingetragen ist. Er gilt dann ebenfalls ${H.P.recht.gueltigkeit_jahre} Jahre.` },
      { q: 'Wer haftet, wenn meine Angaben falsch waren?', a: 'Der Eigentümer muss richtige Daten liefern, der Aussteller muss sie mit Sorgfalt prüfen. Falsche Angaben können beide in die Verantwortung bringen. Käufer oder Mieter, die sich auf einen falschen Ausweis verlassen, können unter Umständen Ansprüche geltend machen. Bewahren Sie Ihre Unterlagen deshalb auf.' },
      { q: 'Welche Fotos verlangt das Gesetz?', a: 'Das Gesetz verlangt Bilder, die dem Aussteller eine Beurteilung des Gebäudes erlauben, wenn er es nicht selbst begeht. Typisch sind Außenansichten aller Seiten, Fenster, Dach, Heizung und Typenschild. Eine abschließende Liste nennt das Gesetz nicht; seriöse Anbieter sagen vorab, welche Bilder sie brauchen.' },
      { q: 'Wie finde ich die Registriernummer?', a: 'Sie steht auf der ersten Seite des Ausweises oben rechts. Der Aussteller beantragt sie bei der Registrierstelle, bevor er den Ausweis fertigstellt. Fehlt sie, ist der Ausweis nicht ordnungsgemäß ausgestellt, denn sie gehört zu den Pflichtangaben. Die Länder prüfen in Stichproben registrierte Ausweise auf Plausibilität.' },
    ],
    body: (H) => `<h2>Was das Gesetz vom Aussteller verlangt</h2>
<p>Die Pflichten stehen in ${H.src('gmodg83', '§ 83 GModG')}: Der Aussteller darf Daten des Eigentümers verwenden, muss sie aber mit Sorgfalt prüfen. Wer ausstellen darf, regelt ${H.src('gmodg88', '§ 88')}. Die Registriernummer verlangen ${H.src('gmodg98', '§ 98')} und ${H.src('gmodg85', '§ 85')}. Ein Anbieter, der weder Namen noch Qualifikation des Ausstellers nennt, gibt Ihnen keine Möglichkeit, das zu prüfen.</p>
<h2>Begehung oder Fotos: schon heute Pflicht</h2>
<p>Nach ${H.src('gmodg84', '§ 84 GModG')} muss der Aussteller ein bestehendes Gebäude vor Ort begehen oder sich geeignete Bildaufnahmen des Gebäudes zur Verfügung stellen lassen. Das ${H.src('bgbl226', 'Änderungsgesetz')} übernimmt diese Pflicht ab dem 1. Januar 2027 in § 83. Für Online-Anbieter heißt das: Upload von Fotos statt reinem Formular. Für Sie heißt das: ein paar Minuten mit dem Handy rund ums Haus und in den Heizungskeller.</p>
<h2>Energieausweis online erstellen: die fünf Prüfpunkte</h2>
<p><strong>Aussteller genannt.</strong> Name und Berufsqualifikation gehören in den Ausweis. <strong>Registriernummer.</strong> Ohne sie ist der Ausweis unvollständig. <strong>Begehung oder Fotos.</strong> Pflicht. <strong>Zulässiger Typ.</strong> Bis Ende 2026 brauchen Wohnhäuser unter ${H.P.recht.we_bedarf_unter} Wohnungen mit Bauantrag vor November 1977 einen Bedarfsausweis, außer sie erreichen den Stand von 1977; prüfen Sie das mit ${H.a('verbrauchsausweis-oder-bedarfsausweis', 'dem Rechner zum Ausweistyp')}. <strong>Preis.</strong> Die ${H.src('vzKosten', 'Verbraucherzentrale')} sieht Angebote unter ${H.eur(H.P.preise.vz_billig)} kritisch; mehr unter ${H.a('energieausweis-kosten', 'Kosten')}.</p>
<h2>Was ein fehlerhafter Ausweis kostet</h2>
<p>Ein Ausweis, der den Anforderungen nicht genügt, gilt bei Verkauf oder Vermietung als nicht vorgelegt. Nach ${H.src('gmodg108', '§ 108 GModG')} droht dann ein Bußgeld bis ${H.eur(H.P.recht.bussgeld_ausweis)}, das auch den Aussteller treffen kann. Zusätzlich müssen Sie einen neuen Ausweis bezahlen, oft unter Zeitdruck. Der Unterschied zwischen einem billigen und einem korrekten Online-Ausweis ist meist kleiner als dieses Risiko.</p>
<h2>Welche Unterlagen Sie bereithalten</h2>
<p>Für einen Verbrauchsausweis: die Heizkostenabrechnungen, Baujahr, Wohnfläche, Art der Heizung und des Warmwassers, Angaben zu Leerstand. Welche Abrechnungen genau reichen, zeigt ${H.a('verbrauchsausweis-erstellen', 'die Seite zum Verbrauchsausweis')}. Für einen Bedarfsausweis zusätzlich Pläne, Angaben zu Dämmung und Fenstern und Rechnungen über frühere Sanierungen.</p>`,
  },
  en: {
    slug: 'online-energy-certificate',
    nav: 'Online certificate',
    card: 'Five checks that tell you whether an online energy certificate is legally sound.',
    title: 'Online energy certificate in Germany: how to check it',
    description: 'An energy certificate ordered online is lawful if a qualified issuer checks it. Registration number, type, photos of the house, price: check in five questions.',
    h1: 'Online energy certificate: is your offer sound?',
    intro: 'Answer five questions about your online energy certificate offer. The tool shows where a certificate might fall short of the legal requirements.',
    resume: (H) => `An energy certificate may be ordered online. The law does not require the issuer to enter the house: they may instead obtain photographs that allow an assessment. But the issuer must be qualified, must check the owner’s data with care and may not take it over unchecked where it is obviously wrong. Every certificate receives a registration number from the official registration office. Pure form-based certificates with neither a visit nor pictures are not lawful. This duty already applies today. Serious providers say before you order which pictures they need. The most common mistake in online orders is the wrong type: a consumption certificate for a house that needs a demand certificate up to end-2026. Such a certificate does not fulfil the duty. The consumer advice centre calls prices below €${H.num(H.P.preise.vz_billig)} a warning sign.`,
    faqs: (H) => [
      { q: 'Is an online energy certificate just as valid?', a: `Yes, if it is issued correctly. There is no difference between a certificate from the internet and one from an engineer on site, as long as a qualified issuer signs, the type is allowed and the registration number is entered. It is then also valid for ${H.P.recht.gueltigkeit_jahre} years.` },
      { q: 'Who is liable if my data was wrong?', a: 'The owner must provide correct data, and the issuer must check it with care. Wrong data can make both responsible. Buyers or tenants who relied on a wrong certificate may in some cases have claims. Keep your documents for that reason.' },
      { q: 'Which photos does the law require?', a: 'The law requires images that allow the issuer to assess the building if they do not visit it. Typical are exterior views from all sides, windows, roof, heating system and its type plate. The law gives no exhaustive list; serious providers say in advance which pictures they need.' },
      { q: 'Where do I find the registration number?', a: 'It is on the first page of the certificate, top right. The issuer applies for it at the registration office before completing the certificate. If it is missing, the certificate has not been issued properly. Random checks by the federal states test registered certificates for plausibility.' },
    ],
    body: (H) => `<h2>What the law requires of the issuer</h2>
<p>The duties are in ${H.src('gmodg83', 'section 83 GModG')}: the issuer may use data from the owner but must check it with care. Who may issue is governed by ${H.src('gmodg88', 'section 88')}. The registration number is required by ${H.src('gmodg98', 'section 98')} and ${H.src('gmodg85', 'section 85')}. A provider that names neither the issuer nor their qualification gives you no way of checking.</p>
<h2>Site visit or photos: already required</h2>
<p>Under ${H.src('gmodg84', 'section 84 GModG')} the issuer must visit an existing building on site or obtain suitable photographs of it. The ${H.src('bgbl226', 'amending act')} carries this duty over into section 83 from 1 January 2027. For online providers this means photo uploads instead of a pure form. For you it means a few minutes with a phone around the house and in the boiler room.</p>
<h2>Online energy certificate: the five checks</h2>
<p><strong>Issuer named.</strong> Name and professional qualification belong on the certificate. <strong>Registration number.</strong> Without it the certificate is incomplete. <strong>Visit or photos.</strong> Mandatory. <strong>Allowed type.</strong> Up to end-2026, residential buildings with fewer than ${H.P.recht.we_bedarf_unter} homes and a planning application before November 1977 need a demand certificate unless they meet the 1977 standard; check with ${H.a('verbrauchsausweis-oder-bedarfsausweis', 'the certificate type tool')}. <strong>Price.</strong> The ${H.src('vzKosten', 'consumer advice centre')} is critical of offers below €${H.num(H.P.preise.vz_billig)}; more under ${H.a('energieausweis-kosten', 'costs')}.</p>
<h2>What a defective certificate costs</h2>
<p>A certificate that does not meet the requirements counts as not shown on sale or letting. Under ${H.src('gmodg108', 'section 108 GModG')} a fine of up to €${H.num(H.P.recht.bussgeld_ausweis)} may follow, which can also hit the issuer. On top, you pay for a new certificate, often under time pressure. The difference between a cheap and a correct online certificate is usually smaller than that risk.</p>
<h2>Documents to have ready</h2>
<p>For a consumption certificate: heating bills, year of construction, living area, type of heating and hot water, periods of vacancy. Which bills are enough is shown on ${H.a('verbrauchsausweis-erstellen', 'the consumption certificate page')}. For a demand certificate, add plans, details of insulation and windows, and invoices for earlier renovations.</p>`,
  },
});
