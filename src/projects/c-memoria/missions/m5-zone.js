/* Missione 5 di «Funzioni e memoria»: le zone della memoria di un programma e le variabili static (dispensa:
   Sezioni di memoria di un programma C, L'inizializzazione delle variabili, Variabili statiche locali).
   Metafora dichiarata, una sola: la memoria di un programma è come un palazzo a piani: ogni piano ha il suo uso
   (le istruzioni, le variabili che durano sempre, la memoria in prestito, le variabili delle funzioni).
   1. Un programma da seguire con «Avanti» (record, giocate, static volte, punti; gioca() chiamata due volte);
      poi la verifica: cliccare la zona giusta per cinque cose diverse -> stella g5-zone
   Poi la prova sulla macchina vera con /lab/1_variables/1_static_local.c. */
(function (root) {
const LI = root.LI;
const H = (t, b) => `<h3 style="margin-top:0">${t}</h3>${b}`;
const C = s => LI.esc(s);
const { of } = LI.memBoxes;

/* ---- Il programma da seguire ---- */
const CODE = ['int record = 100;     /* fuori dalle funzioni, con un valore */', 'int giocate;          /* fuori dalle funzioni, senza valore */', 'void gioca(void) {', '    static int volte;', '    int punti = 5;',
  '    volte++;', '    giocate++;', '    printf("%d %d %d\\n", volte, giocate, punti);', '}', 'int main(void) {', '    gioca();', '    gioca();', '}'].map(C);
const Z = { stack: [{ a: '0x7E0C', n: 'punti' }], bss: [{ a: '0x4020', n: 'giocate' }, { a: '0x4024', n: 'volte' }], data: [{ a: '0x4010', n: 'record' }], text: [{ a: '0x1000', n: 'gioca, main' }] };
const mem = (v, hi) => LI.memBoxes.zones([
  ...(v.punti === undefined ? [] : [{ t: 'Stack · zona di <code>gioca</code>', cells: of(Z.stack, v, hi) }]),
  { t: 'BSS · globali e static senza valore (partono da 0)', cells: of(Z.bss, v, hi) },
  { t: 'Data · globali e static con un valore', cells: of(Z.data, v, hi) },
  { t: 'Text · le istruzioni (sola lettura)', cells: of(Z.text, v, hi) }], 'La memoria del programma, divisa in zone');
const STEPS = LI.codeTrace.record((s, v, print) => {
  v.record = 100; v.giocate = 0; v.volte = 0; v['gioca, main'] = 'istruzioni';
  s(9, 'Prima che main parta, il sistema operativo prepara le <b>zone</b> della memoria. <b>Text</b>: le istruzioni del programma. <b>Data</b>: <code>record</code>, che ha un valore scritto, 100. <b>BSS</b>: le variabili globali e <code>static</code> senza valore, <code>giocate</code> e <code>volte</code>: partono da 0. Lo stack per ora non serve.', ['record', 'giocate', 'volte', 'gioca, main']);
  for (let k = 1; k <= 2; k++) {
    s(9 + k, `main chiama <code>gioca()</code>${k === 2 ? ' per la seconda volta' : ''}.`);
    s(3, k === 1 ? '<code>static int volte;</code> non crea niente adesso: volte esiste già, nel BSS, dall\'avvio. <code>static</code> vuol dire proprio questo: la variabile si vede solo dentro gioca, ma non sta nello stack.' : 'Di nuovo <code>static int volte;</code>: non crea niente, e non rimette volte a 0. volte vale ancora 1.');
    v.punti = 5; s(4, `<code>punti</code> è una variabile locale normale: nasce nello stack${k === 2 ? ' <b>di nuovo</b>' : ''}, con 5.`, 'punti');
    v.volte++; s(5, `<code>volte++</code>: volte diventa ${v.volte}.`, 'volte');
    v.giocate++; s(6, `<code>giocate++</code>: giocate diventa ${v.giocate}.`, 'giocate');
    print(`${v.volte} ${v.giocate} 5\n`); s(7, `Stampa ${v.volte} ${v.giocate} 5.`);
    v.punti = undefined; s(8, `gioca finisce: la sua zona dello stack sparisce, con punti. volte e giocate restano: ${k === 1 ? 'alla prossima chiamata ci saranno ancora.' : 'sono durate per tutto il programma.'}`);
  }
});

/* ---- La verifica: la zona giusta ---- */
const ZPIC = `<div class="zcol" role="group" aria-label="Le zone della memoria, dagli indirizzi alti a quelli bassi">
  <button class="lnbtn part" data-p="stack" tabindex="0">Stack</button>
  <div class="zgap">↓ lo stack cresce verso il basso · spazio libero · l'heap cresce verso l'alto ↑</div>
  <button class="lnbtn part" data-p="heap" tabindex="0">Heap</button>
  <button class="lnbtn part" data-p="bss" tabindex="0">BSS</button>
  <button class="lnbtn part" data-p="data" tabindex="0">Data</button>
  <button class="lnbtn part" data-p="text" tabindex="0">Text</button></div>`;
const PARTS = { stack: { name: 'Stack' }, heap: { name: 'Heap' }, bss: { name: 'BSS' }, data: { name: 'Data' }, text: { name: 'Text' } };
const WHAT = {
 stack: 'Le variabili locali e i parametri delle funzioni. Ogni chiamata ci aggiunge una zona; quando la funzione finisce, la zona sparisce. Sta agli indirizzi più alti e cresce verso il basso.',
 heap: 'La memoria chiesta con <code>malloc</code>. Resta finché non chiami <code>free</code>. Cresce verso l\'alto, verso lo stack.',
 bss: 'Le variabili globali e <code>static</code> <b>senza</b> un valore scritto. Il sistema operativo le mette a 0 prima di avviare il programma.',
 data: 'Le variabili globali e <code>static</code> <b>con</b> un valore scritto nella dichiarazione, come <code>int record = 100;</code>.',
 text: 'Le istruzioni del programma, già compilate. È in sola lettura, così il programma non può cambiarsi da solo.' };
const CHECKS = [
 { q: '<code>static int conta;</code> scritta <b>dentro</b> una funzione. <b>Clicca la sua zona.</b>', a: ['bss'],
   why: { stack: 'È dentro una funzione, ma è <code>static</code>: non sta nello stack, dura per tutto il programma.', data: 'Non ha un valore scritto: va nel BSS, che parte da 0.', heap: 'L\'heap è solo per la memoria chiesta con malloc.', text: 'Il text ha le istruzioni, non le variabili.' },
   ex: 'Un altro esempio: il registro di classe resta in aula tutto l\'anno, anche se lo usa solo un professore.',
   ok: 'Giusto: static e senza valore, quindi BSS, e parte da 0.' },
 { q: '<code>int *q = (int *) malloc(100 * sizeof(int));</code> dentro main. <b>Clicca la zona dove stanno i 100 int.</b>', a: ['heap'],
   why: { stack: 'q, il puntatore, è una variabile locale: lui sta nello stack. Ma i 100 int che malloc ha dato sono altrove.', bss: 'Il BSS è per le variabili globali e static.', data: 'Data è per le variabili globali e static con un valore.', text: 'Il text ha le istruzioni.' },
   ex: 'Un altro esempio: il biglietto con il numero dell\'armadietto è nella tua tasca; le cose sono nell\'armadietto, in un altro posto.',
   ok: 'Giusto: la memoria di malloc viene dall\'heap. Nello stack c\'è solo q, con l\'indirizzo.' },
 { q: '<code>double media = 6.5;</code> scritta <b>fuori</b> da ogni funzione. <b>Clicca la sua zona.</b>', a: ['data'],
   why: { bss: 'Ha un valore scritto, 6.5: non va nel BSS.', stack: 'È fuori da ogni funzione: è globale, non sta nello stack.', heap: 'Non è chiesta con malloc.', text: 'Il text ha le istruzioni.' },
   ex: 'Un altro esempio: un cartello appeso in corridoio con un orario scritto sopra: c\'è dal primo giorno, con quel valore.',
   ok: 'Giusto: globale e con un valore, quindi Data.' },
 { q: 'Il parametro <code>x</code> di <code>int doppio(int x)</code>. <b>Clicca la sua zona.</b>', a: ['stack'],
   why: { bss: 'Un parametro non dura per tutto il programma: nasce a ogni chiamata.', data: 'Un parametro non è globale.', heap: 'Nessuno l\'ha chiesto con malloc.', text: 'Il text ha le istruzioni di doppio, non i suoi valori.' },
   ex: 'Un altro esempio: il foglio di brutta di un compito: lo prendi quando inizi l\'esercizio e lo butti alla fine.',
   ok: 'Giusto: i parametri sono nella zona della funzione, nello stack (<a href="#m1">Missione 1</a>).' },
 { q: 'Ultima: le <b>istruzioni</b> compilate della funzione <code>doppio</code>. <b>Clicca la loro zona.</b>', a: ['text'],
   why: { stack: 'Nello stack ci sono i valori della chiamata (x), non le istruzioni.', heap: 'L\'heap è per la memoria chiesta con malloc.', bss: 'Il BSS è per le variabili.', data: 'Data è per le variabili.' },
   ex: 'Un altro esempio: il ricettario sta sullo scaffale e non cambia; le pentole sul fuoco sono un\'altra cosa.',
   ok: 'Giusto: le istruzioni stanno nel text, in sola lettura.' }];

LI.mission('c-memoria', {
  id: 'm5', num: 5, nav: 'Le zone', title: 'Le zone della memoria',
  desc: 'Text, data, BSS, heap e stack: dove sta ogni cosa di un programma. Le variabili static, che durano per tutto il programma.',
  html: String.raw`
 <h1>Missione 5 · Le zone della memoria</h1>
 <div class="goals"><h3>Cosa imparerai</h3><ul>
  <li>In quali <b>zone</b> il sistema operativo divide la memoria di un programma: text, data, BSS, heap, stack.</li>
  <li>Quali variabili partono da 0 da sole, e quali no.</li>
  <li>Cosa fa <code>static</code> su una variabile dentro una funzione.</li></ul></div>

 <p>Hai visto lo stack (<a href="#m1">Missione 1</a>) e l'heap (<a href="#m4">Missione 4</a>). Ci sono altre zone. <b>È come un palazzo a piani</b>: al piano più basso le istruzioni del programma (<b>text</b>); sopra le variabili che durano per tutto il programma (<b>data</b> e <b>BSS</b>); poi la memoria in prestito (<b>heap</b>); in cima le variabili delle funzioni (<b>stack</b>). Segui il programma con «Avanti»: <code>gioca</code> viene chiamata due volte.</p>
 <div id="g-g5a"></div>

 <div class="card lock" data-until="g5-zone"><p style="margin:0">La parte successiva si apre quando finisci <b>Il palazzo</b>, qui sopra.</p></div>
 <div data-after="g5-zone">
  <div class="card"><h3 style="margin-top:0">Prova sulla macchina vera</h3>
   <p>In laboratorio, nella cartella <code>/lab/1_variables</code>, c'è <code>1_static_local.c</code>.</p>
   <ol><li>Leggilo: main chiama <code>call_me</code> cinque volte. Dentro ci sono <code>count</code> (static) e <code>bad_count</code> (normale). Prevedi i due valori all'ultima chiamata.</li>
    <li>Compila e avvia. Confronta gli indirizzi di count e di bad_count: sono vicini?</li>
    <li>Togli <code>static</code> e riprova. Cosa cambia?</li></ol>
   <details><summary>Se ti blocchi</summary><p>Alla quinta chiamata count vale 5 e bad_count vale 1: count dura per tutto il programma, bad_count nasce a ogni chiamata con 0 e diventa 1. Gli indirizzi sono lontani: count sta nel BSS, vicino al codice (un numero che spesso comincia con <code>0x55</code> o <code>0x56</code>), bad_count nello stack (spesso <code>0x7ff…</code>). Senza static, count è una variabile locale senza valore iniziale: ha un valore sporco. Può stampare numeri a caso, o anche sembrare giusta per caso, perché a ogni chiamata la funzione riusa le stesse celle dello stack. Non ci si può contare.</p></details></div>

  <details class="deep"><summary>Approfondimenti</summary><div>
   <h4>Dalla dispensa</h4>
   <blockquote>«quando il puntatore allo stack incontra il puntatore all'heap, lo spazio di memoria libera per il programma è esaurito.»
    <cite>2cornot2c, <a href="https://github.com/TheBitPoets/2cornot2c#sezioni-di-memoria-di-un-programma-c">Sezioni di memoria di un programma C</a></cite></blockquote>
   <h4>Chi parte da 0</h4>
   <p>Le variabili globali e <code>static</code> senza valore partono da 0: le azzera il sistema operativo (sono nel BSS). Le variabili locali normali <b>no</b>: hanno un valore sporco (<a href="?progetto=c-puntatori#m3">Puntatori, Missione 3</a>). La dispensa lo spiega in <a href="https://github.com/TheBitPoets/2cornot2c#linizializzazione-delle-variabili">L'inizializzazione delle variabili</a>.</p>
   <h4>static e globale: cosa cambia</h4>
   <p>Nel programma da seguire, <code>volte</code> e <code>giocate</code> durano tutte e due per tutto il programma. La differenza è chi le vede: giocate è globale, la vede ogni funzione del file; volte è static dentro gioca, la vede solo gioca. Le variabili globali e i file diversi sono nel percorso «Programmi in più file».</p>
   <h4>E i letterali stringa?</h4>
   <p>I letterali come <code>"ciao"</code> (<a href="?progetto=c-puntatori#m7">Puntatori, Missione 7</a>) stanno in una parte in sola lettura, vicino al text. Per questo non vanno cambiati.</p>
   <h4>Per chi conosce i grafici di memoria</h4>
   <p>Se metti gli indirizzi su un asse verticale, dal basso all'alto: text, data, BSS, poi l'heap che sale e lo stack che scende dall'alto. Lo spazio libero è in mezzo, e si consuma dai due lati.</p></div></details>

  <div class="remember"><h3>Ricorda</h3><ul>
   <li><b>Text</b>: le istruzioni. <b>Data</b>: globali e static con un valore. <b>BSS</b>: globali e static senza valore, a 0.</li>
   <li><b>Heap</b>: la memoria di malloc, finché non chiami free. <b>Stack</b>: parametri e variabili locali, finché la funzione non finisce.</li>
   <li><code>static int n;</code> dentro una funzione: parte da 0, si vede solo lì, e tiene il valore da una chiamata all'altra.</li></ul></div>
 </div>
`,
  init() {
    const { $, gameBox } = LI;
    $('#g-g5a').innerHTML = gameBox('g5-zone', 'm5', 'Il palazzo', 'Premi «Avanti» fino alla fine. Poi la verifica: dove sta ogni cosa.');
    const G = $('#g-g5a .gb');
    G.innerHTML = '<div class="trace"></div><div class="tgame" hidden><h4>Ora tocca a te</h4><p>Le zone della memoria di un programma, dagli indirizzi alti (in cima) a quelli bassi. Clicca ogni zona e leggi cosa contiene. Poi la verifica, su cose di altri programmi.</p><div class="tg"></div></div>';
    const show = () => { G.querySelector('.tgame').hidden = false; };
    LI.codeTrace(G.querySelector('.trace'), { code: CODE, runs: [{ label: 'Avvia', steps: STEPS }], wide: true, mem, onEnd: show });
    if (LI.hasStar('g5-zone')) show();
    LI.exploreCheck(G.querySelector('.tg'), {
      svg: ZPIC, parts: PARTS, checks: CHECKS, star: 'g5-zone', bar: false,
      start: '<p style="margin:0">Comincia dallo stack, in cima.</p>',
      show: k => H(PARTS[k].name, `<p style="margin:0">${WHAT[k]}</p>`),
      done: '<p><b>Sai dove sta ogni cosa.</b> Sotto trovi la prova sulla macchina vera. Hai finito il percorso: il prossimo è «Matrici e strutture».</p>' });
  },
});
})(typeof window !== 'undefined' ? window : globalThis);
