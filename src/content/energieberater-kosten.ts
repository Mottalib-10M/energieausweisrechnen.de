import { defineGuide, type Helpers } from '../lib/guide-types';
import { P } from '../lib/engine/params';

const tab = (H: Helpers) => {
  const de = H.lang === 'de';
  const e = (n: number) => (de ? H.eur(n) : `€${H.num(n)}`);
  const rows = [1, 2, 3, 6, 12].map((we) => { const f = H.M.fachplanung(H.M.hoechstgrenze(we, false), we); return [H.num(we), e(f.cap), e(f.cap * H.P.beg.fachplanung_satz)]; });
  return H.table(de ? ['Wohnungen', 'förderfähig höchstens', 'Zuschuss höchstens'] : ['Homes', 'eligible at most', 'grant at most'], rows, de ? 'Fachplanung und Baubegleitung (BEG EM)' : 'Specialist planning and site supervision (BEG EM)', ['r', 'r', 'r']);
};

export default defineGuide({
  id: 'energieberater-kosten',
  group: 'beratung',
  order: 3,
  mini: 'fachplanung',
  tool: 'mini',
  miniHref: 'bafa-foerderung',
  related: ['isfp-foerderung', 'sanierungsfahrplan', 'bafa-foerderung', `kfw-261`],
  sources: ['begem', 'bafaEbw', 'merkblatt261'],
  de: {
    slug: 'energieberater-kosten',
    nav: 'Energieberater-Kosten',
    card: 'Was Fachplanung und Baubegleitung durch den Energieberater nach dem BAFA-Zuschuss kosten.',
    title: 'Energieberater Kosten: Zuschuss für Planung und Begleitung',
    description: 'Energieberater-Kosten bei der Sanierung: Fachplanung und Baubegleitung zur Hälfte gefördert, Obergrenzen je Haus und Wohnung, Abgrenzung zum Fahrplan.',
    h1: 'Energieberater-Kosten: was nach dem Zuschuss bleibt',
    intro: 'Für die Energieberater-Kosten geben Sie das Honorar für Fachplanung und Baubegleitung und die Zahl der Wohnungen ein. Der Rechner zeigt den BAFA-Zuschuss und Ihren Eigenanteil.',
    resume: (H) => `Ein Energieberater wird bei einer geförderten Sanierung zweimal gebraucht. Zuerst für die Beratung, meist mit Sanierungsfahrplan, die das BAFA über ein eigenes Programm bezuschusst. Dann für die Fachplanung und Baubegleitung der Maßnahmen: er plant die Details, prüft die technischen Mindestanforderungen, begleitet die Ausführung und bestätigt das Ergebnis. Für diese zweite Leistung zahlt das BAFA nach der Richtlinie BEG EM ${H.pct(H.P.beg.fachplanung_satz, 0)} Zuschuss. Förderfähig sind höchstens ${H.eur(H.P.beg.fachplanung_efh)} bei Ein- und Zweifamilienhäusern, bei Häusern ab ${H.P.beg.fachplanung_mfh_ab_we} Wohnungen ${H.eur(H.P.beg.fachplanung_we)} je Wohnung, insgesamt höchstens ${H.eur(H.P.beg.fachplanung_max)}. Der Zuschuss kommt zur Förderung der Maßnahme hinzu und wird mit demselben Antrag gestellt. Wird die Baubegleitung gefördert, muss der Experte unabhängig beauftragt sein und darf nicht mit dem ausführenden Betrieb verbunden sein. Bei einer Sanierung zum Effizienzhaus mit dem KfW-Kredit gibt es für die Baubegleitung ebenfalls ${H.pct(H.P.kfw261.bb_satz, 0)} als Tilgungszuschuss.`,
    faqs: (H) => [
      { q: 'Ist die Baubegleitung Pflicht?', a: 'Für Maßnahmen an der Gebäudehülle und an der Anlagentechnik muss bei der Antragstellung ein Energieeffizienz-Experte eingebunden sein, ebenso für jeden Antrag mit iSFP-Bonus. Nach Abschluss bestätigt er die technischen Mindestanforderungen und die förderfähigen Ausgaben. Eine darüber hinausgehende Baubegleitung ist freiwillig, wird aber gefördert.' },
      { q: 'Kann der Berater für Fahrplan und Baubegleitung derselbe sein?', a: 'Ja. Viele Eigentümer beauftragen denselben Berater, weil er das Haus schon kennt. Die beiden Leistungen werden aber getrennt gefördert: der Fahrplan über die Energieberatung für Wohngebäude, die Baubegleitung über die BEG. Achten Sie darauf, dass die Rechnungen die Leistungen getrennt ausweisen.' },
      { q: 'Wann muss ich den Berater beauftragen?', a: 'Planungsleistungen dürfen vor dem Förderantrag erbracht werden, ohne dass das Vorhaben als begonnen gilt. Sie können den Berater also früh einbinden, die Maßnahme planen lassen und dann beantragen. Den Vertrag mit dem Handwerksbetrieb schließen Sie mit Förder-Vorbehalt, und er muss bei Antragstellung vorliegen.' },
      { q: 'Zählen die Beraterkosten zur Höchstgrenze der Maßnahmen?', a: 'Nein. Fachplanung und Baubegleitung haben eine eigene Obergrenze. Sie mindern den Rahmen für Dämmung, Fenster und Lüftung nicht. Sie können also die Maßnahmen bis zur Höchstgrenze ausschöpfen und die Begleitung zusätzlich fördern lassen, im selben Antrag beim BAFA und ohne Abzug vom Rahmen.' },
    ],
    body: (H) => `<h2>Energieberater-Kosten: die Obergrenzen</h2>
${tab(H)}
<p>Die Grenzen stehen in Nummer 8.3.1 Buchstabe b der ${H.src('begem', 'Richtlinie BEG EM')}, der Fördersatz in Nummer 8.4. Der Zuschuss beträgt die Hälfte der förderfähigen Kosten. Beispiel: ein Honorar von ${H.eur(H.P.beg.fachplanung_efh * 0.8)} für ein Einfamilienhaus bringt ${H.eur(H.M.fachplanung(H.P.beg.fachplanung_efh * 0.8, 1).zuschuss)} Zuschuss; ein Honorar über der Obergrenze bringt nicht mehr als ${H.eur(H.P.beg.fachplanung_efh * H.P.beg.fachplanung_satz)}.</p>
<h2>Zwei Arten von Beraterkosten</h2>
<p>Die Beratung mit Sanierungsfahrplan fördert das ${H.src('bafaEbw', 'BAFA')} in einem eigenen Programm, mit ${H.pct(H.P.ebw.satz, 0)} und einer Obergrenze von ${H.eur(H.P.ebw.max_12)} bei Ein- und Zweifamilienhäusern; Einzelheiten unter ${H.a('isfp-foerderung', 'iSFP-Förderung')}. Fachplanung und Baubegleitung gehören dagegen zur Maßnahme und werden mit ihr beantragt. Ob sich der Fahrplan überhaupt lohnt, zeigt ${H.a('sanierungsfahrplan', 'der iSFP-Rechner')}.</p>
<h2>Was die Baubegleitung leistet</h2>
<p>Der Berater erstellt die technische Projektbeschreibung für den Antrag, prüft die Angebote auf die technischen Mindestanforderungen, kontrolliert die Ausführung auf der Baustelle und bestätigt nach Abschluss die Einhaltung. Fehler bei Dämmstärke, Anschlüssen oder Fensterwerten fallen so vor der Abnahme auf, nicht erst beim Verwendungsnachweis. Den Zuschuss für die Maßnahmen selbst rechnet ${H.a('bafa-foerderung', 'der BAFA-Rechner')}.</p>
<h2>Bei der Sanierung zum Effizienzhaus</h2>
<p>Wer mit dem ${H.a(`kfw-261`, `KfW-Kredit ${P.kfw261.nr}`)} saniert, erhält für Fachplanung und Baubegleitung ebenfalls ${H.pct(H.P.kfw261.bb_satz, 0)} als Tilgungszuschuss, nach dem ${H.src('merkblatt261', `Merkblatt ${P.kfw261.nr}`)}.</p>`,
  },
  en: {
    slug: 'energy-adviser-costs',
    nav: 'Adviser costs',
    card: 'What specialist planning and site supervision by the energy adviser cost after the BAFA grant.',
    title: 'Energy adviser costs: grant for planning and supervision',
    description: 'Energy adviser costs for a renovation in Germany: planning and site supervision funded at half, caps per house and home, versus the renovation roadmap.',
    h1: 'Energy adviser costs: what is left after the grant',
    intro: 'To see your energy adviser costs, enter the fee for specialist planning and site supervision and the number of homes. The tool shows the BAFA grant and your share.',
    resume: (H) => `A funded renovation needs an energy adviser twice. First for the advice, usually with a renovation roadmap, which BAFA subsidises through a separate programme. Then for the specialist planning and site supervision of the measures: the adviser plans the details, checks the technical minimum requirements, supervises the work and confirms the result. For this second service BAFA pays a ${H.pct(H.P.beg.fachplanung_satz, 0)} grant under the BEG EM guideline. Eligible cost is capped at €${H.num(H.P.beg.fachplanung_efh)} for one- and two-family houses and, from ${H.P.beg.fachplanung_mfh_ab_we} homes, at €${H.num(H.P.beg.fachplanung_we)} per home, with an overall maximum of €${H.num(H.P.beg.fachplanung_max)}. The grant comes on top of the grant for the measure and is claimed in the same application. For an efficiency house renovation with the KfW loan, site supervision also gets ${H.pct(H.P.kfw261.bb_satz, 0)} as a repayment grant.`,
    faqs: (H) => [
      { q: 'Is site supervision mandatory?', a: 'For envelope and building-services measures an energy efficiency expert must be involved in the application, as for any application with the iSFP bonus. On completion the expert confirms the technical minimum requirements and the eligible costs. Supervision beyond that is voluntary but funded.' },
      { q: 'Can the same adviser do the roadmap and the supervision?', a: 'Yes. Many owners hire the same adviser because they already know the house. The two services are funded separately, though: the roadmap through the residential energy advice programme, supervision through the BEG. Make sure the invoices show the services separately.' },
      { q: 'When must I hire the adviser?', a: 'Planning services may be provided before the grant application without the project counting as started. You can therefore involve the adviser early, have the measure planned and then apply. Sign with the contractor subject to the grant; that contract must exist when you apply.' },
      { q: 'Do adviser costs count against the ceiling for the measures?', a: 'No. Specialist planning and site supervision have their own cap. They do not reduce the room for insulation, windows and ventilation. You can use the full ceiling for the measures and have the supervision funded on top, in the same BAFA application.' },
    ],
    body: (H) => `<h2>The caps</h2>
${tab(H)}
<p>The caps are in number 8.3.1 letter b of the ${H.src('begem', 'BEG EM guideline')}, the rate in number 8.4. The grant is half the eligible cost. Example: a fee of €${H.num(H.P.beg.fachplanung_efh * 0.8)} for a detached house brings a €${H.num(H.M.fachplanung(H.P.beg.fachplanung_efh * 0.8, 1).zuschuss)} grant; a fee above the cap brings no more than €${H.num(H.P.beg.fachplanung_efh * H.P.beg.fachplanung_satz)}.</p>
<h2>Two kinds of adviser costs</h2>
<p>${H.src('bafaEbw', 'BAFA')} funds advice with a renovation roadmap through a separate programme, at ${H.pct(H.P.ebw.satz, 0)} and capped at €${H.num(H.P.ebw.max_12)} for one- and two-family houses; details under ${H.a('isfp-foerderung', 'iSFP funding')}. Specialist planning and site supervision, by contrast, belong to the measure and are applied for with it. Whether the roadmap pays at all is shown by ${H.a('sanierungsfahrplan', 'the iSFP tool')}.</p>
<h2>What supervision delivers</h2>
<p>The adviser draws up the technical project description for the application, checks quotes against the technical minimum requirements, inspects the work on site and confirms compliance on completion. Errors in insulation thickness, junctions or window values are thus caught before acceptance, not at the proof-of-use stage. The grant for the measures themselves is calculated by ${H.a('bafa-foerderung', 'the BAFA tool')}.</p>
<h2>For an efficiency house renovation</h2>
<p>Anyone renovating with ${H.a(`kfw-261`, `KfW loan ${P.kfw261.nr}`)} also gets ${H.pct(H.P.kfw261.bb_satz, 0)} of planning and supervision costs as a repayment grant, under ${H.src('merkblatt261', `information sheet ${P.kfw261.nr}`)}.</p>`,
  },
});
