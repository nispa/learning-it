/* Il disegno da esplorare e poi da usare per la verifica (legacy/src/components/explore-check.js): gli stati per cui
   passa, senza toccare la pagina. Prima si clicca ogni pezzo (explore); quando basta (need) si apre la verifica
   (check): domande a blocchi, a cui si risponde cliccando il disegno. Primo errore: perché no più un esempio
   diverso; secondo errore: si evidenzia la risposta giusta (regole 3, 4 e 12 di AGENTS.md). */
export interface Question { q: string; a: string[]; why: Record<string, string>; ex: string; ok: string }
export interface CheckData { parts: Record<string, { name: string }>; checks: Question[]; need?: number }

// Cosa mostra il riquadro a destra: il testo iniziale, la spiegazione di un pezzo, o le verifiche a blocchi.
export type CheckView = { k: 'start' } | { k: 'show'; id: string; hint: boolean } | { k: 'steps' };
export interface CheckState {
  mode: 'explore' | 'check'; view: CheckView;
  seen: Record<string, boolean>; sel: string | null;
  ci: number; errs: number;
  oks: string[];        // le frasi giuste delle verifiche già fatte: i blocchi verdi
  ko: string | null;    // la spiegazione dell'ultimo errore, nel blocco di adesso
  end: boolean;         // l'ultima verifica è fatta
  aids: boolean;        // gli aiuti dell'esplorazione sono tolti dal disegno (onCheck)
  starred: boolean;
  n: number;            // quanti clic: serve a portare la spiegazione in vista
}

const ids = (d: CheckData) => Object.keys(d.parts);
export const enough = (d: CheckData, s: CheckState) => ids(d).filter(i => s.seen[i]).length >= (d.need || ids(d).length);
// Il pulsante della verifica si vede solo mentre si esplora, e quando i pezzi visti bastano.
export const goVisible = (d: CheckData, s: CheckState) => s.mode === 'explore' && enough(d, s);
// Con la stella la prova è finita: il pulsante serve solo a rifarla, e lo dice.
export const goLabel = (d: CheckData, s: CheckState) => s.starred ? 'Rifai la verifica' : d.need ? 'Ho capito: verifica' : 'Ho visto tutto: verifica';

// Chi ha già la stella può rifare la verifica subito: ha già visto tutto.
export const initial = (d: CheckData, starred: boolean): CheckState => ({
  mode: 'explore', view: { k: 'start' }, seen: starred ? Object.fromEntries(ids(d).map(i => [i, true])) : {}, sel: null,
  ci: 0, errs: 0, oks: [], ko: null, end: false, aids: false, starred, n: 0,
});

export const start = (s: CheckState): CheckState =>
  ({ ...s, mode: 'check', view: { k: 'steps' }, ci: 0, errs: 0, oks: [], ko: null, end: false, sel: null, aids: true });

// Un clic su un pezzo. won = era l'ultima risposta giusta: chi chiama dà la stella.
export function pick(d: CheckData, s: CheckState, id: string): { s: CheckState; won: boolean } {
  const n = s.n + 1;
  if (s.mode === 'explore') {
    const next = { ...s, seen: { ...s.seen, [id]: true }, sel: id, aids: false, n };
    return { s: { ...next, view: { k: 'show', id, hint: !goVisible(d, s) && goVisible(d, next) && !s.starred } }, won: false };
  }
  const c = d.checks[s.ci], name = d.parts[id].name;
  if (c.a.includes(id)) {
    const oks = [...s.oks, c.ok];
    if (s.ci + 1 < d.checks.length) return { s: { ...s, sel: id, ci: s.ci + 1, errs: 0, oks, ko: null, n }, won: false };
    return { s: { ...s, sel: id, mode: 'explore', ci: s.ci + 1, errs: 0, oks, ko: null, end: true, starred: true, n }, won: true };
  }
  const errs = s.errs + 1;
  return errs === 1
    ? { s: { ...s, sel: id, errs, ko: `<b>${name}</b>: non ancora. ${c.why[id] || ''}<br>${c.ex}`, n }, won: false }
    : { s: { ...s, sel: c.a[0], errs, ko: `<b>${name}</b>: no. ${c.why[id] || ''}<br>Nel disegno ora è evidenziata la risposta giusta: <b>${d.parts[c.a[0]].name}</b>. Clicca tu quel pezzo.`, n }, won: false };
}

/* Controllo per chi scrive le missioni (regola 3): ogni pezzo che è una risposta sbagliata ha la sua spiegazione, e
   ogni verifica ha l'esempio diverso e la frase giusta. Un messaggio qui è un bug della missione, non dello studente. */
export function checkProblems(star: string, d: CheckData): string[] {
  const out: string[] = [], all = ids(d);
  d.checks.forEach((c, i) => {
    const err = (m: string) => out.push(`[${star}] verifica ${i + 1}: ${m}`);
    c.a.forEach(a => { if (!all.includes(a)) err(`la risposta «${a}» non è un pezzo del disegno`); });
    all.filter(id => !c.a.includes(id)).forEach(id => { if (!c.why[id]) err(`manca la spiegazione per «${id}»`); });
    if (!c.ex) err('manca l\'esempio diverso (ex)');
    if (!c.ok) err('manca la frase della risposta giusta (ok)');
  });
  return out;
}
