import { fensterOk, begZuschuss, FENSTER_TYPEN, P } from '../engine';
import { T, eur, num, type L } from './_kit';
import { isfpFeld, BEG_QUELLE, ANTRAG, EXPERTE } from './_beg';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => {
  const namen = { fenster: T(l, 'Neue Fenster, Balkontür', 'New windows, balcony door'), dachfenster: T(l, 'Dachfenster', 'Roof windows'), fenster_barrierearm: T(l, 'Barrierearm oder einbruchhemmend', 'Step-free or burglar-resistant'), fenster_ertuechtigung: T(l, 'Alte Fenster ertüchtigen', 'Upgrade existing windows'), fenster_denkmal: T(l, 'Baudenkmal', 'Listed building'), tuer: T(l, 'Haustür', 'Front door') };
  return {
    title: T(l, 'Werden Ihre neuen Fenster gefördert?', 'Are your new windows eligible?'),
    cta: T(l, 'Zuschuss oder Steuerbonus?', 'Grant or tax credit?'),
    exemple: P.exemple.description[l],
    inputs: [
      { id: 'typ', label: T(l, 'Was wird eingebaut?', 'What is being fitted?'), def: 0, choisir: T(l, 'Bauteil wählen', 'Choose the part'), options: FENSTER_TYPEN.map((t, i) => ({ value: String(i + 1), label: namen[t] })) },
      { id: 'uw', label: T(l, 'Uw-Wert laut Angebot', 'Uw value on the quote'), def: 0.9, unit: 'W/(m²K)', max: 10, decimals: 2 },
      { id: 'kosten', label: T(l, 'Kosten brutto', 'Cost incl. VAT'), def: P.exemple.valeurs.fenster, unit: '€', max: 10000000 },
      isfpFeld(l),
    ],
    run: (v) => {
      const typ = FENSTER_TYPEN[v.typ - 1] ?? 'fenster';
      const c = fensterOk(typ, v.uw);
      const z = begZuschuss({ daemmung: 0, fenster: c.ok ? v.kosten : 0, anlage: 0, we: P.exemple.valeurs.we, isfp: v.isfp === 1, wpb: false });
      return {
        verdict: true,
        reponse: c.ok ? T(l, `Ja: ${eur(z.zuschuss, l)} Zuschuss`, `Yes: ${eur(z.zuschuss, l)} grant`) : T(l, 'Nein: der Uw-Wert ist zu hoch', 'No: the Uw value is too high'),
        head: [T(l, 'Uw-Wert (Wärmeverlust des Fensters) höchstens', 'Uw value (window heat loss) at most'), `${num(c.umax, l, 2)} W/(m²K)`],
        rows: [[T(l, 'Sie zahlen selbst', 'You pay yourself'), eur(v.kosten - z.zuschuss, l)], [T(l, 'Ihr Wert laut Angebot', 'Your value on the quote'), `${num(v.uw, l, 2)} W/(m²K)`]],
        details: c.ok ? [EXPERTE(l)] : undefined,
        ensuite: c.ok ? { texte: ANTRAG(l) } : { texte: T(l, `Fragen Sie den Fensterbauer nach einem Modell mit Uw höchstens ${num(c.umax, l, 2)} W/(m²K); sonst gibt es keinen Zuschuss.`, `Ask the window fitter for a model with Uw at most ${num(c.umax, l, 2)} W/(m²K); otherwise there is no grant.`) },
        note: T(l, 'Der angekündigte Zusatzbonus für sehr schlechte Häuser (WPB-Bonus) gilt nur für Dämmung, nicht für Fenster.', 'The announced extra bonus for very poor houses (WPB bonus) covers insulation only, not windows.'),
        sources: T(l, 'Technische Mindestanforderungen zur BEG EM (BAnz AT 27.08.2026 B1); ', 'Technical minimum requirements of the BEG EM (Federal Gazette 27.08.2026 B1); ') + BEG_QUELLE(l),
      };
    },
  };
};
