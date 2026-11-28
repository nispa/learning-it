/* I contenuti di content/, letti al build da Vite. Se un file non è valido, l'errore si vede subito: nei test
   (content.test.ts) e nella console della pagina. */
import catalogData from '../../content/catalog.json';
import { Catalog, Project } from './schema';
import { validate } from './validate';

const files = import.meta.glob('../../content/projects/*/project.json', { eager: true, import: 'default' });
const errors = validate(catalogData, files);
if (errors.length) console.error('Contenuti non validi:\n' + errors.join('\n'));

export const catalog: Catalog = catalogData as Catalog;
export const projects: Record<string, Project> = Object.fromEntries(
  Object.values(files).map(d => [(d as Project).id, d as Project]));
// I progetti pronti nell'ordine del programma: serve per «Vai avanti» al percorso dopo.
export const order: string[] = catalog.areas.flatMap(a => a.items.filter((x): x is string => typeof x === 'string'));
