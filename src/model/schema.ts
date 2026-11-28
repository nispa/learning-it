/* Lo schema dei dati di content/ (docs/migrazione-react.md). I tipi TypeScript nascono dallo schema, così i due non
   possono andare fuori passo. Gli id e lo storageKey non cambiano mai: sono le chiavi dei progressi salvati. */
import { z } from 'zod';

const Id = z.string().regex(/^[a-z0-9][a-z0-9-]*$/, 'un id ha solo lettere minuscole, cifre e trattini');
const Html = z.string();

export const MissionMeta = z.strictObject({
  id: Id, num: z.number().int().nonnegative(), nav: z.string().min(1), title: z.string().min(1), desc: Html,
  stars: z.array(z.string().min(1)).min(1, 'ogni missione ha almeno una stella'),
});

export const GlossaryEntry = z.strictObject({ word: z.string().min(1), html: Html, mission: Id });

export const Project = z.strictObject({
  id: Id, title: z.string().min(1), storageKey: z.string().min(1), desc: Html, home: Html, footer: Html,
  uses: z.array(Id),
  // Stelle passate da un altro progetto: si copiano dal vecchio storageKey (engine/progress.ts, migrate).
  importStars: z.strictObject({ from: z.string().min(1), ids: z.array(z.string().min(1)) }).optional(),
  missions: z.array(MissionMeta).min(1),
  glossary: z.array(GlossaryEntry),
});

// Un percorso del catalogo: l'id di un progetto pronto, oppure { title, desc } se è «In arrivo».
export const CatalogItem = z.union([Id, z.strictObject({ title: z.string().min(1), desc: z.string() })]);
export const Area = z.strictObject({ id: Id, num: z.number().int().positive(), title: z.string().min(1), desc: Html, items: z.array(CatalogItem) });
export const Catalog = z.strictObject({ areas: z.array(Area).min(1) });

/* Una missione fatta di dati (LI.traceMission della v1.0): programma da seguire o da fermare con GDB, verifica sul
   disegno, prova sulla macchina vera, Approfondimenti, Ricorda. Niente funzioni: tutto quello che una funzione
   calcolava è già un dato (scripts/convert-old.ts). Num, nav, titolo e descrizione stanno in project.json. */

/* Le «viste»: i disegni della memoria, dei registri e delle verifiche come dati, non come HTML (docs/migrazione-react.md).
   Ogni vista è un componente React in src/views/ che ne scrive lo stesso markup della v1.0. Il campo che si chiama t
   è testo con qualche tag (<code>, <b>): come ogni altro testo di content/. Una vista che nel passo ha solo la
   disposizione (v e hi mancanti) prende i valori da step.v e step.hi (engine/views.ts, apply). */
const Yes = z.literal(true).optional();
const Str = z.string(), Opt = z.string().optional();
// Una scatola di memoria: a indirizzo, n nome, v valore (assente = non c'è ancora), id = pezzo cliccabile della verifica,
// ptr contiene un indirizzo, ro letterale in sola lettura, out fuori dal vettore, hi appena cambiata.
export const Cell = z.strictObject({ a: Str, n: Str, v: Opt, id: Opt, ptr: Yes, ro: Yes, out: Yes, hi: Yes });
// Un pezzo di una riga di codice: t testo, id se si clicca, cls una classe in più (colori del for).
const Seg = z.strictObject({ t: Str, id: Opt, cls: Opt });
// Una riga: testo, l'intestazione di un file, una riga cliccabile, o una riga con più pezzi (il for).
const CodeLine = z.union([Str, z.strictObject({ file: Str }), z.strictObject({ t: Str, id: Str }), z.strictObject({ segs: z.array(Seg) })]);
const TableCell = z.union([Str, z.strictObject({ t: Str, mono: Yes, id: Opt })]);
const Obj = z.strictObject({ n: Str, ha: z.array(Str), cerca: z.array(Str) });

export const View = z.discriminatedUnion('kind', [
  z.strictObject({ kind: z.literal('memBoxes'), label: Opt, cells: z.array(Cell) }),
  z.strictObject({ kind: z.literal('memZones'), label: Opt, zones: z.array(z.strictObject({ t: Str, cells: z.array(Cell) })) }),
  // regs: i registri; i valori (v, decimali in testo: 64 bit non stanno in un numero) e hi vengono dal passo.
  // flags: true = prendili da v.fl e v.fhi del passo; oppure { ZF: 0, … } con fhi, già scritti.
  z.strictObject({ kind: z.literal('regBoxes'), label: Opt, regs: z.array(z.strictObject({ n: Str, v: Opt })), hi: Opt,
    flags: z.union([z.literal(true), z.record(Str, z.number())]).optional(), fhi: z.array(Str).optional() }),
  // Un registro con le sue parti da cliccare (verifica): row è la riga della griglia sotto i byte.
  z.strictObject({ kind: z.literal('regParts'), label: Str, reg: Str, v: Str, parts: z.array(z.strictObject({ id: Str, row: z.number().int() })) }),
  z.strictObject({ kind: z.literal('code'), label: Opt, lines: z.array(CodeLine) }),
  // Cartellini cliccabili: con t un testo qualsiasi; senza t un file o una cartella (nome = id, aria è la sua etichetta).
  z.strictObject({ kind: z.literal('cards'), label: Opt, items: z.array(z.strictObject({ id: Str, ic: Opt, t: Opt, aria: Opt })) }),
  z.strictObject({ kind: z.literal('table'), label: Opt, head: z.array(Str), rows: z.array(z.strictObject({ cells: z.array(TableCell), hi: Yes })) }),
  // Caselle in fila (igroups): w = larghezza minima in pixel.
  z.strictObject({ kind: z.literal('groups'), label: Opt, items: z.array(z.strictObject({ t: Str, hi: Yes, w: z.number().optional() })) }),
  // Gli strati uno sotto l'altro (sistema operativo): icona e nome.
  z.strictObject({ kind: z.literal('layers'), label: Str, items: z.array(z.strictObject({ ic: Str, t: Str, hi: Yes })) }),
  // Una griglia di pixel: una stringa per riga, '1' acceso, '0' spento, '.' niente (una casella vuota).
  z.strictObject({ kind: z.literal('pixels'), label: Str, cols: z.number().int().positive(), rows: z.array(Str) }),
  // Le zone della memoria in colonna: un pulsante per zona, o una riga di testo (gap).
  z.strictObject({ kind: z.literal('zcol'), label: Str, items: z.array(z.union([z.strictObject({ id: Str, t: Str }), z.strictObject({ gap: Str })])) }),
  z.strictObject({ kind: z.literal('objs'), objs: z.array(Obj) }),
  // Il linker: per ogni simbolo, in quale file sta (da) e se va bene (ok).
  z.strictObject({ kind: z.literal('linker'), rows: z.array(z.strictObject({ n: Str, da: Str, ok: z.boolean() })) }),
  // Un paragrafo: cls = una classe (howto: corsivo piccolo; mzone: il titolo di una zona di memoria); m = il margine (es. '4px 0').
  z.strictObject({ kind: z.literal('note'), html: Str, cls: Opt, m: Opt }),
  // Più viste una sotto l'altra, e due colonne con un titolo ciascuna.
  z.strictObject({ kind: z.literal('stack'), get views() { return z.array(View); } }),
  z.strictObject({ kind: z.literal('cols'), cols: z.array(z.strictObject({ t: Str, get view() { return View; } })) }),
  // Solo per un disegno unico, che non si può dire con le altre viste.
  z.strictObject({ kind: z.literal('html'), html: Str }),
]);
export type View = z.infer<typeof View>;
export type Cell = z.infer<typeof Cell>;
const Line = z.union([z.string(), z.strictObject({ file: z.string().min(1) })]);
const Step = z.strictObject({
  // Indice nell'elenco del codice, intestazioni dei file comprese; -1 = nessuna riga evidenziata.
  ln: z.number().int().min(-1), t: Html,
  // La variabile (o le variabili) appena cambiata.
  hi: z.union([z.string(), z.array(z.string()), z.null()]).optional(),
  v: z.record(z.string(), z.unknown()), out: z.string(),
  // Il disegno di questo passo, se non basta quello dell'avvio o della traccia (un disegno diverso a ogni passo).
  view: View.optional(),
});
// view: la disposizione della memoria di questo avvio, se è diversa da quella della traccia.
const Run = z.strictObject({ label: z.string().min(1), code: z.array(Line).optional(), view: View.optional(), steps: z.array(Step).min(1) });
const Trace = z.strictObject({
  code: z.array(Line), runs: z.array(Run).min(1), vars: z.array(z.string()).optional(), out: z.literal(false).optional(),
  // La disposizione (scatole, registri) con i valori presi da v e hi di ogni passo; senza view: le scatole di vars.
  view: View.optional(), memLabel: z.string().optional(), outLabel: z.string().optional(), wide: z.boolean().optional(),
});

// Uno stato del programma per il GDB finto: dove si trova (f, ln, where, d = profondità) e cosa c'è in memoria.
// null = la variabile esiste ma non ha ancora un valore; assente = non esiste. L'ultimo stato ha end: true.
const GdbState = z.strictObject({
  f: z.string().optional(), ln: z.number().int().optional(), where: z.string().optional(), back: z.boolean().optional(),
  end: z.literal(true).optional(), d: z.number().int(), v: z.record(z.string(), z.unknown()), out: z.string(),
});
const GdbProg = z.strictObject({
  name: z.string().min(1), dir: z.string().optional(), build: z.string().optional(),
  files: z.record(z.string(), z.array(z.string())).refine(f => Object.keys(f).length > 0, 'serve almeno un file'),
  funcs: z.record(z.string(), z.tuple([z.string(), z.number().int()])),
  globals: z.record(z.string(), z.unknown()).optional(),
  states: z.array(GdbState).min(1),
});
// La condizione che dà per fatto un compito di GDB, al posto della funzione check(ev, S) della v1.0.
// Tutti i campi presenti devono essere veri, dopo il comando cmd (engine/gdb.ts, matches).
export const GdbCond = z.strictObject({
  cmd: z.enum(['break', 'run', 'next', 'step', 'print', 'continue', 'quit']),
  name: z.string().optional(),   // print: la variabile
  val: z.unknown().optional(),   // print: il valore stampato
  bp: z.number().int().optional(),   // esiste un breakpoint a questa riga
  bpFile: z.string().optional(),     // esiste un breakpoint in questo file
  running: z.literal(true).optional(), // il programma è partito e non è finito
  ended: z.literal(true).optional(),   // il programma è finito
  ln: z.number().int().optional(),   // GDB è fermo a questa riga
  file: z.string().optional(),       // GDB è fermo in questo file
  vars: z.record(z.string(), z.unknown()).optional(), // valori delle variabili nello stato corrente
});
const Gdb = z.strictObject({
  prog: GdbProg,
  tasks: z.array(z.strictObject({ text: Html, hint: z.string().min(1), when: GdbCond })).min(1),
  start: Html,
});

const Check = z.strictObject({
  intro: Html, drawing: View,
  parts: z.record(z.string(), z.strictObject({ name: z.string().min(1) })),
  // La spiegazione di ogni pezzo: what (la pagina scrive <h3>nome</h3><p>what</p>) oppure show (HTML già scritto).
  what: z.record(z.string(), Html).optional(), show: z.record(z.string(), Html).optional(),
  checks: z.array(z.strictObject({
    q: Html, a: z.array(z.string()).min(1), why: z.record(z.string(), Html), ex: Html, ok: Html,
  })).min(1),
  start: Html.optional(), done: Html.optional(), bar: z.boolean().optional(), wide: z.boolean().optional(),
  need: z.number().int().positive().optional(),
  hide: z.string().optional(), // classe da mettere sul disegno durante la verifica, per togliere gli aiuti
});

export const TraceMission = z.strictObject({
  id: Id, goals: Html, intro: Html,
  game: z.strictObject({ star: z.string().min(1), title: z.string().min(1), howto: Html }),
  trace: Trace.optional(), gdb: Gdb.optional(), check: Check,
  after: Html.optional(),
  prova: z.strictObject({ intro: Html, steps: Html, more: Html.optional(), help: Html }),
  cpp: Html.optional(), deep: Html, remember: Html,
}).refine(m => !!m.trace !== !!m.gdb, 'una missione ha il programma da seguire (trace) oppure GDB (gdb), uno solo');

export type MissionMeta = z.infer<typeof MissionMeta>;
export type GlossaryEntry = z.infer<typeof GlossaryEntry>;
export type Project = z.infer<typeof Project>;
export type CatalogItem = z.infer<typeof CatalogItem>;
export type Area = z.infer<typeof Area>;
export type Catalog = z.infer<typeof Catalog>;
export type TraceMission = z.infer<typeof TraceMission>;
export type GdbCond = z.infer<typeof GdbCond>;
export type GdbState = z.infer<typeof GdbState>;
export type GdbProg = z.infer<typeof GdbProg>;
