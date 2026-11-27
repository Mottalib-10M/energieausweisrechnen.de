import { P } from '../engine';
import { T, num, lien, baujahrFelder, welcherAusweis, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Ihr Fahrplan beim Hausverkauf', 'Your timeline when selling'),
  cta: T(l, 'Bis wann Ihr Ausweis gilt', 'How long your certificate is valid'),
  exemple: P.exemple.description[l],
  inputs: [
    { id: 'anzeige', label: T(l, 'Inserat in Portal oder Zeitung?', 'Advert on a portal or in a paper?'), def: 1, options: [{ value: '1', label: T(l, 'Ja', 'Yes') }, { value: '0', label: T(l, 'Nein', 'No') }] },
    { id: 'besichtigung', label: T(l, 'Besichtigung geplant?', 'Viewing planned?'), def: 1, options: [{ value: '1', label: T(l, 'Ja', 'Yes') }, { value: '0', label: T(l, 'Nein', 'No') }] },
    { id: 'neu', label: T(l, 'Wann ist oder wird Ihr Ausweis ausgestellt?', 'When is or will your certificate be issued?'), def: 0, options: [{ value: '0', label: T(l, 'bis Ende 2026', 'by end-2026') }, { value: '1', label: T(l, 'ab Januar 2027', 'from January 2027') }] },
    ...baujahrFelder(l, () => true, false),
    { id: 'we', label: T(l, 'Wohnungen im Haus', 'Homes in the building'), def: P.exemple.valeurs.we, max: 500, decisif: true },
  ],
  run: (v, touched) => {
    const rows: Array<[string, string]> = [];
    if (v.anzeige) rows.push([T(l, '1. Ins Inserat schreiben', '1. Put in the advert'), v.neu ? T(l, 'Art, Ausstellungsdatum, Primärenergiebedarf, Klasse, Baujahr, Energieträger', 'type, issue date, primary energy demand, class, year built, heating fuel') : T(l, 'Art, Endenergiewert, Energieträger, Baujahr, Klasse', 'type, final energy value, heating fuel, year built, class')]);
    rows.push([v.besichtigung ? T(l, '2. Besichtigung', '2. Viewing') : T(l, '2. Ohne Besichtigung', '2. No viewing'), v.besichtigung ? T(l, 'spätestens dort vorlegen oder aushängen', 'show or display it there at the latest') : T(l, 'sofort vorlegen, spätestens wenn der Käufer fragt', 'show it straight away, at the latest when the buyer asks')]);
    rows.push([T(l, '3. Nach dem Kaufvertrag', '3. After the contract'), T(l, 'Ausweis oder Kopie sofort übergeben', 'hand over the certificate or a copy straight away')]);
    const schritte = rows.length; // les étapes du vendeur ; la ligne suivante concerne l'acheteur
    if (!v.neu && v.we <= P.recht.beratung_we_max) rows.push([T(l, 'Für den Käufer (Sie müssen nichts tun), bis Ende 2026', 'For the buyer (nothing for you to do), up to end-2026'), T(l, 'Käufer muss ein Beratungsgespräch zum Ausweis führen, wenn es kostenlos angeboten wird', 'the buyer must have an advisory talk on the certificate if offered free')]);
    return {
      head: [T(l, 'Schritte für Sie', 'Steps for you'), `${schritte}`],
      rows,
      alert: T(l, `Fehlt einer dieser Schritte, droht ein Bußgeld bis ${num(P.recht.bussgeld_ausweis, l)} €.`, `Missing any of these steps risks a fine of up to €${num(P.recht.bussgeld_ausweis, l)}.`),
      ensuite: { texte: (v.anzeige ? T(l, 'Bestellen Sie den Ausweis jetzt: seine Werte gehören schon ins Inserat. ', 'Order the certificate now: its figures already belong in the advert. ') : T(l, 'Bestellen Sie den Ausweis jetzt. ', 'Order the certificate now. ')) + welcherAusweis(l, v, touched), lien: lien(l, 'Welcher Ausweis für Ihr Haus', 'Which certificate for your house', 'verbrauchsausweis-oder-bedarfsausweis') },
      sources: T(l, '§ 80 Abs. 4, § 87, § 108 GModG; § 112 Abs. 3 in der Fassung ab 1.1.2027', 'ss. 80(4), 87, 108 GModG; s. 112(3) as from 1 Jan 2027'),
    };
  },
});
