import { defineGuide, type Helpers } from '../lib/guide-types';

const tab = (H: Helpers) => {
  const de = H.lang === 'de';
  return H.table(de ? ['Klasse', 'bis kWh/(m²·a)'] : ['Class', 'up to kWh/(m²·a)'], H.P.klassen.map((k, i) => [k.k, k.bis === null ? (de ? `über ${H.num(H.P.klassen[i - 1].bis as number)}` : `over ${H.num(H.P.klassen[i - 1].bis as number)}`) : H.num(k.bis)]), de ? 'Anlage 10 GModG, Wohngebäude' : 'Annex 10 GModG, residential buildings', ['l', 'r']);
};
const bsp = (H: Helpers) => {
  const V = H.P.exemple.valeurs;
  const k = H.M.verbrauchKennwert({ kwh: V.verbrauch, wohnflaeche: V.wohnflaeche, keller: false, we: V.we, wwDezentral: false, neu: false });
  return { V, k, c: H.M.klasse(k.kennwert) };
};

export default defineGuide({
  id: 'energieeffizienzklasse-haus',
  group: 'ausweis',
  order: 2,
  mini: 'klasse',
  tool: 'mini',
  miniHref: 'bedarfsausweis',
  related: ['bedarfsausweis', 'verbrauchsausweis-erstellen', 'bafa-foerderung'],
  sources: ['anlage10', 'gmodg86', 'gmodg82', 'bgbl226'],
  de: {
    slug: 'energieeffizienzklasse-haus',
    nav: 'Effizienzklasse',
    card: 'Welche Klasse von A+ bis H Ihr Haus nach seinem Verbrauch hat und was zur nächsten fehlt.',
    title: 'Energieeffizienzklasse Haus: A+ bis H aus Ihrem Verbrauch',
    description: 'Energieeffizienzklasse Ihres Hauses schätzen: Grenzen A+ bis H nach Anlage 10 GModG, Umrechnung auf die Nutzfläche, Warmwasser-Pauschale. Mit Tabelle.',
    h1: 'Welche Energieeffizienzklasse hat Ihr Haus?',
    intro: 'Die Energieeffizienzklasse für Ihr Haus: geben Sie Ihren Jahresverbrauch für Heizung und Warmwasser und die Wohnfläche ein. Der Rechner schätzt die Klasse nach Anlage 10 und zeigt, wie viel bis zur nächstbesseren fehlt.',
    resume: (H) => {
      const b = bsp(H);
      return `Die Energieeffizienzklasse eines Wohngebäudes ergibt sich aus der Endenergie je Quadratmeter Nutzfläche und Jahr. Die Grenzen stehen in Anlage 10 des Gebäudemodernisierungsgesetzes: A+ bis ${H.num(H.P.klassen[0].bis as number)} kWh, A bis ${H.num(H.P.klassen[1].bis as number)}, und so weiter bis H über ${H.num(H.P.klassen[7].bis as number)} kWh. Diese Grenzen gelten auch ab 2027 unverändert. Im Verbrauchsausweis wird der Verbrauch durch die Nutzfläche geteilt; kennt man nur die Wohnfläche, rechnet das Gesetz pauschal mit dem ${H.num(H.P.recht.nf_faktor_sonst, 1)}-fachen. <!--ex-->Unser Beispielhaus mit ${H.num(b.V.verbrauch)} kWh im Jahr und ${H.num(b.V.wohnflaeche)} m² Wohnfläche kommt so auf ${H.num(b.k.kennwert)} kWh/(m²·a), Klasse ${b.c.klasse}.<!--/ex--> Die Klasse ist eine Pflichtangabe in Immobilienanzeigen. Sie löst keine Sanierungspflicht aus, beeinflusst aber Kaufpreis und Mietinteresse. Wer wissen will, wo sein Haus steht, braucht dafür keinen Aussteller: die Heizkostenabrechnung und die Wohnfläche genügen für eine erste Schätzung. Für Verkauf und Vermietung zählt allerdings allein der Wert im gültigen Ausweis, nicht die eigene Rechnung.`;
    },
    faqs: (H) => [
      { q: 'Wie genau ist die Schätzung aus meinem Verbrauch?', a: 'Sie kommt dem Verbrauchsausweis nahe, ist aber nicht identisch. Der Aussteller bereinigt den Verbrauch um das Wetter der Abrechnungsjahre und berücksichtigt Leerstand. In einem kalten Jahr liegt Ihr Rohwert höher, in einem milden niedriger. Eine Klasse Unterschied ist an der Grenze deshalb möglich.' },
      { q: 'Warum zählt die Nutzfläche statt der Wohnfläche?', a: 'Das Gesetz rechnet mit der Gebäudenutzfläche, die auch Treppenhaus, Flure und beheizte Nebenräume umfasst. Sie ist größer als die Wohnfläche. Deshalb setzt das Gesetz ohne genaue Angaben einen Zuschlag an. Wer mit der Wohnfläche rechnet, käme auf einen zu hohen Kennwert und eine zu schlechte Klasse.' },
      { q: 'Gibt es eine Pflicht, ab Klasse G oder H zu sanieren?', a: 'Nein. Für Wohngebäude gibt es keine gesetzliche Pflicht, eine bestimmte Klasse zu erreichen. Es gelten nur einzelne Nachrüstpflichten, etwa für die oberste Geschossdecke. Für Häuser, die zu den energetisch schlechtesten gehören, ist mit Sanierungsfahrplan ein zusätzlicher Förderbonus für Dämmung angekündigt; beantragen lässt er sich noch nicht.' },
      { q: 'Welche Klasse gilt für Gewerbegebäude?', a: 'Bis Ende 2026 haben Nichtwohngebäude im Ausweis keine Klasse von A+ bis H. Ab 2027 führt das neue Recht für sie eine eigene Skala von A bis G ein, die nicht in Kilowattstunden, sondern im Verhältnis zu einem Referenzgebäude bemessen wird.' },
    ],
    body: (H) => {
      const b = bsp(H);
      return `<h2>Die Energieeffizienzklasse im Haus: die Grenzen</h2>
<p>Die Skala steht in ${H.src('anlage10', 'Anlage 10 GModG')}; ${H.src('gmodg86', '§ 86')} schreibt vor, dass Wohngebäude im Ausweis einer Klasse zugeordnet werden. Maßgeblich ist der Endenergiekennwert, also die Energie, die ins Haus geliefert wird, nicht der Primärenergiebedarf.</p>
${tab(H)}
<h2>So rechnet der Klassen-Rechner</h2>
<p>Ihr Jahresverbrauch wird durch die geschätzte Nutzfläche geteilt. Nach ${H.src('gmodg82', '§ 82 Abs. 2 GModG')} ist das das ${H.num(H.P.recht.nf_faktor_sonst, 1)}-fache der Wohnfläche, bei Häusern mit bis zu ${H.P.recht.nf_keller_we_max} Wohnungen und beheiztem Keller das ${H.num(H.P.recht.nf_faktor_keller, 2)}-fache. Wird Warmwasser dezentral erzeugt, kommt eine Pauschale hinzu: bis Ende 2026 ${H.num(H.P.recht.ww_pauschal_2026)} kWh/(m²·a), nach dem ${H.src('bgbl226', 'Änderungsgesetz')} ab 2027 ${H.num(H.P.recht.ww_pauschal_2027)}.</p>
<p>Im Beispiel: ${H.num(b.V.verbrauch)} kWh geteilt durch ${H.num(b.k.nf)} m² ergeben ${H.num(b.k.kennwert)} kWh/(m²·a), Klasse ${b.c.klasse}. Bis zur Klasse ${b.c.besser} fehlen ${H.num(b.c.bisBesser)} kWh je Quadratmeter.</p>
<h2>Was eine bessere Klasse bringt</h2>
<p>Eine Klasse höher heißt weniger Heizkosten und ein besseres Bild im Inserat. Der Weg dorthin führt fast immer über die Gebäudehülle: Dämmung von Fassade, Dach und Kellerdecke, neue Fenster. Für diese Maßnahmen zahlt das BAFA einen Zuschuss; was Ihnen zusteht, rechnet ${H.a('bafa-foerderung', 'der BAFA-Rechner')}. Wie Ihr Verbrauch zum Bedarf im Ausweis steht, zeigt ${H.a('bedarfsausweis', 'der Vergleich Bedarf gegen Verbrauch')}; welche Abrechnungen ein Verbrauchsausweis braucht, ${H.a('verbrauchsausweis-erstellen', 'die Seite zum Verbrauchsausweis')}.</p>`;
    },
  },
  en: {
    slug: 'energy-efficiency-class',
    nav: 'Efficiency class',
    card: 'Which class from A+ to H your home has based on its consumption, and what the next one takes.',
    title: 'Energy efficiency class of a house: A+ to H from your use',
    description: 'Estimate your German home’s energy efficiency class: A+ to H bounds under annex 10 GModG, living to usable floor area, hot water flat rate. With table.',
    h1: 'What energy efficiency class does your house have?',
    intro: 'To estimate the energy efficiency class of your house, enter your annual consumption for heating and hot water and the living area. The tool estimates the class under annex 10 and shows how far you are from the next better one.',
    resume: (H) => {
      const b = bsp(H);
      return `The efficiency class of a residential building follows from final energy per square metre of usable floor area per year. The bounds are in annex 10 of the Building Modernisation Act: A+ up to ${H.num(H.P.klassen[0].bis as number)} kWh, A up to ${H.num(H.P.klassen[1].bis as number)}, and so on to H above ${H.num(H.P.klassen[7].bis as number)} kWh. These bounds remain unchanged from 2027. In a consumption certificate, consumption is divided by the usable floor area; if only the living area is known, the law uses ${H.num(H.P.recht.nf_faktor_sonst, 1)} times that area. <!--ex-->Our example house with ${H.num(b.V.verbrauch)} kWh a year and ${H.num(b.V.wohnflaeche)} m² of living area thus reaches ${H.num(b.k.kennwert)} kWh/(m²·a), class ${b.c.klasse}.<!--/ex--> The class is a mandatory detail in property adverts. It triggers no duty to renovate, but it affects the sale price and interest from tenants.`;
    },
    faqs: (H) => [
      { q: 'How accurate is the estimate from my consumption?', a: 'It is close to a consumption certificate but not identical. The issuer adjusts consumption for the weather of the billing years and takes vacancy into account. In a cold year your raw value is higher, in a mild one lower. A one-class difference near a boundary is therefore possible.' },
      { q: 'Why usable floor area instead of living area?', a: 'The law uses the building’s usable floor area, which also includes the stairwell, hallways and heated ancillary rooms. It is larger than the living area, which is why the law applies a surcharge when exact figures are missing. Using the living area would give too high a value and too poor a class.' },
      { q: 'Must I renovate if my house is class G or H?', a: 'No. Residential buildings have no legal duty to reach a particular class. Only individual retrofit duties apply, for example for the top-floor ceiling. For houses among the worst performers with a renovation roadmap, an additional insulation grant bonus is announced; it cannot be applied for yet.' },
      { q: 'Which class applies to commercial buildings?', a: 'Until end-2026, non-residential buildings have no A+ to H class on the certificate. From 2027 the new rules introduce a separate A to G scale for them, measured not in kilowatt hours but as a ratio to a reference building.' },
    ],
    body: (H) => {
      const b = bsp(H);
      return `<h2>Energy efficiency class bounds for a house</h2>
<p>The scale is in ${H.src('anlage10', 'annex 10 GModG')}; ${H.src('gmodg86', 'section 86')} requires residential buildings to be assigned a class on the certificate. What counts is the final energy value, the energy delivered to the house, not primary energy demand.</p>
${tab(H)}
<h2>How the class tool calculates</h2>
<p>Your annual consumption is divided by the estimated usable floor area. Under ${H.src('gmodg82', 'section 82(2) GModG')} this is ${H.num(H.P.recht.nf_faktor_sonst, 1)} times the living area, or ${H.num(H.P.recht.nf_faktor_keller, 2)} times for houses with up to ${H.P.recht.nf_keller_we_max} homes and a heated cellar. If hot water is produced locally, a flat rate is added: ${H.num(H.P.recht.ww_pauschal_2026)} kWh/(m²·a) until end-2026 and ${H.num(H.P.recht.ww_pauschal_2027)} from 2027 under the ${H.src('bgbl226', 'amending act')}.</p>
<p>In the example: ${H.num(b.V.verbrauch)} kWh divided by ${H.num(b.k.nf)} m² gives ${H.num(b.k.kennwert)} kWh/(m²·a), class ${b.c.klasse}. Reaching class ${b.c.besser} takes ${H.num(b.c.bisBesser)} kWh less per square metre.</p>
<h2>What a better class brings</h2>
<p>One class up means lower heating bills and a better impression in adverts. The route almost always runs through the building envelope: insulating the façade, roof and basement ceiling, and new windows. BAFA pays a grant for these measures; what you are entitled to is worked out by ${H.a('bafa-foerderung', 'the BAFA tool')}. How your use compares with the demand on the certificate is shown by ${H.a('bedarfsausweis', 'the demand versus use comparison')}; which bills a consumption certificate needs, by ${H.a('verbrauchsausweis-erstellen', 'the consumption certificate page')}.</p>`;
    },
  },
});
