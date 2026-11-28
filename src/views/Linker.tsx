/* I file oggetto e il linker (Programmi in più file, Missione 3). */
import type { View } from '../model/schema';

const Sym = ({ xs }: { xs: string[] }) => xs.length ? <>{xs.map(x => <span key={x} className="sym">{x}</span>)}</> : <>—</>;

export function Objs({ view }: { view: Extract<View, { kind: 'objs' }> }) {
  return <div className="objs">{view.objs.map(o => <div key={o.n} className="obj"><b>{o.n}</b><p>Ha: <Sym xs={o.ha} /></p><p>Cerca: <Sym xs={o.cerca} /></p></div>)}</div>;
}

export function Linker({ view }: { view: Extract<View, { kind: 'linker' }> }) {
  return <div className="lk"><b>Il linker</b>{view.rows.map(r => <p key={r.n}><span className="sym">{r.n}</span>{' '}{r.ok
    ? <><span className="y">✓</span>{` in ${r.da}`}</>
    : <><span className="x">✗</span>{r.da ? ` in ${r.da}: due volte` : ' nessuno ce l\'ha'}</>}</p>)}</div>;
}
