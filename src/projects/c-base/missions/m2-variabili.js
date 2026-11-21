/* Missione 2 del progetto c-base: Variabili e proprietà. */
(function (root) {
const LI = root.LI;
// Spiegazioni delle risposte sbagliate (vedi src/core/games.js)
LI.feedback.q['m2-vis'] = [{0:'Guarda dove è scritta <code>x</code>: dentro le graffe di <code>main</code> (riga 11). Una variabile locale si vede solo nel suo blocco, e <code>raddoppia</code> è fuori da quel blocco.'},{0:'Guarda la riga 6: anche <code>raddoppia</code> usa <code>contatore</code>.',1:'Guarda la riga 13: anche <code>main</code> usa <code>contatore</code>.'},{1:'Fino alla fine del programma vivono solo le variabili globali. <code>risultato</code> è scritta dentro una funzione: è locale.',2:'Ogni variabile prima o poi smette di esistere: al più tardi quando il programma finisce.'},{0:'Una variabile locale viene creata quando la funzione parte e distrutta quando finisce. Alla seconda chiamata è una variabile nuova.'}];
LI.feedback.q['m2-def'] = [{1:'La dichiarazione annuncia solo nome e tipo, come un cartello «qui esiste una variabile». Non riserva memoria.'},{0:'Questa riga crea anche la memoria per <code>x</code>: quindi non è soltanto un annuncio.',1:'Crea la memoria, è vero, ma allo stesso tempo annuncia nome e tipo: per le locali le due cose sono la stessa riga.'},{2:'Una dichiarazione non cancella niente. Le variabili locali spariscono da sole alla fine del loro blocco.'},{0:'Due definizioni vorrebbero dire due zone di memoria con lo stesso nome: il programma non saprebbe quale usare. Il linker dà l\'errore <code>multiple definition</code>.'}];
LI.feedback.c['m2-props'] = {d:['che genere di dato contiene e quanti byte occupa','il nome','in quali righe di codice si può usare (dove)','in quale periodo esiste in memoria (quando)'],h:['La frase parla di un nome.','La frase parla di genere di dato e di byte.','La frase parla di righe di codice: è una questione di «dove».','La frase parla di un periodo di tempo: è una questione di «quando».','Sono parole chiave del C che indicano generi di dato.','«Dalla riga… alla }»: parla di righe di codice, cioè di «dove».','«Dall\'avvio alla fine»: parla di tempo, cioè di «quando».','Sono regole su come si può scrivere un nome.']};

LI.mission('c-base', {
  id: 'm2', num: 2, nav: 'Variabili', title: 'Variabili e proprietà',
  desc: 'Tipo, identificatore, visibilità, tempo di vita. Globali e locali.',
  html: String.raw`
 <h1>Missione 2 · Le variabili e le loro proprietà</h1>
 <div class="goals"><h3>Cosa imparerai</h3><ul>
  <li>Le 4 proprietà di una variabile: <b>tipo</b>, <b>identificatore</b>, <b>visibilità</b> (scope), <b>tempo di vita</b>.</li>
  <li>Riconoscere nel codice le variabili <b>globali</b> e <b>locali</b>.</li>
  <li>La differenza tra <b>definizione</b> e <b>dichiarazione</b> di una variabile.</li></ul></div>
 <p>Una variabile è una <b>zona di memoria con un nome</b>. La dispensa la disegna come una scatola. Clicca sulle parti della riga qui sotto.</p>
 <div class="anat" id="anat">
  <button data-k="tipo">int</button><button data-k="id">eta</button><button data-k="val">= 16</button><button data-k="pv">;</button></div>
 <div class="detail" id="anatOut" style="min-height:90px">Clicca su <code>int</code>, su <code>eta</code> o su <code>= 16</code>.</div>
 <h3>Le 4 proprietà</h3>
 <div class="props">
  <div class="prop"><b>1. Tipo</b>Che genere di dato contiene (<code>int</code>, <code>char</code>, <code>double</code>) e quanti byte occupa.</div>
  <div class="prop"><b>2. Identificatore</b>Il nome che usi nel codice per arrivare a quella memoria: <code>eta</code>.</div>
  <div class="prop" style="border-top-color:var(--glob)"><b>3. Visibilità (scope)</b>Le <b>righe di codice</b> in cui puoi usare il nome. È una cosa di <b>spazio</b>: dove.</div>
  <div class="prop" style="border-top-color:var(--loc)"><b>4. Tempo di vita</b>Il <b>periodo</b>, mentre il programma gira, in cui la variabile esiste in memoria. È una cosa di <b>tempo</b>: quando.</div>
 </div>

 <h2>Globali e locali</h2>
 <div class="grid2">
  <div class="card" style="border-top:6px solid var(--glob)"><h3 style="margin-top:0"><span class="tag t-g">Globale</span></h3>
   <ul><li><b>Dove si scrive:</b> fuori da tutte le funzioni, di solito in alto dopo gli <code>#include</code>.</li>
   <li><b>Visibilità:</b> dalla riga dove è definita fino alla fine del file. Tutte le funzioni sotto di lei la vedono.</li>
   <li><b>Tempo di vita:</b> tutto il programma. Nasce prima di <code>main</code>, muore quando il programma finisce.</li>
   <li>Se non le dai un valore, vale <b>0</b>.</li></ul></div>
  <div class="card" style="border-top:6px solid var(--loc)"><h3 style="margin-top:0"><span class="tag t-l">Locale</span></h3>
   <ul><li><b>Dove si scrive:</b> dentro una funzione o un blocco <code>{ }</code>. Anche i <b>parametri</b> di una funzione sono locali.</li>
   <li><b>Visibilità:</b> dalla riga dove è definita fino alla <code>}</code> che chiude il suo blocco.</li>
   <li><b>Tempo di vita:</b> nasce quando il programma entra nel blocco, muore quando esce.</li>
   <li>Se non le dai un valore, contiene un valore <b>casuale</b>: non usarla prima di assegnarla.</li></ul></div>
 </div>
 <div id="g-m2a"></div>

 <h2>Simulatore del tempo di vita</h2>
 <p>Premi «Avanti». La riga gialla è quella che il programma sta eseguendo. A destra vedi quali variabili esistono in memoria in quel momento.</p>
 <div class="sim">
  <div><div class="code" id="simCode"></div>
   <div class="row"><button class="btn" id="simNext">Avanti ▶</button><button class="btn ghost" id="simBack">◀ Indietro</button><button class="btn ghost" id="simReset">Ricomincia</button></div></div>
  <div class="mem"><h4>Memoria</h4>
   <div class="zone"><div class="zt">Globali (esistono per tutto il programma)</div><div id="zG"></div></div>
   <div class="zone"><div class="zt">Locali di <code>main</code></div><div id="zM"></div></div>
   <div class="zone"><div class="zt">Locali di <code>raddoppia</code></div><div id="zR"></div></div>
   <div class="zt">Schermo:</div><div class="gccout" id="simScreen" style="min-height:36px"></div></div>
 </div>
 <div class="note" id="simNote" aria-live="polite"></div>

 <h2>Definizione e dichiarazione</h2>
 <div class="grid2">
  <div class="card"><h3 style="margin-top:0">Definizione</h3><p>È l'istruzione che <b>crea la variabile</b>: riserva la memoria (crea la scatola).</p><pre><code>int punti;      /* definizione */</code></pre><p style="margin:0">In tutto il programma ci può essere <b>una sola</b> definizione per ogni variabile globale.</p></div>
  <div class="card"><h3 style="margin-top:0">Dichiarazione</h3><p>Dice solo al compilatore: «esiste una variabile con questo <b>nome</b> e questo <b>tipo</b>, creata da un'altra parte». <b>Non</b> riserva memoria.</p><p style="margin:0">Per le variabili <b>locali</b> definizione e dichiarazione sono la <b>stessa riga</b>. La differenza conta per le variabili globali usate in più file (lo vedremo più avanti).</p></div>
 </div>
 <div id="g-m2b"></div>
<details class="deep"><summary>Approfondimento · quanti byte occupa un tipo?</summary><div>
  <p>Ogni tipo occupa un certo numero di <b>byte</b> in memoria (1 byte = 8 bit). Puoi chiederlo al computer con <code>sizeof</code>:</p>
<pre><code>printf("%zu\n", sizeof(int));   /* di solito stampa 4 */</code></pre>
  <p>Valori tipici su un PC: <code>char</code> 1 byte, <code>int</code> 4 byte, <code>double</code> 8 byte. Possono cambiare da un computer all'altro.</p></div></details>
 <details class="deep"><summary>Approfondimento · perché non usare una locale senza valore?</summary><div>
<pre><code>int main(void){
    int totale;          /* nessun valore iniziale */
    totale = totale + 5; /* SBAGLIATO: quanto valeva totale? */
}</code></pre>
  <p>Una variabile locale riceve una zona di memoria che prima era usata da altro. Dentro c'è un valore <b>casuale</b>. Il risultato cambia da un'esecuzione all'altra. Soluzione: dai sempre un valore iniziale, ad esempio <code>int totale = 0;</code>. Le globali invece partono da 0 automaticamente.</p>
  <p class="refs">Per saperne di più: dispensa, <a href="https://github.com/TheBitPoets/2cornot2c#variabili">Variabili</a> · <a href="https://github.com/TheBitPoets/2cornot2c#block-scope">Block scope</a> · <a href="https://github.com/TheBitPoets/2cornot2c#file-scope">File scope</a> · <a href="https://github.com/TheBitPoets/2cornot2c#differenza-tra-definizione-e-dichiarazione-di-variabile">Definizione e dichiarazione</a>.</p></div></details>
  <div class="remember"><h3>Ricorda</h3><ul>
  <li>4 proprietà: tipo, identificatore, visibilità (<b>dove</b>), tempo di vita (<b>quando</b>).</li>
  <li><span class="tag t-g">globale</span> fuori dalle funzioni → visibile in tutto il file (dalla sua riga in giù), vive per tutto il programma.</li>
  <li><span class="tag t-l">locale</span> dentro un blocco <code>{ }</code> (anche i parametri) → visibile solo nel blocco, vive solo mentre il blocco è in esecuzione.</li>
  <li>Definizione = crea la memoria. Dichiarazione = annuncia nome e tipo, senza creare memoria.</li></ul></div>
`,
  init() {
  const { $, $$, esc, quiz, classify, codeLines, gameBox, regStar, give } = LI;
  const stars = LI.progress.stars;
  /* ================= M2 ================= */
  const AN={tipo:'<b>Tipo:</b> <code>int</code> vuol dire numero intero. Il tipo decide cosa può contenere la scatola e quanti byte occupa (di solito 4 per un <code>int</code>).',
   id:'<b>Identificatore:</b> <code>eta</code> è il nome. Nel codice scrivi <code>eta</code> per leggere o cambiare il valore.',
   val:'<b>Inizializzazione:</b> <code>= 16</code> mette il primo valore nella scatola. Non è una proprietà: il valore può cambiare durante il programma.',
   pv:'Il <b>punto e virgola</b> chiude l\'istruzione.'};
  $$('#anat button').forEach(b=>b.onclick=()=>{$$('#anat button').forEach(x=>x.classList.toggle('sel',x===b));$('#anatOut').innerHTML=AN[b.dataset.k]+'<br><span style="color:var(--soft)">Visibilità e tempo di vita non si leggono in questa riga: dipendono da <b>dove</b> la scrivi (dentro o fuori da una funzione).</span>'});
  
  const g2a=$('#g-m2a');
  classify(g2a,'m2-props','m2','Quale proprietà?','Leggi la frase e scegli la proprietà giusta.',['Tipo','Identificatore','Visibilità','Tempo di vita'],[
   {t:'Il nome della variabile, ad esempio <code>eta</code>.',c:1,w:'Il nome è l\'identificatore.'},
   {t:'Dice che genere di dato contiene e quanti byte occupa.',c:0,w:'Questo è il tipo.'},
   {t:'Le righe di codice in cui posso usare la variabile.',c:2,w:'Visibilità = dove (quali righe).'},
   {t:'Il periodo, mentre il programma gira, in cui la variabile esiste in memoria.',c:3,w:'Tempo di vita = quando.'},
   {t:'<code>int</code>, <code>char</code>, <code>double</code>.',c:0,w:'Sono tipi.'},
   {t:'Per una variabile locale: dalla riga dove è definita fino alla <code>}</code> del suo blocco.',c:2,w:'Parla di righe di codice: è la visibilità.'},
   {t:'Per una variabile globale: dall\'avvio alla fine del programma.',c:3,w:'Parla di tempo di esecuzione: è il tempo di vita.'},
   {t:'Deve iniziare con una lettera o con <code>_</code> e non può essere una parola chiave come <code>int</code>.',c:1,w:'Sono le regole per scrivere un nome (identificatore).'}]);
  
  // caccia alle variabili
  const HUNT=[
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
  const HV={contatore:{g:1,from:2,to:15,w:'È scritta fuori da tutte le funzioni: è <b>globale</b>. È visibile dalla riga 2 fino alla fine del file, quindi la usano sia <code>raddoppia</code> sia <code>main</code>.'},
   n:{g:0,from:4,to:8,w:'È un <b>parametro</b>: i parametri sono variabili <b>locali</b> della funzione. Visibile solo dentro <code>raddoppia</code> (righe 4–8).'},
   risultato:{g:0,from:5,to:8,w:'È dentro le graffe di <code>raddoppia</code>: è <b>locale</b>. Visibile dalla riga 5 alla riga 8.'},
   x:{g:0,from:11,to:15,w:'È dentro <code>main</code>: è <b>locale</b>. Visibile dalla riga 11 alla 15. <code>raddoppia</code> non la vede.'},
   y:{g:0,from:12,to:15,w:'È dentro <code>main</code>: è <b>locale</b>. Visibile dalla riga 12 alla 15.'}};
  (function(){const id='m2-hunt';g2a.insertAdjacentHTML('beforeend',gameBox(id,'m2','Caccia alle variabili','Ci sono 5 variabili con il bordo. Clicca una variabile, poi scegli «Globale» o «Locale». Le righe colorate mostrano dove la variabile è visibile.'));
   const box=g2a.lastElementChild.querySelector('.gb');
   box.innerHTML=`<div class="code" id="huntCode"></div><div class="row"><span id="huntSel">Nessuna variabile scelta.</span><button class="opt" id="hG">Globale</button><button class="opt" id="hL">Locale</button></div><div class="fb" id="huntFb"></div>`;
   codeLines($('#huntCode'),HUNT.map(l=>l.replace(/@(\w+)@/g,(m,v)=>`<button class="vbtn" data-v="${v}">${v}</button>`)));
   let cur=null;const done={};
   const paint=v=>{$$('#huntCode .ln').forEach(l=>{const n=+l.dataset.n;l.classList.remove('scope-g','scope-l');if(v&&n>=HV[v].from&&n<=HV[v].to)l.classList.add(HV[v].g?'scope-g':'scope-l')})};
   const mark=v=>{const b=box.querySelector(`.vbtn[data-v="${v}"]`);b.classList.add(HV[v].g?'g':'l')};
   box.querySelectorAll('.vbtn').forEach(b=>b.onclick=()=>{cur=b.dataset.v;box.querySelectorAll('.vbtn').forEach(x=>x.classList.toggle('pick',x===b));$('#huntSel').innerHTML=`Hai scelto <code>${cur}</code>. È globale o locale?`;$('#huntFb').className='fb';if(done[cur])paint(cur);else paint(null)});
   const ans=g=>{if(!cur){$('#huntFb').className='fb show ko';$('#huntFb').innerHTML='Prima clicca una variabile nel codice.';return}
    const fb=$('#huntFb');if(!!HV[cur].g===g){done[cur]=1;mark(cur);paint(cur);fb.className='fb show ok';fb.innerHTML='<b>Giusto.</b> '+HV[cur].w;if(Object.keys(HV).every(k=>done[k]))give(id)}
    else{fb.className='fb show ko';fb.innerHTML='<b>Non è così.</b> Guarda <b>dove</b> è scritta: dentro le graffe di una funzione (o tra le sue parentesi tonde) oppure fuori da tutte le funzioni?'}};
   $('#hG').onclick=()=>ans(true);$('#hL').onclick=()=>ans(false);
   if(stars[id])Object.keys(HV).forEach(k=>{done[k]=1;mark(k)});
  })();
  quiz(g2a,'m2-vis','m2','Chi vede chi?',[
   {q:'Nel codice qui sopra, la funzione <code>raddoppia</code> può usare la variabile <code>x</code>?',o:['Sì','No'],a:1,w:'<code>x</code> è locale di <code>main</code>: fuori dalle graffe di <code>main</code> non è visibile.'},
   {q:'Dove è visibile <code>contatore</code>?',o:['Solo in <code>main</code>','Solo in <code>raddoppia</code>','In tutte e due le funzioni'],a:2,w:'È globale ed è definita in alto, quindi la vedono tutte le funzioni scritte sotto.'},
   {q:'Quando smette di esistere <code>risultato</code>?',o:['Quando <code>raddoppia</code> termina (dopo il <code>return</code>)','Quando finisce tutto il programma','Mai'],a:0,w:'È locale: vive solo mentre la funzione è in esecuzione.'},
   {q:'Se chiamo <code>raddoppia</code> due volte, <code>risultato</code> ricorda il valore della prima volta?',o:['Sì','No, ogni volta viene creata di nuovo'],a:1,w:'Una variabile locale nasce a ogni chiamata e muore alla fine. Per questo non ricorda niente.'}]);
  
  // simulatore
  const SIM=[
   {l:2,G:{contatore:0},M:null,R:null,o:'',t:'Il programma parte. <b>Prima</b> di eseguire <code>main</code>, viene creata la variabile <span class="tag t-g">globale</span> <code>contatore</code> con valore 0.'},
   {l:10,G:{contatore:0},M:{},R:null,o:'',t:'Il programma entra in <code>main</code>. Le sue variabili locali non esistono ancora.'},
   {l:11,G:{contatore:0},M:{x:5},R:null,o:'',t:'Viene creata la variabile <span class="tag t-l">locale</span> <code>x</code> con valore 5.'},
   {l:4,G:{contatore:0},M:{x:5},R:{n:5},o:'',t:'Riga 12: <code>main</code> chiama <code>raddoppia(x)</code>. Si entra nella funzione: viene creato il parametro <code>n</code> con una <b>copia</b> del valore di <code>x</code> (5).'},
   {l:5,G:{contatore:0},M:{x:5},R:{n:5,risultato:10},o:'',t:'Viene creata la locale <code>risultato</code> = 5 * 2 = 10.'},
   {l:6,G:{contatore:1},M:{x:5},R:{n:5,risultato:10},o:'',t:'<code>raddoppia</code> può usare <code>contatore</code> perché è globale. Ora vale 1.'},
   {l:7,G:{contatore:1},M:{x:5},R:{n:5,risultato:10},o:'',t:'<code>return risultato;</code> restituisce 10 a chi ha chiamato la funzione.'},
   {l:12,G:{contatore:1},M:{x:5,y:10},R:null,o:'',t:'La funzione è finita: <code>n</code> e <code>risultato</code> <b>non esistono più</b>. In <code>main</code> viene creata <code>y</code> con il valore restituito (10).'},
   {l:13,G:{contatore:1},M:{x:5,y:10},R:null,o:'10 1',t:'<code>printf</code> stampa <code>y</code> e <code>contatore</code>.'},
   {l:14,G:{contatore:1},M:{x:5,y:10},R:null,o:'10 1',t:'<code>main</code> termina con <code>return 0</code>.'},
   {l:15,G:{contatore:1},M:null,R:null,o:'10 1',t:'Le locali di <code>main</code> (<code>x</code>, <code>y</code>) non esistono più.'},
   {l:0,G:null,M:null,R:null,o:'10 1',t:'Il programma è finito: anche la globale <code>contatore</code> non esiste più. <b>Fine della simulazione.</b>'}];
  codeLines($('#simCode'),HUNT.map(l=>l.replace(/@(\w+)@/g,'$1')));
  let si=0;
  const boxes=(o,c)=>o?Object.entries(o).map(([k,v])=>`<span class="boxv ${c}"><span class="bx">${v}</span><span class="nm">${k}</span></span>`).join('')||'<span class="zt">(ancora nessuna)</span>':'<span class="zt">—</span>';
  function sim(){const s=SIM[si];$$('#simCode .ln').forEach(l=>l.classList.toggle('cur',+l.dataset.n===s.l));
   $('#zG').innerHTML=boxes(s.G,'g');$('#zM').innerHTML=boxes(s.M,'l');$('#zR').innerHTML=boxes(s.R,'l');$('#simScreen').textContent=s.o;
   $('#simNote').innerHTML=`<b>Passo ${si+1} di ${SIM.length}.</b> ${s.t}`;$('#simNext').disabled=si===SIM.length-1;$('#simBack').disabled=si===0}
  $('#simNext').onclick=()=>{if(si<SIM.length-1){si++;sim()}};$('#simBack').onclick=()=>{if(si>0){si--;sim()}};$('#simReset').onclick=()=>{si=0;sim()};sim();
  
  quiz($('#g-m2b'),'m2-def','m2','Definizione o dichiarazione?',[
   {q:'Quale delle due <b>crea</b> davvero la variabile in memoria?',o:['La definizione','La dichiarazione'],a:0,w:'La definizione riserva la memoria. La dichiarazione annuncia solo nome e tipo.'},
   {q:'Dentro <code>main</code> scrivo <code>int x;</code>. Che cos\'è?',o:['Solo una dichiarazione','Solo una definizione','Definizione e dichiarazione insieme'],a:2,w:'Per le variabili locali le due cose coincidono: la stessa riga annuncia e crea la variabile.'},
   {q:'A cosa serve una dichiarazione?',o:['A dire al compilatore nome e tipo di una variabile che esiste già (anche in un altro file), senza creare memoria','A dare un nuovo valore alla variabile','A cancellare la variabile'],a:0,w:'Proprio così: è un annuncio per il compilatore.',x:{1:'Dare un nuovo valore è un <b>assegnamento</b> (ad esempio <code>x = 5;</code>).'}},
   {q:'Posso <b>definire</b> due volte la stessa variabile globale nel programma?',o:['Sì','No, si avrebbero due scatole con lo stesso nome: errore'],a:1,w:'Una variabile ha una sola definizione. Le dichiarazioni invece possono essere tante.'}]);
  },
});
})((typeof window !== 'undefined' ? window : globalThis));
