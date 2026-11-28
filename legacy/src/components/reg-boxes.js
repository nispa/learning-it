/* I registri della CPU disegnati come 8 byte, con le loro parti (RAX, EAX, AX, AH, AL), più i flag.
   La logica (bytes, part, write) non tocca la pagina e ha i suoi test.

   LI.regBoxes.part(nome) -> { reg, from, n }: il registro a 64 bit che lo contiene, il primo byte (0 = il più a destra,
     il meno significativo) e quanti byte. Es. 'ah' -> { reg: 'rax', from: 1, n: 1 }.
   LI.regBoxes.write(vecchio, nome, valore) -> il nuovo valore a 64 bit (BigInt) del registro, dopo aver scritto
     valore nella parte nome. Come nella CPU vera: scrivere una parte a 32 bit (EAX) azzera i 32 bit alti;
     scrivere AX, AH o AL lascia com'è il resto.
   LI.regBoxes.read(valore, nome) -> la parte nome del valore (BigInt).
   LI.regBoxes.alu(op, a, b, flagPrima, bit) -> { res, flags }: add, sub, cmp, inc, dec come la CPU (vedi sotto).
   LI.regBoxes.bytes(valore) -> 8 stringhe esadecimali di 2 cifre, dalla più significativa ('??' se il valore non c'è).
   LI.regBoxes(regs, o) -> HTML. regs = [[nomeRegistro, valore]]; o = {
     hi     nome della parte appena scritta (es. 'al'): quei byte si colorano e sotto compare il nome,
     flags  { ZF: 0, SF: 0, CF: 1, OF: 0 } (facoltativo), fhi = i flag appena cambiati,
     label  etichetta per chi usa il lettore di schermo }. */
(function (root) {
const LI = root.LI;
const M64 = (1n << 64n) - 1n;
// [64, 32, 16, alto 8, basso 8]
const NAMES = { rax: ['rax', 'eax', 'ax', 'ah', 'al'], rbx: ['rbx', 'ebx', 'bx', 'bh', 'bl'], rcx: ['rcx', 'ecx', 'cx', 'ch', 'cl'],
  rdx: ['rdx', 'edx', 'dx', 'dh', 'dl'], rsi: ['rsi', 'esi', 'si', null, 'sil'], rdi: ['rdi', 'edi', 'di', null, 'dil'],
  rbp: ['rbp', 'ebp', 'bp', null, 'bpl'], rsp: ['rsp', 'esp', 'sp', null, 'spl'] };
const SHAPE = [[0, 8], [0, 4], [0, 2], [1, 1], [0, 1]];

const part = name => {
  const k = String(name).toLowerCase();
  for (const [reg, ns] of Object.entries(NAMES)) { const i = ns.indexOf(k); if (i >= 0) return { reg, from: SHAPE[i][0], n: SHAPE[i][1] }; }
  return null;
};
const mask = p => ((1n << BigInt(p.n * 8)) - 1n) << BigInt(p.from * 8);
const read = (val, name) => { const p = part(name); return (BigInt(val) & mask(p)) >> BigInt(p.from * 8); };
const write = (old, name, value) => {
  const p = part(name), v = (BigInt(value) & ((1n << BigInt(p.n * 8)) - 1n)) << BigInt(p.from * 8);
  if (p.n === 4) return v; // x86-64: una scrittura a 32 bit azzera la metà alta
  return ((BigInt(old || 0) & ~mask(p)) | v) & M64;
};
const bytes = val => val === undefined || val === null ? Array(8).fill('??')
  : BigInt.asUintN(64, BigInt(val)).toString(16).toUpperCase().padStart(16, '0').match(/../g);

LI.regBoxes = (regs, o = {}) => {
  const esc = LI.esc, hp = o.hi ? part(o.hi) : null;
  const row = ([name, val]) => {
    const on = hp && hp.reg === name, bs = bytes(val);
    const cells = bs.map((b, i) => { const k = 7 - i, lit = on && k >= hp.from && k < hp.from + hp.n;
      return `<span class="rb${lit ? ' hi' : ''}">${b}</span>`; }).join('');
    const tag = on ? `<span class="rtag" style="grid-column:${9 - hp.from - hp.n} / span ${hp.n}">${esc(o.hi.toUpperCase())}</span>` : '';
    return `<div class="rrow"><span class="rn mono">${esc(name.toUpperCase())}</span><div class="rbs" aria-label="${esc(name.toUpperCase())}: ${bs.join(' ')}">${cells}${tag}</div></div>`;
  };
  const fl = o.flags ? `<div class="rflags" aria-label="I flag">${Object.entries(o.flags).map(([f, v]) => `<span class="rf${[].concat(o.fhi || []).includes(f) ? ' hi' : ''}${v ? ' on' : ''}"><b>${f}</b> ${v}</span>`).join('')}</div>` : '';
  return `<div class="regs" role="group" aria-label="${esc(o.label || 'I registri')}">${regs.map(row).join('')}${fl}</div>`;
};
/* Un calcolo come lo fa la CPU, su bits bit, con i flag ZF, SF, CF, OF.
   op: 'add', 'sub', 'cmp' (come sub, ma il risultato si butta), 'inc', 'dec' (che non cambiano CF: tiene quello di f). */
const alu = (op, a, b, f = {}, bits = 8) => {
  const N = 1n << BigInt(bits), top = N >> 1n, A = BigInt.asUintN(bits, BigInt(a)), B = BigInt.asUintN(bits, BigInt(b));
  const plus = op === 'add' || op === 'inc', raw = plus ? A + B : A - B, res = BigInt.asUintN(bits, raw);
  const sa = A >= top, sb = B >= top, sr = res >= top;
  const OF = plus ? sa === sb && sr !== sa : sa !== sb && sr !== sa;
  const CF = op === 'inc' || op === 'dec' ? !!f.CF : plus ? raw >= N : A < B;
  return { res, flags: { ZF: +(res === 0n), SF: +sr, CF: +CF, OF: +OF } };
};
Object.assign(LI.regBoxes, { part, read, write, bytes, alu });
})(typeof window !== 'undefined' ? window : globalThis);
