/* Missione 7 di «Puntatori, vettori e stringhe»: vettore o puntatore, cosa si può cambiare (dispensa: Relazione
   tra array e puntatori, Il tipo array in C, Dettagli sull'inizializzazione; laboratori 6_pointers.c, 5_strings.c).
   Metafora dichiarata, una sola: un vettore è come una lavagna appesa al muro (puoi riscrivere le lettere, non
   spostare la lavagna); un puntatore è come un dito che indica (puoi spostare il dito).
   1. Un programma da seguire con «Avanti» (gioco[] = "dama" cambiato in «lama»; const char *msg da "sole" a
      "luna", con i letterali in sola lettura); poi la verifica: quali righe il compilatore rifiuta -> stella p7-mod
   Poi la prova sulla macchina vera con /lab/6_pointers/6_pointers.c e /lab/8_strings/5_strings.c. */
(function (root) {
const LI = root.LI;
const H = (t, b) => `<h3 style="margin-top:0">${t}</h3>${b}`;
const C = s => LI.esc(s);
const ch = c => (c === 0 ? "'\\0'" : `'${c}'`);

/* ---- Il programma da seguire ---- */
const CODE = ['char gioco[] = "dama";', 'gioco[0] = \'l\';', 'printf("%s\\n", gioco);', 'const char *msg = "sole";', 'printf("%s\\n", msg);', 'msg = "luna";', 'printf("%s\\n", msg);'].map(C);
const GI = [0, 1, 2, 3, 4].map(i => `gioco[${i}]`);
// I letterali stanno in un'altra zona della memoria, in sola lettura (bordo a puntini). Nome solo sulla prima cella.
const lit = (w, base) => [...w, 0].map((c, i) => ({ a: '0x40' + (base + i).toString(16).toUpperCase().padStart(2, '0'), n: i ? `${w}${i}` : `«${w}»`, label: i ? '' : `«${w}»`, ro: 1, c }));
const SOLE = lit('sole', 0), LUNA = lit('luna', 5);
const MEM = [...GI.map((n, i) => ({ a: '0x100' + i, n })), { a: '0x1008', n: 'msg', ptr: 1 }, ...SOLE, ...LUNA];
// Le celle dei letterali hanno il nome solo sulla prima: le altre mostrano un nome vuoto.
const mem = (v, hi) => LI.memBoxes(LI.memBoxes.of(MEM, v, hi).map(c => (c.ro ? { ...c, n: c.label } : c)), 'La memoria: il vettore gioco, il puntatore msg e i letterali');
const STEPS = LI.codeTrace.record((s, v, print) => {
  [...SOLE, ...LUNA].forEach(c => { v[c.n] = ch(c.c); });
  ['d', 'a', 'm', 'a', 0].forEach((c, i) => { v[GI[i]] = ch(c); });
  s(0, '<code>char gioco[] = "dama";</code> crea un <b>vettore</b> di 5 char (4 lettere e <code>\\0</code>) e ci <b>copia</b> «dama». Il vettore è tuo: i suoi char si possono cambiare. Più in là, in una zona a parte, ci sono i <b>letterali</b>: le stringhe scritte tra virgolette nel programma, come <code>"sole"</code> e <code>"luna"</code>. Il bordo a puntini vuol dire: <b>sola lettura</b>, non vanno cambiati.', GI);
  v['gioco[0]'] = ch('l'); s(1, '<code>gioco[0] = \'l\';</code> cambia un char del vettore: si può.', 'gioco[0]');
  print('lama\n'); s(2, 'Stampa «lama».');
  v.msg = '0x4000'; s(3, '<code>const char *msg = "sole";</code> crea un <b>puntatore</b> e lo fa puntare al primo char del letterale. Non copia niente: dentro msg c\'è solo un indirizzo. <code>const</code> vuol dire: attraverso msg i char si leggono, ma non si cambiano.', 'msg');
  print('sole\n'); s(4, 'Stampa «sole»: %s parte dall\'indirizzo in msg.');
  v.msg = '0x4005'; s(5, '<code>msg = "luna";</code> il puntatore si può <b>spostare</b>: ora punta al letterale «luna». I char di «sole» non sono cambiati.', 'msg');
  print('luna\n'); s(6, 'Stampa «luna».');
});

/* ---- La verifica: quali righe si possono scrivere ---- */
const PROG = ['int voti[3] = {6, 7, 8};', 'int *pv = voti;', 'char nome[] = "Ada";', 'const char *saluto = "ciao";', '/* una di queste righe, da sola: */',
  ['l1', 'voti = pv;'], ['l2', 'pv = voti + 1;'], ['l3', 'nome[0] = \'E\';'], ['l4', 'nome = "Eva";'], ['l5', 'saluto = "salve";'], ['l6', 'saluto[0] = \'C\';']];
const PARTS = { l1: { name: 'riga 6' }, l2: { name: 'riga 7' }, l3: { name: 'riga 8' }, l4: { name: 'riga 9' }, l5: { name: 'riga 10' }, l6: { name: 'riga 11' } };
const WHAT = {
 l1: 'A sinistra <code>voti</code>, il nome di un vettore. A destra <code>pv</code>, un puntatore.',
 l2: 'A sinistra <code>pv</code>, un puntatore. A destra <code>voti + 1</code>: l\'indirizzo di voti[1].',
 l3: 'A sinistra <code>nome[0]</code>, un elemento del vettore nome. A destra un char.',
 l4: 'A sinistra <code>nome</code>, il nome di un vettore. A destra un letterale stringa.',
 l5: 'A sinistra <code>saluto</code>, un puntatore. A destra un letterale stringa.',
 l6: 'A sinistra <code>saluto[0]</code>, il primo char dove punta saluto. A destra un char.' };
const NOT = w => `Questa riga non parla di ${w}.`;
const CHECKS = [
 { q: 'Un vettore non si può riassegnare. <b>Clicca la riga con voti che il compilatore rifiuta.</b>', a: ['l1'],
   why: { l2: 'Qui si cambia <code>pv</code>, un puntatore: si può. <code>voti</code> a destra si legge soltanto.', l3: NOT('voti'), l4: NOT('voti'), l5: NOT('voti'), l6: NOT('voti') },
   ex: 'Un altro esempio: puoi riscrivere quello che c\'è sulla lavagna dell\'aula, ma non puoi dire «da oggi la lavagna è quella dell\'aula accanto».',
   ok: 'Giusto: <code>voti = pv;</code> non si compila. gcc dice <i>assignment to expression with array type</i>.' },
 { q: '<b>Clicca la riga con nome che il compilatore rifiuta.</b>', a: ['l4'],
   why: { l3: 'Cambiare un char del vettore si può: nome diventa «Eda».', l1: NOT('nome'), l2: NOT('nome'), l5: NOT('nome'), l6: NOT('nome') },
   ex: 'Un altro esempio: su un quaderno puoi cancellare una lettera e scriverne un\'altra. Non puoi sostituire il quaderno scrivendo il nome di un altro quaderno.',
   ok: 'Giusto: <code>nome = "Eva";</code> non si compila, come <code>voti = pv;</code>. Per copiare un\'altra stringa nel vettore c\'è <code>strcpy(nome, "Eva");</code>.' },
 { q: '<code>saluto</code> è un <code>const char *</code>. <b>Clicca la riga con saluto che il compilatore rifiuta.</b>', a: ['l6'],
   why: { l5: 'Spostare il puntatore su un altro letterale si può: <code>const</code> protegge i char, non il puntatore.', l1: NOT('saluto'), l2: NOT('saluto'), l3: NOT('saluto'), l4: NOT('saluto') },
   ex: 'Un altro esempio: in un museo puoi indicare un quadro, poi un altro. Ma non puoi ridipingerli.',
   ok: 'Giusto: <code>saluto[0] = \'C\';</code> prova a cambiare un letterale. gcc dice <i>assignment of read-only location</i>.' },
 { q: 'Ultima: <b>clicca la sola riga che cambia un char</b> ed è permessa.', a: ['l3'],
   why: { l6: 'Questa cambia un char di un letterale: <code>const</code> lo vieta.', l4: 'Questa prova a cambiare tutto il vettore in una volta, non un char: non si può.', l1: 'Questa riga non cambia un char.', l2: 'Questa sposta un puntatore: non cambia nessun char.', l5: 'Questa sposta un puntatore: non cambia nessun char.' },
   ex: 'Un altro esempio: sulla lavagna puoi cancellare la prima lettera di una parola e scriverne un\'altra.',
   ok: 'Giusto: <code>nome[0] = \'E\';</code> cambia un char del vettore. Ora nome è «Eda».' }];

LI.mission('c-puntatori', {
  id: 'm7', num: 7, nav: 'Vettore o puntatore?', title: 'Vettore o puntatore?',
  desc: 'Un vettore non è un puntatore: cosa si può cambiare in un vettore, in un puntatore e in un letterale stringa.',
  html: String.raw`
 <h1>Missione 7 · Vettore o puntatore?</h1>
 <div class="goals"><h3>Cosa imparerai</h3><ul>
  <li>Che un vettore <b>non</b> è un puntatore, anche se il suo nome in un calcolo diventa un indirizzo.</li>
  <li>Cosa si può cambiare: i char di un vettore sì, il vettore intero no; un puntatore si può spostare.</li>
  <li>Cos'è un <b>letterale stringa</b>, e perché si usa <code>const char *</code>.</li></ul></div>

 <p>Ci sono due modi di avere una stringa: un <b>vettore</b> di char con la sua copia del testo, o un <b>puntatore</b> che indica un testo che c'è già. Un vettore <b>è come una lavagna appesa al muro</b>: puoi riscrivere le lettere, ma non puoi spostare la lavagna. Un puntatore è il dito che indica: lo puoi spostare quando vuoi. Segui il programma con «Avanti».</p>
 <div id="g-p7a"></div>

 <div class="card lock" data-until="p7-mod"><p style="margin:0">La parte successiva si apre quando finisci <b>La lavagna e il dito</b>, qui sopra.</p></div>
 <div data-after="p7-mod">
  <div class="card"><h3 style="margin-top:0">Prova sulla macchina vera</h3>
   <p>In laboratorio ci sono <code>/lab/6_pointers/6_pointers.c</code> e <code>/lab/8_strings/5_strings.c</code>.</p>
   <ol><li><code>6_pointers.c</code> non si compila apposta: compilalo e leggi cosa dice gcc. A quali righe si riferisce ogni messaggio?</li>
    <li>Leggi <code>5_strings.c</code> e prevedi cosa stampa (una delle righe è vuota). Poi compila e prova.</li>
    <li>Togli il commento alla riga <code>ciao = "miao";</code> e compila. Cosa dice gcc? Poi rimetti il commento.</li>
    <li>Sotto la riga <code>ciao_ = "miao";</code> aggiungi <code>ciao_[0] = 'm';</code> e compila.</li></ol>
   <details><summary>Se ti blocchi</summary><p>In <code>6_pointers.c</code>: per <code>a = p;</code> gcc scrive <i>assignment to expression with array type</i>; per <code>a++</code> <i>lvalue required as increment operand</i>. Per <code>p = &amp;a;</code> scrive solo un avviso (warning): <code>&amp;a</code> si può scrivere, ma è l'indirizzo di tutto il vettore, che ha un altro tipo. <code>5_strings.c</code> stampa miao, ciao, una riga vuota, ciao e miao. <code>ciao = "miao";</code> dà lo stesso errore di <code>a = p;</code>: ciao è un vettore. <code>ciao_[0] = 'm';</code> dà <i>assignment of read-only location</i>: ciao_ è un <code>const char *</code>.</p></details></div>

  <details class="cpp"><summary>E in C++?</summary><div>
   <p>In C++ un letterale stringa è sempre <code>const</code>: <code>char *s = "ciao";</code> senza const non è permesso, e il compilatore te lo segnala. Si scrive <code>const char *s = "ciao";</code>, oppure si usa <code>std::string</code>. Vedi il percorso <a href="?progetto=cpp-base#home">Dal C al C++</a>.</p></div></details>

  <details class="deep"><summary>Approfondimenti</summary><div>
   <h4>Dalla dispensa</h4>
   <blockquote>«un array non è un puntatore»
    <cite>2cornot2c, <a href="https://github.com/TheBitPoets/2cornot2c#relazione-tra-array-e-puntatori">Relazione tra array e puntatori</a></cite></blockquote>
   <blockquote>«tentare di modificare il letterale produce comportamento indefinito»
    <cite>2cornot2c, <a href="https://github.com/TheBitPoets/2cornot2c#dettagli-sullinizializzazione">Dettagli sull'inizializzazione</a></cite></blockquote>
   <h4>sizeof di un vettore e di un puntatore</h4>
   <p>Con <code>int a[3];</code> e <code>int *p = a;</code>, <code>sizeof a</code> vale 12 (tre int) e <code>sizeof p</code> vale 8 (un puntatore). Con sizeof il nome del vettore <b>non</b> diventa un indirizzo: sizeof vede tutto il vettore. Per questo <code>sizeof(v) / sizeof(v[0])</code> della <a href="#m4">Missione 4</a> funziona con un vettore, e non con un puntatore.</p>
   <h4>char * senza const</h4>
   <p>In C si può scrivere <code>char *s = "ciao";</code> senza const, come in <code>1_strings.c</code>, e il compilatore non dice niente. Ma se poi scrivi <code>s[0] = 'm';</code> provi a cambiare un letterale: è un comportamento indefinito, spesso un <i>Segmentation fault</i>. Con <code>const</code> te lo dice il compilatore, prima di avviare il programma.</p>
   <h4>Copiare una stringa in un vettore</h4>
   <p><code>strcpy(gioco, "lago");</code> (in <code>string.h</code>) copia i char uno alla volta, <code>\0</code> compreso. Non controlla lo spazio: gioco deve avere almeno 5 posti.</p>
   <h4>Per chi conosce le tabelle</h4>
   <p>Il vettore è la tabella: i suoi valori si cambiano, ma la tabella resta quella. Il puntatore è un segno che indica una riga: si sposta su un'altra riga, o su un'altra tabella.</p></div></details>

  <div class="remember"><h3>Ricorda</h3><ul>
   <li>Un vettore <b>non</b> si riassegna: <code>v = …;</code> e <code>v++</code> non si compilano. I suoi elementi sì: <code>v[0] = …;</code>.</li>
   <li>Un puntatore si sposta: <code>p = …;</code>, <code>p++</code>.</li>
   <li><code>char s[] = "ciao";</code> = una copia tua, che puoi cambiare. <code>const char *s = "ciao";</code> = punta a un letterale, che non si cambia.</li>
   <li>Per copiare una stringa in un vettore: <code>strcpy</code>, se c'è spazio.</li></ul></div>
 </div>
`,
  init() {
    const { $, gameBox } = LI;
    $('#g-p7a').innerHTML = gameBox('p7-mod', 'm7', 'La lavagna e il dito', 'Premi «Avanti» fino alla fine. Poi la verifica su un altro programma.');
    const G = $('#g-p7a .gb');
    G.innerHTML = `<div class="trace"></div><div class="tgame" hidden><h4>Ora tocca a te</h4>
      <div class="scroll"><table class="rtable"><tr><th></th><th>Vettore <code>char gioco[] = "dama";</code></th><th>Puntatore <code>const char *msg = "sole";</code></th></tr>
      <tr><td>Cambiare un char</td><td><code>gioco[0] = 'l';</code> sì</td><td><code>msg[0] = 'S';</code> no</td></tr>
      <tr><td>Cambiare tutto</td><td><code>gioco = "lago";</code> no</td><td><code>msg = "luna";</code> sì</td></tr></table></div>
      <p>Per un vettore di int vale lo stesso: gli elementi si cambiano, il vettore intero no. Ora un altro programma: le righe da 6 a 11 sono sei prove diverse, da scrivere <b>una alla volta</b> dopo le prime quattro. Clicca le righe con il bordo e leggi cosa c'è a sinistra e a destra dell'uguale. Poi la verifica.</p><div class="tg"></div></div>`;
    const show = () => { G.querySelector('.tgame').hidden = false; };
    LI.codeTrace(G.querySelector('.trace'), { code: CODE, runs: [{ label: 'Avvia', steps: STEPS }], wide: true, mem, onEnd: show });
    if (LI.hasStar('p7-mod')) show();
    LI.exploreCheck(G.querySelector('.tg'), {
      svg: LI.codeTrace.pic(PROG, 'Il programma della verifica'), parts: PARTS, checks: CHECKS, star: 'p7-mod', bar: false, wide: true,
      start: '<p style="margin:0">Comincia dalla riga 6.</p>',
      show: k => H(PARTS[k].name, `<p style="margin:0">${WHAT[k]}</p>`),
      done: '<p><b>Sai cosa si può cambiare.</b> Sotto trovi la prova sulla macchina vera. Hai finito il percorso: il prossimo è «Funzioni e memoria».</p>' });
  },
});
})(typeof window !== 'undefined' ? window : globalThis);
