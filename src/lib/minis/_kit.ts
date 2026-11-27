/** Petits outils communs aux mini-simulateurs (fichier ignoré par le registre : préfixe « _ »). */
import { formatMoney, formatPercent, formatNumber } from '../format';
export type L = 'de' | 'en';
export const T = <A>(l: L, de: A, en: A) => (l === 'en' ? en : de);
export const eur = (x: number, l: L, d = 0) => formatMoney(x, d, l);
export const pct = (x: number, l: L, d = 1) => formatPercent(x, d, l);
export const num = (x: number, l: L, d = 0) => formatNumber(x, d, l);
const MOIS = { de: ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'], en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'] };
/** « mars 2027 » / « March 2027 » à partir d'une date ISO. */
export const moisAnnee = (iso: string, l: L) => { const [y, m] = iso.split('-').map(Number); return `${MOIS[l][m - 1]} ${y}`; };
export const moisOptions = (l: L) => MOIS[l].map((m, i) => ({ value: String(i + 1), label: m }));
export const yesNoOpts = (l: L) => [{ value: '0', label: l === 'en' ? 'No' : 'Nein' }, { value: '1', label: l === 'en' ? 'Yes' : 'Ja' }];
/** Jour du build (identique serveur / navigateur, §17.5) ; repli pour les tests sans `define`. */
export const heute = (): string => (typeof __BUILD_DAY__ !== 'undefined' ? __BUILD_DAY__ : new Date().toISOString().slice(0, 10));
/** Années en liste (une année ne s'écrit jamais « 2.017 »). */
export const jahrOptions = (von: number, bis: number) => Array.from({ length: bis - von + 1 }, (_, i) => ({ value: String(bis - i), label: String(bis - i) }));
export const ja = (l: L, b: boolean) => (b ? T(l, 'Ja', 'Yes') : T(l, 'Nein', 'No'));
/** Date ISO → « März 2027 ». */
export const monat = (isoD: string, l: L) => moisAnnee(isoD, l);
import { route } from '../../i18n/routes';
import { P as PR } from '../engine';
/** Lien d'étape suivante vers une page du site. */
export const lien = (l: L, de: string, en: string, id: string): [string, string] => [`${T(l, de, en)} →`, route(id, l)];
/** Bascule du 1.1.2027 pour les maisons d'avant novembre 1977 (§ 80 Abs. 3 GModG ; BGBl. 2026 I Nr. 226, Art. 2, § 80 Abs. 3 / § 82 Abs. 1 ab 2027 ; prix ADAC 29.07.2026). */
export const BASCULE_1977 = (l: L) => {
  const b = PR.preise.bedarf_efh, v = PR.preise.verbrauch_efh, n = PR.recht.we_bedarf_unter;
  return T(l, `Bauantrag vor November 1977, weniger als ${n} Wohnungen und nicht auf den Wärmeschutz von 1977 nachgerüstet? Dann ist bis 31.12.2026 nur ein Bedarfsausweis erlaubt (ADAC: ${eur(b[0], l)} – ${eur(b[1], l)}). Ab 1.1.2027 genügt für ein reines Wohnhaus ein Verbrauchsausweis (${eur(v[0], l)} – ${eur(v[1], l)}).`,
    `Planning application before November 1977, fewer than ${n} homes and not upgraded to the 1977 insulation standard? Then only a demand certificate is allowed up to 31 Dec 2026 (ADAC: ${eur(b[0], l)} – ${eur(b[1], l)}). From 1 Jan 2027 a consumption certificate is enough for a purely residential house (${eur(v[0], l)} – ${eur(v[1], l)}).`);
};
