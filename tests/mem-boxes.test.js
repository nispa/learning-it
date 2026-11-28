/* LI.memBoxes: la freccia «↑ nome» va sotto la scatola che ha l'indirizzo contenuto nel puntatore. */
const test = require('node:test');
const assert = require('node:assert/strict');
const LI = require('./load.js').load();

test('targets: un puntatore indica la scatola con il suo indirizzo; NULL e valori sporchi nessuna', () => {
  const cells = [{ a: '0x10', n: 'p', v: '0x18', ptr: 1 }, { a: '0x18', n: 'x', v: '5' }, { a: '0x20', n: 'q', v: '0x18', ptr: 1 }, { a: '0x28', n: 'r', v: 'NULL', ptr: 1 }, { a: '0x30', n: 's', v: '???', ptr: 1 }];
  assert.deepEqual(LI.memBoxes.targets(cells), { 1: ['p', 'q'] });
});

test('targets: un numero che non è un puntatore non fa frecce, anche se sembra un indirizzo', () => {
  assert.deepEqual(LI.memBoxes.targets([{ a: '0x10', n: 'x', v: '0x10' }]), {});
});

test('of: mette i valori della traccia nelle scatole e segna quelle appena cambiate', () => {
  const cells = LI.memBoxes.of([{ a: '0x0', n: 'v[0]' }, { a: '0x4', n: 'v[1]' }, { a: '0x8', n: 'i' }], { 'v[0]': 1, 'v[1]': 2 }, ['v[0]', 'v[1]']);
  assert.deepEqual(cells.map(c => [c.v, c.hi]), [['1', true], ['2', true], [undefined, false]]);
});

test('memBoxes: le scatole con id sono pezzi cliccabili, il testo passa da esc', () => {
  const h = LI.memBoxes([{ a: '0x0', n: 'c', v: "'<'", id: 'k' }, { a: '0x8', n: 'p', v: '0x0', ptr: 1 }], 'prova');
  assert.match(h, /<button class="mv part" data-p="k" tabindex="0"[^>]*>'&lt;'<\/button>/);
  assert.match(h, /class="mb to"/);
  assert.ok(h.includes('↑ p'));
});

test('zones: la freccia va anche da una zona all\'altra (un parametro puntatore indica una scatola di main)', () => {
  const h = LI.memBoxes.zones([{ t: 'main', cells: [{ a: '0x7F0C', n: 'x', v: '1' }] }, { t: 'f', cells: [{ a: '0x7E00', n: 'p', v: '0x7F0C', ptr: 1 }] }], 'prova');
  assert.match(h, /<p class="mzone">main<\/p><div class="mrow"><div class="mb to">/);
  assert.ok(h.includes('↑ p'));
});
