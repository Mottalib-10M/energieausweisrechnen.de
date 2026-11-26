import { defineGuide } from '../lib/guide-types';

export default defineGuide({
  id: 'energieausweis-2027',
  group: 'pflichten',
  order: 3,
  mini: 'recht2027',
  tool: 'mini',
  miniHref: 'energieausweis-pflicht',
  related: ['energieausweis-pflicht', 'verbrauchsausweis-oder-bedarfsausweis', 'energieausweis-hausverkauf'],
  sources: ['bgbl226', 'gmodg', 'gmodg79', 'gmodg80', 'gmodg82', 'gmodg83', 'gmodg87', 'anlage10'],
  de: {
    slug: 'energieausweis-2027',
    nav: 'Neu ab 2027',
    card: 'Was das Gebäudemodernisierungsgesetz am 1. Januar 2027 für den Energieausweis ändert.',
    title: 'Energieausweis 2027: was das GModG ab Januar wirklich ändert',
    description: 'Energieausweis ab 2027 nach dem GModG: digital, kein Bedarfsausweis-Zwang für alte Wohnhäuser, zwei Jahre Verbrauchsdaten, Denkmäler erfasst. Verkündet.',
    h1: 'Energieausweis 2027: was sich ändert',
    intro: 'Geben Sie an, wann Ihr Energieausweis ausgestellt wurde oder werden soll und wie das Gebäude genutzt wird. Der Rechner zeigt, ob das Recht bis Ende 2026 oder das neue Recht ab 2027 gilt und was daraus folgt.',
    resume: (H) => `Das Gebäudemodernisierungsgesetz ist kein Entwurf mehr. Das Gesetz zur Änderung des Gebäudeenergiegesetzes vom 23. Juli 2026 wurde am 28. Juli 2026 im Bundesgesetzblatt verkündet (${H.P.recht.bgbl}). Artikel 1 gilt seit dem 29. Juli 2026 und benennt das GEG in GModG um. Artikel 2, der die Regeln zum Energieausweis neu fasst, gilt ab dem 1. Januar 2027. Die wichtigsten Änderungen: der Ausweis wird digital und maschinenlesbar ausgestellt, Papier gibt es auf Wunsch. Reine Wohngebäude dürfen unabhängig vom Baujahr einen Verbrauchsausweis haben; der Bedarfsausweis bleibt Pflicht für Gebäude, die nicht nur dem Wohnen dienen. Statt ${H.P.recht.verbrauch_monate_2026} Monaten genügen ${H.P.recht.verbrauch_jahre_2027} Jahre Verbrauchsdaten. Baudenkmäler verlieren ihre Ausnahme, Mietvertragsverlängerungen werden Anlass. Begehung oder Fotos bleiben für Aussteller Pflicht. Die Gültigkeit bleibt bei ${H.P.recht.gueltigkeit_jahre} Jahren, alte Ausweise gelten weiter.`,
    faqs: (H) => [
      { q: 'Ist das Gesetz endgültig beschlossen?', a: `Ja. Es wurde ausgefertigt und im Bundesgesetzblatt verkündet (${H.P.recht.bgbl}). Damit ist es geltendes Recht mit festen Daten für das Inkrafttreten. Viele Ratgeber, die im Frühjahr 2026 über einen Entwurf berichteten, sind in diesem Punkt überholt. Maßgeblich ist allein der verkündete Text.` },
      { q: 'Muss ich vor 2027 noch schnell einen Ausweis machen lassen?', a: 'Nur wenn Sie ihn vor 2027 brauchen. Wer noch 2026 verkauft oder vermietet, braucht einen Ausweis nach altem Recht. Wer erst 2027 handelt, kann abwarten und profitiert gegebenenfalls vom günstigeren Verbrauchsausweis. Ein vorsorglich 2026 ausgestellter Ausweis bleibt aber volle zehn Jahre gültig.' },
      { q: 'Wie sieht der digitale Ausweis aus?', a: 'Das Gesetz verlangt ein maschinenlesbares digitales Format; auf Wunsch gibt es zusätzlich eine Papierfassung. Wie das Format technisch aussieht, regeln Vorgaben des Bundes. Für Sie ändert sich vor allem, dass Sie den Ausweis als Datei erhalten und an Interessenten weitergeben können.' },
      { q: 'Was ändert sich in Immobilienanzeigen?', a: 'Für Ausweise, die ab 2027 ausgestellt werden, lautet die Liste: Art des Ausweises, Ausstellungsdatum, Jahres-Primärenergiebedarf, Effizienzklasse, Baujahr und wesentliche Energieträger. Für ältere Ausweise gilt nach der Übergangsregel die bisherige Liste weiter. Wer 2027 mit einem Ausweis von 2020 inseriert, nennt also weiter den Endenergiewert.' },
    ],
    body: (H) => `<h2>Stand des Gesetzgebungsverfahrens</h2>
<p>Das ${H.src('bgbl226', 'Gesetz zur Änderung des Gebäudeenergiegesetzes')} vom 23. Juli 2026 ist im Bundesgesetzblatt verkündet (${H.P.recht.bgbl}). Nach seinem Artikel 9 tritt Artikel 1 am Tag nach der Verkündung in Kraft, also am 29. Juli 2026, Artikel 2 am 1. Januar 2027, Artikel 3 am 1. Januar 2028 und Artikel 4 am 1. Januar 2030. Die ${H.src('gmodg', 'konsolidierte Fassung')} auf gesetze-im-internet.de enthält bislang Artikel 1; die Fassung ab 2027 ergibt sich aus dem Gesetzblatt.</p>
<h2>Die Änderungen am Energieausweis</h2>
${H.table(['Thema', 'bis 31.12.2026', 'ab 1.1.2027'], [
  ['Form', 'Papier oder PDF', 'digital, maschinenlesbar; Papier auf Wunsch'],
  ['Bedarfsausweis Pflicht', `Wohngebäude unter ${H.P.recht.we_bedarf_unter} Wohnungen, Bauantrag vor 1.11.1977`, 'Gebäude, die nicht ausschließlich dem Wohnen dienen'],
  ['Verbrauchszeitraum', `${H.P.recht.verbrauch_monate_2026} Monate`, `${H.P.recht.verbrauch_jahre_2027} Jahre`],
  ['Warmwasser-Pauschale', `${H.num(H.P.recht.ww_pauschal_2026)} kWh/(m²·a)`, `${H.num(H.P.recht.ww_pauschal_2027)} kWh/(m²·a)`],
  ['Kleines Gebäude', `bis ${H.num(H.P.recht.klein_m2)} m²`, `unter ${H.num(H.P.recht.klein_m2)} m²`],
  ['Baudenkmal', 'befreit', 'nicht befreit'],
  ['Mietvertragsverlängerung', 'kein Anlass', 'Anlass'],
  ['Begehung oder Fotos', 'Pflicht', 'bleibt Pflicht'],
  ['Beratungsgespräch beim Verkauf', 'Pflicht des Käufers, wenn kostenlos angeboten', 'entfällt'],
  ['Gültigkeit', `${H.P.recht.gueltigkeit_jahre} Jahre`, `${H.P.recht.gueltigkeit_jahre} Jahre`],
], 'Energieausweis nach altem und neuem Recht', ['l', 'l', 'l'])}
<h2>Was gleich bleibt</h2>
<p>Die ${H.P.recht.gueltigkeit_jahre}-jährige Gültigkeit nach ${H.src('gmodg79', '§ 79 Abs. 3')} bleibt. Die Klassengrenzen für Wohngebäude in ${H.src('anlage10', 'Anlage 10')} bleiben. Der Bußgeldrahmen bleibt bei ${H.eur(H.P.recht.bussgeld_ausweis)}. Neu ist eine eigene Skala für Nichtwohngebäude.</p>
<h2>Wer jetzt handeln sollte</h2>
<p>Eigentümer kleiner Häuser mit Bauantrag vor November 1977, die erst 2027 verkaufen oder vermieten, können auf den Verbrauchsausweis warten; das prüft ${H.a('verbrauchsausweis-oder-bedarfsausweis', 'der Rechner zum Ausweistyp')}. Eigentümer eines Denkmals, die 2027 verkaufen, sollten den Ausweis rechtzeitig bestellen. Vermieter, die 2027 Verträge verlängern, brauchen einen gültigen Ausweis; Einzelheiten unter ${H.a('energieausweis-pflicht', 'Energieausweis-Pflicht')}. Die neuen Angaben im Inserat nach ${H.src('gmodg87', '§ 87')} zeigt ${H.a('energieausweis-hausverkauf', 'die Seite zum Hausverkauf')}. Die Datenregeln für Aussteller stehen in ${H.src('gmodg83', '§ 83')}, die Regeln zum Verbrauch in ${H.src('gmodg82', '§ 82')}, die Anlässe in ${H.src('gmodg80', '§ 80')}.</p>`,
  },
  en: {
    slug: 'energy-certificate-2027',
    nav: 'New in 2027',
    card: 'What the Building Modernisation Act changes for energy certificates on 1 January 2027.',
    title: 'Energy certificate 2027: what the GModG really changes',
    description: 'Energy certificate from 2027 under the GModG: digital, no compulsory demand type for old homes, two years of data, listed buildings in scope. Published.',
    h1: 'Energy certificate 2027: what changes',
    intro: 'Enter when your certificate was or will be issued and how the building is used. The tool shows whether the rules up to end-2026 or the new rules from 2027 apply, and what follows.',
    resume: (H) => `The Building Modernisation Act is no longer a draft. The act amending the Buildings Energy Act of 23 July 2026 was published in the Federal Law Gazette on 28 July 2026 (${H.P.recht.bgbl}). Article 1 has applied since 29 July 2026 and renames the GEG as the GModG. Article 2, which recasts the energy certificate rules, applies from 1 January 2027. The main changes: the certificate is issued in a digital, machine-readable format, with paper on request. Purely residential buildings may use a consumption certificate regardless of their age; the demand certificate remains mandatory for buildings not used solely for housing. Instead of ${H.P.recht.verbrauch_monate_2026} months, ${H.P.recht.verbrauch_jahre_2027} years of consumption data are enough. Listed buildings lose their exemption, and lease extensions become a trigger. A site visit or photographs remain mandatory for issuers. Validity stays at ${H.P.recht.gueltigkeit_jahre} years, and old certificates remain valid.`,
    faqs: (H) => [
      { q: 'Has the act definitely been passed?', a: `Yes. It has been signed and published in the Federal Law Gazette (${H.P.recht.bgbl}). It is therefore law in force with fixed commencement dates. Many guides that reported on a draft in spring 2026 are outdated on this point. Only the published text is authoritative.` },
      { q: 'Should I quickly get a certificate before 2027?', a: 'Only if you need it before 2027. Anyone selling or letting in 2026 needs a certificate under the old rules. Anyone acting only in 2027 can wait and may benefit from the cheaper consumption certificate. A certificate issued as a precaution in 2026 still remains valid for the full ten years.' },
      { q: 'What does the digital certificate look like?', a: 'The law requires a machine-readable digital format, with a paper version on request. The technical format is set by federal specifications. For you, the main change is that you receive the certificate as a file and can pass it on to prospective buyers or tenants.' },
      { q: 'What changes in property adverts?', a: 'For certificates issued from 2027, the list is: type of certificate, issue date, annual primary energy demand, efficiency class, year of construction and main fuels. For older certificates the transitional rule keeps the former list. Advertising in 2027 with a certificate from 2020 therefore still means stating the final energy value.' },
    ],
    body: (H) => `<h2>Status of the legislation</h2>
<p>The ${H.src('bgbl226', 'act amending the Buildings Energy Act')} of 23 July 2026 is published in the Federal Law Gazette (${H.P.recht.bgbl}). Under its Article 9, Article 1 enters into force on the day after publication, 29 July 2026; Article 2 on 1 January 2027; Article 3 on 1 January 2028; and Article 4 on 1 January 2030. The ${H.src('gmodg', 'consolidated version')} on gesetze-im-internet.de so far contains Article 1; the version from 2027 follows from the Gazette.</p>
<h2>The changes to the certificate</h2>
${H.table(['Topic', 'to 31 Dec 2026', 'from 1 Jan 2027'], [
  ['Format', 'paper or PDF', 'digital, machine-readable; paper on request'],
  ['Demand certificate required', `residential, under ${H.P.recht.we_bedarf_unter} homes, application before 1 Nov 1977`, 'buildings not used solely for housing'],
  ['Consumption period', `${H.P.recht.verbrauch_monate_2026} months`, `${H.P.recht.verbrauch_jahre_2027} years`],
  ['Hot water flat rate', `${H.num(H.P.recht.ww_pauschal_2026)} kWh/(m²·a)`, `${H.num(H.P.recht.ww_pauschal_2027)} kWh/(m²·a)`],
  ['Small building', `up to ${H.num(H.P.recht.klein_m2)} m²`, `under ${H.num(H.P.recht.klein_m2)} m²`],
  ['Listed building', 'exempt', 'not exempt'],
  ['Lease extension', 'no trigger', 'trigger'],
  ['Site visit or photos', 'required', 'still required'],
  ['Advisory talk on sale', 'buyer’s duty if offered free', 'removed'],
  ['Validity', `${H.P.recht.gueltigkeit_jahre} years`, `${H.P.recht.gueltigkeit_jahre} years`],
], 'Energy certificate under the old and new rules', ['l', 'l', 'l'])}
<h2>What stays the same</h2>
<p>The ${H.P.recht.gueltigkeit_jahre}-year validity under ${H.src('gmodg79', 'section 79(3)')} stays. The class bounds for residential buildings in ${H.src('anlage10', 'annex 10')} stay. Fines remain capped at €${H.num(H.P.recht.bussgeld_ausweis)}. New is a separate scale for non-residential buildings.</p>
<h2>Who should act now</h2>
<p>Owners of small houses with a planning application before November 1977 who will sell or let only in 2027 can wait for the consumption certificate; check with ${H.a('verbrauchsausweis-oder-bedarfsausweis', 'the certificate type tool')}. Owners of a listed building selling in 2027 should order the certificate in good time. Landlords extending leases in 2027 need a valid certificate; details under ${H.a('energieausweis-pflicht', 'certificate duty')}. The new advert details under ${H.src('gmodg87', 'section 87')} are shown on ${H.a('energieausweis-hausverkauf', 'the house sale page')}. The data rules for issuers are in ${H.src('gmodg83', 'section 83')}, the consumption rules in ${H.src('gmodg82', 'section 82')}, the triggers in ${H.src('gmodg80', 'section 80')}.</p>`,
  },
});
