import { defineGuide } from '../lib/guide-types';

export default defineGuide({
  id: 'verbrauchsausweis-oder-bedarfsausweis',
  group: 'ausweis',
  order: 1,
  mini: 'art',
  tool: 'mini',
  miniHref: 'energieausweis-kosten',
  related: ['bedarfsausweis', 'verbrauchsausweis-erstellen', 'energieausweis-kosten', 'energieausweis-2027'],
  sources: ['gmodg80', 'gmodg81', 'gmodg82', 'bgbl226', 'vzKosten'],
  de: {
    slug: 'verbrauchsausweis-oder-bedarfsausweis',
    nav: 'Welcher Ausweis?',
    card: 'Welcher Ausweistyp für Ihr Haus zulässig ist, bis Ende 2026 und ab 2027.',
    title: 'Verbrauchsausweis oder Bedarfsausweis: was ist zulässig?',
    description: 'Verbrauchsausweis oder Bedarfsausweis? Die Regel bis Ende 2026 (Baujahr 1977, weniger als fünf Wohnungen) und die neue Regel ab 2027. Prüfung in drei Fragen.',
    h1: 'Verbrauchsausweis oder Bedarfsausweis?',
    intro: 'Geben Sie Nutzung, Zahl der Wohnungen und das Datum des Bauantrags ein. Der Rechner sagt, ob Sie frei wählen dürfen oder einen Bedarfsausweis brauchen, nach altem und neuem Recht.',
    resume: (H) => `Ob ein Verbrauchsausweis genügt, regelt § 80 Abs. 3 des Gebäudemodernisierungsgesetzes. Bis zum 31. Dezember 2026 gilt: Wohngebäude mit weniger als ${H.P.recht.we_bedarf_unter} Wohnungen, deren Bauantrag vor dem 1. November 1977 gestellt wurde, brauchen einen Bedarfsausweis. Ausnahme: das Haus wurde schon beim Bau oder später auf den Stand der Wärmeschutzverordnung von 1977 gebracht. Alle anderen Gebäude dürfen wählen. Ab dem 1. Januar 2027 ändert sich die Logik: der Bedarfsausweis ist nur noch Pflicht für Gebäude, die nicht ausschließlich dem Wohnen dienen, und für Neubauten. Ein reines Wohnhaus darf dann einen Verbrauchsausweis haben, gleich welchen Baujahrs. Wohnhäuser mit Laden, Praxis oder Büro im Erdgeschoss fallen dagegen ab 2027 unter den Bedarfsausweis. Der falsche Typ zählt rechtlich wie ein fehlender Ausweis und kann ein Bußgeld auslösen.`,
    faqs: (H) => [
      { q: 'Warum ist der Verbrauchsausweis billiger?', a: 'Er braucht nur die Abrechnungen der Heizkosten und einige Gebäudedaten; der Aussteller rechnet sie auf die Fläche um und bereinigt das Wetter. Der Bedarfsausweis verlangt dagegen eine Aufnahme von Wänden, Dach, Fenstern und Heizung und eine Berechnung nach Norm. Das kostet mehr Zeit und damit mehr Honorar.' },
      { q: 'Was bedeutet »Stand der Wärmeschutzverordnung 1977«?', a: 'Das Haus erfüllt bei Wänden, Dach und Fenstern das Niveau, das die erste Wärmeschutzverordnung vorschrieb, entweder schon beim Bau oder nach einer späteren Sanierung. Den Nachweis führt ein Aussteller anhand der Bauteile. Gelingt er, darf auch ein älteres Haus bis Ende 2026 einen Verbrauchsausweis haben.' },
      { q: 'Darf ich trotz Wahlrecht einen Bedarfsausweis nehmen?', a: 'Ja, immer. Das Wahlrecht erlaubt beide Typen. Der Bedarfsausweis ist sinnvoll, wenn das Haus länger leer stand, die Bewohner sehr sparsam oder sehr großzügig heizen oder eine Sanierung ansteht. Er zeigt den Zustand des Gebäudes unabhängig vom Verhalten der Nutzer.' },
      { q: 'Gilt mein Verbrauchsausweis von 2020 für ein Haus von 1970 weiter?', a: `Nur wenn er damals zulässig war, also wenn das Haus mindestens ${H.P.recht.we_bedarf_unter} Wohnungen hat oder den Stand von 1977 erreicht. War er unzulässig, ist er für Verkauf und Vermietung untauglich. Ab 2027 dürfte ein reines Wohnhaus zwar einen Verbrauchsausweis haben, ein falsch ausgestellter alter Ausweis wird dadurch aber nicht geheilt.` },
      { q: 'Welcher Typ gilt für ein Haus mit Arztpraxis im Erdgeschoss?', a: 'Bis Ende 2026 entscheidet die Zahl der Wohnungen und das Baujahr; gemischt genutzte Häuser werden meist mit einem Ausweis für den Wohnteil und einem für den Nichtwohnteil behandelt. Ab 2027 dient das Gebäude nicht ausschließlich dem Wohnen; das neue Recht verlangt dann einen Bedarfsausweis.' },
    ],
    body: (H) => `<h2>Die Regel bis Ende 2026</h2>
<p>${H.src('gmodg80', '§ 80 Abs. 3 GModG')} in der bis Ende 2026 geltenden Fassung kennt nur einen Fall, in dem der Bedarfsausweis Pflicht ist: Wohngebäude mit weniger als ${H.P.recht.we_bedarf_unter} Wohnungen, für die der Bauantrag vor dem 1. November 1977 gestellt wurde. Die Pflicht entfällt, wenn das Haus das Anforderungsniveau der Wärmeschutzverordnung von 1977 einhält. In allen anderen Fällen wählen Sie frei.</p>
<p>Für die Prüfung brauchen Sie das Datum des Bauantrags, nicht das Jahr der Fertigstellung. Ein Haus, das 1978 bezogen wurde, kann noch unter die alte Regel fallen, wenn der Antrag im Sommer 1977 gestellt wurde. Im Zweifel hilft die Bauakte beim Bauamt.</p>
<h2>Die Regel ab dem 1. Januar 2027</h2>
<p>Das ${H.src('bgbl226', 'Änderungsgesetz')} streicht den Stichtag 1977. Nach § 80 Abs. 3 und ${H.src('gmodg82', '§ 82 Abs. 1')} in der neuen Fassung darf ein Verbrauchsausweis für Gebäude ausgestellt werden, die ausschließlich dem Wohnen dienen. Für alle anderen Bestandsgebäude, also gemischt genutzte Häuser und Nichtwohngebäude, ist der ${H.src('gmodg81', 'Bedarfsausweis')} vorgeschrieben. Neubauten bekommen weiterhin einen Bedarfsausweis.</p>
<p>Für Eigentümer eines alten Einfamilienhauses heißt das: Wer erst 2027 verkauft oder vermietet, kann den günstigeren Verbrauchsausweis nehmen. Wer 2026 verkauft, braucht noch den Bedarfsausweis. Die Unterschiede insgesamt erklärt ${H.a('energieausweis-2027', 'die Seite zum Energieausweis 2027')}.</p>
<h2>Verbrauchsausweis oder Bedarfsausweis: was ist sinnvoll, wenn Sie wählen dürfen?</h2>
<p>Der Verbrauchsausweis ist schnell und günstig, sagt aber wenig über das Haus selbst: ein Single in einem großen Haus verbraucht wenig, eine Familie mit kleinen Kindern viel. Der Bedarfsausweis ist neutral und enthält genauere Modernisierungsempfehlungen. Käufer vergleichen Häuser besser über den Bedarf. Für die Abrechnungen, die ein Verbrauchsausweis braucht, siehe ${H.a('verbrauchsausweis-erstellen', 'Verbrauchsausweis erstellen')}; Preise stehen unter ${H.a('energieausweis-kosten', 'Kosten')}. Die ${H.src('vzKosten', 'Verbraucherzentrale')} rät bei unsanierten Altbauten generell zum Bedarfsausweis.</p>`,
  },
  en: {
    slug: 'consumption-or-demand-certificate',
    nav: 'Which type?',
    card: 'Which certificate type is allowed for your building, up to end-2026 and from 2027.',
    title: 'Consumption or demand certificate: which one is allowed?',
    description: 'Consumption or demand energy certificate in Germany? The rule to end-2026 (1977 cut-off, under five homes) and the new rule from 2027. Check it in 3 questions.',
    h1: 'Consumption or demand certificate?',
    intro: 'Enter the use, number of homes and planning application date. The tool tells you whether you may choose or need a demand certificate, under the old and new rules.',
    resume: (H) => `Whether a consumption certificate (Verbrauchsausweis) is enough is governed by section 80(3) of the Building Modernisation Act. Until 31 December 2026: residential buildings with fewer than ${H.P.recht.we_bedarf_unter} homes whose planning application was filed before 1 November 1977 need a demand certificate (Bedarfsausweis). Exception: the house was built to, or later upgraded to, the 1977 Thermal Insulation Ordinance standard. All other buildings may choose. From 1 January 2027 the logic changes: the demand certificate is only required for buildings not used solely for housing, and for new builds. A purely residential house may then use a consumption certificate regardless of its age. Houses with a shop, practice or office on the ground floor, on the other hand, need a demand certificate from 2027. Legally, the wrong type counts as no certificate at all.`,
    faqs: (H) => [
      { q: 'Why is the consumption certificate cheaper?', a: 'It only needs the heating bills and some building data; the issuer converts them per square metre and adjusts for weather. The demand certificate requires a survey of walls, roof, windows and heating and a standardised calculation. That takes more time and therefore a higher fee.' },
      { q: 'What does “1977 Thermal Insulation Ordinance standard” mean?', a: 'The house meets the level for walls, roof and windows required by the first insulation ordinance, either from construction or after a later renovation. An issuer verifies this from the building parts. If so, even an older house may use a consumption certificate until end-2026.' },
      { q: 'May I choose a demand certificate even if I have a choice?', a: 'Yes, always. The choice allows both types. A demand certificate makes sense if the house stood empty, the occupants heat very sparingly or very generously, or a renovation is planned. It shows the state of the building independently of how people use it.' },
      { q: 'Is my 2020 consumption certificate for a 1970 house still usable?', a: `Only if it was lawful at the time, meaning the house has at least ${H.P.recht.we_bedarf_unter} homes or meets the 1977 standard. If not, it is unfit for sale and letting. From 2027 a purely residential house may use a consumption certificate, but that does not cure an old certificate issued wrongly.` },
      { q: 'Which type applies to a house with a doctor’s practice downstairs?', a: 'Up to end-2026, the number of homes and the application date decide; mixed-use buildings are usually treated with one certificate for the residential part and one for the non-residential part. From 2027 the building is not used solely for housing, and the new rules require a demand certificate.' },
    ],
    body: (H) => `<h2>The rule up to end-2026</h2>
<p>${H.src('gmodg80', 'Section 80(3) GModG')} as in force until end-2026 knows one case where the demand certificate is required: residential buildings with fewer than ${H.P.recht.we_bedarf_unter} homes for which the planning application was filed before 1 November 1977. The duty falls away if the house meets the requirements of the 1977 Thermal Insulation Ordinance. In every other case you choose freely.</p>
<p>The test uses the date of the planning application, not the year of completion. A house first occupied in 1978 can still fall under the old rule if the application was filed in summer 1977. In case of doubt, the building file at the local building authority helps.</p>
<h2>The rule from 1 January 2027</h2>
<p>The ${H.src('bgbl226', 'amending act')} drops the 1977 cut-off. Under section 80(3) and ${H.src('gmodg82', 'section 82(1)')} in the new version, a consumption certificate may be issued for buildings used solely for housing. For all other existing buildings, meaning mixed-use and non-residential ones, the ${H.src('gmodg81', 'demand certificate')} is required. New builds still get a demand certificate.</p>
<p>For owners of an old detached house this means: selling or letting only in 2027 allows the cheaper consumption certificate. Selling in 2026 still requires the demand certificate. All the differences are explained on ${H.a('energieausweis-2027', 'the page on the 2027 certificate')}.</p>
<h2>Consumption or demand certificate: which makes sense when you may choose?</h2>
<p>The consumption certificate is quick and cheap but says little about the house itself: a single person in a large house uses little, a family with small children a lot. The demand certificate is neutral and contains more precise renovation recommendations. Buyers compare houses better on demand. For the bills a consumption certificate needs, see ${H.a('verbrauchsausweis-erstellen', 'issuing a consumption certificate')}; prices are under ${H.a('energieausweis-kosten', 'costs')}. The ${H.src('vzKosten', 'consumer advice centre')} generally recommends the demand type for unrenovated older homes.</p>`,
  },
});
