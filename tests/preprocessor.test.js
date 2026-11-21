const { test } = require('node:test');
const assert = require('node:assert/strict');
const LI = require('./load.js').load();
const out = src => LI.preprocess(src).out.map(l => l.t).join('\n').trim();

test('#define senza parametri', () => assert.equal(out('#define MAX 10\nint v[MAX];'), 'int v[10];'));
test('la macro senza parentesi è una trappola', () => assert.equal(out('#define Q(x) x*x\nint b = Q(1+2);'), 'int b = 1+2*1+2;'));
test('la macro con le parentesi', () => assert.equal(out('#define Q(x) ((x)*(x))\nint b = Q(1+2);'), 'int b = ((1+2)*(1+2));'));
test('dentro le stringhe non si sostituisce', () => assert.equal(out('#define DEBUG 1\nprintf("DEBUG");'), 'printf("DEBUG");'));
test('i commenti spariscono', () => assert.equal(out('int x; // commento\n/* altro */int y;'), 'int x; \nint y;'));
test('#if 0 elimina, #if 1 tiene', () => {
  assert.equal(out('a\n#if 0\nb\n#endif\nc'), 'a\nc');
  assert.equal(out('a\n#if 1\nb\n#endif\nc'), 'a\nb\nc');
});
test('#ifdef e #ifndef', () => {
  assert.equal(out('#define DEBUG\n#ifdef DEBUG\nsi\n#endif\n#ifndef DEBUG\nno\n#endif'), 'si');
  assert.equal(out('#ifdef DEBUG\nsi\n#endif\n#ifndef DEBUG\nno\n#endif'), 'no');
});
test('#undef', () => assert.equal(out('#define D\n#undef D\n#ifdef D\nsi\n#else\nno\n#endif'), 'no'));
test('#if con una macro e #else', () => assert.equal(out('#define SWITCH 0\n#if SWITCH\nuno\n#else\nzero\n#endif'), 'zero'));
test('#elif e defined()', () => assert.equal(out('#define B\n#if defined(A)\na\n#elif defined(B)\nb\n#else\nc\n#endif'), 'b'));
test('#include copia il file .h', () => {
  const r = LI.preprocess('#include "operazioni.h"\nint main(void){}');
  assert.match(r.out[0].t, /int somma/);
  assert.equal(r.out[0].k, 'inc');
});
test('il diario segnala un #endif mancante', () => {
  const r = LI.preprocess('#if 1\nx');
  assert.ok(r.log.some(l => /manca un <code>#endif<\/code>/.test(l)));
});
test('ppEval: operatori', () => {
  assert.equal(LI.ppEval('1 + 2 * 3 == 7 && !0', {}), 1);
  assert.equal(LI.ppEval('(1 || 0) && 0', {}), 0);
});
