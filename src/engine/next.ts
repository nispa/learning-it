/* Dove porta «Vai avanti» in fondo a una missione (legacy/src/core/app.js, next): la missione dopo; se era l'ultima,
   il primo percorso dopo nel programma; se non ce n'è, il menu. */
import type { Project } from '../model/schema';

export interface Next { href: string; label: string; to: string }

// order: gli id dei progetti pronti, nell'ordine del programma.
export function nextTarget(projects: Record<string, Project>, order: string[], p: Project, missionId: string): Next {
  const m = p.missions[p.missions.findIndex(x => x.id === missionId) + 1];
  if (m) return { href: `#${m.id}`, label: `Missione ${m.num} · ${m.title}`, to: `alla Missione ${m.num} · ${m.title}` };
  const q = projects[order.filter(x => projects[x])[order.indexOf(p.id) + 1]];
  return q ? { href: `?progetto=${q.id}`, label: `percorso ${q.title}`, to: `al percorso ${q.title}` }
    : { href: '?', label: 'menu del programma', to: 'al menu del programma' };
}
