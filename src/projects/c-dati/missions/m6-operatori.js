/* Missione 6 di «Dati e operatori»: costanti e operatori (dispensa: Costanti, Operatori, =, +, -,
   segno, *, /, sizeof, %, ++ --). Laboratori in /lab/4_operators.
   Metafora dichiarata, una sola: const è come mettere un lucchetto a una scatola dopo averci messo il valore
   (si può guardare cosa c'è dentro, ma non si può più cambiare).
   1. L'assegnamento = e const: lvalue (a sinistra) e rvalue (a destra)                     -> stella d6-assign
   2. Divisione /, resto % e sizeof: quoziente intero, virgola, resto (pari/dispari), byte  -> stella d6-div
   3. Incremento ++ e decremento --: passo a passo su i++ e ++j, poi verifica sulle scatole -> stella d6-inc
   Poi la prova sulla macchina vera in /lab/4_operators. */
(function (root) {
const LI = root.LI;
const H = (t, b) => `<h3 style="margin-top:0">${t}</h3>${b}`;

/* ---- 1. L'assegnamento = e le costanti const ---- */
const ASSIGN = {
 a1:{name:'punti = punti + bonus;',gcc:'<span class="okc">✔ Nessun errore.</span> A destra calcola <code>1 + 3</code> = <b>4</b> (<i>rvalue</i>) e lo mette nella variabile <code>punti</code> a sinistra (<i>lvalue</i>).',
     what:'In C <code>=</code> lavora da destra verso sinistra: <b>prima</b> calcola <code>punti + bonus</code> (1 + 3 = 4), <b>poi</b> mette 4 nella scatola <code>punti</code>.'},
 a2:{name:'bonus = 5;',gcc:'<span class="err">error: assignment of read-only variable \'bonus\'</span>',
     what:'<b>Errore (come in <code>op_assegnamento.c</code>):</b> <code>bonus</code> è stata creata con <code>const</code>, quindi ha il lucchetto (<i>read-only</i>, sola lettura). Non può stare a sinistra di <code>=</code>.'},
 a3:{name:'10 = punti;',gcc:'<span class="err">error: lvalue required as left operand of assignment</span>',
     what:'<b>Errore:</b> a sinistra di <code>=</code> serve un <b>lvalue</b>, cioè una variabile in memoria dove salvare il valore. Il numero <code>10</code> non è una scatola.'},
 a4:{name:'punti = bonus - 1;',gcc:'<span class="okc">✔ Nessun errore.</span> <code>bonus</code> sta a <b>destra</b> di <code>=</code>: leggere una costante è sempre permesso. In <code>punti</code> va <code>3 - 1</code> = <b>2</b>.',
     what:'Una costante <code>const</code> non si può modificare (a sinistra di <code>=</code>), ma si può leggere quante volte vuoi a destra di <code>=</code>.'}};
const ASSIGN_CHECKS = [
 { q: '<b>Clicca la riga</b> che dà errore perché prova a modificare una <b>costante</b> (<code>const</code>), come in <code>op_assegnamento.c</code> della dispensa.', a: ['a2'],
   why: { a1: 'Qui a sinistra di <code>=</code> c\'è <code>punti</code>, che è una variabile normale. <code>bonus</code> è solo letta a destra.',
          a3: 'Questa riga dà errore, ma perché a sinistra c\'è il numero <code>10</code>, non la costante <code>bonus</code>.',
          a4: 'Qui <code>bonus</code> sta a destra di <code>=</code>: viene solo letta, non modificata.' },
   ex: 'Un altro esempio: una bacheca chiusa a chiave sotto vetro si può leggere da fuori, ma non si può aprire per cambiare il foglio.',
   ok: 'Giusto: <code>bonus</code> è <code>const</code>, quindi non è un <i>lvalue</i> modificabile.' },
 { q: 'Il compilatore scrive <code>lvalue required as left operand of assignment</code> («a sinistra di = serve una variabile»). <b>Clicca la riga</b> che provoca questo errore.', a: ['a3'],
   why: { a1: 'A sinistra c\'è <code>punti</code>, che è una variabile valida.',
          a2: 'Qui a sinistra c\'è <code>bonus</code>: è una scatola, ma bloccata da <code>const</code> (l\'errore dice <code>read-only variable</code>).',
          a4: 'A sinistra c\'è <code>punti</code>, che è una variabile valida.' },
   ex: 'Un altro esempio: puoi versare l\'acqua nella bottiglia, non «la bottiglia nell\'acqua». A sinistra va il contenitore.',
   ok: 'Giusto: <code>10</code> è un valore (<i>rvalue</i>), non una cella di memoria (<i>lvalue</i>).' },
 { q: 'All\'inizio <code>punti</code> vale 1 e <code>bonus</code> vale 3. <b>Clicca la riga</b> valida che legge <code>bonus</code> e mette <b>2</b> dentro <code>punti</code>.', a: ['a4'],
   why: { a1: 'Questa è valida, ma calcola <code>1 + 3</code> e mette <b>4</b> dentro <code>punti</code>.',
          a2: 'Questa riga non compila: prova a cambiare <code>bonus</code>.',
          a3: 'Questa riga non compila: a sinistra c\'è <code>10</code>.' },
   ex: 'Un altro esempio: guardi il prezzo fisso sul cartellino (3 euro), togli 1 euro di sconto e scrivi 2 sul tuo quaderno.',
   ok: 'Giusto: <code>bonus - 1</code> vale 2, e va nella variabile <code>punti</code>.' }];
const assignPic = () => {
  const b = k => `<button class="lnbtn part" data-p="${k}" tabindex="0">${LI.esc(ASSIGN[k].name)}</button>`;
  const L = ['int punti = 1;', 'const int bonus = 3;', b('a1'), b('a2'), b('a3'), b('a4')];
  return `<div class="code fcode" role="group" aria-label="Righe con assegnamento e costanti">${L.map((l, i) =>
    `<div class="ln"><span class="no">${i + 1}</span><span class="tx">${l}</span></div>`).join('')}</div>
    <div class="gccout agcc" style="margin-top:10px" aria-live="polite">Clicca una riga per vedere cosa risponde gcc.</div>`;
};

/* ---- 2. Divisione /, resto % e sizeof ---- */
const EXPR = {
 e1:{name:'9 / 2',res:'4',what:'<code>/</code> tra due <code>int</code> è la <b>divisione intera</b>: il 2 nel 9 ci sta <b>4</b> volte (2 × 4 = 8). La parte dopo la virgola si butta via.'},
 e2:{name:'9.0 / 2',res:'4.5',what:'<code>9.0</code> ha il punto, quindi è un numero con la virgola (<code>double</code>). Basta che uno dei due operandi sia con la virgola perché <code>/</code> faccia la divisione completa: <b>4.5</b>.'},
 e3:{name:'9 % 2',res:'1',what:'<code>%</code> (operatore <b>modulo</b>) calcola il <b>resto</b> della divisione intera: 9 diviso 2 fa 4 con resto <b>1</b> (perché 9 − 8 = 1). Resto 1 con <code>% 2</code> vuol dire che 9 è <b>dispari</b>.'},
 e4:{name:'8 % 2',res:'0',what:'8 diviso 2 fa 4 esatto, senza avanzi: il resto è <b>0</b>. Nella dispensa (<code>op_modulo.c</code>) <code>n % 2 == 0</code> serve proprio a sapere che un numero è <b>pari</b>.'},
 e5:{name:'sizeof(int)',res:'4',what:'<code>sizeof</code> dice <b>quanti byte</b> occupa un tipo o una variabile in memoria. Sulla macchina del corso un <code>int</code> occupa <b>4</b> byte.'},
 e6:{name:'sizeof(char)',res:'1',what:'Un <code>char</code> occupa sempre <b>1</b> byte (8 bit).'}};
const eWhy = ans => Object.fromEntries(Object.entries(EXPR).filter(([k]) => !ans.includes(k)).map(([k, e]) =>
  [k, `<code>${e.name}</code> dà <b>${e.res}</b>. ${e.what}`]));
const DIV_CHECKS = [
 { q: '<b>Clicca l\'operazione</b> che dà <b>4</b> perché tra due interi la parte dopo la virgola si perde.', a: ['e1'],
   why: { ...eWhy(['e1', 'e5']), e5: '<code>sizeof(int)</code> dà 4, ma non è una divisione: dice quanti byte occupa un <code>int</code>.' },
   ex: 'Un altro esempio: con 9 euro compri biglietti da 2 euro. Ne compri 4; l\'euro che avanza non basta per un quinto biglietto.',
   ok: 'Giusto: <code>9 / 2</code> tra due <code>int</code> fa 4.' },
 { q: '<b>Clicca l\'operazione</b> che fa la divisione con la virgola e dà <b>4.5</b>.', a: ['e2'],
   why: eWhy(['e2']),
   ex: 'Un altro esempio: se dividi 9 litri d\'acqua in 2 caraffe, l\'acqua si divide anche a metà: 4,5 litri per caraffa.',
   ok: 'Giusto: <code>9.0</code> è un numero con la virgola, quindi <code>9.0 / 2</code> dà 4.5.' },
 { q: 'In <code>op_modulo.c</code> la dispensa usa <code>% 2</code> per capire se un numero è pari o dispari. <b>Clicca l\'operazione</b> che dà resto <b>0</b> perché il numero è <b>pari</b>.', a: ['e4'],
   why: eWhy(['e4']),
   ex: 'Un altro esempio: se metti 8 scarpe a paia di 2, fai 4 paia e non resta nessuna scarpa spaiata (resto 0).',
   ok: 'Giusto: <code>8 % 2</code> vale 0, quindi 8 è pari.' },
 { q: '<b>Clicca l\'operazione</b> che chiede quanti byte occupa un <code>int</code> in memoria.', a: ['e5'],
   why: { ...eWhy(['e5', 'e1']), e1: '<code>9 / 2</code> fa 4, ma è una divisione tra numeri, non la grandezza in byte di un tipo.' },
   ex: 'Un altro esempio: chiedere «quante scatole occupa sullo scaffale?» invece di guardare cosa c\'è scritto dentro.',
   ok: 'Giusto: <code>sizeof(int)</code> restituisce 4 (byte).' }];
const divPic = () => `<div class="typerow" role="group" aria-label="Sei espressioni con operatori">${Object.entries(EXPR).map(([k, e]) =>
  `<button class="obox part" data-p="${k}" tabindex="0"><h4>${e.name}</h4><span class="mono acode">= ${e.res}</span></button>`).join('')}</div>`;

/* ---- 3. Incremento ++ e decremento -- (pre e post) ---- */
const INC_STEPS = [
 { i: '0', ii: '—', j: '0', jj: '—', cur: 0,
   t: 'Partiamo come in <code>pre_post_incremento.c</code> della dispensa: <code>int i = 0;</code> e <code>int j = 0;</code>. Le scatole <code>ii</code> e <code>jj</code> non sono ancora state riempite.' },
 { i: '0', ii: '0', j: '0', jj: '—', cur: 1, hi: 'ii',
   t: 'Riga <code>int ii = i++;</code> — il <code>++</code> è <b>dopo</b> <code>i</code> (<i>post-incremento</i>).<br><b>Primo passo:</b> il computer legge il valore attuale di <code>i</code> (<b>0</b>) e lo copia in <code>ii</code>. Quindi <code>ii</code> riceve <b>0</b>.' },
 { i: '1', ii: '0', j: '0', jj: '—', cur: 1, hi: 'i',
   t: '<b>Secondo passo</b> della stessa riga <code>int ii = i++;</code>: subito dopo aver copiato il vecchio valore in <code>ii</code>, il computer aumenta <code>i</code> di 1.<br>Ora <code>i</code> vale <b>1</b>, mentre <code>ii</code> è rimasta <b>0</b>!' },
 { i: '1', ii: '0', j: '1', jj: '—', cur: 2, hi: 'j',
   t: 'Riga <code>int jj = ++j;</code> — qui il <code>++</code> è <b>prima</b> di <code>j</code> (<i>pre-incremento</i>).<br><b>Primo passo:</b> il computer aumenta <b>subito</b> <code>j</code> di 1. Ora <code>j</code> vale <b>1</b>.' },
 { i: '1', ii: '0', j: '1', jj: '1', cur: 2, hi: 'jj',
   t: '<b>Secondo passo</b> di <code>int jj = ++j;</code>: ora copia il nuovo valore di <code>j</code> (<b>1</b>) dentro <code>jj</code>.<br><b>La regola:</b> <code>i++</code> usa il valore <b>vecchio</b> e poi aumenta; <code>++j</code> aumenta <b>prima</b> e usa il valore nuovo. (Lo stesso vale per <code>i--</code> e <code>--j</code>, che tolgono 1).' }];
const INC_BOXES = {
 bx:{name:'x',v:11},
 bprima:{name:'prima',v:10},
 by:{name:'y',v:11},
 bdopo:{name:'dopo',v:11}};
const INC_CHECKS = [
 { q: 'Un programma nuovo esegue queste righe:<br><code>int x = 10; int prima = x++;</code><br><code>int y = 10; int dopo = ++y;</code><br>Alla fine tre scatole valgono <b>11</b> e una sola vale <b>10</b>. <b>Clicca la scatola</b> che vale <b>10</b>.', a: ['bprima'],
   why: { bx: '<code>x++</code> aumenta comunque <code>x</code> di 1: alla fine <code>x</code> vale 11.',
          by: '<code>++y</code> aumenta <code>y</code> di 1: alla fine <code>y</code> vale 11.',
          bdopo: 'In <code>dopo = ++y;</code> il <code>++</code> è <b>prima</b>: <code>y</code> sale subito a 11 e <code>dopo</code> riceve 11.' },
   ex: 'Un altro esempio: fai una fotocopia del contatore quando segna 10 e subito dopo fai scattare il contatore a 11. Sulla fotocopia (<code>prima</code>) resta scritto 10.',
   ok: 'Giusto: in <code>prima = x++;</code> il <code>++</code> è dopo, quindi <code>prima</code> riceve il vecchio valore di <code>x</code> (10).' },
 { q: '<b>Clicca la scatola</b> che ha ricevuto il valore <b>dopo</b> l\'aumento di <code>++y</code> e quindi vale <b>11</b>.', a: ['bdopo'],
   why: { bprima: '<code>prima</code> ha ricevuto il valore prima dell\'aumento: vale 10.',
          bx: '<code>x</code> vale 11, ma è la variabile aumentata da <code>x++</code>, non quella che ha ricevuto il risultato di <code>++y</code>.',
          by: '<code>y</code> è la variabile su cui agisce <code>++y</code>; la domanda chiede la scatola in cui viene copiato il risultato (<code>int dopo = ++y;</code>).' },
   ex: 'Un altro esempio: prima fai scattare il contatore da 10 a 11 e poi fai la fotocopia (<code>dopo</code>): sulla fotocopia c\'è già 11.',
   ok: 'Giusto: con <code>++y</code> prima <code>y</code> sale a 11 e poi il nuovo valore va in <code>dopo</code> (11).' },
 { q: 'E la variabile <code>x</code>? Anche se il <code>++</code> era scritto dopo (<code>x++</code>), la riga è finita. <b>Clicca la scatola</b> di <code>x</code> per vedere quanto vale.', a: ['bx'],
   why: { bprima: 'Questa è <code>prima</code> (che è rimasta a 10). La domanda chiede la scatola <code>x</code>.',
          by: 'Questa è <code>y</code>. La domanda chiede la scatola <code>x</code>.',
          bdopo: 'Questa è <code>dopo</code>. La domanda chiede la scatola <code>x</code>.' },
   ex: 'Un altro esempio: che tu faccia la foto prima o dopo lo scatto, alla fine il contatore uno scatto lo ha fatto comunque.',
   ok: 'Giusto: alla fine della riga sia <code>x</code> sia <code>y</code> sono aumentate di 1 e valgono tutte e due <b>11</b>.' }];

LI.mission('c-dati', {
  id: 'm6', num: 6, nav: 'Operatori', title: 'Costanti e operatori',
  desc: 'L\'assegnamento = e le costanti const. Divisione intera /, resto %, sizeof, incremento ++ e decremento --.',
  html: String.raw`
 <h1>Missione 6 · Costanti e operatori</h1>
 <div class="goals"><h3>Cosa imparerai</h3><ul>
  <li>Come funziona l'assegnamento <code>=</code> (<i>lvalue</i> a sinistra, <i>rvalue</i> a destra) e come si blocca una variabile con <code>const</code>.</li>
  <li>La differenza tra divisione intera <code>/</code>, divisione con la virgola e resto <code>%</code> (modulo), più <code>sizeof</code>.</li>
  <li>Gli operatori <code>++</code> e <code>--</code>: cosa cambia tra <code>i++</code> (dopo) e <code>++i</code> (prima).</li></ul></div>

 <p>In matematica il segno <code>=</code> vuol dire «queste due cose sono uguali». In C no: <code>=</code> è un <b>operatore</b> che copia il risultato calcolato a <b>destra</b> (la dispensa lo chiama <b>rvalue</b>, da <i>right</i>, destra) dentro la variabile scritta a <b>sinistra</b> (<b>lvalue</b>, da <i>left</i>, sinistra).</p>
 <p>Se una variabile non deve mai cambiare valore durante il programma, davanti al suo tipo si scrive <code>const</code>: per esempio <code>const int tre = 3;</code>. <b>È come chiudere la scatola con un lucchetto</b> appena ci hai messo il primo valore: puoi guardare cosa c'è dentro (usarla a destra di <code>=</code>), ma se provi a cambiarla (a sinistra di <code>=</code>) il compilatore ti ferma. Clicca ogni riga.</p>
 <div id="g-d6a"></div>

 <div class="card lock" data-until="d6-assign"><p style="margin:0">La parte successiva si apre quando finisci <b>Assegnamento e costanti</b>, qui sopra.</p></div>
 <div data-after="d6-assign">
  <h2>Divisione <code>/</code>, resto <code>%</code> e <code>sizeof</code></h2>
  <p>Gli operatori <code>+</code> (somma), <code>-</code> (differenza, oppure il segno meno davanti a un numero come <code>-1</code>) e <code>*</code> (moltiplicazione) funzionano come sulla calcolatrice. Sulla divisione invece il C ha due operatori complementari:</p>
  <ul><li><code>/</code> calcola il <b>quoziente</b>: se tutti e due i numeri sono interi (<code>int</code>), butta via la parte dopo la virgola; se almeno uno ha il punto (come <code>9.0</code>), calcola anche le cifre dopo la virgola.</li>
   <li><code>%</code> (si legge <b>modulo</b>) calcola il <b>resto</b> della divisione tra due interi: <code>9 % 2</code> vale <b>1</b>, perché il 2 nel 9 ci sta 4 volte (8) e avanza 1.</li>
   <li><code>sizeof</code> è un operatore scritto come una parola: dice <b>quanti byte</b> occupa in memoria un tipo o una variabile.</li></ul>
  <p>Clicca ogni operazione qui sotto.</p>
  <div id="g-d6b"></div>
  <div class="card lock" data-until="d6-div"><p style="margin:0">La parte successiva si apre quando finisci <b>Divisione, resto e sizeof</b>, qui sopra.</p></div>
 </div>

 <div data-after="d6-div">
  <h2>Aumentare di 1: <code>i++</code> oppure <code>++i</code>?</h2>
  <p>Aggiungere 1 a una variabile (<code>i = i + 1;</code>) è così comune che in C si scrive semplicemente <code>i++</code> oppure <code>++i</code> (e per togliere 1 si scrive <code>i--</code> oppure <code>--i</code>). Quando stanno da soli su una riga sono identici. Ma cosa cambia se li usi <b>dentro un assegnamento</b>? Premi «Avanti» per seguire i due passi.</p>
  <div id="g-d6c"></div>
 </div>

 <div data-after="d6-inc">
  <div class="card"><h3 style="margin-top:0">Prova sulla macchina vera</h3>
   <p>In laboratorio vai nella cartella <code>/lab/4_operators</code>: contiene tutti gli esempi della dispensa sugli operatori.</p>
   <ol><li>Apri <code>op_assegnamento.c</code> con vim. Prova a compilarlo così com'è: leggi l'errore di gcc sulla riga <code>tre = due + 1;</code>. Poi metti quella riga tra commenti (<code>/* ... */</code>), ricompila e verifica che compili senza errori.</li>
    <li>Apri <code>op_divisione.c</code> e <code>pre_post_incremento.c</code>: prima di avviarli, scrivi su un foglio cosa stamperanno, poi compilali in <code>bin/</code> e controlla.</li>
    <li>Apri <code>op_incremento_decremento.c</code>: tre variabili aumentano di 1 in tre modi diversi (<code>i++</code>, <code>++j</code>, <code>z = z + 1</code>), quattro volte. Da sole su una riga, le tre forme fanno la stessa cosa: cosa stampa alla fine?</li>
    <li>Apri <code>sizeof.c</code> e aggiungici una riga che stampa anche <code>sizeof(char)</code> e <code>sizeof(long)</code>.</li></ol>
   <details><summary>Se ti blocchi</summary><p>In <code>op_divisione.c</code>, <code>5/4</code> tra interi stampa <code>1</code>, mentre <code>5.0/4.0</code> e <code>5.0/4</code> stampano <code>1.25</code>. In <code>pre_post_incremento.c</code> la prima riga stampa <code>i=1, ii=0</code> e la seconda <code>j=1, jj=1</code>. <code>op_incremento_decremento.c</code> stampa <code>i=4, j=4, z=4</code>.</p></details></div>

  <details class="cpp"><summary>E in C++?</summary><div>
   <p>Tutti gli operatori (<code>=</code>, <code>+ - * / %</code>, <code>sizeof</code>, <code>++ --</code>) funzionano esattamente allo stesso modo.</p>
   <p style="margin:0">Una differenza utile riguarda <code>const</code>: in C per definire una costante globale negli header spesso si usa <code>#define</code> (<a href="?progetto=c-base#m5">C-Quest, Missione 5</a>), mentre in C++ si preferisce <code>const</code> (o <code>constexpr</code>) perché ha un tipo preciso che il compilatore può controllare.</p></div></details>

  <details class="deep"><summary>Approfondimenti</summary><div>
   <h4>Dalla dispensa</h4>
   <blockquote>«Un lvalue identifica appunto una locazione di memoria (referenzia un indirizzo di memoria) e può essere usato a sinistra di un operatore di assegnamento»
    <cite>2cornot2c, <a href="https://github.com/TheBitPoets/2cornot2c#operatore-di-assegnamento-">Operatore di assegnamento: =</a></cite></blockquote>
   <blockquote>«Quando l'operatore precede l'operando (versione pre) prima viene incrementato il valore dell'operando di un'unità e poi viene valutato l'operando; diversamente, quando l'operatore segue l'operando (versione post), prima viene valutato il valore dell'operando e successivamente lo si incrementa di uno.»
    <cite>2cornot2c, <a href="https://github.com/TheBitPoets/2cornot2c#operatore-incrementodecremento----">Operatore incremento/decremento ++ --</a></cite></blockquote>
   <h4>Operatori unari e binari</h4>
   <p>La dispensa distingue gli operatori in base a quanti valori (<b>operandi</b>) usano: la somma <code>a + b</code> o la divisione <code>a / b</code> sono <b>binari</b> (due operandi); il cambio di segno <code>-a</code>, <code>sizeof(a)</code> e <code>++i</code> sono <b>unari</b> (un solo operando).</p>
   <h4>Il tipo <code>size_t</code> e <code>typedef</code></h4>
   <p>In <code>sizeof.c</code> la dispensa salva il risultato di <code>sizeof</code> in una variabile di tipo <code>size_t</code> e la stampa con <code>%zd</code> (o <code>%zu</code>). <code>size_t</code> non è un tipo nuovo: è un soprannome (creato con la parola <code>typedef</code>) per un intero senza segno (<code>unsigned long</code> sulla macchina del corso) pensato apposta per contenere dimensioni e conteggi di byte.</p>
   <h4>Per chi ragiona con le formule</h4>
   <p>Tra due interi <i>a</i> e <i>b</i> (con <i>b</i> ≠ 0), il quoziente intero <code>a / b</code> e il resto <code>a % b</code> in C soddisfano sempre l'identità della divisione euclidea: <code>(a / b) * b + (a % b) == a</code>. Per esempio, con 9 e 2: <code>(9 / 2) * 2 + (9 % 2)</code> = 4 × 2 + 1 = 9.</p></div></details>

  <div class="remember"><h3>Ricorda</h3><ul>
   <li><code>=</code> calcola il valore a destra (<b>rvalue</b>) e lo salva nella variabile a sinistra (<b>lvalue</b>). Una costante <code>const</code> ha il lucchetto: non può stare a sinistra di <code>=</code>.</li>
   <li>Tra due interi, <code>/</code> dà il quoziente senza virgola (<code>9 / 2</code> = 4) e <code>%</code> dà il resto (<code>9 % 2</code> = 1). Con <code>% 2</code> resto 0 = pari, resto 1 = dispari.</li>
   <li><code>sizeof(tipo)</code> o <code>sizeof variabile</code> dice quanti <b>byte</b> occupa in memoria.</li>
   <li><code>++</code> aggiunge 1, <code>--</code> toglie 1. Dentro un'espressione: <code>++i</code> aumenta <b>prima</b> di dare il valore, <code>i++</code> dà il valore vecchio e aumenta <b>dopo</b>.</li></ul></div>
 </div>
`,
  init() {
    const { $, gameBox } = LI;

    /* ---- 1. L'assegnamento = e le costanti const ---- */
    $('#g-d6a').innerHTML = gameBox('d6-assign', 'm6', 'Assegnamento e costanti', 'Clicca ogni riga e guarda cosa risponde gcc. Poi la verifica.');
    const A = $('#g-d6a .gb');
    LI.exploreCheck(A, {
      svg: assignPic(), parts: ASSIGN, checks: ASSIGN_CHECKS, star: 'd6-assign', bar: false, wide: true,
      start: '<p style="margin:0">Comincia dalla riga 3.</p>',
      show: k => { const r = ASSIGN[k]; A.querySelector('.agcc').innerHTML = r.gcc;
        return H(`<code>${LI.esc(r.name)}</code>`, `<p style="margin:0">${r.what}</p>`); },
      onCheck: () => { A.querySelector('.agcc').textContent = 'Durante la verifica il messaggio di gcc è nascosto.'; },
      done: '<p><b>Sai distinguere una variabile modificabile da una costante.</b> Sotto si è aperta la parte successiva.</p>' });

    /* ---- 2. Divisione /, resto % e sizeof ---- */
    $('#g-d6b').innerHTML = gameBox('d6-div', 'm6', 'Divisione, resto e sizeof', 'Clicca ogni operazione. Poi la verifica.');
    const B = $('#g-d6b .gb');
    LI.exploreCheck(B, {
      svg: divPic(), parts: EXPR, checks: DIV_CHECKS, star: 'd6-div', bar: false, wide: true,
      start: '<p style="margin:0">Comincia da <code>9 / 2</code>.</p>',
      show: k => { const e = EXPR[k]; B.querySelector('.typerow').classList.remove('hidecode');
        return H(`<code>${e.name}</code> → <b>${e.res}</b>`, `<p style="margin:0">${e.what}</p>`); },
      onCheck: () => B.querySelector('.typerow').classList.add('hidecode'),
      done: '<p><b>Sai usare <code>/</code>, <code>%</code> e <code>sizeof</code>.</b> Sotto si è aperta la parte successiva.</p>' });

    /* ---- 3. Incremento ++ e decremento -- ---- */
    $('#g-d6c').innerHTML = gameBox('d6-inc', 'm6', 'Prima o dopo: ++i e i++', 'Premi «Avanti» fino alla fine. Poi la verifica cliccando le scatole.');
    const C = $('#g-d6c .gb');
    const codeLines = ['int i = 0, j = 0;', 'int ii = i++;   // ++ dopo: prima copia, poi aumenta i', 'int jj = ++j;   // ++ prima: prima aumenta j, poi copia'];
    C.innerHTML = `<div class="code fcode inc-code">${codeLines.map((l, idx) => `<div class="ln"><span class="no">${idx + 1}</span><span class="tx">${LI.esc(l)}</span></div>`).join('')}</div>
      <div class="zone inc-boxes" style="margin-top:10px" role="group" aria-label="Variabili in memoria"></div>
      <div class="row"><button class="btn ghost iBack">◀ Indietro</button><button class="btn iNext">Avanti ▶</button><button class="btn iGo" hidden>Ho capito: verifica</button></div>
      <div class="detail idet" aria-live="polite"></div>`;
    const cq = s => C.querySelector(s), idet = cq('.idet');
    let si = 0, imode = 'learn', ici = 0, ierr = 0, shown = {};
    const drawLearn = () => {
      const st = INC_STEPS[si];
      C.querySelectorAll('.inc-code .ln').forEach((el, idx) => el.classList.toggle('cur', idx === st.cur));
      cq('.inc-boxes').innerHTML = [['i', st.i], ['ii', st.ii], ['j', st.j], ['jj', st.jj]].map(([nm, v]) =>
        `<div class="boxv l${st.hi === nm ? ' ref' : ''}"><div class="bx">${v}</div><div class="nm">${nm}</div></div>`).join('');
      idet.style.borderLeftColor = 'var(--cc)';
      idet.innerHTML = `<p class="howto" style="margin:0 0 6px">Passo ${si + 1} di ${INC_STEPS.length}</p><p style="margin:0">${st.t}</p>`;
      cq('.iBack').disabled = si === 0; cq('.iNext').disabled = si === INC_STEPS.length - 1;
      if (si === INC_STEPS.length - 1 || LI.hasStar('d6-inc')) cq('.iGo').hidden = false;
      cq('.iGo').textContent = LI.hasStar('d6-inc') ? 'Rifai la verifica' : 'Ho capito: verifica';
    };
    const drawCheckBoxes = sel => {
      cq('.inc-boxes').innerHTML = Object.entries(INC_BOXES).map(([k, b]) =>
        `<button class="boxv l part${sel === k ? ' sel' : ''}" data-p="${k}" tabindex="0" aria-label="Scatola ${b.name}"><span class="bx">${shown[k] ? b.v : '?'}</span><span class="nm">${b.name}</span></button>`).join('');
      LI.pcSvg.wire(cq('.inc-boxes'), answer);
    };
    cq('.iNext').onclick = () => { si++; drawLearn(); };
    cq('.iBack').onclick = () => { si--; drawLearn(); };
    const IV = LI.checkSteps(idet, { total: INC_CHECKS.length, question: i => `<p>${INC_CHECKS[i].q}</p>` });
    const answer = id => {
      if (imode !== 'check') return;
      const c = INC_CHECKS[ici];
      if (c.a.includes(id)) {
        shown[id] = 1; ici++; ierr = 0;
        if (ici < INC_CHECKS.length) { drawCheckBoxes(id); IV.right(c.ok); return; }
        Object.keys(INC_BOXES).forEach(k => { shown[k] = 1; });
        drawCheckBoxes(id);
        imode = 'learn'; LI.give('d6-inc'); cq('.iGo').textContent = 'Rifai la verifica'; cq('.iGo').hidden = false;
        cq('.iBack').disabled = si === 0; cq('.iNext').disabled = si === INC_STEPS.length - 1;
        IV.right(c.ok); IV.done('<p><b>Sai distinguere <code>i++</code> da <code>++i</code>.</b> Hai completato il percorso «Dati e operatori»! Sotto trovi la prova sulla macchina vera e il riassunto.</p>');
        return;
      }
      drawCheckBoxes(id);
      ierr++;
      const nm = `<code>${INC_BOXES[id].name}</code>`;
      if (ierr === 1) return IV.wrong(`<b>${nm}</b>: non ancora. ${c.why[id] || ''}<br>${c.ex}`);
      drawCheckBoxes(c.a[0]);
      IV.wrong(`<b>${nm}</b>: no. ${c.why[id] || ''}<br>Ora è evidenziata la scatola giusta: <b><code>${INC_BOXES[c.a[0]].name}</code></b>. Cliccala tu.`);
    };
    cq('.iGo').onclick = () => {
      imode = 'check'; ici = 0; ierr = 0; shown = {};
      cq('.iGo').hidden = true; cq('.iNext').disabled = cq('.iBack').disabled = true;
      C.querySelectorAll('.inc-code .ln').forEach(el => el.classList.remove('cur'));
      drawCheckBoxes(null);
      idet.style.borderLeftColor = 'var(--star)'; IV.start(); cq('.inc-boxes .part').focus();
    };
    drawLearn();
  },
});
})((typeof window !== 'undefined' ? window : globalThis));
