import { defineGuide, type Helpers } from '../lib/guide-types';

const tab = (H: Helpers) => {
  const de = H.lang === 'de';
  const e = (n: number) => (de ? H.eur(n) : `€${H.num(n)}`);
  const V = H.P.exemple.valeurs;
  const rows = [[1, false], [2, false], [3, false], [6, true]].map(([we, weg]) => {
    const r = H.M.ebw(V.honorar, we as number, weg as boolean);
    return [H.num(we as number), weg ? (de ? 'ja' : 'yes') : (de ? 'nein' : 'no'), e(r.zuschuss), e(r.eigen)];
  });
  return H.table(de ? ['Wohnungen', 'WEG-Vortrag', 'Zuschuss', 'Eigenanteil'] : ['Homes', 'Owners’ meeting', 'Grant', 'Your share'], rows, de ? `Beratungszuschuss bei einem Honorar von ${H.eur(V.honorar)}` : `Advice grant on a fee of €${H.num(V.honorar)}`, ['r', 'l', 'r', 'r']);
};

export default defineGuide({
  id: 'isfp-foerderung',
  group: 'beratung',
  order: 2,
  mini: 'ebw',
  tool: 'mini',
  miniHref: 'sanierungsfahrplan',
  related: ['sanierungsfahrplan', 'energieberater-kosten', 'bafa-foerderung'],
  sources: ['bafaEbw', 'begem'],
  de: {
    slug: 'isfp-foerderung',
    nav: 'iSFP-Förderung',
    card: 'Was das BAFA von der Energieberatung mit Sanierungsfahrplan übernimmt und was Sie selbst zahlen.',
    title: 'iSFP Förderung 2026: BAFA-Zuschuss für die Energieberatung',
    description: 'Förderung der Energieberatung mit Sanierungsfahrplan: die Hälfte des Honorars bis zu einer Obergrenze, Zusatz für Eigentümergemeinschaften, Antragsweg.',
    h1: 'iSFP-Förderung: was das BAFA für die Beratung zahlt',
    intro: 'Für die iSFP-Förderung geben Sie das Honorar des Energieberaters und die Zahl der Wohnungen ein. Der Rechner zeigt den BAFA-Zuschuss und Ihren Eigenanteil.',
    resume: (H) => `Das BAFA fördert die Energieberatung für Wohngebäude, deren Ergebnis meist ein individueller Sanierungsfahrplan ist. Der Zuschuss beträgt ${H.pct(H.P.ebw.satz, 0)} des förderfähigen Honorars, höchstens ${H.eur(H.P.ebw.max_12)} bei Ein- und Zweifamilienhäusern und ${H.eur(H.P.ebw.max_3)} bei Wohngebäuden ab drei Wohnungen. Eigentümergemeinschaften erhalten einmalig bis zu ${H.eur(H.P.ebw.weg)} zusätzlich, wenn der Berater die Ergebnisse in einer Eigentümerversammlung erläutert. Den Antrag stellt nicht der Eigentümer, sondern der Energieberater im BAFA-Portal, bevor er beginnt; der Zuschuss wird mit seinem Honorar verrechnet. Das Gebäude muss mindestens ${H.P.ebw.alter_jahre} Jahre alt sein, und zwischen zwei geförderten Beratungen müssen ${H.P.ebw.abstand_jahre} Jahre liegen, es sei denn, das Haus hat einen neuen Eigentümer. Antragsberechtigt sind Eigentümer selbst genutzter oder vermieteter Wohngebäude und Eigentümergemeinschaften; Nießbrauchsberechtigte, Mieter und Pächter nur mit schriftlicher Erlaubnis des Eigentümers. Den Berater wählen Sie aus der Energieeffizienz-Expertenliste.`,
    faqs: (H) => [
      { q: 'Was kostet ein Sanierungsfahrplan vor Abzug des Zuschusses?', a: 'Einen amtlichen Preis gibt es nicht; das Honorar vereinbaren Sie mit dem Berater. Es hängt von der Größe des Hauses, den vorhandenen Unterlagen und dem Umfang des Termins vor Ort ab. Holen Sie zwei Angebote ein und achten Sie darauf, dass das Honorar brutto genannt wird, weil der Zuschuss davon berechnet wird.' },
      { q: 'Muss ich den Zuschuss selbst beantragen?', a: 'Nein. Der Energieberater stellt den Antrag im BAFA-Portal, bevor er mit der Beratung beginnt, und rechnet nach der Auszahlung nur Ihren Eigenanteil ab. Der Zuschuss fließt an den Berater, Sie zahlen also von vornherein nur den Rest. Klären Sie im Vertrag, dass das Honorar sich um den Zuschuss mindert, und lassen Sie sich die Antragstellung vor Beginn bestätigen.' },
      { q: 'Wie oft kann ich die Beratung gefördert bekommen?', a: `Für dasselbe Gebäude frühestens nach ${H.P.ebw.abstand_jahre} Jahren erneut. Ein neuer Eigentümer kann ohne Wartezeit eine geförderte Beratung beauftragen. Wer ein Haus kauft, sollte das nutzen: der Fahrplan des Käufers ist auch die Grundlage für den Förderbonus bei den späteren Arbeiten am Haus.` },
      { q: 'Wie hängt der Beratungszuschuss mit dem iSFP-Bonus zusammen?', a: 'Der in der Energieberatung geförderte Fahrplan ist Voraussetzung für den iSFP-Bonus bei den späteren Maßnahmen. Er erhöht die förderfähigen Kosten und bringt einen Bonus auf den Teil über der einfachen Grenze. Ob sich das für Ihre Kosten lohnt, zeigt der iSFP-Rechner.' },
    ],
    body: (H) => `<h2>Die Zuschüsse im Überblick</h2>
${tab(H)}
<p>Die Werte stammen von der Programmseite des ${H.src('bafaEbw', 'BAFA zur Energieberatung für Wohngebäude')}. Der Zuschuss wird vom Bruttohonorar berechnet und ist gedeckelt; wer ein höheres Honorar zahlt, trägt den Rest selbst.</p>
<h2>Wer antragsberechtigt ist</h2>
<p>Eigentümer selbst genutzter oder vermieteter Wohngebäude und Wohnungseigentümergemeinschaften. Nießbrauchsberechtigte, Mieter und Pächter nur mit schriftlicher Erlaubnis des Eigentümers. Das Haus muss ein Wohngebäude sein, dessen Bauantrag oder Bauanzeige mindestens ${H.P.ebw.alter_jahre} Jahre zurückliegt. Auch beheizte Nichtwohngebäude, die künftig zum Wohnen dienen sollen, können beraten werden.</p>
<h2>Ablauf</h2>
<p>Sie suchen einen Berater aus der Energieeffizienz-Expertenliste. Er stellt den Antrag, nimmt das Haus auf und erstellt den Bericht oder Fahrplan mit der vorgeschriebenen Software. In einem Gespräch erläutert er Ihnen das Ergebnis. Danach reicht er den Verwendungsnachweis ein, das BAFA zahlt an ihn aus, und Sie zahlen den Eigenanteil. Für die Umsetzung gilt eine Frist; der Berater kann einmalig eine Verlängerung beantragen.</p>
<h2>Vom Fahrplan zur Förderung der Arbeiten</h2>
<p>Mit dem Fahrplan in der Hand gelten für die Maßnahmen an der Hülle die höheren Grenzen der ${H.src('begem', 'Richtlinie BEG EM')}, und auf den Teil über der einfachen Grenze kommt der Bonus. Ob sich das rechnet, zeigt ${H.a('sanierungsfahrplan', 'der iSFP-Rechner')}. Für Fachplanung und Baubegleitung bei der Umsetzung gibt es einen eigenen Zuschuss, siehe ${H.a('energieberater-kosten', 'Energieberater-Kosten')}. Den Zuschuss für die Arbeiten rechnet ${H.a('bafa-foerderung', 'der BAFA-Rechner')}.</p>`,
  },
  en: {
    slug: 'isfp-funding',
    nav: 'iSFP funding',
    card: 'What BAFA covers for energy advice with a renovation roadmap, and what you pay yourself.',
    title: 'iSFP funding 2026: BAFA grant for energy advice on homes',
    description: 'Funding for energy advice with a renovation roadmap in Germany: half the fee up to a cap, an extra for owners’ associations, and who files the application.',
    h1: 'iSFP funding: what BAFA pays for the advice',
    intro: 'For iSFP funding, enter the adviser’s fee and the number of homes. The tool shows the BAFA grant and your share.',
    resume: (H) => `BAFA funds energy advice for residential buildings, which usually results in an individual renovation roadmap (iSFP). The grant is ${H.pct(H.P.ebw.satz, 0)} of the eligible fee, capped at €${H.num(H.P.ebw.max_12)} for one- and two-family houses and €${H.num(H.P.ebw.max_3)} for residential buildings with three or more homes. Owners’ associations receive up to €${H.num(H.P.ebw.weg)} once on top if the adviser explains the results at an owners’ meeting. The application is filed not by the owner but by the energy adviser on the BAFA portal before starting; the grant is set against the fee. The building must be at least ${H.P.ebw.alter_jahre} years old, and ${H.P.ebw.abstand_jahre} years must pass between two funded advice sessions unless the house has a new owner. Eligible are owners and owners’ associations, and, only with the owner’s written permission, usufructuaries, tenants and leaseholders.`,
    faqs: (H) => [
      { q: 'What does a roadmap cost before the grant?', a: 'There is no official price; you agree the fee with the adviser. It depends on the size of the house, the documents available and the scope of the site visit. Get two quotes and make sure the fee is stated gross, because the grant is calculated on that amount.' },
      { q: 'Do I have to apply myself?', a: 'No. The energy adviser applies on the BAFA portal before starting the advice and, after payment, only invoices you for your share. The grant goes to the adviser, so you only ever pay the remainder. Make sure the contract states that the fee is reduced by the grant, and have the adviser confirm that the application was filed before starting.' },
      { q: 'How often can the advice be funded?', a: `For the same building, again after ${H.P.ebw.abstand_jahre} years at the earliest. A new owner can commission funded advice without waiting. Buyers should use this: the buyer’s roadmap is also the basis for the grant bonus on the later works on the house.` },
      { q: 'How does the advice grant relate to the iSFP bonus?', a: 'The roadmap funded through the energy advice programme is the condition for the iSFP bonus on later measures. It raises the eligible cost and brings a bonus on the part above the simple ceiling. Whether that pays for your costs is shown by the iSFP tool.' },
    ],
    body: (H) => `<h2>The grants at a glance</h2>
${tab(H)}
<p>The figures come from the ${H.src('bafaEbw', 'BAFA programme page on energy advice for residential buildings')}. The grant is calculated on the gross fee and capped; anyone paying a higher fee bears the rest.</p>
<h2>Who is eligible</h2>
<p>Owners of owner-occupied or let residential buildings and owners’ associations. Usufructuaries, tenants and leaseholders only with the owner’s written permission. The building must be residential, with a planning application or notice at least ${H.P.ebw.alter_jahre} years old. Heated non-residential buildings that will be used as homes can also be advised on.</p>
<h2>Procedure</h2>
<p>You choose an adviser from the energy efficiency expert list. The adviser applies, surveys the house and produces the report or roadmap with the prescribed software, then explains the result in a meeting. Afterwards the adviser submits proof of use, BAFA pays the adviser, and you pay your share. There is a deadline for completion; the adviser can apply once for an extension.</p>
<h2>From roadmap to funding the works</h2>
<p>With the roadmap in hand, the higher ceilings of the ${H.src('begem', 'BEG EM guideline')} apply to envelope measures, and the part above the simple ceiling gets the bonus. Whether that pays is shown by ${H.a('sanierungsfahrplan', 'the iSFP tool')}. Specialist planning and supervision of the works have their own grant, see ${H.a('energieberater-kosten', 'energy adviser costs')}. The grant for the works is calculated by ${H.a('bafa-foerderung', 'the BAFA tool')}.</p>`,
  },
});
