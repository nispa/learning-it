/* Seguire un programma riga per riga con «Avanti» (legacy/src/components/code-trace.js, regola 11 di AGENTS.md):
   la riga che il computer sta eseguendo, le variabili in memoria (o la memoria disegnata dal passo), quello che il
   programma ha stampato, una frase per passo. Non è un interprete: i passi sono dati scritti dalla conversione, e il
   disegno della memoria è una vista (src/views/) con i valori del passo. */
import { useEffect, useState } from 'react';
import { rows, runLabel, type CodeLine } from '../engine/trace';
import { stepView } from '../engine/views';
import type { TraceMission } from '../model/schema';
import { View } from '../views/View';

type Trace = NonNullable<TraceMission['trace']>;

export function CodeTrace({ trace, ended, onEnd }: {
  trace: Trace;
  ended: ReadonlySet<number>;      // gli avvii già seguiti fino alla fine: sul pulsante prendono una ✓
  onEnd: (run: number) => void;    // arrivato all'ultimo passo di un avvio
}) {
  const { runs } = trace, many = runs.length > 1;
  const [ri, setRi] = useState(0), [si, setSi] = useState(0);
  const run = runs[ri], steps = run.steps, st = steps[si];
  const code: CodeLine[] = run.code ?? trace.code;
  useEffect(() => { if (si === steps.length - 1) onEnd(ri); }, [ri, si, steps.length]); // eslint-disable-line react-hooks/exhaustive-deps
  const ml = <span className="zt">{trace.memLabel || 'Memoria'}</span>, view = stepView(trace, run, st);

  return <>
    {many && <div className="row ctruns" role="group" aria-label="Come avviare il programma">{runs.map((r, i) =>
      <button key={i} className={`btn${i === ri ? '' : ' ghost'}`} aria-pressed={i === ri}
        onClick={() => { setRi(i); setSi(0); }}>{runLabel(r.label, ended.has(i))}</button>)}</div>}
    <div className={`ctwrap${trace.wide ? ' wide' : ''}`}>
      <div className="code fcode ctcode">{rows(code, (l, i, n) =>
        <div key={i} className={`ln${i === st.ln ? ' cur' : ''}`}><span className="no">{n}</span><span className="tx" dangerouslySetInnerHTML={{ __html: l }} /></div>,
        f => <div key={f} className="fname">{f}</div>)}</div>
      <div>
        <div className="zone ctvars" role="group" aria-label="Variabili in memoria">
          {view ? <>{ml}<View view={view} /></>
            : <>{ml}<br />{(trace.vars ?? []).map(n => <div key={n} className={`boxv l${st.hi === n ? ' ref' : ''}`}>
              <div className="bx">{st.v[n] === undefined ? '—' : String(st.v[n])}</div><div className="nm">{n}</div></div>)}</>}
        </div>
        {trace.out !== false && <div className="ctout" aria-label="Quello che il programma ha stampato">
          <span className="zt">{trace.outLabel || 'Il programma stampa:'}</span><pre className="out">{st.out}</pre></div>}
      </div>
    </div>
    <div className="detail ctdet" aria-live="polite">
      <p className="howto" style={{ margin: '0 0 6px' }}>Passo {si + 1} di {steps.length}</p>
      <p style={{ margin: 0 }} dangerouslySetInnerHTML={{ __html: st.t }} />
    </div>
    <div className="row">
      <button className="btn ghost ctBack" disabled={si === 0} onClick={() => setSi(si - 1)}>◀ Indietro</button>
      <button className="btn ctNext" disabled={si === steps.length - 1} onClick={() => setSi(si + 1)}>Avanti ▶</button>
    </div>
  </>;
}
