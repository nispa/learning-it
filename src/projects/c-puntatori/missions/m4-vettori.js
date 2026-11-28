/* Missione 4 di «Puntatori, vettori e stringhe»: i vettori (dispensa: Vettori, Inizializzare un vettore,
   Dimensione vettore (sizeof)).
   Metafora dichiarata, una sola: un vettore è come una fila di armadietti uguali, numerati da 0.
   1. Un programma da seguire con «Avanti», in tre avvii ({2, 0, 3, 1}, {0}, quadre vuote); poi la verifica
      su un altro vettore (posti), cliccando le scatole; in verifica restano solo il primo indirizzo -> stella p4-vet
   Poi la prova sulla macchina vera con /lab/7_array (0, 1, 2, 3, 5_array.c). */
(function (root) {
const LI = root.LI;
const H = (t, b) => `<h3 style="margin-top:0">${t}</h3>${b}`;
const C = s => LI.esc(s);

/* ---- Il programma da seguire, in tre avvii ---- */
const CODE = first => [first, 'gol[1] = 5;', 'for (int i = 0; i < 4; i++)', '    printf("%d ", gol[i]);'].map(C);
const G4 = [0, 1, 2, 3].map(i => `gol[${i}]`);
const MEM = [...G4.map((n, i) => ({ a: '0x10' + ['00', '04', '08', '0C'][i], n })), { a: '0x1010', n: 'i' }];
const run = (vals, intro) => LI.codeTrace.record((s, v, print) => {
  vals.forEach((x, i) => { v[G4[i]] = x; });
  s(0, intro, G4);
  v['gol[1]'] = 5; s(1, '<code>gol[1]</code> è il <b>secondo</b> elemento: gli indici partono da 0. Ora vale 5.', 'gol[1]');
  for (v.i = 0; ; v.i++) {
    const ok = v.i < 4;
    s(2, `i vale ${v.i}: ${v.i} &lt; 4 è ${ok ? 'vero.' : '<b>falso</b>. Il ciclo finisce: <code>gol[4]</code> non esiste, e il ciclo non ci arriva.'}`, 'i');
    if (!ok) break;
    print(`${v[G4[v.i]]} `); s(3, `<code>gol[i]</code> con i = ${v.i} è <code>gol[${v.i}]</code>: stampa ${v[G4[v.i]]}.`);
  }
});
const RUNS = [
  { label: 'Con i valori', code: CODE('int gol[4] = {2, 0, 3, 1};'), steps: run([2, 0, 3, 1], '<code>int gol[4]</code> crea un <b>vettore</b> di 4 int, uno dopo l\'altro. Le graffe danno i valori in ordine: 2, 0, 3, 1. Ogni int occupa 4 celle, quindi gli indirizzi vanno di 4 in 4.') },
  { label: 'Con {0}', code: CODE('int gol[4] = {0};'), steps: run([0, 0, 0, 0], '<code>{0}</code> dà 0 al primo elemento. Gli elementi che nelle graffe non hanno un valore diventano 0 anche loro: quindi sono tutti 0.') },
  { label: 'Quadre vuote', code: CODE('int gol[] = {2, 0, 3, 1};'), steps: run([2, 0, 3, 1], 'Le quadre sono vuote: il computer conta i valori nelle graffe (4) e fa un vettore di 4 elementi.') }];

/* ---- La verifica: un altro vettore ---- */
const VALS = [7, 7, 9, 2, 4], ADDR = ['0x3000', '0x3004', '0x3008', '0x300C', '0x3010', '0x3014'];
const CELLS = [...VALS.map((x, i) => ({ a: ADDR[i], n: 'posti', v: String(x), id: 'e' + i })), { a: ADDR[5], n: '(altro)', v: '?', out: 1, id: 'e5' }];
const PARTS = Object.fromEntries(CELLS.map((c, i) => [c.id, { name: i < 5 ? `la scatola ${i + 1}` : 'la scatola dopo' }]));
const WHAT = Object.fromEntries(CELLS.map((c, i) => [c.id, i < 5 ? `Un elemento di <code>posti</code>. Vale ${c.v}. Comincia dall'indirizzo <code>${c.a}</code>.` : 'Questa scatola viene subito dopo posti, ma <b>non è sua</b>: è di un\'altra variabile, o di nessuno.']));
const no = (i, t) => (i === 5 ? 'Questa scatola non è di posti.' : t);
const CHECKS = [
 { q: 'Il programma è <code>int posti[5] = {7, 7, 9, 2, 4};</code>. <b>Clicca <code>posti[0]</code>.</b>', a: ['e0'],
   why: { e1: 'Questo è il secondo elemento: gli indici partono da 0, quindi è posti[1].', e2: 'Questo è il terzo: posti[2].', e3: 'Questo è il quarto: posti[3].', e4: 'Questo è l\'ultimo: posti[4].', e5: no(5) },
   ex: 'Un altro esempio: in molti ascensori il piano terra è lo 0. Il primo piano che trovi è lo 0, non l\'1.',
   ok: 'Giusto: <code>posti[0]</code> è il primo elemento.' },
 { q: '<b>Clicca l\'ultimo elemento</b> di posti.', a: ['e4'],
   why: { e0: 'Questo è il primo.', e1: 'Dopo questo ce ne sono altri tre.', e2: 'Dopo questo ce ne sono altri due.', e3: 'Dopo questo ce n\'è ancora uno.', e5: 'Questa scatola è dopo la fine: posti ha 5 elementi, da posti[0] a posti[4].' },
   ex: 'Un altro esempio: 5 armadietti numerati da 0. Conti 0, 1, 2, 3, 4: l\'ultimo è il 4, anche se gli armadietti sono 5.',
   ok: 'Giusto: l\'ultimo è <code>posti[4]</code>. Con 5 elementi, l\'indice più grande è 5 - 1 = 4.' },
 { q: 'Il programma fa <code>posti[5] = 1;</code>. <b>Clicca dove andrebbe a scrivere.</b>', a: ['e5'],
   why: { e4: 'Questo è posti[4]. posti[5] è uno più in là.', e0: 'Il computer non ricomincia da capo: va avanti, oltre la fine.', e1: 'Conta da posti[0]: questo è posti[1].', e2: 'Conta da posti[0]: questo è posti[2].', e3: 'Conta da posti[0]: questo è posti[3].' },
   ex: 'Un altro esempio: in una fila di 5 sedie, la «sesta sedia» non c\'è. Se ti siedi lì, finisci sulla sedia di qualcun altro.',
   ok: 'Giusto: <b>fuori dal vettore</b>. Il C non controlla, e scrive nella memoria di qualcos\'altro. È un comportamento indefinito: non farlo mai.' },
 { q: 'Nella verifica vedi solo il primo indirizzo, <code>0x3000</code>. Un int occupa 4 byte. <b>Clicca l\'elemento che comincia da <code>0x3008</code>.</b>', a: ['e2'],
   why: { e0: 'Questo comincia da 0x3000.', e1: 'Questo comincia da 0x3000 + 4 = 0x3004.', e3: 'Questo comincia da 0x300C: 0x3000 più 4, più 4, più 4. Troppo avanti.', e4: 'Questo comincia da 0x3010: troppo avanti.', e5: no(5) },
   ex: 'Un altro esempio: le case di una via numerate di 4 in 4: 0, 4, 8, 12. La casa numero 8 è la terza.',
   ok: 'Giusto: 0x3000, 0x3004, 0x3008. È <code>posti[2]</code>, il terzo.' }];

LI.mission('c-puntatori', {
  id: 'm4', num: 4, nav: 'Vettori', title: 'Vettori: tanti valori in fila',
  desc: 'Un vettore (array): tanti valori dello stesso tipo, uno dopo l\'altro, scelti con un indice che parte da 0.',
  html: String.raw`
 <h1>Missione 4 · Vettori: tanti valori in fila</h1>
 <div class="goals"><h3>Cosa imparerai</h3><ul>
  <li>Cos'è un <b>vettore</b> (in inglese <i>array</i>): tanti valori dello stesso tipo, in fila nella memoria.</li>
  <li>Come si sceglie un elemento con l'<b>indice</b>: <code>gol[0]</code> è il primo.</li>
  <li>Come si danno i valori a un vettore, e perché non si va mai oltre l'ultimo elemento.</li></ul></div>

 <p>Un vettore è <b>come una fila di armadietti uguali</b>, numerati da 0. Si scrive così:</p>
 <div class="code"><div class="ln"><span class="tx">tipo nome[quanti];       per esempio:   int gol[4];</span></div></div>
 <p><code>int gol[4];</code> crea 4 int, uno dopo l'altro, con un nome solo: <code>gol</code>. Ognuno si chiama <b>elemento</b>. Per sceglierne uno scrivi il suo numero tra quadre, l'<b>indice</b>: <code>gol[0]</code>, <code>gol[1]</code>, <code>gol[2]</code>, <code>gol[3]</code>. Segui il programma con «Avanti», in tutti e tre gli avvii.</p>
 <div id="g-p4a"></div>

 <div class="card lock" data-until="p4-vet"><p style="margin:0">La parte successiva si apre quando finisci <b>Gli armadietti</b>, qui sopra.</p></div>
 <div data-after="p4-vet">
  <div class="card"><h3 style="margin-top:0">Quanti elementi ha un vettore?</h3>
   <p><code>sizeof</code> (lo hai visto in <a href="?progetto=c-dati#m6">Dati e operatori</a>) con il nome di un vettore dà i byte di <b>tutto</b> il vettore. Diviso i byte di un elemento, dà quanti elementi ci sono:</p>
   <div class="code"><div class="ln"><span class="tx">int gol[4];
sizeof(gol)                    16 byte (4 elementi da 4 byte)
sizeof(gol[0])                 4 byte
sizeof(gol) / sizeof(gol[0])   4 elementi</span></div></div></div>

  <div class="card"><h3 style="margin-top:0">Prova sulla macchina vera</h3>
   <p>In laboratorio, nella cartella <code>/lab/7_array</code>, ci sono <code>0_array.c</code>, <code>1_array.c</code>, <code>2_array.c</code>, <code>3_array.c</code> e <code>5_array.c</code>.</p>
   <ol><li>Leggi i primi tre con vim: cosa stampano? Compilali in <code>bin</code> e controlla.</li>
    <li>In <code>2_array.c</code> metti <code>{7}</code> al posto di <code>{0}</code>. Prima di provare, scrivi cosa ti aspetti.</li>
    <li><code>3_array.c</code> usa <code>#define N 5</code>. Vuoi un vettore di 8 elementi: quali righe devi cambiare?</li>
    <li>In <code>5_array.c</code> prevedi i tre numeri che stampa. Poi metti 10 al posto di 100 e prova di nuovo.</li></ol>
   <details><summary>Se ti blocchi</summary><p><code>0_array.c</code> e <code>1_array.c</code> stampano <code>1 2 3 4 5</code>; <code>2_array.c</code> stampa <code>0 0 0 0 0</code>. Con <code>{7}</code> stampa <code>7 0 0 0 0</code>, non 7 7 7 7 7: le graffe danno 7 solo al primo, gli altri diventano 0. In <code>3_array.c</code> basta cambiare la riga del <code>#define</code>: N è usato sia nella dichiarazione sia nel ciclo. <code>5_array.c</code> stampa 400, 4 e 100; con 10 stampa 40, 4 e 10.</p></details></div>

  <details class="cpp"><summary>E in C++?</summary><div>
   <p>I vettori del C funzionano uguali anche in C++. Di solito però in C++ si usano <code>std::array</code> e <code>std::vector</code>, che sanno quanti elementi hanno e possono controllare l'indice. Vedi il percorso <a href="?progetto=cpp-base#home">Dal C al C++</a>.</p></div></details>

  <details class="deep"><summary>Approfondimenti</summary><div>
   <h4>Dalla dispensa</h4>
   <blockquote>«Il primo elemento di un vettore ha indice zero»
    <cite>2cornot2c, <a href="https://github.com/TheBitPoets/2cornot2c#vettori">Vettori</a></cite></blockquote>
   <blockquote>«Se si accede oltre il limite massimo il comportamento del programma è indefinito»
    <cite>2cornot2c, <a href="https://github.com/TheBitPoets/2cornot2c#vettori">Vettori</a></cite></blockquote>
   <h4>Perché si parte da 0</h4>
   <p>L'indice dice di quanti elementi spostarti dal primo: <code>gol[0]</code> è il primo (zero passi), <code>gol[3]</code> è tre passi più avanti. Lo vedi con gli indirizzi nella <a href="#m5">Missione 5</a>.</p>
   <h4>La grandezza è una costante</h4>
   <p>Il numero tra quadre nella dichiarazione è una <b>costante</b>, come 4 o <code>N</code> di un <code>#define</code>. Per questo si usa spesso <code>#define</code>: se cambi la grandezza, la cambi in un posto solo. Un vettore non può crescere mentre il programma gira: per questo c'è la memoria dinamica, nel percorso «Funzioni e memoria».</p>
   <h4>Per chi conosce i vettori della matematica</h4>
   <p>In matematica v = (v<sub>1</sub>, …, v<sub>n</sub>) parte da 1. In C si parte da 0: <code>v[0]</code> è v<sub>1</sub> e <code>v[n-1]</code> è v<sub>n</sub>. E <code>v[n]</code> non esiste.</p></div></details>

  <div class="remember"><h3>Ricorda</h3><ul>
   <li><code>int gol[4];</code> = 4 int in fila, con un nome solo. Tutti dello stesso tipo.</li>
   <li>Gli indici vanno da <b>0</b> a <b>N - 1</b>. <code>gol[4]</code> è fuori: non scriverci mai.</li>
   <li><code>{2, 0, 3, 1}</code> dà i valori in ordine; quelli che mancano diventano 0. <code>int gol[] = {…}</code> conta da solo.</li>
   <li>Quanti elementi: <code>sizeof(v) / sizeof(v[0])</code>.</li></ul></div>
 </div>
`,
  init() {
    const { $, gameBox } = LI;
    $('#g-p4a').innerHTML = gameBox('p4-vet', 'm4', 'Gli armadietti', 'Premi «Avanti» fino alla fine, con tutti e tre gli avvii. Poi la verifica su un altro vettore.');
    const G = $('#g-p4a .gb');
    G.innerHTML = '<div class="trace"></div><div class="tgame" hidden><h4>Ora tocca a te</h4><p>Un altro vettore, <code>posti</code>, nella sua memoria. Clicca ogni scatola e leggi cos\'è. Poi la verifica.</p><div class="tg"></div></div>';
    const ended = new Set(), show = () => { G.querySelector('.tgame').hidden = false; };
    LI.codeTrace(G.querySelector('.trace'), { code: RUNS[0].code, runs: RUNS, wide: true, mem: (v, hi) => LI.memBoxes(LI.memBoxes.of(MEM, v, hi)),
      onEnd: ri => { ended.add(ri); if (ended.size === RUNS.length) show(); } });
    if (LI.hasStar('p4-vet')) show();
    const tg = G.querySelector('.tg');
    LI.exploreCheck(tg, {
      svg: LI.memBoxes(CELLS, 'La memoria del vettore posti'), parts: PARTS, checks: CHECKS, star: 'p4-vet', bar: false, wide: true,
      start: '<p style="margin:0">Comincia dalla prima scatola a sinistra.</p>',
      show: k => H(PARTS[k].name, `<p style="margin:0">${WHAT[k]}</p>`),
      onCheck: () => tg.classList.add('noaddr'),
      done: '<p><b>Sai usare un vettore.</b> Sotto trovi la prova sulla macchina vera.</p>' });
  },
});
})(typeof window !== 'undefined' ? window : globalThis);
