/* Missione 3 di «Puntatori, vettori e stringhe»: puntatori senza valore e NULL (dispensa: Puntatori non
   inizializzati, Il puntatore nullo (NULL)).
   Metafora dichiarata, una sola: un puntatore senza valore è come un biglietto con un numero di armadietto
   scritto a caso; NULL è come scrivere «nessuno» sul biglietto.
   1. Un programma da seguire con «Avanti», in tre avvii (senza valore, con NULL, con NULL e poi &dado);
      poi la verifica su un altro programma (temp, ps, pq), cliccando le righe -> stella p3-null
   Poi la prova sulla macchina vera con /lab/6_pointers/2_pointers.c e 3_pointers.c. */
(function (root) {
const LI = root.LI;
const H = (t, b) => `<h3 style="margin-top:0">${t}</h3>${b}`;
const C = s => LI.esc(s);

/* ---- Il programma da seguire, in tre avvii ---- */
const CODE_A = ['int *pt;', 'printf("%d\\n", *pt);'].map(C);
const CODE_B = ['int *pt = NULL;', 'if (pt != NULL)', '    printf("%d\\n", *pt);', 'printf("Fine\\n");'].map(C);
const CODE_C = ['int dado = 6;', 'int *pt = NULL;', 'pt = &dado;', 'if (pt != NULL)', '    printf("%d\\n", *pt);', 'printf("Fine\\n");'].map(C);
const MEM = [{ a: '0x1000', n: 'pt', ptr: 1 }], MEM_C = [...MEM, { a: '0x1008', n: 'dado' }];
const runA = LI.codeTrace.record((s, v, print) => {
  v.pt = '???'; s(0, '<code>int *pt;</code> crea un puntatore <b>senza valore</b>. Dentro c\'è un <b>valore sporco</b>: un numero rimasto in quella memoria. pt punta a una cella a caso, forse nemmeno del tuo programma.', 'pt');
  print('Segmentation fault (core dumped)\n'); s(1, '<code>*pt</code> segue la freccia, ma la freccia va a caso. Se la cella non è del programma, il sistema operativo lo ferma: nel terminale compare «Segmentation fault». Se invece la cella è del programma, stampa un numero senza senso. Non si può sapere prima: è un <b>comportamento indefinito</b>.');
});
const runB = LI.codeTrace.record((s, v, print) => {
  v.pt = 'NULL'; s(0, '<code>int *pt = NULL;</code> dà a pt il valore <b>NULL</b>, cioè 0: vuol dire «non punta a niente». Nessuna freccia.', 'pt');
  s(1, '<code>pt != NULL</code>? pt è NULL, quindi è <b>falso</b>: il computer salta la riga 3.');
  print('Fine\n'); s(3, 'Stampa «Fine». Il programma non ha mai usato <code>*pt</code>: nessun pericolo.');
});
const runC = LI.codeTrace.record((s, v, print) => {
  v.dado = 6; s(0, 'Il computer crea <code>dado</code> e ci mette 6.', 'dado');
  v.pt = 'NULL'; s(1, 'pt parte da NULL: non punta a niente.', 'pt');
  v.pt = '0x1008'; s(2, '<code>pt = &amp;dado;</code> Ora pt punta a dado.', 'pt');
  s(3, '<code>pt != NULL</code>? pt vale <code>0x1008</code>, non NULL: <b>vero</b>.');
  print('6\n'); s(4, '<code>*pt</code> segue la freccia fino a dado: stampa 6.');
  print('Fine\n'); s(5, 'Stampa «Fine».');
});
const RUNS = [{ label: 'Senza valore', steps: runA, code: CODE_A }, { label: 'Con NULL', steps: runB, code: CODE_B }, { label: 'Con NULL, poi &dado', steps: runC, code: CODE_C }];

/* ---- La verifica: un altro programma ---- */
const PROG = ['int temp = 21;', ['c1', 'int *ps = NULL;'], ['c2', 'int *pq;'], ['c3', 'if (ps != NULL)'], ['c4', '    printf("%d\\n", *ps);'], ['c5', 'ps = &temp;'], ['c6', 'printf("%d\\n", *pq);']];
const PARTS = { c1: { name: 'riga 2' }, c2: { name: 'riga 3' }, c3: { name: 'riga 4' }, c4: { name: 'riga 5' }, c5: { name: 'riga 6' }, c6: { name: 'riga 7' } };
const WHAT = {
 c1: 'Crea il puntatore ps e gli dà NULL: «non punta a niente».',
 c2: 'Crea il puntatore pq e non gli dà niente: dentro c\'è un valore sporco.',
 c3: 'Controlla se ps è diverso da NULL. Se sì, fa la riga sotto.',
 c4: 'Stampa <code>*ps</code>, la scatola dove punta ps. Si fa solo se la riga 4 è vera.',
 c5: 'Dà a ps l\'indirizzo di temp.',
 c6: 'Stampa <code>*pq</code>, la scatola dove punta pq.' };
const CHECKS = [
 { q: 'Una riga è pericolosa: usa con <code>*</code> un puntatore che non punta a niente di valido. <b>Clicca quella riga.</b>', a: ['c6'],
   why: { c1: 'Dare NULL a un puntatore è sicuro: dice «non punta a niente». Il pericolo è usarlo con *.', c2: 'Creare un puntatore senza valore non è ancora l\'errore: l\'errore arriva quando lo usi con *. Cerca dove succede.', c3: 'Qui non c\'è *: si confronta ps con NULL, e questo si può sempre fare.', c4: 'Questa riga usa <code>*ps</code>, ma è protetta: si fa solo se ps non è NULL.', c5: 'Qui ps riceve un indirizzo valido: è il contrario di un pericolo.' },
   ex: 'Un altro esempio: un biglietto con un numero di armadietto scritto a caso. Leggere il biglietto non fa male; aprire quell\'armadietto sì: forse è di un altro.',
   ok: 'Giusto: pq non ha mai ricevuto un indirizzo. <code>*pq</code> va a una cella a caso.' },
 { q: 'Quando il computer arriva all\'<code>if</code>, ps vale NULL, e la riga 5 non si fa. <b>Clicca la riga che lo decide.</b>', a: ['c3'],
   why: { c1: 'Questa riga dà a ps il valore NULL: è il motivo. Ma la riga che controlla e decide è un\'altra.', c2: 'Questa riga parla di pq, non di ps.', c4: 'Questa è la riga che viene saltata.', c5: 'Questa viene dopo l\'if.', c6: 'Questa viene dopo, e parla di pq.' },
   ex: 'Un altro esempio: prima di telefonare guardi se in rubrica c\'è il numero. Se non c\'è, non chiami.',
   ok: 'Giusto: <code>ps != NULL</code> è falso, quindi la riga 5 si salta.' },
 { q: '<b>Clicca la riga che dà a ps un indirizzo valido.</b>', a: ['c5'],
   why: { c1: 'NULL vuol dire proprio «nessun indirizzo».', c2: 'Questa riga crea pq, e non gli dà niente.', c3: 'Qui si guarda ps, non si cambia.', c4: 'Qui si usa ps, non si cambia.', c6: 'Questa riga usa pq.' },
   ex: 'Un altro esempio: un segnalibro messo in una pagina del libro. Da quel momento sai dove riprendere a leggere.',
   ok: 'Giusto: dopo <code>ps = &amp;temp;</code> ps punta a temp, e <code>*ps</code> vale 21.' },
 { q: 'Vuoi rendere sicura la riga 3, <code>int *pq;</code>. <b>Clicca la riga che ha la forma giusta da copiare.</b>', a: ['c1'],
   why: { c2: 'Questa è la riga da correggere.', c3: 'Il controllo serve, ma prima pq deve valere NULL: con un valore sporco, <code>pq != NULL</code> è vero, e il controllo non ti protegge.', c4: 'Questa riga usa un puntatore, non lo prepara.', c5: 'Qui non c\'è ancora una variabile da indicare. Quando non sai dove puntare, si scrive NULL.', c6: 'Questa è la riga pericolosa, non la correzione.' },
   ex: 'Un altro esempio: su un modulo, se non sai ancora il numero di telefono scrivi «nessuno», invece di inventarne uno. Chi legge capisce subito.',
   ok: 'Giusto: <code>int *pq = NULL;</code>. Poi, prima di usare <code>*pq</code>, si controlla con <code>if (pq != NULL)</code>.' }];

LI.mission('c-puntatori', {
  id: 'm3', num: 3, nav: 'NULL', title: 'Puntatori senza meta: NULL',
  desc: 'Un puntatore senza valore punta a caso. NULL vuol dire «non punta a niente», e si controlla prima di usare *.',
  html: String.raw`
 <h1>Missione 3 · Puntatori senza meta: NULL</h1>
 <div class="goals"><h3>Cosa imparerai</h3><ul>
  <li>Perché un puntatore senza valore è <b>pericoloso</b> da usare con <code>*</code>.</li>
  <li>Cos'è <code>NULL</code>: il puntatore che «non punta a niente».</li>
  <li>Come si controlla un puntatore prima di usarlo: <code>if (p != NULL)</code>.</li></ul></div>

 <p>Una variabile locale creata senza valore contiene un <b>valore sporco</b>: un numero a caso. Per un int è un numero sbagliato. Per un puntatore è peggio: <b>è come un biglietto con un numero di armadietto scritto a caso</b>. Se apri quell'armadietto, forse è di un altro.</p>
 <p>Per dire «questo puntatore non punta ancora a niente» c'è <code>NULL</code>, che vale 0. Segui il programma con «Avanti», in tutti e tre gli avvii.</p>
 <div id="g-p3a"></div>

 <div class="card lock" data-until="p3-null"><p style="margin:0">La parte successiva si apre quando finisci <b>Il biglietto a caso</b>, qui sopra.</p></div>
 <div data-after="p3-null">
  <div class="card"><h3 style="margin-top:0">Prova sulla macchina vera</h3>
   <p>In laboratorio, in <code>/lab/6_pointers</code>, ci sono <code>2_pointers.c</code> e <code>3_pointers.c</code>.</p>
   <ol><li>Leggi <code>2_pointers.c</code>: una variabile e un puntatore, tutti e due senza valore. Compilalo e leggi cosa ti dice gcc. Poi avvialo tre volte: cosa succede?</li>
    <li>Leggi <code>3_pointers.c</code> e avvialo. Perché non stampa niente?</li>
    <li>In <code>3_pointers.c</code> crea una variabile int con un valore, e fai puntare p a lei invece che a NULL. Cosa stampa adesso?</li></ol>
   <details><summary>Se ti blocchi</summary><p>Per <code>2_pointers.c</code> gcc può avvisarti (warning) che usi i e p senza valore. Avviato, stampa un numero a caso per i, e un indirizzo a caso per p (se è NULL, stampa <code>(nil)</code>). All'ultima riga di solito si ferma con <i>Segmentation fault</i>; a volte invece stampa un numero: è un comportamento indefinito. <code>3_pointers.c</code> non stampa niente perché p è NULL e l'if è falso. Con <code>int x = 5;</code> e <code>int *p = &amp;x;</code> stampa <code>*p = 5</code>, e il prompt resta sulla stessa riga: la printf non ha <code>\n</code>.</p></details></div>

  <details class="cpp"><summary>E in C++?</summary><div>
   <p>In C++ al posto di <code>NULL</code> si scrive <code>nullptr</code>: <code>int *p = nullptr;</code>. NULL c'è ancora, ma con <code>nullptr</code> il compilatore sa sempre che è un puntatore, non il numero 0. Vedi il percorso <a href="?progetto=cpp-base#home">Dal C al C++</a>.</p></div></details>

  <details class="deep"><summary>Approfondimenti</summary><div>
   <h4>Dalla dispensa</h4>
   <blockquote>«Il puntatore nullo vale zero e non è un puntatore valido, non può essere utilizzato per un'operazione di dereferenziazione.»
    <cite>2cornot2c, <a href="https://github.com/TheBitPoets/2cornot2c#il-puntatore-nullo-null">Il puntatore nullo (NULL)</a></cite></blockquote>
   <h4>Dove è scritto NULL</h4>
   <p><code>NULL</code> è una macro (le hai viste nella <a href="?progetto=c-base#m5">Missione 5 di C-Quest</a>): la scrivono i file <code>.h</code> della libreria, per esempio <code>stdio.h</code>. Per questo nei programmi con NULL c'è <code>#include &lt;stdio.h&gt;</code>.</p>
   <h4>Perché non sempre Segmentation fault</h4>
   <p>Il sistema operativo ferma il programma solo se tocca memoria che <b>non è sua</b>. Se il valore sporco, per caso, è l'indirizzo di una cella del programma, <code>*p</code> legge o scrive lì, e il programma va avanti con un errore nascosto. È il caso peggiore: per questo i puntatori si inizializzano sempre.</p>
   <h4>Per chi conosce le tabelle di dati</h4>
   <p>NULL è come scrivere «nessun dato» in una casella, invece di lasciarci il numero rimasto dalla volta prima. Il valore sporco è quel numero: sembra un dato, ma non lo è.</p></div></details>

  <div class="remember"><h3>Ricorda</h3><ul>
   <li>Un puntatore senza valore punta a caso: <b>mai</b> usarlo con <code>*</code>.</li>
   <li>Se non sai ancora dove puntare: <code>int *p = NULL;</code>.</li>
   <li>Prima di usare <code>*p</code>, controlla: <code>if (p != NULL)</code>.</li>
   <li><i>Segmentation fault</i> = il programma ha toccato memoria che non è sua.</li></ul></div>
 </div>
`,
  init() {
    const { $, gameBox } = LI;
    $('#g-p3a').innerHTML = gameBox('p3-null', 'm3', 'Il biglietto a caso', 'Premi «Avanti» fino alla fine, con tutti e tre gli avvii. Poi la verifica su un altro programma.');
    const G = $('#g-p3a .gb');
    G.innerHTML = '<div class="trace"></div><div class="tgame" hidden><h4>Ora tocca a te</h4><p>Un altro programma, con due puntatori. Clicca le righe con il bordo e leggi cosa fanno. Poi la verifica.</p><div class="tg"></div></div>';
    const ended = new Set(), show = () => { G.querySelector('.tgame').hidden = false; };
    LI.codeTrace(G.querySelector('.trace'), { code: CODE_A, runs: RUNS, mem: (v, hi) => LI.memBoxes(LI.memBoxes.of('dado' in v ? MEM_C : MEM, v, hi)),
      onEnd: ri => { ended.add(ri); if (ended.size === RUNS.length) show(); } });
    if (LI.hasStar('p3-null')) show();
    LI.exploreCheck(G.querySelector('.tg'), {
      svg: LI.codeTrace.pic(PROG, 'Il programma della verifica'), parts: PARTS, checks: CHECKS, star: 'p3-null', bar: false, wide: true,
      start: '<p style="margin:0">Comincia dalla riga 2.</p>',
      show: k => H(PARTS[k].name, `<p style="margin:0">${WHAT[k]}</p>`),
      done: '<p><b>Sai quando un puntatore è sicuro.</b> Sotto trovi la prova sulla macchina vera.</p>' });
  },
});
})(typeof window !== 'undefined' ? window : globalThis);
