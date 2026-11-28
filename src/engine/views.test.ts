/* Le viste: la freccia dei puntatori, come i valori di un passo riempiono la disposizione, le parti dei registri
   (porta i test di legacy/tests/mem-boxes.test.js e reg-boxes.test.js). */
import { expect, test } from 'vitest';
import type { Cell, View } from '../model/schema';
import { alu, apply, bytes, flat, part, partIds, read, stepView, targets, write } from './views';

test('targets: un puntatore indica la scatola con il suo indirizzo; NULL e valori sporchi nessuna', () => {
  const cells: Cell[] = [{ a: '0x10', n: 'p', v: '0x18', ptr: true }, { a: '0x18', n: 'x', v: '5' }, { a: '0x20', n: 'q', v: '0x18', ptr: true },
    { a: '0x28', n: 'r', v: 'NULL', ptr: true }, { a: '0x30', n: 's', v: '???', ptr: true }];
  expect(targets(cells)).toEqual({ 1: ['p', 'q'] });
});

test('targets: un numero che non è un puntatore non fa frecce, anche se sembra un indirizzo', () => {
  expect(targets([{ a: '0x10', n: 'x', v: '0x10' }])).toEqual({});
});

test('apply: mette i valori del passo nelle scatole e segna quelle appena cambiate', () => {
  const layout: View = { kind: 'memBoxes', cells: [{ a: '0x0', n: 'v[0]' }, { a: '0x4', n: 'v[1]' }, { a: '0x8', n: 'i' }] };
  const r = apply(layout, { 'v[0]': 1, 'v[1]': 2 }, ['v[0]', 'v[1]']);
  expect(r.kind === 'memBoxes' && r.cells.map(c => [c.v, c.hi])).toEqual([['1', true], ['2', true], [undefined, undefined]]);
  // I valori vecchi della disposizione non restano: contano solo quelli del passo.
  const old: View = { kind: 'memBoxes', cells: [{ a: '0x0', n: 'x', v: '9', hi: true }] };
  expect(apply(old, {}, null)).toEqual({ kind: 'memBoxes', cells: [{ a: '0x0', n: 'x' }] });
});

test('apply: le zone prendono i valori dallo stesso passo, e i registri anche i flag', () => {
  const z = apply({ kind: 'memZones', zones: [{ t: 'main', cells: [{ a: '0x1', n: 'x' }] }, { t: 'f', cells: [{ a: '0x2', n: 'y' }] }] }, { x: 1, y: 2 }, 'y');
  expect(z).toEqual({ kind: 'memZones', zones: [{ t: 'main', cells: [{ a: '0x1', n: 'x', v: '1' }] }, { t: 'f', cells: [{ a: '0x2', n: 'y', v: '2', hi: true }] }] });
  const r = apply({ kind: 'regBoxes', regs: [{ n: 'rax' }, { n: 'rbx' }], flags: true }, { rax: '4660', fl: { ZF: 1 }, fhi: 'ZF' }, 'al');
  expect(r).toEqual({ kind: 'regBoxes', regs: [{ n: 'rax', v: '4660' }, { n: 'rbx' }], hi: 'al', flags: { ZF: 1 }, fhi: ['ZF'] });
});

test('stepView: il passo, l\'avvio e la traccia, in questo ordine', () => {
  const T: View = { kind: 'memBoxes', cells: [{ a: '0', n: 'a' }] }, R: View = { kind: 'memBoxes', cells: [{ a: '1', n: 'b' }] }, S: View = { kind: 'note', html: 'x' };
  const s = { v: { a: 1, b: 2 } };
  expect(stepView({ view: T }, {}, s)).toEqual({ kind: 'memBoxes', cells: [{ a: '0', n: 'a', v: '1' }] });
  expect(stepView({ view: T }, { view: R }, s)).toEqual({ kind: 'memBoxes', cells: [{ a: '1', n: 'b', v: '2' }] });
  expect(stepView({ view: T }, { view: R }, { ...s, view: S })).toBe(S);
  expect(stepView({}, {}, s)).toBeUndefined();
});

test('partIds trova i pezzi cliccabili dentro stack e colonne', () => {
  const v: View = { kind: 'stack', views: [{ kind: 'cards', items: [{ id: 'a', t: 'A' }] },
    { kind: 'cols', cols: [{ t: 'x', view: { kind: 'code', lines: ['int k;', { t: '  k++;', id: 'b' }, { segs: [{ t: 'for (' }, { t: 'k', id: 'c' }] }] } }] },
    { kind: 'table', head: ['h'], rows: [{ cells: ['1', { t: '2', id: 'd' }] }] }] };
  expect(partIds(v)).toEqual(['a', 'b', 'c', 'd']);
  expect(flat(v).length).toBe(5);
});

test('part: ogni nome trova il suo registro a 64 bit e i suoi byte', () => {
  expect(part('AH')).toEqual({ reg: 'rax', from: 1, n: 1 });
  expect(part('ecx')).toEqual({ reg: 'rcx', from: 0, n: 4 });
  expect(part('dil')).toEqual({ reg: 'rdi', from: 0, n: 1 });
  expect(part('xyz')).toBeNull();
});

test('write: AX, AH, AL cambiano solo la loro parte; EAX azzera la metà alta', () => {
  const v = 0x1122334455667788n;
  expect(write(v, 'al', 0xff)).toBe(0x11223344556677ffn);
  expect(write(v, 'ah', 0xff)).toBe(0x112233445566ff88n);
  expect(write(v, 'ax', 0xabcd)).toBe(0x112233445566abcdn);
  expect(write(v, 'eax', 1)).toBe(1n);
  expect(write(v, 'rax', -1)).toBe(0xffffffffffffffffn);
  expect(write(0n, 'al', 300)).toBe(0x2cn); // in AL ci stanno 8 bit: 300 diventa 44
});

test('read e bytes', () => {
  expect(read(0x067FEn, 'bh')).toBe(0x67n);
  expect(read(0x067FEn, 'bl')).toBe(0xfen);
  expect(bytes(0x067FEn)).toEqual(['00', '00', '00', '00', '00', '00', '67', 'FE']);
  expect(bytes(undefined)).toEqual(Array(8).fill('??'));
  expect(bytes('4660')).toEqual(['00', '00', '00', '00', '00', '00', '12', '34']); // i valori nei JSON sono testo
});

test('alu: i flag come nella CPU (8 bit)', () => {
  expect(alu('sub', 2, 2)).toEqual({ res: 0n, flags: { ZF: 1, SF: 0, CF: 0, OF: 0 } });
  expect(alu('dec', 0, 1, { CF: 0 }).flags).toEqual({ ZF: 0, SF: 1, CF: 0, OF: 0 }); // dec non cambia CF
  expect(alu('add', 0xff, 1)).toEqual({ res: 0n, flags: { ZF: 1, SF: 0, CF: 1, OF: 0 } });
  expect(alu('inc', 127, 1, { CF: 1 })).toEqual({ res: 128n, flags: { ZF: 0, SF: 1, CF: 1, OF: 1 } });
  expect(alu('add', 200, 100).flags).toEqual({ ZF: 0, SF: 0, CF: 1, OF: 0 }); // 300 -> 44
  expect(alu('cmp', 6, 5, {}, 64).flags).toEqual({ ZF: 0, SF: 0, CF: 0, OF: 0 });
  expect(alu('sub', 3, 5).flags.CF).toBe(1); // senza segno 3 - 5 non ci sta: prestito
});
