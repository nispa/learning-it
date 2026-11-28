/* I numeri grandi letti a parole (LI.circa) e scritti con i punti delle migliaia (LI.num). */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const LI = require('./load.js').load();

test('sotto mille non si aggiunge niente', () => {
  assert.equal(LI.circa(255), '');
  assert.equal(LI.circa(-128), '');
});
test('le grandezze dei tipi interi', () => {
  assert.equal(LI.circa(32767), 'circa 33 mila');
  assert.equal(LI.circa(65535), 'circa 66 mila');
  assert.equal(LI.circa(2147483647), 'circa 2 miliardi');
  assert.equal(LI.circa(-2147483648), 'circa meno 2 miliardi');
  assert.equal(LI.circa(4294967295), 'circa 4 miliardi');
  assert.equal(LI.circa(9223372036854775807n), 'circa 9 miliardi di miliardi');
  assert.equal(LI.circa(18446744073709551615n), 'circa 18 miliardi di miliardi');
});
test('il singolare: mille, un milione, un miliardo', () => {
  assert.equal(LI.circa(1000), 'circa mille');
  assert.equal(LI.circa(1200000), 'circa un milione');
  assert.equal(LI.circa(1000000000), 'circa un miliardo');
  assert.equal(LI.circa(1500000000000000), 'circa 2 milioni di miliardi');
});
test('LI.num: punti delle migliaia, segno meno vero, lettura a parole', () => {
  assert.equal(LI.num(127), '127');
  assert.equal(LI.num(-2147483648), '−2.147.483.648 <span class="circa">(circa meno 2 miliardi)</span>');
  assert.equal(LI.num(4294967295), '4.294.967.295 <span class="circa">(circa 4 miliardi)</span>');
});
