/* Missione 2 del laboratorio: le cartelle (albero), i percorsi (dipende da dove sei), l'esploratore, il passaggio alla macchina vera.
   Stesso schema della Missione 1. Le stelle m0-nav e m0-make (esploratore) vengono dalla vecchia Missione 0 di C-Quest. */
(function (root) {
const LI = root.LI;

/* File system della simulazione: SIMILE al computer del corso, non uguale.
   Stessa struttura (una cartella principale con sottocartelle numerate N_nome, file numerati, una cartella bin),
   ma nomi diversi: lo studente impara le regole, non una sequenza di comandi da ripetere.
   Il passaggio alla macchina vera (/lab, /home/vagrant) si fa alla fine, con le domande «dalla simulazione alla realtà». */
const Ff=(s,d)=>({t:'f',s,d:d||'nov 21 10:15'}),Dd=c=>({t:'d',c:c||{}}),Bf=()=>({t:'f',bin:1,s:'',d:'gen 10 09:00'});
const TES='Complimenti! Hai trovato il tesoro usando solo ls, cd e cat.\nIl percorso completo di questo file è:\n/biblioteca/9_giochi/extra/tesoro.txt\n';
const FS=()=>({home:['home','studente'],writable:[['tmp'],['biblioteca']],root:Dd({
 home:Dd({studente:Dd({'appunti.txt':Ff('Ricordare: i libri sono nella cartella /biblioteca\nPer tornare a casa basta scrivere cd\n','nov 20 18:02')})}),
 biblioteca:Dd({
  '0_fiabe':Dd({'0_inizio.txt':Ff('C\'era una volta un terminale.\nAspettava, con il suo $, che qualcuno scrivesse un comando.\n'),'1_bosco.txt':Ff('Nel bosco c\'erano tante cartelle, una dentro l\'altra.\n'),bin:Dd()}),
  '1_animali':Dd({'0_gatto.txt':Ff('Il gatto dorme 16 ore al giorno.\n'),'1_polpo.txt':Ff('Il polpo ha tre cuori.\n'),bin:Dd()}),
  '2_pianeti':Dd({'0_terra.txt':Ff('La Terra gira intorno al Sole in un anno.\n'),'1_marte.txt':Ff('Marte è rosso per la ruggine.\n'),bin:Dd()}),
  '3_ricette':Dd({'0_pizza.txt':Ff('Farina, acqua, lievito, sale. E pazienza.\n'),bin:Dd()}),
  '9_giochi':Dd({'0_regole.txt':Ff('Qui ci sono i giochi.\nPsst... guarda nella cartella extra.\n'),extra:Dd({'tesoro.txt':Ff(TES)}),bin:Dd()})}),
 tmp:Dd(),usr:Dd({bin:Dd({gcc:Bf(),ls:Bf(),cat:Bf(),vim:Bf()})})})});
// Compiti dell'esploratore: check(evento dell'ultimo comando, shell, fatto(indice)) -> true quando il compito è fatto.
const H='/home/studente', B='/biblioteca', ES=H+'/esercizi';
const TASKS=[
 {star:'m0-nav',title:'A · Muoversi e trovare il tesoro',tasks:[
  {text:'Scopri in quale cartella sei.',hint:'pwd',check:e=>e.cmd==='pwd'},
  {text:'Guarda cosa c\'è nella tua cartella di casa.',hint:'ls',check:(e,sh)=>e.cmd==='ls'&&e.ok&&!e.args.filter(a=>a!=='-l').length&&sh.cwd()===H},
  {text:'Vai nella cartella <code>/biblioteca</code>.',hint:'cd /biblioteca',check:(e,sh)=>sh.cwd()===B},
  {text:'Entra nella cartella <code>0_fiabe</code>.',hint:'cd 0_fiabe',check:(e,sh)=>sh.cwd()===B+'/0_fiabe'},
  {text:'Leggi il file <code>0_inizio.txt</code>.',hint:'cat 0_inizio.txt',check:e=>e.cmd==='cat'&&e.ok&&e.path===B+'/0_fiabe/0_inizio.txt'},
  {text:'Sali di una cartella.',hint:'cd ..',check:e=>e.cmd==='cd'&&e.ok&&/^\.\.\/?$/.test(e.args[0]||'')},
  {text:'Torna a casa con un solo comando, da dove sei.',hint:'cd',check:e=>e.cmd==='cd'&&e.ok&&(!e.args.length||e.args[0]==='~')&&e.from!==H},
  {text:'Trova il file <code>tesoro.txt</code>: è da qualche parte dentro <code>/biblioteca</code>. Leggilo con <code>cat</code>.',hint:'Esplora con ls e cd. Leggi i file delle cartelle: uno ti dà un indizio.',check:e=>e.cmd==='cat'&&e.ok&&/\/tesoro\.txt$/.test(e.path||'')}]},
 {star:'m0-make',title:'B · Creare e sistemare i file',tasks:[
  {text:'A casa (<code>~</code>), crea la cartella <code>esercizi</code>.',hint:'cd    e poi    mkdir esercizi',check:(e,sh)=>sh.isDir(ES)},
  {text:'Entra nella cartella <code>esercizi</code>.',hint:'cd ~/esercizi',check:(e,sh)=>sh.cwd()===ES},
  {text:'Lì dentro crea il file vuoto <code>prova.txt</code>.',hint:'touch prova.txt',check:(e,sh)=>sh.exists(ES+'/prova.txt')},
  {text:'Copia <code>0_gatto.txt</code> della cartella <code>1_animali</code> dentro <code>esercizi</code>.',hint:'cp /biblioteca/1_animali/0_gatto.txt .    (il punto finale vuol dire «qui»)',check:(e,sh)=>sh.exists(ES+'/0_gatto.txt')},
  {text:'Rinomina <code>prova.txt</code> in <code>vuoto.txt</code>.',hint:'mv prova.txt vuoto.txt',check:e=>e.cmd==='mv'&&e.ok&&e.src===ES+'/prova.txt'&&e.dst===ES+'/vuoto.txt'},
  {text:'Cancella <code>vuoto.txt</code>.',hint:'rm vuoto.txt',check:(e,sh,done)=>done(4)&&e.cmd==='rm'&&e.ok&&e.path===ES+'/vuoto.txt'}]}];

// Domande di trasferimento: ogni risposta sbagliata dice perché, e come ragionare sulla macchina vera.
// Le cartelle VERE della macchina virtuale (solo per spiegare: le prove pratiche usano /biblioteca).
const REAL = { home: { vagrant: {} }, lab: { '0_intro': {}, '1_variables': {}, '2_preprocessor': {} }, lab2: { '0_processes': {} }, usr: { bin: {} } };
const HOME = ['home', 'vagrant'];
const FT = () => LI.folderTree, S = a => LI.folderTree.str(a);

// Il passo passo di un percorso: da dove parte, dove porta ogni pezzo (spiega anche gli errori).
function trace(here, p) {
  const out = [];
  let b;
  if (p.startsWith('/')) { b = []; out.push('Comincia con <code>/</code>: parti dalla <b>radice</b>.'); }
  else if (p === '~' || p.startsWith('~/')) { b = HOME.slice(); out.push(`<code>~</code> vuol dire <b>casa</b>: <code>${S(HOME)}</code>.`); p = p.slice(1); }
  else { b = here.slice(); out.push(`Non comincia con <code>/</code>: parti da dove sei, <code>${S(here)}</code>.`); }
  for (const s of p.split('/')) {
    if (!s) continue;
    if (s === '.') out.push(`<code>.</code>: resti in <code>${S(b)}</code>.`);
    else if (s === '..') { b.pop(); out.push(`<code>..</code>: sali in <code>${S(b)}</code>.`); }
    else { b.push(s); out.push(`<code>${s}</code>: entri in <code>${S(b)}</code>.`); }
  }
  return out.map(x => `<li>${x}</li>`).join('');
}
const pathbar = a => `<div class="pathbar" aria-label="${S(a)}"><span>/</span>${a.map(x => `<span>${x}</span>`).join('<span class="sl">/</span>')}</div>`;

/* Albero + verifiche cliccando una cartella. Al primo errore: perché, più un esempio diverso.
   Al secondo: la cartella giusta viene evidenziata e lo studente la clicca. */
function treeGame(G, o) {
  const { give } = LI;
  G.innerHTML = `<div class="pcwrap"><div class="tarea"></div><div><div class="detail tdet" aria-live="polite"></div>
    <div class="row tbtns"></div><div class="row"><button class="btn tgo" hidden>Verifica</button></div></div></div>`;
  const det = G.querySelector('.tdet'), go = G.querySelector('.tgo');
  let mode = 'explore', ci = 0, errs = 0, here = o.here ? o.here.slice() : null, sel = null, n = 0;
  const draw = () => FT().render(G.querySelector('.tarea'), { tree: o.tree, here, sel, pick });
  const see = () => { const r = det.getBoundingClientRect(); if (r.top > innerHeight - 80 || r.bottom < 0) det.scrollIntoView({ block: 'nearest' }); };
  // Verifiche a blocchi: quella fatta resta verde, sotto compare la successiva. Ogni domanda può spostare «tu sei qui».
  const V = LI.checkSteps(det, { total: o.checks.length, question: i => `<p>${o.checks[i].q}</p>` });
  const goTo = i => { const c = o.checks[i]; if (c && c.here) here = c.here.slice(); };
  function pick(a) {
    if (mode === 'explore') {
      if (!o.explore) return;
      sel = a; n++; draw(); det.style.borderLeftColor = 'var(--cc)'; det.innerHTML = o.explore(a);
      if (n >= (o.min || 3) && go.hidden) go.hidden = false;
      return see();
    }
    const c = o.checks[ci];
    if (FT().same(a, c.a)) {
      sel = a; ci++; errs = 0;
      if (ci < o.checks.length) { sel = null; V.right(c.ok); goTo(ci); draw(); return; }
      mode = 'explore'; give(o.star); go.textContent = 'Rifai la verifica'; go.hidden = false; draw();
      V.right(c.ok); V.done(o.done); return;
    }
    errs++;
    const why = (c.why && c.why(a)) || '';
    if (errs === 1) { sel = a; V.wrong(`<code>${S(a)}</code>: non ancora. ${why}<br>${c.ex}`); }
    else { sel = c.a; V.wrong(`<code>${S(a)}</code>: no. ${why}<br>Nel disegno ora è evidenziata la cartella giusta, <code>${S(c.a)}</code>. Cliccala tu.`); }
    draw(); see();
  }
  go.onclick = () => { mode = 'check'; ci = 0; errs = 0; sel = null; go.hidden = true; G.querySelector('.tbtns').hidden = true; det.style.borderLeftColor = 'var(--star)'; goTo(0); V.start(); draw(); G.querySelector('.fnode').focus(); };
  if (o.buttons) o.buttons(G.querySelector('.tbtns'), { get here() { return here; }, set here(v) { here = v; }, draw, det, done: () => { n++; if (n >= (o.min || 3)) go.hidden = false; } });
  else G.querySelector('.tbtns').hidden = true;
  if (LI.hasStar(o.star)) { go.hidden = false; go.textContent = 'Rifai la verifica'; } // la prova è finita: il pulsante serve a rifarla
  draw(); det.innerHTML = o.start;
}

LI.mission('ambiente', {
  id: 'm2', num: 2, nav: 'Terminale', title: 'Il terminale',
  desc: 'Le cartelle, i percorsi, il «tu sei qui» e i comandi per muoversi e lavorare con i file.',
  html: String.raw`
 <h1>Missione 2 · Il terminale</h1>
 <div class="goals"><h3>Cosa imparerai</h3><ul>
  <li>Come sono messe le <b>cartelle</b>, e come si scrive dove si trova una cartella.</li>
  <li>Perché nel terminale conta <b>dove sei</b>.</li>
  <li>I comandi per muoverti e lavorare con i file.</li></ul></div>

 <h2>Le cartelle sono un albero</h2>
 <p>Le cartelle stanno una dentro l'altra. La più esterna si chiama <b>radice</b> e si scrive <code>/</code>. Il <b>percorso</b> di una cartella è il suo indirizzo: è come l'indirizzo di un appartamento, dal portone del palazzo fino alla porta giusta. Clicca le cartelle.</p>
 <div id="g-albero"></div>

 <div class="card lock" data-until="amb-albero"><p style="margin:0">La parte successiva si apre quando finisci <b>Le cartelle sono un albero</b>, qui sopra.</p></div>
 <div data-after="amb-albero">
  <h2>Dipende da dove sei</h2>
  <p>Nel terminale sei sempre <b>dentro una cartella</b>: il disegno la segna con «tu sei qui». Un percorso che <b>non</b> comincia con <code>/</code> parte da lì. Premi i pulsanti e guarda dove vai.</p>
  <div id="g-qui"></div>
  <div class="card lock" data-until="amb-qui"><p style="margin:0">La parte successiva si apre quando finisci <b>Dipende da dove sei</b>, qui sopra.</p></div>
 </div>

 <div data-after="amb-qui">
  <h2>Prova nel terminale</h2>
  <p>Questi sono i comandi che servono. Non serve impararli a memoria: li trovi qui, e ogni compito ha un suggerimento.</p>
  <div class="cmdcards">
   <div><code>pwd</code><span>dove sono?</span></div><div><code>ls</code><span>cosa c'è qui?</span></div>
   <div><code>cd nome</code><span>entra in una cartella</span></div><div><code>cd ..</code><span>sali di una cartella</span></div>
   <div><code>cd</code><span>torna a casa</span></div><div><code>cat file</code><span>leggi un file</span></div>
   <div><code>mkdir nome</code><span>crea una cartella</span></div><div><code>touch nome</code><span>crea un file vuoto</span></div>
   <div><code>cp a b</code><span>copia a in b</span></div><div><code>mv a b</code><span>sposta o rinomina</span></div>
   <div class="danger"><code>rm file</code><span>cancella, per sempre</span></div><div><code>clear</code><span>pulisci lo schermo</span></div></div>
  <div class="game" id="exGame"><h3>Esploratore di cartelle</h3>
   <p class="howto">Questo è un computer <b>simulato</b>. È simile a quello del corso, ma <b>non è uguale</b>: le cartelle hanno nomi diversi. I comandi e le regole invece sono gli stessi. Clicca nel riquadro nero e scrivi. A destra la mappa, sotto cosa è successo.</p>
   <div id="exHost"></div></div>
  <div class="card lock" data-until="m0-nav"><p style="margin:0">La parte successiva si apre quando finisci i compiti <b>A</b> dell'esploratore.</p></div>
 </div>

 <div data-after="m0-nav">
  <h2>Dalla simulazione alla macchina vera</h2>
  <p>Nella macchina vera i nomi cambiano. Le regole no. Questo è l'albero della macchina vera.</p>
  <div id="g-vero"></div>
  <div class="card" data-after="amb-vero"><h3 style="margin-top:0">Prova sulla macchina vera</h3>
   <p>Quando sei in laboratorio, apri il terminale nella macchina virtuale e fai questi passi. I comandi non sono scritti: li sai già.</p>
   <ol><li>Scopri in quale cartella sei.</li><li>Guarda cosa c'è nella tua casa.</li><li>Vai nella cartella dei laboratori.</li><li>Entra nel primo laboratorio, quello con il numero 0.</li><li>Leggi il primo file.</li><li>Torna a casa con un solo comando.</li></ol>
   <p>Poi chiediti: <b>cosa era diverso</b> rispetto all'esploratore? <b>Cosa era uguale?</b></p>
   <details><summary>Se ti blocchi</summary><p>Rileggi i compiti A dell'esploratore: i passi sono gli stessi, cambiano solo i nomi. L'albero qui sopra ti dice dove sono le cartelle vere.</p></details></div>
 </div>

 <details class="deep" data-after="amb-vero"><summary>Approfondimenti</summary><div>
  <h4>Dalla dispensa</h4>
  <blockquote>«All'interno della cartella /lab nella macchina Linux troverai il codice su cui lavorare.»
   <cite>2cornot2c, <a href="https://github.com/TheBitPoets/2cornot2c#laboratori">Laboratori</a></cite></blockquote>
  <p>Ogni laboratorio ha la sua cartella, con un numero e un nome: <code>/lab/0_intro</code> è il primo. Dentro ci sono i file del C e una cartella <code>bin</code> per i programmi (<a href="?progetto=c-base#m0">C-Quest, Missione 0</a>).</p></div></details>

 <div data-after="amb-vero" class="remember"><h3>Ricorda</h3><ul>
  <li>Le cartelle sono un albero. La radice è <code>/</code>. La tua casa è <code>/home/vagrant</code>, in breve <code>~</code>.</li>
  <li>Un percorso che comincia con <code>/</code> parte dalla radice: vale da ovunque. Gli altri partono da <b>dove sei</b>.</li>
  <li><code>.</code> = qui, <code>..</code> = sopra, <code>~</code> = casa. <code>pwd</code> dice dove sei.</li>
  <li><code>rm</code> cancella per sempre. I file importanti salvali in <code>/lab</code> (<a href="#m1">Missione 1</a>).</li></ul></div>
`,
  init() {
    const { $, gameBox } = LI;
    const where = a => a.length === 0 ? 'la <b>radice</b>: la cartella più esterna. Tutte le altre sono dentro di lei.'
      : FT().same(a, HOME) ? 'la tua <b>casa</b> (cartella personale). Si scrive anche <code>~</code>. Quando apri il terminale, sei qui.'
      : FT().same(a, ['home']) ? 'la cartella che contiene le case di tutti gli utenti.'
      : FT().same(a, ['lab']) ? 'la cartella dei <b>laboratori</b>.'
      : `una cartella dentro <code>${S(a.slice(0, -1))}</code>.`;

    /* 1. L'albero: il percorso assoluto è l'indirizzo completo. */
    $('#g-albero').innerHTML = gameBox('amb-albero', 'm2', 'Le cartelle sono un albero', 'Clicca almeno tre cartelle. Poi premi «Verifica».');
    treeGame($('#g-albero .gb'), {
      tree: REAL, star: 'amb-albero', min: 3,
      start: '<p style="margin:0">Clicca una cartella: vedrai il suo indirizzo.</p>',
      explore: a => `<p style="margin:0 0 4px">Il percorso di questa cartella:</p>${pathbar(a)}<p>È ${where(a)}</p>` +
        (a.length > 1 ? `<p class="howto">Si legge da sinistra: dalla radice, poi ${a.map(x => `<code>${x}</code>`).join(', poi ')}.</p>` : ''),
      checks: [
       {q:'<b>Clicca la cartella</b> che contiene <code>0_intro</code>.', a:['lab'],
        why:a => a.length === 0 ? 'La radice contiene <code>lab</code>, e <code>lab</code> contiene <code>0_intro</code>: sei un piano troppo in alto.' : FT().same(a, ['lab', '0_intro']) ? 'Questa è <code>0_intro</code> stessa: cerca quella che la contiene.' : 'Segui la linea che parte da <code>0_intro</code> verso sinistra e verso l\'alto.',
        ex:'Un altro esempio: le matrioske. La bambola che contiene quella piccola è quella <b>subito</b> più grande, non la più grande di tutte.',
        ok:'Giusto: <code>0_intro</code> è dentro <code>/lab</code>.'},
       {q:'<b>Clicca la cartella</b> che si scrive anche <code>~</code>.', a:HOME,
        why:a => FT().same(a, ['home']) ? '<code>home</code> contiene le case di tutti gli utenti: la tua è un livello più dentro.' : 'Questa non è la tua casa.',
        ex:'Un altro esempio: sul telefono «Le mie foto» porta sempre allo stesso posto, anche se non sai dove sta. <code>~</code> è il nome breve della tua casa.',
        ok:'Giusto: <code>~</code> è <code>/home/vagrant</code>.'},
       {q:'<b>Clicca la cartella</b> più esterna di tutte.', a:[],
        why:() => 'Questa cartella è dentro un\'altra: guarda la linea a sinistra.',
        ex:'Un altro esempio: in un albero genealogico c\'è una persona in cima, da cui partono tutti gli altri.',
        ok:'Giusto: la radice, <code>/</code>.'}],
      done: '<p><b>Hai capito l\'albero.</b> Sotto si è aperta la parte successiva.</p>' });

    /* 2. Dipende da dove sei: i percorsi relativi. */
    $('#g-qui').innerHTML = gameBox('amb-qui', 'm2', 'Dipende da dove sei', 'Premi almeno quattro pulsanti diversi. Poi premi «Verifica».');
    const tried = new Set();
    treeGame($('#g-qui .gb'), {
      tree: REAL, star: 'amb-qui', here: ['lab'], min: 4,
      start: '<p style="margin:0">Adesso sei in <code>/lab</code>. Premi un pulsante <code>cd …</code>: vedrai dove ti porta.</p>',
      buttons: (el, st) => {
        el.innerHTML = ['0_intro', '..', '.', '~', '/lab2', '../..'].map(p => `<button class="btn ghost mono" data-p="${p}">cd ${p}</button>`).join('');
        el.querySelectorAll('button').forEach(b => { b.onclick = () => {
          const p = b.dataset.p, from = st.here, to = FT().resolve(from, p, HOME);
          if (!FT().exists(REAL, to)) { st.det.innerHTML = `<p>Da <code>${S(from)}</code>, <code>${p}</code> porterebbe in <code>${S(to)}</code>, che qui non esiste. Prova un altro pulsante.</p>`; return; }
          st.here = to; st.draw();
          st.det.style.borderLeftColor = 'var(--cc)';
          st.det.innerHTML = `<p style="margin:0 0 4px"><code>cd ${p}</code></p><ol style="margin:0">${trace(from, p)}</ol><p>Ora sei in <code>${S(to)}</code>.</p>`;
          if (!tried.has(p)) { tried.add(p); st.done(); }
        }; });
      },
      checks: [
       {q:'Sei in <code>/lab</code>. Scrivi <code>cd 0_intro</code> e premi Invio. <b>Clicca dove arrivi.</b>', here:['lab'], a:['lab', '0_intro'],
        why:a => `<ol style="margin:4px 0">${trace(['lab'], '0_intro')}</ol>`,
        ex:'Un altro esempio: «la porta accanto» dipende da dove sei. «Via Roma 3» invece vale da qualunque punto della città.',
        ok:'Giusto: <code>0_intro</code> non comincia con <code>/</code>, quindi parte da <code>/lab</code>.'},
       {q:'Sei in <code>/lab/0_intro</code>. Scrivi <code>cd ..</code> e premi Invio. <b>Clicca dove arrivi.</b>', here:['lab', '0_intro'], a:['lab'],
        why:a => `<ol style="margin:4px 0">${trace(['lab', '0_intro'], '..')}</ol>`,
        ex:'Un altro esempio: in ascensore, «sali di un piano» ti porta in posti diversi a seconda del piano in cui sei.',
        ok:'Giusto: <code>..</code> sale di una cartella.'},
       {q:'Sei ancora in <code>/lab/0_intro</code>. Scrivi <code>cd ~</code> e premi Invio. <b>Clicca dove arrivi.</b>', here:['lab', '0_intro'], a:HOME,
        why:a => `<ol style="margin:4px 0">${trace(['lab', '0_intro'], '~')}</ol>`,
        ex:'Un altro esempio: il tasto «Home» del telefono ti riporta alla schermata principale, da qualunque app.',
        ok:'Giusto: <code>~</code> porta a casa da ovunque.'},
       {q:'Sei a casa, <code>/home/vagrant</code>. Scrivi <code>cd ../..</code> e premi Invio. <b>Clicca dove arrivi.</b>', here:HOME, a:[],
        why:a => `<ol style="margin:4px 0">${trace(HOME, '../..')}</ol>`,
        ex:'Un altro esempio: «torna indietro di due fermate» vuol dire una fermata, poi un\'altra.',
        ok:'Giusto: due volte su, fino alla radice.'}],
      done: '<p><b>Hai capito i percorsi.</b> Sotto si è aperta la prova nel terminale.</p>' });

    /* 3. L'esploratore (simulazione simile, non uguale). */
    LI.explorer($('#exHost'), { mission: 'm2', make: FS, start: 'Comincia con <code>pwd</code>: scopri dove sei.', groups: TASKS });

    /* 4. Dalla simulazione alla macchina vera: verifiche sull'albero vero. */
    $('#g-vero').innerHTML = gameBox('amb-vero', 'm2', 'Dalla simulazione alla macchina vera', 'Rispondi cliccando le cartelle dell\'albero vero.');
    treeGame($('#g-vero .gb'), {
      tree: REAL, star: 'amb-vero',
      start: '<p style="margin:0">Premi «Verifica» per cominciare.</p>',
      checks: [
       {q:'Nell\'esploratore hai scritto <code>cd /biblioteca</code>. Nella macchina vera vuoi andare nella cartella dei laboratori. <b>Clicca dove.</b>', a:['lab'],
        why:a => FT().same(a, ['lab2']) ? 'Anche <code>/lab2</code> ha dei laboratori, ma la cartella principale dei laboratori è un\'altra.' : 'Qui non ci sono i laboratori.',
        ex:'Un altro esempio: in due supermercati diversi il latte sta in corsie diverse, ma lo cerchi sempre nel reparto «latticini». Cambia il posto, non il modo di cercare.',
        ok:'Giusto: <code>cd /lab</code>. Stesso comando dell\'esploratore, altro nome.'},
       {q:'Apri il terminale nella macchina vera. <b>Clicca dove sei.</b>', a:HOME,
        why:a => FT().same(a, ['home']) ? '<code>home</code> contiene la tua casa: sei un livello più dentro.' : 'Quando apri il terminale non sei qui.',
        ex:'Un altro esempio: quando accendi il telefono parti sempre dalla schermata principale, non dall\'ultima app che hai usato.',
        ok:'Giusto: all\'apertura sei a casa, <code>/home/vagrant</code>. Nell\'esploratore era <code>/home/studente</code>.'},
       {q:'Nella macchina vera sei in <code>/lab/0_intro</code> e scrivi <code>cd ..</code> e premi Invio. <b>Clicca dove arrivi.</b>', here:['lab', '0_intro'], a:['lab'],
        why:a => `<ol style="margin:4px 0">${trace(['lab', '0_intro'], '..')}</ol>`,
        ex:'Un altro esempio: «sali di un piano» funziona in qualunque palazzo.',
        ok:'Giusto: <code>..</code> funziona uguale su ogni computer.'}],
      done: '<p><b>Hai portato quello che sai sulla macchina vera.</b> Sotto trovi la prova da fare in laboratorio e il riassunto.</p>' });
    // Qui non c'è esplorazione: si parte subito dalla verifica.
    $('#g-vero .tgo').hidden = false;
  },
});
})(typeof window !== 'undefined' ? window : globalThis);
