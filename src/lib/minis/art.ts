import { ausweisArt, P, type Nutzung } from '../engine';
import { T, eur, heute, lien, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
const NU: Nutzung[] = ['wohn', 'gemischt', 'nwg'];
export default (l: L): MiniSpec => ({
  title: T(l, 'Verbrauchs- oder Bedarfsausweis?', 'Consumption or demand certificate?'),
  cta: T(l, 'Was der Ausweis kosten darf', 'What it should cost'),
  exemple: P.exemple.description[l],
  ensuite: { texte: T(l, 'Wählen Sie oben, wie das Gebäude genutzt wird.', 'Choose above how the building is used.') },
  inputs: [
    { id: 'nutzung', label: T(l, 'Wie wird das Gebäude genutzt?', 'How is the building used?'), def: 0, choisir: T(l, 'Nutzung wählen', 'Choose'), options: [{ value: '1', label: T(l, 'Nur Wohnen', 'Homes only') }, { value: '2', label: T(l, 'Wohnen mit Laden oder Praxis', 'Homes with shop or practice') }, { value: '3', label: T(l, 'Gewerbe, Büro', 'Commercial, office') }] },
    { id: 'we', label: T(l, 'Wohnungen im Haus', 'Homes in the building'), def: P.exemple.valeurs.we, max: 500 },
    { id: 'vor1977', label: T(l, 'Bauantrag vor dem 1.11.1977?', 'Planning application before 1 Nov 1977?'), def: 1, options: [{ value: '1', label: T(l, 'Ja', 'Yes') }, { value: '0', label: T(l, 'Nein', 'No') }] },
    { id: 'wschv', label: T(l, 'Auf Stand der Wärmeschutzverordnung 1977 gebracht?', 'Upgraded to the 1977 insulation standard?'), def: 0, options: [{ value: '0', label: T(l, 'Nein', 'No') }, { value: '1', label: T(l, 'Ja', 'Yes') }], avance: true, decisif: true },
    { id: 'neu', label: T(l, 'Ausstellung', 'Issue date'), def: heute() >= P.recht.in_kraft_art2 ? 1 : 0, options: [{ value: '0', label: T(l, 'bis 31.12.2026', 'by 31 Dec 2026') }, { value: '1', label: T(l, 'ab 1.1.2027', 'from 1 Jan 2027') }] },
  ],
  run: (v) => {
    if (!v.nutzung) return { head: ['', ''], rows: [], vide: true };
    const art = ausweisArt({ nutzung: NU[v.nutzung - 1], we: v.we, vor1977: v.vor1977 === 1, wschv: v.wschv === 1, neu: v.neu === 1 });
    const pr = P.preise, efh = v.we <= 1;
    const preis = (k: 'bedarf' | 'verbrauch') => { const [a, b] = pr[`${k}_${efh ? 'efh' : 'mfh'}`]; return `${eur(a, l)} – ${eur(b, l)}`; };
    return {
      verdict: true,
      reponse: art === 'bedarf' ? T(l, 'Nur Bedarfsausweis', 'Demand certificate only') : T(l, 'Verbrauchs- oder Bedarfsausweis', 'Either type'),
      head: [T(l, 'Regel', 'Rule'), v.neu ? (v.nutzung === 1 ? T(l, 'ab 2027 freie Wahl für reine Wohngebäude', 'from 2027 free choice for purely residential buildings') : T(l, 'ab 2027 Bedarfsausweis für Gebäude, die nicht nur dem Wohnen dienen', 'from 2027 demand certificate for buildings not used solely for housing')) : (art === 'bedarf' ? T(l, `unter ${P.recht.we_bedarf_unter} Wohnungen und Bauantrag vor November 1977`, `fewer than ${P.recht.we_bedarf_unter} homes and application before November 1977`) : T(l, 'freie Wahl', 'free choice'))],
      rows: [],
      ensuite: art === 'bedarf'
        ? { texte: (!v.neu && v.nutzung === 1 ? T(l, `Bis 31.12.2026 bestellt: Bedarfsausweis (ADAC: ${preis('bedarf')}). Ab 1.1.2027 dürfte dieses Haus auch einen Verbrauchsausweis haben (${preis('verbrauch')}). `, `Ordered by 31 Dec 2026: demand certificate (ADAC: ${preis('bedarf')}). From 1 Jan 2027 this house could also use a consumption certificate (${preis('verbrauch')}). `) : T(l, `Lassen Sie einen Bedarfsausweis rechnen (ADAC: ${preis('bedarf')}). `, `Have a demand certificate calculated (ADAC: ${preis('bedarf')}). `)) + T(l, 'Legen Sie Pläne, Angaben zu Dämmung und Fenstern und Rechnungen über frühere Sanierungen bereit.', 'Have plans, details of insulation and windows, and invoices for past renovations ready.'), lien: lien(l, 'Angebot prüfen', 'Check a quote', 'energieausweis-kosten') }
        : { texte: T(l, `Der Verbrauchsausweis ist meist günstiger (ADAC: ${preis('verbrauch')}). Er braucht Heizkostenabrechnungen über ${v.neu ? `${P.recht.verbrauch_jahre_2027} Jahre` : `${P.recht.verbrauch_monate_2026} Monate`}.`, `The consumption certificate is usually cheaper (ADAC: ${preis('verbrauch')}). It needs heating bills covering ${v.neu ? `${P.recht.verbrauch_jahre_2027} years` : `${P.recht.verbrauch_monate_2026} months`}.`), lien: lien(l, 'Reichen Ihre Abrechnungen?', 'Are your bills enough?', 'verbrauchsausweis-erstellen') },
      sources: T(l, '§ 80 Abs. 3 GModG (bis 2026); § 80 Abs. 3, § 82 Abs. 1 GModG in der Fassung ab 1.1.2027', 's. 80(3) GModG (to 2026); ss. 80(3), 82(1) GModG as from 1 Jan 2027'),
    };
  },
});
