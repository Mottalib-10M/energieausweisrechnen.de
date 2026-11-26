import { route, type Locale } from './routes';
import { pageById } from '../lib/guides';
export interface NavLink { href: string; label: string } export interface NavCategory { label: string; links: NavLink[] }
const CORE: Record<Locale, Record<string, string>> = {
  de: { home: 'Energieausweis-Rechner', method: 'Methode und Quellen', about: 'Über uns', widget: 'Rechner einbinden', contact: 'Kontakt', editorial: 'Redaktionsgrundsätze', privacy: 'Datenschutz', terms: 'Impressum', cookies: 'Cookies' },
  en: { home: 'Energy certificate calculator', method: 'Method and sources', about: 'About', widget: 'Embed the calculator', contact: 'Contact', editorial: 'Editorial policy', privacy: 'Privacy', terms: 'Legal notice', cookies: 'Cookies' },
};
// Menu par situation (§17.9) : 5 rubriques, ≤ 7 liens chacune, une ligne `sub`, libellés courts (en-tête à 1 024 px).
const SITUATIONS: Array<{ de: [string, string]; en: [string, string]; ids: string[] }> = [
  { de: ['Ausweis', 'Art, Klasse, Kosten, Unterlagen'], en: ['Certificate', 'Type, class, cost, paperwork'], ids: ['verbrauchsausweis-oder-bedarfsausweis', 'energieeffizienzklasse-haus', 'energieausweis-kosten', 'energieausweis-online-erstellen', 'verbrauchsausweis-erstellen', 'bedarfsausweis'] },
  { de: ['Pflichten', 'Verkauf, Vermietung, ab 2027'], en: ['Duties', 'Sale, letting, from 2027'], ids: ['energieausweis-pflicht', 'energieausweis-hausverkauf', 'energieausweis-2027'] },
  { de: ['Förderung', 'BAFA-Zuschuss, KfW 261'], en: ['Grants', 'BAFA grant, KfW 261'], ids: ['bafa-foerderung', 'bafa-einzelmassnahmen', 'kfw-261', 'kfw-foerderung-sanierung'] },
  { de: ['Beratung', 'iSFP, Energieberater'], en: ['Advice', 'Roadmap, energy adviser'], ids: ['sanierungsfahrplan', 'isfp-foerderung', 'energieberater-kosten'] },
  { de: ['Bauteile', 'Fenster, Dach, Fassade'], en: ['Building parts', 'Windows, roof, façade'], ids: ['fenster-foerderung', 'fenster-austauschen-kosten', 'dach-sanieren-kosten', 'fassadendaemmung-kosten'] },
];
export const label = (id: string, lang: Locale) => CORE[lang][id] ?? pageById(id)?.[lang].nav ?? id;
const link = (id: string, lang: Locale): NavLink => ({ href: route(id, lang), label: label(id, lang) });
export const navCategories = (lang: Locale): Array<NavCategory & { sub: string }> => SITUATIONS.map((c) => ({ label: c[lang][0], sub: c[lang][1], links: c.ids.filter((id) => pageById(id)).map((id) => link(id, lang)) }));
export const navDirect = (_lang: Locale): NavLink[] => [];
export const footerColumns = (lang: Locale): NavCategory[] => [...navCategories(lang), { label: lang === 'de' ? 'Die Website' : 'Site', links: ['home', 'method', 'about', 'contact', 'editorial', 'widget', 'terms', 'privacy', 'cookies'].map((i) => link(i, lang)) }];
export const popularLinks = (_lang: Locale): NavLink[] => [];
/** Un seul pays : pas de choix d'État (trame : `navChoix` facultatif). */
export const navChoix = undefined;
