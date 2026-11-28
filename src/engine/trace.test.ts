import { expect, test } from 'vitest';
import { missingRuns, rows, runLabel } from './trace';

test('le righe si numerano da 1 in ogni file, e ln conta anche le intestazioni', () => {
  const r = rows(['a', { file: 'x.c' }, 'b', 'c', { file: 'y.c' }, 'd'], (l, i, n) => `${i}:${n}:${l}`, f => `#${f}`);
  expect(r).toEqual(['0:1:a', '#x.c', '2:1:b', '3:2:c', '#y.c', '5:1:d']);
});

test('gli avvii che mancano e la ✓ sul pulsante', () => {
  expect(missingRuns(['A', 'B', 'C'], new Set([1]))).toEqual(['«A»', '«C»']);
  expect(missingRuns(['A'], new Set([0]))).toEqual([]);
  expect(runLabel('A', true)).toBe('✓ A');
  expect(runLabel('A', false)).toBe('A');
});
