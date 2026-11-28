/* Il GDB finto (portato da legacy/tests/gdb-sim.test.js): si ferma prima della riga, next salta le funzioni chiamate,
   print rispetta lo scope. Poi: le condizioni dei compiti delle due missioni scattano al momento giusto. */
import { expect, test } from 'vitest';
import { banner, exec, fresh, matches, record, submit, type GdbSession } from './gdb';
import { missions } from '../model/all-missions';
import { cmdsOf } from './gdb-cmds';
import type { GdbProg } from '../model/schema';

// main.c: 3 int t = 0; 4 t = doppio(5); 5 printf; 6 return 0;  calc.c: 2 int r = n * 2; 3 return r;
const P: GdbProg = {
  name: 'prova',
  files: { 'main.c': ['#include <stdio.h>', 'int main(void) {', '    int t = 0;', '    t = doppio(5);', '    printf("%d\\n", t);', '    return 0;', '}'],
    'calc.c': ['int doppio(int n) {', '    int r = n * 2;', '    return r;', '}'] },
  funcs: { main: ['main.c', 3], doppio: ['calc.c', 2] },
  globals: {},
  states: record((at, v, print) => {
    v.t = null; at('main.c', 3);
    v.t = 0; at('main.c', 4);
    v.t = undefined; v.n = 5; v.r = null; at('calc.c', 2, 'doppio (n=5)', 1);
    v.r = 10; at('calc.c', 3, 'doppio (n=5)', 1);
    v.n = undefined; v.r = undefined; v.t = 10; at('main.c', 5);
    print('10\n'); at('main.c', 6);
  }),
};
const play = (prog: GdbProg, cmds: string[]) =>
  cmds.reduce((a, c) => { const r = exec(prog, a.S, c); return { S: r.S, all: [...a.all, r] }; }, { S: fresh(), all: [] as ReturnType<typeof exec>[] }).all;
const run = (cmds: string[]) => play(P, cmds);

test('break main + run: si ferma alla prima riga di main, prima di eseguirla', () => {
  const all = run(['break main', 'run']);
  expect(all[0].out).toMatch(/^Breakpoint 1 at 0x[0-9a-f]+: file main.c, line 3\.$/);
  expect(all[1].out).toMatch(/Breakpoint 1, main \(\) at main.c:3\n3\tint t = 0;$/);
});

test('print prima che la riga dia il valore: numero a caso, con la spiegazione', () => {
  const all = run(['break main', 'run', 'print t', 'next', 'print t']);
  expect(all[2].out).toBe('$1 = 21845');
  expect(all[2].note).toMatch(/non è ancora stata eseguita/);
  expect(all[4].out).toBe('$2 = 0');
});

test('next esegue la chiamata tutta; con un breakpoint dentro si ferma nella funzione', () => {
  expect(run(['break 4', 'run', 'next'])[2].out).toMatch(/^5\tprintf/);
  expect(run(['break 4', 'break calc.c:2', 'run', 'next'])[3].out).toMatch(/Breakpoint 2, doppio \(n=5\) at calc.c:2\n2\tint r = n \* 2;/);
});

test("l'uscita del programma arriva prima della riga dove ci si ferma", () => {
  expect(run(['break 5', 'run', 'next'])[2].out).toBe('10\n6\treturn 0;');
  expect(run(['break 5', 'run', 'continue'])[2].out).toMatch(/^Continuing\.\n10\n\[Inferior 1 \(process \d+\) exited normally\]$/);
});

test('step entra nella funzione; finita la funzione si torna a main', () => {
  const all = run(['break 4', 'run', 'step', 'next', 'next']);
  expect(all[2].out).toMatch(/^doppio \(n=5\) at calc.c:2\n2\tint r = n \* 2;$/);
  expect(all[4].out).toMatch(/^main \(\) at main.c:5\n5\tprintf/);
});

test('print rispetta lo scope: n esiste solo dentro doppio', () => {
  const all = run(['break calc.c:2', 'run', 'print n', 'print t', 'continue', 'print n']);
  expect(all[2].out).toBe('$1 = 5');
  expect(all[3].out).toBe('No symbol "t" in current context.');
  expect(all[5].out).toBe('No symbol "n" in current context.');
});

test('break su una riga senza istruzioni va alla prima riga che ne ha una', () => {
  const r = exec(P, fresh(), 'break 2');
  expect(r.S.bps).toEqual([{ f: 'main.c', ln: 3, k: 1 }]);
  expect(r.note).toMatch(/Alla riga 2 non c'è un'istruzione/);
  expect(exec(P, fresh(), 'break 40').out).toBe('No line 40 in file "main.c".');
});

test('Invio da solo ripete next; comandi sbagliati spiegati; il testo dello studente passa da esc', () => {
  expect(run(['break main', 'run', 'next', ''])[3].out).toMatch(/^5\tprintf/);
  expect(exec(P, fresh(), 'Run').note).toMatch(/minuscolo/);
  expect(exec(P, fresh(), 'gcc -g main.c').note).toMatch(/dentro GDB/);
  expect(exec(P, fresh(), '<img>').note).not.toMatch(/<img>/);
  expect(exec(P, fresh(), 'next').out).toBe('The program is not being run.');
});

test("finita una funzione si torna alla riga della chiamata, se c'è ancora da fare; next da lì la salta", () => {
  const Q: GdbProg = { name: 'q', files: { 'a.c': ['int main(void) {', '    int t = f(2);', '    return t;', '}', 'int f(int x) {', '    return x * 3;', '}'] }, funcs: { main: ['a.c', 2], f: ['a.c', 6] },
    states: record((at, v) => { v.t = null; at('a.c', 2); v.x = 2; at('a.c', 6, 'f (x=2)', 1); at('a.c', 7, 'f (x=2)', 1); v.x = undefined; at('a.c', 2); v.t = 6; at('a.c', 3); }) };
  expect(Q.states[3].back).toBe(true);
  expect(play(Q, ['break 2', 'run', 'next']).at(-1)!.out).toMatch(/^3\treturn t;$/);
  const r = play(Q, ['break f', 'run', 'next', 'next']).at(-1)!;
  expect(r.out).toMatch(/^main \(\) at a.c:2\n2\tint t = f\(2\);$/);
  expect(r.note).toMatch(/riga della chiamata/);
  expect(play(Q, ['break 2', 'break f', 'run', 'continue', 'continue']).at(-1)!.out).toMatch(/exited normally/);
});

test('le condizioni dei compiti scattano al momento giusto, giocando i suggerimenti in ordine', () => {
  for (const key of ['c-moduli/m4', 'c-moduli/m5']) {
    const g = missions[key].gdb!;
    let S: GdbSession = fresh();
    g.tasks.forEach((task, ti) => {
      const cmds = cmdsOf(task.hint);
      cmds.forEach((c, ci) => {
        const r = exec(g.prog, S, c); S = r.S;
        // Scatta con l'ultimo comando e non prima; i compiti dopo non scattano in anticipo.
        expect(matches(task.when, r.ev, S), `${key}, compito ${ti + 1}, «${c}»`).toBe(ci === cmds.length - 1);
        g.tasks.slice(ti + 1).forEach((t, k) => expect(matches(t.when, r.ev, S), `${key}: «${c}» fa scattare il compito ${ti + 2 + k}`).toBe(false));
      });
    });
  }
});

test('un comando sbagliato non completa il compito', () => {
  const g = missions['c-moduli/m4'].gdb!;
  const r = exec(g.prog, fresh(), 'break 5'); // il compito 1 vuole la riga 3
  expect(matches(g.tasks[0].when, r.ev, r.S)).toBe(false);
  const q = exec(g.prog, fresh(), 'quit');
  expect(matches(g.tasks[6].when, q.ev, q.S)).toBe(false); // quit prima della fine
});

test('submit: il compito di adesso si completa solo con il comando giusto, e si passa al successivo', () => {
  const g = missions['c-moduli/m4'].gdb!;
  const a = submit(g.prog, g.tasks, fresh(), 0, 'break 5');
  expect([a.ti, a.justDone]).toEqual([0, null]);
  const b = submit(g.prog, g.tasks, fresh(), 0, cmdsOf(g.tasks[0].hint)[0]);
  expect([b.ti, b.justDone]).toEqual([1, g.tasks[0].text]);
  expect(banner(g.prog)).toMatch(/^\$ gdb \.\/|Reading symbols/);
});
