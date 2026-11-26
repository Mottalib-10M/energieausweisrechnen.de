import type { Locale } from './routes';
const de = {
  updatedOn: 'Aktualisiert am', editorialPolicy: 'Redaktionsgrundsätze', contactLabel: 'Kontakt', reviewedBy: 'Geprüft von',
  skipToContent: 'Zum Inhalt', mainNav: 'Hauptnavigation', breadcrumbLabel: 'Brotkrumen', breadcrumbHome: 'Start', menuOpen: 'Menü öffnen',
  faqTitle: 'Häufige Fragen', relatedCalculators: 'Passende Seiten und Rechner', sourcesTitle: 'Quellen', writtenBy: 'Geschrieben von',
  asOf: 'Werte für', lastUpdated: 'Werte geprüft am', footerValidated: 'Quellen: Gebäudemodernisierungsgesetz (gesetze-im-internet.de, BGBl. 2026 I Nr. 226), Richtlinie BEG Einzelmaßnahmen, BAFA, KfW, auf jeder Seite zitiert', footerBrowser: 'Ohne Konto · keine E-Mail, keine Telefonnummer · Ergebnis sofort · kostenlos',
  footerDisclaimer: 'Unabhängige Website von Radif Partners. Kein Energieberater, keine Behörde, kein Aussteller von Energieausweisen: wir beraten nicht im Einzelfall, verkaufen nichts und erhalten keine Provision. Die Rechner nutzen das Recht bis Ende 2026 und ab dem 1. Januar 2027; verbindlich sind allein das Gesetz, der Förderbescheid von BAFA oder KfW und Ihr Energieausweis. Keine Rechtsberatung.', footerPopular: '', notFound: 'Diese Seite gibt es nicht.',
  readMore: 'Weiterlesen',
};
const en: typeof de = {
  updatedOn: 'Updated on', editorialPolicy: 'Editorial policy', contactLabel: 'Contact', reviewedBy: 'Checked by',
  skipToContent: 'Skip to content', mainNav: 'Main navigation', breadcrumbLabel: 'Breadcrumb', breadcrumbHome: 'Home', menuOpen: 'Open menu',
  faqTitle: 'Frequently asked questions', relatedCalculators: 'Related pages and calculators', sourcesTitle: 'Sources', writtenBy: 'Written by',
  asOf: 'Figures for', lastUpdated: 'figures checked on', footerValidated: 'Sources: the Building Modernisation Act (gesetze-im-internet.de, Federal Law Gazette 2026 I no. 226), the BEG individual-measures guideline, BAFA and KfW, cited on every page', footerBrowser: 'No account · no email or phone number · instant result · free',
  footerDisclaimer: 'Independent site published by Radif Partners. Not an energy adviser, not an authority, not an issuer of certificates: we give no individual advice, sell nothing and take no commission. The calculators apply the law up to end-2026 and from 1 January 2027; only the statute, the BAFA or KfW grant notice and your certificate are binding. Not legal advice.', footerPopular: '', notFound: 'This page does not exist.',
  readMore: 'Read more',
};
export function t(lang: Locale) { return lang === 'en' ? en : de; }
