/* Missione 1 del laboratorio: il computer del corso (VM Vagrant + VirtualBox su Windows, come nella dispensa).
   Poche parole, tre disegni da usare: gli strati (con il viaggio di un comando), il menu «Ambiente 2cornot2c»,
   dove finiscono i file. Una sola metafora dichiarata per tutta la missione: l'auto e il simulatore di guida.
   Le stelle si prendono usando i disegni, non rispondendo a domande. */
(function (root) {
const LI = root.LI;

/* Gli strati, dall'alto (quello che tocchi tu) al basso (il ferro). k: u = tu, v = virtuale, r = reale.
   Si costruiscono dal basso, uno per volta: si parte da quello che si può toccare.
   what = la frase della costruzione (spiega la parola la prima volta che compare). */
const LAYERS = [
 {id:'cmd',k:'u',name:'Il comando',sub:'per esempio ls',what:'Un ordine scritto nel terminale si chiama <b>comando</b>. Per esempio <code>ls</code> vuol dire: «dimmi quali file ci sono qui». Lo mandi premendo Invio.',like:'la manovra che fai: «gira a destra».'},
 {id:'term',k:'v',name:'Il terminale',sub:'la finestra con il $',what:'Dentro Ubuntu apri il <b>terminale</b>: una finestra dove dai ordini al computer scrivendo, invece di cliccare. Lo vedrai bene nella Missione 2.',like:'il volante: da qui dai gli ordini.'},
 {id:'ubu',k:'v',name:'Ubuntu',sub:'sistema operativo',what:'Anche la macchina virtuale ha il suo sistema operativo: <b>Ubuntu</b>, una versione di Linux. Fa partire i programmi dentro la macchina virtuale.',like:'la centralina dell\'auto del simulatore.'},
 {id:'vm',k:'v',name:'La macchina virtuale',sub:'computer simulato',what:'VirtualBox simula un computer intero, con processore, memoria e disco: la <b>macchina virtuale</b>. La vedi dentro una finestra di Windows. È fatta di programma: non la puoi toccare.',like:'l\'auto che vedi nel simulatore di guida. Sembra vera, ma non ha ruote.'},
 {id:'vbox',k:'r',name:'VirtualBox',sub:'un programma di Windows',what:'Su Windows gira un programma speciale: <b>VirtualBox</b>. Il suo lavoro è simulare un altro computer.',like:'il simulatore di guida: un programma che finge di essere un\'auto.'},
 {id:'win',k:'r',name:'Windows',sub:'sistema operativo',what:'Sul PC gira <b>Windows</b>: il <b>sistema operativo</b>. È il programma principale: fa partire tutti gli altri programmi.',like:'la centralina di un\'auto vera.'},
 {id:'pc',k:'r',name:'Il PC',sub:'processore, memoria, disco',what:'Questo è il tuo <b>PC</b>: il computer vero, quello che puoi toccare. Dentro c\'è il <b>disco</b>, dove i file restano anche a computer spento.',like:'il motore e il telaio di un\'auto: la parte fisica.'}];
// Il viaggio del comando ls: giù fino al disco vero, poi la risposta risale.
const TRIP = [
 ['cmd','Hai scritto <code>ls</code> e premuto Invio. Vuoi sapere quali file ci sono nella cartella.'],
 ['term','Il terminale legge la riga e la passa a Ubuntu.'],
 ['ubu','Ubuntu avvia il programma <code>ls</code>. Per sapere quali file ci sono, deve leggere il disco.'],
 ['vm','Ubuntu chiede i dati al disco della macchina virtuale. Ma quel disco è simulato…'],
 ['vbox','…quindi la richiesta arriva a VirtualBox. Il disco simulato, per VirtualBox, è <b>un solo file grande</b> sul disco del PC.'],
 ['win','VirtualBox chiede a Windows di leggere quel file.'],
 ['pc','Il disco vero del PC legge i dati.'],
 ['term','La risposta risale tutti gli strati, al contrario, e compare nel terminale qui sotto: i nomi dei file. Tutto questo in una frazione di secondo.']];

/* Verifiche: si risponde cliccando sul disegno. Al primo errore: perché quella scelta non va,
   più un esempio DIVERSO da quello della teoria (per generalizzare). Al secondo: si mostra la risposta. */
const CHECKS = [
 {q:'Un altro comando: apri un file con vim e lo salvi. <b>Clicca lo strato</b> dove il file viene scritto davvero.', a:'pc',
  why:{cmd:'Il comando è solo l\'ordine che hai dato.',term:'Il terminale mostra le righe, ma non conserva i file.',ubu:'Ubuntu chiede di scrivere il file, ma non lo conserva da solo.',vm:'La macchina virtuale ha un disco, ma è simulato: passa la richiesta più in basso.',vbox:'VirtualBox riceve la richiesta e la passa a Windows.',win:'Windows dà l\'ordine di scrivere, ma non è lui che conserva i dati.'},
  ex:'Un altro esempio: in un videogioco di corse, quando salvi la partita, l\'auto del gioco non ha un cassetto. Il salvataggio finisce nella memoria della console vera.',
  ok:'Giusto: alla fine tutto arriva al disco vero, nel PC.'},
 {q:'<b>Clicca lo strato</b> che avvia il programma <code>ls</code>.', a:'ubu',
  why:{cmd:'Il comando è la richiesta, non chi la esegue.',term:'Il terminale passa la riga a chi avvia i programmi.',vm:'La macchina virtuale è il computer simulato: serve un sistema operativo che lo usi.',vbox:'VirtualBox simula il computer, ma non avvia i programmi di Ubuntu.',win:'Windows avvia i programmi del PC, come VirtualBox. Ma <code>ls</code> sta dentro la macchina virtuale.',pc:'Il PC esegue le istruzioni, ma non decide quale programma avviare.'},
  ex:'Un altro esempio: sul telefono tocchi l\'icona di un\'app, ma ad avviarla è il sistema del telefono (Android o iOS). Nella macchina virtuale questo ruolo ce l\'ha Ubuntu.',
  ok:'Giusto: dentro la macchina virtuale è Ubuntu che avvia i programmi.'}];

const MENU = ['Avvia l\'ambiente','Installa, completa o ripara','Aggiorna l\'ambiente','Disinstalla l\'ambiente','Ripristina il PC - elimina anche la VM','Esci'];

LI.mission('ambiente', {
  id: 'm1', num: 1, nav: 'Il computer', title: 'Il computer del corso',
  desc: 'Il PC e la macchina virtuale, come avviare l\'ambiente, dove restano i tuoi file.',
  html: String.raw`
 <h1>Missione 1 · Il computer del corso</h1>
 <div class="goals"><h3>Cosa imparerai</h3><ul>
  <li>Com'è fatto il computer del corso: un computer <b>dentro</b> il tuo PC.</li>
  <li>Come si <b>avvia</b>, senza paura di rompere niente.</li>
  <li>Dove salvare i file perché <b>non si perdano</b>.</li></ul></div>

 <h2>Un computer dentro il computer</h2>
 <p>Il computer che userai nel corso è fatto a <b>strati</b>, uno sopra l'altro. Lo costruiamo insieme, un pezzo alla volta. Si parte dal basso: da quello che puoi toccare.</p>
 <div id="g-strati"></div>

 <div class="card lock" data-until="amb-strati"><p style="margin:0">La parte successiva si apre quando finisci <b>Gli strati</b>, qui sopra.</p></div>
 <div data-after="amb-strati">
 <h2>Accendere l'ambiente</h2>
 <p>Si accende dal collegamento <b>«Ambiente 2cornot2c»</b> sul desktop di Windows. Si apre un menu fatto solo di testo: niente mouse, solo frecce, Invio ed Esc. Prova qui.</p>
 <div id="g-menu"></div>
 <div class="card lock" data-until="amb-menu"><p style="margin:0">La parte successiva si apre quando finisci <b>il menu</b>, qui sopra.</p></div>
 </div>

 <div data-after="amb-menu">
 <h2>Dove finiscono i tuoi file</h2>
 <p>Alcune cartelle della macchina virtuale sono <b>condivise</b> con il PC: <code>/lab</code> e <code>/lab2</code>. Le altre stanno solo dentro la macchina virtuale. Prova a salvare dei file e a cancellare la macchina virtuale.</p>
 <div id="g-file"></div>
 </div>

 <div data-after="amb-file">
 <details class="deep"><summary>Approfondimenti</summary><div>
  <h4>Dalla dispensa</h4>
  <blockquote>«La macchina virtuale usa Ubuntu 24.04 e contiene già compilatore, debugger e interfaccia grafica.»
   <cite>2cornot2c, <a href="https://github.com/TheBitPoets/2cornot2c#introduzione">Introduzione</a></cite></blockquote>
  <p>Il compilatore è gcc (<a href="?progetto=c-base#m0">C-Quest</a>). Il debugger è un programma che fa avanzare un programma una riga alla volta: lo vedrai più avanti.</p>
  <blockquote>«i file salvati lì restano anche sul computer reale.»
   <cite>2cornot2c, <a href="https://github.com/TheBitPoets/2cornot2c#cartelle-condivise">Cartelle condivise</a></cite></blockquote>
  <p>«Lì» sono <code>/lab</code> e <code>/lab2</code>: è quello che hai provato con «Dove finiscono i tuoi file».</p>
  <h4>Per chi conosce la simulazione numerica</h4>
  <p>Una simulazione numerica gira su un computer vero e descrive un sistema che non c'è. Una macchina virtuale è simile, con una differenza importante: le istruzioni dei programmi della macchina virtuale le esegue <b>davvero</b> il processore del PC. VirtualBox non le simula una per una. Le separa dal resto e simula solo il contorno: dischi, schermo, rete.</p>
  <p>Per questo una macchina virtuale è veloce quasi come un PC vero. E per questo il suo disco è <b>un file</b> sul disco del PC: se cancelli quel file, cancelli il disco della macchina virtuale, con tutto quello che c'era dentro.</p>
  <p>Dispensa: <a href="https://github.com/TheBitPoets/2cornot2c">Introduzione e Installare l'ambiente di sviluppo</a>.</p></div></details>

 <div class="remember"><h3>Ricorda</h3><ul>
  <li>La macchina virtuale è un computer simulato, con Ubuntu, dentro il PC con Windows.</li>
  <li>Si accende con «Ambiente 2cornot2c» → <b>Avvia l'ambiente</b>. Per annullare: <code>n</code> o <code>Esc</code>.</li>
  <li>I file importanti vanno in <code>/lab</code> o <code>/lab2</code>: restano anche sul PC.</li></ul></div>
 </div>
`,
  init() {
    const { $, esc, gameBox, give, hasStar } = LI;

    /* ---- 1. Gli strati ---- */
    $('#g-strati').innerHTML = gameBox('amb-strati', 'm1', 'Gli strati', 'Premi «Avanti» per aggiungere uno strato alla volta.');
    const S = $('#g-strati .gb');
    const btn = l => `<button class="layer ${l.k}" data-l="${l.id}"><span><b>${l.name}</b><small>${l.sub}</small></span><span class="here" aria-hidden="true"></span></button>`;
    S.innerHTML = `<div class="sim"><div class="stack">
       <div class="vmframe"><span class="fl">dentro la finestra di VirtualBox</span>${LAYERS.slice(0, 4).map(btn).join('')}</div>
       ${LAYERS.slice(4).map(btn).join('')}</div>
      <div><div class="detail ldet" aria-live="polite"></div>
       <div class="row"><button class="btn ghost" id="bPrev">Indietro</button><button class="btn" id="bNext">Avanti</button>
        <button class="btn" id="tripNext" hidden>Avanti</button></div>
       <div class="gccout mterm" id="tripGo" hidden><span class="mout"></span><label class="mline">$ <input id="mIn" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Terminale: scrivi un comando e premi Invio"></label></div></div></div>`;
    const det = S.querySelector('.ldet'), SB = id => S.querySelector(id);
    const colorOf = l => `var(--${l.k === 'u' ? 'star' : l.k === 'v' ? 'loc' : 'cc'})`;
    const mark = (id, txt) => S.querySelectorAll('.layer').forEach(b => {
      const on = b.dataset.l === id; b.classList.toggle('sel', on); b.querySelector('.here').textContent = on && txt ? txt : '';
    });
    const showLayer = id => {
      const l = LAYERS.find(x => x.id === id); mark(id);
      det.style.borderLeftColor = colorOf(l);
      det.innerHTML = `<h3 style="margin-top:0">${l.name}</h3><p>${l.what}</p><p><b>È come</b> ${l.like}</p>` +
        (id === 'pc' ? `<div style="max-width:280px">${LI.pcSvg.outside()}</div><p class="howto">Cosa c'è dentro il PC? Lo vedi nel percorso <a href="?progetto=computer#m1">Prima di sedersi</a>.</p>` : '');
    };
    // 1) Costruzione: built = quanti strati si vedono, dal basso. Chi ha già la stella vede tutto.
    let built = hasStar('amb-strati') ? LAYERS.length : 1;
    const BUILT_MSG = '<h3 style="margin-top:0">Ecco il computer del corso</h3><p>Tu lavori in alto, nel terminale. I file restano in basso, nel disco del PC.</p><p>Ora prova tu. Nel terminale qui sotto scrivi <code>ls</code> e premi Invio. Poi segui il viaggio del comando attraverso gli strati, un passo alla volta.</p>';
    const build = () => {
      const from = LAYERS.length - built;
      S.querySelectorAll('.layer').forEach((b, i) => { b.hidden = i < from; });
      S.querySelector('.vmframe').hidden = from > 3;
      const done = built === LAYERS.length && mode !== 'build';
      SB('#bPrev').hidden = SB('#bNext').hidden = done; SB('#tripGo').hidden = !done;
      SB('#bPrev').disabled = built === 1;
      if (done) { mark(null); det.style.borderLeftColor = 'var(--star)'; det.innerHTML = BUILT_MSG; return; }
      const l = LAYERS[from]; showLayer(l.id);
      det.insertAdjacentHTML('afterbegin', `<p class="howto" style="margin:0 0 6px">Strato ${built} di ${LAYERS.length}</p>`);
    };
    let mode = built === LAYERS.length ? 'free' : 'build', trip = -1, ci = 0, errs = 0;
    SB('#bNext').onclick = () => { if (built < LAYERS.length) built++; else mode = 'free'; build(); if (mode === 'free') SB('#mIn').focus(); };
    SB('#bPrev').onclick = () => { if (built > 1) built--; build(); };

    // 3) Verifiche: si clicca lo strato giusto.
    const nameOf = id => LAYERS.find(x => x.id === id).name;
    const V = LI.checkSteps(det, { total: CHECKS.length, question: i => `<p>${CHECKS[i].q}</p>` });
    const ask = () => { det.style.borderLeftColor = 'var(--star)'; V.start(); };
    const answer = id => {
      const c = CHECKS[ci];
      if (id === c.a) {
        mark(id, '✓'); ci++; errs = 0;
        if (ci < CHECKS.length) return V.right(c.ok);
        mode = 'free'; give('amb-strati'); SB('#tripGo').hidden = false; SB('#mIn').disabled = false;
        V.right(c.ok); V.done(`<p><b>Hai capito gli strati.</b> Sotto si è aperta la parte successiva: come si accende l'ambiente.</p>`);
        return;
      }
      errs++; mark(id, '✗');
      if (errs === 1) return V.wrong(`<b>${nameOf(id)}</b>: non ancora. ${c.why[id] || ''}<br>${c.ex}`);
      mark(c.a, '← qui');
      V.wrong(`<b>${nameOf(id)}</b>: no. ${c.why[id] || ''}<br>Nel disegno ora è segnata la risposta giusta: <b>${nameOf(c.a)}</b>. Clicca tu quello strato.`);
    };
    // Sul telefono la spiegazione sta sotto la pila: se non si vede, ci si porta lì.
    const seeDet = () => { const r = det.getBoundingClientRect(); if (r.top > innerHeight - 80 || r.bottom < 0) det.scrollIntoView({ block: 'nearest' }); };
    S.querySelectorAll('.layer').forEach(b => b.onclick = () => {
      if (mode === 'check') answer(b.dataset.l);
      else if (mode === 'free' || mode === 'trip') { mode = 'free'; SB('#tripNext').hidden = true; SB('#tripGo').hidden = false; SB('#mIn').disabled = false; showLayer(b.dataset.l); }
      else showLayer(b.dataset.l); // durante la costruzione: rilegge uno strato già messo
      seeDet();
    });

    // 2) Il viaggio di un comando: giù fino al disco vero, poi la risposta risale.
    const step = () => {
      const [id, txt] = TRIP[trip]; mark(id, trip < TRIP.length - 1 ? '▼ qui' : '▲ risposta');
      det.style.borderLeftColor = 'var(--star)';
      det.innerHTML = `<p class="howto" style="margin:0 0 6px">Il viaggio di <code>ls</code> · passo ${trip + 1} di ${TRIP.length}</p><p style="margin:0">${txt}</p>`;
      SB('#tripNext').textContent = trip === TRIP.length - 1 ? 'Ho capito: verifica' : 'Avanti';
    };
    const out = S.querySelector('.mout'), inp = SB('#mIn');
    inp.addEventListener('keydown', e => {
      if (e.key !== 'Enter') return;
      const v = inp.value.trim(); inp.value = '';
      if (v === 'ls') { out.textContent = '$ ls\n'; mode = 'trip'; trip = 0; inp.disabled = true; SB('#tripNext').hidden = false; step(); SB('#tripNext').focus(); return; }
      det.style.borderLeftColor = 'var(--star)';
      det.innerHTML = !v ? '<p>Il terminale aspetta un comando. Scrivi <code>ls</code> e poi premi Invio.</p>'
        : v.toLowerCase() === 'ls' ? '<p>Hai scritto <code>' + LI.esc(v) + '</code>. Nel terminale maiuscole e minuscole sono diverse: scrivi <code>ls</code>, tutto minuscolo.</p>'
        : '<p>In questa prova il terminale conosce solo <code>ls</code>. Gli altri comandi li vedrai nella Missione 2. Scrivi <code>ls</code> e premi Invio.</p>';
    });
    SB('#tripNext').onclick = () => {
      if (trip < TRIP.length - 1) { trip++; step(); if (trip === TRIP.length - 1) out.textContent += 'appunti.txt  esercizi\n'; return; }
      // Il terminale resta bloccato durante la verifica: si riapre quando la verifica è finita.
      if (hasStar('amb-strati')) { mode = 'free'; SB('#tripNext').hidden = true; mark(null); det.innerHTML = BUILT_MSG; inp.disabled = false; inp.focus(); return; }
      mode = 'check'; ci = 0; errs = 0; SB('#tripNext').hidden = true; mark(null); ask();
      S.querySelector('.layer').focus();
    };
    build();

    /* ---- 2. Il menu «Ambiente 2cornot2c» ---- */
    $('#g-menu').innerHTML = gameBox('amb-menu', 'm1', 'Il menu «Ambiente 2cornot2c»', 'Clicca sul riquadro nero e usa la tastiera, oppure i pulsanti sotto.');
    const M = $('#g-menu .gb');
    M.innerHTML = `<div class="sim"><div><div class="tui" tabindex="0" role="application" aria-label="Menu simulato Ambiente 2cornot2c: frecce, Invio, Esc, s, n"></div>
       <div class="row keys">${[['up','↑'],['down','↓'],['enter','Invio'],['esc','Esc'],['s','s'],['n','n']].map(([k, t]) => `<button class="btn ghost" data-key="${k}">${t}</button>`).join('')}</div></div>
      <div class="mem"><h4>Compiti</h4><ul class="tasks mtasks"></ul></div></div><div class="note mnote" aria-live="polite"></div>`;
    const T = { avvia: 'Avvia l\'ambiente.', annulla: 'Apri per sbaglio «Ripristina il PC» e annulla, senza cancellare niente.' };
    let sel = 0, scr = 'menu', done = {};
    const tui = M.querySelector('.tui'), note = h => { M.querySelector('.mnote').innerHTML = h; };
    const draw = () => {
      let h = '<b>Ambiente 2cornot2c</b>\n\n';
      if (scr === 'menu') h += MENU.map((x, i) => `<span class="${i === sel ? 'cur' : ''}">${i === sel ? '›' : ' '} ${esc(x)}</span>`).join('\n') + '\n\n<span class="dim">↑↓ scegli · Invio apri · Esc esci</span>';
      if (scr === 'ask') h += `<span class="warn">${sel === 4 ? 'Il disco della macchina virtuale verrà eliminato per sempre.' : sel === 3 ? 'L\'ambiente verrà tolto dal PC.' : 'Scarico gli aggiornamenti del progetto.'}</span>\n\nVuoi continuare?\n\n<span class="dim">s = sì, procedi · n o Esc = no, annulla</span>`;
      if (scr === 'run') h += 'Controllo la configurazione …… OK\nCerco Vagrant e VirtualBox … OK\nAvvio la macchina virtuale … OK\nControllo gcc, gdb, /lab, /lab2 OK\n\n<span class="ok">AMBIENTE PRONTO</span>\n\n<span class="dim">Esc torna al menu</span>';
      if (scr === 'out') h += '<span class="dim">Il menu è chiuso. Invio per riaprirlo.</span>';
      tui.innerHTML = h;
      M.querySelector('.mtasks').innerHTML = Object.entries(T).map(([k, x]) => `<li class="${done[k] ? 'ok' : ''}"><span class="ck">${done[k] ? '✓' : ''}</span><span class="tx">${x}</span></li>`).join('');
    };
    const ok = k => { done[k] = 1; if (done.avvia && done.annulla && !hasStar('amb-menu')) give('amb-menu'); };
    const key = k => {
      if (scr === 'menu') {
        if (k === 'up') { sel = (sel + MENU.length - 1) % MENU.length; note('Ti sei spostato su <b>' + esc(MENU[sel]) + '</b>. Per aprirlo premi Invio.'); }
        else if (k === 'down') { sel = (sel + 1) % MENU.length; note('Ti sei spostato su <b>' + esc(MENU[sel]) + '</b>. Per aprirlo premi Invio.'); }
        else if (k === 'esc') { scr = 'out'; note('Hai chiuso il menu. Attenzione: chiudere il menu non spegne la macchina virtuale.'); }
        else if (k === 'enter') {
          if (sel === 0) { scr = 'run'; ok('avvia'); note('Il programma controlla tutto e accende la macchina virtuale. Con <b>AMBIENTE PRONTO</b> la finestra di Ubuntu si apre da sola. Se invece vedi un errore, mostralo al docente.'); }
          else if (sel === 1) note('«Installa, completa o ripara» serve la prima volta, o quando qualcosa non va. Di solito lo fa il docente. Qui non succede niente.');
          else if (sel === 5) { scr = 'out'; note('Il menu si chiude. La macchina virtuale, se era accesa, resta accesa.'); }
          else { scr = 'ask'; note(sel === 2 ? 'Prima di fare qualcosa, il menu chiede conferma.' : '<b>Attenzione:</b> questa voce cancella. Il menu chiede conferma: è il momento di dire di no.'); }
        } else note('Nel menu usa le frecce per scegliere e Invio per aprire.');
      } else if (scr === 'ask') {
        if (k === 'n' || k === 'esc') { if (sel === 4) ok('annulla'); scr = 'menu'; note('Hai annullato: non è cambiato niente. Sei di nuovo nel menu.'); }
        else if (k === 's') note(sel === 2 ? 'Nella realtà partirebbe l\'aggiornamento. Fallo solo quando lo dice il docente. Qui annulla con <code>n</code> o <code>Esc</code>.' : '<b>Nella realtà adesso partirebbe la cancellazione.</b> È come quando il telefono chiede «Eliminare tutte le foto?»: se dici sì, non tornano più. Qui non succede niente. Premi <code>n</code> o <code>Esc</code> per annullare.');
        else note('Il menu aspetta una risposta: <code>s</code> per sì, <code>n</code> o <code>Esc</code> per no.');
      } else if (scr === 'run') { if (k === 'esc') { scr = 'menu'; note('Sei di nuovo nel menu.'); } else note('Per tornare al menu premi Esc.'); }
      else if (scr === 'out') { if (k === 'enter') { scr = 'menu'; note('Hai riaperto il menu.'); } else note('Il menu è chiuso. Premi Invio per riaprirlo.'); }
      draw();
    };
    const K = { ArrowUp: 'up', ArrowDown: 'down', Enter: 'enter', Escape: 'esc', s: 's', S: 's', n: 'n', N: 'n' };
    tui.addEventListener('keydown', e => { const k = K[e.key]; if (k) { e.preventDefault(); key(k); } });
    M.querySelectorAll('[data-key]').forEach(b => b.onclick = () => key(b.dataset.key));
    draw(); note('Sei sulla prima voce, <b>Avvia l\'ambiente</b>.');

    /* ---- 3. Dove finiscono i file ---- */
    $('#g-file').innerHTML = gameBox('amb-file', 'm1', 'Dove finiscono i file', 'Salva un file in ognuna delle due cartelle. Poi cancella la macchina virtuale e guarda cosa resta.');
    const G = $('#g-file .gb');
    // I pulsanti restano fissi (chi usa la tastiera non perde il segno); si ridisegnano solo i due dischi.
    G.innerHTML = `<div class="fview"></div><div class="row">
      <button class="btn ghost" id="fLab">Salva un file in /lab</button><button class="btn ghost" id="fHome">Salva un file in /home/vagrant</button>
      <button class="btn ghost" id="fDel">Cancella la macchina virtuale</button><button class="btn" id="fNew" hidden>Crea di nuovo la macchina virtuale</button></div>
      <div class="note fnote" aria-live="polite"></div>`;
    let lab = [], home = [], vm = true, lost = 0, n = 0, check = false, ferr = 0;
    const chips = a => a.length ? a.map(x => `<span class="chip">${x}</span>`).join(' ') : '<span class="dim">vuota</span>';
    const B = id => G.querySelector(id);
    const fdraw = h => {
      const tag = check ? 'button' : 'div';
      G.querySelector('.fview').innerHTML = `<div class="two">
        <div class="disk"><h4>Il PC · Windows</h4>
          <${tag} class="fold sh" data-f="lab"><b>cartella lab del progetto</b><span class="files">${chips(lab)}</span></${tag}>
          <${tag} class="fold${vm ? '' : ' gone'}" data-f="disk"><b>disco della macchina virtuale</b><span class="dim">${vm ? 'un solo file grande, con dentro tutti i file di Ubuntu' : 'cancellato'}</span></${tag}></div>
        <div class="disk${vm ? '' : ' off'}"><h4>La macchina virtuale · Ubuntu</h4>
          ${vm ? `<${tag} class="fold sh" data-f="lab"><b>/lab</b> <span class="dim">↔ è la cartella lab del PC</span><span class="files">${chips(lab)}</span></${tag}>
          <${tag} class="fold" data-f="home"><b>/home/vagrant</b> <span class="dim">(la tua casa)</span><span class="files">${chips(home)}</span></${tag}>` : '<p class="dim">Non c\'è più.</p>'}</div></div>`;
      // Durante la verifica le cartelle diventano pulsanti: si risponde cliccando il disegno.
      if (check) G.querySelectorAll('.fview [data-f]').forEach(b => b.onclick = () => pick(b.dataset.f));
      ['#fLab', '#fHome', '#fDel'].forEach(x => { B(x).hidden = !vm || check; });
      B('#fNew').hidden = vm;
      G.querySelector('.fnote').innerHTML = h;
    };
    B('#fLab').onclick = () => { lab.push(`esercizio${++n}.c`); fdraw(`Hai salvato <code>${lab[lab.length - 1]}</code> in <code>/lab</code>. Guarda a sinistra: è comparso anche sul PC. È <b>lo stesso file</b>, visto da due parti.`); };
    B('#fHome').onclick = () => { home.push(`prova${++n}.c`); fdraw(`Hai salvato <code>${home[home.length - 1]}</code> nella tua casa. Sul PC non lo vedi: sta <b>dentro</b> il disco della macchina virtuale.`); };
    B('#fDel').onclick = () => {
      if (!lab.length || !home.length) return fdraw('Prima salva almeno un file in <b>tutte e due</b> le cartelle, così vedi la differenza.');
      vm = false; lost += home.length; home = [];
      fdraw('La macchina virtuale e il suo disco non ci sono più. I file di <code>/lab</code> sono ancora sul PC. I file della casa no: erano dentro il disco cancellato.');
      B('#fNew').focus();
    };
    const Q = 'Domani devi consegnare un esercizio. <b>Clicca la cartella</b> dove lo salvi, per non rischiare di perderlo.';
    B('#fNew').onclick = () => {
      vm = true; check = true; ferr = 0;
      fdraw(`Macchina virtuale nuova: <code>/lab</code> ha di nuovo i tuoi file, perché stanno sul PC. La casa invece è vuota: ${lost === 1 ? 'il file perso non torna' : 'i file persi non tornano'}.<p><b>Verifica.</b> ${Q}</p>`);
      G.querySelector('.fview [data-f]').focus();
    };
    const pick = f => {
      if (f === 'lab') {
        check = false; give('amb-file');
        return fdraw('<b>Giusto.</b> In <code>/lab</code> il file sta anche sul PC: se la macchina virtuale si rompe o viene cancellata, il file resta. Puoi continuare a provare, se vuoi.');
      }
      ferr++;
      const why = f === 'home' ? 'La casa sta dentro il disco della macchina virtuale: hai appena visto che si può perdere.' : 'Il disco della macchina virtuale è proprio quello che si perde, se la cancelli.';
      fdraw(`<p><b>Verifica.</b> ${Q}</p><div class="fb show ko">${why} ` + (ferr === 1
        ? 'Un altro esempio: è come lasciare il quaderno in un\'aula che stasera viene svuotata, invece di metterlo nello zaino che porti a casa.</div>'
        : 'La risposta è <code>/lab</code> (sul PC è la cartella lab del progetto). Clicca tu quella cartella.</div>'));
    };
    fdraw('Comincia: salva un file in <code>/lab</code>.');
  },
});
})(typeof window !== 'undefined' ? window : globalThis);
