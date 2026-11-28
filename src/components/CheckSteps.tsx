/* Verifiche una dopo l'altra, come blocchi impilati (legacy/src/components/check-steps.js).
   Ogni domanda è un blocco. Risposta giusta: il blocco diventa verde e resta fermo («✓ fatto»), e sotto compare il
   blocco della domanda dopo. Risposta sbagliata: la spiegazione compare dentro il blocco di adesso. */
import { useEffect, useRef } from 'react';

export function CheckSteps({ questions, oks, ko, done }: {
  questions: string[];          // l'HTML di ogni domanda (<p>…</p>)
  oks: string[];                // le frasi giuste: tanti blocchi verdi quante sono
  ko: string | null;            // la spiegazione dell'errore, nel blocco di adesso
  done?: string;                // l'HTML finale, quando l'ultima è fatta
}) {
  const el = useRef<HTMLDivElement>(null);
  const total = questions.length, finished = oks.length === total;
  // Un blocco nuovo (o il testo finale) si porta in vista, se non si vede già.
  useEffect(() => {
    const b = el.current?.querySelector('.cstep.now'), r = b?.getBoundingClientRect();
    if (b && r && (r.top > innerHeight - 60 || r.bottom < 0)) b.scrollIntoView({ block: 'nearest' });
  }, [oks.length]);
  useEffect(() => { if (finished) el.current?.lastElementChild?.scrollIntoView({ block: 'nearest' }); }, [finished]);

  const block = (i: number, ok: boolean, fb: string | null) =>
    <div key={i} className={`cstep ${ok ? 'ok' : 'now'}`} aria-live="polite">
      <p className="cstep-h"><span>Verifica {i + 1} di {total}</span><b className="cstep-tag">{ok ? '✓ fatto' : 'adesso tocca a te'}</b></p>
      <div className="cstep-q" dangerouslySetInnerHTML={{ __html: questions[i] }} />
      <div className="cstep-fb">{fb && <div className={`fb show ${ok ? 'ok' : 'ko'}`} dangerouslySetInnerHTML={{ __html: fb }} />}</div>
    </div>;
  return <div ref={el} style={{ display: 'contents' }}>
    {oks.map((h, i) => block(i, true, h))}
    {!finished && block(oks.length, false, ko)}
    {finished && <div className="cstep-end" dangerouslySetInnerHTML={{ __html: done ?? '' }} />}
  </div>;
}
