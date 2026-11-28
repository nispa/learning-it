/* Missione 1 del progetto c-base: il processo di compilazione.
   Un solo disegno per quasi tutta la missione: la catena di montaggio delle 4 fasi (metafora dichiarata).
   Si usa in tre modi, una parte alla volta (regole 11 e 12 di AGENTS.md):
   1. le fasi (stazioni) da esplorare, poi «clicca la fase che…»;
   2. i file che escono da ogni fase, poi «clicca il file che…»;
   3. dove fermarsi con -E, -S, -c, poi «vuoi questo: clicca dove fermarti».
   4. Oggetto o eseguibile: tre scatole (file oggetto, libreria C, eseguibile).
   5. Dalla simulazione alla macchina vera: la cartella /lab/0_intro dopo i comandi, poi una prova senza comandi scritti.
   La teoria usa hello.c; le verifiche usano meteo.c e conversioni.c (regola 10).
   Le stelle tengono i loro id: m1-order (le fasi), m1-out (i file), m1-why (dove fermarsi),
   m1-obj (oggetto o eseguibile), m1-q (ora: il passaggio alla macchina vera). */
(function (root) {
const LI = root.LI;

const ST = [
 {k:'pp',n:'Preprocessore',p:'cpp',in:'hello.c',what:'Lavora sul <b>testo</b>. Esegue le righe che iniziano con <code>#</code>: per esempio <code>#include &lt;stdio.h&gt;</code> copia dentro il file <code>stdio.h</code>. Toglie i commenti. Le righe <code>#</code> le vedi nella <a href="#m5">Missione 5</a>.'},
 {k:'cc',n:'Compilatore',p:'cc',in:'hello.i',what:'Traduce il codice C in <b>assembly</b>: istruzioni per la CPU scritte con parole brevi, come <code>mov</code> e <code>call</code>. Intanto <b>controlla</b> il codice: errori e warning arrivano da qui.'},
 {k:'as',n:'Assemblatore',p:'as',in:'hello.s',what:'Traduce l\'assembly in <b>codice macchina</b>: numeri in binario, che la CPU sa eseguire.'},
 {k:'ld',n:'Linker',p:'ld',in:'hello.o',what:'<b>Unisce</b> il tuo file oggetto con il codice della <b>libreria C</b>, dove c\'è il codice di <code>printf</code>. Crea un unico file: il programma.'}];
// I file che escono da ogni fase. i = indice della fase che li crea.
const OUT = {
 i:{name:'hello.i',i:0,what:'<b>Ancora codice C</b>, ma molto più lungo: dentro c\'è anche tutto <code>stdio.h</code>. Senza commenti.'},
 s:{name:'hello.s',i:1,what:'<b>Assembly</b>: testo, con istruzioni come <code>mov</code> (sposta un valore) e <code>call printf</code> (chiama printf).'},
 o:{name:'hello.o',i:2,what:'<b>File oggetto</b>: codice macchina. Chiama <code>printf</code>, ma il codice di <code>printf</code> non c\'è ancora. <b>Non si può avviare.</b>'},
 x:{name:'hello',i:3,what:'<b>Eseguibile</b>: il programma completo. Si avvia con <code>./hello</code>.'}};
// Dove fermarsi: il comando che lascia ogni file (stessi pezzi del disegno dei file).
const STOP = {
 i:{name:'dopo il preprocessore',cmd:'gcc -E hello.c > hello.i',how:'<code>-E</code> (E <b>maiuscola</b>): fai solo la fase 1. gcc scrive il risultato sullo schermo; <code>&gt; hello.i</code> dice al terminale di metterlo in un file.',use:'Per vedere cosa ha fatto il preprocessore, per esempio con una macro.'},
 s:{name:'dopo il compilatore',cmd:'gcc -S hello.c',how:'<code>-S</code> (S <b>maiuscola</b>): fai le fasi 1 e 2. gcc crea da solo <code>hello.s</code>.',use:'Per studiare come il C diventa assembly.'},
 o:{name:'dopo l\'assemblatore',cmd:'gcc -c hello.c',how:'<code>-c</code> (c <b>minuscola</b>): fai le fasi 1, 2 e 3, fermati prima del linker. gcc crea da solo <code>hello.o</code>.',use:'Quando il programma è fatto da più file: un <code>.o</code> per ogni file <code>.c</code>, poi li unisci (<a href="#m4">Missione 4</a>).'},
 x:{name:'fino alla fine',cmd:'gcc -o hello hello.c',how:'Nessuna di queste opzioni: gcc fa tutte e 4 le fasi. I file in mezzo li crea e poi li butta via.',use:'Per avere il programma da avviare. È il comando di tutti i giorni.'}};

// La catena: con on = 'st' le fasi sono pezzi cliccabili, con on = 'file' lo sono i file in uscita.
const pipe = on => {
  const f = (name, id) => on === 'file' && id ? `<button class="file part" data-p="${id}" tabindex="0" aria-label="Il file ${name}">${name}</button>` : `<div class="file">${name}</div>`;
  const st = (s, i) => on === 'st'
    ? `<button class="station s-${s.k} part" data-p="${s.k}" tabindex="0" aria-label="Fase ${i + 1}: ${s.n}"><b>${i + 1}. ${s.n}</b><small>${s.p}</small></button>`
    : `<div class="station s-${s.k}"><b>${i + 1}. ${s.n}</b><small>${s.p}</small></div>`;
  const ids = ['i', 's', 'o', 'x'];
  return `<div class="pipe" role="group" aria-label="La catena delle 4 fasi">${f('hello.c')}${ST.map((s, i) => `<span class="arrow" aria-hidden="true">→</span>${st(s, i)}<span class="arrow" aria-hidden="true">→</span>${f(OUT[ids[i]].name, ids[i])}`).join('')}</div>
    <p class="libbox">Il linker prende anche il codice della <b>libreria C</b>, dove c'è <code>printf</code>.</p>`;
};
const PHASES = Object.fromEntries(ST.map((s, i) => [s.k, { name: `${i + 1}. ${s.n}` }]));

const ST_CHECKS = [
 { q: 'Nel file <code>meteo.c</code> c\'è un commento. <b>Clicca la fase</b> che lo toglie.', a: ['pp'],
   why: { cc: 'Quando il file arriva al compilatore, i commenti non ci sono già più.', as: 'L\'assemblatore riceve assembly: i commenti del C sono spariti prima.', ld: 'Il linker lavora su codice macchina: i commenti sono spariti molto prima.' },
   ex: 'Un altro esempio: in panetteria si setaccia la farina <b>prima</b> di impastare, non dopo la cottura. Anche qui la pulizia del testo si fa per prima.',
   ok: 'Giusto: il preprocessore toglie i commenti, prima di tutto il resto.' },
 { q: 'Compili <code>meteo.c</code> e compare un <b>warning</b>. <b>Clicca la fase</b> che l\'ha scritto.', a: ['cc'],
   why: { pp: 'Il preprocessore lavora sul testo: non controlla se il C è scritto bene.', as: 'L\'assemblatore vede solo assembly: il codice C non c\'è più.', ld: 'Il linker ha errori suoi, come <code>undefined reference</code> (Missione 4). I warning sul C non vengono da lui.' },
   ex: 'Un altro esempio: gli errori di grammatica di una traduzione li trova il traduttore, che conosce la lingua. Chi stampa il libro non li vede.',
   ok: 'Giusto: il compilatore controlla il codice C, quindi errori e warning arrivano da lui.' },
 { q: '<b>Clicca la fase</b> che aggiunge a <code>meteo</code> il codice di <code>printf</code>.', a: ['ld'],
   why: { pp: '<code>#include &lt;stdio.h&gt;</code> copia solo l\'header: lì il codice di <code>printf</code> non c\'è.', cc: 'Il compilatore traduce il tuo codice, non quello della libreria.', as: 'L\'assemblatore crea il <code>.o</code>: lì <code>printf</code> è chiamata, ma il suo codice non c\'è.' },
   ex: 'Un altro esempio: chi monta un mobile unisce i pezzi di legno con le viti comprate in negozio. Le viti non le costruisce lui: le aggiunge alla fine.',
   ok: 'Giusto: il linker unisce il tuo codice con quello della libreria C.' }];

const OUT_CHECKS = [
 { q: '<b>Clicca il file</b> che è ancora codice C, ma con dentro anche <code>stdio.h</code>.', a: ['i'],
   why: { s: 'È assembly: non è più C.', o: 'È codice macchina: non è più C.', x: 'È il programma finito: codice macchina.' },
   ex: 'Un altro esempio: un tema con dentro delle citazioni copiate è ancora un tema in italiano, solo più lungo.',
   ok: 'Giusto: il <code>.i</code> è il codice C dopo il preprocessore.' },
 { q: '<b>Clicca il file</b> scritto con istruzioni come <code>mov</code> e <code>call</code>.', a: ['s'],
   why: { i: 'È ancora codice C.', o: 'È codice macchina: numeri, non parole.', x: 'È codice macchina: numeri, non parole.' },
   ex: 'Un altro esempio: una ricetta tradotta in inglese è sempre testo da leggere, ma in un\'altra lingua. L\'assembly è testo, in un\'altra lingua.',
   ok: 'Giusto: il <code>.s</code> è l\'assembly.' },
 { q: '<b>Clicca il file</b> in codice macchina che però <b>non puoi ancora avviare</b>.', a: ['o'],
   why: { i: 'È ancora codice C.', s: 'È assembly, non codice macchina.', x: 'Questo si avvia: è completo.' },
   ex: 'Un altro esempio: un puzzle con un pezzo mancante. I pezzi sono veri, ma il quadro non è completo.',
   ok: 'Giusto: al <code>.o</code> manca ancora il lavoro del linker.' }];

const STOP_CHECKS = [
 { q: 'In <code>meteo.c</code> una riga <code>#define</code> non fa quello che pensi. Vuoi vedere cosa ha fatto il preprocessore. <b>Clicca dove</b> gcc deve fermarsi.', a: ['i'],
   why: { s: 'Qui il C è già diventato assembly: il lavoro del preprocessore non si legge più bene.', o: 'Il <code>.o</code> è codice macchina: non si legge come testo.', x: 'Il programma finito non mostra il lavoro del preprocessore.' },
   ex: 'Un altro esempio: per controllare se la farina è stata setacciata bene, guardi la farina subito dopo, non il pane già cotto.',
   ok: 'Giusto: <code>gcc -E meteo.c &gt; meteo.i</code>, poi leggi <code>meteo.i</code>.' },
 { q: 'Vuoi creare il file oggetto di <code>conversioni.c</code>, per unirlo dopo ad altri file. <b>Clicca dove</b> fermarti.', a: ['o'],
   why: { i: 'Qui hai ancora codice C, non un file oggetto.', s: 'Qui hai assembly. Il linker vuole file oggetto.', x: 'Andando fino alla fine gcc vuole già un programma completo, e da solo <code>conversioni.c</code> non lo è.' },
   ex: 'Un altro esempio: in una fabbrica di biciclette le ruote si fanno a parte e si fermano prima del montaggio. Si montano dopo, tutte insieme.',
   ok: 'Giusto: <code>gcc -c conversioni.c</code> crea <code>conversioni.o</code>.' },
 { q: 'Vuoi leggere le istruzioni <b>assembly</b> di <code>meteo.c</code>. <b>Clicca dove</b> fermarti.', a: ['s'],
   why: { i: 'Qui hai ancora codice C.', o: 'Qui l\'assembly è già diventato codice macchina.', x: 'Il programma finito è codice macchina.' },
   ex: 'Un altro esempio: per leggere la traduzione di un libro, la prendi quando è finita la traduzione, prima che vada in stampa.',
   ok: 'Giusto: <code>gcc -S meteo.c</code>, con la S maiuscola, crea <code>meteo.s</code>.' },
 { q: 'Vuoi il programma <code>meteo</code>, pronto da avviare. <b>Clicca dove</b> fermarti.', a: ['x'],
   why: { i: 'Qui hai ancora codice C.', s: 'Qui hai assembly.', o: 'Il <code>.o</code> non si avvia: manca il linker.' },
   ex: 'Un altro esempio: per guidare la bicicletta serve la bicicletta montata, non le ruote da sole.',
   ok: 'Giusto: <code>gcc -o meteo meteo.c</code> fa tutte e 4 le fasi.' }];

const OBJ = {
 obj:{name:'meteo.o',what:'Il <b>file oggetto</b>, creato dall\'assemblatore con <code>gcc -c meteo.c</code>. C\'è il tuo codice, in codice macchina. Chiama <code>printf</code>, ma il codice di <code>printf</code> <b>manca</b>. Non si può avviare.'},
 lib:{name:'libreria C',what:'La <b>libreria C</b>: codice già scritto e già compilato. Dentro c\'è il codice di <code>printf</code> e di tante altre funzioni. Sta già nel computer: non la scrivi tu.'},
 exe:{name:'meteo',what:'L\'<b>eseguibile</b>, creato dal linker: il tuo codice più il codice di <code>printf</code> preso dalla libreria. È completo: si avvia con <code>./meteo</code>.'}};
const OBJ_CHECKS = [
 { q: '<b>Clicca il file</b> che puoi avviare.', a: ['exe'],
   why: { obj: 'Manca ancora il codice di <code>printf</code>: non si può avviare.', lib: 'La libreria non è un programma: è codice che usano i programmi.' },
   ex: 'Un altro esempio: una lettera senza francobollo è scritta, ma non può partire. Il francobollo lo aggiunge l\'ufficio postale.',
   ok: 'Giusto: l\'eseguibile è completo.' },
 { q: '<b>Clicca il file</b> creato da <code>gcc -c meteo.c</code>.', a: ['obj'],
   why: { exe: 'L\'eseguibile lo crea il linker, e <code>-c</code> si ferma prima del linker.', lib: 'La libreria c\'è già: gcc non la crea.' },
   ex: 'Un altro esempio: un dolce tolto dal forno prima della decorazione è cotto, ma non è ancora pronto da servire.',
   ok: 'Giusto: <code>-c</code> si ferma all\'assemblatore e lascia il <code>.o</code>.' },
 { q: '<b>Clicca da dove</b> arriva il codice di <code>printf</code>.', a: ['lib'],
   why: { obj: 'Nel <code>.o</code> c\'è solo la chiamata a <code>printf</code>, non il suo codice.', exe: 'Nell\'eseguibile c\'è, ma ci è arrivato da un\'altra parte: chiediti da dove.' },
   ex: 'Un altro esempio: il pane del tuo panino non lo fai tu, lo compri dal panettiere. Tu metti il resto.',
   ok: 'Giusto: dalla libreria C. Lo aggiunge il linker.' }];
const objPic = () => `<div class="olink" role="group" aria-label="File oggetto, libreria C, eseguibile">
  <button class="obox part" data-p="obj" tabindex="0" aria-label="Il file oggetto meteo.o"><h4>meteo.o</h4><span class="blk">il tuo codice</span><span class="blk miss">printf: manca</span></button>
  <span class="arrow" aria-hidden="true">+</span>
  <button class="obox part" data-p="lib" tabindex="0" aria-label="La libreria C"><h4>libreria C</h4><span class="blk lib">printf</span><span class="blk lib">altre funzioni…</span></button>
  <span class="arrow" aria-hidden="true">→</span>
  <button class="obox part" data-p="exe" tabindex="0" aria-label="L'eseguibile meteo"><h4>meteo</h4><span class="blk">il tuo codice</span><span class="blk lib">printf</span></button></div>
  <p class="libbox">Il segno <b>+</b> e la freccia sono il lavoro del <span class="tag t-ld">linker</span>.</p>`;

// La cartella vera, dopo aver provato le fasi una per una.
const REAL = {
 '0_hello.c': { name: '0_hello.c', ic: '📝', what: 'Il sorgente del primo esempio.' },
 '0_hello.i': { name: '0_hello.i', ic: '📝', what: 'Estensione <code>.i</code>.' },
 '0_hello.s': { name: '0_hello.s', ic: '📝', what: 'Estensione <code>.s</code>.' },
 '0_hello.o': { name: '0_hello.o', ic: '⚙️', what: 'Estensione <code>.o</code>.' },
 bin: { name: 'bin', ic: '📁', what: 'La cartella dei programmi del laboratorio. Dentro c\'è <code>0_hello</code>.' } };
const REAL_CHECKS = [
 { q: 'Nella simulazione il file era <code>hello.o</code>. Qui hai scritto <code>gcc -c 0_hello.c</code>. <b>Clicca il file</b> nuovo.', a: ['0_hello.o'],
   why: { '0_hello.c': 'Questo è il file che gcc ha letto.', '0_hello.i': 'Il <code>.i</code> lo crea <code>-E</code>, non <code>-c</code>.', '0_hello.s': 'Il <code>.s</code> lo crea <code>-S</code>, non <code>-c</code>.', bin: 'Il programma in <code>bin</code> c\'era già. <code>-c</code> si ferma prima del linker: lì non crea niente.' },
   ex: 'Un altro esempio: sul telefono le foto finiscono con <code>.jpg</code>, qualunque sia il loro nome. I file oggetto finiscono tutti con <code>.o</code>.',
   ok: 'Giusto: stesso nome, estensione <code>.o</code>.' },
 { q: 'Vuoi controllare cosa ha copiato <code>#include</code>. <b>Clicca il file</b> da aprire con vim.', a: ['0_hello.i'],
   why: { '0_hello.c': 'Qui c\'è solo la riga <code>#include</code>: la copia non è ancora stata fatta.', '0_hello.s': 'Qui il C è già diventato assembly.', '0_hello.o': 'Codice macchina: non si legge con vim.', bin: 'È una cartella.' },
   ex: 'Un altro esempio: per vedere se una fotocopia è venuta bene guardi la copia, non l\'originale.',
   ok: 'Giusto: nel <code>.i</code> c\'è il risultato del preprocessore. Il tuo codice è in fondo, dopo tutto <code>stdio.h</code>.' },
 { q: 'Hai scritto <code>gcc -o bin/0_hello 0_hello.c</code>. <b>Clicca dove</b> trovi il programma.', a: ['bin'],
   why: { '0_hello.c': 'È il sorgente.', '0_hello.i': 'È un file in mezzo alla catena.', '0_hello.s': 'È un file in mezzo alla catena.', '0_hello.o': 'Questo non si avvia: è il file oggetto.' },
   ex: 'Un altro esempio: «metti il quaderno nello zaino» dice cosa e dove. <code>bin/0_hello</code> dice dove e il nome.',
   ok: 'Giusto: il programma è <code>bin/0_hello</code>. Come in Missione 0.' }];

LI.mission('c-base', {
  id: 'm1', num: 1, nav: 'Compilazione', title: 'Il processo di compilazione',
  desc: '4 fasi, cosa produce ognuna, come fermarsi a metà, oggetto ed eseguibile.',
  html: String.raw`
 <h1>Missione 1 · Il processo di compilazione</h1>
 <div class="goals"><h3>Cosa imparerai</h3><ul>
  <li>Le <b>4 fasi</b> che trasformano il tuo file <code>.c</code> in un programma.</li>
  <li>Il <b>file</b> che esce da ogni fase.</li>
  <li>Come fermare gcc a metà, e la differenza tra <b>file oggetto</b> e <b>eseguibile</b>.</li></ul></div>

 <p>La CPU sa eseguire solo <b>codice macchina</b>, non il C. Il comando <code>gcc -o hello hello.c</code> (<a href="#m0">Missione 0</a>) fa passare il tuo file da 4 programmi, uno dopo l'altro.</p>
 <p><b>È come una catena di montaggio:</b> ogni stazione riceve un pezzo, lo lavora e passa alla stazione dopo un pezzo nuovo. Clicca ogni fase.</p>
 <div id="g-m1a"></div>

 <div class="card lock" data-until="m1-order"><p style="margin:0">La parte successiva si apre quando finisci <b>Le 4 fasi</b>, qui sopra.</p></div>
 <div data-after="m1-order">
  <h2>Cosa esce da ogni fase</h2>
  <p>Ogni fase crea un file nuovo, con un'estensione nuova. Clicca ogni file.</p>
  <div id="g-m1b"></div>
  <div class="card lock" data-until="m1-out"><p style="margin:0">La parte successiva si apre quando finisci <b>Cosa esce da ogni fase</b>, qui sopra.</p></div>
 </div>

 <div data-after="m1-out">
  <h2>Fermarsi a metà: <code>-E</code>, <code>-S</code>, <code>-c</code></h2>
  <p>Di solito gcc fa tutte le fasi e butta via i file in mezzo. Con un'opzione gli dici: <b>fermati qui</b> e lasciami il file. Clicca ogni file per vedere il comando che lo lascia.</p>
  <div id="g-m1c"></div>
  <div class="card lock" data-until="m1-why"><p style="margin:0">La parte successiva si apre quando finisci <b>Fermarsi a metà</b>, qui sopra.</p></div>
 </div>

 <div data-after="m1-why">
  <h2>Oggetto o eseguibile?</h2>
  <p>Il file oggetto e l'eseguibile contengono tutti e due codice macchina. Cosa li rende diversi? Clicca ogni scatola.</p>
  <div id="g-m1d"></div>
  <div class="card lock" data-until="m1-obj"><p style="margin:0">La parte successiva si apre quando finisci <b>Oggetto o eseguibile</b>, qui sopra.</p></div>
 </div>

 <div data-after="m1-obj">
  <h2>Dalla simulazione alla macchina vera</h2>
  <p>Nella macchina vera i nomi cambiano, le fasi no. Questa è <code>/lab/0_intro</code> dopo aver provato le fasi una per una. Clicca ogni file.</p>
  <div id="g-m1e"></div>
  <div class="card" data-after="m1-q"><h3 style="margin-top:0">Prova sulla macchina vera</h3>
   <p>In laboratorio, nella cartella del primo laboratorio, fai questi passi. Dopo ognuno guarda quali file ci sono.</p>
   <ol><li>Ferma gcc dopo il preprocessore e salva il risultato in <code>0_hello.i</code>. Apri il file con vim: dove trovi il tuo codice?</li>
    <li>Ferma gcc dopo il compilatore. Leggi il file nuovo: trovi la parola <code>printf</code>?</li>
    <li>Ferma gcc dopo l'assemblatore.</li>
    <li>Fai tutte le fasi: il programma va in <code>bin</code>, con il nome <code>0_hello</code>. Avvialo.</li></ol>
   <p>Poi chiediti: quale file è il più lungo? Quale non si legge?</p>
   <details><summary>Se ti blocchi</summary><p>Le opzioni sono le tre di questa missione: una lettera maiuscola, un'altra maiuscola, una minuscola. Per mettere il risultato del preprocessore in un file serve <code>&gt;</code>. L'ultimo comando è lo stesso della <a href="#m0">Missione 0</a>.</p></details></div>
 </div>

 <div data-after="m1-q">
 <details class="cpp"><summary>E in C++?</summary><div>
  <p>Le 4 fasi sono le stesse, e anche le opzioni: <code>g++ -E</code>, <code>g++ -S</code>, <code>g++ -c</code>. Per esempio <code>g++ -c hello.cpp</code> crea <code>hello.o</code>.</p>
  <p style="margin:0">Una differenza nel linker: g++ aggiunge anche la <b>libreria del C++</b>, dove c'è per esempio <code>std::cout</code>, che in C++ si usa al posto di <code>printf</code>. Per questo un programma C++ si crea con <code>g++</code>: con <code>gcc</code> il linker non trova quel codice.</p></div></details>
 <details class="deep"><summary>Approfondimenti</summary><div>
  <h4>Dalla dispensa</h4>
  <blockquote>«la CPU è in grado di comprendere solo il linguaggio macchina, esclusivamente sequenze di bit e nient'altro.»
   <cite>2cornot2c, <a href="https://github.com/TheBitPoets/2cornot2c#il-processo-di-compilazione">Il processo di compilazione</a></cite></blockquote>
  <p>Per questo serve tutta la catena: alla fine il tuo codice C deve diventare bit.</p>
  <blockquote>«il preprocessore (cpp) esegue sostituzioni di testo, disabilita/abilita condizionalmente parti di codice in fase di compilazione.»
   <cite>2cornot2c, <a href="https://github.com/TheBitPoets/2cornot2c#il-processo-di-compilazione">Il processo di compilazione</a></cite></blockquote>
  <p>Le «sostituzioni di testo» sono le macro e <code>#include</code>; le parti di codice accese e spente sono <code>#if</code>. Le vedi tutte nella <a href="#m5">Missione 5</a>.</p>
  <h4>Per chi ragiona per trasformazioni</h4>
  <p>Ogni fase è una funzione: prende un tipo di file e ne restituisce un altro. Testo C → testo C senza righe <code>#</code> → testo assembly → codice macchina incompleto → programma. Solo l'ultima fase prende più ingressi: il tuo file e la libreria. Per questo i programmi grandi si compilano un file alla volta (<code>-c</code>) e si uniscono alla fine: se cambi un file, ricompili solo quello (<a href="#m4">Missione 4</a>).</p></div></details>

 <div class="remember"><h3>Ricorda</h3><ol>
  <li><span class="tag t-pp">Preprocessore</span> → <code>.i</code>: ancora codice C, con le righe <code>#</code> già eseguite.</li>
  <li><span class="tag t-cc">Compilatore</span> → <code>.s</code>: assembly. Errori e warning arrivano da qui.</li>
  <li><span class="tag t-as">Assemblatore</span> → <code>.o</code>: file oggetto, non si avvia.</li>
  <li><span class="tag t-ld">Linker</span> → eseguibile: il tuo <code>.o</code> più la libreria C.</li></ol>
  <p style="margin:0">Fermarsi prima: <code>-E</code> dopo la fase 1, <code>-S</code> dopo la 2, <code>-c</code> dopo la 3. Maiuscole e minuscole contano.</p></div>
 </div>
`,
  init() {
    const { $, gameBox } = LI;
    const H = (title, body) => `<h3 style="margin-top:0">${title}</h3>${body}`;

    $('#g-m1a').innerHTML = gameBox('m1-order', 'm1', 'Le 4 fasi', 'Clicca ogni fase della catena. Quando le hai viste tutte, fai la verifica.');
    LI.exploreCheck($('#g-m1a .gb'), {
      svg: pipe('st'), parts: PHASES, checks: ST_CHECKS, star: 'm1-order', bar: false, wide: true,
      start: '<p style="margin:0">Comincia dalla fase 1: il file <code>hello.c</code> entra da sinistra.</p>',
      show: k => { const i = ST.findIndex(s => s.k === k), s = ST[i]; return H(`<span class="tag t-${s.k}">Fase ${i + 1}</span> ${s.n}`, `<p>${s.what}</p><p style="margin:0">Riceve <code>${s.in}</code>${i < 3 ? '' : ' e la libreria C'}. Il file che crea lo vedi nella parte dopo.</p>`); },
      done: '<p><b>Sai cosa fa ogni fase.</b> Sotto si è aperta la parte successiva.</p>' });

    $('#g-m1b').innerHTML = gameBox('m1-out', 'm1', 'Cosa esce da ogni fase', 'Clicca ogni file della catena. Poi fai la verifica.');
    LI.exploreCheck($('#g-m1b .gb'), {
      svg: pipe('file'), parts: OUT, checks: OUT_CHECKS, star: 'm1-out', bar: false, wide: true,
      start: '<p style="margin:0">Comincia da <code>hello.i</code>, il file dopo la fase 1.</p>',
      show: id => H(`<code>${OUT[id].name}</code> <span class="tag t-${ST[OUT[id].i].k}">esce dal ${ST[OUT[id].i].n.toLowerCase()}</span>`, `<p style="margin:0">${OUT[id].what}</p>`),
      done: '<p><b>Sai cosa contiene ogni file.</b> Sotto si è aperta la parte successiva.</p>' });

    $('#g-m1c').innerHTML = gameBox('m1-why', 'm1', 'Fermarsi a metà', 'Clicca ogni file: vedi il comando che ferma gcc lì. Poi fai la verifica.');
    LI.exploreCheck($('#g-m1c .gb'), {
      svg: pipe('file'), parts: Object.fromEntries(Object.entries(STOP).map(([k, v]) => [k, { name: v.name }])), checks: STOP_CHECKS, star: 'm1-why', bar: false, wide: true,
      start: '<p style="margin:0">Clicca <code>hello.i</code>: è il primo punto dove puoi fermare gcc.</p>',
      show: id => H(`Fermarsi ${STOP[id].name}`, `<pre class="gccout" style="margin:0 0 8px">$ ${LI.esc(STOP[id].cmd)}</pre><p>${STOP[id].how}</p><p style="margin:0"><b>Quando serve:</b> ${STOP[id].use}</p>`),
      done: '<p><b>Sai dove fermare gcc, e perché.</b> Sotto si è aperta la parte successiva.</p>' });

    $('#g-m1d').innerHTML = gameBox('m1-obj', 'm1', 'Oggetto o eseguibile', 'Clicca ogni scatola. Poi fai la verifica.');
    LI.exploreCheck($('#g-m1d .gb'), {
      svg: objPic(), parts: OBJ, checks: OBJ_CHECKS, star: 'm1-obj', bar: false, wide: true,
      start: '<p style="margin:0">Comincia dal file oggetto, a sinistra.</p>',
      show: id => H(`<code>${OBJ[id].name}</code>`, `<p style="margin:0">${OBJ[id].what}</p>`),
      done: '<p><b>Sai perché un file oggetto non si avvia.</b> Sotto si è aperta la parte successiva.</p>' });

    $('#g-m1e').innerHTML = gameBox('m1-q', 'm1', 'Dalla simulazione alla macchina vera', 'Clicca ogni file della cartella vera. Poi fai la verifica.');
    LI.exploreCheck($('#g-m1e .gb'), {
      svg: `<div class="fpic" role="group" aria-label="La cartella /lab/0_intro"><span class="fl">/lab/0_intro</span>${Object.entries(REAL).map(([id, f]) => LI.fileCard(id, f.ic, f.name)).join('')}</div>`,
      parts: REAL, checks: REAL_CHECKS, star: 'm1-q', bar: false,
      start: '<p style="margin:0">Clicca ogni file. Che cosa è, lo dice l\'estensione.</p>',
      show: id => H(`<code>${id}</code>`, `<p style="margin:0">${REAL[id].what}</p>`),
      done: '<p><b>Hai portato le 4 fasi sulla macchina vera.</b> Sotto trovi la prova da fare in laboratorio e il riassunto.</p>' });
  },
});
})((typeof window !== 'undefined' ? window : globalThis));
