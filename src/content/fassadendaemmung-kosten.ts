import { defineGuide, type Helpers } from '../lib/guide-types';
import { P } from '../lib/engine/params';

const bsp = (H: Helpers) => {
  const V = H.P.exemple.valeurs;
  const a = { daemmung: V.daemmung, fenster: 0, anlage: 0, we: V.we, isfp: true, wpb: true };
  return { V, jetzt: H.M.begZuschuss({ ...a, antrag: '2026-12-01' }), spaeter: H.M.begZuschuss({ ...a, antrag: '2027-04-01' }) };
};

export default defineGuide({
  id: 'fassadendaemmung-kosten',
  group: 'bauteile',
  order: 4,
  mini: 'fassade',
  tool: 'mini',
  miniHref: 'bafa-foerderung',
  related: ['bafa-foerderung', 'sanierungsfahrplan', 'dach-sanieren-kosten', 'bafa-einzelmassnahmen'],
  sources: ['begem', 'bafaHuelle', 'merkblatt261'],
  de: {
    slug: 'fassadendaemmung-kosten',
    nav: 'Fassadendämmung',
    card: 'Ob Sie die Fassadendämmung jetzt beantragen oder auf den WPB-Bonus 2027 warten sollten.',
    title: 'Fassadendämmung Kosten: jetzt fördern oder WPB-Bonus 2027?',
    description: 'Fassadendämmung und Förderung: Zuschuss 2026, WPB-Bonus für die schlechtesten Gebäude ab 2027 nur mit Sanierungsfahrplan, U-Wert der Außenwand, Rechenbeispiel.',
    h1: 'Fassadendämmung: jetzt oder mit WPB-Bonus?',
    intro: 'Geben Sie die Kosten der Fassadendämmung ein und ob Ihr Haus einen Sanierungsfahrplan hat und zu den schlechtesten Gebäuden zählt. Der Rechner vergleicht den Zuschuss bei Antrag 2026 und ab dem Bonusstart 2027.',
    resume: (H) => {
      const b = bsp(H);
      return `Die Dämmung der Außenwand fördert das BAFA mit ${H.pct(H.P.beg.satz_huelle, 0)}, mit Sanierungsfahrplan auf den Teil über der einfachen Höchstgrenze mit ${H.pct(H.P.beg.isfp_bonus, 0)} mehr. Ab 2027 kommt für Häuser, die zu den energetisch schlechtesten in Deutschland gehören, der Bonus für Worst Performing Buildings hinzu: ${H.pct(H.P.beg.wpb_bonus, 0)} auf Dämmmaßnahmen, nur mit Sanierungsfahrplan und für höchstens ${H.P.beg.wpb_max_antraege} Anträge. Das BAFA nennt als Start voraussichtlich das erste Quartal 2027; ein genaues Datum ist nicht veröffentlicht. Im Beispielhaus kostet die Fassade ${H.eur(b.V.daemmung)}: bei Antrag 2026 gibt es ${H.eur(b.jetzt.zuschuss)}, nach dem Bonusstart ${H.eur(b.spaeter.zuschuss)}. Wer warten will, darf vorher keinen Vertrag ohne Förder-Vorbehalt schließen. Gefördert wird nur, wer die Außenwand auf einen U-Wert von höchstens ${H.num(H.P.tma.aussenwand, 2)} W/(m²K) bringt. Ob ein Haus als Worst Performing Building gilt, stellt der Energieberater fest.`;
    },
    faqs: (H) => [
      { q: 'Was ist ein Worst Performing Building?', a: 'Nach der Definition der KfW ein Gebäude, das auf Grund des energetischen Sanierungsstands seiner Bauteile zu den energetisch schlechtesten des deutschen Gebäudebestands gehört. Den Nachweis führt der Energieeffizienz-Experte anhand festgelegter Kriterien. Die genauen Kriterien für den BAFA-Bonus ab 2027 haben wir noch nicht im Wortlaut ausgewertet.' },
      { q: 'Lohnt es sich, auf 2027 zu warten?', a: `Nur wenn drei Dinge zusammenkommen: ein Sanierungsfahrplan, die Einstufung als Worst Performing Building und keine Eile. Dann bringt der Bonus ${H.pct(H.P.beg.wpb_bonus, 0)} der förderfähigen Dämmkosten zusätzlich. Fehlt eines davon, bringt Warten nichts, und steigende Baupreise oder weiter hohe Heizkosten können den Vorteil schnell aufzehren.` },
      { q: 'Welcher U-Wert ist für die Förderung nötig?', a: `Für die Außenwand ein Wärmedurchgangskoeffizient von höchstens ${H.num(H.P.tma.aussenwand, 2)} W/(m²K) nach der Dämmung. Wie dick die Dämmung dafür sein muss, hängt von der bestehenden Wand und vom Dämmstoff ab. Der Energieeffizienz-Experte rechnet das in der technischen Projektbeschreibung nach und bestätigt es nach dem Einbau.` },
      { q: 'Gilt der WPB-Bonus auch für Fenster?', a: 'Nein. Nach der Richtlinie gilt der Bonus für Dämmmaßnahmen an der Gebäudehülle, nicht für Fenster und Türen. Wer Fassade und Fenster zusammen erneuert, bekommt den Bonus nur auf den Dämmanteil; unser Rechner auf der BAFA-Seite teilt die Kosten entsprechend auf.' },
    ],
    body: (H) => {
      const b = bsp(H);
      return `<h2>Der Vergleich im Beispiel</h2>
${H.table(['', 'Antrag 2026', 'Antrag nach Bonusstart 2027'], [
  ['Förderfähig', H.eur(b.jetzt.foerderfaehig), H.eur(b.spaeter.foerderfaehig)],
  ['Grundförderung', H.eur(b.jetzt.basis), H.eur(b.spaeter.basis)],
  ['iSFP-Bonus', H.eur(b.jetzt.isfpTeil), H.eur(b.spaeter.isfpTeil)],
  ['WPB-Bonus', H.eur(b.jetzt.wpbTeil), H.eur(b.spaeter.wpbTeil)],
  ['Zuschuss', H.eur(b.jetzt.zuschuss), H.eur(b.spaeter.zuschuss)],
], 'Beispielhaus mit Sanierungsfahrplan, als Worst Performing Building eingestuft', ['l', 'r', 'r'])}
<p>Rechnung nach Nummer 8.4 der ${H.src('begem', 'Richtlinie BEG EM')}. Der WPB-Bonus ist in der Richtlinie bereits geregelt; das ${H.src('bafaHuelle', 'BAFA')} kündigt die Antragsmöglichkeit für das erste Quartal 2027 an. Unser Rechner setzt für die Zeit danach einen Antrag im April 2027 an; verschiebt sich der Start, verschiebt sich auch der Vorteil.</p>
<h2>Was Warten kostet</h2>
<p>Bis zum Bonusstart bleibt die Fassade unsaniert, die Heizkosten laufen weiter. Baupreise können steigen. Und wer in der Zwischenzeit einen Vertrag ohne Förder-Vorbehalt unterschreibt, verliert den Zuschuss ganz. Planen Sie deshalb: Fahrplan jetzt beauftragen, Angebote einholen, Vertrag mit Förder-Vorbehalt vorbereiten, Antrag sobald der Bonus beantragt werden kann.</p>
<h2>Den Rahmen im Blick behalten</h2>
<p>Die Höchstgrenze gilt je Kalenderjahr. Wer Fassade und Dach in einem Jahr macht, stößt schnell an sie; wer das Dach in ein anderes Jahr legt, nutzt zwei Rahmen. Den Rest rechnet ${H.a('bafa-einzelmassnahmen', 'der Rechner zur Höchstgrenze')}. Ob der Fahrplan sich lohnt, zeigt ${H.a('sanierungsfahrplan', 'der iSFP-Rechner')}; die Pflicht für das Dach erklärt ${H.a('dach-sanieren-kosten', 'die Seite zur Geschossdecke')}. Den Gesamtzuschuss mit Fenstern rechnet ${H.a('bafa-foerderung', 'der BAFA-Rechner')}. Die Definition des Worst Performing Building stammt aus dem ${H.src('merkblatt261', `KfW-Merkblatt ${P.kfw261.nr}`)}.</p>`;
    },
  },
  en: {
    slug: 'facade-insulation-cost',
    nav: 'Façade insulation',
    card: 'Whether to apply for façade insulation now or wait for the 2027 WPB bonus.',
    title: 'Façade insulation cost: fund it now or wait for WPB 2027?',
    description: 'Façade insulation and funding in Germany: grant in 2026, worst performing building bonus from 2027 only with a renovation roadmap, outer wall U value, example.',
    h1: 'Façade insulation: now or with the WPB bonus?',
    intro: 'Enter the cost of the façade insulation and whether your house has a renovation roadmap and counts among the worst buildings. The tool compares the grant for a 2026 application and after the 2027 bonus starts.',
    resume: (H) => {
      const b = bsp(H);
      return `BAFA funds outer wall insulation at ${H.pct(H.P.beg.satz_huelle, 0)}, and with a renovation roadmap adds ${H.pct(H.P.beg.isfp_bonus, 0)} on the part above the simple ceiling. From 2027 houses among the worst-performing in Germany get the worst performing building (WPB) bonus on top: ${H.pct(H.P.beg.wpb_bonus, 0)} on insulation, only with a roadmap and for at most ${H.P.beg.wpb_max_antraege} applications. BAFA expects the start in the first quarter of 2027; no exact date has been published. In the example house the façade costs €${H.num(b.V.daemmung)}: applying in 2026 brings €${H.num(b.jetzt.zuschuss)}, after the bonus starts €${H.num(b.spaeter.zuschuss)}. Anyone who waits must not sign a contract without a grant condition in the meantime. Funding requires the outer wall to reach a U value of at most ${H.num(H.P.tma.aussenwand, 2)} W/(m²K). Whether a house counts as a worst performing building is determined by the energy adviser.`;
    },
    faqs: (H) => [
      { q: 'What is a worst performing building?', a: 'Under the KfW definition, a building that, because of the renovation state of its building parts, is among the worst-performing in the German building stock. The energy efficiency expert provides the proof against set criteria. We have not yet analysed the exact wording of the criteria for the 2027 BAFA bonus.' },
      { q: 'Is it worth waiting for 2027?', a: `Only if three things coincide: a renovation roadmap, a worst performing building rating and no urgency. Then the bonus adds ${H.pct(H.P.beg.wpb_bonus, 0)} of eligible insulation cost. If one is missing, waiting gains nothing, and rising construction prices can eat up the advantage.` },
      { q: 'Which U value is needed for funding?', a: `For the outer wall, a heat transfer coefficient of at most ${H.num(H.P.tma.aussenwand, 2)} W/(m²K) after insulation. How thick the insulation must be depends on the existing wall and the material. The energy efficiency expert calculates this in the technical project description.` },
      { q: 'Does the WPB bonus cover windows?', a: 'No. Under the guideline the bonus applies to insulation of the building envelope, not to windows and doors. If you renew façade and windows together, the bonus applies only to the insulation share; our tool on the BAFA page splits the costs accordingly.' },
    ],
    body: (H) => {
      const b = bsp(H);
      return `<h2>The comparison in the example</h2>
${H.table(['', 'Apply in 2026', 'Apply after the 2027 start'], [
  ['Eligible', `€${H.num(b.jetzt.foerderfaehig)}`, `€${H.num(b.spaeter.foerderfaehig)}`],
  ['Base grant', `€${H.num(b.jetzt.basis)}`, `€${H.num(b.spaeter.basis)}`],
  ['iSFP bonus', `€${H.num(b.jetzt.isfpTeil)}`, `€${H.num(b.spaeter.isfpTeil)}`],
  ['WPB bonus', `€${H.num(b.jetzt.wpbTeil)}`, `€${H.num(b.spaeter.wpbTeil)}`],
  ['Grant', `€${H.num(b.jetzt.zuschuss)}`, `€${H.num(b.spaeter.zuschuss)}`],
], 'Example house with a roadmap, rated a worst performing building', ['l', 'r', 'r'])}
<p>Calculation under number 8.4 of the ${H.src('begem', 'BEG EM guideline')}. The WPB bonus is already set out in the guideline; ${H.src('bafaHuelle', 'BAFA')} announces that applications will open in the first quarter of 2027. Our tool assumes an application in April 2027 for the later case; if the start moves, so does the advantage.</p>
<h2>Façade insulation cost: what waiting costs</h2>
<p>Until the bonus starts the façade stays unrenovated and heating costs continue. Construction prices may rise. And anyone who signs a contract without a grant condition in the meantime loses the grant altogether. So plan: commission the roadmap now, collect quotes, prepare a contract subject to the grant, apply as soon as the bonus can be claimed.</p>
<h2>Keep the ceiling in view</h2>
<p>The ceiling applies per calendar year. Doing façade and roof in one year quickly hits it; moving the roof to another year uses two ceilings. The remainder is calculated by ${H.a('bafa-einzelmassnahmen', 'the ceiling tool')}. Whether the roadmap pays is shown by ${H.a('sanierungsfahrplan', 'the iSFP tool')}; the roof duty is explained on ${H.a('dach-sanieren-kosten', 'the ceiling insulation page')}. The total grant including windows is calculated by ${H.a('bafa-foerderung', 'the BAFA tool')}. The worst performing building definition comes from ${H.src('merkblatt261', `KfW information sheet ${P.kfw261.nr}`)}.</p>`;
    },
  },
});
