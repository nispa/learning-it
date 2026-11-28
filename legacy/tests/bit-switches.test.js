/* I bit di un numero su n bit, anche negativo (complemento a due): servono per illuminare gli interruttori giusti. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const LI = require('./load.js').load();
const bits = LI.bitSwitches.bits;

test('numeri senza segno su 4 bit', () => {
  assert.deepEqual(bits(5, 4), [0, 1, 0, 1]);
  assert.deepEqual(bits(15, 4), [1, 1, 1, 1]);
  assert.deepEqual(bits(0, 4), [0, 0, 0, 0]);
});
test('numeri negativi in complemento a due su 4 bit (esempi della dispensa)', () => {
  assert.deepEqual(bits(-5, 4), [1, 0, 1, 1]);
  assert.deepEqual(bits(-1, 4), [1, 1, 1, 1]);
  assert.deepEqual(bits(-8, 4), [1, 0, 0, 0]);
  assert.deepEqual(bits(-2, 4), [1, 1, 1, 0]);
});
