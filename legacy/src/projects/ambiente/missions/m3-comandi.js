/* Missione 3 del laboratorio: com'è fatto un comando.
   1. Un comando è una frase (metafora dichiarata): si cliccano le parole di ls -l /lab e cp, poi la verifica
      chiede di trovare le parti in comandi NUOVI (regola 10). Al primo errore: perché, più un esempio
      diverso (l'ordinazione al bar); al secondo: la parola giusta viene evidenziata.
   2. Come legge il terminale: mentre scrivi, il disegno mostra le parole che il terminale vede (spazi, maiuscole).
   Le stelle amb-parts e amb-cmd tengono il loro id. */
(function (root) {
const LI = root.LI;

const ROLE = {
  prog: { name: 'programma', frase: 'il <b>verbo</b>, cioè cosa fare', how: 'È la prima parola.' },
  opt: { name: 'opzione', frase: 'il <b>come</b>, cioè il modo di farlo', how: 'Comincia con il trattino <code>-</code>.' },
  arg: { name: 'argomento', frase: 'il <b>su cosa</b>, di solito un file o una cartella', how: 'Non è la prima parola e non comincia con <code>-</code>.' } };
// Articoli: «il programma», «un'opzione», «un argomento» (opzioni e argomenti possono essere più d'uno).
const IND = { prog: 'il ', opt: 'un\'', arg: 'un ' };
const roleOf = (w, i) => i === 0 ? 'prog' : w.startsWith('-') ? 'opt' : 'arg';
const KNOWN = new Set(['ls', 'cd', 'cat', 'cp', 'mv', 'rm', 'mkdir', 'rmdir', 'touch', 'pwd', 'vim', 'nano', 'clear']);
// Comandi della spiegazione (con le frasi di LI.commands) e comandi NUOVI per la verifica.
const LEARN = ['lsl', 'cp'];
const CHECKS = [
 { cmd: 'cat ricetta.txt', want: 'prog' },
 { cmd: 'ls -l /musica', want: 'opt' },
 { cmd: 'mkdir foto', want: 'arg' },
 { cmd: 'ls -L /musica', want: 'opt' },
 { cmd: 'cd ../giochi', want: 'arg' }];
const BAR = 'Un altro esempio: al bar dici «Caffè, macchiato, per me». Prima <b>cosa</b> vuoi, poi <b>come</b>, poi <b>per chi</b>. Un comando segue lo stesso ordine: programma, opzioni, argomenti.';

const tiles = (words, o = {}) => `<div class="cmdA"><span class="dl">$</span>${words.map((w, i) => {
  const r = roleOf(w, i), show = o.show && o.show(i);
  return `<button class="tk${show ? ' k-' + r : ''}${o.sel === i ? ' sel' : ''}" data-i="${i}"><code>${LI.esc(w)}</code><small>${show ? ROLE[r].name : '?'}</small></button>`;
}).join('')}</div>`;

LI.mission('ambiente', {
  id: 'm3', num: 3, nav: 'Comandi', title: 'Com\'è fatto un comando',
  desc: 'Un comando è una frase: programma, opzioni, argomenti. E come il terminale legge le parole.',
  html: String.raw`
 <h1>Missione 3 · Com'è fatto un comando</h1>
 <div class="goals"><h3>Cosa imparerai</h3><ul>
  <li>Le tre parti di un comando: <b>programma</b>, <b>opzioni</b>, <b>argomenti</b>.</li>
  <li>Come il terminale divide le parole: perché contano gli <b>spazi</b> e le <b>maiuscole</b>.</li></ul></div>

 <h2>Un comando è una frase</h2>
 <p>Un comando è come una frase: c'è il <b>verbo</b> (cosa fare), il <b>come</b> e il <b>su cosa</b>. Clicca ogni parola.</p>
 <div id="g-frase"></div>

 <div class="card lock" data-until="amb-parts"><p style="margin:0">La parte successiva si apre quando finisci <b>Un comando è una frase</b>, qui sopra.</p></div>
 <div data-after="amb-parts">
  <h2>Come legge il terminale</h2>
  <p>Il terminale divide quello che scrivi in parole, usando gli <b>spazi</b>. Scrivi qui sotto: mentre scrivi, vedi le parole che legge il terminale. Premi Invio per mandare il comando.</p>
  <div id="g-legge"></div>
 </div>

 <details class="deep" data-after="amb-cmd"><summary>Approfondimenti</summary><div>
  <h4>Gli stessi pezzi nei comandi della dispensa</h4>
  <p>La dispensa elenca anche i comandi per gestire la macchina virtuale dal PC, per chi non usa il menu «Ambiente 2cornot2c». Hanno la stessa forma: <code>vagrant up</code> (avvia), <code>vagrant ssh</code> (apre un terminale nella macchina virtuale), <code>vagrant halt</code> (spegne). Il programma è <code>vagrant</code>; la seconda parola è un argomento che dice cosa fare.</p>
  <p>Dispensa: <a href="https://github.com/TheBitPoets/2cornot2c#virtualbox-su-windows">VirtualBox su Windows</a>.</p></div></details>

 <div data-after="amb-cmd" class="remember"><h3>Ricorda</h3><ul>
  <li>Prima parola = <b>programma</b>. Parole con <code>-</code> = <b>opzioni</b>. Le altre = <b>argomenti</b> (file, cartelle).</li>
  <li>Gli <b>spazi</b> separano le parole: senza spazio, due parole diventano una sola.</li>
  <li><b>Maiuscole e minuscole</b> sono diverse: <code>ls</code> e <code>LS</code> non sono la stessa cosa.</li>
  <li>Queste regole valgono per <b>tutti</b> i comandi, anche quelli dei prossimi percorsi.</li></ul></div>
`,
  init() {
    const { $, esc, gameBox, give, hasStar } = LI;

    /* ---- 1. Un comando è una frase ---- */
    $('#g-frase').innerHTML = gameBox('amb-parts', 'm3', 'Un comando è una frase', 'Clicca ogni parola dei due comandi. Poi fai la verifica.');
    const F = $('#g-frase .gb');
    F.innerHTML = '<div class="fcmd"></div><div class="detail fdet" aria-live="polite"></div><div class="row"><button class="btn" id="fNext" hidden>Avanti</button></div>';
    const fdet = F.querySelector('.fdet'), fnext = F.querySelector('#fNext');
    let li = 0, seen = new Set(), mode = 'learn', ci = 0, errs = 0, sel = null;
    const drawLearn = () => {
      const c = LI.commands[LEARN[li]], words = c.t.map(x => x[0]);
      F.querySelector('.fcmd').innerHTML = `<p class="howto" style="margin:0">Comando ${li + 1} di ${LEARN.length}</p>` + tiles(words, { show: i => seen.has(i), sel });
      F.querySelectorAll('.tk').forEach(b => { b.onclick = () => {
        const i = +b.dataset.i, r = roleOf(words[i], i); seen.add(i); sel = i; drawLearn();
        fdet.style.borderLeftColor = 'var(--cc)';
        fdet.innerHTML = `<p style="margin:0 0 6px"><code>${esc(words[i])}</code> è ${IND[r]}<b>${ROLE[r].name}</b>: ${ROLE[r].frase}. ${ROLE[r].how}</p><p style="margin:0">${c.t[i][2]}</p>`;
        if (seen.size === words.length) { fnext.hidden = false; fnext.textContent = li < LEARN.length - 1 ? 'Avanti: un altro comando' : 'Ho capito: verifica'; }
      }; });
    };
    // Verifiche a blocchi: ogni blocco ha il suo comando nuovo. Quello fatto resta verde, con la parola trovata.
    const V = LI.checkSteps(fdet, { total: CHECKS.length, question: k => {
      const c = CHECKS[k];
      return `<p>Un comando nuovo. <b>Clicca ${IND[c.want]}${ROLE[c.want].name}.</b></p>` + tiles(c.cmd.split(' '));
    } });
    const wire = () => fdet.querySelectorAll('.cstep.now .tk').forEach(b => { b.onclick = () => answer(+b.dataset.i); });
    const mark = j => fdet.querySelectorAll('.cstep.now .tk').forEach(b => b.classList.toggle('sel', +b.dataset.i === j));
    const startCheck = () => {
      mode = 'check'; ci = 0; errs = 0;
      F.querySelector('.fcmd').innerHTML = '';
      fdet.style.borderLeftColor = 'var(--star)'; V.start(); wire(); fdet.querySelector('.cstep.now .tk').focus();
    };
    const answer = i => {
      const c = CHECKS[ci], words = c.cmd.split(' '), r = roleOf(words[i], i);
      if (r === c.want) {
        // Il blocco fatto si ferma: le parole mostrano il loro ruolo e non si cliccano più.
        const b = fdet.querySelector('.cstep.now');
        b.querySelector('.cmdA').outerHTML = tiles(words, { show: () => true, sel: i });
        b.querySelectorAll('.tk').forEach(x => { x.disabled = true; });
        ci++; errs = 0;
        const last = V.right(`Giusto: <code>${esc(words[i])}</code> è ${IND[r]}${ROLE[r].name}. ${ROLE[r].how}`);
        if (!last) return wire();
        mode = 'done'; give('amb-parts');
        V.done('<p><b>Sai trovare le parti di un comando, anche di uno che non hai mai visto.</b> Sotto si è aperta la parte successiva.</p>');
        return;
      }
      errs++;
      const why = `<code>${esc(words[i])}</code> è ${IND[r]}${ROLE[r].name}. ${ROLE[r].how}`;
      if (errs === 1) { mark(i); return V.wrong(`Non ancora. ${why}<br>${BAR}`); }
      mark(words.findIndex((w, j) => roleOf(w, j) === c.want));
      V.wrong(`${why}<br>La parola giusta ora è evidenziata. Cliccala tu.`);
    };
    fnext.onclick = () => {
      fnext.hidden = true; sel = null;
      if (mode === 'learn' && li < LEARN.length - 1) { li++; seen = new Set(); fdet.innerHTML = '<p style="margin:0">Un altro comando, con <b>due</b> argomenti. Clicca ogni parola.</p>'; return drawLearn(); }
      startCheck();
    };
    fdet.innerHTML = '<p style="margin:0">Comincia dalla prima parola.</p>';
    drawLearn();
    if (hasStar('amb-parts')) { fnext.hidden = false; fnext.textContent = 'Rifai la verifica'; fnext.onclick = () => { fnext.hidden = true; startCheck(); }; }

    /* ---- 2. Come legge il terminale ---- */
    $('#g-legge').innerHTML = gameBox('amb-cmd', 'm3', 'Come legge il terminale', 'Scrivi nel riquadro nero. Le parole compaiono sotto mentre scrivi. Premi Invio per mandare.');
    const L = $('#g-legge .gb');
    L.innerHTML = `<div class="sim"><div>
       <label class="mline gccout">$ <input id="lIn" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Scrivi un comando e premi Invio"></label>
       <div class="lwords" aria-live="polite"></div></div>
      <div class="mem"><h4>Compiti</h4><ul class="tasks ltasks"></ul></div></div><div class="note lnote" aria-live="polite"></div>`;
    const inp = L.querySelector('#lIn'), words = () => inp.value.split(/\s+/).filter(Boolean);
    const TASKS = [
      { id: 'tre', text: 'Scrivi un comando con <b>tre parole</b>: programma, opzione, argomento. Per esempio: elenca con i dettagli la cartella <code>/musica</code>.',
        ok: w => w.length === 3 && KNOWN.has(w[0]) && w[1].startsWith('-') && !w[2].startsWith('-') },
      { id: 'spazio', text: 'Ora scrivi <code>ls-l /musica</code>, senza lo spazio dopo <code>ls</code>. Quante parole legge il terminale?', ok: w => w[0] === 'ls-l' },
      { id: 'maiusc', text: 'Scrivi <code>LS</code>, in maiuscolo.', ok: w => w.length === 1 && w[0] === 'LS' },
      { id: 'vero', text: 'Nella macchina vera: scrivi il comando per elencare con i dettagli la cartella dei <b>laboratori</b>.', ok: w => w.join(' ') === 'ls -l /lab' }];
    const done = {}; let verr = 0;
    const drawTasks = () => { L.querySelector('.ltasks').innerHTML = TASKS.map(t => `<li class="${done[t.id] ? 'ok' : ''}"><span class="ck">${done[t.id] ? '✓' : ''}</span><span class="tx">${t.text}</span></li>`).join(''); };
    const drawWords = () => {
      const w = words();
      L.querySelector('.lwords').innerHTML = w.length
        ? `<p class="howto" style="margin:8px 0 0">Il terminale legge <b>${w.length} ${w.length === 1 ? 'parola' : 'parole'}</b>:</p>` + tiles(w, { show: () => true }).replace(/<button/g, '<span').replace(/<\/button>/g, '</span>')
          + (KNOWN.has(w[0]) ? '' : `<p class="howto">Un programma che si chiama <code>${esc(w[0])}</code> non esiste.</p>`)
        : '<p class="howto" style="margin:8px 0 0">Ancora niente: scrivi qualcosa.</p>';
    };
    const note = h => { L.querySelector('.lnote').innerHTML = h; };
    inp.addEventListener('input', drawWords);
    inp.addEventListener('keydown', e => {
      if (e.key !== 'Enter') return;
      const w = words(); if (!w.length) return note('Il terminale aspetta un comando: scrivi qualcosa, poi Invio.');
      let h;
      if (!KNOWN.has(w[0])) {
        h = `<code>${esc(w[0])}: command not found</code>. Il terminale cerca un programma che si chiama proprio <code>${esc(w[0])}</code>, e non lo trova.`;
        if (KNOWN.has(w[0].toLowerCase())) h += ' Maiuscole e minuscole sono diverse: il programma si chiama <code>' + esc(w[0].toLowerCase()) + '</code>.';
        else if (w[0].includes('-') && KNOWN.has(w[0].split('-')[0])) h += ` Manca uno spazio: <code>${esc(w[0].split('-')[0])}</code> e <code>-${esc(w[0].split('-').slice(1).join('-'))}</code> sono diventati una parola sola.`;
      } else h = `Il terminale avvia il programma <code>${esc(w[0])}</code>` + (w.length > 1 ? ` e gli passa ${w.length - 1 === 1 ? 'la parola' : 'le parole'} ${w.slice(1).map(x => `<code>${esc(x)}</code>`).join(', ')}.` : ', senza altre parole.');
      const t = TASKS.find(x => !done[x.id] && x.ok(w));
      if (t) { done[t.id] = 1; h += ' <b>Compito fatto.</b>'; }
      else if (!done.vero && w[0] === 'ls' && w[1] === '-l' && w[2] && w[2] !== '/lab' && done.tre) {
        verr++;
        h += verr === 1 ? ' <code>' + esc(w[2]) + '</code> non è la cartella dei laboratori della macchina vera. Un altro esempio: in ogni scuola c\'è la segreteria, ma ogni scuola la mette in un posto diverso. La cartella dei laboratori la trovi nella <a href="#m1">Missione 1</a>.'
          : ' La cartella dei laboratori è <code>/lab</code>: scrivi <code>ls -l /lab</code>.';
      }
      note(h); inp.value = ''; drawWords(); drawTasks();
      if (TASKS.every(x => done[x.id]) && !hasStar('amb-cmd')) { give('amb-cmd'); note(h + '<br><b>Hai visto come il terminale legge le parole.</b> Sotto trovi il riassunto.'); }
    });
    drawTasks(); drawWords();
  },
});
})(typeof window !== 'undefined' ? window : globalThis);
