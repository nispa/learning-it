/* Le stelle dello studente, salvate come nella v1.0 (legacy/src/core/progress.js): per ogni progetto, in
   localStorage[storageKey], un oggetto { idStella: 1 }. Stesse chiavi e stesso formato, così la v1.0 e la v2.0
   vedono le stesse stelle sullo stesso indirizzo.
   Il localStorage però è per indirizzo: per portare le stelle da un sito all'altro (o dal disco al sito) c'è il file
   di «Esporta / Importa i progressi». Ogni accesso sta in un try/catch: senza storage si gioca lo stesso. */
import { z } from 'zod';
import type { Project } from '../model/schema';

export type Store = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;
export type Stars = Record<string, number>;

export const BIG = 'learning-it-testo-grande';
export const LAST = 'learning-it-ultimo-progetto';

export function readStars(s: Store, key: string): Stars {
  try {
    const v = JSON.parse(s.getItem(key) || '{}');
    return v && typeof v === 'object' && !Array.isArray(v) ? v : {};
  } catch { return {}; }
}
const writeStars = (s: Store, key: string, v: Stars) => { try { s.setItem(key, JSON.stringify(v)); } catch { /* niente storage */ } };

export function give(s: Store, p: Project, id: string) {
  const v = readStars(s, p.storageKey);
  if (!v[id]) { v[id] = 1; writeStars(s, p.storageKey, v); }
}
export const clear = (s: Store, p: Project) => writeStars(s, p.storageKey, {});

/* Stelle prese e totali. Si contano solo le stelle delle prove che esistono: quelle di prove tolte restano salvate,
   ma non devono gonfiare il conto (30 / 28). */
export const starIds = (p: Project, missionId?: string) =>
  p.missions.filter(m => !missionId || m.id === missionId).flatMap(m => m.stars);
export function count(stars: Stars, p: Project, missionId?: string) {
  const ids = starIds(p, missionId);
  return { got: ids.filter(i => stars[i]).length, total: ids.length };
}

/* Quando una missione passa da un progetto a un altro, le sue stelle restano sotto il vecchio storageKey.
   importStars: { from, ids }: si copiano nel nuovo progetto, poi si tolgono dal vecchio (così non contano due volte).
   Prima si scrive il nuovo, poi si toglie dal vecchio: se si interrompe a metà, non si perde niente. */
export function migrate(s: Store, projects: Project[]) {
  for (const p of projects) {
    const m = p.importStars; if (!m) continue;
    try {
      const old = readStars(s, m.from), ids = m.ids.filter(i => old[i]);
      if (!ids.length) continue;
      const cur = readStars(s, p.storageKey);
      for (const i of ids) cur[i] = old[i];
      s.setItem(p.storageKey, JSON.stringify(cur));
      for (const i of ids) delete old[i];
      s.setItem(m.from, JSON.stringify(old));
    } catch { /* storage rotto: si gioca lo stesso */ }
  }
}

/* Il file dei progressi. Le stelle sono per id di progetto (non per storageKey): è più facile da leggere, e gli id
   non cambiano mai. */
export const ProgressFile = z.object({
  app: z.literal('learning-it'),
  version: z.literal(1),
  saved: z.string(),
  stars: z.record(z.string(), z.array(z.string())),
  big: z.boolean().optional(),
});
export type ProgressFile = z.infer<typeof ProgressFile>;

export function exportProgress(s: Store, projects: Project[], now = new Date()): ProgressFile {
  const stars: Record<string, string[]> = {};
  for (const p of projects) {
    const ids = Object.keys(readStars(s, p.storageKey));
    if (ids.length) stars[p.id] = ids;
  }
  let big = false; try { big = s.getItem(BIG) === '1'; } catch { /* idem */ }
  return { app: 'learning-it', version: 1, saved: now.toISOString(), stars, big };
}

export type ImportResult = { ok: true; added: number; skipped: string[] } | { ok: false; why: string };

// Importare aggiunge: le stelle che hai già restano, quelle nuove si aggiungono. Non si perde mai una stella.
export function importProgress(s: Store, projects: Project[], text: string): ImportResult {
  let data: unknown;
  try { data = JSON.parse(text); } catch {
    return { ok: false, why: 'Questo file non è un file di progressi: dentro non c\'è testo nel formato giusto (JSON). Scegli il file che hai salvato con «Esporta i progressi».' };
  }
  const r = ProgressFile.safeParse(data);
  if (!r.success) return { ok: false, why: 'Questo file non è un file di progressi di Learning IT. Scegli il file che hai salvato con «Esporta i progressi»: il suo nome comincia con «learning-it-progressi».' };
  const byId = Object.fromEntries(projects.map(p => [p.id, p]));
  let added = 0; const skipped: string[] = [];
  for (const [pid, ids] of Object.entries(r.data.stars)) {
    const p = byId[pid]; if (!p) { skipped.push(pid); continue; }
    const cur = readStars(s, p.storageKey);
    for (const i of ids) if (!cur[i]) { cur[i] = 1; added++; }
    writeStars(s, p.storageKey, cur);
  }
  if (r.data.big !== undefined) try { s.setItem(BIG, r.data.big ? '1' : '0'); } catch { /* idem */ }
  return { ok: true, added, skipped };
}
