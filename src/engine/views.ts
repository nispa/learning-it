/* La logica delle viste (legacy/src/components/mem-boxes.js e reg-boxes.js), senza toccare la pagina: a quale scatola
   punta un puntatore, come i valori di un passo riempiono la disposizione, le parti di un registro. I componenti di
   src/views/ la usano e restano sottili. Niente import di valori: la legge anche Node da solo (scripts/convert-old.ts). */
import type { Cell, View } from '../model/schema';

// Una freccia «↑ nome» sta sotto la scatola che ha l'indirizzo contenuto nel puntatore. { indice della scatola: [nomi dei puntatori] }
export function targets(cells: Cell[]): Record<number, string[]> {
  const t: Record<number, string[]> = {};
  cells.forEach(c => {
    if (!c.ptr || c.v === undefined) return;
    const i = cells.findIndex(d => d.a === c.v);
    if (i >= 0) (t[i] = t[i] || []).push(c.n);
  });
  return t;
}

// Mette in ogni scatola il valore v[nome] del passo e segna quelle appena cambiate (hi: un nome, più nomi o niente).
export const fill = (cells: Cell[], v: Record<string, unknown>, hi?: string | string[] | null): Cell[] =>
  cells.map(({ v: _v, hi: _h, ...c }) => ({ ...c, ...(v[c.n] === undefined ? {} : { v: String(v[c.n]) }), ...([] as (string | null | undefined)[]).concat(hi).includes(c.n) ? { hi: true as const } : {} }));

/* Da una disposizione (trace.view o run.view) al disegno di un passo: i valori e le parti appena cambiate vengono da
   v e hi del passo. Le altre viste sono già complete. Nei registri i flag sono v.fl (e v.fhi = quelli cambiati). */
export function apply(view: View, v: Record<string, unknown>, hi?: string | string[] | null): View {
  if (view.kind === 'memBoxes') return { ...view, cells: fill(view.cells, v, hi) };
  if (view.kind === 'memZones') return { ...view, zones: view.zones.map(z => ({ ...z, cells: fill(z.cells, v, hi) })) };
  if (view.kind === 'regBoxes') {
    const { flags, fhi, ...r } = view;
    const out: View = { ...r, regs: view.regs.map(({ n }) => v[n] === undefined ? { n } : { n, v: String(v[n]) }), ...(typeof hi === 'string' && hi ? { hi } : {}) };
    if (flags === true) return { ...out, flags: v.fl as Record<string, number>, fhi: ([] as string[]).concat((v.fhi ?? []) as string | string[]) };
    return flags ? { ...out, flags, fhi } : out;
  }
  return view;
}

// Una vista e tutte quelle dentro di lei (stack e cols).
export const flat = (v: View): View[] => [v, ...(v.kind === 'stack' ? v.views.flatMap(flat) : v.kind === 'cols' ? v.cols.flatMap(c => flat(c.view)) : [])];

// Gli id dei pezzi cliccabili di un disegno (data-p): sono le chiavi di check.parts.
export const partIds = (view: View): string[] => flat(view).flatMap(v => {
  switch (v.kind) {
    case 'memBoxes': return v.cells.flatMap(c => c.id ?? []);
    case 'memZones': return v.zones.flatMap(z => z.cells.flatMap(c => c.id ?? []));
    case 'regParts': return v.parts.map(p => p.id);
    case 'code': return v.lines.flatMap(l => typeof l === 'string' || 'file' in l ? [] : 'segs' in l ? l.segs.flatMap(s => s.id ?? []) : [l.id]);
    case 'cards': return v.items.map(i => i.id);
    case 'table': return v.rows.flatMap(r => r.cells.flatMap(c => typeof c === 'object' && c.id ? [c.id] : []));
    case 'zcol': return v.items.flatMap(i => 'id' in i ? [i.id] : []);
    default: return [];
  }
});

// Il disegno di un passo: il suo (view), o la disposizione dell'avvio o della traccia riempita con v e hi. Senza niente: undefined
// (la traccia disegna allora le scatole di vars).
export const stepView = (trace: { view?: View }, run: { view?: View }, step: { view?: View; v: Record<string, unknown>; hi?: string | string[] | null }): View | undefined => {
  const layout = run.view ?? trace.view;
  return step.view ?? (layout && apply(layout, step.v, step.hi));
};

/* I registri della CPU x86-64: ogni nome (rax, eax, ax, ah, al…) è una parte dei 64 bit, scritta con il primo byte
   (0 = il più a destra, il meno significativo) e quanti byte. */
const M64 = (1n << 64n) - 1n;
// [64, 32, 16, alto 8, basso 8]
const NAMES: Record<string, (string | null)[]> = { rax: ['rax', 'eax', 'ax', 'ah', 'al'], rbx: ['rbx', 'ebx', 'bx', 'bh', 'bl'], rcx: ['rcx', 'ecx', 'cx', 'ch', 'cl'],
  rdx: ['rdx', 'edx', 'dx', 'dh', 'dl'], rsi: ['rsi', 'esi', 'si', null, 'sil'], rdi: ['rdi', 'edi', 'di', null, 'dil'],
  rbp: ['rbp', 'ebp', 'bp', null, 'bpl'], rsp: ['rsp', 'esp', 'sp', null, 'spl'] };
const SHAPE = [[0, 8], [0, 4], [0, 2], [1, 1], [0, 1]];

export interface Part { reg: string; from: number; n: number }
// 'ah' -> { reg: 'rax', from: 1, n: 1 }; un nome che non è un registro -> null.
export function part(name: string): Part | null {
  const k = String(name).toLowerCase();
  for (const [reg, ns] of Object.entries(NAMES)) { const i = ns.indexOf(k); if (i >= 0) return { reg, from: SHAPE[i][0], n: SHAPE[i][1] }; }
  return null;
}
const mask = (p: Part) => ((1n << BigInt(p.n * 8)) - 1n) << BigInt(p.from * 8);
export const read = (val: bigint | number | string, name: string) => { const p = part(name)!; return (BigInt(val) & mask(p)) >> BigInt(p.from * 8); };
// Il nuovo valore a 64 bit dopo aver scritto value nella parte name. Come nella CPU: scrivere EAX azzera i 32 bit alti;
// AX, AH e AL lasciano com'è il resto.
export function write(old: bigint | number | string | undefined, name: string, value: bigint | number): bigint {
  const p = part(name)!, v = (BigInt(value) & ((1n << BigInt(p.n * 8)) - 1n)) << BigInt(p.from * 8);
  if (p.n === 4) return v;
  return ((BigInt(old || 0) & ~mask(p)) | v) & M64;
}
// 8 stringhe esadecimali di 2 cifre, dalla più significativa ('??' se il valore non c'è).
export const bytes = (val: bigint | number | string | null | undefined): string[] => val === undefined || val === null ? Array(8).fill('??')
  : BigInt.asUintN(64, BigInt(val)).toString(16).toUpperCase().padStart(16, '0').match(/../g)!;

/* Un calcolo come lo fa la CPU, su bits bit, con i flag ZF, SF, CF, OF. op: 'add', 'sub', 'cmp' (come sub, ma il
   risultato si butta), 'inc', 'dec' (che non cambiano CF: tiene quello di f). */
export function alu(op: 'add' | 'sub' | 'cmp' | 'inc' | 'dec', a: bigint | number, b: bigint | number, f: { CF?: unknown } = {}, bits = 8) {
  const N = 1n << BigInt(bits), top = N >> 1n, A = BigInt.asUintN(bits, BigInt(a)), B = BigInt.asUintN(bits, BigInt(b));
  const plus = op === 'add' || op === 'inc', raw = plus ? A + B : A - B, res = BigInt.asUintN(bits, raw);
  const sa = A >= top, sb = B >= top, sr = res >= top;
  const OF = plus ? sa === sb && sr !== sa : sa !== sb && sr !== sa;
  const CF = op === 'inc' || op === 'dec' ? !!f.CF : plus ? raw >= N : A < B;
  return { res, flags: { ZF: +(res === 0n), SF: +sr, CF: +CF, OF: +OF } };
}
