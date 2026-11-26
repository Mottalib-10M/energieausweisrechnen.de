/**
 * Moteur du site : fonctions pures, toutes les valeurs viennent de `params`. Deux époques du droit du
 * Energieausweis : jusqu'au 31.12.2026 (GModG, Art. 1) et dès le 1.1.2027 (Art. 2 BGBl. 2026 I Nr. 226).
 */
import { P } from './params';
export { P };
const R = P.recht;
const B = P.beg;

/** Le nouveau droit (Art. 2) s'applique-t-il à une date ISO ? */
export const neuesRecht = (iso: string) => iso >= R.in_kraft_art2;
/** Date ISO du premier jour d'un mois. */
export const iso = (j: number, m: number, t = 1) => `${j}-${String(m).padStart(2, '0')}-${String(t).padStart(2, '0')}`;

/** § 79 Abs. 3 : 10 ans. Rend l'année et le mois d'expiration (le jour précédant la date anniversaire). */
export function gueltigkeit(jahr: number, monat: number, heute: string) {
  const bisJahr = jahr + R.gueltigkeit_jahre;
  const ablauf = iso(bisJahr, monat);
  const [hj, hm] = heute.split('-').map(Number);
  const monateRest = (bisJahr - hj) * 12 + (monat - hm);
  return { bisJahr, bisMonat: monat, ablauf, monateRest, gueltig: monateRest > 0 };
}

export type Nutzung = 'wohn' | 'gemischt' | 'nwg';
export type Anlass = 'verkauf' | 'vermietung' | 'verlaengerung' | 'neubau' | 'keiner';
/** § 80 Abs. 3, § 79 Abs. 4, § 3 Nr. 17 : faut-il un Ausweis ? */
export function pflicht(a: { anlass: Anlass; flaeche: number; denkmal: boolean; neu: boolean }) {
  const klein = a.neu ? a.flaeche < R.klein_m2 : a.flaeche <= R.klein_m2;
  if (klein) return { pflicht: false, grund: 'klein' as const };
  if (a.anlass === 'keiner') return { pflicht: false, grund: 'anlass' as const };
  if (a.anlass === 'neubau') return { pflicht: true, grund: 'neubau' as const };
  if (a.anlass === 'verlaengerung' && !a.neu) return { pflicht: false, grund: 'verlaengerung' as const };
  if (a.denkmal && !a.neu) return { pflicht: false, grund: 'denkmal' as const };
  return { pflicht: true, grund: 'anlass' as const };
}

/** § 80 Abs. 3 (2026) ou § 80 Abs. 3 + § 82 Abs. 1 (2027) : Bedarfsausweis obligatoire ou choix. */
export function ausweisArt(a: { nutzung: Nutzung; we: number; vor1977: boolean; wschv: boolean; neu: boolean }) {
  if (a.neu) return a.nutzung === 'wohn' ? 'wahl' : 'bedarf';
  if (a.nutzung !== 'wohn') return 'wahl';
  return a.we < R.we_bedarf_unter && a.vor1977 && !a.wschv ? 'bedarf' : 'wahl';
}

/** Anlage 10 : classe à partir de l'Endenergie en kWh/(m²·a). */
export function klasse(kwh: number) {
  const i = P.klassen.findIndex((k) => k.bis === null || kwh <= k.bis);
  const k = P.klassen[i];
  const besser = i > 0 ? P.klassen[i - 1] : undefined;
  return { klasse: k.k, index: i, besser: besser?.k, bisBesser: besser ? Math.max(0, kwh - (besser.bis as number)) : 0 };
}

/** § 82 Abs. 2 : Nutzfläche estimée (1,35 ou 1,2 × Wohnfläche) et kWh/(m²·a) avec forfait eau chaude décentralisée. */
export function verbrauchKennwert(a: { kwh: number; wohnflaeche: number; keller: boolean; we: number; wwDezentral: boolean; neu: boolean }) {
  const faktor = a.keller && a.we <= R.nf_keller_we_max ? R.nf_faktor_keller : R.nf_faktor_sonst;
  const nf = a.wohnflaeche * faktor;
  const ww = a.wwDezentral ? (a.neu ? R.ww_pauschal_2027 : R.ww_pauschal_2026) : 0;
  return { faktor, nf, ww, kennwert: nf > 0 ? a.kwh / nf + ww : 0 };
}

/** § 82 Abs. 4 : période couverte (36 mois / 2 ans) et ancienneté du dernier décompte (≤ 18 mois). */
export function abrechnungOk(a: { monate: number; alterMonate: number; neu: boolean }) {
  const noetig = a.neu ? R.verbrauch_jahre_2027 * 12 : R.verbrauch_monate_2026;
  const fehlt = Math.max(0, noetig - a.monate);
  const zuAlt = a.alterMonate > R.abrechnung_max_monate;
  return { noetig, fehlt, zuAlt, ok: fehlt === 0 && !zuAlt };
}

/** BEG EM 8.3.1 a : plafond des dépenses éligibles par an (1re WE, 2e–6e, 7e+). */
export function hoechstgrenze(we: number, mitIsfp: boolean) {
  const [a, b, c] = mitIsfp ? B.hoechst_isfp : B.hoechst;
  const n = Math.max(1, Math.floor(we));
  return a + b * Math.min(n - 1, B.we_stufe2_bis - 1) + c * Math.max(0, n - B.we_stufe2_bis);
}

/**
 * BEG EM 8.4.1–8.4.3 : Zuschuss Gebäudehülle + Anlagentechnik (hors chauffage). iSFP-Bonus seulement sur la part au-delà
 * du plafond sans iSFP, si ce plafond est atteint. WPB-Bonus (8.4.3) : annoncé « ab dem ersten Quartal 2027 », pas encore
 * ouvert par le BAFA → `wpbMoeglich` montré à part, jamais dans `zuschuss` tant que `beg.wpb_in_kraft` est faux.
 */
export function begZuschuss(a: { daemmung: number; fenster: number; anlage: number; we: number; isfp: boolean; wpb: boolean; bereits?: number }) {
  const posten = [a.daemmung, a.fenster, a.anlage].map((x) => (x >= B.min_invest ? x : 0));
  const summe = posten[0] + posten[1] + posten[2];
  const schwelle = hoechstgrenze(a.we, false);
  const isfpGilt = a.isfp && summe >= schwelle;
  const cap = Math.max(0, hoechstgrenze(a.we, isfpGilt) - (a.bereits ?? 0));
  const ff = Math.min(summe, cap);
  const basis = ff * B.satz_huelle;
  const isfpTeil = isfpGilt ? Math.max(0, ff - Math.max(0, schwelle - (a.bereits ?? 0))) * B.isfp_bonus : 0;
  const wpbMoeglich = a.wpb && a.isfp && summe > 0 ? ff * (posten[0] / summe) * B.wpb_bonus : 0;
  const wpbGilt = B.wpb_in_kraft && wpbMoeglich > 0;
  const wpbTeil = wpbGilt ? wpbMoeglich : 0;
  const zuschuss = basis + isfpTeil + wpbTeil;
  return { summe, schwelle, cap, foerderfaehig: ff, basis, isfpTeil, isfpGilt, wpbTeil, wpbGilt, wpbMoeglich, zuschuss, eigen: summe - zuschuss, ungenutzt: posten.filter((x, i) => x === 0 && [a.daemmung, a.fenster, a.anlage][i] > 0).length };
}

/** BAFA EBW : 50 % du honoraire, plafonné (650 € 1–2 WE, 850 € dès 3 WE), + 250 € WEG. */
export function ebw(honorar: number, we: number, weg: boolean) {
  const max = we >= 3 ? P.ebw.max_3 : P.ebw.max_12;
  const z = Math.min(honorar * P.ebw.satz, max) + (weg ? P.ebw.weg : 0);
  return { zuschuss: z, max, eigen: Math.max(0, honorar - z) };
}

/** BEG EM 8.3.1 b + 8.4.7 : Fachplanung und Baubegleitung, 50 % plafonné. */
export function fachplanung(honorar: number, we: number) {
  const cap = we >= B.fachplanung_mfh_ab_we ? Math.min(B.fachplanung_we * we, B.fachplanung_max) : B.fachplanung_efh;
  const z = Math.min(honorar, cap) * B.fachplanung_satz;
  return { cap, zuschuss: z, eigen: honorar - z };
}

export type FensterTyp = 'fenster' | 'fenster_ertuechtigung' | 'fenster_barrierearm' | 'fenster_denkmal' | 'dachfenster' | 'tuer';
export const FENSTER_TYPEN: FensterTyp[] = ['fenster', 'dachfenster', 'fenster_barrierearm', 'fenster_ertuechtigung', 'fenster_denkmal'];
/** Anlage TMA : Uw maximal. */
export const fensterOk = (typ: FensterTyp, uw: number) => ({ umax: P.tma[typ], ok: uw <= P.tma[typ] });

/** § 35c EStG : 7 % + 7 % + 6 %, plafonds annuels ; conseil 50 %. */
export function steuerbonus(kosten: number, berater = 0) {
  const jahre = P.st35c.s.map((s, i) => Math.min(kosten * s, P.st35c.m[i]));
  const summe = Math.min(jahre.reduce((x, y) => x + y, 0), P.st35c.gesamt);
  return { jahre, summe: summe + berater * P.st35c.berater };
}

/** § 35 GModG : obligation d'isoler la dalle haute ; maison ≤ 2 WE occupée au 1.2.2002 → nouveau propriétaire, 2 ans. */
export function geschossdecke(a: { we: number; selbst2002: boolean; wechsel: boolean; wechselJahr: number; wechselMonat: number }) {
  if (a.we <= R.geschoss_we_max && a.selbst2002) {
    if (!a.wechsel) return { pflicht: false as const, frist: undefined };
    return { pflicht: true as const, frist: iso(a.wechselJahr + R.geschoss_frist_jahre, a.wechselMonat) };
  }
  return { pflicht: true as const, frist: undefined };
}

export type Stufe = 'denkmal' | '85' | '70' | '55' | '40';
/** KfW 261 (Merkblatt 09/2026) : Tilgungszuschuss = taux × crédit (≤ 150 000 €/WE). */
export function kfw261(a: { stufe: Stufe; nh: boolean; wpb: boolean; sersan: boolean; kredit: number; we: number }) {
  const K = P.kfw261;
  const kredit = Math.min(a.kredit, K.kredit_max * Math.max(1, a.we));
  const wpbGilt = a.wpb && K.wpb_stufen.includes(a.stufe);
  const ss = a.sersan ? (K.sersan as Record<string, number>)[a.stufe] ?? 0 : 0;
  const satz = (K.tz as Record<string, number>)[a.stufe] + (a.nh ? K.nh : 0) + (wpbGilt ? K.wpb : 0) + ss;
  return { kredit, satz, zuschuss: kredit * satz, wpbGilt, rest: kredit * (1 - satz) };
}

/** Prix repères (ADAC) et seuil d'alerte (Verbraucherzentrale). */
export function preisCheck(a: { art: 'verbrauch' | 'bedarf'; mfh: boolean; preis: number }) {
  const key = `${a.art}_${a.mfh ? 'mfh' : 'efh'}` as 'verbrauch_efh';
  const [von, bis] = P.preise[key];
  const lage = a.preis <= 0 ? 'leer' : a.preis < P.preise.vz_billig ? 'billig' : a.preis < von ? 'unter' : a.preis <= bis ? 'im' : 'ueber';
  return { von, bis, lage };
}
