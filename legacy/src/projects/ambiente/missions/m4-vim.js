/* Missione 4 del laboratorio: vim quanto basta.
   1. Le tre modalità, una alla volta (come gli strati della Missione 1): ogni passo aggiunge una modalità
      allo schema, con la sua prova. Metafora dichiarata: la penna con il cappuccio, disegnata.
      Poi il riepilogo («la riga in basso ti dice dove sei») e la verifica a blocchi cliccando lo schema.
   2. Il simulatore di vim (stella m0-vim, dalla vecchia Missione 0 di C-Quest). */
(function (root) {
const LI = root.LI;

const MODE = { N: 'NORMALE', I: 'INSERIMENTO', C: 'RIGA DEI COMANDI' };
// Lo schema in due forme: orizzontale (schermi larghi) e verticale (telefono). Il CSS ne mostra una sola.
const svg = v => {
  const node = (id, x, y, title, sub) => `<g class="part" data-p="${id}" tabindex="0" role="button" aria-label="Modalità ${MODE[id]}">
    <rect x="${x}" y="${y}" width="170" height="86" rx="14" class="body"/><text x="${x + 85}" y="${y + 38}" class="lbl" text-anchor="middle">${title}</text>
    <text x="${x + 85}" y="${y + 65}" class="lbl sub" text-anchor="middle">${sub}</text></g>`;
  const m = v ? 'ahv' : 'ahh';
  const arrow = (d, lx, ly, t) => `<path d="${d}" class="marrow" marker-end="url(#${m})"/>` +
    t.split('|').map((x, k) => `<text x="${lx}" y="${ly + k * 22}" class="lbl key" text-anchor="middle">${x}</text>`).join('');
  const grp = (id, a) => `<g class="ar" data-for="${id}">${a}</g>`;
  const head = `<defs><marker id="${m}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" class="ahead"/></marker></defs>`;
  const nodes = (pI, pN, pC) => node('I', ...pI, 'INSERIMENTO', 'i tasti scrivono') + node('N', ...pN, 'NORMALE', 'i tasti sono comandi') + node('C', ...pC, 'COMANDI', 'scrivi un ordine: w, q');
  return v
    ? `<svg class="pcsvg modesvg vert" viewBox="0 0 360 560" role="group" aria-label="Le tre modalità di vim e i tasti per passare dall'una all'altra">${head}
   ${grp('I', arrow('M100 250 C 50 220, 50 140, 100 110', 40, 186, 'i') + arrow('M260 110 C 310 140, 310 220, 260 250', 322, 186, 'Esc'))}
   ${grp('C', arrow('M100 325 C 50 360, 50 430, 100 465', 40, 402, ':') + arrow('M260 465 C 310 430, 310 360, 260 325', 322, 390, 'Invio|o Esc'))}
   ${nodes([95, 20], [95, 237], [95, 454])}</svg>`
    : `<svg class="pcsvg modesvg horiz" viewBox="0 0 640 280" role="group" aria-label="Le tre modalità di vim e i tasti per passare dall'una all'altra">${head}
   ${grp('I', arrow('M235 110 C 210 60, 170 60, 150 92', 192, 52, 'i') + arrow('M150 184 C 170 236, 210 236, 235 170', 192, 252, 'Esc'))}
   ${grp('C', arrow('M405 110 C 430 60, 470 60, 490 92', 448, 52, ':') + arrow('M490 184 C 470 236, 430 236, 405 170', 448, 252, 'Invio o Esc'))}
   ${nodes([10, 95], [235, 95], [460, 95])}</svg>`;
};

const pen = m => `<svg class="pen" viewBox="0 0 220 70" role="img" aria-label="${m === 'I' ? 'Penna senza cappuccio: scrive' : 'Penna con il cappuccio: non scrive'}">
  <rect x="10" y="26" width="140" height="18" rx="5" class="pbody"/><polygon points="150,26 178,35 150,44" class="ptip"/>
  ${m === 'I' ? '<path d="M182 40 q8 -10 14 0 t14 0" class="pink"/><rect x="2" y="54" width="52" height="14" rx="4" class="pcap"/>' : '<rect x="136" y="21" width="52" height="28" rx="6" class="pcap"/>'}</svg>
  <p class="howto" style="margin:0">${m === 'I' ? 'Cappuccio tolto: i tasti <b>scrivono</b>.' : m === 'C' ? 'Cappuccio chiuso. In basso scrivi un <b>ordine</b> per vim.' : 'Cappuccio chiuso: i tasti <b>non scrivono</b>.'}</p>`;

// I passi: ogni passo aggiunge una modalità allo schema e chiede una prova. show = modalità visibili, keys = tasti.
const STEPS = [
 { show: ['N'], keys: ['w', 'q', 'Esc'],
   text: '<b>Passo 1 di 3 · NORMALE.</b> Quando apri vim sei qui. In questa modalità i tasti <b>non scrivono</b>: sono comandi. <b>Prova:</b> premi una lettera e guarda lo schermo.' },
 { show: ['N', 'I'], keys: ['i', 'w', 'q', 'Esc'],
   text: '<b>Passo 2 di 3 · INSERIMENTO.</b> Premi <code>i</code>: togli il cappuccio. Guarda la riga in basso: compare <code>-- INSERT --</code>. <b>Prova:</b> premi <code>i</code>, scrivi qualche lettera, poi premi <code>Esc</code> per rimettere il cappuccio.' },
 { show: ['N', 'I', 'C'], keys: ['i', 'w', 'q', ':', 'Esc', 'Invio'],
   text: '<b>Passo 3 di 3 · COMANDI.</b> Da NORMALE premi <code>:</code>. In basso compare <code>:</code>: lì scrivi un ordine. <code>w</code> vuol dire salva (<i>write</i>), <code>q</code> vuol dire esci (<i>quit</i>). <b>Prova:</b> scrivi <code>:wq</code> e premi Invio.' },
 { show: ['N', 'I', 'C'], keys: ['i', 'x', 'w', 'q', ':', 'Esc', 'Invio'],
   text: '<b>Le tre modalità.</b> Come fai a sapere dove sei? <b>Guarda la riga in basso</b> dello schermo:<ul style="margin:6px 0"><li>niente di speciale → <b>NORMALE</b></li><li><code>-- INSERT --</code> → <b>INSERIMENTO</b></li><li><code>:</code> e quello che scrivi → <b>COMANDI</b></li></ul>Se non sai dove sei, premi <code>Esc</code>: torni sempre in NORMALE. Puoi provare tutti i tasti, poi fai la verifica.' }];

const CHECKS = [
 { q: 'Hai appena aperto vim. <b>Clicca la modalità</b> in cui sei.', a: 'N',
   why: { I: 'vim non parte pronto a scrivere: per scrivere devi prima premere <code>i</code>.', C: 'La riga dei comandi si apre solo premendo <code>:</code>.' },
   ex: 'Un altro esempio: il tasto Bloc Maiusc. Gli stessi tasti fanno cose diverse se è acceso o spento. In vim, gli stessi tasti fanno cose diverse a seconda della modalità.',
   ok: 'Giusto: vim si apre sempre in NORMALE.' },
 { q: 'Nella riga in basso dello schermo leggi <code>-- INSERT --</code>. <b>Clicca la modalità</b> in cui sei.', a: 'I',
   why: { N: 'In NORMALE la riga in basso non dice niente di speciale.', C: 'Nella riga dei comandi, in basso, vedi i due punti <code>:</code> e quello che scrivi.' },
   ex: 'Un altro esempio: in auto, la lucina sul cruscotto ti dice se i fari sono accesi. La riga in basso di vim è la sua lucina: ti dice in che modalità sei.',
   ok: 'Giusto: <code>-- INSERT --</code> vuol dire INSERIMENTO.' },
 { q: 'Sei in INSERIMENTO e scrivi <code>:wq</code>. <b>Clicca dove sei dopo.</b>', a: 'I',
   why: { N: 'Per tornare in NORMALE serve <code>Esc</code>. Senza Esc, <code>:wq</code> finisce scritto nel testo.', C: 'In INSERIMENTO il tasto <code>:</code> scrive i due punti nel testo: non apre la riga dei comandi.' },
   ex: 'Un altro esempio: in un messaggio sul telefono, se scrivi la parola «invia» il messaggio non parte: la parola finisce nel testo. Per inviare devi premere il pulsante.',
   ok: 'Giusto: sei ancora in INSERIMENTO, e nel testo c\'è scritto «:wq». È l\'errore più comune: prima serve Esc.' },
 { q: 'Sei in NORMALE e premi <code>:</code>. <b>Clicca dove sei.</b>', a: 'C',
   why: { N: 'In NORMALE i tasti sono comandi: <code>:</code> ti porta da un\'altra parte.', I: 'Per scrivere nel testo serve <code>i</code>, non <code>:</code>.' },
   ex: 'Un altro esempio: nella calcolatrice, il tasto «=» non scrive un numero: dà un ordine.',
   ok: 'Giusto: <code>:</code> apre la riga dei comandi. Lì scrivi <code>wq</code> e premi Invio.' }];

LI.mission('ambiente', {
  id: 'm4', num: 4, nav: 'vim', title: 'vim: quanto basta',
  desc: 'Le tre modalità di vim, e come si scrive, si salva e si esce.',
  html: String.raw`
 <h1>Missione 4 · vim: quanto basta</h1>
 <div class="goals"><h3>Cosa imparerai</h3><ul>
  <li>Cos'è un <b>editor di testo</b>.</li>
  <li>Le tre <b>modalità</b> di vim: perché a volte i tasti non scrivono.</li>
  <li>Scrivere, <b>salvare</b> e <b>uscire</b>.</li></ul></div>

 <h2>Le tre modalità</h2>
 <p><b>vim</b> è un <b>editor di testo</b>: un programma per scrivere file, dentro il terminale. Lo apri con <code>vim note.txt</code>.</p>
 <p>vim ha tre <b>modalità</b>: gli stessi tasti fanno cose diverse a seconda della modalità in cui sei. È come una <b>penna con il cappuccio</b>: con il cappuccio chiuso non scrive. Le vediamo una alla volta.</p>
 <div id="g-modi"></div>

 <div class="card lock" data-until="amb-modi"><p style="margin:0">La parte successiva si apre quando finisci <b>Le tre modalità</b>, qui sopra.</p></div>
 <div data-after="amb-modi">
  <h2>Prova vim</h2>
  <p>Ora un vim simulato, con un file vero da completare. Se vim ti mette in difficoltà, esiste un editor più semplice: <code>nano</code>. In basso mostra sempre i tasti: Ctrl+O salva, Ctrl+X esce.</p>
  <div id="vimHost"></div>
 </div>

 <details class="deep" data-after="m0-vim"><summary>Approfondimenti</summary><div>
  <h4>Dalla dispensa</h4>
  <blockquote>«Salva il contenuto premendo la combinazione: Esc + :wq.»
   <cite>2cornot2c, <a href="https://github.com/TheBitPoets/2cornot2c#il-processo-di-compilazione">Il processo di compilazione</a></cite></blockquote>
  <p>Il «+» non vuol dire «insieme»: i tasti vanno uno dopo l'altro. Prima <code>Esc</code> (torni alla modalità normale), poi <code>:</code> (apri la riga dei comandi), poi <code>wq</code> (<i>write</i>, salva, e <i>quit</i>, esci), poi Invio. È la sequenza che hai provato qui sopra.</p></div></details>

 <div data-after="m0-vim" class="remember"><h3>Ricorda</h3><ul>
  <li>vim si apre in <b>NORMALE</b>: i tasti sono comandi, non scrivono.</li>
  <li><code>i</code> per scrivere, <code>Esc</code> per smettere.</li>
  <li><code>:wq</code> e Invio per salvare e uscire, <code>:q!</code> per uscire senza salvare.</li>
  <li>Se non sai dove sei: premi <code>Esc</code>. Torni sempre in NORMALE.</li></ul></div>
`,
  init() {
    const { $, esc, gameBox, give, hasStar } = LI;
    $('#g-modi').innerHTML = gameBox('amb-modi', 'm4', 'Le tre modalità', 'Una modalità alla volta. Premi i tasti sotto lo schermo, o sulla tastiera dopo aver cliccato lo schema.');
    const G = $('#g-modi .gb');
    G.innerHTML = `<div class="mwrap">${svg(false)}${svg(true)}</div>
     <div class="sim"><div>
       <div class="gccout vscreen" aria-live="polite"></div>
       <p class="howto vhint" hidden>↑ La <b>riga in basso</b> ti dice in che modalità sei.</p>
       <div class="row keys">${['i', 'x', 'w', 'q', ':', 'Esc', 'Invio'].map(k => `<button class="btn ghost mono" data-k="${k}">${k}</button>`).join('')}</div></div>
      <div><div class="vpen"></div><div class="detail vdet" aria-live="polite"></div>
       <div class="row"><button class="btn vnext" hidden>Avanti</button><button class="btn vgo" hidden>Ho capito: verifica</button></div></div></div>`;
    const S = G.querySelector('.mwrap'), det = G.querySelector('.vdet'), go = G.querySelector('.vgo'), nx = G.querySelector('.vnext');
    let mode = 'N', text = '', cmd = '', saved = '', open = true, phase = 'try', ci = 0, errs = 0;
    let step = hasStar('amb-modi') ? 3 : 0, proof = {};
    const cur = () => S.querySelectorAll('.part').forEach(g => g.classList.toggle('cur', open && phase === 'try' && g.dataset.p === mode));
    const draw = () => {
      const st = STEPS[step];
      S.querySelectorAll('.part').forEach(g => { g.style.display = st.show.includes(g.dataset.p) ? '' : 'none'; });
      S.querySelectorAll('.ar').forEach(g => { g.style.display = st.show.includes(g.dataset.for) ? '' : 'none'; });
      G.querySelectorAll('[data-k]').forEach(b => { b.hidden = !st.keys.includes(b.dataset.k); });
      G.querySelector('.vhint').hidden = step < 1;
      const status = mode === 'I' ? '<b>-- INSERT --</b>' : mode === 'C' ? esc(cmd) + '<span class="cu">&nbsp;</span>' : '<span class="dim">' + (text === saved ? '"note.txt"' : '"note.txt" (modificato)') + '</span>';
      G.querySelector('.vscreen').innerHTML = open
        ? `<span class="dim">note.txt</span>\n${esc(text)}${mode === 'I' ? '<span class="cu">&nbsp;</span>' : ''}\n\n<span class="vstatus">${status}</span>`
        : '<span class="dim">vim è chiuso: sei di nuovo nel terminale.</span>\n$ ';
      G.querySelector('.vpen').innerHTML = open ? pen(mode) : '';
      cur();
    };
    const say = h => { det.style.borderLeftColor = 'var(--cc)'; det.innerHTML = `<p style="margin:0 0 8px">${STEPS[step].text}</p>` + (h ? `<div class="note" style="margin:0">${h}</div>` : ''); };
    // La prova di ogni passo: quando è fatta, compare «Avanti».
    const proved = () => {
      const okStep = step === 0 ? proof.letter : step === 1 ? proof.typed && proof.back : step === 2 ? proof.wq : false;
      if (okStep) { nx.hidden = false; nx.textContent = step < 2 ? 'Avanti: la modalità successiva' : 'Avanti: il riepilogo'; }
      if (step === 3) go.hidden = false;
    };
    nx.onclick = () => { nx.hidden = true; step++; proof = {}; open = true; mode = 'N'; text = ''; cmd = ''; saved = ''; draw(); say(); proved(); };
    const key = k => {
      if (phase !== 'try') return;
      if (!open) { open = true; mode = 'N'; draw(); return say('Hai riaperto vim. Sei in <b>NORMALE</b>.'); }
      if (mode === 'N') {
        if (k === 'i') { mode = 'I'; say('<code>i</code>: sei in <b>INSERIMENTO</b>. Hai tolto il cappuccio: ora i tasti scrivono. In basso c\'è <code>-- INSERT --</code>.'); }
        else if (k === ':') { mode = 'C'; cmd = ':'; say('<code>:</code>: si apre la <b>riga dei comandi</b>, in basso. Scrivi un ordine e premi Invio.'); }
        else if (k === 'Esc') say('Sei già in NORMALE. <code>Esc</code> qui non cambia niente: per questo è sicuro premerlo quando non sai dove sei.');
        else if (k === 'Invio') say('In NORMALE Invio sposta solo il cursore.');
        else if (k === 'x') { text = text.slice(0, -1); say('In NORMALE <code>x</code> non scrive: è un comando, e <b>cancella</b> una lettera! Ecco perché in NORMALE bisogna fare attenzione.'); }
        else { proof.letter = 1; say(`Hai premuto <code>${k}</code>, ma sullo schermo non è comparso niente: in NORMALE la lettera è un comando, non viene scritta.` + (step === 0 ? ' <b>Prova fatta.</b>' : ' Per scrivere, prima premi <code>i</code>.')); }
      } else if (mode === 'I') {
        if (k === 'Esc') { mode = 'N'; if (proof.typed) proof.back = 1; say('<code>Esc</code>: sei tornato in <b>NORMALE</b>. Il cappuccio è chiuso, e in basso <code>-- INSERT --</code> è sparito.' + (step === 1 && proof.typed ? ' <b>Prova fatta.</b>' : '')); }
        else if (k === 'Invio') { text += '\n'; say('In INSERIMENTO Invio va a capo, come in ogni editor.'); }
        else { text += k; proof.typed = 1; say(`In INSERIMENTO ogni tasto scrive: hai scritto <code>${esc(k)}</code>.` + (k === ':' ? ' Anche i due punti finiscono nel testo! Per i comandi, prima <code>Esc</code>.' : ' Quando hai finito, <code>Esc</code>.')); }
      } else {
        if (k === 'Esc') { mode = 'N'; cmd = ''; say('<code>Esc</code>: hai annullato il comando. Sei in NORMALE.'); }
        else if (k === 'Invio') {
          const c = cmd; cmd = ''; mode = 'N';
          if (c === ':w') { saved = text; say('<code>:w</code> salva. Sei di nuovo in NORMALE.'); }
          else if (c === ':wq') { saved = text; open = false; proof.wq = 1; say('<code>:wq</code>: salvato e chiuso. Sei di nuovo nel terminale.' + (step === 2 ? ' <b>Prova fatta.</b>' : ' Premi un tasto per riaprire vim.')); }
          else if (c === ':q') { if (text !== saved) say('<code>E37: No write since last change</code>. vim non esce: ci sono modifiche non salvate. Usa <code>:wq</code> per salvare e uscire.'); else { open = false; say('<code>:q</code>: uscito. Premi un tasto per riaprire vim.'); } }
          else say(`<code>${esc(c)}</code> non è un comando di vim. Sei di nuovo in NORMALE. Prova <code>:wq</code>.`);
        } else { cmd += k; say(`Nella riga dei comandi stai scrivendo <code>${esc(cmd)}</code>. Quando hai finito, Invio.`); }
      }
      draw(); proved();
    };
    G.querySelectorAll('[data-k]').forEach(b => { b.onclick = () => key(b.dataset.k); });
    const KEYS = { Escape: 'Esc', Enter: 'Invio', i: 'i', x: 'x', w: 'w', q: 'q', ':': ':' };
    G.querySelector('.mwrap').addEventListener('keydown', e => { if (phase === 'try' && KEYS[e.key] && e.target.tagName !== 'BUTTON') { e.preventDefault(); const k = KEYS[e.key]; if (STEPS[step].keys.includes(k)) key(k); } });

    const V = LI.checkSteps(det, { total: CHECKS.length, question: i => `<p>${CHECKS[i].q}</p>` });
    const ask = () => { det.style.borderLeftColor = 'var(--star)'; V.start(); };
    LI.pcSvg.wire(G.querySelector('.mwrap'), id => {
      if (phase !== 'check') return;
      const c = CHECKS[ci];
      if (id === c.a) {
        LI.pcSvg.mark(S, id); ci++; errs = 0;
        if (ci < CHECKS.length) return V.right(c.ok);
        phase = 'try'; give('amb-modi'); LI.pcSvg.mark(S, null); draw();
        V.right(c.ok); V.done(`<p><b>Hai capito le modalità.</b> Sotto si è aperto il simulatore di vim.</p>`); return;
      }
      errs++; LI.pcSvg.mark(S, id);
      if (errs === 1) return V.wrong(`<b>${MODE[id]}</b>: non ancora. ${c.why[id] || ''}<br>${c.ex}`);
      LI.pcSvg.mark(S, c.a);
      V.wrong(`<b>${MODE[id]}</b>: no. ${c.why[id] || ''}<br>Nello schema ora è evidenziata la risposta giusta, <b>${MODE[c.a]}</b>. Cliccala tu.`);
    });
    go.onclick = () => { phase = 'check'; ci = 0; errs = 0; go.hidden = true; cur(); ask(); [...S.querySelectorAll('.part')].find(g => g.getBoundingClientRect().width).focus(); };
    draw(); say(); proved();

    LI.vim($('#vimHost'), { mission: 'm4', star: 'm0-vim', file: 'note.txt',
      lines: ['Cose da ricordare', '', 'Il terminale scrive $ quando è pronto.'], row: 1,
      target: { re: /laboratori.*\/lab/i, text: 'I laboratori sono nella cartella /lab' },
      start: 'Il file <code>note.txt</code> non è completo: manca una riga. Clicca sullo schermo nero e segui i compiti.' });
  },
});
})(typeof window !== 'undefined' ? window : globalThis);
