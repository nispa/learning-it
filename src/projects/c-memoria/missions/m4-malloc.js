/* Missione 4 di «Funzioni e memoria»: chiedere memoria con malloc e restituirla con free (dispensa:
   Allocazione dinamica della memoria).
   Metafora dichiarata, una sola: malloc è come prendere in prestito degli armadietti in più; free è
   restituire le chiavi. Dopo, gli armadietti non sono più tuoi, anche se ricordi ancora il numero.
   1. Un programma da seguire con «Avanti», in due avvii (malloc riesce; malloc restituisce NULL); poi la
      verifica su un altro programma (double *t), cliccando le righe -> stella g4-heap
   Poi la prova sulla macchina vera con /lab/10_dynamic_memory/0_malloc.c. */
(function (root) {
const LI = root.LI;
const H = (t, b) => `<h3 style="margin-top:0">${t}</h3>${b}`;
const C = s => LI.esc(s);
const { of } = LI.memBoxes;

/* ---- Il programma da seguire, in due avvii ---- */
const CODE = ['int quanti = 3;    /* lo sceglie chi usa il programma */', 'int *voti = (int *) malloc(quanti * sizeof(int));', 'if (voti == NULL)', '    return 1;',
  'for (int i = 0; i < quanti; i++)', '    voti[i] = 6 + i;', 'printf("%d %d %d\\n", voti[0], voti[1], voti[2]);', 'free(voti);', 'voti = NULL;'].map(C);
const STACK = [{ a: '0x7F0C', n: 'quanti' }, { a: '0x7F00', n: 'voti', ptr: 1 }, { a: '0x7EFC', n: 'i' }];
const HEAP = [{ a: '0x5000', n: '[0]' }, { a: '0x5004', n: '[1]' }, { a: '0x5008', n: '[2]' }];
const mem = (v, hi) => LI.memBoxes.zones([{ t: 'Stack · zona di <code>main</code>', cells: of(STACK, v, hi) },
  ...(v['[0]'] === undefined ? [] : [{ t: 'Heap · la memoria chiesta con malloc (non ha un nome: ci arrivi con voti)', cells: of(HEAP, v, hi) }])], 'La memoria: stack e heap');
const H3 = ['[0]', '[1]', '[2]'];
const start = s => (v => { v.quanti = 3; s(0, '<code>quanti</code> vale 3. Nel programma vero lo sceglie chi usa il programma, per esempio con <code>scanf</code>: per questo non puoi scrivere <code>int voti[quanti];</code> con una grandezza decisa prima.', 'quanti'); });
const runOk = LI.codeTrace.record((s, v, print) => {
  start(s)(v);
  v.voti = '0x5000'; H3.forEach(k => { v[k] = '???'; });
  s(1, '<code>malloc(quanti * sizeof(int))</code> chiede 3 × 4 = 12 byte in un\'altra zona della memoria, l\'<b>heap</b>. Restituisce l\'indirizzo del primo byte, <code>0x5000</code>, che va in voti. Dentro ci sono valori sporchi: malloc non li azzera. <code>(int *)</code> è un cast: dice di usare quell\'indirizzo come indirizzo di int.', ['voti', ...H3]);
  s(2, '<code>voti == NULL</code>? No: la memoria è arrivata. La riga 4 si salta.');
  for (v.i = 0; v.i < 3; v.i++) { v[H3[v.i]] = 6 + v.i; s(5, `i = ${v.i}: <code>voti[${v.i}] = ${6 + v.i};</code> Il puntatore si usa come un vettore, con le quadre.`, [H3[v.i], 'i']); }
  s(4, 'i vale 3: 3 &lt; 3 è falso, il ciclo finisce.', 'i');
  print('6 7 8\n'); s(6, 'Stampa 6 7 8.');
  H3.forEach(k => { v[k] = undefined; }); s(7, '<code>free(voti);</code> restituisce i 12 byte: l\'heap li riprende. voti contiene ancora <code>0x5000</code>, ma quella memoria <b>non è più tua</b>: da qui in poi <code>voti[0]</code> è un errore.');
  v.voti = 'NULL'; s(8, '<code>voti = NULL;</code> Così chi legge il programma, e un <code>if (voti != NULL)</code>, sa che voti non punta più a niente.', 'voti');
});
const runNull = LI.codeTrace.record((s, v) => {
  start(s)(v);
  v.voti = 'NULL'; s(1, 'Questa volta la memoria libera non basta: <code>malloc</code> restituisce <b>NULL</b>.', 'voti');
  s(2, '<code>voti == NULL</code>? Sì.');
  s(3, '<code>return 1;</code> il programma si ferma prima di usare voti. Un numero diverso da 0 dopo return, in main, vuol dire «qualcosa è andato storto».');
});
const RUNS = [{ label: 'malloc riesce', steps: runOk }, { label: 'malloc restituisce NULL', steps: runNull }];

/* ---- La verifica: un altro programma ---- */
const PROG = ['int n = 4;', ['m1', 'double *t = (double *) malloc(n * sizeof(double));'], ['m2', 'if (t == NULL) return 1;'], ['m3', 't[3] = 2.5;'], ['m4', 'free(t);'], ['m5', 't[0] = 1.0;'], ['m6', 'free(t);']];
const PARTS = { m1: { name: 'riga 2' }, m2: { name: 'riga 3' }, m3: { name: 'riga 4' }, m4: { name: 'riga 5' }, m5: { name: 'riga 6' }, m6: { name: 'riga 7' } };
const WHAT = {
 m1: 'Chiede la memoria per 4 double: 4 × 8 = 32 byte. L\'indirizzo va in t.',
 m2: 'Controlla t: se è NULL, il programma si ferma.',
 m3: 'Scrive 2.5 in <code>t[3]</code>.',
 m4: 'Chiama <code>free(t)</code>.',
 m5: 'Scrive 1.0 in <code>t[0]</code>.',
 m6: 'Chiama <code>free(t)</code>, di nuovo.' };
const CHECKS = [
 { q: '<b>Clicca la riga che controlla se la memoria è arrivata.</b>', a: ['m2'],
   why: { m1: 'Questa riga chiede la memoria. Il controllo viene dopo.', m3: 'Questa usa la memoria: prima bisogna sapere se c\'è.', m4: 'Questa la restituisce.', m5: 'Questa usa t.', m6: 'Questa restituisce di nuovo.' },
   ex: 'Un altro esempio: prima di usare la chiave dell\'armadietto, guardi se il custode te l\'ha data davvero.',
   ok: 'Giusto: se <code>malloc</code> non trova memoria restituisce NULL, e <code>t[3]</code> sarebbe un errore.' },
 { q: '<b>Clicca la riga dopo la quale <code>t</code> non si può più usare</b> con le quadre.', a: ['m4'],
   why: { m1: 'Dopo questa riga la memoria arriva: si comincia a usarla.', m2: 'Questa controlla, e dopo t si usa.', m3: 'Dopo questa la memoria è ancora tua.', m5: 'Questa riga usa t: il problema è che viene dopo un\'altra riga.', m6: 'Qui la memoria era già stata restituita prima.' },
   ex: 'Un altro esempio: quando restituisci le chiavi dell\'armadietto, ricordi ancora il numero. Ma l\'armadietto non è più tuo.',
   ok: 'Giusto: dopo <code>free(t);</code> la memoria è restituita. t contiene ancora l\'indirizzo, ma non va più usato.' },
 { q: '<b>Clicca la riga che scrive in memoria che non è più tua.</b>', a: ['m5'],
   why: { m3: '<code>t[3]</code> è l\'ultimo dei 4 elementi, e la memoria c\'è ancora: va bene.', m1: 'Questa non scrive negli elementi.', m2: 'Questa confronta, non scrive.', m4: 'Questa restituisce la memoria, non ci scrive.', m6: 'Questa non scrive: restituisce, per la seconda volta.' },
   ex: 'Un altro esempio: entrare nell\'armadietto dopo aver restituito le chiavi. Forse ora è di un altro.',
   ok: 'Giusto: <code>t[0] = 1.0;</code> dopo <code>free</code> è un comportamento indefinito: può sembrare che funzioni, e rovinare altri dati.' },
 { q: '<b>Clicca la riga che restituisce la stessa memoria due volte.</b>', a: ['m6'],
   why: { m4: 'Questa è la prima volta: va bene.', m1: 'Questa chiede, non restituisce.', m2: 'Questa controlla.', m3: 'Questa scrive.', m5: 'Questa scrive.' },
   ex: 'Un altro esempio: restituire due volte la stessa chiave. La seconda volta il custode non sa più cosa stai restituendo.',
   ok: 'Giusto: chiamare <code>free</code> due volte sullo stesso indirizzo è un comportamento indefinito. Dopo il primo <code>free</code>, scrivi <code>t = NULL;</code>: <code>free(NULL)</code> non fa niente.' }];

LI.mission('c-memoria', {
  id: 'm4', num: 4, nav: 'malloc e free', title: 'Memoria su richiesta: malloc e free',
  desc: 'Chiedere memoria mentre il programma gira, con malloc, controllare NULL, e restituirla con free.',
  html: String.raw`
 <h1>Missione 4 · Memoria su richiesta: malloc e free</h1>
 <div class="goals"><h3>Cosa imparerai</h3><ul>
  <li>Come si chiede memoria mentre il programma gira, con <code>malloc</code>: arriva da una zona che si chiama <b>heap</b>.</li>
  <li>Perché si controlla se <code>malloc</code> ha restituito <code>NULL</code>.</li>
  <li>Come si restituisce la memoria con <code>free</code>, e cosa non si fa dopo.</li></ul></div>

 <p>Un vettore come <code>int voti[3];</code> ha una grandezza decisa quando scrivi il programma. A volte però la grandezza si sa solo dopo l'avvio: per esempio la sceglie chi usa il programma. Allora la memoria si chiede mentre il programma gira, con <code>malloc</code> (è in <code>stdlib.h</code>). <b>È come prendere in prestito degli armadietti in più</b>: <code>malloc</code> ti dà la chiave (l'indirizzo), e con <code>free</code> la restituisci. Segui il programma con «Avanti», nei due avvii.</p>
 <div id="g-g4a"></div>

 <div class="card lock" data-until="g4-heap"><p style="margin:0">La parte successiva si apre quando finisci <b>Gli armadietti in prestito</b>, qui sopra.</p></div>
 <div data-after="g4-heap">
  <div class="card"><h3 style="margin-top:0">Prova sulla macchina vera</h3>
   <p>In laboratorio, nella cartella <code>/lab/10_dynamic_memory</code>, c'è <code>0_malloc.c</code>.</p>
   <ol><li>Leggilo con vim: c'è un vettore normale e uno chiesto con <code>malloc</code>. Compila e avvia; quando chiede quanti elementi, scrivi 15.</li>
    <li>Il programma non controlla se <code>malloc</code> ha restituito NULL. Aggiungi il controllo, nel posto giusto.</li>
    <li>Metti la riga con <code>free</code> tra commenti. Il programma funziona lo stesso? Perché è sbagliato lo stesso?</li></ol>
   <details><summary>Se ti blocchi</summary><p>Con 15 stampa <code>statico : 0 1 2 … 9</code> e <code>dinamico: 0 1 2 … 14</code>. Il controllo va subito dopo la riga con <code>malloc</code>, prima del ciclo: <code>if (dinamico == NULL) return 1;</code>. Senza <code>free</code> il programma funziona uguale: quando finisce, il sistema operativo riprende tutta la sua memoria. Ma in un programma che resta acceso e chiede memoria tante volte, la memoria mai restituita si accumula finché finisce: è un <b>memory leak</b>.</p></details></div>

  <details class="cpp"><summary>E in C++?</summary><div>
   <p>In C++ <code>malloc</code> c'è ancora, ma di solito si usa <code>new int[n]</code> con <code>delete[]</code>; e più spesso ancora <code>std::vector&lt;int&gt;</code>, che chiede e restituisce la memoria da solo. Vedi il percorso <a href="?progetto=cpp-base#home">Dal C al C++</a>.</p></div></details>

  <details class="deep"><summary>Approfondimenti</summary><div>
   <h4>Dalla dispensa</h4>
   <blockquote>«Tutta la memoria allocata dinamicamente deve essere rilasciata quando non più necessaria.»
    <cite>2cornot2c, <a href="https://github.com/TheBitPoets/2cornot2c#allocazione-dinamica-della-memoria">Allocazione dinamica della memoria</a></cite></blockquote>
   <blockquote>«Chiamare free() su un puntatore nullo (NULL) non ha alcun effetto.»
    <cite>2cornot2c, <a href="https://github.com/TheBitPoets/2cornot2c#allocazione-dinamica-della-memoria">Allocazione dinamica della memoria</a></cite></blockquote>
   <h4>void * e il cast</h4>
   <p>Il prototipo è <code>void *malloc(size_t n);</code>. <code>void *</code> è un indirizzo «senza tipo»: malloc non sa cosa ci metterai. In C il cast <code>(int *)</code> si può anche non scrivere, perché <code>void *</code> diventa da solo un <code>int *</code>; la dispensa lo scrive, e qui fai lo stesso. <code>size_t</code> è un tipo intero senza segno, quello di <code>sizeof</code>.</p>
   <h4>Perché sizeof</h4>
   <p>malloc conta in <b>byte</b>. Per 3 int servono <code>3 * sizeof(int)</code> byte, non 3. Con <code>malloc(3)</code> avresti 3 byte: meno di un int.</p>
   <h4>Stack e heap</h4>
   <p>Le variabili locali stanno nello stack e spariscono da sole alla fine della funzione (<a href="#m1">Missione 1</a>). La memoria dell'heap resta finché non chiami <code>free</code>, anche dopo la fine della funzione che l'ha chiesta. Le zone sono tutte nella <a href="#m5">Missione 5</a>.</p>
   <h4>Per chi conosce la simulazione numerica</h4>
   <p>Una griglia con n punti, con n scelto da chi avvia la simulazione: il vettore dei valori si alloca con <code>malloc(n * sizeof(double))</code> dopo aver letto n, e si libera alla fine.</p></div></details>

  <div class="remember"><h3>Ricorda</h3><ul>
   <li><code>p = malloc(quanti * sizeof(tipo));</code> chiede memoria nell'<b>heap</b>. Poi <code>p[i]</code>, come un vettore.</li>
   <li>Subito dopo: <code>if (p == NULL)</code>. malloc può non riuscire.</li>
   <li><code>free(p);</code> quando hai finito. Poi <code>p = NULL;</code>.</li>
   <li>Dopo <code>free</code>, mai più <code>p[i]</code> e mai un secondo <code>free(p)</code>.</li></ul></div>
 </div>
`,
  init() {
    const { $, gameBox } = LI;
    $('#g-g4a').innerHTML = gameBox('g4-heap', 'm4', 'Gli armadietti in prestito', 'Premi «Avanti» fino alla fine, nei due avvii. Poi la verifica su un altro programma.');
    const G = $('#g-g4a .gb');
    G.innerHTML = '<div class="trace"></div><div class="tgame" hidden><h4>Ora tocca a te</h4><p>Un altro programma, con un vettore di double chiesto con malloc. Ha due errori. Clicca le righe con il bordo e leggi cosa fanno. Poi la verifica.</p><div class="tg"></div></div>';
    const ended = new Set(), show = () => { G.querySelector('.tgame').hidden = false; };
    LI.codeTrace(G.querySelector('.trace'), { code: CODE, runs: RUNS, wide: true, mem, onEnd: ri => { ended.add(ri); if (ended.size === RUNS.length) show(); } });
    if (LI.hasStar('g4-heap')) show();
    LI.exploreCheck(G.querySelector('.tg'), {
      svg: LI.codeTrace.pic(PROG, 'Il programma della verifica'), parts: PARTS, checks: CHECKS, star: 'g4-heap', bar: false, wide: true,
      start: '<p style="margin:0">Comincia dalla riga 2.</p>',
      show: k => H(PARTS[k].name, `<p style="margin:0">${WHAT[k]}</p>`),
      done: '<p><b>Sai chiedere e restituire memoria.</b> Sotto trovi la prova sulla macchina vera.</p>' });
  },
});
})(typeof window !== 'undefined' ? window : globalThis);
