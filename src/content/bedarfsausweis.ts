import { defineGuide, type Helpers } from '../lib/guide-types';

const bsp = (H: Helpers) => {
  const V = H.P.exemple.valeurs;
  const k = H.M.verbrauchKennwert({ kwh: V.verbrauch, wohnflaeche: V.wohnflaeche, keller: false, we: V.we, wwDezentral: false, neu: false });
  return { V, k, abw: k.kennwert / V.kennwert - 1 };
};

export default defineGuide({
  id: 'bedarfsausweis',
  group: 'ausweis',
  order: 6,
  mini: 'bedarf',
  tool: 'mini',
  miniHref: 'energieeffizienzklasse-haus',
  related: ['verbrauchsausweis-oder-bedarfsausweis', 'energieeffizienzklasse-haus', 'sanierungsfahrplan'],
  sources: ['gmodg81', 'gmodg82', 'anlage10', 'adac'],
  de: {
    slug: 'bedarfsausweis',
    nav: 'Bedarfsausweis',
    card: 'Warum Ihr Verbrauch vom Bedarf im Ausweis abweicht und wann das ein Warnsignal ist.',
    title: 'Bedarfsausweis: warum Ihr Verbrauch vom Ausweis abweicht',
    description: 'Bedarfsausweis verstehen: Endenergiebedarf nach Norm gegen Ihren tatsächlichen Verbrauch. Typische Abweichungen, Ursachen, Bedeutung für Kauf und Sanierung.',
    h1: 'Bedarfsausweis: Bedarf gegen Ihren Verbrauch',
    intro: 'Geben Sie den Endenergiebedarf aus dem Bedarfsausweis, Ihren Jahresverbrauch und die Wohnfläche ein. Der Rechner zeigt, wie weit beide auseinanderliegen und in welche Klasse jeder Wert fällt.',
    resume: (H) => {
      const b = bsp(H);
      return `Ein Bedarfsausweis rechnet, wie viel Energie ein Gebäude unter Normbedingungen braucht: festes Klima, feste Raumtemperatur, übliche Nutzung. Grundlage sind die Bauteile, also Wände, Dach, Fenster und Keller, und die Anlagentechnik. Der tatsächliche Verbrauch weicht davon fast immer ab, oft deutlich. <!--ex-->In unserem Beispielhaus steht im Ausweis ein Bedarf von ${H.num(b.V.kennwert)} kWh/(m²·a); aus dem Verbrauch von ${H.num(b.V.verbrauch)} kWh im Jahr ergibt sich ein Wert von ${H.num(b.k.kennwert)}, also ${H.pct(Math.abs(b.abw), 0)} ${b.abw < 0 ? 'weniger' : 'mehr'}.<!--/ex--> Gerade in unsanierten Altbauten verbrauchen die Bewohner meist weniger als berechnet, weil sie nicht alle Räume gleich warm halten. In sanierten Häusern ist es oft umgekehrt. Für Käufer ist der Bedarf der bessere Vergleichsmaßstab, für die eigene Heizkostenplanung der Verbrauch. Beide Werte führen zur Effizienzklasse nach Anlage 10, und beide gehören in die Entscheidung, ob und wo sich eine Sanierung lohnt.`;
    },
    faqs: (H) => [
      { q: 'Warum verbrauche ich weniger als im Bedarfsausweis steht?', a: 'Die Norm nimmt an, dass alle Räume dauerhaft beheizt werden und das Klima einem Durchschnittsjahr entspricht. Wer Schlafzimmer kühl lässt, sparsam lüftet oder tagsüber außer Haus ist, verbraucht weniger. In schlecht gedämmten Häusern ist dieser Effekt besonders groß, weil die Bewohner dort stärker auf die Kosten achten.' },
      { q: 'Ist eine große Abweichung ein Zeichen für einen falschen Ausweis?', a: 'Nicht unbedingt. Abweichungen um ein Viertel oder ein Drittel sind bei Altbauten häufig. Prüfen Sie aber, ob die Wohnfläche, das Baujahr der Heizung und die Dämmung im Ausweis stimmen. Ist dort etwas falsch erfasst, kann der Aussteller den Ausweis berichtigen.' },
      { q: 'Welcher Wert entscheidet über die Klasse?', a: 'Beim Bedarfsausweis der berechnete Endenergiebedarf, beim Verbrauchsausweis der Endenergieverbrauch. Beide werden in Kilowattstunden je Quadratmeter und Jahr angegeben und nach derselben Skala von A+ bis H eingeordnet. Ein Haus kann deshalb je nach Ausweistyp in unterschiedlichen Klassen landen, ohne dass einer der Ausweise falsch wäre.' },
      { q: 'Brauche ich den Bedarfsausweis für die Förderung?', a: 'Nein. Für den BAFA-Zuschuss braucht es eine technische Projektbeschreibung, für Boni einen Sanierungsfahrplan. Der Bedarfsausweis ist aber eine gute Grundlage, weil der Aussteller die Bauteile bereits aufgenommen hat; viele Energieberater bauen den Fahrplan darauf auf und übernehmen dafür die bereits erfassten Daten der Bauteile.' },
    ],
    body: (H) => {
      const b = bsp(H);
      return `<h2>Was der Bedarfsausweis rechnet</h2>
<p>Der ${H.src('gmodg81', 'Energiebedarfsausweis')} beruht auf einer Berechnung nach den technischen Regeln des Gesetzes. Der Aussteller erfasst die Flächen und Dämmwerte aller Bauteile, die Heizung, die Warmwasserbereitung und die Lüftung. Heraus kommen der Endenergiebedarf, also die Energie, die geliefert werden muss, und der Primärenergiebedarf, der auch die Vorkette des Energieträgers einbezieht. Die Klasse folgt aus dem Endenergiebedarf nach ${H.src('anlage10', 'Anlage 10')}.</p>
<h2>Was der Verbrauch dagegen zeigt</h2>
<p>Der ${H.src('gmodg82', 'Verbrauchsausweis')} rechnet die tatsächlich bezogene Energie auf die Nutzfläche um und bereinigt sie um das Wetter. Ist nur die Wohnfläche bekannt, nimmt das Gesetz das ${H.num(H.P.recht.nf_faktor_sonst, 1)}-fache an, bei bis zu ${H.P.recht.nf_keller_we_max} Wohnungen mit beheiztem Keller das ${H.num(H.P.recht.nf_faktor_keller, 2)}-fache. Unser Rechner nutzt dieselbe Umrechnung, ohne Wetterbereinigung.</p>
${H.table(['', 'Wert', 'Klasse'], [
  ['Bedarf laut Ausweis', `${H.num(b.V.kennwert)} kWh/(m²·a)`, H.M.klasse(b.V.kennwert).klasse],
  ['Verbrauch der Bewohner', `${H.num(b.k.kennwert)} kWh/(m²·a)`, H.M.klasse(b.k.kennwert).klasse],
], 'Beispielhaus: Bedarf und Verbrauch', ['l', 'r', 'l'])}
<h2>Wie Sie die Abweichung lesen</h2>
<p>Liegt Ihr Verbrauch deutlich unter dem Bedarf, heizen Sie sparsamer als die Norm. Das ist kein Grund zur Entwarnung beim Verkauf: ein Käufer mit anderen Gewohnheiten wird eher den Bedarf erreichen. Liegt der Verbrauch über dem Bedarf, kann das an hohen Raumtemperaturen, an einer schlecht eingestellten Heizung oder an Mängeln liegen, die der Ausweis nicht erfasst hat, etwa undichten Fenstern. Dann lohnt ein Gespräch mit einem Energieberater.</p>
<h2>Bedarfsausweis als Grundlage der Sanierung</h2>
<p>Weil der Bedarfsausweis jedes Bauteil erfasst, zeigt er, wo die Verluste entstehen. Ein Energieberater kann darauf einen ${H.a('sanierungsfahrplan', 'Sanierungsfahrplan')} aufbauen, der mit Förderbonus belohnt wird. Wann der Bedarfsausweis Pflicht ist, prüft ${H.a('verbrauchsausweis-oder-bedarfsausweis', 'der Rechner zum Ausweistyp')}; die Klasse aus Ihrem Verbrauch schätzt ${H.a('energieeffizienzklasse-haus', 'der Klassen-Rechner')}. Den Preis nennt der ${H.src('adac', 'ADAC')} mit ${H.eur(H.P.preise.bedarf_efh[0])} bis ${H.eur(H.P.preise.bedarf_efh[1])} für ein Einfamilienhaus.</p>`;
    },
  },
  en: {
    slug: 'demand-certificate',
    nav: 'Demand type',
    card: 'Why your actual use differs from the demand on the certificate and when that is a red flag.',
    title: 'Demand certificate: why your actual use differs from it',
    description: 'Understanding a German demand certificate: standardised final energy demand versus your real consumption. Typical gaps, their causes, what it means for buyers.',
    h1: 'Demand certificate: demand versus your use',
    intro: 'Enter the final energy demand from the certificate, your annual use and the living area. The tool shows how far apart they are and which class each value falls into.',
    resume: (H) => {
      const b = bsp(H);
      return `A demand certificate (Bedarfsausweis) calculates how much energy a building needs under standard conditions: fixed climate, fixed room temperature, typical use. It is based on the building parts, meaning walls, roof, windows and basement, and on the building services. Actual consumption almost always differs, often markedly. <!--ex-->In our example house the certificate shows a demand of ${H.num(b.V.kennwert)} kWh/(m²·a); a consumption of ${H.num(b.V.verbrauch)} kWh a year gives a value of ${H.num(b.k.kennwert)}, which is ${H.pct(Math.abs(b.abw), 0)} ${b.abw < 0 ? 'less' : 'more'}.<!--/ex--> In unrenovated older houses occupants usually use less than calculated, because they do not keep every room equally warm. In renovated houses it is often the other way round. For buyers, demand is the better yardstick; for your own heating budget, consumption is. Both values lead to the efficiency class under annex 10.`;
    },
    faqs: (H) => [
      { q: 'Why do I use less than the demand certificate says?', a: 'The standard assumes all rooms are heated permanently and the climate matches an average year. People who keep bedrooms cool, ventilate sparingly or are out during the day use less. In poorly insulated houses the effect is particularly large, because occupants there watch their costs more closely.' },
      { q: 'Is a large gap a sign of a wrong certificate?', a: 'Not necessarily. Gaps of a quarter or a third are common in older buildings. Do check whether the living area, the age of the heating and the insulation are correct on the certificate. If something was recorded wrongly, the issuer can correct the certificate.' },
      { q: 'Which value decides the class?', a: 'For a demand certificate, the calculated final energy demand; for a consumption certificate, final energy consumption. Both are stated in kilowatt hours per square metre and year and placed on the same A+ to H scale. A house can therefore land in different classes depending on the certificate type.' },
      { q: 'Do I need the demand certificate for grants?', a: 'No. The BAFA grant requires a technical project description, and bonuses require a renovation roadmap. A demand certificate is still a good starting point, because the issuer has already surveyed the building parts; many energy advisers build the roadmap on it.' },
    ],
    body: (H) => {
      const b = bsp(H);
      return `<h2>What the demand certificate calculates</h2>
<p>The ${H.src('gmodg81', 'energy demand certificate')} is based on a calculation under the technical rules of the act. The issuer records the areas and insulation values of all building parts, the heating, hot water and ventilation. The result is final energy demand, the energy that has to be delivered, and primary energy demand, which also includes the upstream chain of the fuel. The class follows from final energy demand under ${H.src('anlage10', 'annex 10')}.</p>
<h2>What consumption shows instead</h2>
<p>The ${H.src('gmodg82', 'consumption certificate')} converts the energy actually purchased to the usable floor area and adjusts it for weather. If only the living area is known, the law assumes ${H.num(H.P.recht.nf_faktor_sonst, 1)} times that area, or ${H.num(H.P.recht.nf_faktor_keller, 2)} times for up to ${H.P.recht.nf_keller_we_max} homes with a heated cellar. Our tool uses the same conversion, without weather adjustment.</p>
${H.table(['', 'Value', 'Class'], [
  ['Demand on the certificate', `${H.num(b.V.kennwert)} kWh/(m²·a)`, H.M.klasse(b.V.kennwert).klasse],
  ['Occupants’ consumption', `${H.num(b.k.kennwert)} kWh/(m²·a)`, H.M.klasse(b.k.kennwert).klasse],
], 'Example house: demand and consumption', ['l', 'r', 'l'])}
<h2>How to read the gap</h2>
<p>If your consumption is well below demand, you heat more sparingly than the standard. That is no all-clear when selling: a buyer with different habits will more likely reach the demand figure. If consumption is above demand, high room temperatures, a badly adjusted heating system or defects the certificate missed, such as leaky windows, may be the cause. A talk with an energy adviser is then worthwhile.</p>
<h2>The demand certificate as a basis for renovation</h2>
<p>Because the demand certificate covers every building part, it shows where the losses arise. An energy adviser can build a ${H.a('sanierungsfahrplan', 'renovation roadmap')} on it, which is rewarded with a grant bonus. When the demand certificate is mandatory is checked by ${H.a('verbrauchsausweis-oder-bedarfsausweis', 'the certificate type tool')}; the class from your consumption is estimated by ${H.a('energieeffizienzklasse-haus', 'the class tool')}. ${H.src('adac', 'ADAC')} puts the price at €${H.num(H.P.preise.bedarf_efh[0])} to €${H.num(H.P.preise.bedarf_efh[1])} for a house.</p>`;
    },
  },
});
