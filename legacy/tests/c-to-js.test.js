const { test } = require('node:test');
const assert = require('node:assert/strict');
const LI = require('./load.js').load();
const somma = { id: 'somma', p: 2 };

test('funzione corretta: nomi dei parametri e corpo', () => {
  const r = LI.cToJs('int somma(int a, int b){\n    return a + b;\n}', somma);
  assert.deepEqual(r.names, ['a', 'b']);
  assert.equal(new Function(...r.names, r.body)(2, 3), 5);
});
test('il ciclo for con int diventa JavaScript eseguibile', () => {
  const r = LI.cToJs('int potenza(int base, int esponente){\n    int r = 1;\n    for(int i = 0; i < esponente; i++){\n        r = r * base;\n    }\n    return r;\n}', { id: 'potenza', p: 2 });
  assert.equal(r.err, undefined);
  assert.equal(new Function(...r.names, r.body)(3, 4), 81);
});
const err = (src, re) => { const r = LI.cToJs(src, somma); assert.ok(r.err, 'doveva dare errore'); assert.match(r.err, re); };
test('nome sbagliato', () => err('int sum(int a, int b){ return a+b; }', /si chiama/));
test('numero di parametri sbagliato', () => err('int somma(int a){ return a; }', /2 parametri/));
test('manca return', () => err('int somma(int a, int b){\n  a + b;\n}', /return/));
test('printf non serve', () => err('int somma(int a, int b){\n  printf("%d", a+b);\n  return 0;\n}', /printf/));
test('manca il punto e virgola', () => err('int somma(int a, int b){\n  return a + b\n}', /punto e virgola/));
test('void non restituisce niente', () => err('void somma(int a, int b){ return; }', /void/));
test('manca la graffa di chiusura', () => err('int somma(int a, int b){\n  return a + b;\n', /graffa/));
test('parametro senza tipo', () => err('int somma(a, int b){ return a+b; }', /parametro/));
