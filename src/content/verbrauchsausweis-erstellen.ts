import { defineGuide } from '../lib/guide-types';

export default defineGuide({
  id: 'verbrauchsausweis-erstellen',
  group: 'ausweis',
  order: 5,
  mini: 'abrechnung',
  tool: 'mini',
  miniHref: 'energieeffizienzklasse-haus',
  related: ['verbrauchsausweis-oder-bedarfsausweis', 'energieeffizienzklasse-haus', 'energieausweis-online-erstellen'],
  sources: ['gmodg82', 'bgbl226', 'gmodg80'],
  de: {
    slug: 'verbrauchsausweis-erstellen',
    nav: 'Verbrauchsausweis',
    card: 'Welche Heizkostenabrechnungen Sie für einen Verbrauchsausweis brauchen, 2026 und ab 2027.',
    title: 'Verbrauchsausweis erstellen: welche Abrechnungen nötig sind',
    description: 'Verbrauchsausweis erstellen: 36 Monate Verbrauchsdaten bis Ende 2026, zwei Jahre ab 2027, letzte Abrechnung höchstens 18 Monate alt. Prüfen Sie Ihre Unterlagen.',
    h1: 'Verbrauchsausweis: reichen Ihre Abrechnungen?',
    intro: 'Geben Sie ein, wie viele zusammenhängende Monate Ihre Abrechnungen abdecken und wie lange die letzte zurückliegt. Der Rechner sagt, ob das für einen Verbrauchsausweis reicht.',
    resume: (H) => `Ein Verbrauchsausweis beruht auf dem gemessenen Energieverbrauch für Heizung und Warmwasser. Bis zum 31. Dezember 2026 verlangt § 82 Abs. 4 GModG einen Zeitraum von mindestens ${H.P.recht.verbrauch_monate_2026} zusammenhängenden Monaten, in der Regel drei Jahresabrechnungen. Ab dem 1. Januar 2027 genügen ${H.P.recht.verbrauch_jahre_2027} Jahre. In beiden Fällen muss der Zeitraum die jüngste vorliegende Abrechnungsperiode einschließen, und diese darf bei der Ausstellung höchstens ${H.P.recht.abrechnung_max_monate} Monate zurückliegen. Der Aussteller rechnet den Verbrauch auf die Nutzfläche um, bereinigt ihn um das Wetter und berücksichtigt Leerstand. Wer keine Abrechnungen hat, etwa nach einem Kauf oder bei Ölheizung ohne Belege, braucht einen Bedarfsausweis. Ob ein Verbrauchsausweis überhaupt zulässig ist, hängt bis Ende 2026 vom Baujahr und von der Zahl der Wohnungen ab, ab 2027 nur noch von der Nutzung des Gebäudes.`,
    faqs: (H) => [
      { q: 'Was gilt als Abrechnung bei einer Ölheizung?', a: 'Bei Öl oder Pellets gibt es keine Jahresabrechnung des Versorgers. Der Verbrauch wird aus Lieferscheinen und Tankständen ermittelt; dazu brauchen Sie Belege über die gekauften Mengen und möglichst Ablesungen zu Beginn und Ende des Zeitraums. Fehlen sie, lässt sich der Verbrauch nicht sauber belegen, und ein Bedarfsausweis ist die sicherere Wahl.' },
      { q: 'Wir haben das Haus erst vor einem Jahr gekauft. Geht ein Verbrauchsausweis?', a: `Nur wenn Sie die Abrechnungen des Voreigentümers bekommen. Der Zeitraum hängt am Gebäude, nicht am Eigentümer. Bis Ende 2026 brauchen Sie ${H.P.recht.verbrauch_monate_2026} Monate, ab 2027 ${H.P.recht.verbrauch_jahre_2027} Jahre. Fehlen Daten, bleibt der Bedarfsausweis, der ganz ohne Verbrauchsdaten auskommt. Fragen Sie beim Kauf deshalb gleich nach allen Abrechnungen der letzten Jahre.` },
      { q: 'Zählt Leerstand?', a: 'Ja. Stand das Haus oder eine Wohnung im Zeitraum leer, wird der Verbrauch hochgerechnet, damit der Kennwert nicht zu günstig ausfällt. Geben Sie Leerstände deshalb an. Bei großem Leerstand liefern die Daten kein belastbares Bild mehr, und ein Bedarfsausweis ist aussagekräftiger.' },
      { q: 'Was passiert mit dem Warmwasser, wenn es elektrisch erzeugt wird?', a: `Wird Warmwasser dezentral erzeugt, etwa mit Durchlauferhitzern, steckt es nicht im Heizverbrauch. Der Aussteller schlägt dann eine Pauschale auf: bis Ende 2026 ${H.num(H.P.recht.ww_pauschal_2026)} kWh je Quadratmeter Nutzfläche und Jahr, ab 2027 ${H.num(H.P.recht.ww_pauschal_2027)}. Ohne diesen Aufschlag sähe ein Haus mit elektrischem Warmwasser besser aus, als es ist.` },
    ],
    body: (H) => `<h2>Der Zeitraum: 36 Monate, ab 2027 zwei Jahre</h2>
<p>Die Regel steht in ${H.src('gmodg82', '§ 82 Abs. 4 GModG')}. Bis Ende 2026 müssen die Daten mindestens ${H.P.recht.verbrauch_monate_2026} Monate lückenlos abdecken. Das ${H.src('bgbl226', 'Änderungsgesetz')} verkürzt den Zeitraum ab dem 1. Januar 2027 auf ${H.P.recht.verbrauch_jahre_2027} Jahre. Unverändert bleibt: die jüngste Abrechnungsperiode muss enthalten sein und darf höchstens ${H.P.recht.abrechnung_max_monate} Monate alt sein.</p>
<p>Ein Beispiel: Sie haben zwei Jahresabrechnungen, die letzte endete vor acht Monaten. Bis Ende 2026 fehlt ein Jahr, ab 2027 reicht es. Wer nicht verkaufen oder vermieten muss, bevor die nächste Abrechnung kommt oder das neue Recht gilt, spart sich so den teureren Bedarfsausweis.</p>
<h2>Wie aus dem Verbrauch ein Kennwert wird</h2>
<p>Der Aussteller teilt den bereinigten Verbrauch durch die Gebäudenutzfläche. Kennt er nur die Wohnfläche, nimmt das Gesetz pauschal das ${H.num(H.P.recht.nf_faktor_sonst, 1)}-fache an, bei Häusern mit bis zu ${H.P.recht.nf_keller_we_max} Wohnungen und beheiztem Keller das ${H.num(H.P.recht.nf_faktor_keller, 2)}-fache. Der Kennwert bestimmt die Klasse; wie das für Ihr Haus aussieht, rechnet ${H.a('energieeffizienzklasse-haus', 'der Klassen-Rechner')}.</p>
<h2>Welche Unterlagen der Aussteller braucht</h2>
<p>Die Abrechnungen für Heizung und Warmwasser im Zeitraum, das Baujahr des Hauses und der Heizung, die Wohnfläche, die Zahl der Wohnungen, den Energieträger, Angaben zu Leerstand und zum Warmwasser. Ab 2027 außerdem Fotos des Gebäudes oder einen Termin vor Ort. Worauf Sie bei Online-Anbietern achten, zeigt ${H.a('energieausweis-online-erstellen', 'der Online-Check')}.</p>
<h2>Wann ein Verbrauchsausweis nicht genügt</h2>
<p>Bis Ende 2026 brauchen Wohnhäuser mit weniger als ${H.P.recht.we_bedarf_unter} Wohnungen und einem Bauantrag vor dem 1. November 1977 einen Bedarfsausweis, wenn sie den Wärmeschutz von 1977 nicht erreichen (${H.src('gmodg80', '§ 80 Abs. 3')}). Ab 2027 brauchen ihn Gebäude, die nicht ausschließlich dem Wohnen dienen. Die Prüfung macht ${H.a('verbrauchsausweis-oder-bedarfsausweis', 'der Rechner zum Ausweistyp')}.</p>`,
  },
  en: {
    slug: 'consumption-certificate',
    nav: 'Consumption type',
    card: 'Which heating bills you need for a consumption certificate, in 2026 and from 2027.',
    title: 'Consumption certificate in Germany: which bills you need',
    description: 'Consumption-based energy certificate: 36 months of data until end-2026, two years from 2027, latest bill at most 18 months old. Check if your bills are enough.',
    h1: 'Consumption certificate: are your bills enough?',
    intro: 'Enter how many consecutive months your bills cover and how long ago the latest one ended. The tool tells you whether that is enough for a consumption certificate.',
    resume: (H) => `A consumption certificate (Verbrauchsausweis) is based on the measured energy use for heating and hot water. Until 31 December 2026, section 82(4) GModG requires a period of at least ${H.P.recht.verbrauch_monate_2026} consecutive months, usually three annual bills. From 1 January 2027, ${H.P.recht.verbrauch_jahre_2027} years are enough. In both cases the period must include the most recent billing period available, which may be at most ${H.P.recht.abrechnung_max_monate} months old at the time of issue. The issuer converts consumption to the usable floor area, adjusts it for weather and takes vacancy into account. Without bills, for example after a purchase or with oil heating and no receipts, you need a demand certificate. Whether a consumption certificate is allowed at all depends, until end-2026, on the year of construction and the number of homes.`,
    faqs: (H) => [
      { q: 'What counts as a bill with oil heating?', a: 'Oil or pellets come with no annual supplier bill. Consumption is derived from delivery notes and tank readings; you need receipts for the quantities bought and, ideally, readings at the start and end of the period. Without them, consumption cannot be documented properly and a demand certificate is the safer choice.' },
      { q: 'We bought the house a year ago. Is a consumption certificate possible?', a: `Only if you obtain the previous owner’s bills. The period attaches to the building, not to the owner. Until end-2026 you need ${H.P.recht.verbrauch_monate_2026} months, from 2027 ${H.P.recht.verbrauch_jahre_2027} years. If data is missing, the demand certificate remains, which needs no consumption data.` },
      { q: 'Does vacancy count?', a: 'Yes. If the house or a flat stood empty during the period, consumption is extrapolated so that the energy value does not look too good. Declare vacancies for that reason. With extensive vacancy the data no longer gives a reliable picture, and a demand certificate is more meaningful.' },
      { q: 'What about hot water produced electrically?', a: `If hot water is produced locally, for example with electric instantaneous heaters, it is not included in heating consumption. The issuer then adds a flat rate: ${H.num(H.P.recht.ww_pauschal_2026)} kWh per square metre of usable floor area per year until end-2026, ${H.num(H.P.recht.ww_pauschal_2027)} from 2027.` },
    ],
    body: (H) => `<h2>The period: 36 months, two years from 2027</h2>
<p>The rule is in ${H.src('gmodg82', 'section 82(4) GModG')}. Until end-2026 the data must cover at least ${H.P.recht.verbrauch_monate_2026} months without gaps. The ${H.src('bgbl226', 'amending act')} shortens the period to ${H.P.recht.verbrauch_jahre_2027} years from 1 January 2027. Unchanged: the most recent billing period must be included and may be at most ${H.P.recht.abrechnung_max_monate} months old.</p>
<p>An example: you have two annual bills and the latest ended eight months ago. Until end-2026 one year is missing; from 2027 it is enough. If you do not need to sell or let before the next bill arrives or the new rules apply, you save the more expensive demand certificate.</p>
<h2>How consumption becomes an energy value</h2>
<p>The issuer divides the adjusted consumption by the building’s usable floor area. If only the living area is known, the law assumes ${H.num(H.P.recht.nf_faktor_sonst, 1)} times that area, or ${H.num(H.P.recht.nf_faktor_keller, 2)} times for houses with up to ${H.P.recht.nf_keller_we_max} homes and a heated cellar. The energy value determines the class; what that means for your house is worked out by ${H.a('energieeffizienzklasse-haus', 'the class tool')}.</p>
<h2>What the issuer needs</h2>
<p>The heating and hot water bills for the period, the year the house and the heating were built, the living area, the number of homes, the fuel, and details of vacancy and hot water. From 2027 also photographs of the building or a site visit. What to look for with online providers is shown by ${H.a('energieausweis-online-erstellen', 'the online check')}.</p>
<h2>When a consumption certificate is not enough</h2>
<p>Until end-2026, residential buildings with fewer than ${H.P.recht.we_bedarf_unter} homes and a planning application before 1 November 1977 need a demand certificate if they miss the 1977 insulation standard (${H.src('gmodg80', 'section 80(3)')}). From 2027 buildings not used solely for housing need one. The check is done by ${H.a('verbrauchsausweis-oder-bedarfsausweis', 'the certificate type tool')}.</p>`,
  },
});
