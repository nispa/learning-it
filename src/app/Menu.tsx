/* Il menu iniziale: tutto il programma, diviso in aree e percorsi. Stessi testi della v1.0 (legacy/src/core/app.js). */
import { useRef } from 'react';
import { count, LAST, readStars } from '../engine/progress';
import { catalog, projects } from '../model/content';
import type { CatalogItem } from '../model/schema';
import { ProgressFile } from './ProgressFile';
import { changed, store, useSaved } from './state';
import { BigText, Top } from './Top';

function Card({ it, n }: { it: CatalogItem; n: number }) {
  const p = typeof it === 'string' ? projects[it] : null;
  if (!p) {
    const s = it as { title: string; desc: string };
    return <div className="mcard soon"><div className="num">Percorso {n}</div><h3>{s.title}</h3><div>{s.desc}</div><span className="badge">In arrivo</span></div>;
  }
  const k = count(readStars(store, p.storageKey), p);
  return <a className="mcard" href={`?progetto=${p.id}`}>
    <div className="num">Percorso {n} · {p.missions.length} missioni</div><h3>{p.title}</h3>
    <div dangerouslySetInnerHTML={{ __html: p.desc }} />
    <div className="st">★ {k.got} / {k.total}</div>{k.got === k.total && <span className="badge">Completato</span>}
  </a>;
}

export function Menu() {
  useSaved();
  const title = useRef<HTMLHeadingElement>(null);
  const last = projects[store.getItem(LAST) ?? ''];
  const got = Object.values(projects).reduce((s, p) => s + count(readStars(store, p.storageKey), p).got, 0);
  document.title = 'Learning IT';

  return <>
    <header><Top brand="Learning IT" href="?" tools={<BigText />}
      meter={<div className="meter" aria-label="Stelle raccolte in tutti i percorsi"><span aria-hidden="true">★</span><b>{got} {got === 1 ? 'stella raccolta' : 'stelle raccolte'}</b></div>} /></header>
    <main><section className="view on">
      <h1 tabIndex={-1} ref={title}>Il programma</h1>
      <p className="lead">Qui c'è tutto quello che studierai, diviso in <b>aree</b>. Ogni area ha dei <b>percorsi</b>, uno dopo l'altro. Ogni percorso ha delle <b>missioni</b>.</p>
      {last && <div className="card row" style={{ border: '2px solid var(--star)', justifyContent: 'space-between' }}>
        <p style={{ margin: 0 }}>L'ultima volta eri qui: <a href={`?progetto=${last.id}`}>{last.title}</a>.</p>
        {/* L'avviso torna la prossima volta che apri un percorso: ricorda sempre l'ultimo aperto. */}
        <button className="btn ghost" onClick={() => { store.removeItem(LAST); changed(); title.current?.focus(); }}>Togli questo avviso</button>
      </div>}
      <div className="card"><h3 style={{ marginTop: 0 }}>Come leggere questa pagina</h3>
        <ul><li>Fai i percorsi in ordine: ogni percorso usa quello che hai imparato nei percorsi prima.</li>
          <li>Clicca su una scheda per aprire il percorso. Da ogni percorso puoi tornare qui con il link «Menu».</li>
          <li>Le schede tratteggiate con scritto <b>In arrivo</b> sono percorsi non ancora pronti. Non si possono aprire.
            Se nel loro nome c'è una parola che non conosci, va bene: la imparerai quando ci arrivi.</li></ul></div>
      {catalog.areas.map(a => <section className="area" aria-labelledby={`area-${a.id}`} key={a.id}>
        <h2 id={`area-${a.id}`}><span className="n" aria-hidden="true">{a.num}</span>Area {a.num} · {a.title}</h2>
        <p dangerouslySetInnerHTML={{ __html: a.desc }} />
        <div className="missions">{a.items.map((it, i) => <Card it={it} n={i + 1} key={i} />)}</div>
      </section>)}
      <ProgressFile />
    </section></main>
    <footer>Contenuti tratti e semplificati dalla dispensa <a href="https://github.com/TheBitPoets/2cornot2c">2cornot2c</a>.</footer>
  </>;
}
