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
import type { MiniInput } from '../mini-types';
import { ausweisArt } from '../engine';
/** Ce qui tranche Bedarfs- ou Verbrauchsausweis (§ 80 Abs. 3 GModG bis 2026 ; ab 1.1.2027 § 80 Abs. 3, § 82 Abs. 1,
 *  BGBl. 2026 I Nr. 226, Art. 2) : Bauantrag avant le 1.11.1977, niveau de la WSchV 1977, moins de 5 logements.
 *  `zeigen` : quand poser la question ; `mitWe` : boutons « Wohnungen » (sauf si l'outil a déjà son champ `we`). */
export const baujahrFelder = (l: L, zeigen: (v: Record<string, number>) => boolean = () => true, mitWe = true): MiniInput[] => {
  const alt = (v: Record<string, number>) => zeigen(v) && v.vor1977 === 1;
  const f: MiniInput[] = [
    { id: 'vor1977', label: T(l, 'Bauantrag des Hauses', 'Planning application for the house'), def: 1, decisif: true, showIf: zeigen, options: [{ value: '1', label: T(l, 'vor November 1977', 'before November 1977') }, { value: '0', label: T(l, 'ab November 1977', 'November 1977 or later') }] },
    { id: 'wschv', label: T(l, 'Wände, Dach und Fenster auf dem Wärmeschutz-Stand von 1977 (beim Bau oder nach Sanierung)?', 'Walls, roof and windows up to the 1977 insulation standard (when built or after renovation)?'), def: 0, decisif: true, showIf: alt, options: [{ value: '0', label: T(l, 'Nein / weiß nicht', 'No / not sure') }, { value: '1', label: T(l, 'Ja', 'Yes') }] },
  ];
  if (mitWe) f.push({ id: 'we', label: T(l, 'Wohnungen im Haus', 'Homes in the building'), def: 1, decisif: true, showIf: alt, options: [{ value: '1', label: '1' }, { value: '2', label: T(l, '2 bis 4', '2 to 4') }, { value: '5', label: T(l, '5 oder mehr', '5 or more') }] });
  return f;
};
/** Réponse nette « quel Ausweis pour votre maison » (maison d'habitation), avec l'écart en euros entre les fourchettes ADAC
 *  du 29.07.2026 (Bedarf 300–500 €, Verbrauch 50–120 € : 180 à 450 € de moins). Tant que l'année n'est pas donnée : la question. */
export const welcherAusweis = (l: L, v: Record<string, number>, touched?: Record<string, boolean>) => {
  if (!touched?.vor1977) return T(l, 'Welcher Ausweis und welcher Preis: sagen Sie oben, wann das Haus gebaut wurde.', 'Which certificate and what price: say above when the house was built.');
  const neu = v.neu !== undefined ? v.neu === 1 : heute() >= PR.recht.in_kraft_art2;
  const we = v.we ?? 1, efh = we <= 1;
  const [b0, b1] = PR.preise[efh ? 'bedarf_efh' : 'bedarf_mfh'], [v0, v1] = PR.preise[efh ? 'verbrauch_efh' : 'verbrauch_mfh'];
  const art = ausweisArt({ nutzung: 'wohn', we, vor1977: v.vor1977 === 1, wschv: v.wschv === 1, neu });
  if (art === 'bedarf') return T(l, `Für Ihr Haus: bis 31.12.2026 nur ein Bedarfsausweis (ADAC: ${eur(b0, l)} – ${eur(b1, l)}). Ab 1.1.2027 genügt für ein reines Wohnhaus ein Verbrauchsausweis (${eur(v0, l)} – ${eur(v1, l)}): ${eur(b0 - v1, l)} bis ${eur(b1 - v0, l)} weniger.`,
    `For your house: up to 31 Dec 2026 only a demand certificate (ADAC: ${eur(b0, l)} – ${eur(b1, l)}). From 1 Jan 2027 a consumption certificate is enough for a purely residential house (${eur(v0, l)} – ${eur(v1, l)}): ${eur(b0 - v1, l)} to ${eur(b1 - v0, l)} less.`);
  return neu ? T(l, `Für Ihr Haus (reines Wohnhaus) genügt ein Verbrauchsausweis (ADAC: ${eur(v0, l)} – ${eur(v1, l)}).`, `For your house (purely residential) a consumption certificate is enough (ADAC: ${eur(v0, l)} – ${eur(v1, l)}).`)
    : T(l, `Für Ihr Haus: Sie haben die Wahl. Der Verbrauchsausweis ist meist günstiger (ADAC: ${eur(v0, l)} – ${eur(v1, l)}).`, `For your house: you can choose. The consumption certificate is usually cheaper (ADAC: ${eur(v0, l)} – ${eur(v1, l)}).`);
};
