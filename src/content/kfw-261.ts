import { defineGuide, type Helpers } from '../lib/guide-types';
import { P } from '../lib/engine/params';

const tab = (H: Helpers) => {
  const de = H.lang === 'de';
  const K = H.P.kfw261;
  const stufen: Array<[string, string]> = [['denkmal', de ? 'Denkmal' : 'Listed'], ['85', 'EH 85'], ['70', 'EH 70'], ['55', 'EH 55'], ['40', 'EH 40']];
  const rows = stufen.map(([s, n]) => [n, H.pct((K.tz as Record<string, number>)[s], 0), H.pct((K.tz as Record<string, number>)[s] + K.nh, 0), K.wpb_stufen.includes(s) ? `+${H.pct(K.wpb, 0)}` : '–', (K.sersan as Record<string, number>)[s] ? `+${H.pct((K.sersan as Record<string, number>)[s], 0)}` : '–']);
  return H.table(de ? ['Stufe', 'EE', 'NH', 'WPB', 'SerSan'] : ['Level', 'EE', 'NH', 'WPB', 'Serial'], rows, de ? `Tilgungszuschuss KfW ${P.kfw261.nr}, Stand 09/2026` : `KfW ${P.kfw261.nr} repayment grant, 09/2026`, ['l', 'r', 'r', 'r', 'r']);
};
const bsp = (H: Helpers) => H.M.kfw261({ stufe: '55', nh: false, wpb: false, sersan: false, kredit: H.P.exemple.valeurs.kredit, we: 1 });

export default defineGuide({
  id: `kfw-261`,
  group: 'foerderung',
  order: 3,
  mini: 'kfw261',
  tool: 'mini',
  miniHref: 'kfw-foerderung-sanierung',
  related: ['kfw-foerderung-sanierung', 'bafa-foerderung', 'energieberater-kosten'],
  sources: ['kfw261', 'merkblatt261', 'begem'],
  de: {
    slug: `kfw-261`,
    nav: `KfW ${P.kfw261.nr}`,
    card: `Ihr Tilgungszuschuss im KfW-Kredit ${P.kfw261.nr} je Effizienzhaus-Stufe, mit den Boni seit September 2026.`,
    title: `KfW ${P.kfw261.nr}: Tilgungszuschuss je Effizienzhaus-Stufe ab 09/2026`,
    description: `KfW-Kredit ${P.kfw261.nr} zum Effizienzhaus: Tilgungszuschuss je Stufe seit September 2026, keiner mehr für EH 85 und 70, Boni für NH, WPB und serielle Sanierung.`,
    h1: `KfW ${P.kfw261.nr}: Ihr Tilgungszuschuss`,
    intro: `Für den Kredit KfW ${P.kfw261.nr} wählen Sie die Effizienzhaus-Stufe, die Ihr Haus nach der Sanierung erreicht, und den Kreditbetrag. Der Rechner zeigt den Tilgungszuschuss nach dem Merkblatt vom September 2026.`,
    resume: (H) => `Mit dem Kredit ${P.kfw261.nr} fördert die KfW die Sanierung eines Wohngebäudes zum Effizienzhaus. Der Kredit beträgt bis zu ${H.eur(H.P.kfw261.kredit_max)} je Wohnung. Nach dem Nachweis der erreichten Stufe gibt es einen Tilgungszuschuss, der die Restschuld mindert. Seit dem Merkblatt vom September 2026 gelten neue Sätze: Effizienzhaus 85 und 70 erhalten keinen Grund-Tilgungszuschuss mehr, Effizienzhaus 55 erhält ${H.pct(H.P.kfw261.tz['55'], 0)}, Effizienzhaus 40 ${H.pct(H.P.kfw261.tz['40'], 0)}, ein Denkmal ${H.pct(H.P.kfw261.tz.denkmal, 0)}. Dazu kommen Boni: ${H.pct(H.P.kfw261.nh, 0)} für die Nachhaltigkeitsklasse, ${H.pct(H.P.kfw261.wpb, 0)} für Worst Performing Buildings ab Stufe 70, und für serielle Sanierung bis zu ${H.pct(H.P.kfw261.sersan['55'], 0)}. Jede Stufe setzt voraus, dass mindestens ${H.pct(H.P.kfw261.ee_anteil, 0)} der Wärme aus erneuerbaren Energien oder unvermeidbarer Abwärme stammen. <!--ex-->Im Beispiel ergibt ein Kredit von ${H.eur(H.P.exemple.valeurs.kredit)} für Effizienzhaus 55 einen Zuschuss von ${H.eur(bsp(H).zuschuss)}, der direkt auf die Restschuld angerechnet wird.<!--/ex-->`,
    faqs: (H) => [
      { q: 'Warum gibt es für Effizienzhaus 70 keinen Zuschuss mehr?', a: 'Das Merkblatt vom September 2026 nimmt die Stufen 70 EE und 85 EE ausdrücklich vom Tilgungszuschuss aus. Es bleibt der zinsgünstige Kredit. Mit der Nachhaltigkeitsklasse, dem WPB-Bonus oder der seriellen Sanierung kann aber auch Stufe 70 wieder einen Zuschuss erhalten.' },
      { q: 'Wie hoch sind die Zinsen?', a: 'Die KfW legt die Zinsen tagesaktuell fest und veröffentlicht sie in ihrer Konditionenübersicht. Wir nennen sie hier nicht, weil sie sich häufig ändern und auf der Programmseite bei unserer Prüfung nicht angezeigt wurden. Fragen Sie Ihre Bank nach dem aktuellen Satz für Ihre Laufzeit und Zinsbindung.' },
      { q: 'Wie beantrage ich den Kredit?', a: 'Über eine Bank Ihrer Wahl, vor Beginn des Vorhabens. Ein Energieeffizienz-Experte muss die Planung bestätigen und nach Abschluss die erreichte Stufe nachweisen. Erst mit diesem Nachweis wird der Tilgungszuschuss gutgeschrieben; eine Auszahlung in bar oder eine Überweisung ist nicht möglich.' },
      { q: 'Kann ich zusätzlich den BAFA-Zuschuss nehmen?', a: `Nicht für dieselben Kosten. Die Sanierung zum Effizienzhaus wird über die KfW gefördert, Einzelmaßnahmen über das BAFA. Die gesamte öffentliche Förderung aller Stellen darf ${H.pct(H.P.beg.kumulierung_max, 0)} der förderfähigen Kosten nicht übersteigen. Welcher Weg mehr bringt, zeigt unser Vergleich von Effizienzhaus und einzelnen Maßnahmen.` },
    ],
    body: (H) => `<h2>Die Sätze seit September 2026</h2>
${tab(H)}
<p>Die Werte stehen im ${H.src('merkblatt261', `KfW-Merkblatt ${P.kfw261.nr}`)}, gültig für Anträge ab dem 24. September 2026. »EE« steht für die Erneuerbare-Energien-Klasse, die jede Stufe voraussetzt, »NH« für die Nachhaltigkeitsklasse mit Zertifikat nach dem Qualitätssiegel Nachhaltiges Gebäude Plus. »WPB« steht für Worst Performing Building, ein sehr schlechtes Haus (Bedarfsausweis Klasse ${P.beg.wpb_kriterien.klasse} oder Endenergiebedarf ab ${P.beg.wpb_kriterien.endenergie_ab} kWh/(m²·a)); »SerSan« für die serielle Sanierung mit vorgefertigten Fassaden- oder Dachelementen. Der WPB-Bonus gilt nicht für das Denkmal, die Boni sind untereinander kumulierbar.</p>
<h2>Wie der Zuschuss wirkt</h2>
<p>Der Tilgungszuschuss wird auf den bewilligten Kreditbetrag berechnet und nach Nachweis der erreichten Stufe der Restschuld gutgeschrieben. Er verkürzt also die Laufzeit oder senkt die Raten; ausgezahlt wird er nicht. Im Beispiel mindert ein Zuschuss von ${H.eur(bsp(H).zuschuss)} den Kredit von ${H.eur(bsp(H).kredit)} auf ${H.eur(bsp(H).rest)}. Für Fachplanung und Baubegleitung gibt es zusätzlich ${H.pct(H.P.kfw261.bb_satz, 0)} als Tilgungszuschuss, siehe ${H.a('energieberater-kosten', 'Energieberater-Kosten')}.</p>
<h2>Voraussetzungen</h2>
<p>Gefördert wird die Sanierung bestehender Wohngebäude und der Ersterwerb frisch sanierter Gebäude. Nach der Sanierung müssen erneuerbare Energien oder unvermeidbare Abwärme mindestens ${H.pct(H.P.kfw261.ee_anteil, 0)} des Wärme- und Kältebedarfs decken. Der Antrag läuft über die Hausbank vor Vorhabenbeginn; die Regeln dazu stehen auch in der ${H.src('begem', 'Richtlinie BEG')}. Aktuelle Informationen und Zinsen nennt die ${H.src('kfw261', 'Programmseite der KfW')}.</p>
<h2>KfW oder BAFA?</h2>
<p>Für ein Effizienzhaus muss meist auch die Heizung erneuert werden, und die Stufen 85 und 70 bringen ohne Bonus keinen Zuschuss mehr. Wer nur Hülle und Fenster saniert, fährt mit dem BAFA-Zuschuss oft besser. Den Vergleich rechnet ${H.a('kfw-foerderung-sanierung', 'der Rechner KfW gegen BAFA')}, den Zuschuss für Einzelmaßnahmen ${H.a('bafa-foerderung', 'der BAFA-Rechner')}.</p>`,
  },
  en: {
    slug: `kfw-261`,
    nav: `KfW ${P.kfw261.nr}`,
    card: `Your repayment grant on KfW loan ${P.kfw261.nr} per efficiency house level, with the bonuses since September 2026.`,
    title: `KfW ${P.kfw261.nr}: repayment grant per efficiency level since 09/2026`,
    description: `KfW loan ${P.kfw261.nr} for renovating to an efficiency house: repayment grant per level since September 2026, none for EH 85 and 70, bonuses for NH, WPB, serial work.`,
    h1: `KfW ${P.kfw261.nr}: your repayment grant`,
    intro: `For loan KfW ${P.kfw261.nr}, choose the efficiency house level your home reaches after the renovation and the loan amount. The tool shows the repayment grant under the September 2026 information sheet.`,
    resume: (H) => `With loan ${P.kfw261.nr}, KfW, the German state development bank, funds renovating a residential building to an efficiency house (Effizienzhaus) standard. The loan is up to €${H.num(H.P.kfw261.kredit_max)} per home. Once the level reached is proven, a repayment grant reduces the outstanding balance. Since the September 2026 information sheet new rates apply: efficiency houses 85 and 70 no longer get a basic repayment grant, efficiency house 55 gets ${H.pct(H.P.kfw261.tz['55'], 0)}, efficiency house 40 ${H.pct(H.P.kfw261.tz['40'], 0)}, and a listed building ${H.pct(H.P.kfw261.tz.denkmal, 0)}. Bonuses come on top: ${H.pct(H.P.kfw261.nh, 0)} for the sustainability class, ${H.pct(H.P.kfw261.wpb, 0)} for worst performing buildings from level 70, and up to ${H.pct(H.P.kfw261.sersan['55'], 0)} for serial renovation. Every level requires at least ${H.pct(H.P.kfw261.ee_anteil, 0)} of heat from renewables or unavoidable waste heat. <!--ex-->In the example a €${H.num(H.P.exemple.valeurs.kredit)} loan for efficiency house 55 brings a €${H.num(bsp(H).zuschuss)} grant.<!--/ex-->`,
    faqs: (H) => [
      { q: 'Why is there no grant for efficiency house 70 any more?', a: 'The September 2026 information sheet expressly excludes levels 70 EE and 85 EE from the repayment grant. The low-interest loan remains. With the sustainability class, the WPB bonus or serial renovation, level 70 can still get a grant on top of the loan.' },
      { q: 'What are the interest rates?', a: 'KfW sets rates daily and publishes them in its conditions overview. We do not quote them here, because they change often and were not shown on the programme page when we checked. Ask your bank for the current rate for your term and fixed-rate period.' },
      { q: 'How do I apply for the loan?', a: 'Through a bank of your choice, before the project starts. An energy efficiency expert must confirm the planning and, on completion, prove the level reached. Only with that proof is the repayment grant credited; it cannot be paid out in cash.' },
      { q: 'Can I also take the BAFA grant?', a: `Not for the same costs. Renovation to an efficiency house is funded by KfW, individual measures by BAFA. Total public funding may not exceed ${H.pct(H.P.beg.kumulierung_max, 0)} of eligible cost. Which route pays more is shown by our comparison of efficiency house and individual measures.` },
    ],
    body: (H) => `<h2>The rates since September 2026</h2>
${tab(H)}
<p>The figures are in ${H.src('merkblatt261', `KfW information sheet ${P.kfw261.nr}`)}, valid for applications from 24 September 2026. “EE” stands for the renewable energy class every level requires; “NH” for the sustainability class with a certificate under the Sustainable Building Plus quality seal. “WPB” stands for worst performing building, a very poor house (demand certificate class ${P.beg.wpb_kriterien.klasse} or final energy demand of ${P.beg.wpb_kriterien.endenergie_ab} kWh/(m²·a) or more); “Serial” for serial renovation with prefabricated façade or roof elements. The WPB bonus does not apply to listed buildings, and the bonuses can be combined.</p>
<h2>How the grant works</h2>
<p>The repayment grant is calculated on the approved loan amount and credited against the outstanding balance once the level is proven. It shortens the term or lowers the instalments; it is not paid out. In the example a €${H.num(bsp(H).zuschuss)} grant reduces the €${H.num(bsp(H).kredit)} loan to €${H.num(bsp(H).rest)}. Specialist planning and site supervision get an additional ${H.pct(H.P.kfw261.bb_satz, 0)} as a repayment grant, see ${H.a('energieberater-kosten', 'energy adviser costs')}.</p>
<h2>Conditions</h2>
<p>Funding covers renovating existing residential buildings and the first purchase of freshly renovated ones. After renovation, renewables or unavoidable waste heat must cover at least ${H.pct(H.P.kfw261.ee_anteil, 0)} of heating and cooling demand. You apply through your bank before the project starts; the rules are also in the ${H.src('begem', 'BEG guideline')}. Current information and rates are on ${H.src('kfw261', 'the KfW programme page')}.</p>
<h2>KfW or BAFA?</h2>
<p>An efficiency house usually also needs new heating, and levels 85 and 70 bring no grant without a bonus. Anyone renovating only the envelope and windows often does better with the BAFA grant. The comparison is in ${H.a('kfw-foerderung-sanierung', 'the KfW versus BAFA tool')}, the grant for individual measures in ${H.a('bafa-foerderung', 'the BAFA tool')}.</p>`,
  },
});
