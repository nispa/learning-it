/* Missione 4 del progetto c-base: Compilare con gcc. */
(function (root) {
const LI = root.LI;
// Spiegazioni delle risposte sbagliate (vedi src/core/games.js)
LI.feedback.q['m4-q'] = [{1:'gcc sa leggere i file <code>.h</code>: li legge proprio grazie a <code>#include</code>.',2:'Serve: contiene i prototipi di <code>somma</code> e <code>differenza</code>. Senza, il compilatore darebbe warning.'},{0:'Il preprocessore lavora solo sul testo e sulle righe con <code>#</code>: non cerca le funzioni.',1:'Il compilatore è contento: il prototipo di <code>somma</code> c\'è, in <code>operazioni.h</code>. Il problema arriva dopo, quando serve il codice vero della funzione.'},{0:'Con <code>-c</code> gcc si ferma prima del linker: senza linker non c\'è eseguibile.',2:'I file <code>.h</code> li scrivi tu: gcc non li crea mai.'},{0:'Puoi farlo, ma non serve: <code>main.o</code> non è cambiato. Risparmiare lavoro è proprio il vantaggio del modo B.',2:'<code>calc</code> contiene ancora il vecchio codice. Prima devi ricreare <code>operazioni.o</code> e poi rifare il linking.'}];

LI.mission('c-base', {
  id: 'm4', num: 4, nav: 'gcc', title: 'Compilare con gcc',
  desc: 'Un file o più file, in uno o due passi.',
  html: String.raw`
 <h1>Missione 4 · Compilare con gcc</h1>
 <div class="goals"><h3>Cosa imparerai</h3><ul>
  <li>Compilare un singolo file <code>.c</code>.</li>
  <li>Compilare un programma fatto da <b>più file</b>: in un solo comando, oppure in due passi (<code>-c</code> e poi linking).</li>
  <li>Riconoscere l'errore del linker <code>undefined reference</code>.</li></ul></div>
 <h3>Un programma in più file</h3>
 <div class="linkd">
  <div class="col"><div class="file">main.c</div><div class="file">operazioni.c</div><div class="lab">tutti e due fanno <code>#include "operazioni.h"</code></div></div>
  <div class="arrow">→</div>
  <div class="col"><div class="file" style="border-color:var(--as);border-style:solid">main.o</div><div class="file" style="border-color:var(--as);border-style:solid">operazioni.o</div><div class="lab"><code>gcc -c</code>: un file oggetto per ogni <code>.c</code></div></div>
  <div class="arrow">→</div>
  <div class="col"><div class="station s-ld" style="min-height:60px">Linker</div><div class="file" style="border-color:var(--ld);border-style:solid">calc</div><div class="lab">+ libreria C</div></div>
 </div>
 <div class="grid2">
  <div class="card"><h3 style="margin-top:0">Modo A · un solo comando</h3><pre><code>gcc -o calc main.c operazioni.c</code></pre><p style="margin:0">Scrivi tutti i file <code>.c</code>. Il file <code>.h</code> <b>non</b> si scrive: lo copia già il preprocessore con <code>#include</code>.</p></div>
  <div class="card"><h3 style="margin-top:0">Modo B · due passi</h3><pre><code>gcc -c main.c
gcc -c operazioni.c
gcc -o calc main.o operazioni.o</code></pre><p style="margin:0">Prima crei i file oggetto, poi il linker li unisce. Se cambi solo <code>operazioni.c</code>, ricompili solo quello e rifai l'ultimo comando.</p></div>
 </div>
 <h2>Terminale di prova</h2>
 <p>Questo terminale è una simulazione. Clicca nel riquadro nero, scrivi un comando e premi Invio. Ecco i comandi che funzionano:</p>
 <div class="scroll"><table style="border-collapse:collapse;margin:8px 0 14px" cellpadding="7">
  <tr><th align="left">Comando</th><th align="left">Cosa fa</th></tr>
  <tr><td><code>ls</code></td><td>elenca i file della cartella (da <i>list</i>)</td></tr>
  <tr><td><code>cat main.c</code></td><td>mostra il contenuto di un file, senza modificarlo</td></tr>
  <tr><td><code>gcc …</code></td><td>compila (vedi sopra)</td></tr>
  <tr><td><code>./calc</code></td><td>avvia il programma <code>calc</code> che si trova in questa cartella</td></tr>
  <tr><td><code>rm main.o</code></td><td>cancella un file (da <i>remove</i>). Attenzione: nel terminale vero <b>non c'è il cestino</b>, il file sparisce per sempre</td></tr>
  <tr><td><code>clear</code></td><td>pulisce lo schermo (i file non cambiano)</td></tr>
  <tr><td><code>reset</code></td><td>solo in questa simulazione: riporta la cartella come all'inizio</td></tr>
 </table></div>
 <p>Con la freccia ↑ della tastiera ritrovi il comando precedente.</p>
 <div class="files" id="files"></div>
 <div class="sim">
  <div class="term" id="term"><div class="out" id="tout"></div><div class="inl"><span>$</span><input id="tin" aria-label="Comando" autocomplete="off" autocapitalize="off" spellcheck="false"></div></div>
  <div class="mem"><h4>Compiti</h4><ul class="tasks" id="tasks"></ul></div>
 </div>
 <div id="g-m4"></div>
<details class="deep"><summary>Approfondimento · perché dividere un programma in più file?</summary><div>
  <ul><li><b>Ordine:</b> le funzioni che fanno cose simili stanno insieme (tutte le operazioni in <code>operazioni.c</code>).</li><li><b>Riuso:</b> puoi usare <code>operazioni.c</code> anche in un altro programma.</li><li><b>Velocità:</b> nei programmi grandi ricompili solo il file che hai cambiato (modo B).</li></ul></div></details>
 <details class="deep"><summary>Approfondimento · l'opzione <code>-Wall</code></summary><div>
<pre><code>gcc -Wall -o calc main.c operazioni.c</code></pre>
  <p><code>-Wall</code> (<i>Warnings: all</i>) chiede a gcc di mostrare <b>tutti</b> gli avvisi, anche quelli che normalmente tace. È una buona abitudine: i warning spesso indicano errori veri.</p>
  <p class="refs">Per saperne di più: <a href="#m0">Missione 0</a> (opzioni e argomenti) · <a href="#m1">Missione 1</a> (cosa fa <code>-c</code>).</p></div></details>
  <div class="remember"><h3>Ricorda</h3><ul>
  <li>Un file: <code>gcc -o hello hello.c</code> e poi <code>./hello</code></li>
  <li>Più file: <code>gcc -o calc main.c operazioni.c</code> (i <code>.h</code> non si scrivono)</li>
  <li>Due passi: <code>gcc -c</code> per ogni <code>.c</code>, poi <code>gcc -o calc main.o operazioni.o</code></li>
  <li><code>undefined reference to ...</code> = errore del <b>linker</b>: manca il file che contiene il codice di quella funzione.</li></ul></div>
`,
  init() {
  const { $, $$, esc, quiz, classify, codeLines, gameBox, regStar, give } = LI;
  const stars = LI.progress.stars;
  /* ================= M4 terminale ================= */
  const SRC={
   'hello.c':'#include <stdio.h>\nint main(void){\n    printf("Hello World\\n");\n    return 0;\n}',
   'main.c':'#include <stdio.h>\n#include "operazioni.h"\n\nint main(void){\n    int a = 7, b = 3;\n    printf("%d + %d = %d\\n", a, b, somma(a, b));\n    printf("%d - %d = %d\\n", a, b, differenza(a, b));\n    return 0;\n}',
   'operazioni.h':'int somma(int a, int b);\nint differenza(int a, int b);',
   'operazioni.c':'#include "operazioni.h"\n\nint somma(int a, int b){\n    return a + b;\n}\n\nint differenza(int a, int b){\n    return a - b;\n}'};
  // simboli: def = funzioni definite, use = funzioni usate (escluse quelle della libreria)
  const SYM={hello:{def:['main'],use:[]},main:{def:['main'],use:['somma','differenza']},operazioni:{def:['somma','differenza'],use:[]}};
  let FS={},hist=[],hp=0,newF=new Set();
  const TASKS=[
   {id:'t1',t:'Compila <code>hello.c</code> e crea l\'eseguibile <code>hello</code>.',h:'gcc -o hello hello.c'},
   {id:'t2',t:'Avvia il programma <code>hello</code>.',h:'./hello'},
   {id:'t3',t:'Modo A: crea l\'eseguibile <code>calc</code> da <code>main.c</code> e <code>operazioni.c</code> con <b>un solo comando</b>.',h:'gcc -o calc main.c operazioni.c'},
   {id:'t4',t:'Modo B, passo 1: crea i file oggetto <code>main.o</code> e <code>operazioni.o</code>.',h:'gcc -c main.c   e poi   gcc -c operazioni.c'},
   {id:'t5',t:'Modo B, passo 2: unisci i due file oggetto nell\'eseguibile <code>calc</code>.',h:'gcc -o calc main.o operazioni.o'},
   {id:'t6',t:'Avvia <code>calc</code>.',h:'./calc'},
   {id:'t7',t:'Prova a sbagliare: compila <b>solo</b> <code>main.c</code> come eseguibile e leggi l\'errore del linker.',h:'gcc -o calc main.c'}];
  TASKS.forEach(t=>regStar('m4-'+t.id,'m4'));
  function fsReset(){FS={};Object.keys(SRC).forEach(k=>FS[k]={kind:'src'});newF=new Set()}
  fsReset();
  function drawFiles(){$('#files').innerHTML='<b style="align-self:center">File nella cartella:</b> '+Object.keys(FS).sort().map(f=>`<span class="${newF.has(f)?'new':''}">${f}</span>`).join('')}
  function drawTasks(){$('#tasks').innerHTML=TASKS.map(t=>{const ok=stars['m4-'+t.id];return `<li class="${ok?'ok':''}"><span class="ck">${ok?'✓':''}</span><span class="tx">${t.t}</span><details><summary>Suggerimento</summary><code>${esc(t.h)}</code></details></li>`}).join('')}
  const tout=$('#tout');
  function pr(s,c){const d=document.createElement('div');d.className=c||'';d.innerHTML=s;tout.appendChild(d);const t=$('#term');t.scrollTop=t.scrollHeight}
  function done(id){if(!stars['m4-'+id]){give('m4-'+id);drawTasks();pr('★ Compito completato!','info')}}
  const base=f=>f.replace(/\.[^.]+$/,'');
  function gcc(args){
   let out=null,mode='link',ins=[],redir=null;
   for(let i=0;i<args.length;i++){const a=args[i];
    if(a==='-o'){out=args[++i];if(!out){pr('gcc: error: missing filename after \'-o\'','err');return}}
    else if(a==='-c')mode='c';else if(a==='-S')mode='S';else if(a==='-E')mode='E';
    else if(a==='>'){redir=args[++i]}
    else if(/^-(W|g|O|std)/.test(a)){} else if(a.startsWith('-')){pr(`gcc: error: opzione sconosciuta '${esc(a)}' (in questa simulazione)`,'err');return}
    else ins.push(a)}
   if(!ins.length){pr('gcc: fatal error: no input files\ncompilation terminated.','err');return}
   for(const f of ins){if(!FS[f]){pr(`gcc: error: ${esc(f)}: No such file or directory`,'err');return}}
   const hs=ins.filter(f=>f.endsWith('.h'));
   if(hs.length){pr(`Nota: ${hs.join(', ')} è un file header. Non si scrive nel comando gcc: lo copia già il preprocessore grazie a <code>#include "operazioni.h"</code>. Lo ignoro.`,'warn');ins=ins.filter(f=>!f.endsWith('.h'));if(!ins.length)return}
   const bad=ins.find(f=>!/\.(c|o)$/.test(f));if(bad){pr(`gcc: ${esc(bad)}: file non riconosciuto (in questa simulazione uso solo .c e .o)`,'err');return}
   if(mode==='E'){const f=ins[0];if(redir||out){const t=redir||out;FS[t]={kind:'i'};newF.add(t);pr(`(il preprocessore ha scritto ${esc(t)}: codice C con gli #include già copiati)`,'info')}else pr(esc(`# 1 "${f}"\n... centinaia di righe copiate da stdio.h ...\nextern int printf (const char *__format, ...);\n...`)+'\n'+esc(SRC[f]?SRC[f].replace(/#include.*\n/g,''):''),'');drawFiles();return}
   if(mode==='S'||mode==='c'){const ext=mode==='S'?'.s':'.o';
    if(out&&ins.length>1){pr('gcc: fatal error: cannot specify \'-o\' with \'-c\', \'-S\' or \'-E\' with multiple files','err');return}
    for(const f of ins){if(f.endsWith('.o')){pr(`gcc: warning: ${esc(f)}: linker input file unused because linking not done`,'warn');continue}
     const t=out||base(f)+ext;FS[t]={kind:mode==='c'?'obj':'asm',from:base(f)};newF.add(t)}
    drawFiles();pr('','');
    if(mode==='c'&&FS['main.o']&&FS['operazioni.o']&&FS['main.o'].from==='main'&&FS['operazioni.o'].from==='operazioni')done('t4');return}
   // link
   const units=ins.map(f=>f.endsWith('.c')?base(f):(FS[f].from||null));
   if(units.includes(null)){pr('ld: file non valido','err');return}
   const defs={},uses=new Set();
   for(const u of units){const s=SYM[u];for(const d of s.def){if(defs[d]){pr(`/usr/bin/ld: ${u}.o: in function \`${d}':\n${u}.c:(.text+0x0): multiple definition of \`${d}'; ${defs[d]}.o: first defined here\ncollect2: error: ld returned 1 exit status`,'err');pr('Spiegazione: ci sono due funzioni con lo stesso nome (due <code>main</code>?). Un programma può avere una sola definizione per ogni funzione.','info');return}defs[d]=u}s.use.forEach(x=>uses.add(x))}
   const miss=[...uses].filter(x=>!defs[x]);
   if(!defs.main){pr('/usr/bin/ld: /usr/lib/x86_64-linux-gnu/crt1.o: in function `_start\':\n(.text+0x1b): undefined reference to `main\'\ncollect2: error: ld returned 1 exit status','err');pr('Spiegazione: il linker non trova la funzione <code>main</code>. Ogni eseguibile ne deve avere una.','info');return}
   if(miss.length){pr(miss.map(x=>`/usr/bin/ld: /tmp/ccA1b2c3.o: in function \`main':\nmain.c:(.text+0x2a): undefined reference to \`${x}'`).join('\n')+'\ncollect2: error: ld returned 1 exit status','err');
    pr('Spiegazione: è un errore del <b>linker</b>. Il compilatore era contento (il prototipo c\'è, in <code>operazioni.h</code>), ma il <b>codice</b> di '+miss.join(' e ')+' è in <code>operazioni.c</code>, che non hai messo nel comando.','info');done('t7');return}
   const t=out||'a.out';const prog=units.includes('hello')?'hello':'calc';FS[t]={kind:'exe',prog};newF.add(t);drawFiles();
   if(!out)pr('(senza -o il file eseguibile si chiama a.out)','info');
   if(t==='hello'&&prog==='hello')done('t1');
   if(t==='calc'&&prog==='calc'){if(ins.every(f=>f.endsWith('.c')))done('t3');if(ins.every(f=>f.endsWith('.o')))done('t5')}
  }
  const seen=new Set();
  function run(line){pr('$ '+esc(line),'cmd');const a=line.trim().split(/\s+/).filter(Boolean);if(!a.length)return;const c=a[0];
   if(c==='help')pr('Comandi:\n  ls          elenca i file della cartella\n  cat FILE    mostra il contenuto di un file\n  gcc ...     compila\n  ./NOME      avvia il programma NOME di questa cartella\n  rm FILE     cancella un file\n  clear       pulisce lo schermo\n  reset       riporta la cartella come all\'inizio','info');
   else if(c==='ls'){pr(Object.keys(FS).sort().join('   '));if(!seen.has('ls')){seen.add('ls');pr('(ls ha elencato i file che ci sono in questa cartella. I file nuovi creati da gcc compariranno qui.)','info')}}
   else if(c==='clear')tout.innerHTML='';
   else if(c==='reset'){fsReset();drawFiles();pr('Cartella riportata all\'inizio.','info')}
   else if(c==='cat'){const f=a[1];if(!f)pr('cat: scrivi il nome di un file','err');else if(!FS[f])pr(`cat: ${esc(f)}: No such file or directory`,'err');else if(SRC[f])pr(esc(SRC[f]));else pr(FS[f].kind==='i'?'(file .i: codice C molto lungo, con il contenuto di stdio.h copiato dentro)':FS[f].kind==='asm'?'(file .s: testo in linguaggio assembly)':'(file binario: codice macchina, non leggibile come testo)','info')}
   else if(c==='rm'){if(!a[1])pr('rm: scrivi il nome del file da cancellare, ad esempio rm main.o','err');a.slice(1).forEach(f=>{if(FS[f]){delete FS[f];newF.delete(f);pr(`(il file ${esc(f)} è stato cancellato)`,'info');if(SRC[f])pr('Era un file scritto da te: nel terminale vero sarebbe perso per sempre. Qui puoi scrivere <code>reset</code> per riaverlo.','warn')}else pr(`rm: ${esc(f)}: No such file or directory`,'err')});drawFiles()}
   else if(c==='gcc')gcc(a.slice(1));
   else if(c.startsWith('./')){const f=c.slice(2),x=FS[f];
    if(!x)pr(`bash: ${esc(c)}: No such file or directory`,'err');
    else if(x.kind!=='exe')pr(`bash: ${esc(c)}: Permission denied`,'err'),pr(x.kind==='obj'?'Un file oggetto <b>non si può avviare</b>: prima va passato al linker.':'Questo file non è un eseguibile.','info');
    else if(x.prog==='hello'){pr('Hello World');done('t2')}
    else{pr('7 + 3 = 10\n7 - 3 = 4');if(stars['m4-t3']||stars['m4-t5'])done('t6')}}
   else if(/\.(c|h|o)$/.test(c)||c===a[0]&&FS[c])pr(`bash: ${esc(c)}: command not found`,'err'),pr('Per avviare un programma scrivi <code>./</code> prima del nome, ad esempio <code>./hello</code>.','info');
   else pr(`bash: ${esc(c)}: command not found (scrivi help)`,'err');
  }
  $('#tin').addEventListener('keydown',e=>{const i=e.target;
   if(e.key==='Enter'){const v=i.value;if(v.trim()){hist.push(v)}hp=hist.length;i.value='';run(v)}
   else if(e.key==='ArrowUp'){if(hp>0){hp--;i.value=hist[hp]}e.preventDefault()}
   else if(e.key==='ArrowDown'){if(hp<hist.length){hp++;i.value=hist[hp]||''}e.preventDefault()}});
  $('#term').addEventListener('click',()=>$('#tin').focus());
  pr('Benvenuto nel terminale di prova. Scrivi <code>ls</code> per vedere i file, <code>help</code> per i comandi.','info');
  drawFiles();drawTasks();
  quiz($('#g-m4'),'m4-q','m4','Domande su gcc',[
   {q:'Perché nel comando <code>gcc -o calc main.c operazioni.c</code> non scrivo <code>operazioni.h</code>?',o:['Perché il preprocessore lo copia già nei file .c grazie a <code>#include</code>','Perché gcc non sa leggere i file .h','Perché il file .h non serve'],a:0,w:'Il file <code>.h</code> serve eccome, ma ci pensa <code>#include</code>.'},
   {q:'Scrivo <code>gcc -o calc main.c</code> e leggo <code>undefined reference to \'somma\'</code>. Chi dà questo errore?',o:['Il preprocessore','Il compilatore','Il linker'],a:2,w:'«undefined reference» viene dal linker: non trova il codice di <code>somma</code> perché manca <code>operazioni.c</code> (o <code>operazioni.o</code>).'},
   {q:'Cosa produce <code>gcc -c operazioni.c</code>?',o:['L\'eseguibile <code>operazioni</code>','Il file oggetto <code>operazioni.o</code>','Il file <code>operazioni.h</code>'],a:1,w:'<code>-c</code> si ferma dopo l\'assemblatore: crea il file oggetto.'},
   {q:'Usi il modo B. Cambi solo <code>operazioni.c</code>. Cosa devi rifare?',o:['Tutto da capo','<code>gcc -c operazioni.c</code> e poi <code>gcc -o calc main.o operazioni.o</code>','Solo <code>./calc</code>'],a:1,w:'<code>main.o</code> è ancora valido: ricompili solo il file cambiato e rifai il linking.'}]);
  },
});
})((typeof window !== 'undefined' ? window : globalThis));
