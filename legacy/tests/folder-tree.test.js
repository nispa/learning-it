/* Percorsi dell'albero di cartelle: le stesse regole del terminale (/, ~, ., ..). */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const LI = require('./load.js').load();
const { resolve, exists, str } = LI.folderTree;
const HOME = ['home', 'vagrant'], TREE = { home: { vagrant: {} }, lab: { '0_intro': {} } };

test('assoluto: parte dalla radice, da qualunque cartella', () => {
  assert.deepEqual(resolve(['home', 'vagrant'], '/lab/0_intro', HOME), ['lab', '0_intro']);
  assert.deepEqual(resolve(['lab'], '/', HOME), []);
});
test('relativo: parte da dove sei', () => {
  assert.deepEqual(resolve(['lab'], '0_intro', HOME), ['lab', '0_intro']);
  assert.deepEqual(resolve(['lab', '0_intro'], '..', HOME), ['lab']);
  assert.deepEqual(resolve(['lab', '0_intro'], '../..', HOME), []);
  assert.deepEqual(resolve(['lab'], '.', HOME), ['lab']);
  assert.deepEqual(resolve(['lab'], './0_intro/', HOME), ['lab', '0_intro']);
});
test('~ è la casa; vuoto resta dove sei; .. dalla radice resta alla radice', () => {
  assert.deepEqual(resolve(['lab', '0_intro'], '~', HOME), HOME);
  assert.deepEqual(resolve([], '~/x', HOME), ['home', 'vagrant', 'x']);
  assert.deepEqual(resolve(['lab'], '', HOME), ['lab']);
  assert.deepEqual(resolve([], '..', HOME), []);
});
test('exists e str', () => {
  assert.equal(exists(TREE, ['lab', '0_intro']), true);
  assert.equal(exists(TREE, ['lab', 'nope']), false);
  assert.equal(exists(TREE, []), true);
  assert.equal(str(['lab', '0_intro']), '/lab/0_intro');
  assert.equal(str([]), '/');
});
