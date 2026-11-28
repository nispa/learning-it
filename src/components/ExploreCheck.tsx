/* Un disegno da esplorare e poi da usare per la verifica (legacy/src/components/explore-check.js, regole 11 e 12).
   I pezzi sono elementi .part[data-p] con tabindex dentro il disegno (una vista, src/views/): un solo ascoltatore sul contenitore
   (clic, Invio, spazio), e le classi sel/seen si mettono sui nodi dopo ogni cambiamento, senza rifare l'HTML.
   Le transizioni stanno in engine/check.ts, con i test. */
import { useEffect, useRef, useState } from 'react';
import { checkProblems, goLabel, goVisible, initial, pick, start, type CheckData, type CheckState } from '../engine/check';
import type { View as ViewData } from '../model/schema';
import { View } from '../views/View';
import { CheckSteps } from './CheckSteps';

export interface ExploreCheckProps extends CheckData {
  star: string;
  drawing: ViewData;
  starred: boolean;                    // la stella c'è già: si può rifare la verifica subito
  show: (id: string) => string;        // l'HTML della spiegazione di un pezzo
  start?: string; done?: string;
  bar?: boolean;                       // false: i pezzi sono già pulsanti grandi, niente fila di nomi sotto
  wide?: boolean;
  hide?: string;                       // classe da mettere sul contenitore durante la verifica: toglie gli aiuti
  onWin: () => void;                   // l'ultima verifica è giusta: si dà la stella
}

export function ExploreCheck(o: ExploreCheckProps) {
  const [s, setS] = useState<CheckState>(() => initial(o, o.starred));
  const pic = useRef<HTMLDivElement>(null), det = useRef<HTMLDivElement>(null);
  const ids = Object.keys(o.parts);
  // Gli errori della missione si scrivono in console una volta: sono un bug di chi scrive, non dello studente.
  useEffect(() => { checkProblems(o.star, o).forEach(m => console.error(m)); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  // Evidenzia il pezzo scelto (sel) e segna quelli già visti (seen).
  useEffect(() => {
    pic.current?.querySelectorAll<HTMLElement>('.part').forEach(g => { g.classList.toggle('sel', g.dataset.p === s.sel); g.classList.toggle('seen', !!s.seen[g.dataset.p!]); });
  }, [s.sel, s.seen, o.drawing]);
  // Sul telefono la spiegazione sta sotto il disegno: se non si vede, ci si porta lì.
  useEffect(() => {
    const r = det.current?.getBoundingClientRect();
    if (s.n && r && (r.top > innerHeight - 80 || r.bottom < 0)) det.current!.scrollIntoView({ block: 'nearest' });
  }, [s.n]);

  // La stella si dà quando l'ultima verifica è giusta.
  const choose = (id: string) => {
    const r = pick(o, s, id);
    setS(r.s);
    if (r.won) o.onWin();
  };
  const onPart = (e: { target: EventTarget }) => {
    const g = (e.target as Element).closest<HTMLElement>('.part[tabindex]');
    return g && pic.current?.contains(g) ? g.dataset.p! : null;
  };
  const visible = goVisible(o, s);
  const label = goLabel(o, s);

  return <div className={`tg${s.aids && o.hide ? ' ' + o.hide : ''}`}>
    <div className={`pcwrap${o.wide ? ' wide' : ''}`}>
      <div ref={pic}
        onClick={e => { const id = onPart(e); if (id) choose(id); }}
        onKeyDown={e => { if (e.key !== 'Enter' && e.key !== ' ') return; const id = onPart(e); if (id) { e.preventDefault(); choose(id); } }}>
        <View view={o.drawing} />
        {o.bar !== false && <div className="seenbar" role="group" aria-label="I pezzi del disegno">{ids.map(i =>
          <button key={i} data-p={i} className={s.seen[i] ? 'ok' : undefined} onClick={() => choose(i)}>
            <span className="ck" aria-hidden="true">{s.seen[i] ? '✓ ' : ''}</span>{o.parts[i].name}</button>)}</div>}
      </div>
      <div>
        <div ref={det} className="detail pdet" aria-live="polite"
          style={s.view.k === 'start' ? undefined : { borderLeftColor: s.view.k === 'show' ? 'var(--cc)' : 'var(--star)' }}>
          {s.view.k === 'start' && <div style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: o.start ?? '' }} />}
          {s.view.k === 'show' && <>
            <div style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: o.show(s.view.id) }} />
            {s.view.hint && <p className="howto">{o.need ? 'Quando vuoi' : 'Hai visto tutti i pezzi. Quando vuoi'}, premi «{label}».</p>}
          </>}
          {s.view.k === 'steps' && <CheckSteps questions={o.checks.map(c => `<p>${c.q}</p>`)} oks={s.oks} ko={s.ko} done={o.done} />}
        </div>
        <div className="row"><button className="btn" hidden={!visible}
          onClick={() => { setS(start(s)); pic.current?.querySelector<HTMLElement>('.part[tabindex]')?.focus(); }}>{label}</button></div>
      </div>
    </div>
  </div>;
}
