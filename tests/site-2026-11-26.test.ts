/** Site energieausweisrechnen.de : menu (≤ 7 rubriques, chaque page une fois), minis (une question, défauts sans NaN). */
import { describe, expect, it } from 'vitest';
import { navCategories } from '../src/i18n/nav';
import { PAGES } from '../src/lib/guides';
import { MINIS } from '../src/lib/mini-specs';
import { itDist, lireDist, pagesDist } from './_dist';

describe('menu', () => {
  for (const l of ['de', 'en'] as const) it(`chaque page dans une seule rubrique, ≤ 7 rubriques courtes (${l})`, () => {
    const cats = navCategories(l);
    expect(cats.length).toBeLessThanOrEqual(7);
    const ids = cats.flatMap((c) => c.links.map((x) => x.href));
    expect(new Set(ids).size).toBe(PAGES.length);
    for (const c of cats) expect(c.label.length).toBeLessThanOrEqual(16);
  });
});

describe('minis', () => {
  it('chaque page a son mini, aucun mini partagé', () => {
    const minis = PAGES.map((p) => p.mini);
    for (const m of minis) expect(MINIS[m as string], m).toBeDefined();
    expect(new Set(minis).size).toBe(minis.length);
  });
  for (const [k, f] of Object.entries(MINIS)) for (const l of ['de', 'en'] as const) it(`${k} ${l} : défauts calculables, exemple présent`, () => {
    const s = f(l);
    expect(s.exemple).toBeTruthy();
    const v = Object.fromEntries(s.inputs.map((i) => [i.id, i.choisir && !i.def ? Number(i.options![0].value) : i.def])); // `choisir` : pas de calcul tant que vide
    const out = s.run(v);
    expect(JSON.stringify(out)).not.toMatch(/NaN|undefined|Infinity/);
    for (const i of s.inputs) if (i.options && i.options.length <= 5 && !i.choisir) expect(i.options.some((o) => Number(o.value) === i.def), `${k}.${i.id} défaut dans les options`).toBe(true);
  });
});

// Relecture du 2026-11-26 : chaque outil porte `data-calc` (sélecteur commun de la factory) ; la mention d'exemple ou
// l'attente sur chaque `[data-calc]` est vérifiée par tests/trame-2026-11-26.test.ts.
describe('outils dans dist/', () => {
  itDist('chaque [data-mini] porte aussi [data-calc], chaque page-outil en a un', () => {
    const pages = pagesDist().map((p) => [p, lireDist(p)] as const);
    for (const [p, h] of pages) for (const m of h.matchAll(/<div[^>]*data-mini="([^"]*)"[^>]*>/g)) expect(m[0], p).toContain(`data-calc="${m[1]}"`);
    expect(pages.filter(([, h]) => h.includes('data-calc=')).length).toBeGreaterThanOrEqual(PAGES.length * 2);
  });
});

/** Reprise du tour 02 (27/11) : la bascule 1977 / 2027 répond pour la maison du lecteur (§ 80 Abs. 3 GModG ; ADAC 29.07.2026). */
import { welcherAusweis } from '../src/lib/minis/_kit';
import kosten from '../src/lib/minis/kosten';
describe('welcherAusweis', () => {
  const t = { vor1977: true };
  it('sans année : la question, pas de règle', () => expect(welcherAusweis('de', { vor1977: 1, wschv: 0, we: 1, neu: 0 })).toMatch(/wann das Haus gebaut/));
  it('avant 1977, non isolée, 1 logement, 2026 : Bedarfsausweis et 180 à 450 € de moins en 2027', () => {
    const s = welcherAusweis('de', { vor1977: 1, wschv: 0, we: 1, neu: 0 }, t);
    expect(s).toMatch(/nur ein Bedarfsausweis/); expect(s).toMatch(/180\s€ bis 450\s€ weniger/);
  });
  it('isolée au niveau 1977, ou 5 logements, ou après 1977 : choix', () => {
    for (const v of [{ vor1977: 1, wschv: 1, we: 1, neu: 0 }, { vor1977: 1, wschv: 0, we: 5, neu: 0 }, { vor1977: 0, wschv: 0, we: 1, neu: 0 }]) expect(welcherAusweis('de', v, t)).toMatch(/Sie haben die Wahl/);
  });
  it('2027 : Verbrauchsausweis suffit (maison d’habitation)', () => expect(welcherAusweis('de', { vor1977: 1, wschv: 0, we: 1, neu: 1 }, t)).toMatch(/genügt ein Verbrauchsausweis/));
  it('Kosten : Verbrauchsausweis pour une maison d’avant 1977 non isolée → alerte', () => {
    const o = kosten('de').run({ art: 1, mfh: 0, vor1977: 1, wschv: 0, preis: 59 }, { art: true, preis: true, vor1977: true });
    expect(o.reponse).toMatch(/^Vorsicht/); expect(o.alert ?? '').toMatch(/^Achtung/);
  });
});
