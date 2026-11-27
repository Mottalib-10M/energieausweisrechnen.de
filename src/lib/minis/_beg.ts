/** Champs communs aux outils BEG (fichier ignoré par le registre). */
import type { MiniInput } from '../mini-types';
import { P } from '../engine';
import { T, type L } from './_kit';
export const weFeld = (l: L, avance = false): MiniInput => ({ id: 'we', label: T(l, 'Wohnungen im Gebäude', 'Homes in the building'), def: P.exemple.valeurs.we, max: 500, avance });
export const isfpFeld = (l: L): MiniInput => ({ id: 'isfp', label: T(l, 'Sanierungsfahrplan (iSFP) vorhanden?', 'Renovation roadmap (iSFP) in place?'), def: 1, options: [{ value: '1', label: T(l, 'Ja', 'Yes') }, { value: '0', label: T(l, 'Nein', 'No') }] });
const K = P.beg.wpb_kriterien;
/** Question WPB en mots simples : les critères de l'Infoblatt (Nr. 1.6), pas le sigle. */
export const wpbFeld = (l: L, def = 0, avance = false): MiniInput => ({ id: 'wpb', label: T(l, `Sehr schlechtes Haus (Bedarfsausweis Klasse ${K.klasse} oder ab ${K.endenergie_ab} kWh je m² im Jahr)?`, `Very poor house (demand certificate class ${K.klasse}, or ${K.endenergie_ab} kWh per m² a year and more)?`), def, options: [{ value: '0', label: T(l, 'Nein / weiß nicht', 'No / not sure') }, { value: '1', label: T(l, 'Ja, laut Energieberater', 'Yes, per the adviser') }], avance });
/** Le bonus annoncé n'est pas ouvert : phrase commune. */
export const WPB_HINWEIS = (l: L) => T(l, 'Der Zusatzbonus für sehr schlechte Häuser (WPB-Bonus) ist für das erste Quartal 2027 angekündigt und noch nicht beantragbar. Wir rechnen ihn nicht in den Zuschuss ein.', 'The extra bonus for very poor houses (WPB bonus) is announced for the first quarter of 2027 and cannot be applied for yet. We do not count it in the grant.');
export const BEG_QUELLE = (l: L) => T(l, 'Richtlinie BEG EM vom 17.08.2026, Nr. 8.3.1, 8.4.1 bis 8.4.3; BAFA', 'BEG EM guideline of 17 Aug 2026, nos 8.3.1, 8.4.1 to 8.4.3; BAFA');
/** Étape suivante d'un Zuschuss BEG EM (Nr. 9.2.1 : demande avant le début, contrat sous condition ; expert pour l'enveloppe). */
export const ANTRAG = (l: L) => T(l, 'Unterschreiben Sie den Auftrag nur mit dem Zusatz „gilt nur, wenn der Zuschuss zugesagt wird“. Stellen Sie dann den Antrag beim BAFA (Bundesamt, das zahlt), vor Beginn der Arbeiten.', 'Sign the contract only with the clause “valid only if the grant is approved”. Then apply to BAFA (the federal office that pays) before work starts.');
/** Ce que l'étape suivante ne dit plus (allégée, testeurs du tour 02) : l'expert exigé, dans « Details ». */
export const EXPERTE = (l: L): [string, string] => [T(l, 'Energieberater', 'Energy adviser'), T(l, 'Pflicht für Dämmung und Fenster: ein Experte von der amtlichen Energieeffizienz-Expertenliste', 'required for insulation and windows: an expert from the official energy efficiency expert list')];
