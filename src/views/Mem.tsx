/* La memoria a scatole (legacy/src/components/mem-boxes.js): indirizzo sopra, valore, nome sotto; un puntatore ha il
   colore degli indirizzi e, sotto la scatola a cui punta, «↑ nome» (scritto come testo, così va a capo anche sul
   telefono). In verifica le classi noarrow e noaddr sul contenitore tolgono frecce e indirizzi senza ridisegnare. */
import type { ReactNode } from 'react';
import { targets } from '../engine/views';
import type { Cell, View } from '../model/schema';

const html = (h: string) => ({ __html: h });

function Box({ c, to }: { c: Cell; to?: string[] }) {
  const v = c.v ?? '—';
  const cls = ['mb', c.ptr && 'ptr', c.ro && 'ro', c.out && 'out', c.hi && 'hi', to && 'to'].filter(Boolean).join(' ');
  return <div className={cls}><span className="ma mono">{c.a}</span>
    {c.id ? <button className="mv part" data-p={c.id} tabIndex={0} aria-label={`${c.n}, valore ${v}`}>{v}</button> : <div className="mv">{v}</div>}
    <span className="mn">{c.n}</span><span className="mto">{to ? '↑ ' + to.join(', ') : ''}</span></div>;
}

export function MemBoxes({ view }: { view: Extract<View, { kind: 'memBoxes' }> }) {
  const t = targets(view.cells);
  return <div className="mrow" role="group" aria-label={view.label || 'La memoria'}>{view.cells.map((c, i) => <Box key={i} c={c} to={t[i]} />)}</div>;
}

// Le frecce vanno anche da una zona all'altra: un puntatore in una funzione indica una scatola di main.
export function MemZones({ view }: { view: Extract<View, { kind: 'memZones' }> }) {
  const t = targets(view.zones.flatMap(z => z.cells));
  let k = 0;
  return <div className="mzones" role="group" aria-label={view.label || 'La memoria'}>{view.zones.map((z, i) => <Zone key={i} t={z.t}>{z.cells.map((c, j) => <Box key={j} c={c} to={t[k++]} />)}</Zone>)}</div>;
}

// Il titolo della zona e la sua fila di scatole sono fratelli di .mzones, non dentro un contenitore.
const Zone = ({ t, children }: { t: string; children: ReactNode }) =>
  <><p className="mzone" dangerouslySetInnerHTML={html(t)} /><div className="mrow">{children}</div></>;
