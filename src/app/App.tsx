/* La v2.0. Gli indirizzi sono quelli della v1.0: senza ?progetto= il menu, con ?progetto=<id> il progetto, e dopo # la
   vista (home, glossario o una missione). Un progetto che non esiste porta al menu, come nella v1.0. */
import { projects } from '../model/content';
import { Menu } from './Menu';
import { ProjectPage } from './ProjectPage';
import { useRoute } from './state';

export function App() {
  const r = useRoute();
  const p = r.project ? projects[r.project] : undefined;
  return p ? <ProjectPage p={p} view={r.view} /> : <Menu />;
}
