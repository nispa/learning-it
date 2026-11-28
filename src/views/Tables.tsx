/* Tabelle, caselle in fila, strati, griglia di pixel, cartellini e zone in colonna: i disegni «piatti» delle
   missioni di informazione, sistema operativo e C (scritti a mano nella v1.0, in legacy/src/projects, cartella missions). */
import type { View } from '../model/schema';

const html = (h: string) => ({ __html: h });
type K<T extends View['kind']> = { view: Extract<View, { kind: T }> };
const group = (label?: string) => label ? { role: 'group', 'aria-label': label } : {};

export function Table({ view }: K<'table'>) {
  return <table className="itab" {...group(view.label)}><tbody>
    <tr>{view.head.map((h, i) => <th key={i} dangerouslySetInnerHTML={html(h)} />)}</tr>
    {view.rows.map((r, i) => <tr key={i} className={r.hi ? 'hi' : undefined}>{r.cells.map((c, j) => typeof c === 'string'
      ? <td key={j} dangerouslySetInnerHTML={html(c)} />
      : c.id ? <td key={j} className={c.mono ? 'mono' : undefined}><button className="lnbtn part" data-p={c.id} tabIndex={0} dangerouslySetInnerHTML={html(c.t)} /></td>
        : <td key={j} className={c.mono ? 'mono' : undefined} dangerouslySetInnerHTML={html(c.t)} />)}</tr>)}
  </tbody></table>;
}

export function Groups({ view }: K<'groups'>) {
  return <div className="igroups" {...group(view.label)}>{view.items.map((it, i) =>
    <span key={i} className={it.hi ? 'hi' : undefined} style={it.w ? { minWidth: it.w } : undefined} dangerouslySetInnerHTML={html(it.t)} />)}</div>;
}

export function Layers({ view }: K<'layers'>) {
  return <div className="regs" {...group(view.label)}>{view.items.map((it, i) =>
    <div key={i} className="igroups" style={{ margin: 0 }}><span className={it.hi ? 'hi' : undefined} style={{ minWidth: 240, textAlign: 'left' }}>{it.ic}{' '}<b style={{ display: 'inline' }}>{it.t}</b></span></div>)}</div>;
}

export function Pixels({ view }: K<'pixels'>) {
  return <div className="igrid" style={{ gridTemplateColumns: `repeat(${view.cols},26px)` }} role="img" aria-label={view.label}>{view.rows.flatMap((r, i) =>
    [...r].map((c, j) => <span key={`${i}.${j}`} className={c === '1' ? 'on' : c === '.' ? 'no' : undefined}>{c === '.' ? '' : c}</span>))}</div>;
}

export function Cards({ view }: K<'cards'>) {
  return <div className="fpic" {...group(view.label)}>{view.items.map(it => it.t !== undefined
    ? <button key={it.id} className="fcard part" data-p={it.id} tabIndex={0}>{it.ic && <span className="ic" aria-hidden="true">{it.ic}</span>}<span className="nm tx" dangerouslySetInnerHTML={html(it.t)} /></button>
    : <button key={it.id} className="fcard part" data-p={it.id} tabIndex={0} aria-label={it.aria}><span className="ic" aria-hidden="true">{it.ic}</span><span className="nm">{it.id}</span></button>)}</div>;
}

export function Zcol({ view }: K<'zcol'>) {
  return <div className="zcol" {...group(view.label)}>{view.items.map((it, i) => 'gap' in it ? <div key={i} className="zgap">{it.gap}</div>
    : <button key={i} className="lnbtn part" data-p={it.id} tabIndex={0}>{it.t}</button>)}</div>;
}
