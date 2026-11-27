/* Missione 5 del progetto c-base: il preprocessore.
   1. Un file riga per riga: cosa fa il preprocessore con ogni riga (#include, #define, commento, macro, #if 0)
      e cosa arriva al compilatore. Verifiche cliccando le righe                                -> stella m5-q
   2. La trappola delle parentesi: tre casi di QUADRATO, si cliccano i casi                     -> stella m5-par (nuova)
   3. La macchina del preprocessore: laboratorio libero con LI.preprocess (nessuna stella)
   4. La protezione degli header: #ifndef / #define / #endif in conversioni.h                   -> stella m5-guard (nuova)
   Poi la prova sulla macchina vera in /lab/2_preprocessor (macro.c).
   Metafora dichiarata, una sola: il preprocessore è come «cerca e sostituisci» di un editor di testo. */
(function (root) {
const LI = root.LI;
const esc = s => LI.esc(s);
const H = (t, b) => `<h3 style="margin-top:0">${t}</h3>${b}`;

/* ---- 1. Un file, riga per riga ---- */
const SRC = ['#include "operazioni.h"', '#define MAX 10', '', 'int main(void){', '    // il voto più alto', '    int voto = MAX;', '#if 0', '    voto = 0;', '#endif', '    return somma(voto, 1);', '}'];
// Le righe da cliccare (numero di riga -> cosa ne fa il preprocessore e cosa arriva al compilatore).
const LINES = {
 l1:{n:1,name:'riga 1',what:'<code>#include</code> <b>copia</b> qui tutto il file <code>operazioni.h</code>. La riga sparisce, al suo posto arrivano i prototipi.',out:['int somma(int a, int b);','int differenza(int a, int b);']},
 l2:{n:2,name:'riga 2',what:'<code>#define MAX 10</code> crea la <b>macro</b> <code>MAX</code>: da qui in giù, ogni <code>MAX</code> diventa <code>10</code>. La riga non arriva al compilatore.',out:[]},
 l5:{n:5,name:'riga 5',what:'Un <b>commento</b>: il preprocessore lo toglie. Al compilatore arriva una riga vuota.',out:['']},
 l6:{n:6,name:'riga 6',what:'Qui c\'è <code>MAX</code>: il preprocessore lo <b>sostituisce</b> con <code>10</code>. Non fa calcoli: cambia solo il testo.',out:['    int voto = 10;']},
 l7:{n:7,name:'riga 7',what:'<code>#if 0</code> vuol dire «se 0», cioè «mai»: le righe fino a <code>#endif</code> non arrivano al compilatore. Restano però nel tuo file: con <code>#if 1</code> tornano.',out:[]},
 l8:{n:8,name:'riga 8',what:'Codice <b>spento</b> da <code>#if 0</code>. È nel tuo file, ma il compilatore non lo vede.',out:[]},
 l9:{n:9,name:'riga 9',what:'<code>#endif</code> chiude il blocco di <code>#if</code>. Anche lei sparisce.',out:[]}};
const LINE_CHECKS = [
 { q: '<b>Clicca la riga</b> di codice spenta: resta nel tuo file, ma il compilatore non la vede.', a: ['l8'],
   why: { l7: 'Questa è la direttiva che spegne. Cerchiamo il codice spento.', l9: 'Questa chiude il blocco. Cerchiamo il codice spento.', l2: 'Anche questa riga non arriva, ma non è spenta: è un ordine per il preprocessore.', l5: 'È un commento: arriva come riga vuota.', l6: 'Questa arriva, con <code>10</code> al posto di <code>MAX</code>.', l1: 'Questa diventa i prototipi di <code>operazioni.h</code>.' },
   ex: 'Un altro esempio: in un tema, una frase tra parentesi quadre con scritto «da non leggere» resta sul foglio, ma chi legge ad alta voce la salta.',
   ok: 'Giusto: <code>voto = 0;</code> è spenta da <code>#if 0</code>.' },
 { q: 'Alla riga 6 il compilatore riceve <code>int voto = 10;</code>. <b>Clicca la riga</b> che ha deciso quel 10.', a: ['l2'],
   why: { l6: 'Qui c\'è scritto <code>MAX</code>: chi ha detto che <code>MAX</code> è 10?', l1: 'Questa copia <code>operazioni.h</code>, dove non c\'è <code>MAX</code>.', l7: 'Questa spegne del codice, non sostituisce nomi.', l5: 'È un commento.', l8: 'È codice spento.', l9: 'Chiude il blocco di <code>#if</code>.' },
   ex: 'Un altro esempio: con «cerca e sostituisci» in un documento cambi ogni «Sig.» in «Signor». La regola la scrivi una volta, in alto, e vale per tutto il testo.',
   ok: 'Giusto: <code>#define MAX 10</code>.' },
 { q: '<b>Clicca la riga</b> che porta i prototipi di <code>somma</code>.', a: ['l1'],
   why: { l2: 'Questa crea una macro, non porta prototipi.', l6: 'Qui c\'è una variabile.', l5: 'È un commento.', l7: 'Questa spegne del codice.', l8: 'È codice spento.', l9: 'Chiude il blocco di <code>#if</code>.' },
   ex: 'Un altro esempio: «vedi pagina 12» in un libro ti manda a un\'altra pagina. <code>#include</code> invece la copia proprio lì.',
   ok: 'Giusto: <code>#include "operazioni.h"</code> copia il file con i prototipi.' }];
const linesPic = () => `<div class="code fcode" role="group" aria-label="Il file prova.c">${SRC.map((l, i) => {
  const k = Object.keys(LINES).find(x => LINES[x].n === i + 1);
  // Gli spazi all'inizio restano fuori dal pulsante: il rientro mostra cosa sta dentro main.
  return `<div class="ln"><span class="no">${i + 1}</span><span class="tx">${k ? `${l.match(/^\s*/)[0]}<button class="lnbtn part" data-p="${k}" tabindex="0">${esc(l.trim() || ' ')}</button>` : esc(l)}</span></div>`;
}).join('')}</div>`;

/* ---- 2. La trappola delle parentesi ---- */
const CASES = {
 a:{name:'Caso A',def:'#define QUADRATO(x) x*x',call:'QUADRATO(4)',exp:'4*4',res:'16',what:'Il preprocessore mette <code>4</code> al posto di <code>x</code>: <code>4*4</code>, cioè 16. Il risultato è giusto, ma solo perché il valore è un numero solo.'},
 b:{name:'Caso B',def:'#define QUADRATO(x) x*x',call:'QUADRATO(1+2)',exp:'1+2*1+2',res:'5',what:'Il preprocessore copia il testo <code>1+2</code> al posto di ogni <code>x</code>: <code>1+2*1+2</code>. Il computer fa prima la moltiplicazione (2*1 = 2), poi le somme: 1 + 2 + 2 = <b>5</b>. Ci aspettavamo 9 (3 al quadrato): è sbagliato.'},
 c:{name:'Caso C',def:'#define QUADRATO(x) ((x)*(x))',call:'QUADRATO(1+2)',exp:'((1+2)*(1+2))',res:'9',what:'Qui la macro ha le <b>parentesi</b>: <code>((1+2)*(1+2))</code>. Prima le parentesi, 3 e 3, poi 3*3 = <b>9</b>. Giusto.'}};
const CASE_CHECKS = [
 { q: '<b>Clicca il caso</b> in cui la macro dà un risultato sbagliato.', a: ['b'],
   why: { a: 'Qui il risultato è 16, cioè 4 al quadrato: giusto.', c: 'Qui il risultato è 9, cioè 3 al quadrato: giusto.' },
   ex: 'Un altro esempio: «compra due volte pane e latte» si capisce in due modi: (pane e latte) due volte, oppure pane, e poi due volte latte. Le parentesi tolgono il dubbio.',
   ok: 'Giusto: <code>1+2*1+2</code> fa 5, non 9.' },
 { q: '<b>Clicca la macro</b> scritta in modo sicuro, che funziona con qualunque valore.', a: ['c'],
   why: { a: 'Funziona con <code>4</code>, ma è la stessa macro del caso B, che sbaglia.', b: 'Questa macro non ha le parentesi: con <code>1+2</code> sbaglia.' },
   ex: 'Un altro esempio: in matematica scrivi (a+b)² e non a+b², proprio per dire che il quadrato vale per tutta la somma.',
   ok: 'Giusto: <code>((x)*(x))</code>, con le parentesi intorno a ogni <code>x</code> e a tutto.' },
 { q: '<b>Clicca il caso</b> che dà il risultato giusto solo per fortuna.', a: ['a'],
   why: { b: 'Qui il risultato è sbagliato.', c: 'Qui la macro è scritta bene: il risultato è giusto sempre.' },
   ex: 'Un altro esempio: un orologio fermo segna l\'ora giusta due volte al giorno, ma non per questo funziona.',
   ok: 'Giusto: con un numero solo il problema non si vede. Per questo le parentesi si mettono sempre.' }];
const casesPic = () => `<div class="olink three" role="group" aria-label="Tre casi della macro QUADRATO">${Object.entries(CASES).map(([k, c]) =>
  `<button class="obox part" data-p="${k}" tabindex="0"><h4>${c.name}</h4><span class="mono" style="font-size:13px;white-space:pre-wrap">${esc(c.def)}\n${esc(c.call)}</span></button>`).join('')}</div>`;

/* ---- 3. Esempi della macchina del preprocessore ---- */
const PPX = [
 {n:'#define: una costante',s:'#include <stdio.h>\n#define VOTO_MASSIMO 10\n\nint main(void){\n    // scrive il voto più alto\n    printf("Il voto massimo è %d\\n", VOTO_MASSIMO);\n    return 0;\n}'},
 {n:'#define: macro con parametro (trappola)',s:'#define QUADRATO(x) x*x\n\nint main(void){\n    int a = QUADRATO(4);\n    int b = QUADRATO(1+2);\n    return 0;\n}'},
 {n:'#define: macro corretta con le parentesi',s:'#define QUADRATO(x) ((x)*(x))\n\nint main(void){\n    int a = QUADRATO(4);\n    int b = QUADRATO(1+2);\n    return 0;\n}'},
 {n:'#include: il tuo file .h',s:'#include "operazioni.h"\n\nint main(void){\n    int r = somma(2, 3);\n    return 0;\n}'},
 {n:'#if 0: spegnere il codice',s:'int main(void){\n    int x = 1;\n#if 0\n    x = 100;   /* codice spento */\n#endif\n    return x;\n}'},
 {n:'#ifdef / #ifndef con DEBUG',s:'#include <stdio.h>\n#define DEBUG\n\nint main(void){\n    int somma = 2 + 3;\n#ifdef DEBUG\n    printf("DEBUG: somma = %d\\n", somma);\n#endif\n#ifndef DEBUG\n    printf("Versione finale\\n");\n#endif\n    return 0;\n}'},
 {n:'#define + #if: l\'interruttore',s:'#define SWITCH 0\n\nint main(void){\n#if SWITCH\n    int prova = 1;   /* acceso solo se SWITCH vale 1 */\n#else\n    int prova = 0;\n#endif\n    return prova;\n}'}];

/* ---- 4. La protezione degli header ---- */
const GUARD = {
 ifn:{name:'#ifndef CONVERSIONI_H',what:'«Se <code>CONVERSIONI_H</code> <b>non</b> è definita…». La prima volta non lo è: il preprocessore tiene tutto, fino a <code>#endif</code>. La seconda volta lo è già: salta tutto, fino a <code>#endif</code>.'},
 def:{name:'#define CONVERSIONI_H',what:'Definisce la macro <code>CONVERSIONI_H</code>, senza testo. Serve solo come <b>segno</b>: «questo file è già stato copiato».'},
 pro:{name:'int fahrenheit(int c);',what:'Il contenuto vero dell\'header: i prototipi. Grazie alle righe intorno arriva una volta sola.'},
 end:{name:'#endif',what:'Chiude il blocco aperto da <code>#ifndef</code>.'}};
const GUARD_CHECKS = [
 { q: 'Prima volta che <code>conversioni.h</code> viene copiato. <b>Clicca la riga</b> che mette il segno «già copiato».', a: ['def'],
   why: { ifn: 'Questa riga controlla il segno, non lo mette.', pro: 'Questo è il contenuto dell\'header.', end: 'Questa chiude il blocco.' },
   ex: 'Un altro esempio: quando hai già timbrato il biglietto sull\'autobus, il timbro sul biglietto dice «già fatto». Il controllore lo guarda e non te lo fa timbrare due volte.',
   ok: 'Giusto: <code>#define CONVERSIONI_H</code>.' },
 { q: 'Seconda volta, dallo stesso file <code>.c</code>. <b>Clicca la riga</b> che fa saltare tutto.', a: ['ifn'],
   why: { def: 'Questa riga la seconda volta non viene nemmeno letta: è dentro la parte saltata.', pro: 'Questo è il contenuto che viene saltato.', end: 'Questa è la fine della parte saltata.' },
   ex: 'Un altro esempio: all\'ingresso di una festa il buttafuori guarda il timbro sulla mano. Se c\'è, sei già entrato: niente seconda entrata.',
   ok: 'Giusto: <code>CONVERSIONI_H</code> ora è definita, quindi <code>#ifndef</code> è falso.' },
 { q: '<b>Clicca la riga</b> dove finisce la parte saltata.', a: ['end'],
   why: { ifn: 'Qui la parte saltata comincia.', def: 'Questa è dentro la parte saltata.', pro: 'Questa è dentro la parte saltata.' },
   ex: 'Un altro esempio: tra due virgolette c\'è una citazione. Dove si chiudono le virgolette, la citazione finisce.',
   ok: 'Giusto: <code>#endif</code> chiude il blocco.' }];
const guardPic = () => {
  const b = k => `<button class="lnbtn part" data-p="${k}" tabindex="0">${esc(GUARD[k].name)}</button>`;
  const L = [b('ifn'), b('def'), '', b('pro'), 'int kelvin(int c);', '', b('end')];
  return `<div class="code fcode" role="group" aria-label="Il file conversioni.h protetto"><div class="fname">conversioni.h</div>${L.map(l => `<div class="ln"><span class="tx">${l || ' '}</span></div>`).join('')}</div>`;
};

LI.mission('c-base', {
  id: 'm5', num: 5, nav: 'Preprocessore', title: 'Il preprocessore',
  desc: '#include, #define e le macro, #if 0, la protezione degli header.',
  html: String.raw`
 <h1>Missione 5 · Il preprocessore</h1>
 <div class="goals"><h3>Cosa imparerai</h3><ul>
  <li>Le righe che iniziano con <code>#</code> sono ordini per il <span class="tag t-pp">preprocessore</span>: si chiamano <b>direttive</b>.</li>
  <li>Cos'è una <b>macro</b>, e perché le servono le parentesi.</li>
  <li>Come spegnere del codice con <code>#if 0</code>, e come proteggere un header con <code>#ifndef</code>.</li></ul></div>

 <p>Il preprocessore è la prima fase (<a href="#m1">Missione 1</a>). Non capisce il C: lavora solo sul <b>testo</b>. <b>È come «cerca e sostituisci» di un editor:</b> copia, sostituisce, cancella. Poi passa il risultato al compilatore. Clicca ogni riga con il bordo e guarda cosa arriva al compilatore.</p>
 <div id="g-m5a"></div>

 <div class="card lock" data-until="m5-q"><p style="margin:0">La parte successiva si apre quando finisci <b>Un file, riga per riga</b>, qui sopra.</p></div>
 <div data-after="m5-q">
  <h2>Le macro e la trappola delle parentesi</h2>
  <p>Una <b>macro</b> è un nome a cui colleghi un pezzo di testo, con <code>#define</code>. Può avere un parametro, come <code>#define QUADRATO(x) ((x)*(x))</code>: sembra una funzione, ma <b>non lo è</b>. Il preprocessore mette il testo al posto di <code>x</code>, così com'è. Per convenzione i nomi delle macro si scrivono in MAIUSCOLO. Clicca ogni caso.</p>
  <div id="g-m5b"></div>
  <div class="card lock" data-until="m5-par"><p style="margin:0">La parte successiva si apre quando finisci <b>La trappola delle parentesi</b>, qui sopra.</p></div>
 </div>

 <div data-after="m5-par">
  <h2>La macchina del preprocessore</h2>
  <p>Ora prova tu. Scegli un esempio, oppure <b>cambia il codice</b> a sinistra. Premi «Esegui il preprocessore» e guarda cosa riceve il compilatore. Un'altra direttiva da provare: <code>#ifdef DEBUG</code> tiene il codice solo se la macro <code>DEBUG</code> è definita, <code>#ifndef DEBUG</code> solo se <b>non</b> lo è. <code>&lt;stdio.h&gt;</code> con le parentesi angolari è un file della libreria; <code>"operazioni.h"</code> con le virgolette è un file tuo.</p>
  <div class="row"><select class="sel" id="ppEx" aria-label="Esempio"></select>
   <button class="btn" id="ppGo">Esegui il preprocessore ▶</button><button class="btn ghost" id="ppReset">Ripristina esempio</button></div>
  <div class="pp2">
   <div><b>Il tuo file .c</b><textarea class="ed" id="ppIn" spellcheck="false" aria-label="Codice sorgente"></textarea></div>
   <div class="ppout"><b>Cosa riceve il compilatore (.i)</b><div class="code" id="ppOut" style="min-height:240px"></div></div>
  </div>
  <ul class="log" id="ppLog" aria-live="polite"><li>Qui leggerai cosa ha fatto il preprocessore, riga per riga.</li></ul>

  <h2>Proteggere un header</h2>
  <p>Un header può arrivare due volte nello stesso file <code>.c</code>. Per esempio: <code>meteo.c</code> include <code>conversioni.h</code> e <code>grafico.h</code>, e anche <code>grafico.h</code> include <code>conversioni.h</code>. Alcune cose scritte due volte sono un errore. Per questo un header si protegge con tre righe. Clicca ogni riga con il bordo.</p>
  <div id="g-m5c"></div>
 </div>

 <div data-after="m5-guard">
  <div class="card"><h3 style="margin-top:0">Prova sulla macchina vera</h3>
   <p>In laboratorio vai nella cartella del laboratorio sul preprocessore, <code>/lab/2_preprocessor</code>.</p>
   <ol><li>Apri <code>macro.c</code> con vim: quali macro ci sono? Hanno le parentesi?</li>
    <li>Ferma gcc dopo il preprocessore e salva il risultato in un file. Cerca in fondo la riga con <code>risultato =</code>: in cosa è diventata <code>SOMMA(primo, secondo)</code>?</li>
    <li>Compila <code>macro.c</code> in <code>bin</code> e avvialo.</li>
    <li>Apri <code>direttiva_ifdef.c</code>: quale codice arriva al compilatore? Verificalo come al punto 2.</li></ol>
   <details><summary>Se ti blocchi</summary><p>Per fermare gcc dopo il preprocessore serve l'opzione della fase 1 e <code>&gt;</code> (<a href="#m1">Missione 1</a>). Il file <code>.i</code> è lungo: con vim, il tasto <code>G</code> maiuscolo porta in fondo.</p></details></div>

  <details class="cpp"><summary>E in C++?</summary><div>
   <p>Il preprocessore è lo <b>stesso</b>: <code>#include</code>, <code>#define</code>, <code>#if</code>, la protezione degli header.</p>
   <p style="margin:0">In C++ però per le costanti si preferisce <code>const int MAX = 10;</code>, e al posto delle macro con parametri si scrivono funzioni vere: così il compilatore controlla i tipi e la trappola delle parentesi non c'è. Molti header C++ usano <code>#pragma once</code> al posto delle tre righe di protezione.</p></div></details>

  <details class="deep"><summary>Approfondimenti</summary><div>
   <h4>Dalla dispensa</h4>
   <blockquote>«La direttiva #include sostituisce il contenuto di un intero file nella riga di codice dove è inserita.»
    <cite>2cornot2c, <a href="https://github.com/TheBitPoets/2cornot2c#la-direttiva-include">La direttiva #include</a></cite></blockquote>
   <p>È quello che hai visto alla riga 1: la riga sparisce, al suo posto arriva tutto il file.</p>
   <blockquote>«elimina tutti i commenti presenti nel codice sorgente, in modo che sia compilato solo il codice vero e proprio.»
    <cite>2cornot2c, <a href="https://github.com/TheBitPoets/2cornot2c#il-preprocessore">Il preprocessore</a></cite></blockquote>
   <h4>Definire una macro dal terminale</h4>
   <p><code>gcc -DDEBUG -o prova prova.c</code>: l'opzione <code>-D</code> seguita da un nome, attaccato, fa la stessa cosa di <code>#define DEBUG</code> in cima al file. Così accendi il codice di prova senza cambiare il file.</p>
   <h4>Per chi ragiona con le formule</h4>
   <p>La trappola delle parentesi è la stessa della matematica: sostituire <i>x</i> = 1+2 in <i>x</i>·<i>x</i> senza parentesi dà 1+2·1+2. In algebra scriveresti (1+2)·(1+2). Il preprocessore sostituisce come un testo, senza aggiungere parentesi: le devi scrivere tu nella macro.</p></div></details>

  <div class="remember"><h3>Ricorda</h3><ul>
   <li>Il preprocessore è la <b>prima</b> fase e lavora solo sul testo. Le righe con <code>#</code> e i commenti al compilatore non arrivano.</li>
   <li><code>#include</code> copia un file. <code>&lt; &gt;</code> per la libreria, <code>" "</code> per i tuoi file.</li>
   <li><b>Macro</b> = un nome sostituito con un testo (<code>#define</code>). Con un parametro, metti <b>sempre le parentesi</b>: <code>((x)*(x))</code>.</li>
   <li><code>#if 0</code> … <code>#endif</code> spegne il codice senza cancellarlo.</li>
   <li>Un header si protegge con <code>#ifndef NOME_H</code>, <code>#define NOME_H</code> … <code>#endif</code>.</li></ul></div>
 </div>
`,
  init() {
    const { $, gameBox } = LI;

    /* ---- 1. Un file, riga per riga ---- */
    $('#g-m5a').innerHTML = gameBox('m5-q', 'm5', 'Un file, riga per riga', 'Clicca ogni riga con il bordo. Poi fai la verifica.');
    LI.exploreCheck($('#g-m5a .gb'), {
      svg: linesPic(), parts: LINES, checks: LINE_CHECKS, star: 'm5-q', bar: false,
      start: '<p style="margin:0">Comincia dalla riga 1.</p>',
      show: k => { const l = LINES[k];
        return H(`Riga ${l.n}: <code>${esc(SRC[l.n - 1].trim())}</code>`, `<p>${l.what}</p><p class="howto" style="margin:0 0 4px">Al compilatore arriva:</p><pre class="gccout" style="margin:0">${l.out.length ? l.out.map(x => esc(x) || ' ').join('\n') : '(niente)'}</pre>`); },
      done: '<p><b>Sai cosa fa il preprocessore con ogni riga.</b> Sotto si è aperta la parte successiva.</p>' });

    /* ---- 2. La trappola delle parentesi ---- */
    $('#g-m5b').innerHTML = gameBox('m5-par', 'm5', 'La trappola delle parentesi', 'Clicca ogni caso. Poi fai la verifica.');
    LI.exploreCheck($('#g-m5b .gb'), {
      svg: casesPic(), parts: CASES, checks: CASE_CHECKS, star: 'm5-par', bar: false, wide: true,
      start: '<p style="margin:0">Comincia dal caso A.</p>',
      show: k => { const c = CASES[k];
        return H(c.name, `<p class="howto" style="margin:0 0 4px"><code>${esc(c.call)}</code> diventa:</p><pre class="gccout" style="margin:0 0 8px">${esc(c.exp)}   → vale ${c.res}</pre><p style="margin:0">${c.what}</p>`); },
      done: '<p><b>Sai perché le macro vogliono le parentesi.</b> Sotto si è aperta la macchina del preprocessore.</p>' });

    /* ---- 3. La macchina del preprocessore ---- */
    $('#ppEx').innerHTML = PPX.map((x, i) => `<option value="${i}">${esc(x.n)}</option>`).join('');
    const loadEx = () => { $('#ppIn').value = PPX[+$('#ppEx').value].s; $('#ppOut').innerHTML = ''; $('#ppLog').innerHTML = '<li>Premi «Esegui il preprocessore».</li>'; };
    $('#ppEx').onchange = loadEx; $('#ppReset').onclick = loadEx; loadEx();
    $('#ppGo').onclick = () => {
      const r = LI.preprocess($('#ppIn').value), o = $('#ppOut');
      o.innerHTML = r.out.map((l, i) => `<div class="ln ${l.k}"><span class="no">${i + 1}</span><span class="tx">${esc(l.t)}</span></div>`).join('') || '<div class="ln"><span class="tx"> (vuoto)</span></div>';
      $('#ppLog').innerHTML = (r.log.length ? r.log : ['Nessuna direttiva trovata.']).map(x => `<li>${x}</li>`).join('');
    };

    /* ---- 4. Proteggere un header ---- */
    $('#g-m5c').innerHTML = gameBox('m5-guard', 'm5', 'Proteggere un header', 'Clicca ogni riga con il bordo. Poi fai la verifica.');
    LI.exploreCheck($('#g-m5c .gb'), {
      svg: guardPic(), parts: GUARD, checks: GUARD_CHECKS, star: 'm5-guard', bar: false,
      start: '<p style="margin:0">Comincia dalla prima riga.</p>',
      show: k => H(`<code>${esc(GUARD[k].name)}</code>`, `<p style="margin:0">${GUARD[k].what}</p>`),
      done: '<p><b>Sai proteggere un header.</b> Sotto trovi la prova sulla macchina vera e il riassunto.</p>' });
  },
});
})((typeof window !== 'undefined' ? window : globalThis));
