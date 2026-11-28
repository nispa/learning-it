/* I controlli che uno schema da solo non vede, perché legano più file: gli stessi di legacy/tests/projects.test.js
   e catalog.test.js, più quelli di checkData in legacy/src/components/explore-check.js per le missioni di dati.
   Restituisce l'elenco degli errori, in italiano (vuoto = tutto a posto).
   missionData: le missioni di dati, con chiave '<progetto>/<missione>' (es. 'c-moduli/m1'). */
import { flat, part, partIds, stepView } from '../engine/views';
import { Catalog, Project, TraceMission, type View } from './schema';

const LINK = /href="\?progetto=([^"#]+)(?:#([^"]*))?"/g;

export function validate(catalogData: unknown, projectData: Record<string, unknown>, missionData: Record<string, unknown> = {}): string[] {
  const err: string[] = [];
  const cat = Catalog.safeParse(catalogData);
  if (!cat.success) err.push(...cat.error.issues.map(i => `catalog.json, ${i.path.join('.')}: ${i.message}`));
  const P: Record<string, Project> = {};
  for (const [file, data] of Object.entries(projectData)) {
    const r = Project.safeParse(data);
    if (r.success) P[r.data.id] = r.data;
    else err.push(...r.error.issues.map(i => `${file}, ${i.path.join('.')}: ${i.message}`));
  }
  if (err.length) return err;

  // Il catalogo: ogni id esiste, ogni progetto c'è una volta sola, aree con id e numeri unici.
  const listed = cat.data!.areas.flatMap(a => a.items.filter(x => typeof x === 'string'));
  for (const id of listed) if (!P[id]) err.push(`catalogo: il progetto «${id}» non esiste`);
  for (const id of Object.keys(P)) {
    const n = listed.filter(x => x === id).length;
    if (n !== 1) err.push(`catalogo: il progetto «${id}» compare ${n} volte`);
  }
  const dup = (what: string, xs: (string | number)[]) => xs.forEach((x, i) => { if (xs.indexOf(x) !== i) err.push(`${what} doppio: ${x}`); });
  dup('id di area', cat.data!.areas.map(a => a.id));
  dup('numero di area', cat.data!.areas.map(a => a.num));
  dup('storageKey', Object.values(P).map(p => p.storageKey));

  for (const p of Object.values(P)) {
    const mids = p.missions.map(m => m.id);
    dup(`${p.id}: id di missione`, mids);
    dup(`${p.id}: numero di missione`, p.missions.map(m => m.num));
    dup(`${p.id}: stella`, p.missions.flatMap(m => m.stars));
    for (const u of p.uses) if (!P[u]) err.push(`${p.id}: uses rimanda a «${u}», che non esiste`);
    dup(`${p.id}: parola del glossario`, p.glossary.map(g => g.word.toLowerCase()));
    for (const g of p.glossary) if (!mids.includes(g.mission)) err.push(`${p.id}: la parola «${g.word}» rimanda alla missione «${g.mission}», che non esiste`);
    // Link interni nell'HTML: ?progetto=<id>#<vista> e #<vista> devono portare a qualcosa che c'è.
    const html = [p.home, p.footer, ...p.missions.map(m => m.desc), ...p.glossary.map(g => g.html)].join('\n');
    links(html, p.id, p);
  }

  // Le missioni di dati: ognuna rimanda a un progetto e a una missione di project.json.
  const strings = (x: unknown): string[] => typeof x === 'string' ? [x] : x && typeof x === 'object' ? Object.values(x).flatMap(strings) : [];
  for (const [key, data] of Object.entries(missionData)) {
    const file = `${key}.json`, r = TraceMission.safeParse(data);
    if (!r.success) { err.push(...r.error.issues.map(i => `${file}, ${i.path.join('.')}: ${i.message}`)); continue; }
    const m = r.data, [pid, mid] = key.split('/'), p = P[pid], meta = p?.missions.find(x => x.id === mid);
    if (!p) { err.push(`${file}: il progetto «${pid}» non esiste`); continue; }
    if (m.id !== mid) err.push(`${file}: l'id «${m.id}» non è quello del file («${mid}»)`);
    if (!meta) err.push(`${file}: la missione «${mid}» non c'è in ${pid}/project.json`);
    else if (!meta.stars.includes(m.game.star)) err.push(`${file}: la stella «${m.game.star}» non è tra quelle della missione (${meta.stars.join(', ')})`);

    // Come checkData: ogni risposta è un pezzo, ogni pezzo sbagliato ha il suo perché, e ogni verifica ha ex e ok.
    const c = m.check, ids = Object.keys(c.parts);
    c.checks.forEach((q, i) => {
      const at = `${file}, verifica ${i + 1}`;
      for (const a of q.a) if (!ids.includes(a)) err.push(`${at}: la risposta «${a}» non è un pezzo del disegno`);
      for (const id of ids) if (!q.a.includes(id) && !q.why[id]) err.push(`${at}: manca la spiegazione per «${id}»`);
      if (!q.ex) err.push(`${at}: manca l'esempio diverso (ex)`);
      if (!q.ok) err.push(`${at}: manca la frase della risposta giusta (ok)`);
    });
    for (const id of ids) if (!c.what?.[id] && !c.show?.[id]) err.push(`${file}: il pezzo «${id}» non ha né what né show`);
    // Il disegno e check.parts dicono gli stessi pezzi: un pezzo senza spiegazione non si può cliccare, e uno senza disegno non si trova.
    const drawn = partIds(c.drawing);
    dup(`${file}: pezzo del disegno`, drawn);
    for (const id of drawn) if (!ids.includes(id)) err.push(`${file}: il pezzo «${id}» del disegno non è in check.parts`);
    for (const id of ids) if (!drawn.includes(id)) err.push(`${file}: «${id}» è in check.parts ma non nel disegno`);
    viewErrors(c.drawing, `${file}, disegno della verifica`);

    // ln è la posizione nel codice dell'avvio (intestazioni dei file comprese), oppure -1.
    m.trace?.runs.forEach(run => {
      const n = (run.code ?? m.trace!.code).length;
      run.steps.forEach((st, i) => {
        if (st.ln >= n) err.push(`${file}, avvio «${run.label}», passo ${i + 1}: ln ${st.ln} è fuori dal codice (${n} righe)`);
        // Ogni passo ha un disegno: il suo, quello dell'avvio o della traccia, oppure le scatole di vars.
        const view = stepView(m.trace!, run, st);
        if (!view && !m.trace!.vars) err.push(`${file}, avvio «${run.label}», passo ${i + 1}: nessun disegno (né view né vars)`);
        if (view) viewErrors(view, `${file}, avvio «${run.label}», passo ${i + 1}`);
      });
    });
    // I file e le righe del programma di GDB devono esistere, sennò exec si rompe a metà prova.
    if (m.gdb) {
      const { files, funcs, states } = m.gdb.prog;
      for (const [f, [file2, ln]] of Object.entries(funcs)) if (!files[file2]?.[ln - 1]) err.push(`${file}: la funzione «${f}» punta a ${file2}:${ln}, che non c'è`);
      states.forEach((st, i) => { if (!st.end && !files[st.f ?? '']?.[(st.ln ?? 0) - 1]) err.push(`${file}: lo stato ${i + 1} punta a ${st.f}:${st.ln}, che non c'è`); });
    }
    links(strings(m).join('\n'), file, p);
  }
  return err;

  // Quello che lo schema non dice di una vista: registri che esistono, pixel dentro la griglia.
  function viewErrors(view: View, at: string) {
    for (const v of flat(view)) {
      if (v.kind === 'regBoxes') {
        for (const r of v.regs) if (!part(r.n)) err.push(`${at}: «${r.n}» non è un registro`);
        if (v.hi && !part(v.hi)) err.push(`${at}: «${v.hi}» non è la parte di un registro`);
      }
      if (v.kind === 'regParts') for (const p of v.parts) if (!part(p.id)) err.push(`${at}: «${p.id}» non è la parte di un registro`);
      if (v.kind === 'pixels') for (const r of v.rows) if (r.length > v.cols || /[^01.]/.test(r)) err.push(`${at}: la riga di pixel «${r}» non è giusta (${v.cols} colonne, solo 0, 1 e .)`);
    }
  }

  // ?progetto=<id>#<vista> e #<vista> in un pezzo di HTML: owner dice dove sta, p è il progetto della pagina.
  function links(html: string, owner: string, p: Project) {
    const views = (q: Project) => ['home', 'glossario', ...q.missions.map(m => m.id)];
    for (const [, pid, v] of html.matchAll(LINK)) {
      if (!P[pid]) err.push(`${owner}: link al progetto «${pid}», che non esiste`);
      else if (v && !views(P[pid]).includes(v)) err.push(`${owner}: link a «${pid}#${v}», che non esiste`);
    }
    for (const [, v] of html.matchAll(/href="#([^"]+)"/g)) if (!views(p).includes(v)) err.push(`${owner}: link a «#${v}», che non esiste`);
  }
}
