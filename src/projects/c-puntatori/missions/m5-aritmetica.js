/* Missione 5 di «Puntatori, vettori e stringhe»: spostarsi con un puntatore (dispensa: Aritmetica puntatori,
   Relazione tra array e puntatori, Differenza tra puntatori).
   Metafora dichiarata, una sola: p + 1 è come fare un passo lungo la fila di armadietti; il passo è lungo
   un armadietto (un elemento), non un centimetro (un byte).
   1. Un programma da seguire con «Avanti» (t[3], p = t, p + 1, *(t + 2), p[1], p - t); poi la verifica su un
      vettore di double (prezzi), cliccando le scatole -> stella p5-arit
   Poi la prova sulla macchina vera con /lab/7_array/4_array.c e /lab/6_pointers (7, 8, 4_pointers.c). */
(function (root) {
const LI = root.LI;
const H = (t, b) => `<h3 style="margin-top:0">${t}</h3>${b}`;
const C = s => LI.esc(s);

/* ---- Il programma da seguire ---- */
const CODE = ['int t[3] = {10, 20, 30};', 'int *p = t;', 'printf("%d\\n", *p);', 'p = p + 1;', 'printf("%d\\n", *p);', 'printf("%d\\n", *(t + 2));', 'printf("%d\\n", p[1]);', 'printf("%ld\\n", p - t);'].map(C);
const T3 = ['t[0]', 't[1]', 't[2]'];
const MEM = [{ a: '0x1000', n: 't[0]' }, { a: '0x1004', n: 't[1]' }, { a: '0x1008', n: 't[2]' }, { a: '0x1010', n: 'p', ptr: 1 }];
const STEPS = LI.codeTrace.record((s, v, print) => {
  [10, 20, 30].forEach((x, i) => { v[T3[i]] = x; });
  s(0, 'Un vettore di 3 int. Ogni int occupa 4 byte: gli elementi cominciano da <code>0x1000</code>, <code>0x1004</code>, <code>0x1008</code>.', T3);
  v.p = '0x1000'; s(1, '<code>int *p = t;</code> Il nome del vettore, usato in un calcolo, diventa <b>l\'indirizzo del primo elemento</b>: è come scrivere <code>&amp;t[0]</code>. p punta a t[0].', 'p');
  print('10\n'); s(2, '<code>*p</code> è t[0]: stampa 10.');
  v.p = '0x1004'; s(3, '<code>p + 1</code> non aggiunge 1 byte: aggiunge <b>un elemento</b>. p punta a int, e un int occupa 4 byte: <code>0x1000</code> + 4 = <code>0x1004</code>. Ora p punta a t[1].', 'p');
  print('20\n'); s(4, '<code>*p</code> ora è t[1]: stampa 20.');
  print('30\n'); s(5, '<code>t + 2</code>: due elementi dopo il primo, <code>0x1000</code> + 2 × 4 = <code>0x1008</code>. Con <code>*</code> davanti legge t[2]: 30. Quindi <code>*(t + 2)</code> e <code>t[2]</code> sono la stessa cosa.');
  print('30\n'); s(6, '<code>p[1]</code>: le quadre funzionano anche con un puntatore. p punta a t[1]; un elemento più in là c\'è t[2]: 30. <code>p[1]</code> e <code>*(p + 1)</code> sono la stessa cosa.');
  print('1\n'); s(7, '<code>p - t</code>: quanti <b>elementi</b> ci sono tra i due indirizzi. <code>0x1004</code> - <code>0x1000</code> = 4 byte, cioè 1 elemento: stampa 1. <code>%ld</code> è il segnaposto per un <code>long</code>, il tipo di questo risultato.');
});

/* ---- La verifica: un vettore di double ---- */
const VALS = ['1.5', '2.0', '0.8', '3.2'], ADDR = ['0x5000', '0x5008', '0x5010', '0x5018', '0x5020'];
const CELLS = [...VALS.map((x, i) => ({ a: ADDR[i], n: 'prezzi', v: x, id: 'd' + i })), { a: ADDR[4], n: '(altro)', v: '?', out: 1, id: 'd4' }];
const PARTS = Object.fromEntries(CELLS.map((c, i) => [c.id, { name: i < 4 ? `la scatola ${i + 1}` : 'la scatola dopo' }]));
const WHAT = Object.fromEntries(CELLS.map((c, i) => [c.id, i < 4 ? `Un elemento di <code>prezzi</code>: un double che vale ${c.v}. Un double occupa 8 byte: questo comincia da <code>${c.a}</code>.` : 'Questa scatola viene subito dopo prezzi, ma <b>non è sua</b>.']));
const OUT = 'Questa scatola è fuori da prezzi.';
const CHECKS = [
 { q: 'Il programma è <code>double prezzi[4];</code> e <code>double *pd = prezzi;</code>. <b>Clicca dove punta <code>pd + 1</code>.</b>', a: ['d1'],
   why: { d0: 'Qui punta pd. <code>pd + 1</code> è un elemento più avanti.', d2: 'Questo è <code>pd + 2</code>. +1 è un elemento solo: 8 byte, perché pd punta a double.', d3: 'Questo è <code>pd + 3</code>: troppo avanti.', d4: OUT },
   ex: 'Un altro esempio: in una fila di case con i numeri di 8 in 8 (0, 8, 16…), «la casa dopo» è la 8, non la 1.',
   ok: 'Giusto: <code>0x5000</code> + 8 = <code>0x5008</code>. pd + 1 punta a prezzi[1].' },
 { q: '<b>Clicca la scatola che legge <code>*(prezzi + 3)</code>.</b>', a: ['d3'],
   why: { d0: 'Questo è <code>*prezzi</code>, cioè prezzi[0].', d1: 'Questo è <code>*(prezzi + 1)</code>.', d2: 'Questo è <code>*(prezzi + 2)</code>.', d4: 'Questo sarebbe <code>*(prezzi + 4)</code>: fuori dal vettore.' },
   ex: 'Un altro esempio: «tre fermate dopo la prima» sulla metro. Non conti la fermata dove sei: parti da 0.',
   ok: 'Giusto: <code>*(prezzi + 3)</code> è <code>prezzi[3]</code>, l\'ultimo.' },
 { q: 'Ora il programma fa <code>char *pc = (char *)prezzi;</code>: stesso indirizzo, <code>0x5000</code>, ma è un puntatore a <b>char</b>. <b>Clicca la scatola che comincia da <code>pc + 8</code>.</b>', a: ['d1'],
   why: { d0: 'pc + 8 si sposta di 8 char. Un char è 1 byte: 8 byte più avanti di <code>0x5000</code>.', d2: 'Questo sarebbe <code>pd + 2</code>. Con un <code>char *</code> ogni passo è lungo 1 byte, non 8.', d3: 'Troppo avanti: 8 byte bastano per arrivare alla scatola dopo la prima.', d4: OUT },
   ex: 'Un altro esempio: 8 passi da formica e 8 passi da gigante non ti portano allo stesso posto. Il tipo del puntatore dice quanto è lungo il passo.',
   ok: 'Giusto: <code>0x5000</code> + 8 × 1 = <code>0x5008</code>, dove comincia prezzi[1]. Il tipo del puntatore decide di quanti byte ci si sposta.' },
 { q: 'Il ciclo è <code>for (pd = prezzi; pd &lt; prezzi + 4; pd++)</code>. <b>Clicca l\'ultima scatola che il ciclo legge.</b>', a: ['d3'],
   why: { d4: 'Quando pd arriva qui, <code>pd &lt; prezzi + 4</code> è falso: pd <b>è</b> prezzi + 4. Il ciclo finisce senza leggere questa scatola.', d0: 'Dopo questa il ciclo va avanti: <code>pd++</code> si sposta di un elemento.', d1: 'Dopo questa il ciclo va ancora avanti.', d2: 'Dopo questa c\'è ancora un giro.' },
   ex: 'Un altro esempio: «cammina finché sei prima del cancello». Quando arrivi al cancello ti fermi: non ci passi attraverso.',
   ok: 'Giusto: l\'ultima è prezzi[3]. <code>prezzi + 4</code> è l\'indirizzo subito dopo la fine: serve per fermarsi, non si legge.' }];

LI.mission('c-puntatori', {
  id: 'm5', num: 5, nav: 'p + 1', title: 'Spostarsi con un puntatore',
  desc: 'L\'aritmetica dei puntatori: p + 1 è l\'elemento dopo. Il nome di un vettore e l\'indirizzo del primo elemento.',
  html: String.raw`
 <h1>Missione 5 · Spostarsi con un puntatore</h1>
 <div class="goals"><h3>Cosa imparerai</h3><ul>
  <li>Cosa vuol dire <code>p + 1</code>: l'indirizzo dell'<b>elemento</b> dopo, non del byte dopo.</li>
  <li>Che il nome di un vettore, in un calcolo, diventa l'indirizzo del primo elemento.</li>
  <li>Che <code>t[i]</code> e <code>*(t + i)</code> sono la stessa cosa.</li></ul></div>

 <p>Con un puntatore puoi fare <code>+</code> e <code>-</code>: la dispensa lo chiama <b>aritmetica dei puntatori</b>. Serve per muoversi in un vettore. <b>È come camminare lungo la fila di armadietti</b>: ogni passo è lungo un armadietto intero. Quanti byte è lungo il passo lo dice il tipo del puntatore: 4 per un <code>int *</code>, 1 per un <code>char *</code>. Segui il programma con «Avanti».</p>
 <div id="g-p5a"></div>

 <div class="card lock" data-until="p5-arit"><p style="margin:0">La parte successiva si apre quando finisci <b>Passo dopo passo</b>, qui sopra.</p></div>
 <div data-after="p5-arit">
  <div class="card"><h3 style="margin-top:0">Prova sulla macchina vera</h3>
   <p>In laboratorio ci sono <code>/lab/7_array/4_array.c</code> e, in <code>/lab/6_pointers</code>, <code>7_pointers.c</code>, <code>8_pointers.c</code> e <code>4_pointers.c</code>.</p>
   <ol><li><code>4_array.c</code> stampa gli indirizzi degli elementi. Di quanto cresce l'indirizzo da un elemento all'altro? Poi cambia <code>int</code> in <code>char</code> nella dichiarazione: di quanto cresce adesso?</li>
    <li><code>7_pointers.c</code> scorre lo stesso vettore in quattro modi. Trovali, e prevedi cosa stampa.</li>
    <li><code>8_pointers.c</code>: la prima riga stampa <code>q - p</code>, la seconda la differenza tra gli indirizzi trasformati in <code>long</code>. Perché due numeri diversi?</li>
    <li><code>4_pointers.c</code> legge i 4 byte di un int con un <code>char *</code>. L'int vale <code>0x01020304</code>: in che ordine escono 1, 2, 3 e 4?</li></ol>
   <details><summary>Se ti blocchi</summary><p>In <code>4_array.c</code> gli indirizzi crescono di 4 (in esadecimale le ultime cifre fanno 0, 4, 8, c, 10); con <code>char</code> crescono di 1. <code>7_pointers.c</code> stampa 300 quattro volte, con <code>a[i]</code>, <code>*p</code> e <code>p++</code>, <code>*(a + i)</code>, <code>p[i]</code>. In <code>8_pointers.c</code> <code>q - p</code> conta gli elementi (1); con <code>(long)</code> gli indirizzi diventano numeri normali e la differenza è in byte (4). Le ultime righe di quel file confrontano variabili che non sono in un vettore: il risultato dipende da dove il computer le ha messe. <code>4_pointers.c</code> stampa 4, 3, 2, 1: nella prima cella c'è il byte più piccolo. È il <i>little endian</i>, nella <a href="?progetto=c-dati#m1">Missione 1 di Dati e operatori</a>.</p></details></div>

  <details class="deep"><summary>Approfondimenti</summary><div>
   <h4>Dalla dispensa</h4>
   <blockquote>«L'aritmetica dei puntatori ci permette di spostarci, usando l'operatore +, nelle celle di memoria adiacenti a quella puntata dal puntatore.»
    <cite>2cornot2c, <a href="https://github.com/TheBitPoets/2cornot2c#aritmetica-puntatori">Aritmetica puntatori</a></cite></blockquote>
   <h4>Solo dentro un vettore</h4>
   <p><code>p + 1</code> ha senso solo se p punta dentro un vettore: gli elementi sono uno dopo l'altro di sicuro. Due variabili scritte una dopo l'altra, invece, il computer le può mettere dove vuole: con <code>&amp;a + 1</code> non arrivi per forza alla variabile dopo. Si può calcolare l'indirizzo subito dopo l'ultimo elemento (serve per fermarsi, come nella verifica), ma non leggerlo.</p>
   <h4>Più e meno</h4>
   <p>Si può fare <code>p + 3</code>, <code>p - 1</code>, <code>p++</code>, <code>p--</code>, e la differenza tra due puntatori nello stesso vettore. Non si possono sommare due puntatori: <code>p + q</code> non vuol dire niente, come sommare due indirizzi di casa.</p>
   <h4>Per chi conosce le griglie</h4>
   <p>Su una griglia di passo h, il punto k è x<sub>0</sub> + k·h. Qui x<sub>0</sub> è l'indirizzo del primo elemento, h è la grandezza di un elemento (<code>sizeof</code>), k è l'indice. Il compilatore fa la moltiplicazione per h al posto tuo: per questo devi dire il tipo del puntatore.</p></div></details>

  <div class="remember"><h3>Ricorda</h3><ul>
   <li><code>p + 1</code> = l'elemento dopo. Si sposta di <code>sizeof</code> del tipo: 4 byte per un int, 8 per un double, 1 per un char.</li>
   <li>Il nome del vettore in un calcolo è l'indirizzo del primo elemento: <code>p = t;</code> è come <code>p = &amp;t[0];</code>.</li>
   <li><code>t[i]</code> = <code>*(t + i)</code>. Anche con un puntatore: <code>p[i]</code> = <code>*(p + i)</code>.</li>
   <li><code>q - p</code> = quanti elementi ci sono tra due puntatori dello stesso vettore.</li></ul></div>
 </div>
`,
  init() {
    const { $, gameBox } = LI;
    $('#g-p5a').innerHTML = gameBox('p5-arit', 'm5', 'Passo dopo passo', 'Premi «Avanti» fino alla fine. Poi la verifica su un altro vettore.');
    const G = $('#g-p5a .gb');
    G.innerHTML = '<div class="trace"></div><div class="tgame" hidden><h4>Ora tocca a te</h4><p>Un vettore di <code>double</code>, <code>prezzi</code>: ogni elemento occupa 8 byte. Clicca ogni scatola e leggi dove comincia. Poi la verifica.</p><div class="tg"></div></div>';
    const show = () => { G.querySelector('.tgame').hidden = false; };
    LI.codeTrace(G.querySelector('.trace'), { code: CODE, runs: [{ label: 'Avvia', steps: STEPS }], wide: true, mem: (v, hi) => LI.memBoxes(LI.memBoxes.of(MEM, v, hi)), onEnd: show });
    if (LI.hasStar('p5-arit')) show();
    LI.exploreCheck(G.querySelector('.tg'), {
      svg: LI.memBoxes(CELLS, 'La memoria del vettore prezzi'), parts: PARTS, checks: CHECKS, star: 'p5-arit', bar: false, wide: true,
      start: '<p style="margin:0">Comincia dalla prima scatola a sinistra.</p>',
      show: k => H(PARTS[k].name, `<p style="margin:0">${WHAT[k]}</p>`),
      done: '<p><b>Sai spostarti con un puntatore.</b> Sotto trovi la prova sulla macchina vera.</p>' });
  },
});
})(typeof window !== 'undefined' ? window : globalThis);
