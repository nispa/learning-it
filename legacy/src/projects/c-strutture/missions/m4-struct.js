/* Missione 4 di «Matrici e strutture»: le strutture (dispensa: Le strutture; laboratorio 0_structs.c).
   Metafora dichiarata, una sola: una struct è come un modulo con delle caselle: il modulo vuoto è il tipo
   (struct punto), ogni modulo compilato è una variabile, ogni casella è un campo.
   1. Un programma da seguire con «Avanti» (struct punto a, a.x, pa = &a, pa->x); poi la verifica su struct libro,
      cliccando le righe -> stella h4-struct
   Poi la prova sulla macchina vera con /lab/11_structs/0_structs.c. */
(function (root) {
const LI = root.LI;
const C = s => LI.esc(s);
const { of } = LI.memBoxes;

/* ---- Il programma da seguire ---- */
const CODE = ['struct punto {', '    int x;', '    int y;', '};', 'struct punto a;', 'a.x = 3;', 'a.y = 4;', 'struct punto *pa = &a;', 'pa->x = 10;', 'printf("(%d, %d)\\n", a.x, pa->y);'].map(C);
const A = [{ a: '0x1000', n: 'a.x' }, { a: '0x1004', n: 'a.y' }], P = [{ a: '0x1008', n: 'pa', ptr: 1 }];
const mem = (v, hi) => LI.memBoxes.zones([
  ...(v['a.x'] === undefined ? [] : [{ t: '<code>a</code>: una <code>struct punto</code>, 8 byte', cells: of(A, v, hi) }]),
  { t: 'Il puntatore', cells: of(P, v, hi) }], 'La memoria: la struttura a e il puntatore pa');
const STEPS = LI.codeTrace.record((s, v, print) => {
  s(0, 'Queste quattro righe <b>non creano variabili</b>: descrivono un tipo nuovo, <code>struct punto</code>, fatto di due <b>campi</b>, x e y, tutti e due int. È il modulo vuoto. Il punto e virgola dopo la graffa è obbligatorio.');
  v['a.x'] = '???'; v['a.y'] = '???'; s(4, '<code>struct punto a;</code> crea una variabile di quel tipo: un modulo da compilare. Occupa 8 byte, i due campi uno dopo l\'altro. Il nome del tipo è <code>struct punto</code>, tutte e due le parole.', ['a.x', 'a.y']);
  v['a.x'] = 3; s(5, '<code>a.x</code>: il <b>punto</b> sceglie un campo della variabile. Scrive 3 nella casella x.', 'a.x');
  v['a.y'] = 4; s(6, 'E 4 nella casella y.', 'a.y');
  v.pa = '0x1000'; s(7, '<code>struct punto *pa = &amp;a;</code> un puntatore a struttura, con l\'indirizzo di a. L\'indirizzo di una struttura è quello del suo primo campo: la freccia va su a.x.', 'pa');
  v['a.x'] = 10; s(8, 'Con un puntatore il campo si sceglie con la <b>freccia</b> <code>-&gt;</code>: <code>pa-&gt;x</code> vuol dire «il campo x della struttura dove punta pa», cioè <code>(*pa).x</code>. Cambia a.x.', 'a.x');
  print('(10, 4)\n'); s(9, 'Stampa (10, 4): <code>a.x</code> e <code>pa-&gt;y</code> leggono la stessa struttura, una con il punto, una con la freccia.');
});

/* ---- La verifica: struct libro ---- */
const PROG = ['struct libro {', '    char titolo[20];', '    int pagine;', '    float prezzo;', '};', 'struct libro b;', 'struct libro *pb = &b;', '/* una di queste righe, da sola: */',
  ['s1', 'b.pagine = 120;'], ['s2', 'pb.prezzo = 9.5;'], ['s3', 'pb->pagine = 200;'], ['s4', 'b->prezzo = 12.0;'], ['s5', 'strcpy(b.titolo, "Dune");'], ['s6', 'b.titolo = "Dune";']];
const PARTS = { s1: { name: 'riga 9' }, s2: { name: 'riga 10' }, s3: { name: 'riga 11' }, s4: { name: 'riga 12' }, s5: { name: 'riga 13' }, s6: { name: 'riga 14' } };
const WHAT = {
 s1: 'A sinistra <code>b</code>, la variabile struttura, con il <b>punto</b>.', s2: 'A sinistra <code>pb</code>, il puntatore, con il <b>punto</b>.',
 s3: 'A sinistra <code>pb</code>, il puntatore, con la <b>freccia</b>.', s4: 'A sinistra <code>b</code>, la variabile struttura, con la <b>freccia</b>.',
 s5: '<code>strcpy</code> copia «Dune» nel campo titolo di b.', s6: 'Prova a mettere «Dune» nel campo titolo con l\'uguale.' };
const OK1 = 'Questa riga è giusta.';
const CHECKS = [
 { q: 'Una riga usa il <b>punto</b> con un <b>puntatore</b>: il compilatore la rifiuta. <b>Clicca quella riga.</b>', a: ['s2'],
   why: { s1: 'Qui il punto è con b, una variabile struttura: va bene.', s3: 'Qui c\'è la freccia con un puntatore: va bene.', s4: 'Anche questa è sbagliata, ma al contrario: freccia con una variabile.', s5: OK1, s6: 'Anche questa è sbagliata, ma per un altro motivo: il titolo è un vettore.' },
   ex: 'Un altro esempio: per aprire una porta usi la maniglia; per aprirla da lontano usi il telecomando. Non premi la maniglia come un telecomando.',
   ok: 'Giusto: <code>pb</code> è un puntatore, si scrive <code>pb-&gt;prezzo = 9.5;</code>.' },
 { q: '<b>Clicca l\'altra riga sbagliata con il punto e la freccia.</b>', a: ['s4'],
   why: { s1: 'Punto con una variabile struttura: va bene.', s2: 'Questa l\'hai già trovata: punto con un puntatore. Cerca il contrario.', s3: 'Freccia con un puntatore: va bene.', s5: OK1, s6: 'Questa è sbagliata, ma non per il punto o la freccia.' },
   ex: 'Un altro esempio: il telecomando serve quando non hai la porta in mano. Se ce l\'hai in mano, usi la maniglia.',
   ok: 'Giusto: <code>b</code> è una struttura, non un puntatore: si scrive <code>b.prezzo = 12.0;</code>.' },
 { q: 'Il campo titolo è un vettore di char. <b>Clicca la riga che il compilatore rifiuta per questo.</b>', a: ['s6'],
   why: { s5: '<code>strcpy</code> copia i char uno per uno nel vettore: si può (c\'è posto, 20 char).', s1: OK1, s2: 'Questa è sbagliata per il punto con un puntatore.', s3: OK1, s4: 'Questa è sbagliata per la freccia con una variabile.' },
   ex: 'Un altro esempio: per cambiare il testo di una lavagna lo riscrivi lettera per lettera; non puoi dire «ora questa lavagna è quella dell\'altra aula».',
   ok: 'Giusto: un vettore non si riassegna, nemmeno dentro una struttura (<a href="?progetto=c-puntatori#m7">Puntatori, Missione 7</a>). Si copia con <code>strcpy</code>.' },
 { q: 'Ultima: il programma fa la riga 9 e poi la riga 11. <b>Clicca la riga che decide il valore finale di <code>b.pagine</code>.</b>', a: ['s3'],
   why: { s1: 'Questa mette 120, ma dopo la riga 11 cambia lo stesso campo: pb punta a b.', s2: 'Questa parla di prezzo.', s4: 'Questa parla di prezzo.', s5: 'Questa parla di titolo.', s6: 'Questa parla di titolo.' },
   ex: 'Un altro esempio: scrivi un numero su un modulo, poi qualcuno lo corregge con la sua penna. Vale l\'ultimo scritto.',
   ok: 'Giusto: <code>pb-&gt;pagine = 200;</code> scrive nella struttura b, perché pb punta a b. Alla fine b.pagine vale 200.' }];

LI.traceMission('c-strutture', {
  id: 'm4', num: 4, nav: 'struct', title: 'Strutture: dati fatti di più parti',
  desc: 'Una struct raggruppa campi anche di tipo diverso. Il punto sceglie un campo; con un puntatore, la freccia ->.',
  goals: String.raw`
  <li>Cos'è una <b>struttura</b> (<code>struct</code>): un tipo nuovo fatto di più <b>campi</b>, anche di tipo diverso.</li>
  <li>Come si sceglie un campo: con il <b>punto</b>, <code>a.x</code>.</li>
  <li>Come si sceglie un campo attraverso un puntatore: con la <b>freccia</b>, <code>pa-&gt;x</code>.</li>`,
  intro: String.raw`<p>Un vettore tiene tanti valori dello stesso tipo. A volte servono valori di tipo diverso che stanno insieme: per un libro il titolo, le pagine, il prezzo. Per questo c'è la <b>struttura</b>. <b>È come un modulo con delle caselle</b>: prima descrivi il modulo vuoto (il tipo), poi compili tanti moduli (le variabili). Ogni casella è un <b>campo</b>. Segui il programma con «Avanti».</p>`,
  game: { star: 'h4-struct', title: 'Il modulo', howto: 'Premi «Avanti» fino alla fine. Poi la verifica su un\'altra struttura.' },
  trace: { code: CODE, runs: [{ label: 'Avvia', steps: STEPS }], mem },
  check: {
    intro: '<p>Un\'altra struttura, <code>struct libro</code>, con una variabile <code>b</code> e un puntatore <code>pb</code>. Le righe da 9 a 14 sono sei prove diverse, da scrivere una alla volta. Clicca le righe con il bordo e leggi cosa fanno. Poi la verifica.</p>',
    svg: LI.codeTrace.pic(PROG, 'Il programma della verifica'), parts: PARTS, checks: CHECKS, what: WHAT,
    start: '<p style="margin:0">Comincia dalla riga 9.</p>',
    done: '<p><b>Sai usare una struttura.</b> Sotto trovi la prova sulla macchina vera.</p>' },
  prova: {
    intro: String.raw`<p>In laboratorio, nella cartella <code>/lab/11_structs</code>, c'è <code>0_structs.c</code>.</p>`,
    steps: String.raw`<li>Leggilo con vim: trova il tipo, la variabile e il puntatore. Prevedi le due righe che stampa, poi compila e prova.</li>
    <li>Aggiungi alla struttura un campo <code>int z;</code>, dagli un valore con il punto e stampalo con la freccia.</li>
    <li>Metti tra commenti la riga <code>ptr = &amp;i;</code>. Cosa succede quando avvii il programma? Perché?</li>`,
    help: String.raw`Il tipo è <code>struct punto_2d</code>, la variabile <code>i</code>, il puntatore <code>ptr</code>. Stampa <code>(0, 0)</code> e <code>(1, 1)</code>. Per il campo nuovo: <code>i.z = 5;</code> e <code>printf("%d\n", ptr-&gt;z);</code>. Senza <code>ptr = &amp;i;</code>, ptr resta NULL: <code>ptr-&gt;x</code> usa un puntatore nullo, e il programma si ferma con <i>Segmentation fault</i> (<a href="?progetto=c-puntatori#m3">Puntatori, Missione 3</a>).` },
  cpp: String.raw`<p>In C++ dopo <code>struct punto { … };</code> il tipo si può chiamare solo <code>punto</code>, senza scrivere <code>struct</code>. E una struttura può avere anche delle funzioni dentro: è il primo passo verso le <b>classi</b>. Vedi il percorso <a href="?progetto=cpp-base#home">Dal C al C++</a>.</p>`,
  deep: String.raw`<h4>Dalla dispensa</h4>
   <blockquote>«fai attenzione che il nuovo tipo è "struct punto_2d" e non solamente "punto_2d"»
    <cite>2cornot2c, <a href="https://github.com/TheBitPoets/2cornot2c#le-strutture">Le strutture</a></cite></blockquote>
   <h4>Dare i valori subito</h4>
   <p>Come per i vettori: <code>struct punto a = {3, 4};</code> dà 3 a x e 4 a y, nell'ordine dei campi. Si può anche scrivere il nome del campo: <code>{.y = 4, .x = 3}</code>.</p>
   <h4>Copiare una struttura</h4>
   <p>A differenza dei vettori, una struttura si può copiare con l'uguale: <code>struct punto b = a;</code> copia tutti i campi, anche un vettore che c'è dentro. Lo usi nella <a href="#m5">Missione 5</a>.</p>
   <h4>Per chi conosce i vettori della fisica</h4>
   <p>Un punto del piano ha due coordinate: invece di due variabili separate, <code>struct punto</code> le tiene insieme, come la coppia (x, y). Una particella potrebbe essere <code>struct particella { double pos[3]; double vel[3]; double massa; };</code>.</p>`,
  remember: String.raw`
   <li><code>struct nome { campi };</code> descrive un tipo nuovo. Il punto e virgola alla fine ci vuole.</li>
   <li><code>struct nome v;</code> crea una variabile. Il tipo è <code>struct nome</code>, tutte e due le parole.</li>
   <li>Con una variabile: <code>v.campo</code>. Con un puntatore: <code>p-&gt;campo</code>, che vuol dire <code>(*p).campo</code>.</li>
   <li>Un campo vettore di char si riempie con <code>strcpy</code>, non con l'uguale.</li>`,
});
})(typeof window !== 'undefined' ? window : globalThis);
