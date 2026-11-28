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
const Line = z.union([z.string(), z.strictObject({ file: z.string().min(1) })]);
const Step = z.strictObject({
  // Indice nell'elenco del codice, intestazioni dei file comprese; -1 = nessuna riga evidenziata.
  ln: z.number().int().min(-1), t: Html,
  // La variabile (o le variabili) appena cambiata.
  hi: z.union([z.string(), z.array(z.string()), z.null()]).optional(),
  v: z.record(z.string(), z.unknown()), out: z.string(),
  // La memoria disegnata a questo passo (HTML), se la missione ne ha una al posto delle scatole di vars.
  mem: Html.optional(),
});
const Run = z.strictObject({ label: z.string().min(1), code: z.array(Line).optional(), steps: z.array(Step).min(1) });
const Trace = z.strictObject({
  code: z.array(Line), runs: z.array(Run).min(1), vars: z.array(z.string()).optional(), out: z.literal(false).optional(),
  memLabel: z.string().optional(), outLabel: z.string().optional(), wide: z.boolean().optional(),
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
  intro: Html, svg: Html,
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
