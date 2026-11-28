/* Lo stato della pagina che non sta in React: l'indirizzo (?progetto=<id>#<vista>, come nella v1.0) e il
   localStorage. I componenti lo leggono con useRoute e useSaved, e si ridisegnano quando cambia. */
import { useSyncExternalStore } from 'react';
import type { Store } from '../engine/progress';

// L'indirizzo. La vista è quello che c'è dopo #: home, glossario, o l'id di una missione.
export type Route = { project: string | null; view: string };
const read = (): Route => ({
  project: new URLSearchParams(location.search).get('progetto'),
  view: decodeURIComponent(location.hash.slice(1)) || 'home',
});
let route = read();
const routeSubs = new Set<() => void>();
const onNav = () => { route = read(); routeSubs.forEach(f => f()); };
addEventListener('hashchange', onNav);
addEventListener('popstate', onNav);
export const useRoute = () => useSyncExternalStore(f => { routeSubs.add(f); return () => routeSubs.delete(f); }, () => route);

/* Il localStorage. Un numero che cresce a ogni cambiamento: serve a React per sapere che deve rileggere.
   Cambia anche quando torni da una missione della v1.0 (pageshow, focus) o la usi in un'altra scheda (storage). */
export const store: Store = {
  getItem: k => { try { return localStorage.getItem(k); } catch { return null; } },
  setItem: (k, v) => { try { localStorage.setItem(k, v); } catch { /* niente storage: si gioca lo stesso */ } },
  removeItem: k => { try { localStorage.removeItem(k); } catch { /* idem */ } },
};
let version = 0;
const savedSubs = new Set<() => void>();
export const changed = () => { version++; savedSubs.forEach(f => f()); };
for (const e of ['storage', 'pageshow', 'focus']) addEventListener(e, changed);
export const useSaved = () => useSyncExternalStore(f => { savedSubs.add(f); return () => savedSubs.delete(f); }, () => version);
