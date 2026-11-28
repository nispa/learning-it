/* Conversione dalla v1.0 (legacy/) ai dati della v2.0 (content/). Fase 1: il catalogo e i progetti, con l'elenco delle
   missioni e le stelle di ognuna. Le missioni si convertono nella fase 2 (docs/migrazione-react.md).

   Le stelle si conoscono solo quando le missioni partono, nel browser: per questo lo script apre ogni progetto della
   v1.0 in Edge (playwright-core usa il browser già installato, non ne scarica uno) e legge LI.
   I disegni (la memoria di ogni passo, il disegno della verifica) la v1.0 li scrive come HTML: qui l'HTML si legge e si
   salva come dati (scripts/parse-view.ts), e l'HTML originale va in .convert-check/ per il test che controlla che le
   viste di React lo riscrivano uguale (src/views/fedelta.test.tsx).
   Fase 2: anche le missioni fatte di dati (LI.traceMission), una per file, senza funzioni: quello che una funzione
   calcolava (la memoria di un passo, la spiegazione di un pezzo) si calcola qui, nel browser, e si salva come dato.
   Si rifà ogni volta che su master cambia un progetto: node scripts/convert-old.ts */
import { chromium } from 'playwright-core';
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { apply } from '../src/engine/views.ts';
import type { View } from '../src/model/schema.ts';
import { GDB_TASKS } from './gdb-tasks.ts';
import { parseViews } from './parse-view.ts';

const ROOT = resolve(import.meta.dirname, '..');
const PAGE = pathToFileURL(resolve(ROOT, 'legacy/index.html')).href;
const write = (file: string, data: unknown, dir = 'content') => {
  const f = resolve(ROOT, dir, file);
  mkdirSync(resolve(f, '..'), { recursive: true });
  writeFileSync(f, JSON.stringify(data, null, 2) + '\n');
};

const browser = await chromium.launch({ channel: process.env.BROWSER || 'msedge' });
const page = await browser.newPage();
// Prende l'argomento di ogni LI.traceMission senza toccare legacy/: quando trace-mission.js assegna la funzione,
// il setter la sostituisce con una che prima salva la definizione in window.__defs.
await page.addInitScript(`(() => {
  window.__defs = {};
  let LI;
  Object.defineProperty(window, 'LI', { configurable: true, get: () => LI, set: v => {
    LI = v;
    let real;
    Object.defineProperty(v, 'traceMission', { configurable: true, get: () => real,
      set: f => { real = (project, d) => { window.__defs[project + '/' + d.id] = d; return f(project, d); }; } });
  } });
})()`);
const errors: string[] = [];
page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
page.on('pageerror', e => errors.push(e.message));

await page.goto(PAGE);
const areas = await page.evaluate(`window.LI.areas.map(({ id, num, title, desc, items }) => ({ id, num, title, desc, items }))`) as { items: unknown[] }[];
write('catalog.json', { areas });

// Un campo che resta una funzione è un errore: niente si perde in silenzio.
const TOP = ['id', 'num', 'nav', 'title', 'desc', 'goals', 'intro', 'game', 'trace', 'gdb', 'check', 'after', 'prova', 'cpp', 'deep', 'remember'];
const toData = (project: string) => page.evaluate(`((project) => {
  const out = {}, fns = [];
  const scan = (x, path) => {
    if (typeof x === 'function') fns.push(path);
    else if (x && typeof x === 'object') for (const k in x) scan(x[k], path + '.' + k);
  };
  for (const [key, d] of Object.entries(window.__defs)) {
    if (!key.startsWith(project + '/')) continue;
    const m = {};
    for (const k of Object.keys(d)) m[k] = d[k];
    if (m.trace) {
      const { mem, ...t } = m.trace;
      // La memoria disegnata a ogni passo è una funzione (v, hi) -> HTML: la si calcola per ogni passo.
      if (mem) t.runs = t.runs.map(r => ({ ...r, steps: r.steps.map(s => ({ ...s, mem: mem(s.v, s.hi) })) }));
      m.trace = t;
    }
    if (m.gdb) {
      const { tasks, ...g } = m.gdb;
      m.gdb = { ...g, tasks: tasks.map(({ check, ...t }) => ({ ...t, src: String(check) })) };
    }
    if (m.check && m.check.show) {
      const { show, ...c } = m.check;
      m.check = { ...c, show: Object.fromEntries(Object.keys(c.parts).map(id => [id, show(id)])) };
    }
    scan(m, key.slice(project.length + 1));
    out[key] = m;
  }
  // I registri di assembly sono BigInt (64 bit): in JSON diventano testo. La memoria disegnata (mem) è già calcolata con i BigInt veri.
  return JSON.stringify({ out, fns }, (k, x) => typeof x === 'bigint' ? String(x) : x);
})(${JSON.stringify(project)})`).then(r => JSON.parse(r as string) as { out: Record<string, any>; fns: string[] });

/* Una disposizione che si può riempire con i valori di un passo: scatole (con o senza zone) e registri. Il resto non ha
   disposizione: ogni passo ha il suo disegno. */
const layoutOf = (v: View): View | null =>
  v.kind === 'memBoxes' ? { ...v, cells: v.cells.map(({ v: _v, hi: _h, ...c }) => c) }
  : v.kind === 'memZones' ? { ...v, zones: v.zones.map(z => ({ ...z, cells: z.cells.map(({ v: _v, hi: _h, ...c }) => c) })) }
  : v.kind === 'regBoxes' ? { kind: 'regBoxes', ...(v.label ? { label: v.label } : {}), regs: v.regs.map(({ n }) => ({ n })), ...(v.flags ? { flags: true } : {}) }
  : null;
// Il confronto non guarda l'ordine delle chiavi né un elenco di flag cambiati vuoto.
const canon = (x: unknown) => JSON.stringify(x, (k, v) => k === 'fhi' && Array.isArray(v) && !v.length ? undefined
  : v && typeof v === 'object' && !Array.isArray(v) ? Object.fromEntries(Object.entries(v).sort(([a], [b]) => a < b ? -1 : 1)) : v);
type Step = { v: Record<string, unknown>; hi?: string | string[] | null; mem?: string; view?: View };
type Run = { view?: View; steps: Step[] };

// I disegni dei passi: dove la disposizione è la stessa per tutti i passi sta una volta sola nella traccia (o nell'avvio)
// e i valori si prendono da v e hi; dove cambia, il passo ha il suo disegno. Si controlla che il risultato sia uguale.
function hoist(trace: { runs: Run[]; view?: View }, views: View[][]) {
  const fits = (L: View | null, r: Run, ri: number) => !!L && r.steps.every((s, i) => canon(apply(L, s.v, s.hi)) === canon(views[ri][i]));
  const top = layoutOf(views[0][0]);
  if (top && trace.runs.every((r, ri) => fits(top, r, ri))) { trace.view = top; return; }
  trace.runs.forEach((r, ri) => {
    const L = layoutOf(views[ri][0]);
    if (fits(L, r, ri)) r.view = L!;
    else r.steps.forEach((s, i) => { s.view = views[ri][i]; });
  });
}

const parse = (htmls: string[]) => page.evaluate(parseViews, htmls) as Promise<View[]>;

let nMissions = 0;
const ids = await page.evaluate('Object.keys(window.LI.projects)') as string[];
for (const id of ids) {
  await page.goto(`${PAGE}?progetto=${id}`);
  // Le missioni sono partite: LI.progress.all dice di quale missione è ogni stella, nell'ordine in cui si registrano.
  const p = await page.evaluate(`(() => {
    const LI = window.LI, p = LI.projects[${JSON.stringify(id)}], all = Object.entries(LI.progress.all);
    return {
      id: p.id, title: p.title, storageKey: p.storageKey, desc: p.desc || '', home: p.home || '', footer: p.footer || '',
      uses: p.uses || [], ...(p.importStars ? { importStars: p.importStars } : {}),
      missions: p.missions.map(m => ({ id: m.id, num: m.num, nav: m.nav, title: m.title, desc: m.desc,
        stars: all.filter(([, mid]) => mid === m.id).map(([s]) => s) })),
      glossary: p.glossary.map(([word, html, mission]) => ({ word, html, mission })),
    };
  })()`);
  write(`projects/${id}/project.json`, p);

  const { out, fns } = await toData(id);
  for (const [key, m] of Object.entries(out)) {
    const mid = key.slice(id.length + 1);
    // Il gdb.tasks[].src serve solo per scrivere gdb-tasks.ts: ora i compiti si prendono dalla traduzione.
    const tasks = m.gdb?.tasks as { src: string; text: string; hint: string }[] | undefined;
    if (tasks) {
      const t = GDB_TASKS[key];
      if (!t || t.length !== tasks.length) { console.error(`${key}: i compiti di GDB non hanno la traduzione in scripts/gdb-tasks.ts`); process.exit(1); }
      if (process.env.SHOW_GDB) tasks.forEach(x => console.log(`${key}
  ${x.text}
  ${x.src}`));
      m.gdb.tasks = tasks.map(({ text, hint }, i) => ({ text, hint, when: t[i] }));
      fns.splice(0, fns.length, ...fns.filter(f => !f.startsWith(`${mid}.gdb.tasks.`)));
    }
    // Il disegno di ogni passo e quello della verifica: da HTML a dati. L'HTML originale resta in .convert-check/.
    const mems: string[][] | null = m.trace?.runs.some((r: Run) => r.steps.some(s => s.mem !== undefined)) ? m.trace.runs.map((r: Run) => r.steps.map(s => s.mem!)) : null;
    if (mems) {
      const views = await parse(mems.flat()), per: View[][] = [];
      mems.forEach((r, ri) => { per[ri] = views.splice(0, r.length); });
      for (const r of m.trace.runs as Run[]) for (const s of r.steps) delete s.mem;
      hoist(m.trace, per);
    }
    write(`${id}/${mid}.json`, { mem: mems, svg: m.check.svg }, '.convert-check');
    [m.check.drawing] = await parse([m.check.svg]);
    delete m.check.svg;
    const extra = Object.keys(m).filter(k => !TOP.includes(k));
    if (extra.length) { console.error(`${key}: campi sconosciuti: ${extra.join(', ')}`); process.exit(1); }
    const { num, nav, title, desc, ...rest } = m;
    // I campi del progetto (num, nav, title, desc) restano in project.json: la missione ha id e contenuto.
    write(`projects/${id}/missions/${mid}.json`, rest);
    nMissions++;
  }
  if (fns.length) { console.error(`Funzioni rimaste in ${fns.map(f => `${id}/${f}`).join(', ')}`); process.exit(1); }
}
await browser.close();

if (errors.length) { console.error('Errori nella console della v1.0:\n' + errors.join('\n')); process.exit(1); }
console.log(`Convertiti: il catalogo (${areas.length} aree), ${ids.length} progetti e ${nMissions} missioni di dati.`);
