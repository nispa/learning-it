/* I controlli che uno schema da solo non vede, perché legano più file: gli stessi di legacy/tests/projects.test.js
   e catalog.test.js. Restituisce l'elenco degli errori, in italiano (vuoto = tutto a posto). */
import { Catalog, Project } from './schema';

export function validate(catalogData: unknown, projectData: Record<string, unknown>): string[] {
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
    const views = (q: Project) => ['home', 'glossario', ...q.missions.map(m => m.id)];
    const html = [p.home, p.footer, ...p.missions.map(m => m.desc), ...p.glossary.map(g => g.html)].join('\n');
    for (const [, pid, v] of html.matchAll(/href="\?progetto=([^"#]+)(?:#([^"]*))?"/g)) {
      if (!P[pid]) err.push(`${p.id}: link al progetto «${pid}», che non esiste`);
      else if (v && !views(P[pid]).includes(v)) err.push(`${p.id}: link a «${pid}#${v}», che non esiste`);
    }
    for (const [, v] of html.matchAll(/href="#([^"]+)"/g)) if (!views(p).includes(v)) err.push(`${p.id}: link a «#${v}», che non esiste`);
  }
  return err;
}
