/* LI.gdbSim.exec: il GDB finto si ferma prima della riga, next salta le funzioni chiamate, print rispetta lo scope. */
const test = require('node:test');
const assert = require('node:assert/strict');
const LI = require('./load.js').load();
const G = LI.gdbSim;

// main.c: 3 int t = 0; 4 t = doppio(5); 5 printf; 6 return 0;  calc.c: 2 int r = n * 2; 3 return r;
const P = {
  name: 'prova',
  files: { 'main.c': ['#include <stdio.h>', 'int main(void) {', '    int t = 0;', '    t = doppio(5);', '    printf("%d\\n", t);', '    return 0;', '}'],
    'calc.c': ['int doppio(int n) {', '    int r = n * 2;', '    return r;', '}'] },
  funcs: { main: ['main.c', 3], doppio: ['calc.c', 2] },
  globals: { },
  states: G.record((at, v, print) => {
    v.t = null; at('main.c', 3);
    v.t = 0; at('main.c', 4);
    const t = v.t; v.t = undefined; v.n = 5; v.r = null; at('calc.c', 2, 'doppio (n=5)', 1);
    v.r = 10; at('calc.c', 3, 'doppio (n=5)', 1);
    v.n = undefined; v.r = undefined; v.t = 10; void t; at('main.c', 5);
    print('10\n'); at('main.c', 6);
  }),
};
const run = cmds => cmds.reduce((a, c) => { const r = G.exec(P, a.S, c); return { S: r.S, all: [...a.all, r] }; }, { S: G.fresh(), all: [] });

test('break main + run: si ferma alla prima riga di main, prima di eseguirla', () => {
  const { all } = run(['break main', 'run']);
  assert.match(all[0].out, /^Breakpoint 1 at 0x[0-9a-f]+: file main.c, line 3\.$/);
  assert.match(all[1].out, /Breakpoint 1, main \(\) at main.c:3\n3\tint t = 0;$/);
});

test('print prima che la riga dia il valore: numero a caso, con la spiegazione', () => {
  const { all } = run(['break main', 'run', 'print t', 'next', 'print t']);
  assert.equal(all[2].out, '$1 = 21845');
  assert.match(all[2].note, /non è ancora stata eseguita/);
  assert.equal(all[4].out, '$2 = 0');
});

test('next esegue la chiamata tutta; con un breakpoint dentro si ferma nella funzione', () => {
  const a = run(['break 4', 'run', 'next']).all;
  assert.match(a[2].out, /^5\tprintf/);
  const b = run(['break 4', 'break calc.c:2', 'run', 'next']).all;
  assert.match(b[3].out, /Breakpoint 2, doppio \(n=5\) at calc.c:2\n2\tint r = n \* 2;/);
});

test('l\'uscita del programma arriva prima della riga dove ci si ferma', () => {
  const { all } = run(['break 5', 'run', 'next']);
  assert.equal(all[2].out, '10\n6\treturn 0;');
  const r = run(['break 5', 'run', 'continue']).all;
  assert.match(r[2].out, /^Continuing\.\n10\n\[Inferior 1 \(process \d+\) exited normally\]$/);
});

test('step entra nella funzione; finita la funzione si torna a main', () => {
  const { all } = run(['break 4', 'run', 'step', 'next', 'next']);
  assert.match(all[2].out, /^doppio \(n=5\) at calc.c:2\n2\tint r = n \* 2;$/);
  assert.match(all[4].out, /^main \(\) at main.c:5\n5\tprintf/); // finita doppio, di nuovo in main
});

test('print rispetta lo scope: n esiste solo dentro doppio', () => {
  const { all } = run(['break calc.c:2', 'run', 'print n', 'print t', 'continue', 'print n']);
  assert.equal(all[2].out, '$1 = 5');
  assert.equal(all[3].out, 'No symbol "t" in current context.');
  assert.equal(all[5].out, 'No symbol "n" in current context.');
});

test('break su una riga senza istruzioni va alla prima riga che ne ha una', () => {
  const r = G.exec(P, G.fresh(), 'break 2');
  assert.deepEqual(r.S.bps, [{ f: 'main.c', ln: 3, k: 1 }]);
  assert.match(r.note, /Alla riga 2 non c'è un'istruzione/);
  assert.equal(G.exec(P, G.fresh(), 'break 40').out, 'No line 40 in file "main.c".');
});

test('Invio da solo ripete next; comandi sbagliati spiegati; il testo dello studente passa da esc', () => {
  const { all } = run(['break main', 'run', 'next', '']);
  assert.match(all[3].out, /^5\tprintf/);
  assert.match(G.exec(P, G.fresh(), 'Run').note, /minuscolo/);
  assert.match(G.exec(P, G.fresh(), 'gcc -g main.c').note, /dentro GDB/);
  assert.doesNotMatch(G.exec(P, G.fresh(), '<img>').note, /<img>/);
  assert.equal(G.exec(P, G.fresh(), 'next').out, 'The program is not being run.');
});

test('finita una funzione si torna alla riga della chiamata, se c\'è ancora da fare; next da lì la salta', () => {
  const Q = { name: 'q', files: { 'a.c': ['int main(void) {', '    int t = f(2);', '    return t;', '}', 'int f(int x) {', '    return x * 3;', '}'] }, funcs: { main: ['a.c', 2], f: ['a.c', 6] },
    states: G.record((at, v) => { v.t = null; at('a.c', 2); v.x = 2; at('a.c', 6, 'f (x=2)', 1); at('a.c', 7, 'f (x=2)', 1); v.x = undefined; at('a.c', 2); v.t = 6; at('a.c', 3); }) };
  assert.equal(Q.states[3].back, true);
  const go = cmds => cmds.reduce((a, c) => { const r = G.exec(Q, a.S, c); return { S: r.S, all: [...a.all, r] }; }, { S: G.fresh(), all: [] }).all;
  assert.match(go(['break 2', 'run', 'next']).at(-1).out, /^3\treturn t;$/);
  const r = go(['break f', 'run', 'next', 'next']).at(-1);
  assert.match(r.out, /^main \(\) at a.c:2\n2\tint t = f\(2\);$/);
  assert.match(r.note, /riga della chiamata/);
  assert.match(go(['break 2', 'break f', 'run', 'continue', 'continue']).at(-1).out, /exited normally/);
});
