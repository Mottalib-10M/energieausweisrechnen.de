import { defineGuide, type Helpers } from '../lib/guide-types';

const bsp = (H: Helpers) => H.M.geschossdecke({ we: 1, selbst2002: true, wechsel: true, wechselJahr: 2026, wechselMonat: 5 });

export default defineGuide({
  id: 'dach-sanieren-kosten',
  group: 'bauteile',
  order: 3,
  mini: 'dach',
  tool: 'mini',
  miniHref: 'bafa-foerderung',
  related: ['fassadendaemmung-kosten', 'bafa-foerderung', 'fenster-austauschen-kosten'],
  sources: ['gmodg35', 'gmodg108', 'begem', 'estg35c'],
  de: {
    slug: 'dach-sanieren-kosten',
    nav: 'Dach und Decke',
    card: 'Ob Sie die oberste Geschossdecke dämmen müssen, bis wann, und welche Förderung es dafür gibt.',
    title: 'Dach sanieren: Dämmpflicht für die oberste Geschossdecke',
    description: 'Dach sanieren und dämmen: wann die Nachrüstpflicht für die oberste Geschossdecke greift, Frist nach Eigentümerwechsel, Ausnahmen, Bußgeld, BAFA-Zuschuss.',
    h1: 'Dach sanieren: müssen Sie die oberste Geschossdecke dämmen?',
    intro: 'Bevor Sie das Dach sanieren: geben Sie die Zahl der Wohnungen ein, ob der Eigentümer am 1. Februar 2002 selbst dort wohnte und wann das Haus erstmals den Eigentümer gewechselt hat. Der Rechner nennt Pflicht und Frist.',
    resume: (H) => `Das Gebäudemodernisierungsgesetz verpflichtet Eigentümer, eine oberste Geschossdecke zu dämmen, die den Mindestwärmeschutz nicht erfüllt. Ziel ist ein Wärmedurchgangskoeffizient von höchstens ${H.num(H.P.recht.geschoss_u, 2)} W/(m²K). Die Pflicht gilt als erfüllt, wenn stattdessen das Dach darüber gedämmt ist. Für Häuser mit höchstens ${H.P.recht.geschoss_we_max} Wohnungen, von denen der Eigentümer am 1. Februar 2002 eine selbst bewohnte, gilt eine Sonderregel: die Pflicht trifft erst den neuen Eigentümer nach dem ersten Eigentümerwechsel, mit einer Frist von ${H.P.recht.geschoss_frist_jahre} Jahren. Wer ein solches Haus im Mai 2026 kauft, muss also bis Mai ${bsp(H).frist?.slice(0, 4)} dämmen. Selbstnutzer kleiner Häuser sind befreit, soweit sich die Dämmung nicht in angemessener Frist durch die Ersparnis bezahlt macht. Verstöße können mit einem Bußgeld bis ${H.eur(H.P.recht.bussgeld_daemmung)} geahndet werden. Für eine Dämmung, die über das Pflichtniveau hinausgeht, zahlt das BAFA einen Zuschuss.`,
    faqs: (H) => [
      { q: 'Was heißt »Mindestwärmeschutz« bei der Decke?', a: 'Gemeint ist das Niveau der Norm ${H.P.recht.din_mindest}. Ungedämmte Holzbalkendecken älterer Häuser erfüllen es häufig nicht; eine pauschale Grenze nach Baujahr gibt es aber nicht. Ob Ihre Decke betroffen ist, kann ein Energieberater oder der Aussteller eines Bedarfsausweises anhand des Aufbaus beurteilen.' },
      { q: 'Wird die Pflichtdämmung gefördert?', a: `Der BAFA-Zuschuss setzt voraus, dass die Maßnahme die technischen Mindestanforderungen der Förderung erfüllt. Für die oberste Geschossdecke ist das ein U-Wert von höchstens ${H.num(H.P.tma.geschossdecke, 2)} W/(m²K), also deutlich besser als das gesetzliche Pflichtniveau von ${H.num(H.P.recht.geschoss_u, 2)}. Wer nur das Minimum dämmt, bekommt keinen Zuschuss.` },
      { q: 'Gilt die Frist auch bei Erbschaft?', a: 'Ja. Das Gesetz spricht von einem Eigentümerwechsel und unterscheidet nicht nach dem Grund; erfasst ist deshalb nach dem Wortlaut auch der Übergang durch Erbschaft oder Schenkung. Die Frist von zwei Jahren läuft ab dem ersten Übergang nach dem 1. Februar 2002. Wer ein Haus geerbt hat, dessen Vorbesitzer es seit langem bewohnte, sollte das Datum des Erbfalls prüfen.' },
      { q: 'Muss ich auch die Fassade dämmen?', a: 'Nein, eine allgemeine Pflicht zur Fassadendämmung gibt es nicht. Wer die Außenwand aber ohnehin erneuert, etwa den Putz großflächig, muss die Anforderungen an die Dämmung einhalten. Ob sich eine freiwillige Fassadendämmung mit Förderung lohnt und wann Sie beantragen sollten, zeigt unser Rechner zur Fassade.' },
    ],
    body: (H) => `<h2>Die Pflicht nach § 35 GModG</h2>
<p>${H.src('gmodg35', '§ 35 Abs. 1 GModG')} gilt für Wohngebäude und für Nichtwohngebäude, die jährlich mindestens vier Monate auf mindestens 19 Grad beheizt werden. Oberste Geschossdecken, die den Mindestwärmeschutz nach ${H.P.recht.din_mindest} nicht erfüllen, sind so zu dämmen, dass der U-Wert ${H.num(H.P.recht.geschoss_u, 2)} W/(m²K) nicht überschreitet. Ist die Dämmstärke in Balkenzwischenräumen technisch begrenzt, genügt die höchstmögliche Dicke mit einem vorgegebenen Dämmstoff.</p>
<h2>Die Sonderregel für kleine selbst genutzte Häuser</h2>
<p>Nach § 35 Abs. 3 trifft die Pflicht bei Häusern mit höchstens ${H.P.recht.geschoss_we_max} Wohnungen, von denen der Eigentümer am 1. Februar 2002 eine selbst bewohnte, erst den neuen Eigentümer. Die Frist beträgt ${H.P.recht.geschoss_frist_jahre} Jahre ab dem ersten Eigentümerwechsel nach diesem Datum. Hat das Haus schon 2010 den Besitzer gewechselt, lief die Frist 2012 ab; die Pflicht besteht seitdem auch für alle späteren Eigentümer. Nach Abs. 4 entfällt die Pflicht für Selbstnutzer solcher Häuser, soweit sich die Aufwendungen nicht in angemessener Frist durch Einsparungen erwirtschaften lassen.</p>
<h2>Bußgeld</h2>
<p>Wer die Pflicht nicht erfüllt, handelt nach ${H.src('gmodg108', '§ 108 GModG')} ordnungswidrig; der Rahmen reicht bis ${H.eur(H.P.recht.bussgeld_daemmung)}. Zuständig für den Vollzug sind die Behörden der Länder.</p>
<h2>Dach sanieren mit Förderung: mehr als das Minimum</h2>
<p>Die ${H.src('begem', 'Richtlinie BEG EM')} fördert die Dämmung von Dach und oberster Geschossdecke mit ${H.pct(H.P.beg.satz_huelle, 0)}, wenn die Decke einen U-Wert von höchstens ${H.num(H.P.tma.geschossdecke, 2)} W/(m²K) erreicht, ein Schrägdach ${H.num(H.P.tma.schraegdach, 2)}. Für Häuser, die zu den energetisch schlechtesten gehören, ist ein Zusatzbonus (WPB-Bonus) angekündigt, aber noch nicht beantragbar; den Stand zeigt ${H.a('fassadendaemmung-kosten', 'der Rechner zur Fassadendämmung')}. Selbstnutzer können stattdessen den Steuerbonus nach ${H.src('estg35c', '§ 35c EStG')} nutzen, der auch die Dämmung von Geschossdecken umfasst; den Vergleich für Fenster zeigt ${H.a('fenster-austauschen-kosten', 'der Rechner zum Fenstertausch')}. Den Zuschuss für die Kombination mehrerer Bauteile rechnet ${H.a('bafa-foerderung', 'der BAFA-Rechner')}.</p>`,
  },
  en: {
    slug: 'roof-insulation-duty',
    nav: 'Roof and ceiling',
    card: 'Whether you must insulate the top-floor ceiling, by when, and what funding exists.',
    title: 'Roof renovation in Germany: top-floor ceiling insulation',
    description: 'Insulating the roof in Germany: when the retrofit duty for the top-floor ceiling applies, deadline after a change of owner, exemptions, fines, BAFA grant.',
    h1: 'Roof renovation: must you insulate the top-floor ceiling?',
    intro: 'Before a roof renovation, enter the number of homes, whether the owner lived there on 1 February 2002 and when the house first changed hands. The tool gives the duty and the deadline.',
    resume: (H) => `The Building Modernisation Act obliges owners to insulate a top-floor ceiling that does not meet the minimum thermal protection. The target is a heat transfer coefficient of at most ${H.num(H.P.recht.geschoss_u, 2)} W/(m²K). The duty is met if the roof above is insulated instead. A special rule applies to houses with at most ${H.P.recht.geschoss_we_max} homes, one of which the owner lived in on 1 February 2002: the duty only falls on the new owner after the first change of ownership, with a ${H.P.recht.geschoss_frist_jahre}-year deadline. Anyone buying such a house in May 2026 must therefore insulate by May ${bsp(H).frist?.slice(0, 4)}. Owner-occupiers of small houses are exempt where the insulation does not pay for itself through savings within a reasonable period. Breaches can be fined up to €${H.num(H.P.recht.bussgeld_daemmung)}. BAFA pays a grant for insulation that goes beyond the mandatory level.`,
    faqs: (H) => [
      { q: 'What does “minimum thermal protection” mean for the ceiling?', a: 'It refers to the level of standard ${H.P.recht.din_mindest}. Uninsulated timber-beam ceilings in older houses often do not meet it; there is no blanket cut-off by year of construction. Whether your ceiling is affected can be judged by an energy adviser or the issuer of a demand certificate.' },
      { q: 'Is the mandatory insulation funded?', a: `The BAFA grant requires the measure to meet the funding’s technical minimum requirements. For the top-floor ceiling that is a U value of at most ${H.num(H.P.tma.geschossdecke, 2)} W/(m²K), well beyond the legal minimum of ${H.num(H.P.recht.geschoss_u, 2)}. Insulating only to the minimum brings no grant.` },
      { q: 'Does the deadline apply on inheritance?', a: 'Yes. The law speaks of a change of owner without distinguishing the reason; on its wording it therefore also covers transfer by inheritance or gift. The two-year deadline runs from the first transfer after 1 February 2002. Anyone who inherited a house the previous owner had lived in for a long time should check the date of the inheritance.' },
      { q: 'Must I insulate the façade too?', a: 'No, there is no general duty to insulate the façade. But anyone renewing the outer wall anyway, for example large areas of render, must meet the insulation requirements. Whether voluntary façade insulation with funding pays is shown by our façade tool.' },
    ],
    body: (H) => `<h2>The duty under section 35 GModG</h2>
<p>${H.src('gmodg35', 'Section 35(1) GModG')} applies to residential buildings and to non-residential buildings heated to at least 19 degrees for at least four months a year. Top-floor ceilings that miss the minimum thermal protection under ${H.P.recht.din_mindest} must be insulated so that the U value does not exceed ${H.num(H.P.recht.geschoss_u, 2)} W/(m²K). Where insulation thickness between beams is technically limited, the greatest possible thickness with a specified material is enough.</p>
<h2>The special rule for small owner-occupied houses</h2>
<p>Under section 35(3), for houses with at most ${H.P.recht.geschoss_we_max} homes, one of which the owner lived in on 1 February 2002, the duty only falls on the new owner. The deadline is ${H.P.recht.geschoss_frist_jahre} years from the first change of ownership after that date. If the house changed hands in 2010, the deadline expired in 2012; the duty has applied to every later owner since. Under subsection 4 the duty lapses for owner-occupiers of such houses where the costs cannot be recovered through savings within a reasonable period.</p>
<h2>Fines</h2>
<p>Failing to meet the duty is an administrative offence under ${H.src('gmodg108', 'section 108 GModG')}, with fines of up to €${H.num(H.P.recht.bussgeld_daemmung)}. Enforcement lies with the authorities of the federal states.</p>
<h2>Roof renovation funding: more than the minimum</h2>
<p>The ${H.src('begem', 'BEG EM guideline')} funds roof and top-floor ceiling insulation at ${H.pct(H.P.beg.satz_huelle, 0)} if the ceiling reaches a U value of at most ${H.num(H.P.tma.geschossdecke, 2)} W/(m²K), or ${H.num(H.P.tma.schraegdach, 2)} for a pitched roof. For houses among the worst performers an extra bonus (WPB bonus) is announced but not open yet; the current position is shown by ${H.a('fassadendaemmung-kosten', 'the façade insulation tool')}. Owner-occupiers can use the ${H.src('estg35c', 'section 35c')} tax credit instead, which also covers ceiling insulation; the comparison for windows is in ${H.a('fenster-austauschen-kosten', 'the window replacement tool')}. The grant for several building parts combined is calculated by ${H.a('bafa-foerderung', 'the BAFA tool')}.</p>`,
  },
});
