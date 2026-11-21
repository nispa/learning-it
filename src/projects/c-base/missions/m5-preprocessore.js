/* Missione 5 del progetto c-base: Il preprocessore. */
(function (root) {
const LI = root.LI;
// Spiegazioni delle risposte sbagliate (vedi src/core/games.js)
LI.feedback.q['m5-q'] = [{},{},{0:'9 sarebbe <code>(1+2)*(1+2)</code>. Qui le parentesi non ci sono, e la moltiplicazione si fa prima dell\'addizione.',2:'Ricorda: prima le moltiplicazioni. 2*1 = 2, poi 1 + 2 + 2.'},{0:'<code>#ifdef DEBUG</code> tiene il codice solo se DEBUG <b>è</b> definita. Tu l\'hai appena tolta.',2:'<code>#ifdef</code> e <code>#ifndef</code> sono opposti: uno dei due blocchi viene sempre eliminato.'},{0:'Il codice resta nel tuo file <code>.c</code>: sparisce solo dal file che riceve il compilatore. Se cambi 0 in 1, torna.',2:'<code>#if</code> non è un ciclo: decide solo se tenere o togliere il codice.'},{0:'Una differenza c\'è: cambia dove il preprocessore cerca il file.'},{0:'Il compilatore riceve un file in cui le righe con <code>#</code> sono già sparite.',2:'Il linker lavora alla fine, con i file oggetto: le righe con <code>#</code> non le vede.'}];

LI.mission('c-base', {
  id: 'm5', num: 5, nav: 'Preprocessore', title: 'Il preprocessore',
  desc: '#define, #include, #if, #ifdef, #ifndef.',
  html: String.raw`
 <h1>Missione 5 · Le direttive al preprocessore</h1>
 <div class="goals"><h3>Cosa imparerai</h3><ul>
  <li>Le righe che iniziano con <code>#</code> sono ordini per il <span class="tag t-pp">preprocessore</span>.</li>
  <li>Che cos'è una <b>macro</b> e come si crea con <code>#define</code>.</li>
  <li><code>#include</code> copia dentro il contenuto di un file.</li>
  <li><code>#if</code>, <code>#ifdef</code>, <code>#ifndef</code> eliminano codice per un po', senza cancellarlo.</li></ul></div>
 <div class="card" style="border:2px solid var(--pp)"><h3 style="margin-top:0">Che cos'è una macro?</h3>
  <p>Una <b>macro</b> è un <b>nome</b> a cui colleghi un <b>pezzo di testo</b>. La crei con <code>#define</code>.</p>
  <p>Ogni volta che il preprocessore trova quel nome nel codice, lo <b>sostituisce</b> con il testo. Questa sostituzione si chiama <b>espansione</b> della macro. Il preprocessore non fa calcoli: copia solo il testo.</p>
  <div class="grid2"><div><b>Prima</b> (il tuo file)<pre><code>#define MAX 10
int voti[MAX];</code></pre></div><div><b>Dopo</b> il preprocessore<pre><code>
int voti[10];</code></pre></div></div>
  <p style="margin:0">Ci sono due tipi di macro:</p><ul style="margin:.3em 0 0">
  <li><b>Macro senza parametri</b>: un nome al posto di un valore fisso. Esempio: <code>#define MAX 10</code>.</li>
  <li><b>Macro con parametri</b>: sembra una funzione, ma <b>non è una funzione</b>. È sempre solo testo copiato. Esempio: <code>#define QUADRATO(x) ((x)*(x))</code>: <code>QUADRATO(4)</code> diventa <code>((4)*(4))</code>.</li></ul>
  <p style="margin:.6em 0 0;color:var(--soft)">Per convenzione i nomi delle macro si scrivono in MAIUSCOLO, così si distinguono dalle variabili.</p></div>
 <p>Il preprocessore <b>non capisce il C</b>. Lavora solo sul <b>testo</b>: copia, sostituisce, cancella. Poi passa il risultato al compilatore. Toglie anche tutti i commenti.</p>
 <div class="grid2">
  <div class="prop" style="border-top-color:var(--pp)"><b>#define</b><code>#define MAX 10</code> → ogni <code>MAX</code> dopo questa riga diventa <code>10</code>.<br><code>#define QUADRATO(x) ((x)*(x))</code> → macro con parametro.</div>
  <div class="prop" style="border-top-color:var(--pp)"><b>#include</b><code>&lt;stdio.h&gt;</code> con le parentesi angolari: file della libreria del linguaggio.<br><code>"operazioni.h"</code> con le virgolette: file scritto da te.</div>
  <div class="prop" style="border-top-color:var(--pp)"><b>#if · #ifdef · #ifndef</b><code>#if 0</code> … <code>#endif</code> → codice eliminato.<br><code>#ifdef DEBUG</code> → tieni il codice solo se <code>DEBUG</code> è definita.<br><code>#ifndef DEBUG</code> → solo se <b>non</b> è definita.</div>
 </div>
 <h2>La macchina del preprocessore</h2>
 <p>Scegli un esempio. Puoi anche <b>modificare il codice</b> a sinistra. Premi «Esegui il preprocessore» e guarda cosa riceve il compilatore.</p>
 <div class="row"><select class="sel" id="ppEx" aria-label="Esempio"></select>
  <button class="btn" id="ppGo">Esegui il preprocessore ▶</button><button class="btn ghost" id="ppReset">Ripristina esempio</button></div>
 <div class="pp2">
  <div><b>Il tuo file .c</b><textarea class="ed" id="ppIn" spellcheck="false" aria-label="Codice sorgente"></textarea></div>
  <div class="ppout"><b>Cosa riceve il compilatore (.i)</b><div class="code" id="ppOut" style="min-height:240px"></div></div>
 </div>
 <ul class="log" id="ppLog" aria-live="polite"><li>Qui leggerai cosa ha fatto il preprocessore, riga per riga.</li></ul>
 <div id="g-m5"></div>
<details class="deep"><summary>Approfondimento · definire una macro dal terminale con <code>-D</code></summary><div>
<pre><code>gcc -DDEBUG -o prova prova.c</code></pre>
  <p>L'opzione <code>-D</code> seguita da un nome (attaccato, senza spazio) fa la stessa cosa di <code>#define DEBUG</code> scritto in cima al file. Così puoi accendere il codice di debug <b>senza modificare il file</b>.</p></div></details>
 <details class="deep"><summary>Approfondimento · vedere il lavoro del preprocessore vero</summary><div>
  <p>La macchina di questa pagina è una simulazione. Quella vera la usi con <code>gcc -E prova.c</code> (vedi la <a href="#m1">Missione 1</a>). Il risultato è lo stesso, ma molto più lungo per via degli <code>#include</code>.</p>
  <p class="refs">Per saperne di più: dispensa, <a href="https://github.com/TheBitPoets/2cornot2c#il-preprocessore">Il preprocessore</a> · <a href="https://github.com/TheBitPoets/2cornot2c#la-direttiva-include">#include</a> · <a href="https://github.com/TheBitPoets/2cornot2c#le-direttive-if-ifdef-ifndef">#if #ifdef #ifndef</a> · <a href="https://github.com/TheBitPoets/2cornot2c#eliminazione-temporanea-di-codice">Eliminazione temporanea di codice</a>.</p></div></details>
  <div class="remember"><h3>Ricorda</h3><ul>
  <li>Il preprocessore è la <b>prima</b> fase e lavora solo sul testo.</li>
  <li><b>Macro</b> = un nome che il preprocessore sostituisce con un pezzo di testo. Si crea con <code>#define NOME testo</code>. Nelle macro con parametri metti <b>sempre le parentesi</b>: <code>((x)*(x))</code>.</li>
  <li><code>#include</code> → copia il file. <code>&lt; &gt;</code> per la libreria, <code>" "</code> per i tuoi file.</li>
  <li><code>#if 0</code> spegne il codice, <code>#if 1</code> lo riaccende. <code>#ifdef</code> / <code>#ifndef</code> guardano se una macro è definita. Si chiude sempre con <code>#endif</code>.</li></ul></div>
`,
  init() {
  const { $, $$, esc, quiz, classify, codeLines, gameBox, regStar, give } = LI;
  const stars = LI.progress.stars;
  /* ================= M5 preprocessore ================= */
  const PPX=[
   {n:'#define: una costante',s:'#include <stdio.h>\n#define NUM_ITERAZIONI 3\n\nint main(void){\n    // stampa tre volte\n    for(int i = 0; i < NUM_ITERAZIONI; i++){\n        printf("Ciao\\n");\n    }\n    return 0;\n}'},
   {n:'#define: macro con parametro (trappola)',s:'#define QUADRATO(x) x*x\n\nint main(void){\n    int a = QUADRATO(4);\n    int b = QUADRATO(1+2);\n    return 0;\n}'},
   {n:'#define: macro corretta con le parentesi',s:'#define QUADRATO(x) ((x)*(x))\n\nint main(void){\n    int a = QUADRATO(4);\n    int b = QUADRATO(1+2);\n    return 0;\n}'},
   {n:'#include: il tuo file .h',s:'#include "operazioni.h"\n\nint main(void){\n    int r = somma(2, 3);\n    return 0;\n}'},
   {n:'#if 0: spegnere il codice',s:'int main(void){\n    int x = 1;\n#if 0\n    x = 100;   /* codice spento */\n#endif\n    return x;\n}'},
   {n:'#ifdef / #ifndef con DEBUG',s:'#include <stdio.h>\n#define DEBUG\n\nint main(void){\n    int somma = 2 + 3;\n#ifdef DEBUG\n    printf("DEBUG: somma = %d\\n", somma);\n#endif\n#ifndef DEBUG\n    printf("Versione finale\\n");\n#endif\n    return 0;\n}'},
   {n:'#define + #if: l\'interruttore',s:'#define SWITCH 0\n\nint main(void){\n#if SWITCH\n    int prova = 1;   /* acceso solo se SWITCH vale 1 */\n#else\n    int prova = 0;\n#endif\n    return prova;\n}'}];
  $('#ppEx').innerHTML=PPX.map((x,i)=>`<option value="${i}">${esc(x.n)}</option>`).join('');
  const loadEx=()=>{$('#ppIn').value=PPX[+$('#ppEx').value].s;$('#ppOut').innerHTML='';$('#ppLog').innerHTML='<li>Premi «Esegui il preprocessore».</li>'};
  $('#ppEx').onchange=loadEx;$('#ppReset').onclick=loadEx;loadEx();
  $('#ppGo').onclick=()=>{const r=LI.preprocess($('#ppIn').value);
   const o=$('#ppOut');o.innerHTML=r.out.map((l,i)=>`<div class="ln ${l.k}"><span class="no">${i+1}</span><span class="tx">${esc(l.t)}</span></div>`).join('')||'<div class="ln"><span class="tx"> (vuoto)</span></div>';
   $('#ppLog').innerHTML=(r.log.length?r.log:['Nessuna direttiva trovata.']).map(x=>`<li>${x}</li>`).join('')};
  quiz($('#g-m5'),'m5-q','m5','Pensa come il preprocessore',[
   {q:'Che cos\'è una macro?',o:['Una funzione molto veloce','Un nome che il preprocessore sostituisce con un pezzo di testo','Una variabile globale'],a:1,w:'Si crea con <code>#define</code>. Il preprocessore cambia il nome con il testo prima che il compilatore legga il codice.',x:{0:'Una macro con parametri sembra una funzione, ma non lo è: è solo testo copiato.',2:'Una macro non occupa memoria: sparisce prima della compilazione.'}},
   {q:'Con <code>#define QUADRATO(x) x*x</code>, in cosa diventa <code>QUADRATO(1+2)</code>?',o:['<code>(1+2)*(1+2)</code>','<code>1+2*1+2</code>','<code>9</code>'],a:1,w:'Il preprocessore copia il testo così com\'è: <code>x</code> diventa <code>1+2</code>. Provalo nella macchina con l\'esempio «trappola».',x:{0:'Le parentesi le metterebbe solo se fossero scritte nella macro.',2:'Il preprocessore non fa calcoli: sostituisce solo il testo.'}},
   {q:'Quindi, quanto vale <code>1+2*1+2</code>?',o:['9','5','6'],a:1,w:'Prima la moltiplicazione: 2*1 = 2, poi 1 + 2 + 2 = 5. Per questo nelle macro servono le parentesi: <code>((x)*(x))</code>.'},
   {q:'Nell\'esempio DEBUG tolgo la riga <code>#define DEBUG</code>. Quale <code>printf</code> arriva al compilatore?',o:['Quella dentro <code>#ifdef DEBUG</code>','Quella dentro <code>#ifndef DEBUG</code>','Tutte e due'],a:1,w:'<code>#ifndef</code> = «se non è definita». Senza <code>#define DEBUG</code> resta solo «Versione finale».'},
   {q:'A cosa serve <code>#if 0</code> … <code>#endif</code>?',o:['A cancellare per sempre il codice dal file','A eliminare il codice <b>per un po\'</b> senza cancellarlo dal file','A ripetere il codice 0 volte in un ciclo'],a:1,w:'Il codice resta nel tuo file <code>.c</code>, ma il compilatore non lo vede. Con <code>#if 1</code> torna attivo.'},
   {q:'Che differenza c\'è tra <code>#include &lt;stdio.h&gt;</code> e <code>#include "operazioni.h"</code>?',o:['Nessuna','<code>&lt; &gt;</code> per i file della libreria del linguaggio, <code>" "</code> per i file scritti da te','<code>" "</code> copia anche il codice delle funzioni'],a:1,w:'Cambia solo dove il preprocessore cerca il file.',x:{2:'Nessuno dei due copia il codice delle funzioni: copiano il file .h, che contiene i prototipi.'}},
   {q:'Chi esegue le righe che iniziano con <code>#</code>?',o:['Il compilatore','Il preprocessore','Il linker'],a:1,w:'È il preprocessore, la prima fase. Il compilatore riceve un file in cui le righe <code>#</code> non ci sono più.'}]);
  },
});
})((typeof window !== 'undefined' ? window : globalThis));
