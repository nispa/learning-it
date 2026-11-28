/* Missione 2 di «Puntatori, vettori e stringhe»: leggere e scrivere con * (dispensa: I puntatori, dereferenziazione;
   laboratorio 1_pointers.c con le quattro righe p = q, *p = *q, *p = q, p = *q).
   Metafora dichiarata, una sola: * è come seguire la freccia fino alla scatola indicata.
   1. Un programma da seguire con «Avanti» (pane, latte, pc che si sposta); poi la verifica sulle quattro righe
      con altri nomi (rossi, blu, x, y), cliccando le righe -> stella p2-deref
   Poi la prova sulla macchina vera con /lab/6_pointers/1_pointers.c. */
(function (root) {
const LI = root.LI;
const H = (t, b) => `<h3 style="margin-top:0">${t}</h3>${b}`;
const C = s => LI.esc(s);

/* ---- Il programma da seguire ---- */
const CODE = ['int pane = 3;', 'int latte = 1;', 'int *pc = &pane;', 'printf("%d\\n", *pc);', '*pc = 5;', 'pc = &latte;', '*pc = *pc + 1;', 'printf("%d %d\\n", pane, latte);'].map(C);
const MEM = [{ a: '0x1000', n: 'pc', ptr: 1 }, { a: '0x1008', n: 'pane' }, { a: '0x100C', n: 'latte' }];
const STEPS = LI.codeTrace.record((s, v, print) => {
  v.pane = 3; s(0, 'Il computer crea <code>pane</code> e ci mette 3.', 'pane');
  v.latte = 1; s(1, 'Crea <code>latte</code> e ci mette 1.', 'latte');
  v.pc = '0x1008'; s(2, '<code>int *pc = &amp;pane;</code> crea il puntatore e gli dà subito l\'indirizzo di pane. Qui l\'asterisco dice solo «pc è un puntatore».', 'pc');
  print('3\n'); s(3, 'Qui l\'asterisco è in un calcolo: <code>*pc</code> vuol dire «<b>la scatola dove punta pc</b>». Il computer guarda dentro pc (<code>0x1008</code>), segue la freccia fino a pane e legge 3. Stampa 3.');
  v.pane = 5; s(4, '<code>*pc = 5;</code> scrive 5 nella scatola dove punta pc. pc non cambia: cambia <b>pane</b>. Nella riga il nome pane non c\'è, ma pane cambia lo stesso.', 'pane');
  v.pc = '0x100C'; s(5, '<code>pc = &amp;latte;</code> è <b>senza</b> asterisco: cambia pc. La freccia si sposta su latte. pane resta 5.', 'pc');
  v.latte = 2; s(6, '<code>*pc = *pc + 1;</code> A destra, <code>*pc</code> legge latte: 1, più 1 fa 2. A sinistra, <code>*pc</code> scrive 2 in latte.', 'latte');
  print('5 2\n'); s(7, 'Stampa pane e latte: 5 e 2. Tutti e due sono cambiati attraverso pc.');
});

/* ---- La verifica: le quattro righe, con altri nomi ---- */
const PROG = ['int rossi = 4;', 'int blu = 9;', 'int *x = &rossi;', 'int *y = &blu;', '/* una di queste righe, da sola: */', ['r1', 'x = y;'], ['r2', '*x = *y;'], ['r3', '*x = y;'], ['r4', 'x = *y;']];
const CELLS = [{ a: '0x3000', n: 'x', v: '0x3010', ptr: 1 }, { a: '0x3008', n: 'y', v: '0x3014', ptr: 1 }, { a: '0x3010', n: 'rossi', v: '4' }, { a: '0x3014', n: 'blu', v: '9' }];
const PARTS = { r1: { name: 'riga 6' }, r2: { name: 'riga 7' }, r3: { name: 'riga 8' }, r4: { name: 'riga 9' } };
const WHAT = {
 r1: 'A sinistra <code>x</code>, a destra <code>y</code>: tutti e due <b>senza</b> asterisco. Sono i due puntatori.',
 r2: 'A sinistra <code>*x</code>, a destra <code>*y</code>: tutti e due <b>con</b> l\'asterisco. Sono le scatole dove puntano.',
 r3: 'A sinistra <code>*x</code>, con l\'asterisco. A destra <code>y</code>, senza.',
 r4: 'A sinistra <code>x</code>, senza asterisco. A destra <code>*y</code>, con.' };
const CHECKS = [
 { q: 'Dopo quale riga <b>x punta a blu</b>? Clicca la riga.', a: ['r1'],
   why: { r2: 'Con gli asterischi si lavora sulle scatole puntate: rossi diventa 9, ma x punta ancora a rossi.', r3: 'A sinistra c\'è <code>*x</code>, cioè la scatola rossi, non x: la freccia non si sposta.', r4: 'A destra c\'è <code>*y</code>, cioè 9: un numero, non un indirizzo.' },
   ex: 'Un altro esempio: due cartelli stradali. Giri il primo perché indichi lo stesso paese del secondo: i paesi restano dove sono, cambia solo dove indica il cartello.',
   ok: 'Giusto: <code>x = y</code> copia l\'indirizzo. Ora x e y puntano tutti e due a blu.' },
 { q: 'Dopo quale riga <b>rossi vale 9</b>? Clicca la riga.', a: ['r2'],
   why: { r1: '<code>x = y</code> sposta la freccia di x, ma dentro rossi c\'è ancora 4.', r3: 'A destra c\'è <code>y</code>: un indirizzo, non 9.', r4: 'A sinistra c\'è <code>x</code> senza asterisco: si cambia il puntatore, non rossi.' },
   ex: 'Un altro esempio: copi il numero scritto nel quaderno di Ugo dentro il quaderno di Ada. I quaderni restano al loro posto; cambia quello che c\'è scritto in quello di Ada.',
   ok: 'Giusto: <code>*x = *y</code> legge 9 da blu e lo scrive in rossi. Le frecce restano ferme.' },
 { q: 'Due righe sono sbagliate: mescolano un indirizzo e un numero. <b>Clicca quella che mette un indirizzo dentro un int.</b>', a: ['r3'],
   why: { r1: 'Qui ci sono due puntatori: un indirizzo in un puntatore va bene.', r2: 'Qui ci sono due int: un numero in un int va bene.', r4: 'Questa fa il contrario: mette un int (9) in un puntatore.' },
   ex: 'Un altro esempio: nella casella «età» di un modulo scrivi un indirizzo di casa. Sono tutte e due cose scritte, ma la casella è per un\'altra cosa.',
   ok: 'Giusto: <code>*x</code> è un int (la scatola rossi), <code>y</code> è un indirizzo. Il compilatore protesta.' },
 { q: '<b>Clicca l\'altra riga sbagliata.</b>', a: ['r4'],
   why: { r1: 'Qui ci sono due puntatori: va bene.', r2: 'Qui ci sono due int: va bene.', r3: 'Questa l\'hai già trovata. Cerca quella al contrario: un numero dentro un puntatore.' },
   ex: 'Un altro esempio: nella casella «indirizzo» di un modulo scrivi la tua età.',
   ok: 'Giusto: x è un puntatore, <code>*y</code> è un int. Con x = 9, x punterebbe alla cella 9, che non è del programma.' }];

LI.mission('c-puntatori', {
  id: 'm2', num: 2, nav: 'L\'asterisco', title: 'Leggere e scrivere con *',
  desc: 'L\'operatore *: arrivare alla variabile dove punta un puntatore, per leggerla e per cambiarla.',
  html: String.raw`
 <h1>Missione 2 · Leggere e scrivere con *</h1>
 <div class="goals"><h3>Cosa imparerai</h3><ul>
  <li>Cosa vuol dire <code>*p</code>: la scatola dove punta p.</li>
  <li>Come si <b>legge</b> e si <b>scrive</b> una variabile attraverso un puntatore.</li>
  <li>La differenza tra <code>p = …</code> (sposti la freccia) e <code>*p = …</code> (cambi la scatola indicata).</li></ul></div>

 <p>L'asterisco <code>*</code> ha due usi, e dipende da dove lo trovi:</p>
 <ul><li><b>In una dichiarazione</b>, <code>int *p;</code>: dice «p è un puntatore». L'hai visto nella <a href="#m1">Missione 1</a>.</li>
  <li><b>In un calcolo</b>, <code>*p</code>: vuol dire «la scatola dove punta p». <b>È come seguire la freccia</b> fino alla scatola indicata. La dispensa lo chiama <b>operatore di dereferenziazione</b>.</li></ul>
 <p>Segui il programma con «Avanti» e guarda quale scatola cambia a ogni riga.</p>
 <div id="g-p2a"></div>

 <div class="card lock" data-until="p2-deref"><p style="margin:0">La parte successiva si apre quando finisci <b>Segui la freccia</b>, qui sopra.</p></div>
 <div data-after="p2-deref">
  <div class="card"><h3 style="margin-top:0">Prova sulla macchina vera</h3>
   <p>In laboratorio, in <code>/lab/6_pointers</code>, c'è <code>1_pointers.c</code>. In fondo ha quattro righe tra commenti, numerate da (1) a (4): sono come le quattro righe della verifica.</p>
   <ol><li>Dopo la riga (4), prima della graffa, aggiungi una <code>printf</code> che stampa <code>i</code>, <code>j</code>, <code>*p</code> e <code>*q</code>.</li>
    <li>Togli il commento alla riga (1), e solo a quella. Prima di compilare, scrivi su un foglio cosa stamperà la tua printf. Poi compila e prova.</li>
    <li>Rimetti il commento alla (1) e fai lo stesso con la (2).</li>
    <li>Poi prova la (3) e la (4): leggi cosa scrive il compilatore.</li></ol>
   <details><summary>Se ti blocchi</summary><p>Con la (1), p punta a j: i = 42, j = 107, *p = 107, *q = 107. Con la (2), 107 viene copiato in i: i = 107, j = 107, *p = 107, *q = 107. Con la (3) e la (4) gcc scrive un avviso (warning) che dice «makes integer from pointer» o «makes pointer from integer»: stai mescolando un indirizzo e un numero. Con la (4), la tua printf usa <code>*p</code> con p = 107: il programma tocca la cella 107 e si ferma con <i>Segmentation fault</i> (lo vedi nella Missione 3).</p></details></div>

  <details class="cpp"><summary>E in C++?</summary><div>
   <p>In C++ le righe come <code>*x = y;</code> e <code>x = *y;</code> sono sempre <b>errori</b>, non avvisi: il C++ non mette mai da solo un indirizzo in un int, o un int in un puntatore. Vedi il percorso <a href="?progetto=cpp-base#home">Dal C al C++</a>.</p></div></details>

  <details class="deep"><summary>Approfondimenti</summary><div>
   <h4>Dalla dispensa</h4>
   <blockquote>«L'operazione di accesso alla locazione di memoria di una variabile attraverso un puntatore è detta dereferenziazione»
    <cite>2cornot2c, <a href="https://github.com/TheBitPoets/2cornot2c#i-puntatori">I puntatori</a></cite></blockquote>
   <h4>Gli spazi intorno all'asterisco</h4>
   <p><code>int *p;</code>, <code>int* p;</code> e <code>int * p;</code> sono la stessa cosa. Attenzione però a <code>int* p, q;</code>: qui solo p è un puntatore, q è un int normale. Per avere due puntatori: <code>int *p, *q;</code>.</p>
   <h4>Per chi conosce gli indici</h4>
   <p>Pensa a una successione x<sub>1</sub>, x<sub>2</sub>, … e a una variabile k che contiene un indice. k è il puntatore, x<sub>k</sub> è <code>*p</code>. Cambiare k (<code>p = …</code>) vuol dire guardare un altro termine; scrivere x<sub>k</sub> (<code>*p = …</code>) vuol dire cambiare il termine che stai guardando.</p></div></details>

  <div class="remember"><h3>Ricorda</h3><ul>
   <li><code>int *p;</code> nella dichiarazione: p è un puntatore.</li>
   <li><code>*p</code> in un calcolo: la scatola dove punta p. Si può leggere (<code>x = *p;</code>) e scrivere (<code>*p = 5;</code>).</li>
   <li><code>p = q;</code> sposta la freccia. <code>*p = *q;</code> copia il valore da una scatola all'altra.</li>
   <li>Un indirizzo va in un puntatore, un numero va in un int: non si mescolano.</li></ul></div>
 </div>
`,
  init() {
    const { $, gameBox } = LI;
    $('#g-p2a').innerHTML = gameBox('p2-deref', 'm2', 'Segui la freccia', 'Premi «Avanti» fino alla fine. Poi la verifica su un altro programma.');
    const G = $('#g-p2a .gb');
    G.innerHTML = `<div class="trace"></div><div class="tgame" hidden><h4>Ora tocca a te</h4><p>Un altro programma. Le righe da 6 a 9 sono quattro prove diverse: immagina di scriverne <b>una sola</b> dopo le prime quattro righe. Questa è la memoria prima della prova:</p>${LI.memBoxes(CELLS, 'La memoria prima della prova')}<p>Clicca le righe con il bordo e leggi cosa c'è a sinistra e a destra dell'uguale. Poi la verifica.</p><div class="tg"></div></div>`;
    const show = () => { G.querySelector('.tgame').hidden = false; };
    LI.codeTrace(G.querySelector('.trace'), { code: CODE, runs: [{ label: 'Avvia', steps: STEPS }], mem: (v, hi) => LI.memBoxes(LI.memBoxes.of(MEM, v, hi)), onEnd: show });
    if (LI.hasStar('p2-deref')) show();
    LI.exploreCheck(G.querySelector('.tg'), {
      svg: LI.codeTrace.pic(PROG, 'Il programma della verifica'), parts: PARTS, checks: CHECKS, star: 'p2-deref', bar: false, wide: true,
      start: '<p style="margin:0">Comincia dalla riga 6.</p>',
      show: k => H(PARTS[k].name, `<p style="margin:0">${WHAT[k]}</p>`),
      done: '<p><b>Sai usare l\'asterisco.</b> Sotto trovi la prova sulla macchina vera.</p>' });
  },
});
})(typeof window !== 'undefined' ? window : globalThis);
