/* Missione 3 del progetto c-base: le funzioni.
   Metafora dichiarata, una sola: il parametro riceve una fotocopia del valore.
   Parti, una alla volta (regole 11 e 12 di AGENTS.md):
   1. prototipo, definizione, chiamata: si cliccano i pezzi di un codice di esempio      -> stella m3-cls
   2. il passaggio dei parametri: 1_funzioni.c della dispensa con «Avanti», poi verifiche
      su un esempio diverso (sconta), cliccando le scatole                                -> stella m3-par (nuova)
   3. perché serve il prototipo: compilatore finto con righe da togliere (nessuna stella)
   4. il file .h e la libreria: quattro pezzi da cliccare                                 -> stella m3-lib
   5. laboratorio: scrivi la tua funzione (cToJs, invariato)                              -> stelle m3-lab-*
   Poi la prova sulla macchina vera con /lab/0_intro/1_funzioni.c. Il passaggio per indirizzo
   serve i puntatori: arriva nei percorsi successivi, come nella dispensa. */
(function (root) {
const LI = root.LI;
const esc = s => LI.esc(s);

/* ---- 1. Prototipo, definizione, chiamata ---- */
const PIECES = {
 proto:{name:'int somma(int, int);',tag:'p',what:'<span class="tag t-p">Prototipo</span> È la <b>dichiarazione</b> della funzione: tipo del risultato (<code>int</code>), nome, tipi dei parametri, e poi <b>punto e virgola</b>. Non c\'è il corpo: dice com\'è fatta la funzione, non cosa fa.'},
 main:{name:'int main(void){',tag:'d',what:'<span class="tag t-d">Definizione</span> Anche <code>main</code> è una funzione, e qui è definita: dopo l\'intestazione c\'è il corpo tra graffe. Il programma comincia sempre da <code>main</code>.'},
 call:{name:'somma(2, 3)',tag:'c',what:'<span class="tag t-c">Chiamata</span> Qui la funzione viene <b>usata</b>: il nome e, tra parentesi, i valori da darle. Il risultato (5) finisce in <code>r</code>.'},
 printf:{name:'printf("%d\\n", r)',tag:'c',what:'<span class="tag t-c">Chiamata</span> Anche questa è una chiamata, della funzione <code>printf</code>. Non l\'hai scritta tu: la sua definizione è nella libreria C.'},
 def:{name:'int somma(int a, int b){',tag:'d',what:'<span class="tag t-d">Definizione</span> L\'<b>intestazione</b> (questa riga) più il <b>corpo</b>, le istruzioni tra <code>{</code> e <code>}</code>. Qui c\'è il lavoro vero: <code>return a + b;</code> riporta il risultato a chi ha chiamato.'}};
const PIECE_CHECKS = [
 { q: '<b>Clicca la riga</b> che dice com\'è fatta <code>somma</code>, senza dire cosa fa.', a: ['proto'],
   why: { def: 'Questa riga apre il corpo: subito sotto c\'è cosa fa la funzione.', main: 'Questa è la funzione <code>main</code>, non <code>somma</code>.', call: 'Qui <code>somma</code> viene usata, non descritta.', printf: 'Qui si usa <code>printf</code>.' },
   ex: 'Un altro esempio: sul menu del ristorante c\'è «Pasta al pomodoro, 8 euro». Ti dice cosa ordinare e quanto costa, non la ricetta.',
   ok: 'Giusto: il prototipo finisce con <code>;</code> e non ha corpo.' },
 { q: '<b>Clicca il punto</b> dove <code>somma</code> viene usata.', a: ['call'],
   why: { proto: 'Il prototipo descrive soltanto: non fa partire niente.', def: 'Qui la funzione viene scritta, non usata.', main: 'Questa è un\'altra funzione.', printf: 'Anche questa è una chiamata, ma di <code>printf</code>.' },
   ex: 'Un altro esempio: scrivere il numero di un amico in rubrica non è telefonargli. Lo chiami quando premi il pulsante verde.',
   ok: 'Giusto: nella chiamata ci sono il nome e i valori tra parentesi.' },
 { q: '<b>Clicca una definizione</b>.', a: ['def', 'main'],
   why: { proto: 'Finisce con <code>;</code>: non c\'è il corpo.', call: 'Qui la funzione si usa: non c\'è un corpo.', printf: 'Qui <code>printf</code> si usa: la sua definizione è nella libreria C.' },
   ex: 'Un altro esempio: in un libro di cucina, la ricetta completa ha il titolo e tutti i passi. Il solo titolo nell\'indice non basta per cucinare.',
   ok: 'Giusto: intestazione più corpo tra graffe.' }];
const pieceCode = () => {
  const b = k => `<button class="lnbtn part p-${PIECES[k].tag}" data-p="${k}" tabindex="0">${esc(PIECES[k].name)}</button>`;
  const L = ['#include &lt;stdio.h&gt;', b('proto'), '', b('main'), `    int r = ${b('call')};`, `    ${b('printf')};`, '    return 0;', '}', '', b('def'), '    return a + b;', '}'];
  return `<div class="code fcode" role="group" aria-label="Un programma con la funzione somma">${L.map((l, i) => `<div class="ln"><span class="no">${i + 1}</span><span class="tx">${l}</span></div>`).join('')}</div>`;
};

/* ---- 2. Il passaggio dei parametri ---- */
// Il programma del laboratorio 0 della dispensa (1_funzioni.c), con le righe numerate come nel file.
const FN1 = ['#include&lt;stdio.h&gt;', 'int sottrazione(int, int);', 'int main(void){', '    int minuendo = 10;', '    int sottraendo = 3;', '    int risultato = sottrazione(minuendo, sottraendo);',
  '    printf("%d - %d = %d", minuendo, sottraendo, risultato);', '}', 'int sottrazione(int minuendo, int sottraendo){', '    return minuendo - sottraendo;', '}'];
// M = scatole di main, F = scatole di sottrazione (null = la funzione non è in corso), arrow = cosa si sposta.
const PAR = [
 {l:4,M:{minuendo:10},F:null,t:'Il programma parte da <code>main</code>. Nasce la scatola <code>minuendo</code>, con 10.'},
 {l:5,M:{minuendo:10,sottraendo:3},F:null,t:'Nasce <code>sottraendo</code>, con 3.'},
 {l:6,M:{minuendo:10,sottraendo:3},F:null,t:'La <b>chiamata</b> <code>sottrazione(minuendo, sottraendo)</code>. Prima si leggono i valori tra parentesi, in ordine: <b>10</b> e <b>3</b>.'},
 {l:9,M:{minuendo:10,sottraendo:3},F:{minuendo:10,sottraendo:3},t:'Si entra in <code>sottrazione</code>. Nascono le <b>sue</b> scatole, i <b>parametri</b>. Il primo valore va nel primo parametro, il secondo nel secondo. <b>È come una fotocopia:</b> la funzione riceve una copia dei valori, non le scatole di <code>main</code>. Hanno lo stesso nome, ma sono scatole diverse.'},
 {l:10,M:{minuendo:10,sottraendo:3},F:{minuendo:10,sottraendo:3},ret:7,t:'<code>return minuendo - sottraendo;</code> calcola 10 − 3 = 7 con le <b>sue</b> scatole e <b>riporta</b> 7 a chi l\'ha chiamata. <code>return</code> riporta un valore solo.'},
 {l:6,M:{minuendo:10,sottraendo:3,risultato:7},F:null,t:'Si torna in <code>main</code>, alla riga 6. Le scatole di <code>sottrazione</code> non esistono più. Il 7 riportato va nella nuova scatola <code>risultato</code>.'},
 {l:7,M:{minuendo:10,sottraendo:3,risultato:7},F:null,o:'10 - 3 = 7',t:'<code>printf</code> scrive i tre valori. Le scatole di <code>main</code> sono come prima: la funzione ha lavorato sulle sue copie.'}];
// Verifiche su un esempio diverso: i valori sono passati in un ordine che non è quello dei nomi.
const SCONTA = ['int sconta(int prezzo, int sconto){', '    prezzo = prezzo - sconto;', '    return prezzo;', '}', '', 'int main(void){', '    int prezzo = 50;', '    int sconto = 10;', '    int finale = sconta(sconto, prezzo);', '}'];
const BOXN = { 'm.prezzo':'prezzo di main', 'm.sconto':'sconto di main', 'm.finale':'finale di main', 'f.prezzo':'prezzo di sconta', 'f.sconto':'sconto di sconta' };
const PAR_CHECKS = [
 { q: 'Guarda la riga 9: <code>sconta(sconto, prezzo)</code>. I valori sono scritti in un altro ordine. <b>Clicca la scatola</b> che riceve 10.', a: ['f.prezzo'],
   why: { 'f.sconto': 'Il primo valore va nel <b>primo</b> parametro, qualunque sia il nome. Il primo valore è <code>sconto</code> (10), il primo parametro è <code>prezzo</code>.', 'm.sconto': 'Questa scatola contiene già 10, ma non riceve niente: è di <code>main</code>.', 'm.prezzo': 'Questa scatola è di <code>main</code>: la chiamata non la cambia.', 'm.finale': 'Questa scatola riceverà il risultato, alla fine.' },
   ex: 'Un altro esempio: in fila alla cassa conta la posizione, non il nome. Il primo della fila va alla prima cassa libera, anche se si chiama Ultimo.',
   ok: 'Giusto: conta l\'ordine. Il primo valore (10) va nel primo parametro, <code>prezzo</code> di <code>sconta</code>.' },
 { q: 'Riga 2: <code>prezzo = prezzo - sconto;</code>. <b>Clicca la scatola</b> che cambia.', a: ['f.prezzo'],
   why: { 'm.prezzo': 'La funzione ha solo una copia: la scatola di <code>main</code> non la può toccare.', 'f.sconto': 'Questa scatola si legge, ma non cambia.', 'm.sconto': 'È di <code>main</code>: la funzione non la vede.', 'm.finale': 'Riceverà il risultato più avanti, con <code>return</code>.' },
   ex: 'Un altro esempio: se scrivi sulla fotocopia di un compito, il foglio originale resta pulito.',
   ok: 'Giusto: cambia la copia, dentro la funzione. Il <code>prezzo</code> di <code>main</code> resta 50.' },
 { q: 'Riga 3: <code>return prezzo;</code>. <b>Clicca la scatola</b> che riceve il valore riportato.', a: ['m.finale'],
   why: { 'm.prezzo': '<code>return</code> non va nella scatola con lo stesso nome: va dove è scritta la chiamata, cioè in <code>finale</code>.', 'f.prezzo': 'Questa scatola sparisce quando la funzione finisce.', 'f.sconto': 'Questa scatola sparisce quando la funzione finisce.', 'm.sconto': 'Il valore riportato va dove è scritta la chiamata.' },
   ex: 'Un altro esempio: chiedi a un compagno di fare un calcolo. Lui ti dice il risultato e tu lo scrivi sul tuo quaderno, nel posto dove ti serve.',
   ok: 'Giusto: il valore riportato va a sinistra dell\'<code>=</code> della chiamata, in <code>finale</code>.' }];

/* ---- 4. Il file .h e la libreria ---- */
const LIB = {
 h:{name:'stdio.h',what:'Un file <b>header</b>. Contiene i <b>prototipi</b> di <code>printf</code> e di altre funzioni, per esempio <code>scanf</code>, che legge quello che scrivi con la tastiera. Il codice delle funzioni qui <b>non c\'è</b>.'},
 cc:{name:'compilatore',what:'Con <code>#include &lt;stdio.h&gt;</code> il preprocessore copia i prototipi nel tuo file. Il <b>compilatore</b> li usa per <b>controllare</b> le tue chiamate: numero e tipo dei valori.'},
 lib:{name:'libreria C',what:'La <b>libreria C</b>: il <b>codice</b> di <code>printf</code>, <code>scanf</code> e tante altre funzioni, già compilato in file oggetto.'},
 ld:{name:'linker',what:'Il <b>linker</b> prende dalla libreria il codice delle funzioni che usi e lo unisce al tuo file oggetto (<a href="#m1">Missione 1</a>).'}};
const LIB_CHECKS = [
 { q: 'Usi anche <code>scanf</code>. <b>Clicca dove</b> sta il suo prototipo.', a: ['h'],
   why: { lib: 'Nella libreria c\'è il codice già compilato, non il prototipo da copiare nel tuo file.', cc: 'Il compilatore usa il prototipo, ma lo riceve da un file.', ld: 'Il linker lavora con codice compilato, non con prototipi.' },
   ex: 'Un altro esempio: il libretto di istruzioni della lavatrice ti dice quali pulsanti ci sono. La lavatrice vera è un\'altra cosa.',
   ok: 'Giusto: <code>scanf</code> e <code>printf</code> hanno il prototipo in <code>stdio.h</code>.' },
 { q: '<b>Clicca chi controlla</b> che la chiamata a <code>scanf</code> sia scritta bene.', a: ['cc'],
   why: { h: '<code>stdio.h</code> è un file: non controlla niente da solo.', lib: 'La libreria contiene codice, non controlla il tuo.', ld: 'Il linker unisce i pezzi, ma non controlla le chiamate.' },
   ex: 'Un altro esempio: l\'insegnante corregge il compito confrontandolo con le regole. Le regole sono scritte nel libro, ma a usarle è l\'insegnante.',
   ok: 'Giusto: il compilatore controlla le chiamate con i prototipi.' },
 { q: '<b>Clicca dove</b> sta il codice di <code>scanf</code>.', a: ['lib'],
   why: { h: 'Nel file <code>.h</code> c\'è solo il prototipo.', cc: 'Il compilatore traduce il tuo codice, non quello delle funzioni di libreria.', ld: 'Il linker prende il codice da qualche parte: da dove?' },
   ex: 'Un altro esempio: il pane del panino non lo fai tu, lo compri dal panettiere già pronto.',
   ok: 'Giusto: il codice è nella libreria C, già compilato.' },
 { q: '<b>Clicca chi</b> mette il codice di <code>scanf</code> nel tuo programma.', a: ['ld'],
   why: { h: '<code>#include</code> copia solo il prototipo.', cc: 'Il compilatore lavora solo sul tuo file.', lib: 'La libreria contiene il codice, ma da sola non lo aggiunge al tuo programma.' },
   ex: 'Un altro esempio: chi monta un mobile prende le viti dalla scatola e le unisce al legno.',
   ok: 'Giusto: il linker, l\'ultima fase.' }];
const libPic = () => {
  const b = (k, cls, sub) => `<button class="obox part ${cls}" data-p="${k}" tabindex="0"><h4>${LIB[k].name}</h4><span class="blk${cls === 'lib' ? ' lib' : ''}">${sub}</span></button>`;
  return `<div class="olink" role="group" aria-label="Il file header, il compilatore, la libreria, il linker">
    ${b('h', '', 'prototipi')}<span class="arrow" aria-hidden="true">→</span>${b('cc', '', 'controlla le chiamate')}<span class="arrow" aria-hidden="true">·</span>${b('lib', 'lib', 'codice già compilato')}<span class="arrow" aria-hidden="true">→</span>${b('ld', '', 'unisce il codice')}</div>
    <p class="libbox">A sinistra quello che serve per <b>controllare</b>, a destra quello che serve per <b>eseguire</b>.</p>`;
};

/* ---- 5. Laboratorio ---- */
const LAB = [
 {id:'somma',t:'Somma',d:'Scrivi la funzione <code>somma</code> che riceve due interi <code>a</code> e <code>b</code> e restituisce <code>a + b</code>.',start:'int somma(int a, int b){\n    \n}',p:2,tests:[[2,3,5],[10,-4,6],[0,0,0]],hint:'Dentro le graffe serve una sola riga: <code>return a + b;</code>'},
 {id:'differenza',t:'Differenza',d:'Scrivi la funzione <code>differenza</code> che riceve <code>minuendo</code> e <code>sottraendo</code> e restituisce la differenza.',start:'int differenza(int minuendo, int sottraendo){\n    \n}',p:2,tests:[[10,3,7],[3,10,-7],[5,5,0]],hint:'<code>return minuendo - sottraendo;</code>'},
 {id:'quadrato',t:'Quadrato',d:'Scrivi da zero la funzione <code>quadrato</code>: riceve un intero <code>n</code> e restituisce <code>n</code> per <code>n</code>. Scrivi anche l\'intestazione.',start:'',p:1,tests:[[4,16],[-3,9],[0,0]],hint:'L\'intestazione è <code>int quadrato(int n)</code>. Nel corpo: <code>return n * n;</code>'},
 {id:'potenza',t:'Potenza (sfida)',d:'Scrivi la funzione <code>potenza</code>: riceve <code>base</code> ed <code>esponente</code> (interi, esponente ≥ 0) e restituisce base elevato a esponente. Ti serve un ciclo <code>for</code>: ripete delle istruzioni un certo numero di volte (lo vedrai nel percorso <a href="?progetto=c-flusso#m5">Decisioni e cicli</a>).',start:'int potenza(int base, int esponente){\n    int risultato = 1;\n    \n    return risultato;\n}',p:2,tests:[[2,3,8],[5,0,1],[3,4,81],[10,2,100]],hint:'Ripeti <code>esponente</code> volte: <code>for(int i = 0; i &lt; esponente; i++){ risultato = risultato * base; }</code>'}];

LI.mission('c-base', {
  id: 'm3', num: 3, nav: 'Funzioni', title: 'Le funzioni',
  desc: 'Prototipo, definizione, chiamata. Come una funzione riceve i valori. Il file .h e il linker.',
  html: String.raw`
 <h1>Missione 3 · Le funzioni</h1>
 <div class="goals"><h3>Cosa imparerai</h3><ul>
  <li>Distinguere <b>prototipo</b>, <b>definizione</b> e <b>chiamata</b>.</li>
  <li>Come una funzione <b>riceve i valori</b> (i parametri) e <b>riporta</b> il risultato.</li>
  <li>Perché serve il prototipo, e cosa fanno il file <code>.h</code> e il linker.</li>
  <li>Scrivere da solo una funzione semplice.</li></ul></div>

 <p>Una <b>funzione</b> è un gruppo di istruzioni con un nome. La scrivi una volta e la usi tutte le volte che serve. Nel codice di una funzione ci sono tre pezzi diversi: <span class="tag t-p">prototipo</span>, <span class="tag t-d">definizione</span>, <span class="tag t-c">chiamata</span>. Clicca ogni pezzo con il bordo.</p>
 <div id="g-m3a"></div>

 <div class="card lock" data-until="m3-cls"><p style="margin:0">La parte successiva si apre quando finisci <b>Prototipo, definizione, chiamata</b>, qui sopra.</p></div>
 <div data-after="m3-cls">
  <h2>Come la funzione riceve i valori</h2>
  <p>Tra le parentesi della definizione ci sono i <b>parametri</b>: le scatole dove la funzione riceve i valori. Questo è il programma <code>1_funzioni.c</code> del primo laboratorio. Premi «Avanti» e guarda le scatole.</p>
  <div id="g-m3b"></div>
  <div class="card lock" data-until="m3-par"><p style="margin:0">La parte successiva si apre quando finisci <b>Come la funzione riceve i valori</b>, qui sopra.</p></div>
 </div>

 <div data-after="m3-par">
  <h2>Perché serve il prototipo</h2>
  <p>Il compilatore legge il file <b>dall'alto in basso, una volta sola</b>. Quando arriva a una chiamata deve già conoscere la funzione, per controllare il <b>numero</b> e il <b>tipo</b> dei valori. Togli e rimetti le righe, poi premi «Compila».</p>
  <div class="pp2">
   <div><div class="code" id="wCode"></div>
    <label class="chk"><input type="checkbox" id="wInc" checked> riga 1: <code>#include &lt;stdio.h&gt;</code></label>
    <label class="chk"><input type="checkbox" id="wProto" checked> riga 2: prototipo <code>int somma(int, int);</code></label>
    <label class="chk"><input type="checkbox" id="wBad"> chiamata sbagliata: <code>somma(2)</code> invece di <code>somma(2, 3)</code></label>
    <button class="btn" id="wGo">Compila: gcc -o prova prova.c</button></div>
   <div><div class="gccout" id="wOut">Premi «Compila».</div><div class="note" id="wNote" aria-live="polite"></div></div>
  </div>

  <h2>Il file <code>.h</code> e la libreria</h2>
  <p><code>#include &lt;stdio.h&gt;</code> <b>non</b> mette nel programma il codice di <code>printf</code>: mette solo il suo prototipo. Il codice arriva dopo, con il linker. Clicca ogni scatola.</p>
  <div id="g-m3c"></div>
  <div class="card lock" data-until="m3-lib"><p style="margin:0">La parte successiva si apre quando finisci <b>Il file .h e la libreria</b>, qui sopra.</p></div>
 </div>

 <div data-after="m3-lib">
  <h2>Laboratorio: scrivi la tua funzione</h2>
  <p>Scegli una sfida. Scrivi <b>solo la definizione</b> della funzione. Premi «Prova»: la pagina chiama la tua funzione con alcuni valori e controlla il risultato.</p>
  <div class="row" id="labPick"></div>
  <div class="card" id="labBox"></div>

  <div class="card"><h3 style="margin-top:0">Prova sulla macchina vera</h3>
   <p>In laboratorio apri con vim <code>1_funzioni.c</code>, nella cartella del primo laboratorio.</p>
   <ol><li>Trova il prototipo, la definizione e la chiamata di <code>sottrazione</code>.</li>
    <li>Compila il programma in <code>bin</code> e avvialo. Cosa scrive?</li>
    <li>Nella chiamata scambia i due valori di posto. Prima di compilare, prova a dire cosa scriverà. Poi compila e avvia.</li>
    <li>Rimetti la chiamata com'era. Togli il prototipo e compila: cosa dice gcc?</li></ol>
   <details><summary>Se ti blocchi</summary><p>Il prototipo finisce con <code>;</code>, la definizione ha le graffe, la chiamata ha i valori tra parentesi. Per il punto 3 ricorda le scatole: conta l'ordine, non il nome. Per compilare usa la forma della <a href="#m0">Missione 0</a>, con il nome <code>1_funzioni</code>.</p></details></div>

  <details class="cpp"><summary>E in C++?</summary><div>
   <ul><li>Il prototipo (o la definizione) prima della chiamata è <b>obbligatorio</b>: senza, g++ dà sempre un errore, mai solo un warning.</li>
    <li><code>int somma();</code> in C++ vuol dire «<b>nessun</b> parametro». In C vuol dire «parametri non detti».</li>
    <li>Due funzioni possono avere lo <b>stesso nome</b>, se hanno parametri diversi: si chiama <i>overloading</i> (sovraccarico).</li>
    <li>Oltre alla copia, un parametro può essere un <b>riferimento</b>: <code>void azzera(int &amp;n)</code>. Con il riferimento non c'è la fotocopia: la funzione lavora sulla scatola di chi la chiama.</li></ul>
   <p style="margin:0">Lo vedrai nel percorso <a href="?progetto=cpp-base#home">Dal C al C++</a>.</p></div></details>
  <details class="deep"><summary>Approfondimenti</summary><div>
   <h4>Dalla dispensa</h4>
   <blockquote>«Le funzioni sono un blocco di codice, un insieme di istruzioni che vengono raggruppate e possono essere richiamate in qualsiasi momento all'interno di un programma.»
    <cite>2cornot2c, <a href="https://github.com/TheBitPoets/2cornot2c#funzioni">Funzioni</a></cite></blockquote>
   <p>La dispensa fa l'esempio della media dei voti: se la calcoli in tanti punti del programma, la scrivi una volta in una funzione e la chiami ogni volta.</p>
   <blockquote>«quando vengono forniti sia l'intestazione che il corpo (l'implementazione), si parla di definizione di funzione; se viene fornita solo l'intestazione (anche detta prototipo), si parla di dichiarazione di funzione.»
    <cite>2cornot2c, <a href="https://github.com/TheBitPoets/2cornot2c#funzioni">Funzioni</a></cite></blockquote>
   <h4>Per chi conosce le funzioni in matematica</h4>
   <p>Una funzione C con <code>return</code> assomiglia a una funzione matematica: <code>sottrazione(10, 3)</code> vale 7 come f(10, 3) = 7. Ma una funzione C può anche fare altro, come scrivere sullo schermo. E i parametri sono <b>copie</b>: per far cambiare a una funzione una variabile di <code>main</code> serve passarle l'<b>indirizzo</b> della scatola. Lo vedi con i puntatori, nei percorsi successivi.</p>
   <h4>Perché <code>main</code> finisce con <code>return 0</code></h4>
   <p><code>main</code> riporta un <code>int</code> al <b>sistema operativo</b>. Per convenzione 0 vuol dire «tutto bene», un altro numero «c'è stato un problema». Subito dopo aver avviato il programma, nel terminale lo leggi con <code>echo $?</code>.</p>
   <h4>Il prototipo di <code>printf</code></h4>
   <p>Con <code>gcc -E hello.c | grep printf</code> vedi le righe del file <code>.i</code> che contengono <code>printf</code>. Il simbolo <code>|</code> (si chiama <i>pipe</i>, «tubo») passa quello che scrive <code>gcc -E</code> al programma <code>grep</code>, che tiene solo le righe con quella parola. Tra queste c'è il prototipo copiato da <code>stdio.h</code>.</p></div></details>

  <div class="remember"><h3>Ricorda</h3><ul>
   <li><span class="tag t-p">prototipo</span> <code>int somma(int, int);</code> finisce con <code>;</code>. Va <b>prima</b> della chiamata.</li>
   <li><span class="tag t-d">definizione</span> intestazione più corpo tra <code>{ }</code>.</li>
   <li><span class="tag t-c">chiamata</span> <code>r = somma(2, 3);</code> usa la funzione.</li>
   <li>I parametri ricevono una <b>copia</b> dei valori, <b>in ordine</b>. <code>return</code> riporta un valore solo.</li>
   <li><code>.h</code> = prototipi, per il compilatore. Il codice della libreria lo aggiunge il linker.</li></ul></div>
 </div>
`,
  init() {
    const { $, $$, gameBox, give, hasStar, codeLines } = LI;
    const stars = LI.progress.stars;
    const H = (t, b) => `<h3 style="margin-top:0">${t}</h3>${b}`;

    /* ---- 1. Prototipo, definizione, chiamata ---- */
    $('#g-m3a').innerHTML = gameBox('m3-cls', 'm3', 'Prototipo, definizione, chiamata', 'Clicca ogni pezzo con il bordo. Poi fai la verifica.');
    LI.exploreCheck($('#g-m3a .gb'), {
      svg: pieceCode(), parts: PIECES, checks: PIECE_CHECKS, star: 'm3-cls', bar: false,
      start: '<p style="margin:0">Comincia dalla riga 2.</p>',
      show: k => H(`<code>${esc(PIECES[k].name)}</code>`, `<p style="margin:0">${PIECES[k].what}</p>`),
      // I colori dei pezzi dicono già cosa sono: durante la verifica si tolgono.
      onCheck: () => $$('#g-m3a .lnbtn').forEach(b => b.classList.add('plain')),
      done: '<p><b>Sai distinguere i tre pezzi di una funzione.</b> Sotto si è aperta la parte successiva.</p>' });
    $$('#g-m3a .lnbtn').forEach(b => b.addEventListener('click', () => { if (!b.closest('.gb').querySelector('.cstep.now')) $$('#g-m3a .lnbtn').forEach(x => x.classList.remove('plain')); }));

    /* ---- 2. Il passaggio dei parametri ---- */
    $('#g-m3b').innerHTML = gameBox('m3-par', 'm3', 'Come la funzione riceve i valori', 'Premi «Avanti» fino alla fine. Poi fai la verifica su un altro programma, cliccando le scatole.');
    const P = $('#g-m3b .gb');
    P.innerHTML = `<div class="sim tall"><div><div class="code pcode"></div>
       <div class="row"><button class="btn ghost" id="pBack">◀ Indietro</button><button class="btn" id="pNext">Avanti ▶</button><button class="btn" id="pCheck" hidden>Ho capito: verifica</button></div></div>
      <div class="mem pmem"></div></div><div class="detail pdet2" aria-live="polite" style="margin-top:12px"></div>`;
    const pq = s => P.querySelector(s), pdet = pq('.pdet2');
    const box = (n, v, c) => `<span class="boxv ${c}"><span class="bx">${v}</span><span class="nm">${n}</span></span>`;
    const frame = (title, o, c, extra = '') => `<div class="zone"><div class="zt">${title}</div>${o ? Object.entries(o).map(([k, v]) => box(k, v, c)).join('') || '<span class="zt">(ancora nessuna)</span>' : '<span class="zt">— la funzione non è in corso</span>'}${extra}</div>`;
    let pi = 0, pmode = 'learn', pci = 0, perr = 0;
    const learn = () => {
      const s = PAR[pi];
      codeLines(pq('.pcode'), FN1); pq('.pcode').querySelectorAll('.ln').forEach(l => l.classList.toggle('cur', +l.dataset.n === s.l));
      pq('.pmem').innerHTML = '<h4>Le scatole</h4>' + frame('di <code>main</code>', s.M, 'l') + frame('di <code>sottrazione</code> (i parametri)', s.F, 'l', s.ret ? `<p class="zt" style="margin:6px 0 0">riporta: <b>${s.ret}</b></p>` : '') + `<div class="zt">Schermo:</div><div class="gccout" style="min-height:36px">${s.o || ''}</div>`;
      pdet.style.borderLeftColor = 'var(--cc)';
      pdet.innerHTML = `<p class="howto" style="margin:0 0 6px">Passo ${pi + 1} di ${PAR.length}</p><p style="margin:0">${s.t}</p>`;
      pq('#pBack').disabled = pi === 0; pq('#pNext').disabled = pi === PAR.length - 1;
      if (pi === PAR.length - 1 || hasStar('m3-par')) pq('#pCheck').hidden = false;
      pq('#pCheck').textContent = hasStar('m3-par') ? 'Rifai la verifica' : 'Ho capito: verifica';
    };
    pq('#pNext').onclick = () => { pi++; learn(); };
    pq('#pBack').onclick = () => { pi--; learn(); };
    // La verifica: un altro programma (sconta). Le scatole sono pulsanti, senza valori: si ragiona sul codice.
    const PV = LI.checkSteps(pdet, { total: PAR_CHECKS.length, question: i => `<p>${PAR_CHECKS[i].q}</p>` });
    const checkPic = () => {
      codeLines(pq('.pcode'), SCONTA.map(esc));
      const b = (k, nm, c) => `<button class="boxv ${c} part" data-p="${k}" tabindex="0" aria-label="La scatola ${BOXN[k]}"><span class="bx">?</span><span class="nm">${nm}</span></button>`;
      pq('.pmem').innerHTML = `<h4>Le scatole</h4><div class="zone"><div class="zt">di <code>main</code></div>${b('m.prezzo', 'prezzo', 'l')}${b('m.sconto', 'sconto', 'l')}${b('m.finale', 'finale', 'l')}</div>
        <div class="zone"><div class="zt">di <code>sconta</code> (i parametri)</div>${b('f.prezzo', 'prezzo', 'l')}${b('f.sconto', 'sconto', 'l')}</div>`;
      LI.pcSvg.wire(pq('.pmem'), panswer);
    };
    const panswer = id => {
      if (pmode !== 'check') return;
      const c = PAR_CHECKS[pci]; LI.pcSvg.mark(pq('.pmem'), id);
      if (c.a.includes(id)) {
        pci++; perr = 0;
        if (pci < PAR_CHECKS.length) return PV.right(c.ok);
        // Dopo la verifica «Indietro» riporta al programma della dispensa, per rivederlo.
        pmode = 'learn'; give('m3-par'); pq('#pCheck').textContent = 'Rifai la verifica'; pq('#pCheck').hidden = false; pq('#pBack').disabled = false;
        PV.right(c.ok); PV.done('<p><b>Sai come una funzione riceve i valori e riporta il risultato.</b> Sotto si è aperta la parte successiva.</p>');
        return;
      }
      perr++;
      if (perr === 1) return PV.wrong(`<b>${BOXN[id]}</b>: non ancora. ${c.why[id] || ''}<br>${c.ex}`);
      LI.pcSvg.mark(pq('.pmem'), c.a[0]);
      PV.wrong(`<b>${BOXN[id]}</b>: no. ${c.why[id] || ''}<br>Ora è evidenziata la scatola giusta: <b>${BOXN[c.a[0]]}</b>. Cliccala tu.`);
    };
    pq('#pCheck').onclick = () => {
      pmode = 'check'; pci = 0; perr = 0; pq('#pCheck').hidden = true; pq('#pNext').disabled = pq('#pBack').disabled = true;
      checkPic(); pdet.style.borderLeftColor = 'var(--star)'; PV.start(); pq('.pmem .part').focus();
    };
    learn();

    /* ---- 3. Perché serve il prototipo (compilatore finto, nessuna stella) ---- */
    function wDraw() {
      const inc = $('#wInc').checked, pr = $('#wProto').checked, bad = $('#wBad').checked, off = '<span style="color:var(--soft)">// (riga tolta)</span>';
      codeLines($('#wCode'), [inc ? '#include &lt;stdio.h&gt;' : off, pr ? 'int somma(int, int);' : off, 'int main(void){', `    int r = somma(2${bad ? '' : ', 3'});`, '    printf("%d\\n", r);', '    return 0;', '}', 'int somma(int a, int b){', '    return a + b;', '}']);
    }
    ['wInc', 'wProto', 'wBad'].forEach(i => { $('#' + i).onchange = wDraw; }); wDraw();
    $('#wGo').onclick = () => {
      const inc = $('#wInc').checked, pr = $('#wProto').checked, bad = $('#wBad').checked, o = [], n = [];
      if (pr && bad) { o.push('<span style="color:#ff9b93">prova.c:4:13: error: too few arguments to function \'somma\'</span>', 'prova.c:2:5: note: declared here'); n.push('Il compilatore <b>conosce il prototipo</b>, quindi si accorge che manca un valore e si ferma con un <b>errore</b>. Il prototipo ti ha protetto.'); }
      if (!pr) { o.push('<span style="color:#ffd36b">prova.c:4:13: warning: implicit declaration of function \'somma\' [-Wimplicit-function-declaration]</span>'); n.push('Alla riga 4 il compilatore incontra <code>somma</code>, ma la definizione è più in basso (riga 8). Non sa com\'è fatta la funzione, quindi non può controllare la chiamata.' + (bad ? ' <b>Attenzione:</b> la chiamata sbagliata <code>somma(2)</code> passa senza errore, e il programma darà un risultato sbagliato.' : '')); }
      if (!inc) { o.push('<span style="color:#ffd36b">prova.c:5:5: warning: implicit declaration of function \'printf\' [-Wimplicit-function-declaration]</span>', 'prova.c:1:1: note: include \'&lt;stdio.h&gt;\' or provide a declaration of \'printf\''); n.push('Senza <code>#include &lt;stdio.h&gt;</code> manca il prototipo di <code>printf</code>. Il programma viene creato lo stesso, perché il <b>codice</b> di <code>printf</code> lo aggiunge il <b>linker</b> dalla libreria.'); }
      if (!o.length) { o.push('<span style="color:#4fd18b">(nessun messaggio: compilazione riuscita)</span>', '$ ./prova', '5'); n.push('Tutti i prototipi arrivano <b>prima</b> delle chiamate: il compilatore può controllare tutto.'); }
      else if (!(pr && bad)) o.push('', '<span style="color:#8fc1ff">Il file prova è stato creato, ma i warning vanno sempre corretti.</span>');
      if (!pr || !inc) n.push('<span style="color:var(--soft)">Con le versioni più recenti di gcc (dalla 14) una funzione senza dichiarazione è addirittura un <b>errore</b>.</span>');
      $('#wOut').innerHTML = '$ gcc -o prova prova.c\n' + o.join('\n'); $('#wNote').innerHTML = n.map(x => `<p style="margin:.3em 0">${x}</p>`).join('');
    };

    /* ---- 4. Il file .h e la libreria ---- */
    $('#g-m3c').innerHTML = gameBox('m3-lib', 'm3', 'Il file .h e la libreria', 'Clicca ogni scatola. Poi fai la verifica.');
    LI.exploreCheck($('#g-m3c .gb'), {
      svg: libPic(), parts: LIB, checks: LIB_CHECKS, star: 'm3-lib', bar: false, wide: true,
      start: '<p style="margin:0">Comincia da <code>stdio.h</code>, a sinistra.</p>',
      show: k => H(LIB[k].name, `<p style="margin:0">${LIB[k].what}</p>`),
      done: '<p><b>Sai dove stanno il prototipo e il codice di una funzione di libreria.</b> Sotto si è aperto il laboratorio.</p>' });

    /* ---- 5. Laboratorio: scrivi la tua funzione ---- */
    LAB.forEach(c => LI.regStar('m3-lab-' + c.id, 'm3'));
    let labCur = 0;
    $('#labPick').innerHTML = LAB.map((c, i) => `<button class="opt" data-i="${i}">${stars['m3-lab-' + c.id] ? '★ ' : ''}${c.t}</button>`).join('');
    $$('#labPick .opt').forEach(b => { b.onclick = () => labShow(+b.dataset.i); });
    function labShow(i) {
      labCur = i; const c = LAB[i]; $$('#labPick .opt').forEach((b, j) => { b.style.borderColor = j === i ? 'var(--cc)' : ''; });
      const lb = $('#labBox'); lb.dataset.star = 'm3-lab-' + c.id; lb.className = 'card game' + (stars['m3-lab-' + c.id] ? ' done' : '');
      lb.innerHTML = `<h3 style="margin-top:0"><span class="star">★</span>${c.t}</h3><p>${c.d}</p><textarea class="ed" id="labEd" spellcheck="false" style="min-height:170px" aria-label="Il tuo codice">${esc(c.start)}</textarea><div class="row"><button class="btn" id="labRun">Prova</button><button class="btn ghost" id="labHint">Aiuto</button></div><div class="fb" id="labHintBox"></div><div id="labRes"></div>`;
      $('#labHint').onclick = () => { const h = $('#labHintBox'); h.className = 'fb show ok'; h.innerHTML = c.hint; };
      $('#labEd').addEventListener('keydown', e => { if (e.key === 'Tab') { e.preventDefault(); const t = e.target, s = t.selectionStart; t.value = t.value.slice(0, s) + '    ' + t.value.slice(t.selectionEnd); t.selectionStart = t.selectionEnd = s + 4; } });
      $('#labRun').onclick = () => labRun(c);
    }
    function labRun(c) {
      const res = $('#labRes'), r = LI.cToJs($('#labEd').value, c);
      if (r.err) { res.innerHTML = `<div class="fb show ko">${r.err}</div>`; return; }
      LI.runCFunction(r, c.tests, (err, out) => {
        if (err) { res.innerHTML = `<div class="fb show ko">${{ noworker: 'Il tester non può partire in questo browser. Prova a compilare il codice con gcc in laboratorio.', timeout: 'La funzione non finisce mai: forse il ciclo <code>for</code> non si ferma. Controlla la condizione e l\'incremento <code>i++</code>.', noeval: 'Questo browser non permette di eseguire il codice. La forma della funzione è corretta: provala con gcc.' }[err.kind] || `C'è un errore nel codice. Controlla parentesi, nomi delle variabili e punti e virgola.<br><span class="mono" style="color:var(--soft)">${esc(err.msg)}</span>`}</div>`; return; }
        const rows = c.tests.map((t, k) => { const ok = out[k] === t[t.length - 1]; return `<tr><td class="mono">${c.id}(${t.slice(0, -1).join(', ')})</td><td>${t[t.length - 1]}</td><td>${out[k] === undefined ? 'niente' : esc(out[k])}</td><td style="color:${ok ? 'var(--ok)' : 'var(--no)'};font-weight:700">${ok ? '✓ giusto' : '✗ sbagliato'}</td></tr>`; });
        const all = c.tests.every((t, k) => out[k] === t[t.length - 1]);
        res.innerHTML = `<div class="scroll"><table style="border-collapse:collapse;margin-top:10px" cellpadding="6"><tr><th align="left">Chiamata</th><th align="left">Atteso</th><th align="left">Ottenuto</th><th></th></tr>${rows.join('')}</table></div><div class="fb show ${all ? 'ok' : 'ko'}">${all ? '<b>Funziona!</b> Hai scritto una funzione corretta.' : 'Alcuni risultati non sono giusti. Controlla il calcolo dentro la funzione.'}</div>`;
        if (all) { give('m3-lab-' + c.id); $('#labBox').classList.add('done'); $$('#labPick .opt')[labCur].textContent = '★ ' + c.t; }
      });
    }
    labShow(0);
  },
});
})((typeof window !== 'undefined' ? window : globalThis));
