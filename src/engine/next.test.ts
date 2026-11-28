import { expect, test } from 'vitest';
import type { Project } from '../model/schema';
import { nextTarget } from './next';

const P = (id: string, n: number) => ({ id, title: id.toUpperCase(), missions: Array.from({ length: n }, (_, i) => ({ id: `m${i + 1}`, num: i + 1, title: `T${i + 1}` })) }) as unknown as Project;
const projects = { a: P('a', 2), b: P('b', 1) };

test('prima la missione dopo, poi il percorso dopo, poi il menu', () => {
  expect(nextTarget(projects, ['a', 'b'], projects.a, 'm1')).toMatchObject({ href: '#m2', label: 'Missione 2 · T2' });
  expect(nextTarget(projects, ['a', 'b'], projects.a, 'm2')).toMatchObject({ href: '?progetto=b', label: 'percorso B', to: 'al percorso B' });
  expect(nextTarget(projects, ['a', 'b'], projects.b, 'm1')).toMatchObject({ href: '?', to: 'al menu del programma' });
});
