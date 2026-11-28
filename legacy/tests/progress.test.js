/* Spostamento delle stelle quando una missione passa a un altro progetto (LI.progress.migrate).
   Le stelle già prese non devono mai andare perse, né contare due volte. */
const { test } = require('node:test');
const assert = require('node:assert/strict');

// localStorage finto: in Node non c'è.
const store = {};
globalThis.localStorage = { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); } };
const LI = require('./load.js').load();
const read = k => JSON.parse(store[k] || '{}');

test('le stelle importate passano al nuovo progetto e lasciano il vecchio', () => {
  store['cquest-v1'] = JSON.stringify({ 'm0-nav': 1, 'm0-vim': 1, 'm0-q': 1, 'm1-q': 1 });
  LI.progress.migrate(Object.values(LI.projects));
  assert.deepEqual(read('learning-it-ambiente-v1'), { 'm0-nav': 1, 'm0-vim': 1 });
  assert.deepEqual(read('cquest-v1'), { 'm0-q': 1, 'm1-q': 1 });
});

test('una seconda volta non cambia niente, e non tocca le stelle nuove', () => {
  store['learning-it-ambiente-v1'] = JSON.stringify({ 'm0-nav': 1, 'm0-vim': 1, 'amb-q': 1 });
  LI.progress.migrate(Object.values(LI.projects));
  assert.deepEqual(read('learning-it-ambiente-v1'), { 'm0-nav': 1, 'm0-vim': 1, 'amb-q': 1 });
  assert.deepEqual(read('cquest-v1'), { 'm0-q': 1, 'm1-q': 1 });
});

test('senza progressi salvati non scrive niente', () => {
  for (const k of Object.keys(store)) delete store[k];
  LI.progress.migrate(Object.values(LI.projects));
  assert.deepEqual(store, {});
});

test('con localStorage rotto non si blocca', () => {
  store['cquest-v1'] = '{non è json';
  assert.doesNotThrow(() => LI.progress.migrate(Object.values(LI.projects)));
});

/* Il menu iniziale conta le stelle di un progetto senza caricarlo. Se una prova è stata tolta,
   la sua stella resta salvata: non deve contare, altrimenti il menu mostra più stelle del totale. */
test('il menu conta solo le stelle delle prove che esistono ancora', () => {
  for (const k of Object.keys(store)) delete store[k];
  store['cquest-v1'] = JSON.stringify({ 'm0-q': 1, 'vecchia-prova': 1 });
  LI.progress.saveTotal('c-base', ['m0-q', 'm0-ext']);
  assert.equal(LI.progress.totals()['c-base'], 2);
  assert.equal(LI.progress.peek('cquest-v1', 'c-base'), 1);
});

test('un totale salvato come numero (versione vecchia) funziona ancora', () => {
  store['learning-it-totali'] = JSON.stringify({ 'c-base': 28 });
  assert.equal(LI.progress.totals()['c-base'], 28);
  assert.equal(LI.progress.peek('cquest-v1', 'c-base'), 2); // senza elenco si contano tutte
});
