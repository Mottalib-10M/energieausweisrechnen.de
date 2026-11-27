import { defineGuide, type Helpers } from '../lib/guide-types';
import { P } from '../lib/engine/params';

const bsp = (H: Helpers) => {
  const V = H.P.exemple.valeurs;
  const k = V.daemmung + V.fenster;
  return {
    k,
    eh55: H.M.kfw261({ stufe: '55', nh: false, wpb: false, sersan: false, kredit: k, we: V.we }),
    eh70: H.M.kfw261({ stufe: '70', nh: false, wpb: false, sersan: false, kredit: k, we: V.we }),
    bafa: H.M.begZuschuss({ daemmung: k, fenster: 0, anlage: 0, we: V.we, isfp: true, wpb: false }),
  };
};

export default defineGuide({
  id: 'kfw-foerderung-sanierung',
  group: 'foerderung',
  order: 4,
  mini: 'vergleich',
  tool: 'mini',
  miniHref: 'kfw-261',
  related: [`kfw-261`, 'bafa-foerderung', 'sanierungsfahrplan'],
  sources: ['begem', 'merkblatt261', 'kfw261', 'bafaHuelle'],
  de: {
    slug: 'kfw-foerderung-sanierung',
    nav: 'KfW oder BAFA?',
    card: 'Ob die Komplettsanierung mit KfW-Kredit oder Einzelmaßnahmen mit BAFA-Zuschuss mehr bringt.',
    title: 'KfW Förderung Sanierung: Effizienzhaus oder BAFA-Zuschuss?',
    description: 'KfW-Förderung für die Sanierung oder BAFA-Zuschuss für Einzelmaßnahmen? Tilgungszuschuss je Effizienzhaus-Stufe gegen Zuschuss mit iSFP-Bonus, mit Beispiel.',
    h1: 'KfW-Förderung für die Sanierung oder BAFA-Zuschuss?',
    intro: 'Für den Vergleich von KfW-Förderung und BAFA bei der Sanierung geben Sie die Kosten an der Gebäudehülle, die erreichbare Effizienzhaus-Stufe und ob Sie einen Sanierungsfahrplan haben ein. Der Rechner zeigt, welcher Förderweg den höheren Zuschuss bringt.',
    resume: (H) => {
      const b = bsp(H);
      return `Für die energetische Sanierung eines Wohnhauses gibt es zwei Wege aus der Bundesförderung für effiziente Gebäude. Die KfW fördert die Sanierung zum Effizienzhaus mit dem Kredit ${P.kfw261.nr} und einem Tilgungszuschuss, der von der erreichten Stufe abhängt. Das BAFA fördert einzelne Maßnahmen mit einem direkten Zuschuss von ${H.pct(H.P.beg.satz_huelle, 0)}, mit Sanierungsfahrplan mehr. Für dieselben Kosten ist nur ein Weg möglich. Seit September 2026 haben sich die Gewichte verschoben: für Effizienzhaus 85 und 70 gibt es ohne Bonus keinen Tilgungszuschuss mehr. <!--ex-->Im Beispiel kosten Fassade und Fenster ${H.eur(b.k)}: Effizienzhaus 55 bringt ${H.eur(b.eh55.zuschuss)} Tilgungszuschuss, Effizienzhaus 70 ${H.eur(b.eh70.zuschuss)}, die Einzelmaßnahmen mit Fahrplan ${H.eur(b.bafa.zuschuss)}.<!--/ex--> Dazu kommt, dass ein Effizienzhaus meist eine Heizung mit mindestens ${H.pct(H.P.kfw261.ee_anteil, 0)} erneuerbarer Wärme voraussetzt. Der Vergleich ersetzt keine Planung durch einen Energieeffizienz-Experten.`;
    },
    faqs: (H) => [
      { q: 'Wann lohnt sich das Effizienzhaus?', a: 'Wenn ohnehin eine umfassende Sanierung mit neuer Heizung ansteht und das Haus mindestens die Stufe 55 erreicht, oder wenn Boni wie die Nachhaltigkeitsklasse oder der WPB-Bonus greifen. Der Kredit bietet zudem eine Finanzierung großer Summen. Für Stufe 85 oder 70 ohne Bonus bleibt nur der zinsgünstige Kredit.' },
      { q: 'Wann sind Einzelmaßnahmen besser?', a: 'Wenn Sie schrittweise sanieren, nur einzelne Bauteile erneuern oder die Heizung schon erneuerbar ist. Der BAFA-Zuschuss kommt ohne Kredit aus, und mit einem Sanierungsfahrplan steigen Grenzen und Bonus. Über mehrere Kalenderjahre verteilt, lassen sich die Höchstgrenzen zudem mehrfach nutzen, jeweils mit eigenem Antrag.' },
      { q: 'Kann ich erst Einzelmaßnahmen machen und später zum Effizienzhaus sanieren?', a: 'Ja, aber dieselben Kosten dürfen nicht doppelt gefördert werden. Bereits mit Zuschuss geförderte Bauteile zählen später nicht noch einmal zu den förderfähigen Kosten des Effizienzhauses. Ein Sanierungsfahrplan hilft, die Reihenfolge so zu planen, dass jeder Schritt zum Ziel passt und nichts doppelt gebaut wird.' },
      { q: 'Was ist mit dem Steuerbonus?', a: `Selbstnutzer können für Einzelmaßnahmen statt des Zuschusses die Steuerermäßigung nach § 35c EStG wählen, bis zu ${H.eur(H.P.st35c.gesamt)} je Objekt. Für dieselbe Maßnahme schließt sie jede andere Förderung aus. Den Vergleich für Fenster zeigt unser Rechner zum Fenstertausch, der beide Wege nebeneinanderstellt.` },
    ],
    body: (H) => {
      const b = bsp(H);
      return `<h2>KfW-Förderung der Sanierung und BAFA im Überblick</h2>
${H.table(['', `KfW ${P.kfw261.nr} (Effizienzhaus)`, 'BAFA (Einzelmaßnahmen)'], [
  ['Form', 'Kredit mit Tilgungszuschuss', 'direkter Zuschuss'],
  ['Höhe', `${H.pct(H.P.kfw261.tz['55'], 0)} bei EH 55, ${H.pct(H.P.kfw261.tz['40'], 0)} bei EH 40, plus Boni`, `${H.pct(H.P.beg.satz_huelle, 0)}, mit iSFP mehr`],
  ['Obergrenze', `${H.eur(H.P.kfw261.kredit_max)} Kredit je Wohnung`, `${H.eur(H.P.beg.hoechst[0])} Kosten je Jahr (erste Wohnung)`],
  ['Voraussetzung', `${H.pct(H.P.kfw261.ee_anteil, 0)} erneuerbare Wärme, Effizienzhaus-Nachweis`, 'technische Mindestanforderungen je Bauteil'],
  ['Antrag', 'über die Hausbank', 'im BAFA-Portal'],
], 'KfW und BAFA im Vergleich', ['l', 'l', 'l'])}
<p>Quellen: ${H.src('merkblatt261', `KfW-Merkblatt ${P.kfw261.nr}`)} vom September 2026 und ${H.src('begem', 'Richtlinie BEG EM')} vom August 2026; den Abgrenzungsgrundsatz regelt Nummer 8.6 der Richtlinie.</p>
<h2>Das Beispiel</h2>
<p>Bei Kosten von ${H.eur(b.k)} für Fassade und Fenster brächte ein Effizienzhaus 55 einen Tilgungszuschuss von ${H.eur(b.eh55.zuschuss)}, ein Effizienzhaus 70 ${H.eur(b.eh70.zuschuss)}. Die Einzelmaßnahmen mit Sanierungsfahrplan bringen ${H.eur(b.bafa.zuschuss)}. Die Rechnung ist bewusst vereinfacht: ein echtes Effizienzhaus kostet mehr, weil meist auch Dach, Keller und Heizung dazugehören, und der Kredit deckt diese Kosten mit ab. Für eine belastbare Entscheidung braucht es die Berechnung eines Energieeffizienz-Experten.</p>
<h2>Entscheidungshilfe</h2>
<p>Die KfW lohnt sich vor allem bei Komplettsanierungen auf Stufe 55 oder 40 und bei Gebäuden, die Boni erhalten. Das BAFA lohnt sich bei schrittweiser Sanierung und wenn nur die Hülle angegangen wird. In beiden Fällen ist der ${H.a('sanierungsfahrplan', 'Sanierungsfahrplan')} die Grundlage. Den Tilgungszuschuss für alle Stufen und Boni rechnet ${H.a(`kfw-261`, `der KfW-261-Rechner`)}, den Zuschuss für Einzelmaßnahmen ${H.a('bafa-foerderung', 'der BAFA-Rechner')}. Aktuelle Zinsen nennt die ${H.src('kfw261', 'KfW')}; die Hinweise des ${H.src('bafaHuelle', 'BAFA')} zur Gebäudehülle ergänzen die Richtlinie.</p>`;
    },
  },
  en: {
    slug: 'kfw-or-bafa-renovation',
    nav: 'KfW or BAFA?',
    card: 'Whether a full renovation with a KfW loan or single measures with a BAFA grant pays more.',
    title: 'KfW renovation funding or BAFA grant: which pays more?',
    description: 'KfW funding for a full renovation or a BAFA grant for individual measures? Repayment grant per efficiency level versus grant with iSFP bonus, with example.',
    h1: 'KfW renovation funding or BAFA grant: which suits you?',
    intro: 'Enter the envelope costs, the efficiency house level you can reach and whether you have a renovation roadmap. The tool shows which funding route brings the larger grant.',
    resume: (H) => {
      const b = bsp(H);
      return `Germany’s federal programme for efficient buildings offers two routes for renovating a home. KfW funds renovation to an efficiency house with loan ${P.kfw261.nr} and a repayment grant that depends on the level reached. BAFA funds individual measures with a direct ${H.pct(H.P.beg.satz_huelle, 0)} grant, more with a renovation roadmap. Only one route is possible for the same costs. Since September 2026 the balance has shifted: efficiency houses 85 and 70 get no repayment grant without a bonus. <!--ex-->In the example façade and windows cost €${H.num(b.k)}: efficiency house 55 brings a €${H.num(b.eh55.zuschuss)} repayment grant, efficiency house 70 €${H.num(b.eh70.zuschuss)}, individual measures with a roadmap €${H.num(b.bafa.zuschuss)}.<!--/ex--> On top, an efficiency house usually requires heating with at least ${H.pct(H.P.kfw261.ee_anteil, 0)} renewable heat. The comparison does not replace planning by an energy efficiency expert.`;
    },
    faqs: (H) => [
      { q: 'When is the efficiency house worth it?', a: 'When a comprehensive renovation with new heating is due anyway and the house reaches at least level 55, or when bonuses such as the sustainability class or the WPB bonus apply. The loan also finances large sums. For level 85 or 70 without a bonus only the low-interest loan remains.' },
      { q: 'When are individual measures better?', a: 'When you renovate step by step, renew only some building parts, or the heating is already renewable. The BAFA grant needs no loan, and with a roadmap the ceilings and the bonus rise. Spread over several calendar years, the ceilings can be used more than once.' },
      { q: 'Can I do single measures first and an efficiency house later?', a: 'Yes, but the same costs may not be funded twice. Parts already funded with a grant do not count again towards the efficiency house’s eligible costs. A renovation roadmap helps plan the sequence so that each step fits the goal.' },
      { q: 'What about the tax credit?', a: `Owner-occupiers can choose the section 35c income tax reduction instead of the grant for individual measures, up to €${H.num(H.P.st35c.gesamt)} per property. For the same measure it rules out any other funding. The comparison for windows is in our window replacement tool.` },
    ],
    body: (H) => {
      const b = bsp(H);
      return `<h2>KfW renovation funding and BAFA grant at a glance</h2>
${H.table(['', `KfW ${P.kfw261.nr} (efficiency house)`, 'BAFA (individual measures)'], [
  ['Form', 'loan with repayment grant', 'direct grant'],
  ['Amount', `${H.pct(H.P.kfw261.tz['55'], 0)} at EH 55, ${H.pct(H.P.kfw261.tz['40'], 0)} at EH 40, plus bonuses`, `${H.pct(H.P.beg.satz_huelle, 0)}, more with iSFP`],
  ['Cap', `€${H.num(H.P.kfw261.kredit_max)} loan per home`, `€${H.num(H.P.beg.hoechst[0])} cost per year (first home)`],
  ['Condition', `${H.pct(H.P.kfw261.ee_anteil, 0)} renewable heat, efficiency house proof`, 'technical minimum per building part'],
  ['Application', 'through your bank', 'on the BAFA portal'],
], 'KfW and BAFA compared', ['l', 'l', 'l'])}
<p>Sources: ${H.src('merkblatt261', `KfW information sheet ${P.kfw261.nr}`)} of September 2026 and the ${H.src('begem', 'BEG EM guideline')} of August 2026; number 8.6 of the guideline sets the rule against double funding.</p>
<h2>The example</h2>
<p>With €${H.num(b.k)} of costs for façade and windows, an efficiency house 55 would bring a €${H.num(b.eh55.zuschuss)} repayment grant, an efficiency house 70 €${H.num(b.eh70.zuschuss)}. The individual measures with a roadmap bring €${H.num(b.bafa.zuschuss)}. The calculation is deliberately simplified: a real efficiency house costs more, because roof, basement and heating are usually included, and the loan covers those costs too. A sound decision needs an energy efficiency expert’s calculation.</p>
<h2>Deciding</h2>
<p>KfW pays off mainly for full renovations to level 55 or 40 and for buildings that earn bonuses. BAFA pays off for step-by-step renovation and when only the envelope is tackled. Either way the ${H.a('sanierungsfahrplan', 'renovation roadmap')} is the basis. The repayment grant for all levels and bonuses is calculated by ${H.a(`kfw-261`, `the KfW ${P.kfw261.nr} tool`)}, the grant for individual measures by ${H.a('bafa-foerderung', 'the BAFA tool')}. Current rates are published by ${H.src('kfw261', 'KfW')}; ${H.src('bafaHuelle', 'BAFA')}’s notes on the building envelope supplement the guideline.</p>`;
    },
  },
});
