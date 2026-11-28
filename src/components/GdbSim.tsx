/* Un GDB finto, per imparare a fermare, avanzare e guardare un programma (legacy/src/components/gdb-sim.js, la parte
   con la pagina). La logica è in engine/gdb.ts: qui ci sono il terminale, il programma con i breakpoint e i compiti,
   che si fanno uno alla volta. onEnd quando sono fatti tutti. */
import { useEffect, useRef, useState } from 'react';
import { banner, fresh, submit, type GdbSession } from '../engine/gdb';
import type { TraceMission } from '../model/schema';

type Gdb = NonNullable<TraceMission['gdb']>;
type Line = { t: string; cls: string };
const NOTE_RESET = 'GDB è ripartito da capo, senza breakpoint. I compiti fatti restano fatti.';

export function GdbSim({ prog: P, tasks, start, onEnd }: Gdb & { onEnd: () => void }) {
  const [S, setS] = useState<GdbSession>(fresh), [ti, setTi] = useState(0);
  const [lines, setLines] = useState<Line[]>(() => [{ t: banner(P), cls: 'info' }]);
  const [note, setNote] = useState(start), [justDone, setJustDone] = useState<string | null>(null);
  const [value, setValue] = useState(''), hist = useRef<string[]>([]), hp = useRef(0);
  const term = useRef<HTMLDivElement>(null), input = useRef<HTMLInputElement>(null);
  const st = S.at >= 0 ? P.states[S.at] : null;

  useEffect(() => { if (tasks.length && ti >= tasks.length) onEnd(); }, [ti]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { term.current?.scrollTo(0, term.current.scrollHeight); }, [lines]);

  const run = (v: string) => {
    if (v.trim()) hist.current.push(v);
    hp.current = hist.current.length; setValue('');
    const r = submit(P, tasks, S, ti, v);
    setS(r.S); setTi(r.ti); setJustDone(r.justDone); setNote(r.note || ' ');
    setLines(l => [...l, { t: '(gdb) ' + v, cls: 'cmd' }, ...(r.out ? [{ t: r.out, cls: '' }] : [])]);
  };
  const onKey = (e: React.KeyboardEvent) => {
    const h = hist.current;
    if (e.key === 'ArrowUp') { if (hp.current > 0) { hp.current--; setValue(h[hp.current]); } e.preventDefault(); }
    else if (e.key === 'ArrowDown') { if (hp.current < h.length) { hp.current++; setValue(h[hp.current] || ''); } e.preventDefault(); }
    else if (e.key === 'Enter') run(value);
  };
  // Ricomincia: il programma riparte da capo, i compiti fatti restano fatti.
  const reset = () => { setS(fresh()); setLines([{ t: banner(P), cls: 'info' }]); setNote(NOTE_RESET); };

  const prev = justDone ? <div className="fb show ok" style={{ margin: '0 0 8px' }}>✓ Fatto: <span dangerouslySetInnerHTML={{ __html: justDone }} /></div> : null;
  return <>
    {ti >= tasks.length
      ? <div className="cstep ok gcur" aria-live="polite">{prev}
        <p className="cstep-h"><span>I compiti</span><b className="cstep-tag">✓ fatto</b></p>
        <p style={{ margin: 0 }}><b>Hai fatto tutti i compiti.</b> Puoi continuare a provare i comandi, se vuoi.</p></div>
      : <div className="cstep now gcur" aria-live="polite">{prev}
        <p className="cstep-h"><span>Compito {ti + 1} di {tasks.length}</span><b className="cstep-tag">adesso tocca a te</b></p>
        <p className="xtxt" dangerouslySetInnerHTML={{ __html: tasks[ti].text }} />
        <div className="xdots">{tasks.map((_, b) => <span key={b} className={b < ti ? 'ok' : b === ti ? 'now' : ''} aria-hidden="true" />)}</div>
        <details key={ti}><summary>Suggerimento</summary><code>{tasks[ti].hint}</code></details></div>}
    <div className="sim"><div>
      <div ref={term} className="term gterm" style={{ minHeight: 240 }} onClick={() => input.current?.focus()}>
        <div className="out">{lines.map((l, i) => <div key={i} className={l.cls}>{l.t}</div>)}</div>
        <div className="inl"><span className="info">(gdb)</span>
          <input ref={input} aria-label="Comando di GDB" autoComplete="off" autoCapitalize="off" spellCheck={false}
            value={value} disabled={S.quit} onChange={e => setValue(e.target.value)} onKeyDown={onKey} /></div>
      </div>
      <div className="note" aria-live="polite" dangerouslySetInnerHTML={{ __html: note }} /></div>
      <div className="code fcode gsrc" role="group" aria-label="Il programma">
        {Object.entries(P.files).map(([f, ls]) => <div key={f} style={{ display: 'contents' }}>
          <div className="fname">{f}</div>
          {ls.map((l, i) => {
            const bp = S.bps.some(b => b.f === f && b.ln === i + 1), cur = st && !st.end && st.f === f && st.ln === i + 1;
            return <div key={i} className={`ln${cur ? ' cur' : ''}${bp ? ' bp' : ''}`}>
              <span className="no">{bp && <span className="bpm" aria-label="breakpoint">●</span>}{i + 1}</span><span className="tx">{l}</span></div>;
          })}</div>)}
      </div></div>
    <div className="row"><button className="btn ghost greset" onClick={reset}>Ricomincia</button></div>
  </>;
}
