/* Le stelle già prese non devono mai andare perse, né contare due volte (come legacy/tests/progress.test.js). */
import { beforeEach, describe, expect, test } from 'vitest';
import type { Project } from '../model/schema';
import { clear, count, exportProgress, give, importProgress, migrate, readStars, type Store } from './progress';

// localStorage finto: in Node non c'è.
let store: Record<string, string>;
const S: Store = { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } };
const broken: Store = { getItem: () => { throw new Error('no'); }, setItem: () => { throw new Error('no'); }, removeItem: () => {} };
beforeEach(() => { store = {}; });

const proj = (id: string, storageKey: string, stars: string[][], extra: Partial<Project> = {}): Project => ({
  id, title: id, storageKey, desc: '', home: '', footer: '', uses: [], glossary: [],
  missions: stars.map((s, i) => ({ id: `m${i}`, num: i, nav: '', title: '', desc: '', stars: s })), ...extra,
});
const amb = proj('ambiente', 'learning-it-ambiente-v1', [['m0-nav', 'm0-vim', 'amb-q']], { importStars: { from: 'cquest-v1', ids: ['m0-nav', 'm0-make', 'm0-vim'] } });
const cb = proj('c-base', 'cquest-v1', [['m0-q', 'm0-ext'], ['m1-q']]);
const read = (k: string) => JSON.parse(store[k] || '{}');

describe('stelle spostate da un progetto a un altro (importStars)', () => {
  test('passano al nuovo progetto e lasciano il vecchio', () => {
    store['cquest-v1'] = JSON.stringify({ 'm0-nav': 1, 'm0-vim': 1, 'm0-q': 1, 'm1-q': 1 });
    migrate(S, [amb, cb]);
    expect(read('learning-it-ambiente-v1')).toEqual({ 'm0-nav': 1, 'm0-vim': 1 });
    expect(read('cquest-v1')).toEqual({ 'm0-q': 1, 'm1-q': 1 });
  });
  test('una seconda volta non cambia niente, e non tocca le stelle nuove', () => {
    store['learning-it-ambiente-v1'] = JSON.stringify({ 'm0-nav': 1, 'amb-q': 1 });
    store['cquest-v1'] = JSON.stringify({ 'm0-q': 1 });
    migrate(S, [amb, cb]);
    expect(read('learning-it-ambiente-v1')).toEqual({ 'm0-nav': 1, 'amb-q': 1 });
    expect(read('cquest-v1')).toEqual({ 'm0-q': 1 });
  });
  test('senza progressi salvati non scrive niente', () => {
    migrate(S, [amb, cb]);
    expect(store).toEqual({});
  });
  test('con localStorage rotto non si blocca', () => {
    store['cquest-v1'] = '{non è json';
    expect(() => migrate(S, [amb, cb])).not.toThrow();
    expect(() => migrate(broken, [amb, cb])).not.toThrow();
  });
});

describe('contare le stelle', () => {
  test('si contano solo le stelle delle prove che esistono ancora', () => {
    store['cquest-v1'] = JSON.stringify({ 'm0-q': 1, 'vecchia-prova': 1 });
    expect(count(readStars(S, 'cquest-v1'), cb)).toEqual({ got: 1, total: 3 });
    expect(count(readStars(S, 'cquest-v1'), cb, 'm1')).toEqual({ got: 0, total: 1 });
  });
  test('give salva una volta, clear azzera', () => {
    give(S, cb, 'm1-q'); give(S, cb, 'm1-q');
    expect(read('cquest-v1')).toEqual({ 'm1-q': 1 });
    clear(S, cb);
    expect(read('cquest-v1')).toEqual({});
  });
  test('storage rotto o con dentro una cosa strana: zero stelle, nessun errore', () => {
    expect(readStars(broken, 'cquest-v1')).toEqual({});
    store['cquest-v1'] = '[1,2]';
    expect(readStars(S, 'cquest-v1')).toEqual({});
  });
});

describe('esporta e importa i progressi', () => {
  test('quello che esporti, importato altrove, dà le stesse stelle', () => {
    store['cquest-v1'] = JSON.stringify({ 'm0-q': 1, 'vecchia-prova': 1 });
    store['learning-it-testo-grande'] = '1';
    const file = JSON.stringify(exportProgress(S, [amb, cb], new Date('2026-11-28T10:00:00Z')));
    const old = store; store = {};
    expect(importProgress(S, [amb, cb], file)).toEqual({ ok: true, added: 2, skipped: [] });
    expect(store['cquest-v1']).toBe(old['cquest-v1']);
    expect(store['learning-it-testo-grande']).toBe('1');
    expect(store['learning-it-ambiente-v1']).toBeUndefined(); // progetto senza stelle: non si scrive
  });
  test('importare aggiunge e non toglie mai una stella', () => {
    store['cquest-v1'] = JSON.stringify({ 'm0-q': 1 });
    const file = JSON.stringify({ app: 'learning-it', version: 1, saved: '', stars: { 'c-base': ['m1-q', 'm0-q'], 'sparito': ['x'] } });
    expect(importProgress(S, [amb, cb], file)).toEqual({ ok: true, added: 1, skipped: ['sparito'] });
    expect(read('cquest-v1')).toEqual({ 'm0-q': 1, 'm1-q': 1 });
  });
  test('un file sbagliato non cambia niente e dice perché', () => {
    store['cquest-v1'] = JSON.stringify({ 'm0-q': 1 });
    for (const f of ['ciao', '{"app":"altro"}', '{"app":"learning-it","version":2,"saved":"","stars":{}}']) {
      const r = importProgress(S, [cb], f);
      expect(r.ok).toBe(false);
      if (!r.ok) expect(r.why).toMatch(/Esporta i progressi/);
    }
    expect(read('cquest-v1')).toEqual({ 'm0-q': 1 });
  });
});
