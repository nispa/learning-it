/* Un GDB finto, per imparare a fermare, avanzare e guardare un programma (dispensa: Introduzione al debugging
   con GDB). Non è un interprete del C: gli stati li scrive la missione con LI.gdbSim.record, una funzione
   JavaScript che fa lo stesso lavoro del programma e annota, prima di ogni riga, dove si trova e cosa c'è in memoria.
   La logica (LI.gdbSim.exec, con test) non tocca la pagina; l'interfaccia è LI.gdbSim.

   P, il programma = {
     name     nome dell'eseguibile, es. 'esempio' (per «Starting program: …»), dir la sua cartella (facoltativa),
     build    il comando con cui è stato compilato, mostrato nel terminale all'inizio (facoltativo),
     files    { 'esempio.c': [righe di testo C semplice] }: il primo è il file di main,
     funcs    { main: ['esempio.c', 3] }: dove si ferma «break nome» (la prima riga del corpo),
     globals  { nome: valore } (facoltativo): le globali, che print mostra anche prima di run,
     states   LI.gdbSim.record(…) }.
   LI.gdbSim.record(fn) -> stati. fn(at, v, print):
     at(file, riga, dove, prof)  il programma sta per eseguire quella riga (numero da 1, come in GDB);
                                 dove = 'main ()' o 'segna (quanti=2)'; prof = 0 in main, 1 in una funzione chiamata da main…;
                                 finita una funzione, at sulla riga della chiamata vuol dire «c'è ancora da fare lì»,
     v      le variabili visibili adesso (undefined = qui non esiste; null = esiste ma non ha ancora un valore),
     print  aggiunge testo a quello che il programma ha stampato.
   LI.gdbSim.exec(P, S, riga) -> { S, out, note, ev }: S = stato di GDB (all'inizio LI.gdbSim.fresh()),
     out = testo semplice per il terminale, note = la spiegazione in italiano (HTML), ev = { cmd, arg, st, … } per i compiti.
   LI.gdbSim(G, o): o = { prog: P, tasks: [{ text, hint, check(ev, S) }], start: HTML della prima nota, onEnd }:
     i compiti si fanno uno alla volta; onEnd quando sono fatti tutti. */
(function (root) {
const LI = root.LI;
const ALIAS = { b: 'break', r: 'run', n: 'next', s: 'step', p: 'print', c: 'continue', q: 'quit' };
const KNOWN = ['break', 'run', 'next', 'step', 'print', 'continue', 'quit'];
const SHELL = ['gcc', 'gdb', 'ls', 'cd', 'vim', 'cat', 'clear'];
const EXIT = '[Inferior 1 (process 4242) exited normally]';
const fn = s => s.where.split(' ')[0];

const record = f => {
  const st = [], v = {}, o = { out: '' };
  // back: finita una funzione, si torna alla riga della chiamata perché c'è ancora da fare (es. t = f(5); deve
  // ancora mettere il risultato in t). Lì GDB si ferma solo se arrivi da dentro la funzione.
  const at = (file, ln, where = 'main ()', d = 0) => {
    const prev = st[st.length - 1], call = prev && d < prev.d && [...st].reverse().find(x => x.d === d);
    st.push({ f: file, ln, where, d, back: !!call && call.f === file && call.ln === ln, v: { ...v }, out: o.out });
  };
  f(at, v, t => { o.out += t; });
  st.push({ end: true, d: -1, v: {}, out: o.out });
  return st;
};

const exec = (P, S0, raw) => {
  const S = { ...S0, bps: S0.bps.slice() }, esc = LI.esc;
  let line = raw.trim();
  if (!line && S.last) line = S.last; // Invio da solo ripete l'ultimo next, step o continue, come in GDB
  const [w = '', ...rest] = line.split(/\s+/), arg = rest.join(' '), cmd = ALIAS[w] || w;
  const st = S.at >= 0 ? P.states[S.at] : null, running = !!st && !st.end;
  const R = (out, note, ev = {}) => ({ S, out, note, ev: { cmd, arg, st: S.at >= 0 ? P.states[S.at] : null, ...ev } });
  const src = s => `${s.ln}\t${P.files[s.f][s.ln - 1].trim()}`;
  const bpAt = s => !s.back && S.bps.find(b => b.f === s.f && b.ln === s.ln);
  const printed = (a, b) => b.out.slice(a ? a.out.length : 0);
  const said = t => t ? ` Il programma ha stampato <code>${esc(t.trim())}</code>.` : '';
  const where = s => `alla riga ${s.ln}${Object.keys(P.files).length > 1 ? ` di ${s.f}` : ''}`;
  const notRun = () => R('The program is not being run.', S.at < 0 ? 'Il programma non è ancora partito: prima scrivi <code>run</code>.' : 'Il programma è già finito. Per farlo ripartire scrivi <code>run</code>.');
  // Va avanti dallo stato i e si ferma al primo breakpoint, o alla fine del programma.
  const go = (i, from) => {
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
    let f, ln;
    if (P.funcs[arg]) [f, ln] = P.funcs[arg];
    else if (m) {
      f = m[1] || (running ? st.f : first); ln = +m[2];
      if (!P.files[f]) return R(`No source file named ${f}.`, `Nel programma non c'è un file <code>${esc(f)}</code>. I file sono: ${Object.keys(P.files).map(k => `<code>${k}</code>`).join(', ')}.`);
    } else return R(`Function "${arg}" not defined.`, `Nel programma non c'è una funzione <code>${esc(arg)}</code>. Le funzioni sono: ${Object.keys(P.funcs).map(k => `<code>${k}</code>`).join(', ')}. Maiuscole e minuscole contano.`);
    // Su una riga senza istruzioni (vuota, una graffa) GDB mette il breakpoint alla prima riga dopo che ne ha una.
    const lines = P.states.filter(s => s.f === f && s.ln >= ln).map(s => s.ln);
    if (!lines.length) return R(`No line ${ln} in file "${f}".`, `Dalla riga ${ln} in poi, in <code>${f}</code>, non ci sono istruzioni da eseguire.`);
    const at = Math.min(...lines), k = (S.nb || 0) + 1;
    S.nb = k; S.bps.push({ f, ln: at, k });
    const moved = !P.funcs[arg] && at !== ln ? ` Alla riga ${ln} non c'è un'istruzione, quindi GDB l'ha messo alla prima riga che ne ha una.` : '';
    const byName = P.funcs[arg] ? ` <code>break ${esc(arg)}</code> vuol dire: la prima riga dentro <code>${esc(arg)}</code>.` : '';
    return R(`Breakpoint ${k} at 0x${(0x1139 + at * 8).toString(16)}: file ${f}, line ${at}.`,
      `Hai messo il breakpoint ${k} alla riga ${at} di <code>${f}</code>.${byName}${moved} Quando ci arriva, il programma si ferma <b>prima</b> di eseguirla.`, { f, ln: at });
  }
  if (cmd === 'run') {
    if (running) return R('The program being debugged has been started already.', `Il programma è già partito ed è fermo ${where(st)}. Per andare avanti usa <code>next</code> o <code>continue</code>.`);
    const r = go(0, null), start = `Starting program: ${P.dir || '/home/vagrant'}/${P.name}\n`;
    return R(start + r.text, r.b
      ? `Il programma è partito e si è fermato al breakpoint ${r.b.k}, ${where(r.s)}. Quella riga <b>non è ancora stata eseguita</b>.${said(r.said)}`
      : `Il programma è partito e, senza breakpoint sulla strada, è arrivato alla fine.${said(r.said)} Per fermarlo, prima di <code>run</code> metti un breakpoint con <code>break</code>.`, { stop: !!r.b });
  }
  if (cmd === 'continue') {
    if (!running) return notRun();
    const r = go(S.at + 1, st);
    return R('Continuing.\n' + r.text, r.b
      ? `Il programma è ripartito e si è fermato di nuovo al breakpoint ${r.b.k}, ${where(r.s)}. Il breakpoint resta, finché non esci.${said(r.said)}`
      : `Il programma è ripartito e, senza altri breakpoint sulla strada, è arrivato alla fine.${said(r.said)}`, { stop: !!r.b });
  }
  if (cmd === 'next' || cmd === 'step') {
    if (!running) return notRun();
    let j = S.at + 1;
    // next salta le righe delle funzioni chiamate (più profonde), ma si ferma se dentro c'è un breakpoint;
    // salta anche il ritorno alla riga da cui è partito, che per lui è una riga sola.
    const skip = x => !x.end && (x.d > st.d && !bpAt(x) || x.back && x.d === st.d);
    if (cmd === 'next') while (skip(P.states[j])) j++;
    const s = P.states[j], t = printed(st, s), deep = j > S.at + 1;
    S.at = j;
    if (s.end) return R(t + EXIT, `GDB ha eseguito la riga ${st.ln}, l'ultima: il programma è finito.${said(t)}`);
    const b = s.d > st.d && bpAt(s), head = b ? `\nBreakpoint ${b.k}, ${s.where} at ${s.f}:${s.ln}\n` : fn(s) !== fn(st) ? `${s.where} at ${s.f}:${s.ln}\n` : '';
    const how = b ? ` La riga ${st.ln} chiamava una funzione con un breakpoint dentro: GDB si è fermato lì.`
      : s.d > st.d ? ` La riga ${st.ln} chiamava <code>${fn(s)}</code>: <code>step</code> è entrato dentro.`
      : deep ? ` La riga ${st.ln} chiamava una funzione: <code>next</code> l'ha eseguita tutta, senza fermarsi dentro.`
      : s.back ? ` La funzione è finita: sei tornato in <code>${fn(s)}</code>, alla riga della chiamata. Quella riga deve ancora finire: per esempio, mettere il risultato in una variabile.`
      : s.d < st.d ? ` La funzione è finita: sei tornato in <code>${fn(s)}</code>.` : '';
    return R(t + head + src(s), `GDB ha eseguito la riga ${st.ln} e si è fermato ${where(s)}, che non è ancora stata eseguita.${how}${said(t)}`);
  }
  if (cmd === 'print') {
    if (!arg) return R('', 'Scrivi anche il nome della variabile: per esempio <code>print totale</code>.');
    if (!/^[A-Za-z_]\w*$/.test(arg)) return R('', 'In questa prova <code>print</code> mostra il valore di una variabile: scrivi solo il suo nome, senza altri segni.');
    const v = running ? st.v[arg] : (P.globals || {})[arg];
    if (v === undefined) return R(`No symbol "${arg}" in current context.`, running
      ? `Qui, ${where(st)}, non c'è una variabile <code>${esc(arg)}</code>: forse è di un'altra funzione, o è scritta in un altro modo (maiuscole e minuscole contano).`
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

LI.gdbSim = (G, o) => {
  const P = o.prog, esc = LI.esc, tasks = o.tasks || [];
  G.innerHTML = `<div class="cstep now gcur" aria-live="polite"></div>
   <div class="sim"><div>
     <div class="term gterm" style="min-height:240px"><div class="out"></div><div class="inl"><span class="info">(gdb)</span><input aria-label="Comando di GDB" autocomplete="off" autocapitalize="off" spellcheck="false"></div></div>
     <div class="note" aria-live="polite">${o.start || ''}</div></div>
    <div class="code fcode gsrc" role="group" aria-label="Il programma"></div></div>
   <div class="row"><button class="btn ghost greset">Ricomincia</button></div>`;
  const q = s => G.querySelector(s), term = q('.gterm'), outEl = term.querySelector('.out'), inp = term.querySelector('input');
  let S, ti = 0, justDone = null, hist = [], hp = 0;
  const say = (t, cls) => { if (!t) return; const d = document.createElement('div'); d.className = cls || ''; d.textContent = t; outEl.appendChild(d); term.scrollTop = term.scrollHeight; };
  // Il programma, con il breakpoint (●) e la riga dove GDB è fermo (▶, non ancora eseguita).
  const drawSrc = () => {
    const st = S.at >= 0 ? P.states[S.at] : null;
    q('.gsrc').innerHTML = Object.entries(P.files).map(([f, ls]) => `<div class="fname">${esc(f)}</div>${ls.map((l, i) => {
      const bp = S.bps.some(b => b.f === f && b.ln === i + 1), cur = st && !st.end && st.f === f && st.ln === i + 1;
      return `<div class="ln${cur ? ' cur' : ''}${bp ? ' bp' : ''}"><span class="no">${bp ? '<span class="bpm" aria-label="breakpoint">●</span>' : ''}${i + 1}</span><span class="tx">${esc(l)}</span></div>`;
    }).join('')}`).join('');
  };
  const drawTask = () => {
    const cur = q('.gcur'), prev = justDone ? `<div class="fb show ok" style="margin:0 0 8px">✓ Fatto: ${justDone}</div>` : '';
    if (ti >= tasks.length) {
      cur.className = 'cstep ok gcur';
      cur.innerHTML = prev + '<p class="cstep-h"><span>I compiti</span><b class="cstep-tag">✓ fatto</b></p><p style="margin:0"><b>Hai fatto tutti i compiti.</b> Puoi continuare a provare i comandi, se vuoi.</p>';
      return;
    }
    const dots = tasks.map((x, b) => `<span class="${b < ti ? 'ok' : b === ti ? 'now' : ''}" aria-hidden="true"></span>`).join('');
    cur.className = 'cstep now gcur';
    cur.innerHTML = prev + `<p class="cstep-h"><span>Compito ${ti + 1} di ${tasks.length}</span><b class="cstep-tag">adesso tocca a te</b></p>
      <p class="xtxt">${tasks[ti].text}</p><div class="xdots">${dots}</div>
      <details><summary>Suggerimento</summary><code>${esc(tasks[ti].hint)}</code></details>`;
  };
  const reset = () => {
    S = LI.gdbSim.fresh(); outEl.innerHTML = ''; inp.disabled = false;
    say(`${P.build ? `$ ${P.build}\n` : ''}$ gdb ./${P.name}\nReading symbols from ./${P.name}...`, 'info');
    drawSrc(); drawTask();
  };
  inp.addEventListener('keydown', e => {
    if (e.key === 'ArrowUp') { if (hp > 0) { hp--; inp.value = hist[hp]; } e.preventDefault(); return; }
    if (e.key === 'ArrowDown') { if (hp < hist.length) { hp++; inp.value = hist[hp] || ''; } e.preventDefault(); return; }
    if (e.key !== 'Enter') return;
    const v = inp.value; if (v.trim()) hist.push(v); hp = hist.length; inp.value = '';
    const r = exec(P, S, v);
    S = r.S; say('(gdb) ' + v, 'cmd'); say(r.out);
    q('.note').innerHTML = r.note || '&nbsp;';
    justDone = null;
    if (ti < tasks.length && tasks[ti].check(r.ev, S)) { justDone = tasks[ti].text; ti++; if (ti === tasks.length && o.onEnd) o.onEnd(); }
    if (S.quit) inp.disabled = true;
    drawSrc(); drawTask();
  });
  term.addEventListener('click', () => inp.focus());
  q('.greset').onclick = () => { reset(); q('.note').innerHTML = 'GDB è ripartito da capo, senza breakpoint. I compiti fatti restano fatti.'; };
  reset();
};
LI.gdbSim.record = record;
LI.gdbSim.exec = exec;
LI.gdbSim.fresh = () => ({ bps: [], at: -1, nb: 0, n: 0, last: '', quit: false });
})(typeof window !== 'undefined' ? window : globalThis);
