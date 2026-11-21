/* Missione 0 del progetto c-base: Gli attrezzi. */
(function (root) {
const LI = root.LI;
// Spiegazioni delle risposte sbagliate (vedi src/core/games.js)
LI.feedback.q['m0-q'] = [{0:'Il comando è corretto: manca solo il nome del programma. In quel caso gcc ne usa uno suo.',2:'Il nome <code>hello</code> gcc non lo conosce: glielo dici solo scrivendo <code>-o hello</code>.'},{1:'In tutti e due i comandi, subito dopo <code>-o</code> c\'è <code>hello</code>. È l\'unica regola che conta.'},{0:'Per compilare si usa <code>gcc</code>. <code>./</code> indica solo dove si trova il file.',2:'Prova a scrivere solo <code>hello</code>: il terminale risponde <code>command not found</code>, perché cerca solo tra i programmi di sistema.'},{1:'Per aprire un file si usa un editor, come <code>vim</code>.',2:'Ogni opzione ha un significato preciso: <code>-o</code> introduce il nome del file da creare.'}];
LI.feedback.c['m0-parts'] = {d:['la prima parola, il programma da avviare','una parola che inizia con -','la parola subito dopo -o','un file che esiste già e che il programma deve leggere'],h:['Guarda la posizione: è la prima parola.','Guarda il primo carattere della parola.','Guarda cosa c\'è subito prima di questa parola.','È un file che esiste già e che gcc deve leggere.','Guarda il primo carattere della parola.','Guarda la posizione: è la prima parola.','Guarda cosa c\'è subito prima di questa parola.']};
LI.feedback.c['m0-ext'] = {d:['codice C, il nome finisce con .c','prototipi, il nome finisce con .h','codice macchina non completo, il nome finisce con .o','un programma da avviare, di solito senza estensione'],h:['Guarda cosa c\'è dopo il punto.','Guarda cosa c\'è dopo il punto.','Guarda cosa c\'è dopo il punto.','Nel nome non c\'è nessun punto.','Guarda cosa c\'è dopo il punto. È il file che includi per usare printf.','È il nome speciale che gcc usa quando non scrivi <code>-o</code>.','Guarda cosa c\'è dopo il punto.']};
LI.mission('c-base', {
  id: 'm0', num: 0, nav: 'Attrezzi', title: 'Gli attrezzi del C',
  desc: 'Il comando gcc parola per parola, le estensioni dei file, ./ per avviare un programma.',
  html: String.raw`
 <h1>Missione 0 · Gli attrezzi del C</h1>
 <div class="goals"><h3>Cosa imparerai</h3><ul>
  <li>Leggere i comandi di <b>gcc</b> parola per parola: programma, opzioni, file.</li>
  <li>Avviare un programma con <code>./</code>.</li>
  <li>Riconoscere i file del C dalla loro <b>estensione</b> (<code>.c</code>, <code>.h</code>, <code>.o</code>…).</li></ul></div>
 <div class="card" style="border:2px solid var(--star)"><p style="margin:0">Questa missione usa il terminale, le cartelle e vim. Se non li conosci ancora, fai prima il percorso <a href="?progetto=ambiente#home">Il laboratorio</a>: spiega il computer del corso, il terminale, <a href="?progetto=ambiente#m3">com'è fatto un comando</a> e vim.</p></div>

 <h2>gcc parola per parola</h2>
 <p><b>gcc</b> è il programma che trasforma il codice C che scrivi in un programma che il computer può avviare. Si usa dal terminale, come <code>ls</code> e <code>cd</code>, e segue le stesse regole di tutti i comandi:</p>
 <div class="props">
  <div class="prop"><b>1. La prima parola è il programma</b>Qui è <code>gcc</code>.</div>
  <div class="prop" style="border-top-color:#c99a00"><b>2. Le parole con il trattino sono opzioni</b>Alcune vogliono subito dopo un valore: <code>-o</code> vuole il nome del file da creare.</div>
  <div class="prop" style="border-top-color:var(--loc)"><b>3. Le altre parole sono argomenti</b>Per gcc sono i <b>file</b> con il codice da leggere.</div>
 </div>
 <p style="margin-top:14px"><b>Maiuscole e minuscole sono diverse.</b> <code>-S</code> e <code>-s</code> sono due opzioni diverse, come <code>Hello.c</code> e <code>hello.c</code> sono due file diversi.</p>
 <p>Scegli un comando e <b>clicca su ogni parola</b>:</p>
 <div class="row" id="m0pick"></div>
 <div id="m0anat"></div>
 <h3>Avviare il programma: <code>./</code></h3>
 <p>Ricordi il punto <code>.</code>? Vuol dire «la cartella in cui sei adesso». Quindi <code>./hello</code> vuol dire «il programma <code>hello</code> che si trova <b>qui</b>». Senza <code>./</code> il terminale cerca solo tra i programmi di sistema, come <code>ls</code> e <code>gcc</code>, e risponde <code>command not found</code>.</p>
 <div id="g-m0a"></div>

 <h2>I file e le loro estensioni</h2>
 <p>L'<b>estensione</b> è la parte del nome dopo il punto. Dice che tipo di file è.</p>
 <div class="props">
  <div class="prop"><b><code>.c</code> sorgente</b>Il codice C che scrivi tu.</div>
  <div class="prop"><b><code>.h</code> header</b>File di intestazione: contiene i prototipi. Si usa con <code>#include</code>.</div>
  <div class="prop" style="border-top-color:var(--as)"><b><code>.o</code> file oggetto</b>Codice macchina non ancora completo. Lo crea gcc.</div>
  <div class="prop" style="border-top-color:var(--ld)"><b>senza estensione</b>Di solito è un <b>eseguibile</b>, come <code>hello</code> o <code>a.out</code>.</div>
 </div>
 <div id="g-m0b"></div>
 <details class="deep"><summary>Approfondimento · dove sta <code>stdio.h</code>?</summary><div>
  <p>Nella macchina virtuale prova <code>cd /usr/include</code> e poi <code>ls</code>: c'è <code>stdio.h</code>. È il file che il preprocessore copia quando scrivi <code>#include &lt;stdio.h&gt;</code>: con le parentesi angolari lo cerca proprio nelle cartelle di sistema come <code>/usr/include</code>. Il preprocessore è spiegato nella <a href="#m5">Missione 5</a>.</p></div></details>
 <div class="remember"><h3>Ricorda</h3><ul>
  <li>gcc segue le regole di tutti i comandi: <b>prima parola</b> = programma; parole con <b>-</b> = opzioni; le altre = file.</li>
  <li><code>-o nome</code> = «crea un file che si chiama nome». Senza <code>-o</code> il programma si chiama <code>a.out</code>.</li>
  <li><code>./nome</code> = «avvia il programma nome che è in questa cartella».</li>
  <li><code>.c</code> = codice C, <code>.h</code> = header, <code>.o</code> = file oggetto, senza estensione = eseguibile.</li></ul></div>
`,
  init() {
  const { $, $$, esc, quiz, classify, gameBox, regStar, give } = LI;
  const PICK=['gcc','gcc2','gccMulti','gccc','gccE','run'];
  $('#m0pick').innerHTML=PICK.map(k=>`<button class="opt mono" data-k="${k}">${esc(LI.commands[k].l)}</button>`).join('');
  const m0show=k=>{LI.anatomy($('#m0anat'),k);$$('#m0pick .opt').forEach(b=>b.style.borderColor=b.dataset.k===k?'var(--cc)':'')};
  $$('#m0pick .opt').forEach(b=>b.onclick=()=>m0show(b.dataset.k));m0show('gcc');
  const g0a=$('#g-m0a');
  classify(g0a,'m0-parts','m0','Che ruolo ha questa parola?','Ogni riga mostra un comando con una parola <b>evidenziata</b>. Scegli il suo ruolo.',['Programma','Opzione','Nome del file da creare','File da leggere'],[
   {t:'<code><b style="color:var(--star)">gcc</b> -o calc main.c operazioni.c</code>',c:0,w:'È la prima parola: il programma da avviare.'},
   {t:'<code>gcc <b style="color:var(--star)">-o</b> calc main.c operazioni.c</code>',c:1,w:'Inizia con il trattino: è un\'opzione.'},
   {t:'<code>gcc -o <b style="color:var(--star)">calc</b> main.c operazioni.c</code>',c:2,w:'Viene subito dopo <code>-o</code>: è il nome del programma da creare.'},
   {t:'<code>gcc -o calc <b style="color:var(--star)">main.c</b> operazioni.c</code>',c:3,w:'È un file sorgente che gcc deve leggere.'},
   {t:'<code>gcc <b style="color:var(--star)">-c</b> operazioni.c</code>',c:1,w:'<code>-c</code> è un\'opzione: dice a gcc di fermarsi prima del linker.'},
   {t:'<code><b style="color:var(--star)">cat</b> main.c</code>',c:0,w:'Prima parola: il programma <code>cat</code>, che mostra un file.'},
   {t:'<code>gcc hello.c -o <b style="color:var(--star)">prova</b></code>',c:2,w:'Viene subito dopo <code>-o</code>, anche se <code>-o</code> è alla fine: è il nome del file da creare.'}]);
  // costruisci il comando
  (function(){const id='m0-build';regStar(id,'m0');g0a.insertAdjacentHTML('beforeend',gameBox(id,'m0','Costruisci il comando','Leggi la sfida. Clicca le parole nell\'ordine giusto per comporre il comando, poi premi «Controlla».'));
   const R=[
    {g:'Compila il file <code>ciao.c</code> e crea il programma <code>ciao</code>.',tiles:['gcc','-o','ciao','ciao.c','-c','./ciao'],ok:['gcc -o ciao ciao.c','gcc ciao.c -o ciao']},
    {g:'Crea <b>solo il file oggetto</b> di <code>ciao.c</code> (ti servirà per unirlo ad altri file).',tiles:['gcc','-c','ciao.c','-o','ciao','-E'],ok:['gcc -c ciao.c']},
    {g:'Salva in un file <code>ciao.i</code> il risultato del <b>solo preprocessore</b>.',tiles:['gcc','-E','ciao.c','>','ciao.i','-c'],ok:['gcc -E ciao.c > ciao.i']},
    {g:'Avvia il programma <code>ciao</code>.',tiles:['./ciao','ciao','gcc','ciao.c'],ok:['./ciao']}];
   const box=g0a.lastElementChild.querySelector('.gb');let r=0,cur=[];
   function why(s){const w=s.split(' ');
    if(!s)return'Non hai ancora scelto nessuna parola.';
    if(r<3&&w[0]!=='gcc')return'La prima parola è sempre il <b>programma</b> da avviare. Per compilare serve <code>gcc</code>.';
    if(r<3&&w.includes('./ciao'))return'<code>./ciao</code> serve per <b>avviare</b> un programma, non per compilarlo.';
    if(w.includes('-o')&&w[w.indexOf('-o')+1]==='ciao.c')return'Dopo <code>-o</code> va il nome del file da <b>creare</b>. <code>ciao.c</code> è il tuo codice: è il file da leggere.';
    if(r===0&&!w.includes('-o'))return'Senza <code>-o</code> il programma si chiamerebbe <code>a.out</code>. La sfida chiede il nome <code>ciao</code>.';
    if(r===0&&w.includes('-c'))return'<code>-c</code> si ferma prima del linker: non otterresti un programma da avviare.';
    if(r===1&&w.includes('-o'))return'Con <code>-c</code> non serve <code>-o</code>: gcc crea da solo <code>ciao.o</code>.';
    if(r===1&&w.includes('-E'))return'<code>-E</code> si ferma dopo il preprocessore. Per il file oggetto serve <code>-c</code>.';
    if(r===2&&!w.includes('>'))return'Senza <code>&gt;</code> il risultato finisce sullo schermo e non in un file.';
    if(r===2&&!w.includes('-E'))return'Per fermarsi dopo il preprocessore serve <code>-E</code>.';
    if(r===3&&s==='ciao')return'Senza <code>./</code> il terminale cerca <code>ciao</code> tra i programmi di sistema e risponde <code>command not found</code>.';
    return'Non è ancora giusto. Rileggi la sfida e controlla l\'ordine delle parole.'}
   function draw(){if(r>=R.length){box.innerHTML='<div class="fb show ok"><b>Hai costruito tutti i comandi!</b> Ora sai leggere un comando parola per parola.</div><button class="btn ghost" id="bAgain">Rifai da capo</button>';box.querySelector('#bAgain').onclick=()=>{r=0;cur=[];draw()};return}
    const q=R[r];box.innerHTML=`<p><b>Sfida ${r+1} di ${R.length}:</b> ${q.g}</p><div class="cmdline">$ ${esc(cur.join(' '))}<span class="cu">&nbsp;</span></div><div class="opts">${q.tiles.map((x,i)=>`<button class="opt mono" data-i="${i}" ${cur.includes(x)?'disabled':''}>${esc(x)}</button>`).join('')}</div><div class="row"><button class="btn" id="bChk">Controlla</button><button class="btn ghost" id="bUndo">Togli l'ultima parola</button><button class="btn ghost" id="bClr">Cancella tutto</button></div><div class="fb" id="bFb"></div>`;
    box.querySelectorAll('.opts .opt').forEach(b=>b.onclick=()=>{cur.push(q.tiles[+b.dataset.i]);draw()});
    box.querySelector('#bUndo').onclick=()=>{cur.pop();draw()};box.querySelector('#bClr').onclick=()=>{cur=[];draw()};
    box.querySelector('#bChk').onclick=()=>{const s=cur.join(' '),fb=box.querySelector('#bFb');
     if(q.ok.includes(s)){fb.className='fb show ok';fb.innerHTML='<b>Giusto!</b> Passiamo alla prossima sfida.';box.querySelector('#bChk').disabled=true;setTimeout(()=>{r++;cur=[];if(r>=R.length)give(id);draw()},1400)}
     else{fb.className='fb show ko';fb.innerHTML=why(s)}}}
   draw()})();
  quiz(g0a,'m0-q','m0','Domande sui comandi',[
   {q:'Scrivo solo <code>gcc hello.c</code>, senza <code>-o</code>. Cosa succede?',o:['gcc dà errore','gcc crea comunque il programma, con il nome <code>a.out</code>','gcc crea il programma <code>hello</code>'],a:1,w:'<code>a.out</code> è il nome che gcc usa quando non scegli tu con <code>-o</code>. Lo avvii con <code>./a.out</code>.'},
   {q:'<code>gcc -o hello hello.c</code> e <code>gcc hello.c -o hello</code> fanno la stessa cosa?',o:['Sì','No'],a:0,w:'L\'ordine non conta. Conta solo che il nome del file da creare sia subito dopo <code>-o</code>.'},
   {q:'Perché per avviare il programma scrivo <code>./hello</code> e non solo <code>hello</code>?',o:['<code>./</code> è il comando per compilare','<code>./</code> vuol dire «in questa cartella»: avvia il programma hello che si trova qui','Non c\'è differenza'],a:1,w:'Il punto è la cartella in cui ti trovi. Senza <code>./</code> il terminale cerca il programma solo tra quelli di sistema.'},
   {q:'Cosa vuol dire la <b>o</b> di <code>-o</code>?',o:['<i>output</i>: il file che gcc produce in uscita','<i>open</i>: apri il file','<i>ok</i>'],a:0,w:'<code>-o nome</code> = «il file in uscita si chiama nome».'}]);
  classify($('#g-m0b'),'m0-ext','m0','Che file è?','Guarda il nome del file e scegli che tipo di file è.',['Sorgente .c','Header .h','File oggetto','Eseguibile'],[
   {t:'<code>hello.c</code>',c:0,w:'Finisce con <code>.c</code>: è codice C scritto da te.'},
   {t:'<code>operazioni.h</code>',c:1,w:'Finisce con <code>.h</code>: contiene prototipi.'},
   {t:'<code>main.o</code>',c:2,w:'Finisce con <code>.o</code>: lo crea <code>gcc -c</code>.'},
   {t:'<code>calc</code>',c:3,w:'Nessuna estensione: è il programma creato da <code>gcc -o calc ...</code>.'},
   {t:'<code>stdio.h</code>',c:1,w:'È l\'header della libreria standard: prototipi di <code>printf</code>, <code>scanf</code>…'},
   {t:'<code>a.out</code>',c:3,w:'È il nome che gcc dà all\'eseguibile quando non usi <code>-o</code>. Qui <code>.out</code> non indica un tipo: è solo il nome.'},
   {t:'<code>operazioni.c</code>',c:0,w:'Finisce con <code>.c</code>: codice sorgente.'}]);
  },
});
})((typeof window !== 'undefined' ? window : globalThis));
