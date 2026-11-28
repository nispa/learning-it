/* Missione 2 di «Decisioni e cicli»: if, else, else if (dispensa: if o if-else; Condizioni complesse).
   Metafora dichiarata, una sola: un if è come un bivio sulla strada.
   1. Un if-else da seguire con «Avanti», avviato con gradi = 30 e con gradi = 10, poi
      la verifica su un altro programma (il cinema: gratis, ridotto, intero) cliccando le righe -> stella f2-if
   Poi la prova sulla macchina vera con if.c e logical_relational_operators.c della dispensa. */
(function (root) {
const LI = root.LI;
const H = (t, b) => `<h3 style="margin-top:0">${t}</h3>${b}`;
const C = s => LI.esc(s);

/* ---- Il programma da seguire ---- */
const CODE = ['int gradi = 30;', 'if (gradi > 25) {', '    printf("Fa caldo\\n");', '} else {', '    printf("Non fa caldo\\n");', '}', 'printf("Fine\\n");'];
const run = g => LI.codeTrace.record((s, v, print) => {
  v.gradi = g; s(0, `Il computer crea la variabile <code>gradi</code> e ci mette ${g}.`, 'gradi');
  if (g > 25) {
    s(1, `Il bivio. Controlla la condizione: ${g} &gt; 25? <b>Sì</b>, vale 1. Prende la strada dell'<code>if</code>: entra nelle graffe.`);
    print('Fa caldo\n'); s(2, 'Stampa «Fa caldo».');
    s(3, 'Finite le righe dell\'<code>if</code>, <b>salta</b> tutto l\'<code>else</code>: la riga 5 non si fa.');
  } else {
    s(1, `Il bivio. Controlla la condizione: ${g} &gt; 25? <b>No</b>, vale 0. <b>Salta</b> le righe dell'<code>if</code> e va all'<code>else</code>.`);
    s(3, 'L\'<code>else</code> è la strada di quando la condizione è falsa. Entra nelle sue graffe.');
    print('Non fa caldo\n'); s(4, 'Stampa «Non fa caldo». La riga 3 non si è fatta.');
  }
  print('Fine\n'); s(6, 'Le due strade si riuniscono: questa riga è fuori dall\'if-else e si fa <b>sempre</b>. Stampa «Fine».');
});
const RUNS = [30, 10].map(g => ({ label: `Avvia con gradi = ${g}`, steps: run(g), code: [`int gradi = ${g};`, ...CODE.slice(1)].map(C) }));

/* ---- La verifica: un altro programma, il cinema ---- */
const CINE = ['int eta; // il valore cambia in ogni domanda', ['c1', 'if (eta < 6) {'], ['p2', '    printf("Gratis\\n");'], ['c3', '} else if (eta < 18) {'],
  ['p4', '    printf("Ridotto\\n");'], ['e5', '} else {'], ['p6', '    printf("Intero\\n");'], '}'];
const PARTS = { c1: { name: 'riga 2' }, p2: { name: 'riga 3' }, c3: { name: 'riga 4' }, p4: { name: 'riga 5' }, e5: { name: 'riga 6' }, p6: { name: 'riga 7' } };
const WHAT = {
 c1: 'La prima domanda: <code>eta &lt; 6</code>? Se è vera si fa la riga 3, e tutto il resto dell\'if-else si salta.',
 p2: 'Stampa «Gratis». Si fa solo se <code>eta &lt; 6</code> è vera.',
 c3: '<code>else if</code>: la seconda domanda. Si controlla <b>solo se la prima era falsa</b>: <code>eta &lt; 18</code>?',
 p4: 'Stampa «Ridotto». Si fa se la prima domanda era falsa e la seconda vera: dai 6 ai 17 anni.',
 e5: '<code>else</code>: la strada di quando <b>tutte</b> le domande sopra erano false. Qui non c\'è nessuna condizione.',
 p6: 'Stampa «Intero». Si fa se eta non è minore di 6 e non è minore di 18: da 18 anni in su.' };
const notPrint = 'Questa riga non stampa niente: la domanda chiede la riga con <code>printf</code> che si fa.';
const CHECKS = [
 { q: 'eta vale <b>12</b>. <b>Clicca la riga che stampa</b>, cioè la <code>printf</code> che il computer fa.', a: ['p4'],
   why: { c1: notPrint, c3: notPrint, e5: notPrint, p2: '12 &lt; 6 è falso: il computer non entra qui.', p6: '12 &lt; 18 è vero: il computer prende la strada dell\'<code>else if</code> e non arriva all\'<code>else</code>.' },
   ex: 'Un altro esempio: al bivio di un sentiero il cartello dice «sotto i 6 anni a sinistra, sotto i 18 dritto, gli altri a destra». Con 12 anni la prima indicazione non vale, la seconda sì: vai dritto.',
   ok: 'Giusto: 12 &lt; 6 è falso, 12 &lt; 18 è vero. Stampa «Ridotto».' },
 { q: 'eta vale <b>6</b>. <b>Clicca la riga che stampa.</b>', a: ['p4'],
   why: { c1: notPrint, c3: notPrint, e5: notPrint, p2: '6 &lt; 6 è falso: 6 non è minore di sé stesso. Per entrare qui servirebbe <code>eta &lt;= 6</code>.', p6: '6 &lt; 18 è vero: la strada è quella dell\'<code>else if</code>.' },
   ex: 'Un altro esempio: «entrano gratis i bambini <b>sotto</b> i 6 anni». Il giorno del sesto compleanno non sei più sotto i 6.',
   ok: 'Giusto: 6 &lt; 6 è falso (6 è uguale a 6, non minore), 6 &lt; 18 è vero. Stampa «Ridotto».' },
 { q: 'eta vale <b>3</b>. <b>Clicca l\'ultima condizione che il computer controlla.</b>', a: ['c1'],
   why: { c3: '3 &lt; 6 era già vera: il computer fa la riga 3 e salta tutto il resto. La riga 4 non la controlla nemmeno.',
          p2: 'Questa riga si fa, ma è una <code>printf</code>, non una condizione.', p4: 'Questa è una <code>printf</code>, e con 3 anni non si fa.', p6: 'Questa è una <code>printf</code>, e con 3 anni non si fa.',
          e5: 'L\'<code>else</code> non ha condizione: è la strada di quando tutte le domande sono false.' },
   ex: 'Un altro esempio: cerchi le chiavi prima nella borsa, poi in tasca, poi sul tavolo. Se sono nella borsa, smetti di cercare: in tasca non guardi.',
   ok: 'Giusto: 3 &lt; 6 è vera. Si fa solo la strada della <b>prima</b> condizione vera; le altre non si controllano.' },
 { q: 'eta vale <b>70</b>. <b>Clicca la riga che stampa.</b>', a: ['p6'],
   why: { c1: notPrint, c3: notPrint, e5: notPrint, p2: '70 &lt; 6 è falso.', p4: '70 &lt; 18 è falso.' },
   ex: 'Un altro esempio: un distributore dà acqua con il tasto 1, succo con il tasto 2, e per ogni altro tasto un messaggio «scegli 1 o 2». Il messaggio è l\'<code>else</code>.',
   ok: 'Giusto: tutte e due le domande sono false, quindi il computer fa l\'<code>else</code>. Stampa «Intero».' }];

LI.mission('c-flusso', {
  id: 'm2', num: 2, nav: 'if / else', title: 'Scegliere la strada: if ed else',
  desc: 'if, else, else if: il programma controlla una condizione e fa solo le righe della strada giusta.',
  html: String.raw`
 <h1>Missione 2 · Scegliere la strada: if ed else</h1>
 <div class="goals"><h3>Cosa imparerai</h3><ul>
  <li>Come <code>if</code> fa le righe tra graffe <b>solo se</b> la condizione è vera.</li>
  <li>Come <code>else</code> dà la strada di quando è falsa, ed <code>else if</code> le strade in più.</li>
  <li>A seguire il programma riga per riga, per sapere quali righe si fanno.</li></ul></div>

 <p>Un programma fa le righe una dopo l'altra. Con <code>if</code> può <b>saltarne</b> alcune. <b>È come un bivio sulla strada</b>: il cartello è la condizione. Se è vera vai da una parte, se è falsa dall'altra.</p>
 <div class="code"><div class="ln"><span class="tx">if (condizione) {
    righe da fare se la condizione è vera
} else {
    righe da fare se la condizione è falsa
}</span></div></div>
 <p>Le righe tra le graffe <code>{ }</code> sono un <b>blocco</b> (lo conosci da <a href="?progetto=c-base#m2">C-Quest</a>). L'<code>else</code> si può non scrivere: allora, se la condizione è falsa, non si fa niente e si va avanti.</p>
 <p>Segui il programma con «Avanti». Poi avvialo con l'altro valore e guarda che strada prende.</p>
 <div id="g-f2a"></div>

 <div class="card lock" data-until="f2-if"><p style="margin:0">La parte successiva si apre quando finisci <b>Il bivio</b>, qui sopra.</p></div>
 <div data-after="f2-if">
  <div class="card"><h3 style="margin-top:0">Prova sulla macchina vera</h3>
   <p>In laboratorio, nella cartella <code>/lab/5_control_statements</code>, ci sono gli esempi della dispensa. Questi due programmi ti chiedono dei valori con <code>scanf</code>: scrivi il valore e premi Invio.</p>
   <ol><li><code>if.c</code>: leggilo con vim. Prima di avviarlo, scrivi su un foglio cosa stampa con 4 e con 7. Compilalo in <code>bin</code> e prova.</li>
    <li><code>logical_relational_operators.c</code>: c'è un <code>if</code> dentro un altro <code>if</code>, ed <code>else if</code> con <code>&amp;&amp;</code>. Prevedi lo stipendio per: 25 anni; 40 anni con la laurea (S); 40 anni senza (N); 60 anni.</li>
    <li>Ora prova con <b>30 anni</b>. Cosa stampa? Guarda bene le condizioni: perché?</li></ol>
   <details><summary>Se ti blocchi</summary><p><code>if.c</code> usa <code>n % 2</code>, il resto della divisione per 2: 0 per i pari. Stampa «4 e' pari» e «7 e' dispari». Nell'altro: 1000, 3000, 1000, 5000. Con 30 anni: <code>eta &lt; 30</code> è falsa, e anche <code>eta &gt; 30</code> è falsa (30 non è maggiore di 30). Nessuna strada con le condizioni va bene, quindi si fa l'<code>else</code>: «Hai esperienza». Per i 30 anni servirebbe <code>&gt;=</code>.</p></details></div>

  <details class="deep"><summary>Approfondimenti</summary><div>
   <h4>Dalla dispensa</h4>
   <blockquote>«I blocchi di istruzioni istr1 e istr2 vengono eseguiti a seconda che l'espressione espr sia rispettivamente vera o falsa.»
    <cite>2cornot2c, <a href="https://github.com/TheBitPoets/2cornot2c#if-o-if-else">if o if-else</a></cite></blockquote>
   <h4>Senza graffe</h4>
   <p>Se la strada è una riga sola, le graffe si possono non scrivere: <code>if (x &gt; 0) printf("positivo\n");</code>. Ma solo quella riga fa parte dell'<code>if</code>: la riga dopo si fa sempre, anche se è spostata a destra. Per non sbagliare, scrivi sempre le graffe.</p>
   <h4>Ogni numero diverso da 0 è vero</h4>
   <p><code>if (n % 2)</code> è uguale a <code>if (n % 2 != 0)</code>: il resto è 1 per i dispari (vero) e 0 per i pari (falso). Per lo stesso motivo <code>if (x = 3)</code>, con un solo uguale, è sempre vero: mette 3 in x, e 3 non è 0. gcc con <code>-Wall</code> (<a href="?progetto=c-base#m4">C-Quest, Missione 4</a>) ti avvisa con un warning.</p>
   <h4>Un if dentro l'altro</h4>
   <p>Dentro le graffe di un <code>if</code> ci può essere un altro <code>if</code>, come in <code>logical_relational_operators.c</code>. Spostare a destra le righe interne (l'<b>indentazione</b>) non cambia niente per il computer, ma aiuta te a vedere quale graffa chiude quale blocco.</p></div></details>

  <div class="remember"><h3>Ricorda</h3><ul>
   <li><code>if (condizione) { … }</code>: le righe tra le graffe si fanno solo se la condizione è vera.</li>
   <li><code>else { … }</code>: le righe di quando la condizione è falsa. Si fa sempre <b>una sola</b> delle due strade.</li>
   <li>Con <code>else if</code> le condizioni si controllano in ordine: vince la <b>prima</b> vera, le altre non si guardano.</li>
   <li>Dopo l'if-else, le righe si fanno sempre.</li></ul></div>
 </div>
`,
  init() {
    const { $, gameBox } = LI;
    $('#g-f2a').innerHTML = gameBox('f2-if', 'm2', 'Il bivio', 'Premi «Avanti» fino alla fine, con tutti e due i valori. Poi la verifica sul programma del cinema.');
    const G = $('#g-f2a .gb');
    G.innerHTML = '<div class="trace"></div><div class="tgame" hidden><h4>Ora tocca a te</h4><p>Un altro programma: il prezzo del cinema secondo l\'età. Clicca le righe con il bordo e leggi cosa fanno. Poi la verifica.</p><div class="tg"></div></div>';
    const ended = new Set(), show = () => { G.querySelector('.tgame').hidden = false; };
    // Il programma della verifica si apre quando hai seguito il programma con tutti e due i valori.
    LI.codeTrace(G.querySelector('.trace'), { code: CODE.map(C), runs: RUNS, vars: ['gradi'],
      onEnd: ri => { ended.add(ri); if (ended.size === RUNS.length) show(); } });
    if (LI.hasStar('f2-if')) show();
    LI.exploreCheck(G.querySelector('.tg'), {
      svg: LI.codeTrace.pic(CINE, 'Il programma del cinema'), parts: PARTS, checks: CHECKS, star: 'f2-if', bar: false, wide: true,
      start: '<p style="margin:0">Comincia dalla riga 2.</p>',
      show: k => H(PARTS[k].name, `<p style="margin:0">${WHAT[k]}</p>`),
      done: '<p><b>Sai seguire un if-else.</b> Sotto trovi la prova sulla macchina vera.</p>' });
  },
});
})(typeof window !== 'undefined' ? window : globalThis);
