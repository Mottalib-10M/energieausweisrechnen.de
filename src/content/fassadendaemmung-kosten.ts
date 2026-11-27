import { defineGuide, type Helpers } from '../lib/guide-types';
import { P } from '../lib/engine/params';

const bsp = (H: Helpers) => {
  const V = H.P.exemple.valeurs;
  // wpb: true → `wpbMoeglich` montre ce que le bonus annoncé ajouterait ; il n'entre pas dans `zuschuss`.
  return { V, z: H.M.begZuschuss({ daemmung: V.daemmung, fenster: 0, anlage: 0, we: V.we, isfp: true, wpb: true }) };
};
const K = P.beg.wpb_kriterien;

export default defineGuide({
  id: 'fassadendaemmung-kosten',
  group: 'bauteile',
  order: 4,
  mini: 'fassade',
  tool: 'mini',
  miniHref: 'bafa-foerderung',
  related: ['bafa-foerderung', 'sanierungsfahrplan', 'dach-sanieren-kosten', 'bafa-einzelmassnahmen'],
  sources: ['begem', 'bafaHuelle', 'bafaInfoblatt'],
  de: {
    slug: 'fassadendaemmung-kosten',
    nav: 'Fassadendämmung',
    card: 'Was das BAFA zur Fassadendämmung zahlt und was der angekündigte Bonus für sehr schlechte Häuser brächte.',
    title: 'Fassadendämmung Kosten: Zuschuss 2026 und WPB-Bonus',
    description: 'Fassadendämmung und Förderung: Zuschuss 2026, U-Wert der Außenwand, Rechenbeispiel. Der Bonus für die schlechtesten Gebäude ist angekündigt, noch nicht offen.',
    h1: 'Fassadendämmung: was zahlt das BAFA dazu?',
    intro: 'Geben Sie die Kosten der Fassadendämmung ein und ob Ihr Haus einen Sanierungsfahrplan hat. Der Rechner zeigt den Zuschuss nach heutigem Stand und, getrennt, den angekündigten Bonus für sehr schlechte Häuser.',
    resume: (H) => {
      const b = bsp(H);
      return `Die Dämmung der Außenwand fördert das BAFA mit ${H.pct(H.P.beg.satz_huelle, 0)}, mit Sanierungsfahrplan auf den Teil über der einfachen Höchstgrenze mit ${H.pct(H.P.beg.isfp_bonus, 0)} mehr. <!--ex-->Im Beispielhaus kostet die Fassade ${H.eur(b.V.daemmung)}: das ergibt ${H.eur(b.z.zuschuss)} Zuschuss.<!--/ex--> Für Häuser, die zu den energetisch schlechtesten in Deutschland gehören, sieht die Förderrichtlinie zusätzlich einen Bonus für Worst Performing Buildings (WPB-Bonus) vor: ${H.pct(H.P.beg.wpb_bonus, 0)} mehr auf Dämmmaßnahmen, nur mit Sanierungsfahrplan und für höchstens ${H.P.beg.wpb_max_antraege} Anträge. Er soll ab dem ersten Quartal 2027 gelten; das BAFA schreibt »voraussichtlich«, ein Datum gibt es nicht, und beantragen lässt er sich noch nicht. Wir rechnen ihn deshalb nicht in den Zuschuss ein, sondern zeigen ihn getrennt. Als sehr schlecht gilt ein Wohnhaus mit einem Endenergiebedarf ab ${K.endenergie_ab} kWh/(m²·a) oder einem gültigen Bedarfsausweis der Klasse ${K.klasse}; den Nachweis führt der Energieberater. Wer warten will, darf vorher keinen Vertrag ohne Förder-Vorbehalt schließen. Gefördert wird nur, wer die Außenwand auf einen U-Wert von höchstens ${H.num(H.P.tma.aussenwand, 2)} W/(m²K) bringt.`;
    },
    faqs: (H) => [
      { q: 'Was ist ein Worst Performing Building?', a: `Ein Gebäude, das zu den energetisch schlechtesten in Deutschland gehört. Nach dem Infoblatt von BAFA und KfW ist ein Wohngebäude ein solches, wenn sein berechneter Endenergiebedarf bei mindestens ${K.endenergie_ab} kWh je m² und Jahr liegt oder ein gültiger Bedarfsausweis der Klasse ${K.klasse} vorliegt. Die Berechnung darf beim Antrag höchstens ${K.nachweis_max_jahre} Jahr alt sein. Für Häuser mit mehr als ${K.alternativ_we_ueber} Wohnungen und zentraler Warmwasserbereitung genügt auch ein Baujahr bis ${K.alternativ_baujahr_bis} mit im Wesentlichen unsanierter Hülle. Den Nachweis führt der Energieeffizienz-Experte.` },
      { q: 'Lohnt es sich, auf den Bonus zu warten?', a: `Das lässt sich heute nicht sicher sagen: der Bonus ist angekündigt, aber noch nicht beantragbar, und ein Startdatum fehlt. Er brächte ${H.pct(H.P.beg.wpb_bonus, 0)} der förderfähigen Dämmkosten zusätzlich, und nur mit Sanierungsfahrplan und der Einstufung als sehr schlechtes Gebäude. Dem stehen weiter laufende Heizkosten und mögliche Preissteigerungen am Bau gegenüber. Fehlt eine der Voraussetzungen, bringt Warten nichts.` },
      { q: 'Welcher U-Wert ist für die Förderung nötig?', a: `Für die Außenwand ein Wärmedurchgangskoeffizient von höchstens ${H.num(H.P.tma.aussenwand, 2)} W/(m²K) nach der Dämmung. Wie dick die Dämmung dafür sein muss, hängt von der bestehenden Wand und vom Dämmstoff ab. Der Energieeffizienz-Experte rechnet das in der technischen Projektbeschreibung nach und bestätigt es nach dem Einbau.` },
      { q: 'Gilt der WPB-Bonus auch für Fenster?', a: 'Nein. Nach der Richtlinie ist der Bonus für Dämmmaßnahmen an der Gebäudehülle vorgesehen, nicht für Fenster und Türen. Wer Fassade und Fenster zusammen erneuert, bekäme den Bonus nur auf den Dämmanteil; unser Rechner auf der BAFA-Seite teilt die Kosten entsprechend auf.' },
    ],
    body: (H) => {
      const b = bsp(H);
      return `<h2>Das Beispiel in Zahlen</h2>
${H.table(['', 'Betrag'], [
  ['Förderfähig', H.eur(b.z.foerderfaehig)],
  ['Grundförderung', H.eur(b.z.basis)],
  ['iSFP-Bonus', H.eur(b.z.isfpTeil)],
  ['Zuschuss nach heutigem Stand', H.eur(b.z.zuschuss)],
  ['Angekündigter WPB-Bonus, nicht mitgerechnet', H.eur(b.z.wpbMoeglich)],
], 'Beispielhaus mit Sanierungsfahrplan; letzte Zeile nur, falls es ein sehr schlechtes Gebäude wäre', ['l', 'r'])}
<p>Rechnung nach Nummer 8.4 der ${H.src('begem', 'Richtlinie BEG EM')}. Nummer 8.4.3 sieht den WPB-Bonus »ab dem ersten Quartal 2027« vor; das ${H.src('bafaHuelle', 'BAFA')} nennt den Start »voraussichtlich«. Unser Beispielhaus mit einem Kennwert von ${H.num(b.V.kennwert)} kWh/(m²·a) läge unter der Schwelle von ${K.endenergie_ab}; die letzte Zeile zeigt nur, was der Bonus bei einem sehr schlechten Haus ausmachen würde.</p>
<h2>Was Warten kostet</h2>
<p>Solange der Bonus nicht gestartet ist, bleibt die Fassade unsaniert, die Heizkosten laufen weiter. Baupreise können steigen. Und wer in der Zwischenzeit einen Vertrag ohne Förder-Vorbehalt unterschreibt, verliert den Zuschuss ganz. Planen Sie deshalb: Fahrplan jetzt beauftragen, Angebote einholen, Vertrag mit Förder-Vorbehalt vorbereiten und vor dem Antrag auf der BAFA-Seite nachsehen, ob der Bonus beantragt werden kann.</p>
<h2>Den Rahmen im Blick behalten</h2>
<p>Die Höchstgrenze gilt je Kalenderjahr. Wer Fassade und Dach in einem Jahr macht, stößt schnell an sie; wer das Dach in ein anderes Jahr legt, nutzt zwei Rahmen. Den Rest rechnet ${H.a('bafa-einzelmassnahmen', 'der Rechner zur Höchstgrenze')}. Ob der Fahrplan sich lohnt, zeigt ${H.a('sanierungsfahrplan', 'der iSFP-Rechner')}; die Pflicht für das Dach erklärt ${H.a('dach-sanieren-kosten', 'die Seite zur Geschossdecke')}. Den Gesamtzuschuss mit Fenstern rechnet ${H.a('bafa-foerderung', 'der BAFA-Rechner')}.</p>
<h2>Welche Kosten zählen</h2>
<p>Nach dem ${H.src('bafaInfoblatt', 'Infoblatt zu den förderfähigen Maßnahmen und Leistungen')} zählen neben Material und fachgerechtem Einbau auch das Gerüst, die Entsorgung und notwendige Putz- und Malerarbeiten zu den förderfähigen Kosten. Wer selbst Hand anlegt, bekommt nur das Material gefördert. Dort steht auch die Definition des Worst Performing Building.</p>`;
    },
  },
  en: {
    slug: 'facade-insulation-cost',
    nav: 'Façade insulation',
    card: 'What BAFA pays towards façade insulation, and what the announced bonus for very poor houses would add.',
    title: 'Façade insulation cost: 2026 grant and the WPB bonus',
    description: 'Façade insulation and funding in Germany: 2026 grant, outer wall U value, worked example. The bonus for the worst buildings is announced but not open yet.',
    h1: 'Façade insulation: how much does BAFA pay?',
    intro: 'Enter the cost of the façade insulation and whether your house has a renovation roadmap. The tool shows the grant as things stand and, separately, the announced bonus for very poor houses.',
    resume: (H) => {
      const b = bsp(H);
      return `BAFA funds outer wall insulation at ${H.pct(H.P.beg.satz_huelle, 0)}, and with a renovation roadmap adds ${H.pct(H.P.beg.isfp_bonus, 0)} on the part above the simple ceiling. <!--ex-->In the example house the façade costs €${H.num(b.V.daemmung)}: that gives a grant of €${H.num(b.z.zuschuss)}.<!--/ex--> For houses among the worst-performing in Germany the funding guideline also provides a worst performing building (WPB) bonus: ${H.pct(H.P.beg.wpb_bonus, 0)} more on insulation, only with a roadmap and for at most ${H.P.beg.wpb_max_antraege} applications. It is meant to apply from the first quarter of 2027; BAFA says “expected”, there is no date, and it cannot be applied for yet. We therefore do not count it in the grant and show it separately. A home counts as very poor with a final energy demand of ${K.endenergie_ab} kWh/(m²·a) or more, or a valid demand certificate in class ${K.klasse}; the energy adviser provides the proof. Anyone who waits must not sign a contract without a grant condition in the meantime. Funding requires the outer wall to reach a U value of at most ${H.num(H.P.tma.aussenwand, 2)} W/(m²K).`;
    },
    faqs: (H) => [
      { q: 'What is a worst performing building?', a: `A building among the worst-performing in Germany. Under the BAFA and KfW information sheet, a residential building qualifies if its calculated final energy demand is at least ${K.endenergie_ab} kWh per m² a year, or if it has a valid demand certificate in class ${K.klasse}. The calculation may be at most ${K.nachweis_max_jahre} year old when you apply. For buildings with more than ${K.alternativ_we_ueber} homes and central hot water, a construction year up to ${K.alternativ_baujahr_bis} with an essentially unrenovated envelope is also enough. The energy efficiency expert provides the proof.` },
      { q: 'Is it worth waiting for the bonus?', a: `Nobody can say for sure today: the bonus is announced but not open, and there is no start date. It would add ${H.pct(H.P.beg.wpb_bonus, 0)} of eligible insulation cost, and only with a renovation roadmap and a very-poor-building rating. Against that stand continuing heating costs and possible price rises. If one condition is missing, waiting gains nothing.` },
      { q: 'Which U value is needed for funding?', a: `For the outer wall, a heat transfer coefficient of at most ${H.num(H.P.tma.aussenwand, 2)} W/(m²K) after insulation. How thick the insulation must be depends on the existing wall and the material. The energy efficiency expert calculates this in the technical project description.` },
      { q: 'Does the WPB bonus cover windows?', a: 'No. Under the guideline the bonus is meant for insulation of the building envelope, not for windows and doors. If you renew façade and windows together, the bonus would apply only to the insulation share; our tool on the BAFA page splits the costs accordingly.' },
    ],
    body: (H) => {
      const b = bsp(H);
      return `<h2>The example in figures</h2>
${H.table(['', 'Amount'], [
  ['Eligible', `€${H.num(b.z.foerderfaehig)}`],
  ['Base grant', `€${H.num(b.z.basis)}`],
  ['iSFP bonus', `€${H.num(b.z.isfpTeil)}`],
  ['Grant as things stand', `€${H.num(b.z.zuschuss)}`],
  ['Announced WPB bonus, not counted', `€${H.num(b.z.wpbMoeglich)}`],
], 'Example house with a roadmap; last row only if it were a very poor building', ['l', 'r'])}
<p>Calculation under number 8.4 of the ${H.src('begem', 'BEG EM guideline')}. Number 8.4.3 provides the WPB bonus “from the first quarter of 2027”; ${H.src('bafaHuelle', 'BAFA')} calls the start “expected”. Our example house, at ${H.num(b.V.kennwert)} kWh/(m²·a), would be below the ${K.endenergie_ab} threshold; the last row only shows what the bonus would add for a very poor house.</p>
<h2>Façade insulation cost: what waiting costs</h2>
<p>Until the bonus has started the façade stays unrenovated and heating costs continue. Construction prices may rise. And anyone who signs a contract without a grant condition in the meantime loses the grant altogether. So plan: commission the roadmap now, collect quotes, prepare a contract subject to the grant, and check the BAFA website before applying to see whether the bonus can be claimed.</p>
<h2>Keep the ceiling in view</h2>
<p>The ceiling applies per calendar year. Doing façade and roof in one year quickly hits it; moving the roof to another year uses two ceilings. The remainder is calculated by ${H.a('bafa-einzelmassnahmen', 'the ceiling tool')}. Whether the roadmap pays is shown by ${H.a('sanierungsfahrplan', 'the iSFP tool')}; the roof duty is explained on ${H.a('dach-sanieren-kosten', 'the ceiling insulation page')}. The total grant including windows is calculated by ${H.a('bafa-foerderung', 'the BAFA tool')}.</p>
<h2>Which costs count</h2>
<p>Under the ${H.src('bafaInfoblatt', 'information sheet on eligible measures and services')}, eligible cost covers material and professional fitting and also scaffolding, disposal and necessary plastering and painting. If you do the work yourself, only the material is funded. The sheet also holds the worst performing building definition.</p>`;
    },
  },
});
