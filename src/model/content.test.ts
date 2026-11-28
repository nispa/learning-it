/* Tutti i contenuti di content/ passano la validazione, e la validazione trova davvero gli errori. */
import { expect, test } from 'vitest';
import catalog from '../../content/catalog.json';
import { order, projects } from './content';
import { validate } from './validate';

const files = Object.fromEntries(Object.values(projects).map(p => [`${p.id}/project.json`, p]));

test('i contenuti di content/ sono validi', () => {
  expect(validate(catalog, files)).toEqual([]);
});

test('ci sono tutti i progetti e tutte le missioni della v1.0', () => {
  expect(order.length).toBe(13);
  expect(Object.values(projects).reduce((s, p) => s + p.missions.length, 0)).toBe(71);
});

test('gli storageKey non cambiano mai', () => {
  expect(projects['c-base'].storageKey).toBe('cquest-v1');
  expect(projects['c-moduli'].storageKey).toBe('learning-it-c-moduli-v1');
});

test('la validazione trova gli errori', () => {
  const p = structuredClone(projects['c-moduli']);
  p.glossary[0].mission = 'm99';
  p.uses.push('nessuno');
  p.home += '<a href="?progetto=c-base#m42">x</a><a href="#boh">y</a>';
  p.missions[1].stars.push(p.missions[0].stars[0]);
  const err = validate(catalog, { ...files, 'c-moduli/project.json': p });
  expect(err).toEqual(expect.arrayContaining([
    expect.stringMatching(/rimanda alla missione «m99»/),
    expect.stringMatching(/uses rimanda a «nessuno»/),
    expect.stringMatching(/c-base#m42/),
    expect.stringMatching(/#boh/),
    expect.stringMatching(/stella doppio/),
  ]));
  expect(validate({ areas: [] }, files)[0]).toMatch(/catalog\.json/);
});
