/** Champs communs aux outils BEG (fichier ignoré par le registre). */
import type { MiniInput } from '../mini-types';
import { P } from '../engine';
import { T, type L } from './_kit';
export const weFeld = (l: L, avance = false): MiniInput => ({ id: 'we', label: T(l, 'Wohnungen im Gebäude', 'Homes in the building'), def: P.exemple.valeurs.we, max: 500, avance });
export const isfpFeld = (l: L): MiniInput => ({ id: 'isfp', label: T(l, 'Sanierungsfahrplan (iSFP) vorhanden?', 'Renovation roadmap (iSFP) in place?'), def: 1, options: [{ value: '1', label: T(l, 'Ja', 'Yes') }, { value: '0', label: T(l, 'Nein', 'No') }] });
export const antragFeld = (l: L): MiniInput => ({ id: 'jahr', label: T(l, 'Antrag gestellt', 'Application filed'), def: 2026, options: [{ value: '2026', label: T(l, 'bis Ende 2026', 'by end-2026') }, { value: '2027', label: T(l, 'ab 2027', 'in 2027') }], avance: true });
export const antragIso = (v: Record<string, number>) => (v.jahr === 2027 ? '2027-04-01' : '2026-12-01');
export const BEG_QUELLE = (l: L) => T(l, 'Richtlinie BEG EM vom 17.08.2026, Nr. 8.3.1, 8.4.1 bis 8.4.3; BAFA', 'BEG EM guideline of 17 Aug 2026, nos 8.3.1, 8.4.1 to 8.4.3; BAFA');
