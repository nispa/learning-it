/* I contenuti di content/, letti al build da Vite. Il catalogo e i progetti sono subito nel primo file; le missioni
   di dati (1,4 MB in tutto) si caricano una alla volta, quando si apre la pagina (loadMission). Se un file non è
   valido l'errore si vede nei test (content.test.ts) e, in sviluppo, nella console della pagina. */
import catalogData from '../../content/catalog.json';
import { Catalog, Project, TraceMission } from './schema';
import { validate } from './validate';

const files = import.meta.glob('../../content/projects/*/project.json', { eager: true, import: 'default' });
// Le missioni di dati hanno chiave '<progetto>/<missione>', come 'c-moduli/m1'.
const loaders = Object.fromEntries(Object.entries(import.meta.glob('../../content/projects/*/missions/*.json', { import: 'default' }))
  .map(([path, load]) => [path.replace(/^.*projects\/([^/]+)\/missions\/(.+)\.json$/, '$1/$2'), load]));
const errors = validate(catalogData, files);
if (errors.length) console.error('Contenuti non validi:\n' + errors.join('\n'));

export const catalog: Catalog = catalogData as Catalog;
export const projects: Record<string, Project> = Object.fromEntries(
  Object.values(files).map(d => [(d as Project).id, d as Project]));
// I progetti pronti nell'ordine del programma: serve per «Vai avanti» al percorso dopo.
export const order: string[] = catalog.areas.flatMap(a => a.items.filter((x): x is string => typeof x === 'string'));

// Una missione ha i dati (si apre in React) o no (per ora si apre nella v1.0).
export const hasMission = (pid: string, mid: string) => `${pid}/${mid}` in loaders;
export async function loadMission(pid: string, mid: string): Promise<TraceMission> {
  const key = `${pid}/${mid}`, data = await loaders[key]();
  if (import.meta.env.DEV) {
    const e = validate(catalogData, files, { [key]: data });
    if (e.length) console.error('Missione non valida:\n' + e.join('\n'));
  }
  return data as TraceMission;
}
