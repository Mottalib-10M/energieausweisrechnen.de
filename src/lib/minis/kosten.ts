import { preisCheck, P } from '../engine';
import { T, eur, type L } from './_kit';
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
    const lage = { leer: T(l, 'Preis eingeben', 'Enter a price'), billig: T(l, 'Auffällig billig', 'Suspiciously cheap'), unter: T(l, 'Günstig', 'Below the range'), im: T(l, 'Im üblichen Rahmen', 'In the usual range'), ueber: T(l, 'Über dem Rahmen', 'Above the range') }[c.lage]!;
    return {
      verdict: true,
      head: [T(l, 'Ihr Angebot', 'Your quote'), lage],
      rows: [[T(l, 'Üblicher Rahmen', 'Usual range'), `${eur(c.von, l)} – ${eur(c.bis, l)}`]],
      alert: c.lage === 'billig' ? T(l, `Unter ${eur(P.preise.vz_billig, l)}: prüfen Sie Aussteller, Registriernummer und ob das Gebäude überhaupt einen Verbrauchsausweis haben darf.`, `Below ${eur(P.preise.vz_billig, l)}: check the issuer, the registration number and whether a consumption certificate is allowed at all.`) : c.lage === 'ueber' ? T(l, 'Fragen Sie, was enthalten ist (Begehung, Modernisierungsempfehlungen, mehrere Wohnungen).', 'Ask what is included (site visit, recommendations, several flats).') : undefined,
      note: T(l, 'Richtwerte des ADAC vom 29.07.2026, keine amtlichen Preise. Vermieter dürfen die Kosten nicht auf Mieter umlegen.', 'ADAC guide figures of 29 July 2026, not official prices. Landlords may not pass the cost on to tenants.'),
      sources: T(l, 'ADAC, Artikel vom 29.07.2026; Verbraucherzentrale, Stand 09.10.2025', 'ADAC, article of 29 Jul 2026; consumer advice centre, as of 9 Oct 2025'),
    };
  },
});
