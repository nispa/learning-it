/* Un programma con alcune righe cliccabili, per le verifiche (legacy/src/components/code-trace.js, pic). Gli spazi
   all'inizio restano fuori dal pulsante, così il pulsante è grande solo quanto il codice. */
import type { ReactNode } from 'react';
import type { View } from '../model/schema';

type Line = Extract<View, { kind: 'code' }>['lines'][number];

const Btn = ({ id, cls, children }: { id: string; cls?: string; children: ReactNode }) =>
  <button className={`lnbtn part${cls ? ' ' + cls : ''}`} data-p={id} tabIndex={0}>{children}</button>;

function Body({ l }: { l: Line }) {
  if (typeof l === 'string') return <>{l}</>;
  if ('segs' in l) return <>{l.segs.map((s, i) => s.id ? <Btn key={i} id={s.id} cls={s.cls}>{s.t}</Btn> : s.t)}</>;
  if ('id' in l) { const sp = l.t.match(/^ */)![0]; return <>{sp}<Btn id={l.id}>{l.t.slice(sp.length)}</Btn></>; }
  return null;
}

export function Code({ view }: { view: Extract<View, { kind: 'code' }> }) {
  let n = 0;
  return <div className="code fcode" role="group" aria-label={view.label}>{view.lines.map((l, i) =>
    typeof l === 'object' && 'file' in l ? (n = 0, <div key={i} className="fname">{l.file}</div>)
      : <div key={i} className="ln"><span className="no">{++n}</span><span className="tx"><Body l={l} /></span></div>)}</div>;
}
