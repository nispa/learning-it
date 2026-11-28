/* LI.codeTrace.record: i passi fotografano le variabili e quello che il programma ha stampato fino a lì. */
const test = require('node:test');
const assert = require('node:assert/strict');
const LI = require('./load.js').load();

test('record: ogni passo ha la sua copia delle variabili e dell\'uscita', () => {
  const steps = LI.codeTrace.record((s, v, print) => {
    v.i = 0; s(0, 'inizio', 'i');
    while (v.i < 2) { print(`${v.i} `); s(1, 'stampa'); v.i++; s(2, 'passo', 'i'); }
  });
  assert.equal(steps.length, 5);
  assert.deepEqual(steps.map(x => x.v.i), [0, 0, 1, 1, 2]);
  assert.deepEqual(steps.map(x => x.out), ['', '0 ', '0 ', '0 1 ', '0 1 ']);
  assert.equal(steps[0].hi, 'i');
  assert.equal(steps[1].hi, undefined);
});

test('pic: le righe [id, testo] diventano pulsanti, il testo passa da esc', () => {
  const h = LI.codeTrace.pic(['int a;', ['x', '    if (a < 3) {']], 'prova');
  assert.match(h, /    <button class="lnbtn part" data-p="x" tabindex="0">if \(a &lt; 3\) \{<\/button>/);
  assert.ok(h.includes('int a;'));
});
