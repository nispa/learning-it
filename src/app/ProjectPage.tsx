/* Un progetto: le schede delle missioni, la pagina iniziale e il glossario, come nella v1.0 (legacy/src/core/app.js).
   Le missioni di dati (content/projects/<id>/missions/) si aprono qui, in React. Le altre non sono ancora portate:
   si aprono nella stessa missione della v1.0, copiata in legacy/, sullo stesso indirizzo, quindi con le stesse stelle. */
import { useEffect, useState } from 'react';
import { clear, count, LAST, readStars } from '../engine/progress';
import { nextTarget } from '../engine/next';
import { hasMission, loadMission, order, projects } from '../model/content';
import { TraceMission } from '../missions/TraceMission';
import type { MissionMeta, Project, TraceMission as Mission } from '../model/schema';
import { changed, store, useSaved } from './state';
import { BigText, ResetStars, Top } from './Top';

export const legacyUrl = (pid: string, view: string) => `./legacy/index.html?progetto=${pid}#${view}`;

// Come funziona una missione: una riga sola, uguale in tutti i percorsi (regola 5).
const HOWIT = <p className="howit"><b>Come funziona.</b> In ogni missione: segui con «Avanti» o usa il disegno → verifica, cliccando → prova sul computer vero → «Ricorda». Nessun tempo limite: se sbagli, leggi perché; al secondo errore la risposta si illumina. Ogni prova completa vale una stella <span aria-hidden="true" style={{ color: '#c99a00' }}>★</span>.</p>;

function Home({ p }: { p: Project }) {
  const stars = readStars(store, p.storageKey);
  return <>
    <div dangerouslySetInnerHTML={{ __html: p.home }} />
    {HOWIT}
    <div className="missions">{p.missions.map(m => {
      const k = count(stars, p, m.id);
      return <a className="mcard" href={`#${m.id}`} key={m.id}><div className="num">Missione {m.num}</div><h3>{m.title}</h3>
        <div dangerouslySetInnerHTML={{ __html: m.desc }} /><div className="st">★ {k.got} / {k.total}</div>
        {k.total > 0 && k.got === k.total && <span className="badge">Completata</span>}</a>;
    })}</div>
  </>;
}

/* Il glossario: le parole del progetto più quelle dei progetti che usa (uses), con il link alla missione che le
   spiega, anche se sta in un altro progetto. */
function Glossary({ p }: { p: Project }) {
  const [q, setQ] = useState('');
  const words = [p.id, ...p.uses].flatMap(id => projects[id].glossary.map(g => ({ ...g, pid: id })))
    .sort((x, y) => x.word.localeCompare(y.word, 'it', { sensitivity: 'base' }));
  const s = q.trim().toLowerCase();
  const shown = words.filter(g => !s || `${g.word} ${g.html}`.toLowerCase().includes(s));
  const link = (mid: string, pid: string) => {
    const Q = projects[pid], m = Q.missions.find(x => x.id === mid)!;
    return pid === p.id ? <a href={`#${mid}`}>Missione {m.num}</a> : <a href={`?progetto=${pid}#${mid}`}>{Q.title}, missione {m.num}</a>;
  };
  return <>
    <h1>Glossario</h1>
    <p className="lead">Tutte le parole tecniche usate nelle missioni, spiegate in modo semplice. Scrivi una parola per cercarla.</p>
    <input className="gsearch" type="search" placeholder="Cerca una parola…" aria-label="Cerca nel glossario" value={q} onChange={e => setQ(e.target.value)} />
    <dl className="gl">{shown.length ? shown.map(g => <div key={`${g.pid}/${g.word}`} style={{ display: 'contents' }}>
      <dt>{g.word}</dt><dd><span dangerouslySetInnerHTML={{ __html: g.html }} /> {link(g.mission, g.pid)}</dd></div>)
      : <dd>Nessuna parola trovata. Prova a scrivere solo l'inizio della parola.</dd>}</dl>
  </>;
}

// Una missione non ancora portata: si apre nella v1.0. replace, così «Indietro» torna alla pagina del progetto.
function ToLegacy({ p, view }: { p: Project; view: string }) {
  useEffect(() => { location.replace(legacyUrl(p.id, view)); }, [p.id, view]);
  return <p>Apro la missione… Se non si apre, <a href={legacyUrl(p.id, view)}>clicca qui</a>.</p>;
}

// In fondo a ogni missione: avanti alla missione dopo (o al percorso dopo, se è l'ultima). Evidente quando la
// missione è completata; discreto prima, per chi vuole passare oltre.
function NextNav({ p, mid }: { p: Project; mid: string }) {
  const k = count(readStars(store, p.storageKey), p, mid), nx = nextTarget(projects, order, p, mid);
  return <nav className="nextnav" aria-label="Avanti">{k.total > 0 && k.got === k.total
    ? <><p className="done-msg">Missione completata!</p><a className="btn next" href={nx.href}>Vai avanti: {nx.label} →</a></>
    : <a className="next-soft" href={nx.href}>Passa {nx.to} →</a>}</nav>;
}

// Una missione di dati: si carica quando la apri (sono tanti dati), poi la disegna TraceMission.
function MissionView({ p, meta }: { p: Project; meta: MissionMeta }) {
  const [d, setD] = useState<Mission | 'errore' | null>(null);
  useEffect(() => {
    let live = true;
    loadMission(p.id, meta.id).then(m => live && setD(m), () => live && setD('errore'));
    return () => { live = false; };
  }, [p.id, meta.id]);
  if (d === 'errore') return <p>Non riesco a caricare la missione. Controlla la connessione e ricarica la pagina, oppure <a href={legacyUrl(p.id, meta.id)}>aprila nella versione 1.0</a>.</p>;
  if (!d) return <p role="status">Carico la missione…</p>;
  return <><TraceMission p={p} meta={meta} d={d} /><NextNav p={p} mid={meta.id} /></>;
}

export function ProjectPage({ p, view }: { p: Project; view: string }) {
  useSaved();
  useEffect(() => { store.setItem(LAST, p.id); }, [p.id]);
  useEffect(() => { scrollTo(0, 0); }, [view]);
  const mission = p.missions.find(m => m.id === view);
  const v = mission ? view : view === 'glossario' && p.glossary.length ? 'glossario' : 'home';
  const c = count(readStars(store, p.storageKey), p);
  document.title = p.title;

  return <>
    <header>
      <Top brand={p.title} href="#home" tools={<><BigText /><ResetStars onReset={() => { clear(store, p); changed(); }} /></>}
        meter={<div className="meter" aria-label="Stelle raccolte"><span aria-hidden="true">★</span>
          <div className="bar"><i style={{ width: `${c.total ? c.got / c.total * 100 : 0}%` }} /></div><b>{c.got} / {c.total}</b></div>} />
      <nav className="tabs" aria-label="Missioni">
        <a href="?"><span aria-hidden="true">←</span> Menu</a>
        <a href="#home" aria-current={v === 'home' ? 'page' : undefined}>Inizio</a>
        {p.missions.map(m => <a href={`#${m.id}`} key={m.id} aria-current={v === m.id ? 'page' : undefined}><span className="n">{m.num}</span>{m.nav}</a>)}
        {p.glossary.length > 0 && <a href="#glossario" aria-current={v === 'glossario' ? 'page' : undefined}>Glossario</a>}
      </nav>
    </header>
    <main><section className="view on">
      {mission ? hasMission(p.id, view) ? <MissionView key={`${p.id}/${view}`} p={p} meta={mission} /> : <ToLegacy p={p} view={view} /> : v === 'glossario' ? <Glossary p={p} /> : <Home p={p} />}
    </section></main>
    <footer dangerouslySetInnerHTML={{ __html: p.footer }} />
  </>;
}
