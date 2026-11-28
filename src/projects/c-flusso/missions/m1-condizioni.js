/* Missione 1 di «Decisioni e cicli»: le condizioni (dispensa: Controllo del flusso, tabelle degli operatori
   logici e relazionali; Condizioni complesse con l'uso di operatori logici).
   Metafora dichiarata, una sola: una condizione è come una domanda a cui si risponde sì o no.
   1. I confronti: sette espressioni con x = 7, compresa la trappola x = 3 (assegnamento, non confronto) -> stella f1-cmp
   2. && || !: sei condizioni con eta = 16 e biglietto = 0, scomposte pezzo per pezzo                  -> stella f1-log
   Durante le verifiche i risultati sotto le espressioni spariscono (hidecode).
   Poi la prova sulla macchina vera: printf di confronti, prima si prevede. */
(function (root) {
const LI = root.LI;
const H = (t, b) => `<h3 style="margin-top:0">${t}</h3>${b}`;
const cards = (set, label) => `<div class="typerow" role="group" aria-label="${label}">${Object.entries(set).map(([k, e]) =>
  `<button class="obox part" data-p="${k}" tabindex="0"><h4>${LI.esc(e.name)}</h4><span class="mono acode">vale ${e.res}</span></button>`).join('')}</div>`;

/* ---- 1. I confronti, con int x = 7; ---- */
const CMP = {
 c1: { name: 'x < 10', res: 1, what: '7 è minore di 10? <b>Sì</b>: la condizione è vera e vale <b>1</b>.' },
 c2: { name: 'x > 10', res: 0, what: '7 è maggiore di 10? <b>No</b>: la condizione è falsa e vale <b>0</b>.' },
 c3: { name: 'x <= 7', res: 1, what: '7 è minore <b>o uguale</b> a 7? È uguale, quindi <b>sì</b>: vale <b>1</b>. Con <code>x &lt; 7</code> (senza =) sarebbe falsa.' },
 c4: { name: 'x >= 8', res: 0, what: '7 è maggiore o uguale a 8? <b>No</b>: vale <b>0</b>.' },
 c5: { name: 'x == 7', res: 1, what: '<code>==</code> (due uguali) chiede: x è uguale a 7? <b>Sì</b>: vale <b>1</b>.' },
 c6: { name: 'x != 7', res: 0, what: '<code>!=</code> chiede: x è <b>diverso</b> da 7? No, è proprio 7: vale <b>0</b>.' },
 c7: { name: 'x = 3', res: '3', what: '<b>Attenzione!</b> Un solo <code>=</code> non è un confronto: è l\'<b>assegnamento</b> che conosci (<a href="?progetto=c-dati#m6">Dati e operatori, Missione 6</a>). Mette 3 dentro x, e x non vale più 7. Il risultato è 3, che per il C è «vero» perché non è 0.' }};
const notIn = (set, ok) => Object.keys(set).filter(k => !ok.includes(k));
const CMP_CHECKS = [
 { q: 'I risultati sono nascosti. <b>Clicca una condizione falsa</b>: una che vale 0. (x vale 7.)', a: ['c2', 'c4', 'c6'],
   why: { c1: '7 &lt; 10 è vero: vale 1.', c3: '7 &lt;= 7 è vero, perché 7 è uguale a 7: vale 1.', c5: '7 == 7 è vero: vale 1.',
          c7: '<code>x = 3</code> non è un confronto: mette 3 in x. Vale 3, che non è 0.' },
   ex: 'Un altro esempio: «hai più di 10 anni?» detto a un bambino di 7 anni. La risposta è no: in C, 0.',
   ok: 'Giusto: questa condizione è falsa e vale 0.' },
 { q: '<b>Clicca la riga che non fa una domanda</b>: cambia il valore di x.', a: ['c7'],
   why: Object.fromEntries(notIn(CMP, ['c7']).map(k => [k, `<code>${LI.esc(CMP[k].name)}</code> è un confronto: guarda x e risponde 1 o 0, ma x resta 7.`])),
   ex: 'Un altro esempio: «la scatola contiene 3 biglie?» è una domanda; «metti 3 biglie nella scatola» è un\'azione che cambia la scatola.',
   ok: 'Giusto: <code>x = 3</code>, con un solo uguale, è un assegnamento. Per chiedere «x è uguale a 3?» si scrive <code>x == 3</code>.' },
 { q: 'Ora è vera. <b>Clicca la condizione che diventa falsa se x vale 6</b> invece di 7.', a: ['c5'],
   why: { c1: '6 &lt; 10 è ancora vero.', c2: 'È già falsa con 7, e con 6 resta falsa.', c3: '6 &lt;= 7 è ancora vero.',
          c4: 'È già falsa con 7, e con 6 resta falsa.', c6: 'Con 6 succede il contrario: 6 != 7 è vero, quindi diventa vera.',
          c7: '<code>x = 3</code> non guarda x: ci mette 3, qualunque cosa ci fosse prima.' },
   ex: 'Un altro esempio: «la porta è aperta al numero 7?» Se ti sposti al numero 6, la risposta cambia da sì a no.',
   ok: 'Giusto: con 7, <code>x == 7</code> è vera; con 6 non è più uguale e diventa falsa.' }];

/* ---- 2. && || !, con int eta = 16; int biglietto = 0; (0 = non ce l'ha) ---- */
const A = 'eta >= 14', B1 = 'biglietto == 1', B0 = 'biglietto == 0';
const LOG = {
 l1: { name: `${A} && ${B1}`, res: 0, p: [[A, 1], [B1, 0]], op: '&&' },
 l2: { name: `${A} || ${B1}`, res: 1, p: [[A, 1], [B1, 0]], op: '||' },
 l3: { name: `!(${B1})`, res: 1, p: [[B1, 0]], op: '!' },
 l4: { name: `eta < 14 || ${B1}`, res: 0, p: [['eta < 14', 0], [B1, 0]], op: '||' },
 l5: { name: `${A} && ${B0}`, res: 1, p: [[A, 1], [B0, 1]], op: '&&' },
 l6: { name: `!(${A})`, res: 0, p: [[A, 1]], op: '!' }};
const RULE = { '&&': '<code>&amp;&amp;</code> è vera solo se <b>tutte e due</b> le parti sono vere.', '||': '<code>||</code> è vera se <b>almeno una</b> parte è vera.', '!': '<code>!</code> capovolge: il vero diventa falso, il falso diventa vero.' };
const logShow = k => { const e = LOG[k];
  return H(`<code>${LI.esc(e.name)}</code> → <b>${e.res}</b>`, `<p style="margin:0">${e.p.map(([c, v]) => `<code>${LI.esc(c)}</code> vale ${v}`).join('; ')}. ${RULE[e.op]} Quindi vale <b>${e.res}</b>.</p>`); };
const LOG_CHECKS = [
 { q: 'I risultati sono nascosti. eta vale 16, biglietto vale 0. <b>Clicca la condizione con <code>&amp;&amp;</code> che è vera.</b>', a: ['l5'],
   why: { l1: 'Qui <code>biglietto == 1</code> è falsa (biglietto vale 0). Con <code>&amp;&amp;</code> basta una parte falsa e tutto è falso.',
          l2: 'Questa usa <code>||</code>, non <code>&amp;&amp;</code>.', l3: 'Questa usa <code>!</code>, non <code>&amp;&amp;</code>.', l4: 'Questa usa <code>||</code>, non <code>&amp;&amp;</code>.', l6: 'Questa usa <code>!</code>, non <code>&amp;&amp;</code>.' },
   ex: 'Un altro esempio: per guidare l\'auto servono la patente <b>e</b> l\'auto con la benzina. Se manca una delle due, non si parte.',
   ok: 'Giusto: 16 &gt;= 14 è vero, e biglietto vale proprio 0. Tutte e due vere: vale 1.' },
 { q: '<b>Clicca la condizione con <code>||</code> che è falsa.</b>', a: ['l4'],
   why: { l2: '<code>eta &gt;= 14</code> è vera (16 &gt;= 14). Con <code>||</code> basta una parte vera e tutto è vero.',
          l1: 'Questa usa <code>&amp;&amp;</code>, non <code>||</code>.', l3: 'Questa usa <code>!</code>, non <code>||</code>.', l5: 'Questa usa <code>&amp;&amp;</code>, non <code>||</code>.', l6: 'Questa usa <code>!</code>, non <code>||</code>.' },
   ex: 'Un altro esempio: «esci se piove <b>o</b> se fa freddo». Se non piove e non fa freddo, non esci: tutte e due le parti sono false.',
   ok: 'Giusto: 16 &lt; 14 è falso, e anche biglietto == 1 è falso. Con <code>||</code> serve almeno una parte vera: qui non c\'è, quindi vale 0.' },
 { q: '<b>Clicca la condizione con <code>!</code> che vale 1.</b>', a: ['l3'],
   why: { l6: '<code>eta &gt;= 14</code> è vera; <code>!</code> la capovolge: diventa falsa, vale 0.',
          l1: 'Questa non usa <code>!</code>.', l2: 'Questa non usa <code>!</code>.', l4: 'Questa non usa <code>!</code>.', l5: 'Questa non usa <code>!</code>.' },
   ex: 'Un altro esempio: «la luce <b>non</b> è accesa?» Se la luce è spenta, la risposta è sì.',
   ok: 'Giusto: <code>biglietto == 1</code> è falsa (vale 0); <code>!</code> la capovolge e diventa 1.' }];

LI.mission('c-flusso', {
  id: 'm1', num: 1, nav: 'Condizioni', title: 'Vero o falso',
  desc: 'Le condizioni: confrontare due valori, e unire le condizioni con && (e), || (o), ! (non).',
  html: String.raw`
 <h1>Missione 1 · Vero o falso</h1>
 <div class="goals"><h3>Cosa imparerai</h3><ul>
  <li>Cos'è una <b>condizione</b>, e quanto vale in C: 1 se è vera, 0 se è falsa.</li>
  <li>Gli <b>operatori di confronto</b>: <code>&lt; &gt; &lt;= &gt;= == !=</code>.</li>
  <li>Gli <b>operatori logici</b>, per unire le condizioni: <code>&amp;&amp;</code> (e), <code>||</code> (o), <code>!</code> (non).</li></ul></div>

 <p>Per scegliere cosa fare, un programma si fa delle domande: «il voto è almeno 6?». <b>È come una domanda a cui si risponde sì o no.</b> In C si chiama <b>condizione</b>, e la risposta è un numero: <b>1</b> se è vera, <b>0</b> se è falsa.</p>
 <div class="scroll"><table class="rtable"><tr><th>Si scrive</th><th>Si legge</th><th>Esempio vero</th></tr>
  <tr><td><code>&lt;</code></td><td>minore di</td><td><code>3 &lt; 5</code></td></tr>
  <tr><td><code>&gt;</code></td><td>maggiore di</td><td><code>5 &gt; 3</code></td></tr>
  <tr><td><code>&lt;=</code></td><td>minore o uguale a</td><td><code>5 &lt;= 5</code></td></tr>
  <tr><td><code>&gt;=</code></td><td>maggiore o uguale a</td><td><code>6 &gt;= 5</code></td></tr>
  <tr><td><code>==</code></td><td>uguale a (due uguali!)</td><td><code>5 == 5</code></td></tr>
  <tr><td><code>!=</code></td><td>diverso da</td><td><code>4 != 5</code></td></tr></table></div>
 <p>Nel programma c'è <code>int x = 7;</code>. Clicca ogni riga e leggi quanto vale.</p>
 <div id="g-f1a"></div>

 <div class="card lock" data-until="f1-cmp"><p style="margin:0">La parte successiva si apre quando finisci <b>I confronti</b>, qui sopra.</p></div>
 <div data-after="f1-cmp">
  <h2>Unire le condizioni: <code>&amp;&amp;</code>, <code>||</code>, <code>!</code></h2>
  <p>A volte una domanda sola non basta: «hai almeno 14 anni <b>e</b> hai il biglietto?». Per unire o capovolgere le condizioni ci sono gli <b>operatori logici</b>:</p>
  <ul><li><code>&amp;&amp;</code> (si legge «e»): vera solo se <b>tutte e due</b> le parti sono vere;</li>
   <li><code>||</code> (si legge «o»): vera se <b>almeno una</b> parte è vera;</li>
   <li><code>!</code> (si legge «non»): <b>capovolge</b>. <code>!</code> davanti a una condizione vera dà falso, e al contrario.</li></ul>
  <div class="scroll"><table class="rtable"><tr><th>prima parte</th><th>seconda parte</th><th><code>&amp;&amp;</code></th><th><code>||</code></th></tr>
   <tr><td>1</td><td>1</td><td>1</td><td>1</td></tr><tr><td>1</td><td>0</td><td>0</td><td>1</td></tr>
   <tr><td>0</td><td>1</td><td>0</td><td>1</td></tr><tr><td>0</td><td>0</td><td>0</td><td>0</td></tr></table></div>
  <p>Ora nel programma c'è <code>int eta = 16;</code> e <code>int biglietto = 0;</code> (0 vuol dire: il biglietto non ce l'ha). Clicca ogni condizione.</p>
  <div id="g-f1b"></div>
 </div>

 <div data-after="f1-log">
  <div class="card"><h3 style="margin-top:0">Prova sulla macchina vera</h3>
   <p>Una condizione è un numero: <code>printf</code> la può stampare con <code>%d</code>.</p>
   <ol><li>Nella tua cartella personale, scrivi un programma con <code>int n = 4;</code> e quattro <code>printf("%d\n", …)</code>: <code>n &gt; 2</code>, <code>n == 5</code>, <code>n &gt; 2 &amp;&amp; n &lt; 4</code>, <code>!(n == 5)</code>.</li>
    <li><b>Prima</b> di avviarlo, scrivi su un foglio i quattro numeri che ti aspetti.</li>
    <li>Compilalo e avvialo. Avevi ragione?</li></ol>
   <details><summary>Se ti blocchi</summary><p>Stampa <code>1</code>, <code>0</code>, <code>0</code>, <code>1</code>. La terza è 0 perché 4 &lt; 4 è falso: con <code>&amp;&amp;</code> basta una parte falsa. Se gcc dà un warning sulla riga con <code>==</code>, controlla di non aver scritto un solo <code>=</code>.</p></details></div>

  <details class="cpp"><summary>E in C++?</summary><div>
   <p style="margin:0">Il C++ ha un tipo apposta per vero e falso: <code>bool</code>, con i valori <code>true</code> e <code>false</code>. Un confronto dà un <code>bool</code>. <code>std::cout</code> lo stampa come 1 o 0. In C c'è qualcosa di simile, <code>bool</code> con <code>#include &lt;stdbool.h&gt;</code>, ma la dispensa usa gli <code>int</code>.</p></div></details>

  <details class="deep"><summary>Approfondimenti</summary><div>
   <h4>Dalla dispensa</h4>
   <blockquote>«Se la condizione è vera (cioè diversa da zero) viene eseguito il blocco di istruzioni»
    <cite>2cornot2c, <a href="https://github.com/TheBitPoets/2cornot2c#if-o-if-else">if o if-else</a></cite></blockquote>
   <p>Quindi per il C ogni numero diverso da 0 è «vero», non solo 1: lo vedi nella Missione 2.</p>
   <h4>Il controllo si ferma prima</h4>
   <p>Con <code>&amp;&amp;</code>, se la prima parte è falsa il computer non guarda nemmeno la seconda: il risultato sarà 0 comunque. Con <code>||</code>, se la prima è vera non guarda la seconda. In inglese si chiama <i>short-circuit</i> (cortocircuito).</p>
   <h4>Per chi conosce la logica</h4>
   <p><code>&amp;&amp;</code>, <code>||</code> e <code>!</code> sono AND, OR e NOT dell'algebra di Boole, con 0 e 1 come valori. Valgono le stesse leggi, per esempio quelle di De Morgan: <code>!(a &amp;&amp; b)</code> è uguale a <code>!a || !b</code>.</p></div></details>

  <div class="remember"><h3>Ricorda</h3><ul>
   <li>Una <b>condizione</b> vale <b>1</b> se è vera, <b>0</b> se è falsa.</li>
   <li><code>==</code> (due uguali) confronta. <code>=</code> (uno) mette un valore nella variabile.</li>
   <li><code>&amp;&amp;</code>: vera se sono vere tutte e due. <code>||</code>: vera se almeno una è vera. <code>!</code>: capovolge.</li></ul></div>
 </div>
`,
  init() {
    const { $, gameBox } = LI;

    /* ---- 1. I confronti ---- */
    $('#g-f1a').innerHTML = gameBox('f1-cmp', 'm1', 'I confronti', 'Clicca ogni riga. Poi la verifica.');
    const G1 = $('#g-f1a .gb');
    LI.exploreCheck(G1, {
      svg: cards(CMP, 'Sette espressioni con x uguale a 7'), parts: CMP, checks: CMP_CHECKS, star: 'f1-cmp', bar: false, wide: true,
      start: '<p style="margin:0">Comincia da <code>x &lt; 10</code>.</p>',
      show: k => { G1.querySelector('.typerow').classList.remove('hidecode'); return H(`<code>${LI.esc(CMP[k].name)}</code> → <b>${CMP[k].res}</b>`, `<p style="margin:0">${CMP[k].what}</p>`); },
      onCheck: () => G1.querySelector('.typerow').classList.add('hidecode'),
      done: '<p><b>Sai leggere un confronto.</b> Sotto si è aperta la parte successiva.</p>' });

    /* ---- 2. && || ! ---- */
    $('#g-f1b').innerHTML = gameBox('f1-log', 'm1', 'E, o, non', 'Clicca ogni condizione. Poi la verifica.');
    const G2 = $('#g-f1b .gb');
    LI.exploreCheck(G2, {
      svg: cards(LOG, 'Sei condizioni con eta 16 e biglietto 0'), parts: LOG, checks: LOG_CHECKS, star: 'f1-log', bar: false, wide: true,
      start: '<p style="margin:0">Comincia dalla prima.</p>',
      show: k => { G2.querySelector('.typerow').classList.remove('hidecode'); return logShow(k); },
      onCheck: () => G2.querySelector('.typerow').classList.add('hidecode'),
      done: '<p><b>Sai unire le condizioni.</b> Sotto trovi la prova sulla macchina vera.</p>' });
  },
});
})(typeof window !== 'undefined' ? window : globalThis);
