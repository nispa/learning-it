/* Una missione fatta di dati (legacy/src/components/trace-mission.js, regole 5, 7, 10, 11 e 12 di AGENTS.md):
   «Cosa imparerai», la spiegazione, un programma da seguire con «Avanti» (CodeTrace) o da fermare con GDB (GdbSim),
   poi la verifica sul disegno (ExploreCheck), che si apre quando hai seguito tutti gli avvii. Sotto, chiusi finché
   non hai la stella: la prova sulla macchina vera con «Se ti blocchi», «E in C++?», Approfondimenti, «Ricorda».
   La struttura è sempre la stessa: la missione scrive solo i contenuti. */
import { useState } from 'react';
import { changed, store, useSaved } from '../app/state';
import { CodeTrace } from '../components/CodeTrace';
import { ExploreCheck } from '../components/ExploreCheck';
import { GdbSim } from '../components/GdbSim';
import { give, readStars } from '../engine/progress';
import { missingRuns } from '../engine/trace';
import type { MissionMeta, Project, TraceMission as Mission } from '../model/schema';

const H = (t: string, b: string) => `<h3 style="margin-top:0">${t}</h3>${b}`;
const html = (h: string) => ({ __html: h });

export function TraceMission({ p, meta, d }: { p: Project; meta: MissionMeta; d: Mission }) {
  useSaved();
  const { star } = d.game, c = d.check, pr = d.prova;
  const starred = !!readStars(store, p.storageKey)[star];
  // Gli avvii seguiti fino alla fine; con la stella la verifica è già aperta.
  const [ended, setEnded] = useState<ReadonlySet<number>>(new Set()), [gdbDone, setGdbDone] = useState(false);
  const runs = d.trace?.runs ?? [];
  const open = starred || (d.gdb ? gdbDone : ended.size === runs.length);
  const onEnd = (ri: number) => setEnded(e => e.has(ri) ? e : new Set(e).add(ri));
  const miss = missingRuns(runs.map(r => r.label), ended);
  const show = (id: string) => c.show?.[id] ?? H(c.parts[id].name, `<p style="margin:0">${c.what?.[id]}</p>`);
  const { intro, drawing, parts, checks, start, done, bar, wide, need, hide } = c;

  return <>
    <div dangerouslySetInnerHTML={html(`<h1>Missione ${meta.num} · ${meta.title}</h1>
 <div class="goals"><h3>Cosa imparerai</h3><ul>${d.goals}</ul></div>
 ${d.intro}`)} />
    <div id={'g-' + star}>
      <div className={`game${starred ? ' done' : ''}`} data-star={star}>
        <h3 dangerouslySetInnerHTML={html(`<span class="star" aria-hidden="true">★</span>${d.game.title}`)} />
        {d.game.howto && <p className="howto" dangerouslySetInnerHTML={html(d.game.howto)} />}
        <div className="gb">
          <div className="trace">{d.gdb ? <GdbSim {...d.gdb} onEnd={() => setGdbDone(true)} />
            : <CodeTrace trace={d.trace!} ended={ended} onEnd={onEnd} />}</div>
          <p className="howto tpend" aria-live="polite" hidden={open}>{d.gdb ? null : runs.length > 1
            ? <>Avvii seguiti fino alla fine: <b>{ended.size} di {runs.length}</b>. La verifica si apre quando li hai seguiti tutti: {miss.length > 1 ? 'mancano' : 'manca'} {miss.join(', ')}.</>
            : 'La verifica si apre quando arrivi all\'ultimo passo.'}</p>
          <div className="tgame" hidden={!open}><h4>Ora tocca a te</h4><div dangerouslySetInnerHTML={html(intro)} />
            <ExploreCheck bar={bar ?? false} wide={wide ?? true} star={star} starred={starred} drawing={drawing} parts={parts} checks={checks}
              start={start} done={done} need={need} hide={hide} show={show}
              onWin={() => { give(store, p, star); changed(); }} /></div>
        </div>
      </div>
    </div>
    <div className="card lock" hidden={starred}><p style={{ margin: 0 }} dangerouslySetInnerHTML={html(`La parte successiva si apre quando finisci <b>${d.game.title}</b>, qui sopra.`)} /></div>
    <div hidden={!starred} dangerouslySetInnerHTML={html(`
  ${d.after || ''}
  <div class="card"><h3 style="margin-top:0">Prova sulla macchina vera</h3>${pr.intro}<ol>${pr.steps}</ol>${pr.more || ''}
   <details><summary>Se ti blocchi</summary><p>${pr.help}</p></details></div>
  ${d.cpp ? `<details class="cpp"><summary>E in C++?</summary><div>${d.cpp}</div></details>` : ''}
  <details class="deep"><summary>Approfondimenti</summary><div>${d.deep}</div></details>
  <div class="remember"><h3>Ricorda</h3><ul>${d.remember}</ul></div>
 `)} />
  </>;
}
