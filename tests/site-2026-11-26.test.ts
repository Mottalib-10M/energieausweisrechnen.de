/** Site energieausweisrechnen.de : menu (≤ 7 rubriques, chaque page une fois), minis (une question, défauts sans NaN). */
import { describe, expect, it } from 'vitest';
import { navCategories } from '../src/i18n/nav';
import { PAGES } from '../src/lib/guides';
import { MINIS } from '../src/lib/mini-specs';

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
