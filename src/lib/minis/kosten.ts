import { preisCheck, P } from '../engine';
import { T, eur, lien, BASCULE_1977, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Ist Ihr Angebot im üblichen Rahmen?', 'Is your quote in the usual range?'),
  cta: T(l, 'Online-Ausweis prüfen', 'Check an online certificate'),
  exemple: T(l, 'Beispiel: Verbrauchsausweis für ein Einfamilienhaus, Angebot 89 €', 'Example: consumption certificate for a house, quote €89'),
  inputs: [
    { id: 'art', label: T(l, 'Ausweis', 'Certificate'), def: 0, choisir: T(l, 'Ausweistyp wählen', 'Choose the type'), options: [{ value: '1', label: T(l, 'Verbrauchsausweis', 'Consumption-based') }, { value: '2', label: T(l, 'Bedarfsausweis', 'Demand-based') }] },
    { id: 'mfh', label: T(l, 'Gebäude', 'Building'), def: 0, options: [{ value: '0', label: T(l, 'Einfamilienhaus', 'Detached house') }, { value: '1', label: T(l, 'Mehrfamilienhaus', 'Apartment building') }] },
    { id: 'preis', label: T(l, 'Angebotspreis', 'Quoted price'), def: 89, unit: '€', max: 100000 },
  ],
  run: (v) => {
    const c = preisCheck({ art: v.art === 2 ? 'bedarf' : 'verbrauch', mfh: v.mfh === 1, preis: v.preis });
    // « billig » = sous le seuil d'alerte de la Verbraucherzentrale (70 €), même à l'intérieur de la fourchette ADAC (50–120 €) :
    // le verdict ne contredit plus la fourchette affichée (testeurs, tour 01).
    const dedans = v.preis >= c.von;
    const lage = { leer: T(l, 'Preis eingeben', 'Enter a price'), billig: dedans ? T(l, `Im Rahmen, aber unter ${eur(P.preise.vz_billig, l)}: genau prüfen`, `In the range, but under ${eur(P.preise.vz_billig, l)}: check closely`) : T(l, 'Auffällig billig', 'Suspiciously cheap'), unter: T(l, 'Günstig', 'Below the range'), im: T(l, 'Im üblichen Rahmen', 'In the usual range'), ueber: T(l, 'Über dem Rahmen', 'Above the range') }[c.lage]!;
    const pruefen = T(l, 'Fragen Sie vor der Bestellung, wer ausstellt (Name, Qualifikation) und ob er Fotos verlangt oder vorbeikommt: eins von beiden ist Pflicht. Im fertigen Ausweis muss eine Registriernummer der amtlichen Registrierstelle stehen.', 'Ask before ordering who issues it (name, qualification) and whether they ask for photos or visit: one of the two is required. The finished certificate must carry a registration number from the official registration office.');
    return {
      verdict: true,
      reponse: lage,
      head: [T(l, 'Üblicher Rahmen (ADAC)', 'Usual range (ADAC)'), `${eur(c.von, l)} – ${eur(c.bis, l)}`],
      rows: [],
      alert: c.lage === 'ueber' ? T(l, 'Fragen Sie, was enthalten ist (Begehung, Modernisierungsempfehlungen, mehrere Wohnungen).', 'Ask what is included (site visit, recommendations, several flats).') : undefined,
      ensuite: v.mfh ? { texte: pruefen } : { texte: (c.lage === 'billig' || c.lage === 'unter' ? pruefen + ' ' : '') + BASCULE_1977(l), lien: lien(l, 'Welcher Ausweis für Ihr Haus', 'Which certificate for your house', 'verbrauchsausweis-oder-bedarfsausweis') },
      note: T(l, `Richtwerte des ADAC vom 29.07.2026, keine amtlichen Preise. Unter ${eur(P.preise.vz_billig, l)} rät die Verbraucherzentrale zur Vorsicht. Vermieter dürfen die Kosten nicht auf Mieter umlegen.`, `ADAC guide figures of 29 July 2026, not official prices. Below ${eur(P.preise.vz_billig, l)} the consumer advice centre urges caution. Landlords may not pass the cost on to tenants.`),
      sources: T(l, 'ADAC, Artikel vom 29.07.2026; Verbraucherzentrale, Stand 09.10.2025', 'ADAC, article of 29 Jul 2026; consumer advice centre, as of 9 Oct 2025'),
    };
  },
});
