/* Seguire un programma riga per riga con «Avanti» (regola 11 di AGENTS.md): la riga che il computer
   sta eseguendo, le variabili in memoria, quello che il programma ha stampato, una frase per passo.
   Non è un interprete del C: i passi li scrive la missione, con LI.codeTrace.record, una funzione
   JavaScript che fa lo stesso lavoro del programma C e annota ogni passo. Così i passi sono sempre giusti.

   LI.codeTrace.record(fn) -> passi. fn(s, v, print):
     v       oggetto con le variabili (v.i = 0): ogni passo ne fotografa il valore;
     print   aggiunge testo a quello che il programma ha stampato;
     s(ln, t, hi)  annota un passo: ln = riga evidenziata (da 0; -1 nessuna), t = la frase, hi = variabile appena cambiata.
   LI.codeTrace(G, o): G = contenitore; o = {
     code    righe del programma, già in HTML (chi chiama fa esc dove serve); { file: 'nome.c' } è l'intestazione
             di un file: i numeri delle righe ripartono da 1, come nel file vero. ln conta anche le intestazioni,
     runs    [{ label, steps, code }]: uno o più modi di avviare il programma (es. con valori diversi); con più di uno
             compaiono i pulsanti per scegliere. code (facoltativo) sostituisce o.code per quell'avvio,
     vars    nomi delle variabili da mostrare, in ordine,
     out     false se il programma non stampa niente (niente terminale),
     mem     (v, hi) -> HTML della memoria al posto delle scatole di vars (es. LI.memBoxes, con gli indirizzi),
     memLabel, outLabel  i titoli dei due riquadri, se non sono «Memoria» e «Il programma stampa:»,
     wide    true se la memoria è larga (un vettore): va sotto il codice, non a fianco,
     onEnd   chiamata quando si arriva all'ultimo passo di un'esecuzione }. */
(function (root) {
const LI = root.LI;

LI.codeTrace = (G, o) => {
  const runs = o.runs, many = runs.length > 1;
  G.innerHTML = `${many ? `<div class="row ctruns" role="group" aria-label="Come avviare il programma">${runs.map((r, i) => `<button class="btn ghost" data-r="${i}">${r.label}</button>`).join('')}</div>` : ''}
    <div class="ctwrap${o.wide ? ' wide' : ''}"><div class="code fcode ctcode"></div>
    <div><div class="zone ctvars" role="group" aria-label="Variabili in memoria"></div>${o.out === false ? '' : `<div class="ctout" aria-label="Quello che il programma ha stampato"><span class="zt">${o.outLabel || 'Il programma stampa:'}</span><pre class="out"></pre></div>`}</div></div>
    <div class="detail ctdet" aria-live="polite"></div>
    <div class="row"><button class="btn ghost ctBack">◀ Indietro</button><button class="btn ctNext">Avanti ▶</button></div>`;
  const q = s => G.querySelector(s);
  let ri = 0, si = 0;
  const ml = `<span class="zt">${o.memLabel || 'Memoria'}</span>`;
  const draw = () => {
    const steps = runs[ri].steps, st = steps[si];
    q('.ctcode').innerHTML = LI.codeTrace.rows(runs[ri].code || o.code, (l, i, n) => `<div class="ln${i === st.ln ? ' cur' : ''}"><span class="no">${n}</span><span class="tx">${l}</span></div>`);
    q('.ctvars').innerHTML = o.mem ? ml + o.mem(st.v, st.hi) : `${ml}<br>${o.vars.map(n => `<div class="boxv l${st.hi === n ? ' ref' : ''}"><div class="bx">${st.v[n] === undefined ? '—' : LI.esc(String(st.v[n]))}</div><div class="nm">${n}</div></div>`).join('')}`;
    if (o.out !== false) q('.ctout .out').textContent = st.out;
    q('.ctdet').innerHTML = `<p class="howto" style="margin:0 0 6px">Passo ${si + 1} di ${steps.length}</p><p style="margin:0">${st.t}</p>`;
    q('.ctBack').disabled = si === 0; q('.ctNext').disabled = si === steps.length - 1;
    G.querySelectorAll('.ctruns .btn').forEach((b, i) => { b.classList.toggle('ghost', i !== ri); b.setAttribute('aria-pressed', i === ri); });
    if (si === steps.length - 1 && o.onEnd) o.onEnd(ri);
  };
  q('.ctNext').onclick = () => { si++; draw(); };
  q('.ctBack').onclick = () => { si--; draw(); };
  G.querySelectorAll('.ctruns .btn').forEach(b => { b.onclick = () => { ri = +b.dataset.r; si = 0; draw(); }; });
  draw();
};

/* Le righe di uno o più file: { file } diventa l'intestazione del file, e la numerazione riparte da 1.
   line(l, i, n) scrive una riga: l = la riga, i = la sua posizione nell'elenco, n = il suo numero nel file. */
LI.codeTrace.rows = (lines, line) => { let n = 0;
  return lines.map((l, i) => l && l.file ? (n = 0, `<div class="fname">${LI.esc(l.file)}</div>`) : line(l, i, ++n)).join(''); };

/* Un programma con alcune righe cliccabili, per le verifiche di LI.exploreCheck.
   lines: testo C semplice (una riga) oppure [id, testo] per una riga cliccabile, o { file } come in rows. Il testo passa da esc.
   Gli spazi all'inizio restano fuori dal pulsante, così il pulsante è grande solo quanto il codice. */
LI.codeTrace.pic = (lines, label) => `<div class="code fcode" role="group" aria-label="${label}">${LI.codeTrace.rows(lines, (l, i, n) => {
  const [id, txt] = Array.isArray(l) ? l : [null, l], sp = txt.match(/^ */)[0];
  const body = id ? `${sp}<button class="lnbtn part" data-p="${id}" tabindex="0">${LI.esc(txt.slice(sp.length))}</button>` : LI.esc(txt);
  return `<div class="ln"><span class="no">${n}</span><span class="tx">${body}</span></div>`;
})}</div>`;

LI.codeTrace.record = fn => {
  const steps = [], v = {}, o = { out: '' };
  fn((ln, t, hi) => steps.push({ ln, t, hi, v: { ...v }, out: o.out }), v, txt => { o.out += txt; });
  return steps;
};
})(typeof window !== 'undefined' ? window : globalThis);
