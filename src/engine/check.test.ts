import { expect, test } from 'vitest';
import { checkProblems, enough, goLabel, goVisible, initial, pick, start, type CheckData } from './check';

const d: CheckData = {
  parts: { a: { name: 'A' }, b: { name: 'B' }, c: { name: 'C' } },
  checks: [
    { q: 'Q1', a: ['a'], why: { b: 'perché B no', c: 'perché C no' }, ex: 'esempio 1', ok: 'ok 1' },
    { q: 'Q2', a: ['c'], why: { a: 'perché A no', b: 'perché B no' }, ex: 'esempio 2', ok: 'ok 2' },
  ],
};

test('si esplora: il pulsante compare quando hai visto tutto, con il suggerimento solo una volta', () => {
  let s = initial(d, false);
  expect(goVisible(d, s)).toBe(false);
  for (const id of ['a', 'b']) s = pick(d, s, id).s;
  expect(goVisible(d, s)).toBe(false);
  s = pick(d, s, 'c').s;
  expect(s.view).toEqual({ k: 'show', id: 'c', hint: true });
  expect(goVisible(d, s)).toBe(true);
  expect(pick(d, s, 'a').s.view).toEqual({ k: 'show', id: 'a', hint: false });
  expect(goLabel(d, s)).toBe('Ho visto tutto: verifica');
});

test('need: bastano alcuni pezzi', () => {
  const n = { ...d, need: 1 };
  expect(enough(n, pick(n, initial(n, false), 'b').s)).toBe(true);
  expect(goLabel(n, initial(n, false))).toBe('Ho capito: verifica');
});

test('primo errore: perché e esempio; secondo: la risposta si evidenzia; poi giusto', () => {
  let s = start(pick(d, pick(d, pick(d, initial(d, false), 'a').s, 'b').s, 'c').s);
  expect(s.aids).toBe(true);
  s = pick(d, s, 'b').s;
  expect(s.ko).toBe('<b>B</b>: non ancora. perché B no<br>esempio 1');
  expect(s.sel).toBe('b');
  s = pick(d, s, 'c').s;
  expect(s.ko).toMatch(/^<b>C<\/b>: no\. perché C no<br>.*<b>A<\/b>/);
  expect(s.sel).toBe('a'); // la risposta giusta evidenziata
  const r = pick(d, s, 'a');
  expect(r.won).toBe(false);
  expect(r.s).toMatchObject({ ci: 1, errs: 0, oks: ['ok 1'], ko: null, mode: 'check' });
});

test("l'ultima risposta giusta dà la stella, e si può rifare", () => {
  let s = initial(d, false);
  for (const id of ['a', 'b', 'c']) s = pick(d, s, id).s; // la verifica si apre dopo aver visto tutto
  s = pick(d, start(s), 'a').s;
  const r = pick(d, s, 'c');
  expect(r.won).toBe(true);
  expect(r.s).toMatchObject({ mode: 'explore', end: true, starred: true, oks: ['ok 1', 'ok 2'] });
  expect(goLabel(d, r.s)).toBe('Rifai la verifica');
  expect(goVisible(d, r.s)).toBe(true);
  // esplorando di nuovo gli aiuti tornano
  expect(pick(d, r.s, 'b').s.aids).toBe(false);
  // chi ha già la stella ha già visto tutto
  expect(goVisible(d, initial(d, true))).toBe(true);
});

test('checkProblems trova i pezzi senza spiegazione, ex e ok mancanti', () => {
  expect(checkProblems('s', d)).toEqual([]);
  const bad: CheckData = { ...d, checks: [{ q: '', a: ['zz'], why: {}, ex: '', ok: '' }] };
  expect(checkProblems('s', bad)).toHaveLength(6);
});
