/* «Esporta / Importa i progressi». Le stelle sono salvate nel browser, separate per ogni indirizzo: con un file
   si portano da un indirizzo all'altro, o da un computer all'altro. Importare aggiunge e non toglie mai. */
import { useRef, useState } from 'react';
import { exportProgress, importProgress } from '../engine/progress';
import { projects } from '../model/content';
import { changed, store } from './state';

const all = Object.values(projects);

export function ProgressFile() {
  const input = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const save = () => {
    const data = exportProgress(store, all);
    const n = Object.values(data.stars).reduce((s, x) => s + x.length, 0);
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
    a.download = `learning-it-progressi-${data.saved.slice(0, 10)}.json`;
    // Il link deve stare nella pagina, e l'indirizzo del file si toglie dopo, quando il download è partito.
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    setMsg({ ok: true, text: `Ho preparato il file «${a.download}», con ${n} ${n === 1 ? 'stella' : 'stelle'}. Il browser lo salva nella cartella dei download (di solito «Download»).` });
  };

  const load = async (f: File | undefined) => {
    if (!f) return;
    const r = importProgress(store, all, await f.text());
    if (input.current) input.current.value = ''; // così si può scegliere di nuovo lo stesso file
    if (!r.ok) { setMsg({ ok: false, text: r.why }); return; }
    changed();
    const more = r.skipped.length ? ' Nel file c\'erano anche stelle di percorsi che qui non ci sono: quelle non le ho aggiunte.' : '';
    setMsg({ ok: true, text: (r.added
      ? `Fatto: ${r.added} ${r.added === 1 ? 'stella nuova aggiunta' : 'stelle nuove aggiunte'}. Le stelle che avevi già sono rimaste.`
      : 'Fatto. Nel file non c\'erano stelle nuove: le avevi già tutte.') + more });
  };

  return <div className="card">
    <h3 style={{ marginTop: 0 }}>I tuoi progressi</h3>
    <p>Le stelle sono salvate in questo browser, e solo per questo indirizzo. Se apri il programma su un altro indirizzo o su un
      altro computer, non le vedi. Per portarle con te:</p>
    <ol>
      <li>qui, clicca <b>Esporta i progressi</b>: il browser salva un file;</li>
      <li>sull'altro indirizzo, clicca <b>Importa i progressi</b> e scegli quel file.</li>
    </ol>
    <p>Importare <b>aggiunge</b> le stelle: quelle che hai già non si perdono.</p>
    <div className="row">
      <button className="btn" onClick={save}>Esporta i progressi</button>
      <button className="btn ghost" onClick={() => input.current?.click()}>Importa i progressi</button>
      <input ref={input} type="file" accept=".json,application/json" hidden onChange={e => load(e.target.files?.[0])} />
    </div>
    <div aria-live="polite">{msg && <p className={`fb show ${msg.ok ? 'ok' : 'ko'}`}>{msg.text}</p>}</div>
  </div>;
}
