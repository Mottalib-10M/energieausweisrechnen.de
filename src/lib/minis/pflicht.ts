import { pflicht, type Anlass, P } from '../engine';
import { T, num, heute, lien, baujahrFelder, welcherAusweis, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
const ANL: Anlass[] = ['verkauf', 'vermietung', 'verlaengerung', 'neubau', 'keiner'];
export default (l: L): MiniSpec => ({
  title: T(l, 'Brauchen Sie einen Energieausweis?', 'Do you need a certificate?'),
  cta: T(l, 'Welcher Ausweis zulässig ist', 'Which type is allowed'),
  exemple: P.exemple.description[l],
  ensuite: { texte: T(l, 'Wählen Sie oben, was Sie vorhaben.', 'Choose above what you are planning.') },
  inputs: [
    { id: 'anlass', label: T(l, 'Was haben Sie vor?', 'What are you planning?'), def: 0, choisir: T(l, 'Anlass wählen', 'Choose'), options: [
      { value: '1', label: T(l, 'Verkaufen', 'Sell') }, { value: '2', label: T(l, 'Neu vermieten', 'Let anew') }, { value: '3', label: T(l, 'Mietvertrag verlängern', 'Extend a lease') }, { value: '4', label: T(l, 'Neu bauen', 'Build new') }, { value: '5', label: T(l, 'Nichts davon', 'None of these') }] },
    { id: 'flaeche', label: T(l, 'Nutzfläche des Gebäudes', 'Usable floor area'), def: P.exemple.valeurs.wohnflaeche, unit: 'm²', max: 100000 },
    ...baujahrFelder(l, (v) => v.anlass >= 1 && v.anlass <= 3),
    { id: 'denkmal', label: T(l, 'Baudenkmal?', 'Listed building?'), def: 0, options: [{ value: '0', label: T(l, 'Nein', 'No') }, { value: '1', label: T(l, 'Ja', 'Yes') }], avance: true, decisif: true },
    { id: 'neu', label: T(l, 'Zeitpunkt', 'When'), def: heute() >= P.recht.in_kraft_art2 ? 1 : 0, options: [{ value: '0', label: T(l, 'bis 31.12.2026', 'by 31 Dec 2026') }, { value: '1', label: T(l, 'ab 1.1.2027', 'from 1 Jan 2027') }], avance: true },
  ],
  run: (v, touched) => {
    if (!v.anlass) return { head: ['', ''], rows: [], vide: true };
    const r = pflicht({ anlass: ANL[v.anlass - 1], flaeche: v.flaeche, denkmal: v.denkmal === 1, neu: v.neu === 1 });
    const grund = { klein: T(l, `Kleines Gebäude: ${v.neu ? 'unter' : 'höchstens'} ${num(P.recht.klein_m2, l)} m² Nutzfläche`, `Small building: ${v.neu ? 'under' : 'at most'} ${num(P.recht.klein_m2, l)} m² floor area`), anlass: r.pflicht ? T(l, 'Verkauf, Vermietung oder Neubau: dafür schreibt das Gesetz den Ausweis vor', 'Sale, letting or new build: the law requires the certificate for these') : T(l, 'Kein Anlass: der Ausweis ist freiwillig', 'No trigger: the certificate is optional'), neubau: T(l, 'Neubau: Bedarfsausweis nach Fertigstellung', 'New build: demand certificate on completion'), verlaengerung: T(l, 'Verlängerung erst ab 2027 ein Anlass', 'Extensions only trigger it from 2027'), denkmal: T(l, 'Baudenkmal bis Ende 2026 ausgenommen', 'Listed buildings exempt up to end-2026') }[r.grund];
    const verk = r.pflicht && v.anlass <= 3;
    return {
      verdict: true,
      reponse: r.pflicht ? T(l, 'Ja, Sie brauchen einen Energieausweis', 'Yes, you need a certificate') : T(l, 'Nein, kein Ausweis nötig', 'No, you do not need one'),
      head: [T(l, 'Grund', 'Reason'), grund],
      rows: [[T(l, 'Ein gültiger Ausweis genügt', 'A valid one is enough'), T(l, `ja, solange er gilt (${P.recht.gueltigkeit_jahre} Jahre)`, `yes, while valid (${P.recht.gueltigkeit_jahre} years)`)]],
      alert: verk ? T(l, `Ohne Ausweis droht ein Bußgeld bis ${num(P.recht.bussgeld_ausweis, l)} €.`, `Without one you risk a fine of up to €${num(P.recht.bussgeld_ausweis, l)}.`) : undefined,
      ensuite: verk ? { texte: T(l, 'Besorgen Sie den Ausweis vor dem Inserat. ', 'Get the certificate before you advertise. ') + welcherAusweis(l, v, touched), lien: lien(l, 'Welcher Ausweis für Ihr Haus', 'Which certificate for your house', 'verbrauchsausweis-oder-bedarfsausweis') }
        : r.pflicht ? { texte: r.grund === 'neubau' ? T(l, 'Der Bauherr lässt nach Fertigstellung einen Bedarfsausweis ausstellen.', 'The builder has a demand certificate issued on completion.') : T(l, 'Besorgen Sie den Ausweis vor dem Inserat.', 'Get the certificate before you advertise.'), lien: lien(l, 'Welcher Ausweis für Ihr Haus', 'Which certificate for your house', 'verbrauchsausweis-oder-bedarfsausweis') }
        : { texte: T(l, 'Nichts zu tun. Planen Sie später Verkauf oder Vermietung, prüfen Sie erneut.', 'Nothing to do. If you later plan to sell or let, check again.') },
      sources: T(l, '§ 80 Abs. 1 und 3, § 79 Abs. 4, § 3 Nr. 17, § 108 GModG (bis 2026 und ab 2027)', 'ss. 80(1),(3), 79(4), 3 no. 17 and 108 GModG (to 2026 and from 2027)'),
    };
  },
});
