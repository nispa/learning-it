/* LI.regBoxes: le parti di un registro (RAX, EAX, AX, AH, AL) e le scritture come nella CPU x86-64. */
const test = require('node:test');
const assert = require('node:assert/strict');
const LI = require('./load.js').load();
const R = LI.regBoxes;

test('part: ogni nome trova il suo registro a 64 bit e i suoi byte', () => {
  assert.deepEqual(R.part('AH'), { reg: 'rax', from: 1, n: 1 });
  assert.deepEqual(R.part('ecx'), { reg: 'rcx', from: 0, n: 4 });
  assert.deepEqual(R.part('dil'), { reg: 'rdi', from: 0, n: 1 });
  assert.equal(R.part('xyz'), null);
});

test('write: AX, AH, AL cambiano solo la loro parte; EAX azzera la metà alta', () => {
  const v = 0x1122334455667788n;
  assert.equal(R.write(v, 'al', 0xff), 0x11223344556677ffn);
  assert.equal(R.write(v, 'ah', 0xff), 0x112233445566ff88n);
  assert.equal(R.write(v, 'ax', 0xabcd), 0x112233445566abcdn);
  assert.equal(R.write(v, 'eax', 1), 1n);
  assert.equal(R.write(v, 'rax', -1), 0xffffffffffffffffn);
  assert.equal(R.write(0n, 'al', 300), 0x2cn); // in AL ci stanno 8 bit: 300 diventa 44
});

test('read e bytes', () => {
  assert.equal(R.read(0x067FEn, 'bh'), 0x67n);
  assert.equal(R.read(0x067FEn, 'bl'), 0xfen);
  assert.deepEqual(R.bytes(0x067FEn), ['00', '00', '00', '00', '00', '00', '67', 'FE']);
  assert.deepEqual(R.bytes(undefined), Array(8).fill('??'));
});

test('il disegno colora i byte della parte scritta e mette il nome sotto', () => {
  const h = R([['rax', 0x1234n]], { hi: 'al', flags: { ZF: 1, CF: 0 }, fhi: 'ZF' });
  assert.equal((h.match(/class="rb hi"/g) || []).length, 1);
  assert.match(h, /class="rtag"[^>]*>AL</);
  assert.match(h, /class="rf hi on"><b>ZF<\/b> 1/);
});

test('alu: i flag come nella CPU (8 bit)', () => {
  const A = LI.regBoxes.alu;
  assert.deepEqual(A('sub', 2, 2), { res: 0n, flags: { ZF: 1, SF: 0, CF: 0, OF: 0 } });
  assert.deepEqual(A('dec', 0, 1, { CF: 0 }).flags, { ZF: 0, SF: 1, CF: 0, OF: 0 }); // dec non cambia CF
  assert.deepEqual(A('add', 0xff, 1), { res: 0n, flags: { ZF: 1, SF: 0, CF: 1, OF: 0 } });
  assert.deepEqual(A('inc', 127, 1, { CF: 1 }), { res: 128n, flags: { ZF: 0, SF: 1, CF: 1, OF: 1 } });
  assert.deepEqual(A('add', 200, 100).flags, { ZF: 0, SF: 0, CF: 1, OF: 0 }); // 300 -> 44
  assert.deepEqual(A('cmp', 6, 5, {}, 64).flags, { ZF: 0, SF: 0, CF: 0, OF: 0 });
  assert.equal(A('sub', 3, 5).flags.CF, 1); // senza segno 3 - 5 non ci sta: prestito
});
