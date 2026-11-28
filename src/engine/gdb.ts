/* Un GDB finto, per imparare a fermare, avanzare e guardare un programma (dispensa: Introduzione al debugging con GDB).
   Portato da legacy/src/components/gdb-sim.js (la parte senza pagina): stesso comportamento, stessi testi.
   Non è un interprete del C: gli stati del programma (GdbProg.states) li scrive la conversione, che ha eseguito
   record() sulla funzione della v1.0. exec esegue un comando: dà il testo del terminale, la nota in italiano
   (HTML) e l'evento ev, che serve a dire se un compito è fatto (matches). */
import type { GdbCond, GdbProg, GdbState } from '../model/schema';

export interface GdbSession { bps: { f: string; ln: number; k: number }[]; at: number; nb: number; n: number; last: string; quit: boolean }
export interface GdbEvent { cmd: string; arg: string; st: GdbState | null; name?: string; val?: unknown; f?: string; ln?: number; stop?: boolean }
export interface GdbResult { S: GdbSession; out: string; note: string; ev: GdbEvent }

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const ALIAS: Record<string, string> = { b: 'break', r: 'run', n: 'next', s: 'step', p: 'print', c: 'continue', q: 'quit' };
const KNOWN = ['break', 'run', 'next', 'step', 'print', 'continue', 'quit'];
const SHELL = ['gcc', 'gdb', 'ls', 'cd', 'vim', 'cat', 'clear'];
const EXIT = '[Inferior 1 (process 4242) exited normally]';
const fn = (s: GdbState) => (s.where || '').split(' ')[0];

export const fresh = (): GdbSession => ({ bps: [], at: -1, nb: 0, n: 0, last: '', quit: false });

/** Registra gli stati di un programma scritto come funzione JavaScript (lo usano i test; la conversione lo ha già fatto). */
export const record = (f: (at: (file: string, ln: number, where?: string, d?: number) => void, v: Record<string, unknown>, print: (t: string) => void) => void): GdbState[] => {
  const st: GdbState[] = [], v: Record<string, unknown> = {}, o = { out: '' };
  // back: finita una funzione, si torna alla riga della chiamata perché c'è ancora da fare (es. t = f(5); deve
  // ancora mettere il risultato in t). Lì GDB si ferma solo se arrivi da dentro la funzione.
  const at = (file: string, ln: number, where = 'main ()', d = 0) => {
    const prev = st[st.length - 1], call = prev && d < prev.d && [...st].reverse().find(x => x.d === d);
    st.push({ f: file, ln, where, d, back: !!call && call.f === file && call.ln === ln, v: { ...v }, out: o.out });
  };
  f(at, v, t => { o.out += t; });
  st.push({ end: true, d: -1, v: {}, out: o.out });
  return st;
};

export const exec = (P: GdbProg, S0: GdbSession, raw: string): GdbResult => {
  const S: GdbSession = { ...S0, bps: S0.bps.slice() };
  let line = raw.trim();
  if (!line && S.last) line = S.last; // Invio da solo ripete l'ultimo next, step o continue, come in GDB
  const [w = '', ...rest] = line.split(/\s+/), arg = rest.join(' '), cmd = ALIAS[w] || w;
  const st = S.at >= 0 ? P.states[S.at] : null, running = !!st && !st.end;
  // cur vale solo con il programma in corso: i comandi che lo usano controllano running prima.
  const cur = st as GdbState;
  const R = (out: string, note: string, ev: Partial<GdbEvent> = {}): GdbResult => ({ S, out, note, ev: { cmd, arg, st: S.at >= 0 ? P.states[S.at] : null, ...ev } });
  const src = (s: GdbState) => `${s.ln}\t${P.files[s.f!][s.ln! - 1].trim()}`;
  const bpAt = (s: GdbState) => !s.back && S.bps.find(b => b.f === s.f && b.ln === s.ln);
  const printed = (a: GdbState | null, b: GdbState) => b.out.slice(a ? a.out.length : 0);
  const said = (t: string) => t ? ` Il programma ha stampato <code>${esc(t.trim())}</code>.` : '';
  const where = (s: GdbState) => `alla riga ${s.ln}${Object.keys(P.files).length > 1 ? ` di ${s.f}` : ''}`;
  const notRun = () => R('The program is not being run.', S.at < 0 ? 'Il programma non è ancora partito: prima scrivi <code>run</code>.' : 'Il programma è già finito. Per farlo ripartire scrivi <code>run</code>.');
  // Va avanti dallo stato i e si ferma al primo breakpoint, o alla fine del programma.
  const go = (i: number, from: GdbState | null) => {
    for (; ; i++) {
      const s = P.states[i], b = !s.end && bpAt(s);
      if (s.end) { S.at = i; return { text: printed(from, s) + EXIT, said: printed(from, s) }; }
      if (b) { S.at = i; return { text: `${printed(from, s)}\nBreakpoint ${b.k}, ${s.where} at ${s.f}:${s.ln}\n${src(s)}`, b, s, said: printed(from, s) }; }
    }
  };
  if (['next', 'step', 'continue'].includes(cmd)) S.last = line;
  if (!w) return R('', 'Scrivi un comando dopo <code>(gdb)</code> e premi Invio.');

  if (cmd === 'break') {
    if (!arg) return R('', 'Scrivi anche dove fermarti: il nome di una funzione (<code>break main</code>) o il numero di una riga (<code>break 5</code>).');
    const m = arg.match(/^(?:([\w.]+):)?(\d+)$/), first = Object.keys(P.files)[0];
    let f: string, ln: number;
    if (P.funcs[arg]) [f, ln] = P.funcs[arg];
    else if (m) {
      f = m[1] || (running ? cur.f! : first); ln = +m[2];
      if (!P.files[f]) return R(`No source file named ${f}.`, `Nel programma non c'è un file <code>${esc(f)}</code>. I file sono: ${Object.keys(P.files).map(k => `<code>${k}</code>`).join(', ')}.`);
    } else return R(`Function "${arg}" not defined.`, `Nel programma non c'è una funzione <code>${esc(arg)}</code>. Le funzioni sono: ${Object.keys(P.funcs).map(k => `<code>${k}</code>`).join(', ')}. Maiuscole e minuscole contano.`);
    // Su una riga senza istruzioni (vuota, una graffa) GDB mette il breakpoint alla prima riga dopo che ne ha una.
    const lines = P.states.filter(s => s.f === f && s.ln! >= ln).map(s => s.ln!);
    if (!lines.length) return R(`No line ${ln} in file "${f}".`, `Dalla riga ${ln} in poi, in <code>${f}</code>, non ci sono istruzioni da eseguire.`);
    const at = Math.min(...lines), k = (S.nb || 0) + 1;
    S.nb = k; S.bps.push({ f, ln: at, k });
    const moved = !P.funcs[arg] && at !== ln ? ` Alla riga ${ln} non c'è un'istruzione, quindi GDB l'ha messo alla prima riga che ne ha una.` : '';
    const byName = P.funcs[arg] ? ` <code>break ${esc(arg)}</code> vuol dire: la prima riga dentro <code>${esc(arg)}</code>.` : '';
    return R(`Breakpoint ${k} at 0x${(0x1139 + at * 8).toString(16)}: file ${f}, line ${at}.`,
      `Hai messo il breakpoint ${k} alla riga ${at} di <code>${f}</code>.${byName}${moved} Quando ci arriva, il programma si ferma <b>prima</b> di eseguirla.`, { f, ln: at });
  }
  if (cmd === 'run') {
    if (running) return R('The program being debugged has been started already.', `Il programma è già partito ed è fermo ${where(cur)}. Per andare avanti usa <code>next</code> o <code>continue</code>.`);
    const r = go(0, null), start = `Starting program: ${P.dir || '/home/vagrant'}/${P.name}\n`;
    return R(start + r.text, r.b
      ? `Il programma è partito e si è fermato al breakpoint ${r.b.k}, ${where(r.s!)}. Quella riga <b>non è ancora stata eseguita</b>.${said(r.said)}`
      : `Il programma è partito e, senza breakpoint sulla strada, è arrivato alla fine.${said(r.said)} Per fermarlo, prima di <code>run</code> metti un breakpoint con <code>break</code>.`, { stop: !!r.b });
  }
  if (cmd === 'continue') {
    if (!running) return notRun();
    const r = go(S.at + 1, st);
    return R('Continuing.\n' + r.text, r.b
      ? `Il programma è ripartito e si è fermato di nuovo al breakpoint ${r.b.k}, ${where(r.s!)}. Il breakpoint resta, finché non esci.${said(r.said)}`
      : `Il programma è ripartito e, senza altri breakpoint sulla strada, è arrivato alla fine.${said(r.said)}`, { stop: !!r.b });
  }
  if (cmd === 'next' || cmd === 'step') {
    if (!running) return notRun();
    let j = S.at + 1;
    // next salta le righe delle funzioni chiamate (più profonde), ma si ferma se dentro c'è un breakpoint;
    // salta anche il ritorno alla riga da cui è partito, che per lui è una riga sola.
    const skip = (x: GdbState) => !x.end && (x.d > cur.d && !bpAt(x) || x.back && x.d === cur.d);
    if (cmd === 'next') while (skip(P.states[j])) j++;
    const s = P.states[j], t = printed(cur, s), deep = j > S.at + 1;
    S.at = j;
    if (s.end) return R(t + EXIT, `GDB ha eseguito la riga ${cur.ln}, l'ultima: il programma è finito.${said(t)}`);
    const b = s.d > cur.d && bpAt(s), head = b ? `\nBreakpoint ${b.k}, ${s.where} at ${s.f}:${s.ln}\n` : fn(s) !== fn(cur) ? `${s.where} at ${s.f}:${s.ln}\n` : '';
    const how = b ? ` La riga ${cur.ln} chiamava una funzione con un breakpoint dentro: GDB si è fermato lì.`
      : s.d > cur.d ? ` La riga ${cur.ln} chiamava <code>${fn(s)}</code>: <code>step</code> è entrato dentro.`
      : deep ? ` La riga ${cur.ln} chiamava una funzione: <code>next</code> l'ha eseguita tutta, senza fermarsi dentro.`
      : s.back ? ` La funzione è finita: sei tornato in <code>${fn(s)}</code>, alla riga della chiamata. Quella riga deve ancora finire: per esempio, mettere il risultato in una variabile.`
      : s.d < cur.d ? ` La funzione è finita: sei tornato in <code>${fn(s)}</code>.` : '';
    return R(t + head + src(s), `GDB ha eseguito la riga ${cur.ln} e si è fermato ${where(s)}, che non è ancora stata eseguita.${how}${said(t)}`);
  }
  if (cmd === 'print') {
    if (!arg) return R('', 'Scrivi anche il nome della variabile: per esempio <code>print totale</code>.');
    if (!/^[A-Za-z_]\w*$/.test(arg)) return R('', 'In questa prova <code>print</code> mostra il valore di una variabile: scrivi solo il suo nome, senza altri segni.');
    const v = running ? cur.v[arg] : (P.globals || {})[arg];
    if (v === undefined) return R(`No symbol "${arg}" in current context.`, running
      ? `Qui, ${where(cur)}, non c'è una variabile <code>${esc(arg)}</code>: forse è di un'altra funzione, o è scritta in un altro modo (maiuscole e minuscole contano).`
      : 'Il programma non sta andando: le variabili locali esistono solo mentre la loro funzione è in esecuzione. Prima <code>break</code>, poi <code>run</code>.', { name: arg });
    S.n = (S.n || 0) + 1;
    if (v === null) return R(`$${S.n} = 21845`, `<b>Attenzione:</b> <code>${esc(arg)}</code> esiste, ma la riga che le dà il valore non è ancora stata eseguita. 21845 è un numero a caso, rimasto in memoria: non vuol dire niente.`, { name: arg, val: null });
    return R(`$${S.n} = ${v}`, `Adesso <code>${esc(arg)}</code> vale ${esc(String(v))}.${S.n === 1 ? ' <code>$1</code> è solo il numero di questa risposta: la prossima sarà <code>$2</code>.' : ''}`, { name: arg, val: v });
  }
  if (cmd === 'quit') { S.quit = true; return R('', 'Sei uscito da GDB e sei tornato al terminale. Per rifare la prova, premi «Ricomincia».'); }
  const low = w.toLowerCase();
  const note = KNOWN.includes(ALIAS[low] || low) ? `I comandi di GDB si scrivono in minuscolo: <code>${esc(low)}</code>.`
    : SHELL.includes(w) || w.startsWith('./') ? 'Sei dentro GDB: lo dice <code>(gdb)</code> all\'inizio della riga. Qui i comandi del terminale non funzionano. Per uscire da GDB c\'è <code>quit</code>.'
    : `GDB non conosce <code>${esc(w)}</code>. I comandi di questa prova sono: <code>break</code>, <code>run</code>, <code>next</code>, <code>print</code>, <code>continue</code>, <code>quit</code>.`;
  return R(`Undefined command: "${w}".  Try "help".`, note);
};

/** Il compito è fatto? Tutti i campi presenti in when devono essere veri dopo il comando (al posto di check(ev, S) della v1.0). */
export const matches = (when: GdbCond, ev: GdbEvent, S: GdbSession): boolean => {
  const st = ev.st && !ev.st.end ? ev.st : null; // lo stato «fermo a una riga»: il programma è in corso
  return ev.cmd === when.cmd
    && (when.name === undefined || ev.name === when.name)
    && (!('val' in when) || ev.val === when.val)
    && (when.bp === undefined || S.bps.some(b => b.ln === when.bp))
    && (when.bpFile === undefined || S.bps.some(b => b.f === when.bpFile))
    && (!when.running || !!st)
    && (!when.ended || !!ev.st?.end)
    && (when.ln === undefined || st?.ln === when.ln)
    && (when.file === undefined || st?.f === when.file)
    && (!when.vars || (!!st && Object.entries(when.vars).every(([k, x]) => st.v[k] === x)));
};

// Quello che il terminale scrive prima del primo comando: la compilazione (se c'è) e l'apertura di gdb.
export const banner = (P: GdbProg) => `${P.build ? `$ ${P.build}\n` : ''}$ gdb ./${P.name}\nReading symbols from ./${P.name}...`;

export interface GdbTaskDef { text: string; hint: string; when: GdbCond }
/* Una riga scritta dallo studente: la esegue, e dice se completa il compito di adesso (ti = il suo numero).
   I compiti si fanno uno alla volta, nell'ordine. */
export function submit(P: GdbProg, tasks: GdbTaskDef[], S: GdbSession, ti: number, line: string) {
  const r = exec(P, S, line), done = ti < tasks.length && matches(tasks[ti].when, r.ev, r.S);
  return { ...r, ti: ti + (done ? 1 : 0), justDone: done ? tasks[ti].text : null };
}
