/* Missione 3 del progetto c-base: Le funzioni. */
(function (root) {
const LI = root.LI;
// Spiegazioni delle risposte sbagliate (vedi src/core/games.js)
LI.feedback.q['m3-lib'] = [{0:'Se dentro <code>stdio.h</code> ci fosse il codice, il linker non servirebbe. Un file <code>.h</code> contiene solo i prototipi: come si usano le funzioni, non cosa fanno.',2:'Un eseguibile non finisce con <code>.h</code>. <code>.h</code> vuol dire header: un file di testo con dichiarazioni.'},{1:'Tu non hai mai scritto il codice di <code>printf</code>: lo hai solo chiamato.',2:'<code>stdio.h</code> contiene solo il prototipo di <code>printf</code>, non il suo codice.'},{1:'Il compilatore lavora solo sul tuo file e usa il prototipo per controllare la chiamata. Il codice di <code>printf</code> non lo vede.'},{0:'Il linker non legge il codice C: lavora con file oggetto. I prototipi servono prima, al compilatore.',2:'Il sistema operativo entra in gioco solo quando avvii il programma finito.'}];
LI.feedback.c['m3-cls'] = {d:['solo intestazione, finisce con ;','intestazione più corpo tra { }','usa la funzione, con dei valori tra parentesi'],h:['Guarda la fine: c\'è un <code>;</code> e non ci sono graffe.','All\'inizio non c\'è un tipo, e tra parentesi ci sono valori, non parametri.','Ci sono le graffe, con dentro le istruzioni.','Ci sono solo i tipi, niente graffe, e finisce con <code>;</code>.','All\'inizio non c\'è un tipo: stai usando printf, non la stai scrivendo.','Ci sono le graffe: dentro c\'è il corpo.']};

LI.mission('c-base', {
  id: 'm3', num: 3, nav: 'Funzioni', title: 'Le funzioni',
  desc: 'Prototipo, definizione, chiamata. Il file .h e il linker.',
  html: String.raw`
 <h1>Missione 3 · Le funzioni</h1>
 <div class="goals"><h3>Cosa imparerai</h3><ul>
  <li>Distinguere <b>prototipo</b> (dichiarazione), <b>definizione</b> e <b>chiamata</b>.</li>
  <li>Perché senza prototipo (o senza <code>#include</code>) arriva un <b>warning</b>.</li>
  <li>Il file <code>.h</code> contiene solo i prototipi; il <b>codice</b> della libreria arriva con il <b>linker</b>.</li>
  <li>Scrivere da solo una funzione semplice.</li></ul></div>
 <div class="code" id="fnCode"></div>
 <div class="grid2" style="margin-top:14px">
  <div class="prop" style="border-top-color:var(--proto)"><b><span class="tag t-p">Prototipo</span> = dichiarazione</b>Tipo di ritorno, nome, tipi dei parametri, e poi <b>punto e virgola</b>. Nessun corpo. I nomi dei parametri si possono togliere: <code>int somma(int, int);</code></div>
  <div class="prop" style="border-top-color:var(--def)"><b><span class="tag t-d">Definizione</span></b>Intestazione <b>più il corpo</b> tra <code>{ }</code>: le istruzioni che la funzione esegue. Una definizione è anche una dichiarazione.</div>
  <div class="prop" style="border-top-color:var(--call)"><b><span class="tag t-c">Chiamata</span></b>Il punto in cui la funzione viene <b>usata</b>: nome e valori tra parentesi, ad esempio <code>somma(2, 3)</code>.</div>
 </div>
 <div id="g-m3a"></div>

 <h2>Perché serve il prototipo?</h2>
 <p>Il compilatore legge il file <b>dall'alto in basso, una volta sola</b>. Quando arriva a una chiamata, deve già conoscere la funzione, per controllare che tu passi il <b>numero giusto</b> di parametri, del <b>tipo giusto</b>. Se non la conosce ancora, non può controllare e ti avvisa con un warning.</p>
 <p><b>Prova:</b> togli e rimetti le righe, poi premi «Compila».</p>
 <div class="pp2">
  <div><div class="code" id="wCode"></div>
   <label class="chk"><input type="checkbox" id="wInc" checked> riga 1: <code>#include &lt;stdio.h&gt;</code></label>
   <label class="chk"><input type="checkbox" id="wProto" checked> riga 2: prototipo <code>int somma(int, int);</code></label>
   <label class="chk"><input type="checkbox" id="wBad"> chiamata sbagliata: <code>somma(2)</code> invece di <code>somma(2, 3)</code></label>
   <button class="btn" id="wGo">Compila: gcc -o prova prova.c</button></div>
  <div><div class="gccout" id="wOut">Premi «Compila».</div><div class="note" id="wNote"></div></div>
 </div>

 <h2>Il file <code>.h</code> e la libreria: due cose diverse</h2>
 <div class="linkd">
  <div class="col"><div class="file">stdio.h</div><div class="lab">contiene solo i <b>prototipi</b><br><code>int printf(const char *, ...);</code></div></div>
  <div class="arrow">→</div>
  <div class="col"><div class="station s-pp" style="min-height:60px">#include<small>lo copia nel tuo file</small></div><div class="lab">serve al <b>compilatore</b> per controllare le chiamate</div></div>
  <div class="arrow">…</div>
  <div class="col"><div class="station s-ld" style="min-height:60px">Linker<small>unisce i file .o</small></div><div class="lab">prende il <b>codice</b> di <code>printf</code> dai file oggetto della libreria C</div></div>
 </div>
 <p>L'<code>#include</code> <b>non</b> mette nel programma il codice di <code>printf</code>. Mette solo il suo prototipo, come un'informazione per il compilatore. Il codice vero arriva dopo, nella fase di <b>linking</b>.</p>
 <div id="g-m3b"></div>

 <h2>Laboratorio: scrivi la tua funzione</h2>
 <p>Scegli una sfida. Scrivi <b>solo la definizione</b> della funzione. Premi «Prova»: la pagina chiama la tua funzione con alcuni valori e controlla il risultato.</p>
 <div class="row" id="labPick"></div>
 <div class="card" id="labBox"></div>
<details class="deep"><summary>Approfondimento · la funzione riceve copie dei valori</summary><div>
  <p>Quando scrivi <code>raddoppia(x)</code>, la funzione riceve una <b>copia</b> del valore di <code>x</code> nel parametro <code>n</code>. Se dentro la funzione cambi <code>n</code>, la <code>x</code> di <code>main</code> non cambia. Lo hai visto nel simulatore della <a href="#m2">Missione 2</a>.</p></div></details>
 <details class="deep"><summary>Approfondimento · perché <code>main</code> finisce con <code>return 0</code>?</summary><div>
  <p><code>main</code> è una funzione come le altre e restituisce un <code>int</code>. Chi lo riceve è il <b>sistema operativo</b>. Per convenzione <code>0</code> vuol dire «tutto bene», un altro numero vuol dire «c'è stato un problema». Nel terminale puoi leggerlo subito dopo aver avviato il programma con <code>echo $?</code>.</p></div></details>
 <details class="deep"><summary>Approfondimento · trova il prototipo di <code>printf</code> nel file .i</summary><div>
<pre><code>gcc -E hello.c | grep printf</code></pre>
  <p>Il simbolo <code>|</code> (si chiama <i>pipe</i>, «tubo») passa quello che scrive <code>gcc -E</code> al programma <code>grep</code>, che tiene solo le righe con la parola <code>printf</code>. Tra queste trovi il prototipo copiato da <code>stdio.h</code>: <code>extern int printf (const char *__restrict __format, ...);</code></p>
  <p class="refs">Per saperne di più: dispensa, <a href="https://github.com/TheBitPoets/2cornot2c#il-primo-programma-in-c">Il primo programma in C</a> · <a href="https://github.com/TheBitPoets/2cornot2c#funzioni">Funzioni</a>.</p></div></details>
  <div class="remember"><h3>Ricorda</h3><ul>
  <li><span class="tag t-p">prototipo</span> <code>int somma(int, int);</code> → finisce con <code>;</code></li>
  <li><span class="tag t-d">definizione</span> <code>int somma(int a, int b){ return a + b; }</code> → ha il corpo</li>
  <li><span class="tag t-c">chiamata</span> <code>r = somma(2, 3);</code> → usa la funzione</li>
  <li>Il prototipo deve stare <b>prima</b> della chiamata. Per le funzioni di libreria lo porta <code>#include</code>.</li>
  <li><code>.h</code> = prototipi per il compilatore. Codice della libreria = file oggetto, uniti dal linker.</li></ul></div>
`,
  init() {
  const { $, $$, esc, quiz, classify, codeLines, gameBox, regStar, give } = LI;
  const stars = LI.progress.stars;
  /* ================= M3 ================= */
  const FN=[['#include &lt;stdio.h&gt;',''],['<span style="color:var(--proto);font-weight:700">int somma(int a, int b);</span>','p'],['',''],['<span style="color:var(--def);font-weight:700">int main(void){</span>','d'],['    int r = <span style="color:var(--call);font-weight:700">somma(2, 3)</span>;','c'],['    <span style="color:var(--call);font-weight:700">printf("%d\\n", r)</span>;','c'],['    return 0;',''],['<span style="color:var(--def);font-weight:700">}</span>',''],['',''],['<span style="color:var(--def);font-weight:700">int somma(int a, int b){</span>','d'],['<span style="color:var(--def);font-weight:700">    return a + b;</span>',''],['<span style="color:var(--def);font-weight:700">}</span>','']];
  codeLines($('#fnCode'),FN.map(([t,k])=>t+(k?`   <span class="tag t-${k}" style="font-family:inherit;font-size:12px">${{p:'prototipo',d:'definizione',c:'chiamata'}[k]}</span>`:'')));
  const g3a=$('#g-m3a');
  classify(g3a,'m3-cls','m3','Prototipo, definizione o chiamata?','Guarda il pezzo di codice e scegli.',['Prototipo','Definizione','Chiamata'],[
   {t:'<code>int differenza(int a, int b);</code>',c:0,w:'Finisce con <code>;</code> e non ha corpo: è un prototipo.'},
   {t:'<code>risultato = differenza(10, 3);</code>',c:2,w:'Usa la funzione con dei valori: è una chiamata.'},
   {t:'<code>int differenza(int a, int b){ return a - b; }</code>',c:1,w:'Ha il corpo tra graffe: è una definizione.'},
   {t:'<code>int prodotto(int, int);</code>',c:0,w:'È un prototipo anche senza i nomi dei parametri: bastano i tipi.'},
   {t:'<code>printf("Ciao\\n");</code>',c:2,w:'Anche usare <code>printf</code> è una chiamata. La sua definizione è nella libreria C.'},
   {t:'<code>int main(void){ ... }</code>',c:1,w:'<code>main</code> ha il corpo: è una definizione.'}]);
  
  // warning simulator
  function wDraw(){const inc=$('#wInc').checked,pr=$('#wProto').checked,bad=$('#wBad').checked;
   const L=[inc?'#include &lt;stdio.h&gt;':'<span style="color:var(--soft)">// (riga tolta)</span>',pr?'int somma(int, int);':'<span style="color:var(--soft)">// (riga tolta)</span>','int main(void){',`    int r = somma(2${bad?'':', 3'});`,'    printf("%d\\n", r);','    return 0;','}','int somma(int a, int b){','    return a + b;','}'];codeLines($('#wCode'),L)}
  ['wInc','wProto','wBad'].forEach(i=>$('#'+i).onchange=wDraw);wDraw();
  $('#wGo').onclick=()=>{const inc=$('#wInc').checked,pr=$('#wProto').checked,bad=$('#wBad').checked;let o=[],n=[];
   if(pr&&bad){o.push('<span style="color:#ff9b93">prova.c:4:13: error: too few arguments to function \'somma\'</span>','prova.c:2:5: note: declared here');n.push('Il compilatore <b>conosce il prototipo</b>, quindi si accorge che manca un parametro e si ferma con un <b>errore</b>. Il prototipo ti ha protetto.')}
   if(!pr){o.push('<span style="color:#ffd36b">prova.c:4:13: warning: implicit declaration of function \'somma\' [-Wimplicit-function-declaration]</span>');n.push('Alla riga 4 il compilatore incontra <code>somma</code>, ma la definizione è più in basso (riga 8). Non sa com\'è fatta la funzione, quindi non può controllare la chiamata.'+(bad?' <b>Attenzione:</b> la chiamata sbagliata <code>somma(2)</code> passa senza errore. Il programma darà un risultato sbagliato!':''))}
   if(!inc){o.push('<span style="color:#ffd36b">prova.c:5:5: warning: implicit declaration of function \'printf\' [-Wimplicit-function-declaration]</span>','prova.c:1:1: note: include \'&lt;stdio.h&gt;\' or provide a declaration of \'printf\'');n.push('Senza <code>#include &lt;stdio.h&gt;</code> manca il prototipo di <code>printf</code>. Nota: il programma viene creato lo stesso, perché il <b>codice</b> di <code>printf</code> lo aggiunge il <b>linker</b> dalla libreria.')}
   if(!o.length){o.push('<span style="color:#4fd18b">(nessun messaggio: compilazione riuscita)</span>','$ ./prova','5');n.push('Tutti i prototipi arrivano <b>prima</b> delle chiamate: il compilatore può controllare tutto.')}
   else if(!(pr&&bad))o.push('','<span style="color:#8fc1ff">Il file prova è stato creato, ma i warning vanno sempre corretti.</span>');
   if(!pr||!inc)n.push('<span style="color:var(--soft)">Con le versioni più recenti di gcc (dalla 14) la funzione senza dichiarazione è addirittura un <b>errore</b>.</span>');
   $('#wOut').innerHTML='$ gcc -o prova prova.c\n'+o.join('\n');$('#wNote').innerHTML=n.map(x=>`<p style="margin:.3em 0">${x}</p>`).join('')};
  
  quiz($('#g-m3b'),'m3-lib','m3','Il file .h e la libreria',[
   {q:'Cosa c\'è dentro <code>stdio.h</code>?',o:['Il codice completo di <code>printf</code>','I prototipi di <code>printf</code>, <code>scanf</code> e altre funzioni','Il file eseguibile'],a:1,w:'Un file <code>.h</code> contiene dichiarazioni (prototipi), non il codice delle funzioni.'},
   {q:'Dove si trova il codice di <code>printf</code>?',o:['Nei file oggetto della libreria C','Nel tuo file <code>.c</code>','Dentro <code>stdio.h</code>'],a:0,w:'È già compilato, in file oggetto della libreria. Il linker lo collega al tuo programma.'},
   {q:'In quale fase il codice della libreria entra nel tuo programma?',o:['Preprocessore','Compilatore','Linker'],a:2,w:'Il linker unisce il tuo <code>.o</code> con i <code>.o</code> della libreria.',x:{0:'Il preprocessore copia solo il file <code>.h</code>, cioè i prototipi.'}},
   {q:'A chi serve il prototipo che arriva con <code>#include</code>?',o:['Al linker','Al compilatore, per controllare le chiamate','Al sistema operativo'],a:1,w:'Il compilatore lo usa per controllare numero e tipo dei parametri e il tipo di ritorno.'}]);
  
  // laboratorio funzioni
  const LAB=[
   {id:'somma',t:'Somma',d:'Scrivi la funzione <code>somma</code> che riceve due interi <code>a</code> e <code>b</code> e restituisce <code>a + b</code>.',start:'int somma(int a, int b){\n    \n}',p:2,tests:[[2,3,5],[10,-4,6],[0,0,0]],hint:'Dentro le graffe serve una sola riga: <code>return a + b;</code>'},
   {id:'differenza',t:'Differenza',d:'Scrivi la funzione <code>differenza</code> che riceve <code>minuendo</code> e <code>sottraendo</code> e restituisce la differenza.',start:'int differenza(int minuendo, int sottraendo){\n    \n}',p:2,tests:[[10,3,7],[3,10,-7],[5,5,0]],hint:'<code>return minuendo - sottraendo;</code>'},
   {id:'quadrato',t:'Quadrato',d:'Scrivi da zero la funzione <code>quadrato</code>: riceve un intero <code>n</code> e restituisce <code>n</code> per <code>n</code>. Scrivi anche l\'intestazione.',start:'',p:1,tests:[[4,16],[-3,9],[0,0]],hint:'L\'intestazione è <code>int quadrato(int n)</code>. Nel corpo: <code>return n * n;</code>'},
   {id:'potenza',t:'Potenza (sfida)',d:'Scrivi la funzione <code>potenza</code>: riceve <code>base</code> ed <code>esponente</code> (interi, esponente ≥ 0) e restituisce base elevato a esponente. Ti serve un ciclo <code>for</code>.',start:'int potenza(int base, int esponente){\n    int risultato = 1;\n    \n    return risultato;\n}',p:2,tests:[[2,3,8],[5,0,1],[3,4,81],[10,2,100]],hint:'Ripeti <code>esponente</code> volte: <code>for(int i = 0; i &lt; esponente; i++){ risultato = risultato * base; }</code>'}];
  LAB.forEach(c=>regStar('m3-lab-'+c.id,'m3'));
  let labCur=0;
  $('#labPick').innerHTML=LAB.map((c,i)=>`<button class="opt" data-i="${i}">${stars['m3-lab-'+c.id]?'★ ':''}${c.t}</button>`).join('');
  $$('#labPick .opt').forEach(b=>b.onclick=()=>labShow(+b.dataset.i));
  function labShow(i){labCur=i;const c=LAB[i];$$('#labPick .opt').forEach((b,j)=>b.style.borderColor=j===i?'var(--cc)':'');
   const box=$('#labBox');box.dataset.star='m3-lab-'+c.id;box.className='card game'+(stars['m3-lab-'+c.id]?' done':'');
   box.innerHTML=`<h3 style="margin-top:0"><span class="star">★</span>${c.t}</h3><p>${c.d}</p><textarea class="ed" id="labEd" spellcheck="false" style="min-height:170px" aria-label="Il tuo codice">${esc(c.start)}</textarea><div class="row"><button class="btn" id="labRun">Prova</button><button class="btn ghost" id="labHint">Aiuto</button></div><div class="fb" id="labHintBox"></div><div id="labRes"></div>`;
   $('#labHint').onclick=()=>{const h=$('#labHintBox');h.className='fb show ok';h.innerHTML=c.hint};
   $('#labEd').addEventListener('keydown',e=>{if(e.key==='Tab'){e.preventDefault();const t=e.target,s=t.selectionStart;t.value=t.value.slice(0,s)+'    '+t.value.slice(t.selectionEnd);t.selectionStart=t.selectionEnd=s+4}});
   $('#labRun').onclick=()=>labRun(c)}
  function labRun(c){const res=$('#labRes');const r=LI.cToJs($('#labEd').value,c);
   if(r.err){res.innerHTML=`<div class="fb show ko">${r.err}</div>`;return}
   LI.runCFunction(r,c.tests,(err,out)=>{
    if(err){res.innerHTML=`<div class="fb show ko">${{noworker:'Il tester non può partire in questo browser. Prova a compilare il codice con gcc in laboratorio.',timeout:'La funzione non finisce mai: forse il ciclo <code>for</code> non si ferma. Controlla la condizione e l\'incremento <code>i++</code>.',noeval:'Questo browser non permette di eseguire il codice. La forma della funzione è corretta: provala con gcc.'}[err.kind]||`C'è un errore nel codice. Controlla parentesi, nomi delle variabili e punti e virgola.<br><span class="mono" style="color:var(--soft)">${esc(err.msg)}</span>`}</div>`;return}
    const rows=c.tests.map((t,k)=>{const ok=out[k]===t[t.length-1];return `<tr><td class="mono">${c.id}(${t.slice(0,-1).join(', ')})</td><td>${t[t.length-1]}</td><td>${out[k]===undefined?'niente':esc(out[k])}</td><td style="color:${ok?'var(--ok)':'var(--no)'};font-weight:700">${ok?'✓ giusto':'✗ sbagliato'}</td></tr>`});
    const all=c.tests.every((t,k)=>out[k]===t[t.length-1]);
    res.innerHTML=`<div class="scroll"><table style="border-collapse:collapse;margin-top:10px" cellpadding="6"><tr><th align="left">Chiamata</th><th align="left">Atteso</th><th align="left">Ottenuto</th><th></th></tr>${rows.join('')}</table></div><div class="fb show ${all?'ok':'ko'}">${all?'<b>Funziona!</b> Hai scritto una funzione corretta.':'Alcuni risultati non sono giusti. Controlla il calcolo dentro la funzione.'}</div>`;
    if(all){give('m3-lab-'+c.id);$('#labBox').classList.add('done');$$('#labPick .opt')[labCur].textContent='★ '+c.t}});}
  labShow(0);
  },
});
})((typeof window !== 'undefined' ? window : globalThis));
