/* Tutte le missioni di dati, lette subito: solo per i test. Il sito le carica una alla volta (content.ts, loadMission). */
import type { TraceMission } from './schema';

const files = import.meta.glob('../../content/projects/*/missions/*.json', { eager: true, import: 'default' });
export const missionData: Record<string, unknown> = Object.fromEntries(Object.entries(files)
  .map(([path, d]) => [path.replace(/^.*projects\/([^/]+)\/missions\/(.+)\.json$/, '$1/$2'), d]));
// Chiave '<progetto>/<missione>', come 'c-moduli/m1'.
export const missions = missionData as Record<string, TraceMission>;
