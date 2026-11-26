import { describe, it, expect } from 'vitest';
import * as M from './index';
const P = M.P;
describe('Energieausweis', () => {
  it('gültig 10 Jahre (§ 79 Abs. 3)', () => {
    const g = M.gueltigkeit(2017, 3, '2026-11-26');
    expect(g.bisJahr).toBe(2027); expect(g.monateRest).toBe(4); expect(g.gueltig).toBe(true);
    expect(M.gueltigkeit(2016, 1, '2026-11-26').gueltig).toBe(false);
  });
  it('Bedarfsausweis vor 1977 nur bis Ende 2026, ab 2027 nur Nichtwohngebäude', () => {
    expect(M.ausweisArt({ nutzung: 'wohn', we: 1, vor1977: true, wschv: false, neu: false })).toBe('bedarf');
    expect(M.ausweisArt({ nutzung: 'wohn', we: 5, vor1977: true, wschv: false, neu: false })).toBe('wahl');
    expect(M.ausweisArt({ nutzung: 'wohn', we: 1, vor1977: true, wschv: true, neu: false })).toBe('wahl');
    expect(M.ausweisArt({ nutzung: 'wohn', we: 1, vor1977: true, wschv: false, neu: true })).toBe('wahl');
    expect(M.ausweisArt({ nutzung: 'gemischt', we: 1, vor1977: false, wschv: false, neu: true })).toBe('bedarf');
  });
  it('Pflicht : kleines Gebäude 50 m² (≤ 2026, < 2027), Denkmal 2026, Verlängerung 2027', () => {
    expect(M.pflicht({ anlass: 'verkauf', flaeche: 50, denkmal: false, neu: false }).pflicht).toBe(false);
    expect(M.pflicht({ anlass: 'verkauf', flaeche: 50, denkmal: false, neu: true }).pflicht).toBe(true);
    expect(M.pflicht({ anlass: 'verkauf', flaeche: 140, denkmal: true, neu: false }).grund).toBe('denkmal');
    expect(M.pflicht({ anlass: 'verkauf', flaeche: 140, denkmal: true, neu: true }).pflicht).toBe(true);
    expect(M.pflicht({ anlass: 'verlaengerung', flaeche: 80, denkmal: false, neu: false }).pflicht).toBe(false);
    expect(M.pflicht({ anlass: 'verlaengerung', flaeche: 80, denkmal: false, neu: true }).pflicht).toBe(true);
  });
  it('Klassen Anlage 10', () => {
    expect(M.klasse(30).klasse).toBe('A+'); expect(M.klasse(31).klasse).toBe('A'); expect(M.klasse(165).klasse).toBe('F');
    expect(M.klasse(165).bisBesser).toBe(5); expect(M.klasse(251).klasse).toBe('H');
  });
  it('Kennwert aus Verbrauch (§ 82 Abs. 2)', () => {
    const k = M.verbrauchKennwert({ kwh: 23100, wohnflaeche: 140, keller: false, we: 1, wwDezentral: false, neu: false });
    expect(k.nf).toBe(168); expect(k.kennwert).toBeCloseTo(137.5, 1);
    expect(M.verbrauchKennwert({ kwh: 0, wohnflaeche: 100, keller: true, we: 1, wwDezentral: true, neu: true }).ww).toBe(16);
  });
  it('Abrechnungen : 36 Monate 2026, 24 Monate 2027, ≤ 18 Monate alt', () => {
    expect(M.abrechnungOk({ monate: 24, alterMonate: 6, neu: false }).fehlt).toBe(12);
    expect(M.abrechnungOk({ monate: 24, alterMonate: 6, neu: true }).ok).toBe(true);
    expect(M.abrechnungOk({ monate: 36, alterMonate: 19, neu: false }).zuAlt).toBe(true);
  });
});
describe('BEG EM', () => {
  it('Höchstgrenzen (8.3.1 a)', () => {
    expect(M.hoechstgrenze(1, false)).toBe(30000); expect(M.hoechstgrenze(3, false)).toBe(60000);
    expect(M.hoechstgrenze(8, false)).toBe(30000 + 5 * 15000 + 2 * 8000); expect(M.hoechstgrenze(1, true)).toBe(60000);
  });
  it('iSFP-Bonus nur auf den Teil über 30 000 € (BAFA-Beispiel)', () => {
    const z = M.begZuschuss({ daemmung: 38000, fenster: 18000, anlage: 0, we: 1, isfp: true, wpb: false });
    expect(z.foerderfaehig).toBe(56000); expect(z.basis).toBe(8400); expect(z.isfpTeil).toBeCloseTo(1300); expect(z.zuschuss).toBeCloseTo(9700);
    const o = M.begZuschuss({ daemmung: 38000, fenster: 18000, anlage: 0, we: 1, isfp: false, wpb: false });
    expect(o.zuschuss).toBe(4500);
    const u = M.begZuschuss({ daemmung: 20000, fenster: 0, anlage: 0, we: 1, isfp: true, wpb: false });
    expect(u.isfpTeil).toBe(0); expect(u.zuschuss).toBe(3000);
    // 3 WE : Mindestinvestition 60 000 €
    expect(M.begZuschuss({ daemmung: 59000, fenster: 0, anlage: 0, we: 3, isfp: true, wpb: false }).isfpGilt).toBe(false);
  });
  it('WPB-Bonus : annoncé, pas ouvert → montré à part, jamais dans le Zuschuss', () => {
    const a = { daemmung: 20000, fenster: 0, anlage: 0, we: 1, isfp: true, wpb: true };
    const z = M.begZuschuss(a);
    expect(P.beg.wpb_in_kraft).toBe(false);
    expect(z.wpbTeil).toBe(0); expect(z.wpbMoeglich).toBeCloseTo(1000); expect(z.zuschuss).toBe(3000);
    expect(M.begZuschuss({ ...a, isfp: false }).wpbMoeglich).toBe(0);
    expect(M.begZuschuss({ ...a, fenster: 20000 }).wpbMoeglich).toBeCloseTo(1000); // Dämmung seulement : la part des fenêtres ne compte pas
  });
  it('Mindestinvestition 300 €', () => {
    expect(M.begZuschuss({ daemmung: 0, fenster: 299, anlage: 0, we: 1, isfp: false, wpb: false }).zuschuss).toBe(0);
  });
  it('EBW und Fachplanung', () => {
    expect(M.ebw(1600, 1, false).zuschuss).toBe(650); expect(M.ebw(1000, 1, false).zuschuss).toBe(500);
    expect(M.ebw(2400, 4, true).zuschuss).toBe(850 + 250);
    expect(M.fachplanung(12000, 1).zuschuss).toBe(2500); expect(M.fachplanung(30000, 12).cap).toBe(20000);
  });
});
describe('Übrige', () => {
  it('Fenster TMA', () => { expect(M.fensterOk('fenster', 0.95).ok).toBe(true); expect(M.fensterOk('fenster', 1.0).ok).toBe(false); expect(M.fensterOk('dachfenster', 1.0).ok).toBe(true); });
  it('§ 35c : 20 % über drei Jahre, höchstens 40 000 €', () => {
    expect(M.steuerbonus(18000).summe).toBeCloseTo(3600); expect(M.steuerbonus(300000).summe).toBe(40000);
  });
  it('§ 35 : Frist 2 Jahre nach Eigentümerwechsel', () => {
    expect(M.geschossdecke({ we: 1, selbst2002: true, wechsel: true, wechselJahr: 2026, wechselMonat: 5 }).frist).toBe('2028-05-01');
    expect(M.geschossdecke({ we: 1, selbst2002: true, wechsel: false, wechselJahr: 0, wechselMonat: 1 }).pflicht).toBe(false);
    expect(M.geschossdecke({ we: 3, selbst2002: true, wechsel: false, wechselJahr: 0, wechselMonat: 1 }).pflicht).toBe(true);
  });
  it('KfW 261 Tilgungszuschuss (Merkblatt 09/2026)', () => {
    expect(M.kfw261({ stufe: '55', nh: false, wpb: false, sersan: false, kredit: 120000, we: 1 }).zuschuss).toBeCloseTo(6000);
    expect(M.kfw261({ stufe: '40', nh: true, wpb: true, sersan: false, kredit: 200000, we: 1 }).zuschuss).toBeCloseTo(37500);
    expect(M.kfw261({ stufe: '85', nh: false, wpb: true, sersan: false, kredit: 100000, we: 1 }).satz).toBe(0);
    expect(M.kfw261({ stufe: '70', nh: false, wpb: false, sersan: true, kredit: 100000, we: 1 }).satz).toBeCloseTo(0.05);
  });
  it('Preis-Check', () => {
    expect(M.preisCheck({ art: 'verbrauch', mfh: false, preis: 49 }).lage).toBe('billig');
    expect(M.preisCheck({ art: 'bedarf', mfh: false, preis: 450 }).lage).toBe('im');
  });
  it('exemple dans params', () => { expect(P.exemple.valeurs.we).toBe(1); });
});
