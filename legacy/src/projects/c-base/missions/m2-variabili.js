/* Missione 2 del progetto c-base: le variabili e le loro proprietà.
   Metafora dichiarata, una sola: la variabile è una scatola con un'etichetta (la dispensa la disegna così).
   4 parti, una alla volta (regole 11 e 12 di AGENTS.md), tutte con verifiche cliccando il disegno:
   1. la riga int eta = 16; parte per parte (tipo, nome, valore)            -> stella m2-props
   2. dove si vede una variabile: il codice con le variabili da cliccare   -> stella m2-hunt
   3. quando esiste: il simulatore, poi verifiche sul simulatore fermo      -> stella m2-vis
   4. definizione e dichiarazione: due file con le righe da cliccare        -> stella m2-def
   Poi la prova sulla macchina vera con /lab/0_intro/2_variabili.c (senza comandi scritti).
   Il codice usa la funzione raddoppia prima della Missione 3: una riga la spiega e rimanda lì (scelta del docente). */
(function (root) {
const LI = root.LI;

/* ---- 1. La riga di una variabile ---- */
const LINE = {
 tipo:{name:'int',what:'<b>Tipo.</b> <code>int</code> vuol dire numero intero. Il tipo decide cosa può contenere la scatola e quanto è grande: di solito 4 byte per un <code>int</code>.'},
 id:{name:'eta',what:'<b>Identificatore</b>, cioè il nome. Nel codice scrivi <code>eta</code> ogni volta che vuoi leggere o cambiare il valore.'},
 val:{name:'= 16',what:'<b>Valore iniziale.</b> <code>= 16</code> mette il primo valore nella scatola. Non è una proprietà: il valore può cambiare mentre il programma gira.'},
 pv:{name:';',what:'Il <b>punto e virgola</b> chiude l\'istruzione, come il punto alla fine di una frase.'}};
const LINE_CHECKS = [
 { q: '<b>Clicca la parte</b> che decide quanto è grande la scatola.', a: ['tipo'],
   why: { id: 'Il nome non cambia la grandezza: <code>eta</code> o <code>anni</code> occuperebbero lo stesso spazio.', val: '16 è il contenuto, non la grandezza: anche 0 o 1000 stanno in un <code>int</code>.', pv: 'Il punto e virgola chiude solo l\'istruzione.' },
   ex: 'Un altro esempio: al supermercato è il cartone (da 6 o da 12) a decidere quante uova ci stanno, non le uova che ci metti.',
   ok: 'Giusto: il tipo decide che dato contiene la scatola e quanti byte occupa.' },
 { q: 'Più avanti il programma scrive <code>eta = 17;</code>. <b>Clicca la parte</b> della riga che cambia.', a: ['val'],
   why: { tipo: 'Il tipo resta lo stesso per tutta la vita della variabile.', id: 'Il nome resta lo stesso: è proprio con il nome che ritrovi la scatola.', pv: 'Il punto e virgola chiude solo l\'istruzione.' },
   ex: 'Un altro esempio: l\'armadietto della palestra ha sempre lo stesso numero, ma quello che c\'è dentro cambia ogni giorno.',
   ok: 'Giusto: il valore cambia, la scatola e il nome restano.' },
 { q: '<b>Clicca la parte</b> che scrivi ogni volta che vuoi usare la variabile.', a: ['id'],
   why: { tipo: 'Il tipo si scrive solo una volta, quando crei la variabile.', val: 'Il valore è quello che c\'è dentro, e può cambiare.', pv: 'Il punto e virgola chiude solo l\'istruzione.' },
   ex: 'Un altro esempio: per chiamare un compagno usi il suo nome, non la sua altezza.',
   ok: 'Giusto: il nome ti porta alla scatola.' }];
const linePic = () => `<div class="anat" role="group" aria-label="La riga int eta = 16;">${Object.entries(LINE).map(([k, p]) => `<button class="part" data-p="${k}" tabindex="0">${LI.esc(p.name)}</button>`).join('')}</div>`;

/* ---- 2 e 3. Il codice con le variabili ---- */
const CODE = [
 '#include &lt;stdio.h&gt;',
 'int @contatore@ = 0;',
 '',
 'int raddoppia(int @n@){',
 '    int @risultato@ = n * 2;',
 '    contatore = contatore + 1;',
 '    return risultato;',
 '}',
 '',
 'int main(void){',
 '    int @x@ = 5;',
 '    int @y@ = raddoppia(x);',
 '    printf("%d %d\\n", y, contatore);',
 '    return 0;',
 '}'];
// g = globale; from/to = righe in cui il nome si può usare.
const VARS = {
 contatore:{name:'contatore',g:1,from:2,to:15,w:'È scritta <b>fuori</b> da tutte le funzioni: è <span class="tag t-g">globale</span>. Si può usare dalla riga 2 fino alla fine del file: la usano sia <code>raddoppia</code> sia <code>main</code>.'},
 n:{name:'n',g:0,from:4,to:8,w:'È tra le parentesi di <code>raddoppia</code>: è un <b>parametro</b>, e i parametri sono variabili <span class="tag t-l">locali</span> della funzione. Si può usare solo dentro <code>raddoppia</code>, righe 4–8.'},
 risultato:{name:'risultato',g:0,from:5,to:8,w:'È dentro le graffe di <code>raddoppia</code>: è <span class="tag t-l">locale</span>. Si può usare dalla riga 5 alla riga 8.'},
 x:{name:'x',g:0,from:11,to:15,w:'È dentro le graffe di <code>main</code>: è <span class="tag t-l">locale</span>. Si può usare dalla riga 11 alla 15. <code>raddoppia</code> non la vede.'},
 y:{name:'y',g:0,from:12,to:15,w:'È dentro le graffe di <code>main</code>: è <span class="tag t-l">locale</span>. Si può usare dalla riga 12 alla 15.'}};
const codeHtml = cls => `<div class="code hunt ${cls}" role="group" aria-label="Il codice del programma">${CODE.map((l, i) =>
  `<div class="ln" data-n="${i + 1}"><span class="no">${i + 1}</span><span class="tx">${l.replace(/@(\w+)@/g, (m, v) => `<button class="vbtn part" data-p="${v}" tabindex="0">${v}</button>`)}</span></div>`).join('')}</div>`;
const HUNT_CHECKS = [
 { q: '<b>Clicca la variabile</b> globale.', a: ['contatore'],
   why: { n: '<code>n</code> è tra le parentesi di <code>raddoppia</code>: è di quella funzione.', risultato: 'È dentro le graffe di <code>raddoppia</code>.', x: 'È dentro le graffe di <code>main</code>.', y: 'È dentro le graffe di <code>main</code>.' },
   ex: 'Un altro esempio: l\'orologio del corridoio lo vedono tutte le classi. L\'orologio sulla cattedra lo vede solo una classe.',
   ok: 'Giusto: <code>contatore</code> è fuori da tutte le funzioni.' },
 { q: '<b>Clicca una variabile</b> che <code>raddoppia</code> non può usare.', a: ['x', 'y'],
   why: { contatore: 'È globale ed è scritta sopra <code>raddoppia</code>: <code>raddoppia</code> la vede.', n: 'È proprio di <code>raddoppia</code>.', risultato: 'È proprio di <code>raddoppia</code>.' },
   ex: 'Un altro esempio: in un condominio non apri la cassetta della posta di un altro appartamento, anche se è sullo stesso piano.',
   ok: 'Giusto: le locali di <code>main</code> si vedono solo dentro le graffe di <code>main</code>.' },
 { q: '<b>Clicca una variabile</b> che <code>main</code> non può usare.', a: ['n', 'risultato'],
   why: { contatore: 'È globale: <code>main</code> la vede, infatti la stampa alla riga 13.', x: 'È di <code>main</code>.', y: 'È di <code>main</code>.' },
   ex: 'Un altro esempio: l\'astuccio del compagno di banco è vicino a te, ma è suo.',
   ok: 'Giusto: le locali di <code>raddoppia</code> si vedono solo dentro <code>raddoppia</code>.' }];
// Il simulatore: riga che sta per essere eseguita, variabili esistenti (G globali, M di main, R di raddoppia), schermo.
const SIM = [
 {l:2,G:{contatore:0},M:null,R:null,o:'',t:'Il programma parte. <b>Prima</b> di <code>main</code> viene creata la <span class="tag t-g">globale</span> <code>contatore</code>, con valore 0.'},
 {l:10,G:{contatore:0},M:{},R:null,o:'',t:'Il programma entra in <code>main</code>. Le sue variabili locali non esistono ancora.'},
 {l:11,G:{contatore:0},M:{x:5},R:null,o:'',t:'Viene creata la <span class="tag t-l">locale</span> <code>x</code>, con valore 5.'},
 {l:4,G:{contatore:0},M:{x:5},R:{n:5},o:'',t:'Riga 12: <code>main</code> chiama <code>raddoppia(x)</code>. Si entra nella funzione: viene creato <code>n</code>, con una <b>copia</b> del valore di <code>x</code>.'},
 {l:5,G:{contatore:0},M:{x:5},R:{n:5,risultato:10},o:'',t:'Viene creata la locale <code>risultato</code> = 5 * 2 = 10.'},
 {l:6,G:{contatore:1},M:{x:5},R:{n:5,risultato:10},o:'',t:'<code>raddoppia</code> può usare <code>contatore</code>, perché è globale. Ora vale 1.'},
 {l:7,G:{contatore:1},M:{x:5},R:{n:5,risultato:10},o:'',t:'<code>return risultato;</code> riporta 10 a <code>main</code>.'},
 {l:12,G:{contatore:1},M:{x:5,y:10},R:null,o:'',t:'<code>raddoppia</code> è finita: <code>n</code> e <code>risultato</code> <b>non esistono più</b>. In <code>main</code> nasce <code>y</code>, con il valore riportato (10).'},
 {l:13,G:{contatore:1},M:{x:5,y:10},R:null,o:'10 1',t:'<code>printf</code> scrive sullo schermo <code>y</code> e <code>contatore</code>.'},
 {l:15,G:{contatore:1},M:null,R:null,o:'10 1',t:'<code>main</code> finisce: <code>x</code> e <code>y</code> non esistono più.'},
 {l:0,G:null,M:null,R:null,o:'10 1',t:'Il programma è finito: anche la globale <code>contatore</code> non esiste più.'}];
const LIFE_CHECKS = [
 { at: 7, q: 'Il programma è alla riga 12: <code>raddoppia</code> è finita. <b>Clicca una variabile</b> che non esiste più.', a: ['n', 'risultato'],
   why: { contatore: 'È globale: esiste fino alla fine del programma.', x: '<code>x</code> è di <code>main</code>, e <code>main</code> non è finita.', y: '<code>y</code> nasce proprio alla riga 12, la riga gialla.' },
   ex: 'Un altro esempio: il biglietto di un concerto vale solo durante il concerto. La tessera della biblioteca vale tutto l\'anno.',
   ok: 'Giusto: le locali di <code>raddoppia</code> spariscono quando la funzione finisce.' },
 { at: 0, q: 'Il programma è appena partito: <code>main</code> non è ancora cominciata. <b>Clicca la variabile</b> che esiste già.', a: ['contatore'],
   why: { x: '<code>x</code> nasce solo quando il programma arriva alla riga 11.', y: '<code>y</code> nasce solo alla riga 12.', n: '<code>n</code> nasce solo quando qualcuno chiama <code>raddoppia</code>.', risultato: '<code>risultato</code> nasce solo dentro <code>raddoppia</code>.' },
   ex: 'Un altro esempio: le luci delle scale si accendono prima che arrivi qualcuno. Le luci di una stanza, solo quando ci entri.',
   ok: 'Giusto: le globali nascono prima di <code>main</code>.' },
 { at: 5, q: 'Se <code>main</code> chiamasse <code>raddoppia</code> una seconda volta: <b>clicca la variabile</b> che ricorda ancora qualcosa della prima chiamata.', a: ['contatore'],
   why: { risultato: 'Una locale nasce di nuovo a ogni chiamata: non ricorda niente.', n: 'Una locale nasce di nuovo a ogni chiamata: non ricorda niente.', x: '<code>x</code> esiste ancora, ma è di <code>main</code>: dentro non c\'è niente della chiamata.', y: '<code>y</code> riceve solo il risultato, alla fine.' },
   ex: 'Un altro esempio: la lavagna di un\'aula viene cancellata a ogni lezione. Il registro di classe invece tiene tutto l\'anno.',
   ok: 'Giusto: <code>contatore</code> vive per tutto il programma, quindi conta le chiamate.' }];

/* ---- 4. Definizione e dichiarazione ---- */
const DEF = {
 def:{name:'int record = 0;',what:'<b>Definizione</b> di una variabile globale: <b>crea la scatola</b> <code>record</code>. In tutto il programma c\'è una sola definizione per ogni globale.'},
 dich:{name:'extern int record;',what:'<b>Dichiarazione.</b> <code>extern</code> vuol dire «esiste da un\'altra parte». Dice al compilatore il nome e il tipo, ma <b>non crea</b> una scatola: <code>main.c</code> userà la scatola creata in <code>punteggio.c</code>.'},
 loc:{name:'int punti = 3;',what:'Una variabile <b>locale</b> di <code>main</code>. Per le locali la stessa riga è <b>definizione e dichiarazione insieme</b>: crea la scatola e annuncia nome e tipo.'}};
const DEF_CHECKS = [
 { q: '<b>Clicca la riga</b> che crea la scatola di <code>record</code>.', a: ['def'],
   why: { dich: '<code>extern</code> annuncia soltanto: «esiste da un\'altra parte».', loc: 'Questa riga crea una scatola, ma si chiama <code>punti</code>.' },
   ex: 'Un altro esempio: il numero di telefono di un amico scritto in rubrica non è l\'amico. È un modo per arrivare a lui.',
   ok: 'Giusto: la definizione crea la memoria.' },
 { q: '<b>Clicca la riga</b> che annuncia <code>record</code> senza creare memoria.', a: ['dich'],
   why: { def: 'Questa riga crea la scatola: è la definizione.', loc: 'Questa riga crea una scatola nuova, <code>punti</code>.' },
   ex: 'Un altro esempio: il cartello «Bagni al primo piano» non è un bagno. Ti dice che c\'è, e dove.',
   ok: 'Giusto: con <code>extern</code> il compilatore sa che <code>record</code> esiste, in un altro file.' },
 { q: '<b>Clicca una riga</b> che è definizione e dichiarazione insieme.', a: ['loc', 'def'],
   why: { dich: 'Questa riga annuncia soltanto: non crea niente.' },
   ex: 'Un altro esempio: quando un compagno nuovo si presenta, ti dice il suo nome e intanto è lì, in classe. Annuncio e presenza insieme.',
   ok: 'Giusto: ogni definizione annuncia anche nome e tipo. Per le locali è sempre così.' }];
const defPic = () => {
  const b = k => `<button class="lnbtn part" data-p="${k}" tabindex="0">${LI.esc(DEF[k].name)}</button>`;
  return `<div class="two" role="group" aria-label="Due file dello stesso programma">
   <div class="code fcode"><div class="fname">punteggio.c</div><div class="ln"><span class="tx">${b('def')}</span></div></div>
   <div class="code fcode"><div class="fname">main.c</div><div class="ln"><span class="tx">${b('dich')}</span></div><div class="ln"><span class="tx">int main(void){</span></div><div class="ln"><span class="tx">    ${b('loc')}</span></div><div class="ln"><span class="tx">    ...</span></div><div class="ln"><span class="tx">}</span></div></div></div>`;
};

LI.mission('c-base', {
  id: 'm2', num: 2, nav: 'Variabili', title: 'Variabili e proprietà',
  desc: 'Tipo, identificatore, visibilità, tempo di vita. Globali e locali. Definizione e dichiarazione.',
  html: String.raw`
 <h1>Missione 2 · Le variabili e le loro proprietà</h1>
 <div class="goals"><h3>Cosa imparerai</h3><ul>
  <li>Le 4 proprietà di una variabile: <b>tipo</b>, <b>identificatore</b>, <b>visibilità</b> (<i>scope</i>), <b>tempo di vita</b>.</li>
  <li>Riconoscere le variabili <b>globali</b> e <b>locali</b>.</li>
  <li>La differenza tra <b>definizione</b> e <b>dichiarazione</b>.</li></ul></div>

 <p>Una variabile è una <b>zona di memoria con un nome</b>. <b>È come una scatola con un'etichetta:</b> il tipo dice quanto è grande, l'etichetta è il nome, dentro c'è il valore. Clicca ogni parte della riga.</p>
 <div id="g-m2a"></div>

 <div class="card lock" data-until="m2-props"><p style="margin:0">La parte successiva si apre quando finisci <b>La riga di una variabile</b>, qui sopra.</p></div>
 <div data-after="m2-props">
  <h2>Dove si vede: globali e locali</h2>
  <p>La <b>visibilità</b> sono le righe in cui puoi usare il nome. In inglese si chiama <b><i>scope</i></b> (si legge «scòup»): la trovi così nella dispensa e in molti testi di informatica. Dipende da <b>dove</b> scrivi la variabile:</p>
  <div class="grid2">
   <div class="card" style="border-top:6px solid var(--glob)"><h3 style="margin-top:0"><span class="tag t-g">Globale</span></h3><p style="margin:0">Fuori da tutte le funzioni. Si vede dalla sua riga fino alla fine del file.</p><p class="howto" style="margin:6px 0 0">Nella dispensa: <i>file scope</i>, visibile nel file.</p></div>
   <div class="card" style="border-top:6px solid var(--loc)"><h3 style="margin-top:0"><span class="tag t-l">Locale</span></h3><p style="margin:0">Dentro un <b>blocco</b>: le righe tra <code>{</code> e <code>}</code>, per esempio il corpo di una funzione. Si vede dalla sua riga fino alla <code>}</code> che chiude.</p><p class="howto" style="margin:6px 0 0">Nella dispensa: <i>block scope</i>, visibile nel blocco.</p></div></div>
  <p>Nel codice qui sotto c'è una <b>funzione</b>, <code>raddoppia</code>: un pezzo di programma con un nome, che riceve un numero tra parentesi e restituisce il doppio. Le funzioni le vedi bene nella <a href="#m3">Missione 3</a>. Clicca ogni variabile: le righe colorate sono quelle dove si può usare.</p>
  <div id="g-m2b"></div>
  <div class="card lock" data-until="m2-hunt"><p style="margin:0">La parte successiva si apre quando finisci <b>Dove si vede</b>, qui sopra.</p></div>
 </div>

 <div data-after="m2-hunt">
  <h2>Quando esiste: il tempo di vita</h2>
  <p>Il <b>tempo di vita</b> è il periodo in cui la scatola esiste in memoria, mentre il programma gira. Premi «Avanti»: la riga gialla è quella che il programma sta eseguendo, a destra vedi le scatole che esistono in quel momento.</p>
  <div id="g-m2c"></div>
  <div class="card lock" data-until="m2-vis"><p style="margin:0">La parte successiva si apre quando finisci <b>Quando esiste</b>, qui sopra.</p></div>
 </div>

 <div data-after="m2-vis">
  <h2>Definizione e dichiarazione</h2>
  <p>La <b>definizione</b> crea la scatola. La <b>dichiarazione</b> dice solo al compilatore che la scatola esiste, con quel nome e quel tipo. Serve quando un programma è fatto da più file (<a href="#m4">Missione 4</a>). Clicca ogni riga.</p>
  <div id="g-m2d"></div>
 </div>

 <div data-after="m2-def">
  <div class="card"><h3 style="margin-top:0">Prova sulla macchina vera</h3>
   <p>In laboratorio apri con vim il file <code>2_variabili.c</code> del primo laboratorio. Il programma è più lungo, ma le regole sono le stesse.</p>
   <ol><li>Trova le due variabili <b>globali</b>.</li><li>Trova le variabili <b>locali</b> di <code>main</code>.</li><li>La funzione <code>somma</code> quali di queste può usare?</li><li>Compila il programma in <code>bin</code> e avvialo.</li></ol>
   <p>Poi chiediti: cosa era diverso rispetto alla simulazione? Cosa era uguale?</p>
   <details><summary>Se ti blocchi</summary><p>Guarda dove sono scritte le variabili: fuori da tutte le funzioni, oppure tra le graffe di <code>main</code>. Il comando per compilare ha la stessa forma della <a href="#m0">Missione 0</a>, con il nome <code>2_variabili</code>.</p></details></div>

  <details class="cpp"><summary>E in C++?</summary><div>
   <p>Tipo, nome, visibilità e tempo di vita; globali e locali; definizione e dichiarazione con <code>extern</code>: in C++ è <b>tutto uguale</b>.</p>
   <p style="margin:0">In più il C++ ha da sempre il tipo <code>bool</code>: una scatola che contiene solo <code>true</code> (vero) o <code>false</code> (falso).</p></div></details>
  <details class="deep"><summary>Approfondimenti</summary><div>
   <h4>Dalla dispensa</h4>
   <blockquote>«Una variabile è una locazione di memoria a cui è stato associato un identificatore, cioè un nome per referenziare nel codice quella cella di memoria.»
    <cite>2cornot2c, <a href="https://github.com/TheBitPoets/2cornot2c#variabili">Variabili</a></cite></blockquote>
   <p>«Locazione» e «cella» sono la scatola di questa missione.</p>
   <blockquote>«L'uso di variabili globali per comunicare con le funzioni è scorretto ed è stato mostrato solo come esempio per introdurre le variabili globali.»
    <cite>2cornot2c, <a href="https://github.com/TheBitPoets/2cornot2c#variabili">Variabili</a></cite></blockquote>
   <p>In <code>2_variabili.c</code> le funzioni leggono <code>primo</code> e <code>secondo</code>, che sono globali. Il modo giusto è passare i valori tra parentesi, come <code>raddoppia(x)</code>: lo vedi nella <a href="#m3">Missione 3</a>.</p>
   <h4>Lo scope nella dispensa</h4>
   <p>La dispensa dedica una sezione a ogni tipo di scope: <a href="https://github.com/TheBitPoets/2cornot2c#block-scope">Block scope</a> (le locali di questa missione) e <a href="https://github.com/TheBitPoets/2cornot2c#file-scope">File scope</a> (le globali). Lì trovi anche il <i>linkage</i>, che dice se una globale si vede dagli altri file: è il lavoro di <code>extern</code>.</p>
   <h4>Una locale senza valore</h4>
<pre><code>int main(void){
    int totale;          /* nessun valore iniziale */
    totale = totale + 5; /* SBAGLIATO: quanto valeva totale? */
}</code></pre>
   <p>Una globale senza valore parte da 0. Una locale no: dentro c'è un valore qualsiasi, e il risultato può cambiare da un'esecuzione all'altra. Dai sempre un valore iniziale: <code>int totale = 0;</code>.</p>
   <h4>Quanti byte occupa un tipo</h4>
   <p>Ogni tipo occupa un certo numero di byte (1 byte = 8 bit). Lo chiedi con <code>sizeof</code>: <code>printf("%zu\n", sizeof(int));</code> di solito scrive 4. Valori tipici: <code>char</code> 1 byte, <code>int</code> 4, <code>double</code> 8. I tipi li vedi nel percorso «Dati e operatori».</p></div></details>

  <div class="remember"><h3>Ricorda</h3><ul>
   <li>Una variabile ha <b>tipo</b>, <b>nome</b>, <b>visibilità</b> o <i>scope</i> (<b>dove</b> si usa), <b>tempo di vita</b> (<b>quando</b> esiste).</li>
   <li><span class="tag t-g">globale</span> fuori dalle funzioni: si vede dalla sua riga alla fine del file, vive per tutto il programma.</li>
   <li><span class="tag t-l">locale</span> dentro <code>{ }</code> (anche i parametri): si vede solo lì, vive solo mentre la funzione gira.</li>
   <li>Definizione = crea la scatola. Dichiarazione = annuncia nome e tipo, senza creare.</li></ul></div>
 </div>
`,
  init() {
    const { $, gameBox, give, hasStar } = LI;
    const H = (t, b) => `<h3 style="margin-top:0">${t}</h3>${b}`;

    /* ---- 1. La riga di una variabile ---- */
    $('#g-m2a').innerHTML = gameBox('m2-props', 'm2', 'La riga di una variabile', 'Clicca ogni parte della riga. Poi fai la verifica.');
    LI.exploreCheck($('#g-m2a .gb'), {
      svg: linePic(), parts: LINE, checks: LINE_CHECKS, star: 'm2-props', bar: false, wide: true,
      start: '<p style="margin:0">Comincia da <code>int</code>.</p>',
      show: k => H(`<code>${LI.esc(LINE[k].name)}</code>`, `<p style="margin:0">${LINE[k].what}</p>`) + (k === 'pv' ? '' : '<p class="howto" style="margin:8px 0 0">Visibilità e tempo di vita non si leggono in questa riga: dipendono da <b>dove</b> la scrivi. Li vedi nelle parti dopo.</p>'),
      done: '<p><b>Sai leggere la riga di una variabile.</b> Sotto si è aperta la parte successiva.</p>' });

    /* ---- 2. Dove si vede ---- */
    $('#g-m2b').innerHTML = gameBox('m2-hunt', 'm2', 'Dove si vede', 'Clicca ogni variabile con il bordo. Poi fai la verifica.');
    const HB = $('#g-m2b .gb');
    // Le righe colorate mostrano dove si può usare la variabile scelta; il colore dice globale o locale.
    const paint = k => {
      HB.querySelectorAll('.ln').forEach(l => { const n = +l.dataset.n, v = VARS[k]; l.classList.remove('scope-g', 'scope-l'); if (v && n >= v.from && n <= v.to) l.classList.add(v.g ? 'scope-g' : 'scope-l'); });
      if (k) HB.querySelector(`.vbtn[data-p="${k}"]`).classList.add(VARS[k].g ? 'g' : 'l');
    };
    LI.exploreCheck(HB, {
      svg: codeHtml(''), parts: VARS, checks: HUNT_CHECKS, star: 'm2-hunt', bar: false, wide: true,
      // Durante la verifica i colori darebbero la risposta: si tolgono, si ragiona su dove è scritta la variabile.
      onCheck: () => { paint(null); HB.querySelectorAll('.vbtn').forEach(b => b.classList.remove('g', 'l')); },
      start: '<p style="margin:0">Comincia da <code>contatore</code>, alla riga 2.</p>',
      show: k => { paint(k); return H(`<code>${k}</code>`, `<p style="margin:0">${VARS[k].w}</p>`); },
      done: '<p><b>Sai dove si vede una variabile.</b> Sotto si è aperta la parte successiva.</p>' });

    /* ---- 3. Quando esiste: simulatore, poi verifiche con il simulatore fermo ---- */
    $('#g-m2c').innerHTML = gameBox('m2-vis', 'm2', 'Quando esiste', 'Premi «Avanti» fino alla fine. Poi fai la verifica: si risponde cliccando le variabili nel codice.');
    const S = $('#g-m2c .gb');
    S.innerHTML = `<div class="sim"><div>${codeHtml('simc')}
       <div class="row"><button class="btn ghost" id="simBack">◀ Indietro</button><button class="btn" id="simNext">Avanti ▶</button><button class="btn" id="simCheck" hidden>Ho capito: verifica</button></div></div>
      <div class="mem"><h4>Memoria</h4>
       <div class="zone"><div class="zt">Globali</div><div class="zG"></div></div>
       <div class="zone"><div class="zt">Locali di <code>main</code></div><div class="zM"></div></div>
       <div class="zone"><div class="zt">Locali di <code>raddoppia</code></div><div class="zR"></div></div>
       <div class="zt">Schermo:</div><div class="gccout sScreen" style="min-height:36px"></div></div></div>
      <div class="detail sdet" aria-live="polite" style="margin-top:12px"></div>`;
    const sdet = S.querySelector('.sdet'), q = s => S.querySelector(s);
    const boxes = (o, c) => o ? Object.entries(o).map(([k, v]) => `<span class="boxv ${c}"><span class="bx">${v}</span><span class="nm">${k}</span></span>`).join('') || '<span class="zt">(ancora nessuna)</span>' : '<span class="zt">—</span>';
    let si = 0, mode = 'sim', ci = 0, errs = 0;
    const state = () => {
      const s = SIM[si];
      S.querySelectorAll('.ln').forEach(l => l.classList.toggle('cur', +l.dataset.n === s.l));
      q('.zG').innerHTML = boxes(s.G, 'g'); q('.zM').innerHTML = boxes(s.M, 'l'); q('.zR').innerHTML = boxes(s.R, 'l'); q('.sScreen').textContent = s.o;
    };
    const step = () => {
      state();
      sdet.style.borderLeftColor = 'var(--cc)';
      sdet.innerHTML = `<p class="howto" style="margin:0 0 6px">Passo ${si + 1} di ${SIM.length}</p><p style="margin:0">${SIM[si].t}</p>`;
      q('#simNext').disabled = si === SIM.length - 1; q('#simBack').disabled = si === 0;
      if (si === SIM.length - 1 || hasStar('m2-vis')) q('#simCheck').hidden = false;
      q('#simCheck').textContent = hasStar('m2-vis') ? 'Rifai la verifica' : 'Ho capito: verifica';
    };
    q('#simNext').onclick = () => { if (mode !== 'sim') return; si++; step(); };
    q('#simBack').onclick = () => { if (mode !== 'sim') return; si--; step(); };
    const V = LI.checkSteps(sdet, { total: LIFE_CHECKS.length, question: i => `<p>${LIFE_CHECKS[i].q}</p>` });
    const mark = id => LI.pcSvg.mark(S, id);
    // Durante una domanda la memoria è coperta: si vede solo la riga gialla, e si ragiona su quella.
    const ask = () => { si = LIFE_CHECKS[ci].at; state(); mark(null); ['.zG', '.zM', '.zR'].forEach(z => { q(z).innerHTML = '<span class="zt">?</span>'; }); };
    q('#simCheck').onclick = () => {
      mode = 'check'; ci = 0; errs = 0; q('#simCheck').hidden = true; q('#simNext').disabled = q('#simBack').disabled = true;
      sdet.style.borderLeftColor = 'var(--star)'; V.start(); ask(); S.querySelector('.vbtn').focus();
    };
    LI.pcSvg.wire(S, id => {
      if (mode !== 'check') { sdet.style.borderLeftColor = 'var(--cc)'; sdet.innerHTML = `<p style="margin:0">Prima arriva alla fine con «Avanti». Poi la verifica si fa cliccando le variabili.</p>`; return; }
      const c = LIFE_CHECKS[ci]; mark(id);
      if (c.a.includes(id)) {
        ci++; errs = 0;
        if (ci < LIFE_CHECKS.length) { V.right(c.ok); return ask(); }
        // La verifica resta visibile: il simulatore torna all'ultimo passo senza riscrivere la spiegazione.
        mode = 'sim'; si = SIM.length - 1; state(); q('#simBack').disabled = false; q('#simCheck').hidden = false;
        give('m2-vis'); q('#simCheck').textContent = 'Rifai la verifica'; V.right(c.ok); V.done('<p><b>Sai quando esiste una variabile.</b> Sotto si è aperta la parte successiva.</p>');
        return;
      }
      errs++;
      if (errs === 1) return V.wrong(`<b>${id}</b>: non ancora. ${c.why[id] || ''}<br>${c.ex}`);
      mark(c.a[0]); V.wrong(`<b>${id}</b>: no. ${c.why[id] || ''}<br>Nel codice ora è evidenziata la risposta giusta: <b>${c.a[0]}</b>. Cliccala tu.`);
    });
    step();

    /* ---- 4. Definizione e dichiarazione ---- */
    $('#g-m2d').innerHTML = gameBox('m2-def', 'm2', 'Definizione e dichiarazione', 'Clicca ogni riga con il bordo. Poi fai la verifica.');
    LI.exploreCheck($('#g-m2d .gb'), {
      svg: defPic(), parts: DEF, checks: DEF_CHECKS, star: 'm2-def', bar: false, wide: true,
      start: '<p style="margin:0">Un programma fatto da due file. Comincia da <code>punteggio.c</code>, a sinistra.</p>',
      show: k => H(`<code>${LI.esc(DEF[k].name)}</code>`, `<p style="margin:0">${DEF[k].what}</p>`),
      done: '<p><b>Sai distinguere definizione e dichiarazione.</b> Sotto trovi la prova sulla macchina vera e il riassunto.</p>' });
  },
});
})((typeof window !== 'undefined' ? window : globalThis));
