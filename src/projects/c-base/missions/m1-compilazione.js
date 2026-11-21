/* Missione 1 del progetto c-base: Il processo di compilazione. */
(function (root) {
const LI = root.LI;
// Spiegazioni delle risposte sbagliate (vedi src/core/games.js)
LI.feedback.q['m1-q'] = [{0:'Per fermarsi dopo una fase serve un\'opzione (<code>-E</code>, <code>-S</code>, <code>-c</code>). In questo comando non ce n\'è nessuna.',2:'Il linking è solo l\'ultima fase. Prima gcc deve preparare il file oggetto, quindi fa anche le fasi precedenti.'},{0:'<code>-c</code> si ferma più tardi: dopo l\'assemblatore (fase 3), e crea il <code>.o</code>.',1:'<code>-S</code> si ferma dopo il compilatore (fase 2) e crea il <code>.s</code>. Cerchiamo la fase 1.'},{}];
LI.feedback.q['m1-why'] = [{1:'<code>-c</code> crea il file oggetto: è codice macchina binario e non si legge come testo. Non vedresti la macro.',2:'Così ottieni il programma finito: il lavoro del preprocessore non lo vedi.'},{0:'<code>-S</code> si ferma prima, all\'assembly (<code>.s</code>). Per unire i file il linker vuole i <code>.o</code>.',2:'<code>-E</code> si ferma dopo il preprocessore: ottieni codice C, non un file oggetto.'},{1:'<code>-c</code> crea il <code>.o</code>: codice macchina binario, non leggibile come testo.',2:'<code>cat hello.c</code> mostra il tuo codice C, non l\'assembly.'},{2:'<code>-E</code> si ferma alla prima fase: non arrivi al programma.'},{0:'Il comando è corretto: manca solo dove mettere il risultato.',2:'Il file lo crea il terminale grazie a <code>&gt;</code>. Senza <code>&gt;</code>, nessun file.'},{0:'Maiuscole e minuscole sono diverse: <code>-s</code> e <code>-S</code> sono due opzioni distinte.'}];
LI.feedback.c['m1-out'] = {d:['codice C con le righe # già eseguite','assembly: istruzioni per la CPU scritte come parole','file oggetto: codice macchina non ancora completo','il programma finito, che si avvia'],h:['Il preprocessore lavora solo sul testo: il suo risultato è ancora codice C.','Il compilatore traduce il C in un altro linguaggio, ancora scritto come testo.','L\'assemblatore produce codice macchina, ma il programma non è ancora completo.','È l\'ultima fase: dopo di lei il programma è pronto.']};
LI.feedback.c['m1-obj'] = {d:['codice macchina non completo, creato dall\'assemblatore','il programma completo, creato dal linker','la frase vale per entrambi'],h:['Pensa all\'ordine delle fasi: l\'assemblatore è la fase 3.','Il linker è l\'ultima fase: che file crea?','Prova a chiederti: il file eseguibile contiene codice macchina? E il file oggetto?','Si può avviare solo un file completo.','Il codice della libreria lo aggiunge il linker: prima di lui manca.','<code>-c</code> si ferma prima del linker.','Il linker unisce file non ancora completi.']};

LI.mission('c-base', {
  id: 'm1', num: 1, nav: 'Compilazione', title: 'Il processo di compilazione',
  desc: '4 fasi, cosa produce ognuna, oggetto ed eseguibile.',
  html: String.raw`
 <h1>Missione 1 · Il processo di compilazione</h1>
 <div class="goals"><h3>Cosa imparerai</h3><ul>
  <li>Il processo ha <b>4 fasi</b>, sempre in questo ordine.</li>
  <li>Cosa <b>produce</b> ogni fase (il file in uscita).</li>
  <li>La differenza tra <b>file oggetto</b> (<code>.o</code>) e <b>file eseguibile</b>.</li></ul></div>
 <p>Hai scritto il tuo programma nel file <code>hello.c</code>. Il computer però non sa eseguire il codice C: sa eseguire solo <b>codice macchina</b>. Per trasformare il file, nel terminale scrivi questo comando. <b>Clicca su ogni parola</b> per sapere cosa vuol dire:</p>
 <div data-anat="gcc"></div>
 <p class="howto">Non ti è chiaro cos'è un comando o un'opzione? Guarda <a href="?progetto=ambiente#m3">Il laboratorio, missione 3</a>.</p>
 <p>Il comando è uno solo, ma dentro gcc il file passa da 4 programmi, uno dopo l'altro. Ogni programma riceve un file e ne produce uno nuovo.</p>
 <p><b>Clicca su ogni fase</b> per vedere cosa fa. Oppure premi «Avanti» per seguire il file passo per passo.</p>
 <div class="pipe" id="pipe"></div>
 <p class="libbox" id="libnote">Il linker prende anche i <b>file oggetto della libreria C</b> (dove c'è il codice di <code>printf</code>).</p>
 <div class="row"><button class="btn" id="stepBtn">Avanti ▶</button><button class="btn ghost" id="stepReset">Ricomincia</button></div>
 <div class="detail" id="detail" aria-live="polite"></div>

 <h2>Fermarsi a metà: <code>-E</code>, <code>-S</code>, <code>-c</code></h2>
 <p>Quando scrivi <code>gcc -o hello hello.c</code>, gcc fa tutte e 4 le fasi. I file intermedi (<code>.i</code>, <code>.s</code>, <code>.o</code>) vengono creati e poi <b>buttati via</b>: tu vedi solo il programma finale.</p>
 <p>Con le opzioni <code>-E</code>, <code>-S</code> e <code>-c</code> dici a gcc: «<b>fermati a questa fase</b> e lasciami il file». Sono come i pulsanti di pausa della catena di montaggio. Attenzione alle maiuscole: <code>-E</code> e <code>-S</code> sono <b>maiuscole</b>, <code>-c</code> è <b>minuscola</b>.</p>
 <div class="stopc" style="border-color:var(--pp)"><h3><span class="tag t-pp">Fase 1</span> Fermarsi dopo il preprocessore: <code>-E</code></h3>
  <div data-anat="gccE"></div>
  <dl><dt>Perché scrivo questo comando?</dt><dd>Per <b>vedere cosa ha fatto il preprocessore</b>: se una macro è stata sostituita come pensavi, cosa è arrivato nel file con <code>#include</code>. Lo usi quando un <code>#define</code> non fa quello che ti aspetti.</dd>
  <dt>Cosa ottengo?</dt><dd>Il file <code>hello.i</code>: è ancora codice C, ma lunghissimo (centinaia di righe, perché dentro c'è <code>stdio.h</code>). Puoi leggerlo con <code>vim hello.i</code>.</dd>
  <dt>E se dimentico <code>&gt; hello.i</code>?</dt><dd>Non succede niente di male: il risultato viene scritto sullo schermo invece che in un file, e scorre via velocissimo.</dd></dl></div>
 <div class="stopc" style="border-color:var(--cc)"><h3><span class="tag t-cc">Fase 2</span> Fermarsi dopo il compilatore: <code>-S</code></h3>
  <div data-anat="gccS"></div>
  <dl><dt>Perché scrivo questo comando?</dt><dd>Per <b>curiosità e per studiare</b>: vedere come il tuo codice C diventa istruzioni per la CPU. Nel lavoro di tutti i giorni si usa poco.</dd>
  <dt>Cosa ottengo?</dt><dd>Il file <code>hello.s</code>: testo in linguaggio assembly, con istruzioni come <code>mov</code> (sposta un valore) e <code>call printf</code> (chiama printf).</dd></dl></div>
 <div class="stopc" style="border-color:var(--as)"><h3><span class="tag t-as">Fase 3</span> Fermarsi dopo l'assemblatore: <code>-c</code></h3>
  <div data-anat="gccc"></div>
  <dl><dt>Perché scrivo questo comando?</dt><dd>È quello che userai <b>davvero</b>. Serve quando il programma è fatto da <b>più file</b>: crei un file oggetto per ogni file <code>.c</code> e poi li unisci con il linker (lo fai nella <a href="#m4">Missione 4</a>).</dd>
  <dt>Cosa ottengo?</dt><dd>Il file oggetto <code>hello.o</code>. Contiene codice macchina, ma <b>non si può avviare</b>: manca ancora il lavoro del linker.</dd></dl></div>
 <div class="stopc" style="border-color:var(--ld)"><h3><span class="tag t-ld">Fino alla fine</span> Nessuna di queste opzioni</h3>
  <p style="margin:0"><code>gcc -o hello hello.c</code> fa tutte e 4 le fasi e crea il programma <code>hello</code>. Se scrivi solo <code>gcc hello.c</code> (senza <code>-o</code>), il programma si chiama <code>a.out</code>.</p></div>

 <h2>Oggetto o eseguibile?</h2>
 <div class="grid2">
  <div class="card"><h3 style="margin-top:0"><span class="tag t-as">hello.o</span> file oggetto</h3>
   <ul><li>Lo produce l'<b>assemblatore</b>.</li><li>Contiene codice macchina, ma <b>non è completo</b>: chiama <code>printf</code> ma il codice di <code>printf</code> non c'è.</li><li><b>Non</b> si può avviare.</li><li>Si ottiene con <code>gcc -c hello.c</code>.</li></ul></div>
  <div class="card"><h3 style="margin-top:0"><span class="tag t-ld">hello</span> file eseguibile</h3>
   <ul><li>Lo produce il <b>linker</b>.</li><li>Unisce il tuo <code>.o</code> con i <code>.o</code> della libreria: ora è <b>completo</b>.</li><li>Si avvia con <code>./hello</code>.</li><li>Si ottiene con <code>gcc -o hello hello.c</code>.</li></ul></div>
 </div>

 <div id="g-m1"></div>
<details class="deep"><summary>Approfondimento · vedere le 4 fasi con i tuoi occhi (in laboratorio)</summary><div>
  <p>Prova questi comandi uno alla volta nella macchina virtuale. Dopo ognuno, scrivi <code>ls</code> per vedere il file nuovo.</p>
<pre><code>gcc -E hello.c &gt; hello.i     # fase 1: crea hello.i
wc -l hello.c hello.i         # conta le righe: hello.i è molto più lungo!
gcc -S hello.c                # fasi 1-2: crea hello.s
cat hello.s                   # leggi l'assembly
gcc -c hello.c                # fasi 1-3: crea hello.o
gcc -o hello hello.o          # fase 4: il linker crea l'eseguibile
./hello                       # avvia il programma</code></pre>
  <p>Tutto quello che c'è dopo <code>#</code> su ogni riga è un commento per te: non scriverlo nel terminale. <code>wc -l</code> (<i>word count</i>, con l'opzione <code>-l</code> = <i>lines</i>) conta le righe di un file.</p>
  <p class="refs">Per saperne di più: dispensa, <a href="https://github.com/TheBitPoets/2cornot2c#il-processo-di-compilazione">Il processo di compilazione</a> · <a href="?progetto=ambiente#m3">Il laboratorio, missione 3</a> (come si legge un comando) · <a href="#m0">Missione 0</a> (gcc parola per parola) · <a href="#m5">Missione 5</a> (cosa fa il preprocessore).</p></div></details>
  <div class="remember"><h3>Ricorda</h3><ol>
  <li><span class="tag t-pp">Preprocessore</span> → <code>.i</code> (codice C con le righe <code>#</code> già eseguite)</li>
  <li><span class="tag t-cc">Compilatore</span> → <code>.s</code> (assembly)</li>
  <li><span class="tag t-as">Assemblatore</span> → <code>.o</code> (file oggetto)</li>
  <li><span class="tag t-ld">Linker</span> → eseguibile (tutti i <code>.o</code> uniti)</li></ol>
  <p style="margin:0">Fermarsi prima: <code>gcc -E</code> (dopo il preprocessore), <code>gcc -S</code> (dopo il compilatore), <code>gcc -c</code> (dopo l'assemblatore).</p></div>
`,
  init() {
  const { $, $$, esc, quiz, classify, codeLines, gameBox, regStar, give } = LI;
  const stars = LI.progress.stars;
  /* ================= M1 ================= */
  const ST=[
   {k:'pp',n:'Preprocessore',p:'cpp',in:'hello.c',out:'hello.i',what:'Lavora sul <b>testo</b>. Esegue le righe che iniziano con <code>#</code>: copia dentro i file <code>.h</code> (<code>#include</code>), sostituisce le <b>macro</b> (nomi creati con <code>#define</code>: le vedrai nella Missione 5), elimina il codice spento (<code>#if</code>) e toglie i commenti.',outd:'<code>hello.i</code>: è ancora codice C, ma molto più lungo (dentro c\'è anche il contenuto di <code>stdio.h</code>).',cmd:'gcc -E hello.c > hello.i'},
   {k:'cc',n:'Compilatore',p:'cc',in:'hello.i',out:'hello.s',what:'Traduce il codice C in <b>assembly</b>: istruzioni per la CPU scritte con parole (<code>mov</code>, <code>call</code>…). Qui controlla anche il codice: <b>errori e warning</b> arrivano da questa fase.',outd:'<code>hello.s</code>: un file di testo in linguaggio assembly.',cmd:'gcc -S hello.c'},
   {k:'as',n:'Assemblatore',p:'as',in:'hello.s',out:'hello.o',what:'Traduce l\'assembly in <b>codice macchina</b> (numeri binari che la CPU capisce).',outd:'<code>hello.o</code>: il <b>file oggetto</b>. È codice macchina, ma non è completo: il codice di <code>printf</code> non c\'è ancora.',cmd:'gcc -c hello.c'},
   {k:'ld',n:'Linker',p:'ld',in:'hello.o + libreria C',out:'hello',what:'<b>Unisce</b> il tuo file oggetto con i file oggetto della libreria C (dove c\'è il codice di <code>printf</code>) e crea un unico file.',outd:'<code>hello</code>: il <b>file eseguibile</b>. Si avvia con <code>./hello</code>.',cmd:'gcc -o hello hello.c (fa tutte e 4 le fasi)'}];
  const files=['hello.c','hello.i','hello.s','hello.o','hello'];
  $('#pipe').innerHTML=files.map((f,i)=>`<div class="file" id="f${i}">${f}</div>`+(i<4?`<span class="arrow" aria-hidden="true">→</span><button class="station s-${ST[i].k}" data-s="${i}"><b>${i+1}. ${ST[i].n}</b><small>${ST[i].p}</small></button><span class="arrow" aria-hidden="true">→</span>`:'')).join('');
  let step=-1;
  function showSt(i){$$('.station').forEach(b=>b.classList.toggle('sel',+b.dataset.s===i));$$('.pipe .file').forEach((f,j)=>f.classList.toggle('lit',i>=0&&(j===i||j===i+1)));
   const s=ST[i],d=$('#detail');d.style.borderLeftColor=`var(--${s.k})`;
   d.innerHTML=`<h3 style="margin:0"><span class="tag t-${s.k}">Fase ${i+1}</span> ${s.n} <span class="mono" style="color:var(--soft)">(${s.p})</span></h3><p style="margin:.5em 0 0">${s.what}</p><dl><dt>Entra</dt><dd><code>${s.in}</code></dd><dt>Esce</dt><dd>${s.outd}</dd><dt>Comando</dt><dd><code>${s.cmd}</code></dd></dl>`}
  $$('.station').forEach(b=>b.onclick=()=>{step=+b.dataset.s;showSt(step)});
  $('#stepBtn').onclick=()=>{step=Math.min(3,step+1);showSt(step)};
  $('#stepReset').onclick=()=>{step=0;showSt(0)};
  showSt(0);step=0;
  
  const g1=$('#g-m1');
  // gioco ordine
  (function(){const id='m1-order';g1.insertAdjacentHTML('beforeend',gameBox(id,'m1','Metti le fasi in ordine','Clicca le fasi nell\'ordine giusto: prima la fase 1, poi la 2, e così via.'));
   const box=g1.lastElementChild.querySelector('.gb');const right=['Preprocessore','Compilatore','Assemblatore','Linker'];
   const mix=['Linker','Compilatore','Preprocessore','Assemblatore'];let pos=0;
   box.innerHTML=`<div class="slots">${right.map((r,i)=>`<div class="slot" id="sl${i}"><b>${i+1}.</b></div>`).join('')}</div><div class="opts">${mix.map(m=>`<button class="opt" data-n="${m}">${m}</button>`).join('')}</div><div class="fb"></div><button class="btn ghost" style="margin-top:8px">Ricomincia</button>`;
   const fb=box.querySelector('.fb');
   const reset=()=>{pos=0;right.forEach((r,i)=>$('#sl'+i).innerHTML=`<b>${i+1}.</b>`);box.querySelectorAll('.opt').forEach(b=>{b.disabled=false;b.className='opt'});fb.className='fb'};
   box.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{
    if(b.dataset.n===right[pos]){const k=ST[pos].k;$('#sl'+pos).innerHTML=`<b>${pos+1}.</b><span class="tag t-${k}">${b.dataset.n}</span>`;b.disabled=true;b.classList.add('right');pos++;fb.className='fb';
     if(pos===4){fb.className='fb show ok';fb.innerHTML='<b>Perfetto.</b> Preprocessore → Compilatore → Assemblatore → Linker.';give(id)}}
    else{fb.className='fb show ko';fb.innerHTML=`<b>Non ancora.</b> Al posto ${pos+1} non va «${b.dataset.n}». ${pos===0?'La prima fase lavora sulle righe con #.':pos===1?'Dopo il preprocessore il codice C va tradotto in assembly.':pos===2?'Ora l\'assembly diventa codice macchina (.o).':'L\'ultima fase unisce i file oggetto.'}`}});
   box.querySelector('.btn').onclick=reset;
   if(stars[id]){right.forEach((r,i)=>$('#sl'+i).innerHTML=`<b>${i+1}.</b><span class="tag t-${ST[i].k}">${r}</span>`);box.querySelectorAll('.opt').forEach(b=>b.disabled=true)}
  })();
  classify(g1,'m1-out','m1','Chi produce cosa?','Per ogni fase, scegli il file che esce.',['.i','.s','.o','eseguibile'],[
   {t:'<span class="tag t-pp">Preprocessore</span>',c:0,w:'Il preprocessore produce il file <code>.i</code>.',x:'Il preprocessore lavora sul testo: il suo file è ancora codice C.'},
   {t:'<span class="tag t-cc">Compilatore</span>',c:1,w:'Il compilatore produce l\'assembly <code>.s</code>.',x:'Il compilatore traduce il C in assembly.'},
   {t:'<span class="tag t-as">Assemblatore</span>',c:2,w:'L\'assemblatore produce il file oggetto <code>.o</code>.',x:'L\'assemblatore crea codice macchina, ma non ancora completo.'},
   {t:'<span class="tag t-ld">Linker</span>',c:3,w:'Il linker produce l\'eseguibile.',x:'Il linker è l\'ultima fase.'}]);
  classify(g1,'m1-obj','m1','File oggetto o file eseguibile?','Leggi la frase e scegli a cosa si riferisce.',['File oggetto (.o)','File eseguibile','Tutti e due'],[
   {t:'Lo produce l\'assemblatore.',c:0,w:'L\'assemblatore crea il <code>.o</code>.'},
   {t:'Lo produce il linker.',c:1,w:'Il linker crea l\'eseguibile.'},
   {t:'Contiene codice macchina.',c:2,w:'Tutti e due contengono codice macchina. La differenza è che il <code>.o</code> non è completo.'},
   {t:'Lo puoi avviare con <code>./nome</code>.',c:1,w:'Solo l\'eseguibile si può avviare.'},
   {t:'Chiama <code>printf</code>, ma il codice di <code>printf</code> dentro non c\'è.',c:0,w:'Nel <code>.o</code> manca ancora il codice della libreria: lo aggiunge il linker.'},
   {t:'Si ottiene con <code>gcc -c</code>.',c:0,w:'<code>-c</code> si ferma dopo l\'assemblatore.'},
   {t:'Si può unire con altri file <code>.o</code> per formare un programma.',c:0,w:'Il linker unisce più file oggetto.'}]);
  quiz(g1,'m1-q','m1','Domande veloci',[
   {q:'Cosa fa il comando <code>gcc -o hello hello.c</code>?',o:['Solo la fase di compilazione','Tutte e 4 le fasi, fino all\'eseguibile <code>hello</code>','Solo il linking'],a:1,w:'Senza opzioni per fermarsi, gcc fa tutte le fasi. <code>-o hello</code> dà il nome al file finale.'},
   {q:'Quale opzione ferma gcc <b>dopo il preprocessore</b>?',o:['<code>-c</code>','<code>-S</code>','<code>-E</code>'],a:2,w:'<code>-E</code> = solo preprocessore. <code>-S</code> si ferma all\'assembly, <code>-c</code> al file oggetto.'},
   {q:'In quale fase arrivano i <b>warning</b> sul codice C, ad esempio una funzione senza prototipo?',o:['Compilatore','Assemblatore','Linker'],a:0,w:'È il compilatore che controlla il codice C.',x:{1:'L\'assemblatore lavora sull\'assembly, non vede più il C.',2:'Il linker unisce file oggetto: i suoi errori sono diversi (ad esempio <code>undefined reference</code>).'}}]);
  
  /* ================= M1: perché scrivo questo comando ================= */
  quiz($('#g-m1'),'m1-why','m1','Quale comando scrivo se voglio…',[
   {q:'…controllare se la macro <code>#define MAX 10</code> è stata sostituita bene.',o:['<code>gcc -E hello.c &gt; hello.i</code>','<code>gcc -c hello.c</code>','<code>gcc -o hello hello.c</code>'],a:0,w:'Le macro le sostituisce il preprocessore. Con <code>-E</code> ti fermi lì e guardi il risultato in <code>hello.i</code>.'},
   {q:'…creare il file oggetto di <code>operazioni.c</code>, perché poi lo unirò ad altri file.',o:['<code>gcc -S operazioni.c</code>','<code>gcc -c operazioni.c</code>','<code>gcc -E operazioni.c</code>'],a:1,w:'<code>-c</code> crea <code>operazioni.o</code> e si ferma prima del linker.'},
   {q:'…vedere le istruzioni assembly del mio programma.',o:['<code>gcc -S hello.c</code>','<code>gcc -c hello.c</code>','<code>cat hello.c</code>'],a:0,w:'<code>-S</code> si ferma dopo il compilatore e lascia il file <code>hello.s</code>.'},
   {q:'…avere il programma pronto da avviare.',o:['<code>gcc -c hello.c</code>','<code>gcc -o hello hello.c</code>','<code>gcc -E hello.c</code>'],a:1,w:'Senza opzioni per fermarsi, gcc fa tutte le fasi fino all\'eseguibile.',x:{0:'Con <code>-c</code> ottieni <code>hello.o</code>, che non si può avviare.'}},
   {q:'Ho scritto <code>gcc -E hello.c</code> e ho dimenticato <code>&gt; hello.i</code>. Cosa succede?',o:['Errore','Il risultato viene scritto sullo schermo e nessun file viene creato','gcc crea comunque <code>hello.i</code>'],a:1,w:'È <code>&gt;</code> che dice al terminale di mettere il risultato in un file.'},
   {q:'Ho scritto <code>gcc -s hello.c</code> con la <b>s minuscola</b>. Ottengo <code>hello.s</code>?',o:['Sì','No: maiuscole e minuscole sono diverse. <code>-s</code> è un\'altra opzione e gcc crea <code>a.out</code>'],a:1,w:'<code>-S</code> maiuscola = fermati all\'assembly. <code>-s</code> minuscola = un\'opzione diversa: gcc fa tutte le fasi e crea il programma <code>a.out</code>.'}]);
  },
});
})((typeof window !== 'undefined' ? window : globalThis));
