/* Missione 4 di «Decisioni e cicli»: while e do-while (dispensa: while, do-while).
   Metafora dichiarata, una sola: un ciclo è come un giro di pista: prima di ogni giro (while) o dopo ogni
   giro (do-while) guardi il cartello «ancora un giro?».
   1. Un conto alla rovescia da seguire con «Avanti»: while con giri = 3, while con giri = 0,
      do-while con giri = 0; poi la verifica sul forno (teglie da infornare) cliccando le righe -> stella f4-loop
   Poi la prova sulla macchina vera con while.c e do_while.c della dispensa. */
(function (root) {
const LI = root.LI;
const H = (t, b) => `<h3 style="margin-top:0">${t}</h3>${b}`;
const C = s => LI.esc(s);

/* ---- I programmi da seguire ---- */
const WHILE = g => [`int giri = ${g};`, 'while (giri > 0) {', '    printf("%d ", giri);', '    giri--;', '}', 'printf("Via!\\n");'];
const DOWHILE = g => [`int giri = ${g};`, 'do {', '    printf("%d ", giri);', '    giri--;', '} while (giri > 0);', 'printf("Via!\\n");'];
const runWhile = g => LI.codeTrace.record((s, v, print) => {
  v.giri = g; s(0, `Il computer crea <code>giri</code> e ci mette ${g}.`, 'giri');
  let n = 0;
  for (;;) {
    const ok = v.giri > 0;
    s(1, `<b>Prima</b> del giro, il cartello: <code>giri &gt; 0</code>? ${v.giri} &gt; 0 è ${ok ? '<b>vero</b>: entra nel ciclo.' : `<b>falso</b>: il ciclo finisce. ${n ? `Ha fatto ${n} giri.` : 'È falso già la prima volta: <b>nessun giro</b>.'}`}`);
    if (!ok) break;
    n++; print(`${v.giri} `); s(2, `Giro ${n}: stampa ${v.giri} e uno spazio.`);
    v.giri--; s(3, `<code>giri--</code>: toglie 1. Ora giri vale ${v.giri}.`, 'giri');
    s(4, 'La graffa chiude il ciclo: il computer <b>torna su</b> alla riga 2, a guardare il cartello.');
  }
  print('Via!\n'); s(5, 'Fuori dal ciclo: stampa «Via!».');
});
const runDo = g => LI.codeTrace.record((s, v, print) => {
  v.giri = g; s(0, `Il computer crea <code>giri</code> e ci mette ${g}.`, 'giri');
  let n = 0;
  for (;;) {
    s(1, n ? 'Il computer torna all\'inizio del ciclo, dopo <code>do</code>.' : '<code>do</code> vuol dire «fai». Il computer entra nel ciclo <b>senza controllare niente</b>.');
    n++; print(`${v.giri} `); s(2, `Giro ${n}: stampa ${v.giri} e uno spazio.`);
    v.giri--; s(3, `<code>giri--</code>: ora giri vale ${v.giri}.`, 'giri');
    const ok = v.giri > 0;
    s(4, `<b>Dopo</b> il giro, il cartello: ${v.giri} &gt; 0 è ${ok ? '<b>vero</b>: torna su per un altro giro.' : `<b>falso</b>: il ciclo finisce. ${n === 1 ? 'Ma un giro l\'ha fatto lo stesso: il do-while fa <b>sempre almeno un giro</b>.' : ''}`}`);
    if (!ok) break;
  }
  print('Via!\n'); s(5, 'Fuori dal ciclo: stampa «Via!».');
});
const RUNS = [
  { label: 'while, giri = 3', steps: runWhile(3), code: WHILE(3).map(C) },
  { label: 'while, giri = 0', steps: runWhile(0), code: WHILE(0).map(C) },
  { label: 'do-while, giri = 0', steps: runDo(0), code: DOWHILE(0).map(C) }];

/* ---- La verifica: il forno ---- */
const FORNO = ['int teglie = 0;', ['c', 'while (teglie < 3) {'], ['p', '    printf("Inforno\\n");'], ['i', '    teglie++;'], '}', ['f', 'printf("Pronto\\n");']];
const PARTS = { c: { name: 'riga 2' }, p: { name: 'riga 3' }, i: { name: 'riga 4' }, f: { name: 'riga 6' } };
const WHAT = {
 c: 'Il cartello del ciclo: <code>teglie &lt; 3</code>? Si guarda <b>prima</b> di ogni giro. Se è vero si entra, se è falso si salta alla riga dopo la graffa.',
 p: 'Stampa «Inforno». È dentro le graffe: si fa a ogni giro.',
 i: '<code>teglie++</code>: aggiunge 1. Dopo 3 giri teglie vale 3, e il cartello diventa falso.',
 f: 'Stampa «Pronto». È fuori dal ciclo: si fa una volta, quando il ciclo è finito.' };
const CHECKS = [
 { q: '<b>Clicca la riga che decide</b> se fare un altro giro.', a: ['c'],
   why: { p: 'Questa riga stampa, ma non decide niente: si fa a ogni giro.', i: 'Questa riga cambia teglie, e così prepara la risposta. Ma la domanda la fa un\'altra riga.', f: 'Questa riga è fuori dal ciclo.' },
   ex: 'Un altro esempio: mescoli la pasta finché è cotta. Prima di ogni mescolata ti chiedi «è cotta?»: è quella domanda che decide.',
   ok: 'Giusto: <code>while (teglie &lt; 3)</code> guarda la condizione prima di ogni giro.' },
 { q: 'Se cancelli una di queste righe, il ciclo <b>non finisce mai</b>. <b>Clicca quella riga.</b>', a: ['i'],
   why: { c: 'Senza la riga 2 non c\'è più un ciclo: le righe si fanno una volta sola.', p: 'Senza questa riga il ciclo non stampa, ma finisce lo stesso dopo 3 giri.', f: 'Questa riga è fuori dal ciclo: non cambia quanti giri fa.' },
   ex: 'Un altro esempio: «corri finché non hai fatto 3 giri», ma nessuno conta i giri. Non arrivi mai a 3: corri per sempre.',
   ok: 'Giusto: senza <code>teglie++</code> teglie resta 0, la condizione è sempre vera e il ciclo è <b>infinito</b>.' },
 { q: 'Ora <code>teglie</code> parte da <b>5</b> invece che da 0. <b>Clicca la prima riga che stampa.</b>', a: ['f'],
   why: { c: 'Questa riga non stampa: controlla. E con 5 dà falso.', p: '5 &lt; 3 è falso già prima del primo giro: con il <code>while</code> il computer non entra mai nel ciclo.', i: 'Questa riga non stampa, e con 5 non si fa.' },
   ex: 'Un altro esempio: «finché hai fame, mangia un biscotto». Se non hai fame già all\'inizio, non mangi nessun biscotto.',
   ok: 'Giusto: la condizione è falsa subito. Zero giri: si stampa solo «Pronto».' },
 { q: 'Ultima: il ciclo diventa un <b>do-while</b> (<code>do { … } while (teglie &lt; 3);</code>) e teglie parte da <b>5</b>. <b>Clicca la prima riga che stampa.</b>', a: ['p'],
   why: { c: 'Questa riga non stampa. E nel do-while la condizione si controlla alla <b>fine</b> del giro.', i: 'Questa riga non stampa.',
          f: 'Ci arriva, ma non per prima: il do-while fa sempre un giro prima di guardare la condizione.' },
   ex: 'Un altro esempio: assaggi la minestra e poi ti chiedi «ne voglio ancora?». Anche se la risposta è no, un cucchiaio l\'hai già mangiato.',
   ok: 'Giusto: il do-while entra senza controllare e stampa «Inforno». Solo dopo vede che 6 &lt; 3 è falso, ed esce.' }];

LI.mission('c-flusso', {
  id: 'm4', num: 4, nav: 'while', title: 'Ripetere: while e do-while',
  desc: 'I cicli while e do-while: ripetere delle righe finché una condizione è vera.',
  html: String.raw`
 <h1>Missione 4 · Ripetere: while e do-while</h1>
 <div class="goals"><h3>Cosa imparerai</h3><ul>
  <li>Cos'è un <b>ciclo</b>: righe che il programma ripete, un <b>giro</b> dopo l'altro.</li>
  <li>Come funziona <code>while</code>: controlla la condizione <b>prima</b> di ogni giro.</li>
  <li>Come funziona <code>do-while</code>: la controlla <b>dopo</b>, quindi fa sempre almeno un giro.</li></ul></div>

 <p>Un <b>ciclo</b> fa ripetere delle righe. <b>È come girare su una pista</b>: c'è un cartello «ancora un giro?» e finché la risposta è sì, si fa un altro giro.</p>
 <div class="code"><div class="ln"><span class="tx">while (condizione) {
    righe da ripetere
}</span></div></div>
 <p><code>while</code> vuol dire «finché». Il computer controlla la condizione: se è vera fa le righe tra le graffe, poi <b>torna su</b> e la controlla di nuovo. Quando è falsa, salta dopo la graffa. Segui il conto alla rovescia, poi prova gli altri due avvii.</p>
 <div id="g-f4a"></div>

 <div class="card lock" data-until="f4-loop"><p style="margin:0">La parte successiva si apre quando finisci <b>La pista</b>, qui sopra.</p></div>
 <div data-after="f4-loop">
  <div class="card"><h3 style="margin-top:0">Prova sulla macchina vera</h3>
   <p>In laboratorio, nella cartella <code>/lab/5_control_statements</code>, ci sono <code>while.c</code> e <code>do_while.c</code>.</p>
   <ol><li>Leggili con vim. Prima di avviarli, scrivi su un foglio cosa stampano. Poi compilali in <code>bin</code> e prova.</li>
    <li>In <code>while.c</code> metti <code>int i = 10;</code> al posto di <code>int i = 0;</code>. Cosa stampa? E se fai lo stesso in <code>do_while.c</code>?</li>
    <li>In <code>while.c</code> metti la riga <code>i++;</code> tra commenti. Avvialo: il ciclo non finisce mai. Per fermare il programma premi <b>Ctrl+C</b> (il tasto Ctrl insieme alla C).</li></ol>
   <details><summary>Se ti blocchi</summary><p>Tutti e due stampano <code>0 1 2 3 4 5 6 7 8 9</code>. Con <code>i = 10</code>, <code>while.c</code> non stampa nessun numero (10 &lt; 10 è falso subito), <code>do_while.c</code> stampa <code>10</code>: un giro lo fa sempre. Senza <code>i++</code>, i resta 0 e il programma stampa 0 per sempre.</p></details></div>

  <details class="deep"><summary>Approfondimenti</summary><div>
   <h4>Dalla dispensa</h4>
   <blockquote>«Se la condizione è inizialmente falsa il blocco non viene mai eseguito.»
    <cite>2cornot2c, <a href="https://github.com/TheBitPoets/2cornot2c#while">while</a></cite></blockquote>
   <blockquote>«il blocco di istruzioni nel ciclo viene eseguito almeno una volta»
    <cite>2cornot2c, <a href="https://github.com/TheBitPoets/2cornot2c#do-while">do-while</a></cite></blockquote>
   <h4>Il punto e virgola del do-while</h4>
   <p>Dopo <code>} while (condizione)</code> nel do-while ci vuole il punto e virgola. Dopo <code>while (condizione)</code> del while normale, invece, <b>no</b>: <code>while (i &lt; 10);</code> è un ciclo che ripete «niente» per sempre, e le righe tra graffe sotto non sono più nel ciclo.</p>
   <h4>Quando si usa il do-while</h4>
   <p>Quando qualcosa va fatto almeno una volta prima di poter decidere: per esempio chiedere un numero con <code>scanf</code> e richiederlo finché non è giusto.</p>
   <h4>Per chi conosce i metodi iterativi</h4>
   <p>Un ciclo while è la forma di ogni metodo iterativo: «finché l'errore è più grande della tolleranza, fai un altro passo». La condizione deve diventare falsa prima o poi, altrimenti il calcolo non termina.</p></div></details>

  <div class="remember"><h3>Ricorda</h3><ul>
   <li><code>while (condizione) { … }</code>: controlla <b>prima</b> di ogni giro. Se è falsa già all'inizio, zero giri.</li>
   <li><code>do { … } while (condizione);</code>: controlla <b>dopo</b>. Almeno un giro c'è sempre.</li>
   <li>Dentro il ciclo qualcosa deve cambiare la condizione. Altrimenti il ciclo è <b>infinito</b>: nel terminale si ferma con Ctrl+C.</li></ul></div>
 </div>
`,
  init() {
    const { $, gameBox } = LI;
    $('#g-f4a').innerHTML = gameBox('f4-loop', 'm4', 'La pista', 'Premi «Avanti» fino alla fine, con tutti e tre gli avvii. Poi la verifica su un altro ciclo.');
    const G = $('#g-f4a .gb');
    G.innerHTML = '<div class="trace"></div><div class="tgame" hidden><h4>Ora tocca a te</h4><p>Un altro ciclo: un forno che inforna tre teglie. Clicca le righe con il bordo e leggi cosa fanno. Poi la verifica.</p><div class="tg"></div></div>';
    const ended = new Set(), show = () => { G.querySelector('.tgame').hidden = false; };
    LI.codeTrace(G.querySelector('.trace'), { code: RUNS[0].code, runs: RUNS, vars: ['giri'],
      onEnd: ri => { ended.add(ri); if (ended.size === RUNS.length) show(); } });
    if (LI.hasStar('f4-loop')) show();
    LI.exploreCheck(G.querySelector('.tg'), {
      svg: LI.codeTrace.pic(FORNO, 'Il programma del forno'), parts: PARTS, checks: CHECKS, star: 'f4-loop', bar: false, wide: true,
      start: '<p style="margin:0">Comincia dalla riga 2.</p>',
      show: k => H(PARTS[k].name, `<p style="margin:0">${WHAT[k]}</p>`),
      done: '<p><b>Sai seguire un ciclo while.</b> Sotto trovi la prova sulla macchina vera.</p>' });
  },
});
})(typeof window !== 'undefined' ? window : globalThis);
