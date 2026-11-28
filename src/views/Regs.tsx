/* I registri della CPU come 8 byte, con le parti (RAX, EAX, AX, AH, AL) e i flag (legacy/src/components/reg-boxes.js). */
import { bytes, part } from '../engine/views';
import type { View } from '../model/schema';

export function RegBoxes({ view }: { view: Extract<View, { kind: 'regBoxes' }> }) {
  const hp = view.hi ? part(view.hi) : null, flags = typeof view.flags === 'object' ? view.flags : null;
  return <div className="regs" role="group" aria-label={view.label || 'I registri'}>
    {view.regs.map(({ n, v }) => {
      const on = hp && hp.reg === n, bs = bytes(v), name = n.toUpperCase();
      return <div className="rrow" key={n}><span className="rn mono">{name}</span>
        <div className="rbs" aria-label={`${name}: ${bs.join(' ')}`}>
          {bs.map((b, i) => { const k = 7 - i; return <span key={i} className={`rb${on && k >= hp.from && k < hp.from + hp.n ? ' hi' : ''}`}>{b}</span>; })}
          {on && <span className="rtag" style={{ gridColumn: `${9 - hp.from - hp.n} / span ${hp.n}` }}>{view.hi!.toUpperCase()}</span>}</div></div>;
    })}
    {flags && <div className="rflags" aria-label="I flag">{Object.entries(flags).map(([f, v]) =>
      <span key={f} className={`rf${view.fhi?.includes(f) ? ' hi' : ''}${v ? ' on' : ''}`}><b>{f}</b>{' '}{v}</span>)}</div>}
  </div>;
}

// Un registro con le sue parti da cliccare (verifica): ogni parte è un pulsante sotto i suoi byte.
export function RegParts({ view }: { view: Extract<View, { kind: 'regParts' }> }) {
  return <div className="regs rcheck" role="group" aria-label={view.label}>
    <div className="rrow"><span className="rn mono">{view.reg.toUpperCase()}</span>
      <div className="rbs">{bytes(view.v).map((b, i) => <span key={i} className="rb">{b}</span>)}
        {view.parts.map(({ id, row }) => { const p = part(id)!;
          return <button key={id} className="rpart part" data-p={id} tabIndex={0} style={{ gridColumn: `${9 - p.from - p.n} / span ${p.n}`, gridRow: row }}>{id.toUpperCase()}</button>; })}
      </div></div></div>;
}
