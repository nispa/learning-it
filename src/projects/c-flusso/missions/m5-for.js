/* Missione 5 di «Decisioni e cicli»: for (dispensa: for; while: «ogni for può essere eseguito con un while»).
   Metafora dichiarata, una sola: il for è come le istruzioni di un allenamento scritte su un cartellino
   (da dove parti, fino a quando, di quanto avanzi), tutte sulla stessa riga.
   I colori: inizio magenta (--fini), condizione azzurro (--fcond), passo verde chiaro (--fstep); uguali nel for e nel while.
   1. Un for da seguire con «Avanti», poi lo stesso lavoro scritto con un while; poi la verifica su
      un for e il suo while (k da 10, k = k - 2), con i pezzi da cliccare e senza colori      -> stella f5-for
   Poi la prova sulla macchina vera con for.c della dispensa. */
(function (root) {
const LI = root.LI;
const H = (t, b) => `<h3 style="margin-top:0">${t}</h3>${b}`;
const C = s => LI.esc(s);
const P1 = s => `<span class="fp1">${C(s)}</span>`, P2 = s => `<span class="fp2">${C(s)}</span>`, P3 = s => `<span class="fp3">${C(s)}</span>`;

/* ---- I programmi da seguire ---- */
const FOR = [`for (${P1('int i = 1;')} ${P2('i <= 3;')} ${P3('i++')}) {`, C('    printf("%d ", i * 10);'), '}', C('printf("\\n");')];
const WHILE = [P1('int i = 1;'), `while (${P2('i <= 3')}) {`, C('    printf("%d ", i * 10);'), `    ${P3('i++;')}`, '}', C('printf("\\n");')];
const runFor = LI.codeTrace.record((s, v, print) => {
  v.i = 1; s(0, '<span class="fp1">Inizio</span>: <code>int i = 1;</code> crea la variabile del ciclo. Si fa <b>una volta sola</b>.', 'i');
  for (;;) {
    const ok = v.i <= 3;
    s(0, `<span class="fp2">Condizione</span>: ${v.i} &lt;= 3? ${ok ? '<b>Vero</b>: si fa un giro.' : '<b>Falso</b>: il ciclo finisce.'}`);
    if (!ok) break;
    print(`${v.i * 10} `); s(1, `Il corpo del ciclo: stampa ${v.i} × 10 = ${v.i * 10}.`);
    s(2, 'Fine del giro. Il computer torna alla riga 1, ma non all\'inizio: al <b>passo</b>.');
    v.i++; s(0, `<span class="fp3">Passo</span>: <code>i++</code>. Ora i vale ${v.i}. Poi di nuovo la condizione.`, 'i');
  }
  print('\n'); s(3, 'Fuori dal ciclo: va a capo. Ha stampato 10 20 30.');
});
const runWhile = LI.codeTrace.record((s, v, print) => {
  v.i = 1; s(0, 'Lo stesso lavoro con un <code>while</code>. <span class="fp1">Inizio</span>: prima del ciclo.', 'i');
  for (;;) {
    const ok = v.i <= 3;
    s(1, `<span class="fp2">Condizione</span>: ${v.i} &lt;= 3? ${ok ? 'Vero: un giro.' : 'Falso: fine.'}`);
    if (!ok) break;
    print(`${v.i * 10} `); s(2, `Stampa ${v.i * 10}.`);
    v.i++; s(3, `<span class="fp3">Passo</span>: l'ultima riga del giro. Ora i vale ${v.i}.`, 'i');
    s(4, 'Torna su alla condizione.');
  }
  print('\n'); s(5, 'Fuori dal ciclo: va a capo. Stesso risultato del for: 10 20 30. Il for scrive in una riga le tre parti che nel while sono sparse.');
});
const RUNS = [{ label: 'Il for', steps: runFor, code: FOR }, { label: 'Lo stesso con while', steps: runWhile, code: WHILE }];

/* ---- La verifica: un for e il suo while, con i pezzi da cliccare ---- */
const b = (k, s, c) => `<button class="lnbtn part ${c}" data-p="${k}" tabindex="0">${C(s)}</button>`;
const ln = (n, h) => `<div class="ln"><span class="no">${n}</span><span class="tx">${h}</span></div>`;
const PIC = `<div class="fortwo"><div><p class="zt">Con il for</p><div class="code fcode" role="group" aria-label="Il ciclo for">
  ${ln(1, `for (${b('f1', 'int k = 10;', 'fp1b')} ${b('f2', 'k > 0;', 'fp2b')} ${b('f3', 'k = k - 2', 'fp3b')}) {`)}${ln(2, `    ${b('fb', 'printf("%d ", k);', '')}`)}${ln(3, '}')}</div></div>
  <div><p class="zt">Con il while</p><div class="code fcode" role="group" aria-label="Il ciclo while">
  ${ln(1, b('w1', 'int k = 10;', 'fp1b'))}${ln(2, b('w2', 'while (k > 0) {', 'fp2b'))}${ln(3, `    ${b('wb', 'printf("%d ", k);', '')}`)}${ln(4, `    ${b('w3', 'k = k - 2;', 'fp3b')}`)}${ln(5, '}')}</div></div></div>`;
const PARTS = { f1: { name: 'for: int k = 10;' }, f2: { name: 'for: k > 0;' }, f3: { name: 'for: k = k - 2' }, fb: { name: 'for: printf' },
  w1: { name: 'while: int k = 10;' }, w2: { name: 'while: while (k > 0)' }, wb: { name: 'while: printf' }, w3: { name: 'while: k = k - 2;' } };
const WHAT = {
 f1: '<span class="fp1">Inizio</span>: crea k e ci mette 10. Una volta sola, prima di tutto.',
 f2: '<span class="fp2">Condizione</span>: <code>k &gt; 0</code>? Prima di ogni giro.',
 f3: '<span class="fp3">Passo</span>: toglie 2 a k. Alla fine di ogni giro, prima di guardare di nuovo la condizione.',
 fb: 'Il corpo: stampa k. Il ciclo stampa <code>10 8 6 4 2</code>.',
 w1: '<span class="fp1">Inizio</span>, scritto prima del while.', w2: '<span class="fp2">Condizione</span> del while.',
 wb: 'Il corpo: stampa k.', w3: '<span class="fp3">Passo</span>, scritto come ultima riga del giro.' };
const inWhile = 'Questo pezzo è nel <b>while</b>: la domanda chiede il for.', inFor = 'Questo pezzo è nel <b>for</b>: la domanda chiede il while.';
const fill = (own, other, base) => Object.fromEntries(Object.keys(PARTS).map(k => [k, base[k] || (k[0] === 'w' ? other : own)]));
const CHECKS = [
 { q: 'I colori sono spariti. <b>Nel for, clicca la parte che si fa una volta sola</b>, prima di tutto.', a: ['f1'],
   why: fill('', inWhile, { f2: '<code>k &gt; 0</code> si controlla prima di <b>ogni</b> giro, quindi più volte.', f3: '<code>k = k - 2</code> si fa alla fine di <b>ogni</b> giro.', fb: 'La printf è il corpo: si fa a ogni giro.' }),
   ex: 'Un altro esempio: prima di una corsa ti metti al punto di partenza una volta sola; poi fai i giri.',
   ok: 'Giusto: <code>int k = 10;</code> è l\'inizio. Si fa una volta, prima del primo controllo.' },
 { q: '<b>Nel for, clicca la parte che si fa alla fine di ogni giro.</b>', a: ['f3'],
   why: fill('', inWhile, { f1: 'L\'inizio si fa una volta sola, prima del primo giro.', f2: 'La condizione si controlla <b>prima</b> di ogni giro, non alla fine.', fb: 'La printf è il corpo, in mezzo al giro. La domanda chiede la parte scritta nella riga del for.' }),
   ex: 'Un altro esempio: alla fine di ogni giro di pista, il contagiri scatta di uno.',
   ok: 'Giusto: il passo <code>k = k - 2</code> si fa alla fine di ogni giro, poi si torna alla condizione.' },
 { q: '<b>Nel while, clicca la riga che fa lo stesso lavoro del passo del for</b>, <code>k = k - 2</code>.', a: ['w3'],
   why: fill(inFor, '', { w1: 'Questa è l\'inizio: corrisponde a <code>int k = 10;</code> del for.', w2: 'Questa è la condizione: corrisponde a <code>k &gt; 0</code> del for.', wb: 'Questa è il corpo, uguale nei due cicli.' }),
   ex: 'Un altro esempio: la stessa ricetta scritta in due libri diversi. Gli ingredienti sono gli stessi, in un altro ordine sulla pagina.',
   ok: 'Giusto: nel while il passo diventa l\'ultima riga del giro.' },
 { q: 'Il for stampa <code>10 8 6 4 2</code>. Vuoi che stampi anche lo <b>0</b>. <b>Clicca la parte del for da cambiare.</b>', a: ['f2'],
   why: fill('', inWhile, { f1: 'Se cambi l\'inizio, cambia il primo numero stampato, non l\'ultimo.', f3: 'Se cambi il passo, cambia di quanto scende k a ogni giro.', fb: 'La printf stampa k: il problema è che con k = 0 il ciclo non fa il giro.' }),
   ex: 'Un altro esempio: «gioca finché hai più di 0 gettoni». Con 0 gettoni non giochi. Per giocare anche con 0 la regola deve dire «0 o più».',
   ok: 'Giusto: con <code>k &gt; 0</code> il giro con k = 0 non si fa. Con <code>k &gt;= 0</code> stampa anche 0.' }];

LI.mission('c-flusso', {
  id: 'm5', num: 5, nav: 'for', title: 'Contare i giri: for',
  desc: 'Il ciclo for: inizio, condizione e passo sulla stessa riga. Ogni for si può scrivere con un while.',
  html: String.raw`
 <h1>Missione 5 · Contare i giri: for</h1>
 <div class="goals"><h3>Cosa imparerai</h3><ul>
  <li>Le tre parti del <code>for</code>: <span class="fp1">inizio</span>, <span class="fp2">condizione</span>, <span class="fp3">passo</span>.</li>
  <li>In che ordine il computer le fa.</li>
  <li>Che ogni <code>for</code> si può scrivere con un <code>while</code>, e al contrario.</li></ul></div>

 <p>Spesso un ciclo deve fare un numero preciso di giri: si usa una variabile che conta. Il <code>for</code> mette tutto quello che serve per contare in <b>una riga</b>. <b>È come il cartellino di un allenamento</b>: da dove parti, fino a quando, di quanto avanzi.</p>
 <div class="code"><div class="ln"><span class="tx">for (<span class="fp1">inizio;</span> <span class="fp2">condizione;</span> <span class="fp3">passo</span>) {
    righe da ripetere
}</span></div></div>
 <ul><li><span class="fp1">inizio</span>: si fa <b>una volta sola</b>, prima di tutto;</li>
  <li><span class="fp2">condizione</span>: si controlla <b>prima di ogni giro</b>, come nel while;</li>
  <li><span class="fp3">passo</span>: si fa <b>alla fine di ogni giro</b>.</li></ul>
 <p>Segui il for con «Avanti». Poi guarda lo stesso lavoro scritto con un while: i colori sono gli stessi.</p>
 <div id="g-f5a"></div>

 <div class="card lock" data-until="f5-for"><p style="margin:0">La parte successiva si apre quando finisci <b>Il cartellino</b>, qui sopra.</p></div>
 <div data-after="f5-for">
  <div class="card"><h3 style="margin-top:0">Prova sulla macchina vera</h3>
   <p>In laboratorio, nella cartella <code>/lab/5_control_statements</code>, c'è <code>for.c</code>.</p>
   <ol><li>Leggilo con vim e trova le tre parti del for. Prima di avviarlo, scrivi su un foglio cosa stampa. Poi compilalo in <code>bin</code> e prova.</li>
    <li>Cambia <b>una sola</b> parte perché stampi solo i numeri pari, da 0 a 8.</li>
    <li>Ora cambialo perché conti all'indietro, da 9 a 0.</li></ol>
   <details><summary>Se ti blocchi</summary><p>Stampa <code>0 1 2 3 4 5 6 7 8 9</code>. Per i pari cambia il passo: <code>i = i + 2</code>. Per contare all'indietro cambiano tutte e tre le parti: <code>for (int i = 9; i &gt;= 0; i--)</code>.</p></details></div>

  <details class="deep"><summary>Approfondimenti</summary><div>
   <h4>Dalla dispensa</h4>
   <blockquote>«I costrutti while e for sono equivalenti: ogni for può essere eseguito con un while e viceversa.»
    <cite>2cornot2c, <a href="https://github.com/TheBitPoets/2cornot2c#while">while</a></cite></blockquote>
   <h4>La variabile del for vive solo nel for</h4>
   <p>Se scrivi <code>int i</code> dentro le parentesi del for, <code>i</code> esiste solo nel ciclo: dopo la graffa finale non c'è più. È una <b>variabile locale</b> del ciclo (<a href="?progetto=c-base#m2">C-Quest, Missione 2</a>).</p>
   <h4>Le parti si possono lasciare vuote</h4>
   <p><code>for (;;)</code>, con tutte e tre le parti vuote, è un ciclo infinito: senza condizione, il C la considera sempre vera. In <code>break_continue.c</code> la dispensa lascia vuota solo la condizione, <code>for (int j = 0; ; j++)</code>, ed esce con un <code>break</code> (Missione 6).</p>
   <h4>Per chi conosce le sommatorie</h4>
   <p>Un for è una sommatoria scritta per il computer: Σ da i = 1 a n diventa <code>for (int i = 1; i &lt;= n; i++) somma = somma + …;</code>. L'inizio è l'indice in basso, la condizione è l'estremo in alto.</p></div></details>

  <div class="remember"><h3>Ricorda</h3><ul>
   <li><code>for (<span class="fp1">inizio</span>; <span class="fp2">condizione</span>; <span class="fp3">passo</span>)</code>: le tre parti sono separate da punti e virgola.</li>
   <li>Ordine: inizio (una volta), poi condizione → giro → passo, condizione → giro → passo…, finché la condizione è falsa.</li>
   <li>Ogni for si può scrivere con un while: l'inizio va prima del ciclo, il passo in fondo al giro.</li></ul></div>
 </div>
`,
  init() {
    const { $, gameBox } = LI;
    $('#g-f5a').innerHTML = gameBox('f5-for', 'm5', 'Il cartellino', 'Premi «Avanti» fino alla fine, con il for e con il while. Poi la verifica su un altro ciclo.');
    const G = $('#g-f5a .gb');
    G.innerHTML = '<div class="trace"></div><div class="tgame" hidden><h4>Ora tocca a te</h4><p>Un altro ciclo, scritto nei due modi: un conto alla rovescia di 2 in 2. Clicca ogni pezzo con il bordo. Poi la verifica.</p><div class="tg"></div></div>';
    const ended = new Set(), show = () => { G.querySelector('.tgame').hidden = false; };
    LI.codeTrace(G.querySelector('.trace'), { code: FOR, runs: RUNS, vars: ['i'],
      onEnd: ri => { ended.add(ri); if (ended.size === RUNS.length) show(); } });
    if (LI.hasStar('f5-for')) show();
    const T = G.querySelector('.tg');
    LI.exploreCheck(T, {
      svg: PIC, parts: PARTS, checks: CHECKS, star: 'f5-for', bar: false, wide: true,
      start: '<p style="margin:0">Comincia dal for, a sinistra.</p>',
      show: k => { T.querySelector('.fortwo').classList.remove('nocolor'); return H(C(PARTS[k].name), `<p style="margin:0">${WHAT[k]}</p>`); },
      onCheck: () => T.querySelector('.fortwo').classList.add('nocolor'),
      done: '<p><b>Sai leggere un for.</b> Sotto trovi la prova sulla macchina vera.</p>' });
  },
});
})(typeof window !== 'undefined' ? window : globalThis);
