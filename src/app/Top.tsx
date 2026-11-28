/* L'intestazione, uguale alla v1.0: il nome, le stelle, «Testo più grande» e (in un progetto) «Azzera stelle». */
import { useEffect, useState, type ReactNode } from 'react';
import { BIG } from '../engine/progress';
import { changed, store, useSaved } from './state';

// L'etichetta dice cosa succede se clicchi (più grande / più piccolo): è più chiaro di un pulsante «premuto».
export function BigText() {
  useSaved();
  const big = store.getItem(BIG) === '1';
  useEffect(() => { document.documentElement.classList.toggle('big', big); }, [big]);
  return <button className="tool" onClick={() => { store.setItem(BIG, big ? '0' : '1'); changed(); }}>{big ? 'Testo più piccolo' : 'Testo più grande'}</button>;
}

// Si chiede conferma con un secondo clic, entro 4 secondi: niente finestre che bloccano la pagina.
export function ResetStars({ onReset }: { onReset: () => void }) {
  const [armed, setArmed] = useState(false);
  useEffect(() => { if (!armed) return; const t = setTimeout(() => setArmed(false), 4000); return () => clearTimeout(t); }, [armed]);
  return <button className="tool" onClick={() => { if (armed) { setArmed(false); onReset(); } else setArmed(true); }}>
    {armed ? 'Sicuro? Clicca ancora' : 'Azzera stelle'}</button>;
}

export function Top({ brand, href, meter, tools }: { brand: string; href: string; meter: ReactNode; tools: ReactNode }) {
  return <div className="top">
    <a className="brand" href={href}>{brand}</a>
    {meter}
    <div className="row" style={{ margin: 0 }}>{tools}</div>
  </div>;
}
