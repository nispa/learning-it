/* Missione 6 di «Decisioni e cicli»: break e continue (dispensa: break e continue).
   Metafora dichiarata, una sola: una playlist. continue è come saltare alla canzone dopo;
   break è come spegnere la musica.
   1. Un for con break e continue da seguire con «Avanti» (stampa 1 3), poi la verifica su un
      while (1) con continue e break (stampa 3 6 9), cliccando le righe                         -> stella f6-bc
   Poi la prova sulla macchina vera con break_continue.c della dispensa. */
(function (root) {
const LI = root.LI;
const H = (t, b) => `<h3 style="margin-top:0">${t}</h3>${b}`;
const C = s => LI.esc(s);

/* ---- Il programma da seguire ---- */
const CODE = ['for (int n = 1; n <= 6; n++) {', '    if (n == 5) {', '        break;', '    }', '    if (n % 2 == 0) {', '        continue;', '    }', '    printf("%d ", n);', '}', 'printf("Fine\\n");'].map(C);
const STEPS = LI.codeTrace.record((s, v, print) => {
  v.n = 1; s(0, 'Inizio del for: <code>n</code> vale 1.', 'n');
  for (;;) {
    s(0, `Condizione: ${v.n} &lt;= 6? Vero: un giro.`);
    if (v.n === 5) { s(1, '5 == 5? <b>Vero</b>.'); s(2, '<code>break</code>: il ciclo finisce <b>subito</b>. Il giro con 6 non si farà mai, anche se 6 &lt;= 6.'); break; }
    s(1, `${v.n} == 5? Falso: salta il break.`);
    if (v.n % 2 === 0) { s(4, `${v.n} % 2 vale 0: ${v.n} è pari. Vero.`); s(5, '<code>continue</code>: salta il resto del giro. La printf non si fa. Si va al passo del for.'); }
    else { s(4, `${v.n} % 2 vale 1: ${v.n} è dispari. Falso: salta il continue.`); print(`${v.n} `); s(7, `Stampa ${v.n}.`); s(8, 'Fine del giro.'); }
    v.n++; s(0, `Passo: <code>n++</code>. Ora n vale ${v.n}.`, 'n');
  }
  print('Fine\n'); s(9, 'Fuori dal ciclo. Stampa «Fine». In tutto: <code>1 3 Fine</code>.');
});

/* ---- La verifica: while (1) con continue e break ---- */
const PROG = ['int i = 0;', ['w', 'while (1) {'], ['inc', '    i++;'], ['c3', '    if (i % 3 != 0) {'], ['co', '        continue;'], '    }', ['p', '    printf("%d ", i);'],
  ['c9', '    if (i >= 9) {'], ['br', '        break;'], '    }', '}', ['f', 'printf("Fine\\n");']];
const PARTS = { w: { name: 'riga 2' }, inc: { name: 'riga 3' }, c3: { name: 'riga 4' }, co: { name: 'riga 5' }, p: { name: 'riga 7' }, c9: { name: 'riga 8' }, br: { name: 'riga 9' }, f: { name: 'riga 12' } };
const WHAT = {
 w: '<code>while (1)</code>: la condizione è 1, cioè sempre vera. Da solo, questo ciclo non finirebbe mai.',
 inc: 'Aggiunge 1 a i, all\'inizio di ogni giro.',
 c3: '<code>i % 3 != 0</code>: il resto della divisione per 3 non è 0? Cioè: i <b>non</b> è un multiplo di 3?',
 co: '<code>continue</code>: salta il resto del giro e torna alla condizione del while.',
 p: 'Stampa i. Ci si arriva solo se i è un multiplo di 3. Il programma stampa <code>3 6 9</code>.',
 c9: '<code>i &gt;= 9</code>? Quando i arriva a 9 è vera.',
 br: '<code>break</code>: esce dal ciclo, anche se la condizione del while è sempre vera.',
 f: 'Stampa «Fine», dopo il ciclo.' };
const CHECKS = [
 { q: '<b>Clicca la riga che salta subito al giro dopo.</b>', a: ['co'],
   why: { w: 'Questa riga fa partire ogni giro, ma non salta niente.', inc: 'Questa aggiunge 1 a i.', c3: 'Questa è la domanda che decide <b>se</b> saltare. Il salto lo fa la riga sotto.', p: 'Questa stampa.', c9: 'Questa decide se uscire dal ciclo.', br: '<code>break</code> non va al giro dopo: esce dal ciclo.', f: 'Questa è fuori dal ciclo.' },
   ex: 'Un altro esempio: guardi una serie, e un episodio non ti piace. Lo salti e passi all\'episodio dopo: la serie continua.',
   ok: 'Giusto: <code>continue</code> salta il resto del giro (la printf e il secondo if) e torna su.' },
 { q: '<code>while (1)</code> da solo non finisce mai. <b>Clicca la riga che fa uscire dal ciclo.</b>', a: ['br'],
   why: { w: '<code>while (1)</code> non può far uscire: la sua condizione è sempre vera.', inc: 'Questa aggiunge 1 a i.', c3: 'Questa decide se saltare al giro dopo.', co: '<code>continue</code> resta nel ciclo: va al giro dopo.', p: 'Questa stampa.', c9: 'Questa è la domanda. Ad uscire è la riga sotto.', f: 'Questa è già fuori dal ciclo.' },
   ex: 'Un altro esempio: un tapis roulant che non si ferma da solo. Per scendere premi il pulsante rosso.',
   ok: 'Giusto: <code>break</code> fa uscire dal ciclo. Il programma va alla riga 12.' },
 { q: 'i vale <b>4</b>. <b>Clicca l\'ultima riga che il computer fa in quel giro.</b>', a: ['co'],
   why: { w: 'Questa è all\'inizio del giro, non alla fine.', inc: 'Questa porta i a 4, ma dopo il computer va avanti.', c3: '4 % 3 vale 1, che non è 0: la condizione è vera e il computer fa la riga sotto.',
          p: 'Con 4 non ci arriva: il <code>continue</code> salta il resto del giro.', c9: 'Con 4 non ci arriva.', br: 'Con 4 non ci arriva.', f: 'Questa si fa una volta sola, alla fine del programma.' },
   ex: 'Un altro esempio: nella playlist arriva una canzone che non ti piace. Premi «avanti» e la canzone finisce lì.',
   ok: 'Giusto: 4 non è un multiplo di 3, quindi <code>continue</code>: il giro finisce qui e si torna su.' },
 { q: 'i vale <b>9</b> e il computer fa il <code>break</code>. <b>Clicca la riga che fa subito dopo.</b>', a: ['f'],
   why: { w: 'Dopo il break il computer non torna al while: il ciclo è finito.', inc: 'Dopo il break non ci sono altri giri.', c3: 'Dopo il break non ci sono altri giri.', co: 'Dopo il break non ci sono altri giri.',
          p: 'Il 9 è già stato stampato prima del break.', br: 'Questa è la riga del <code>break</code>: la domanda chiede quella che il computer fa subito dopo.', c9: 'Questa riga si è già fatta: è vera, e per questo c\'è il break.' },
   ex: 'Un altro esempio: spegni la musica. Non passi a un\'altra canzone: la playlist è finita, e fai altro.',
   ok: 'Giusto: dopo il break il computer va alla prima riga dopo il ciclo e stampa «Fine».' }];

LI.mission('c-flusso', {
  id: 'm6', num: 6, nav: 'break, continue', title: 'Uscire e saltare: break e continue',
  desc: 'break esce da un ciclo; continue salta al giro dopo.',
  html: String.raw`
 <h1>Missione 6 · Uscire e saltare: break e continue</h1>
 <div class="goals"><h3>Cosa imparerai</h3><ul>
  <li>Come <code>break</code> fa uscire subito da un ciclo.</li>
  <li>Come <code>continue</code> salta il resto del giro e passa al giro dopo.</li></ul></div>

 <p>A volte un ciclo deve fermarsi prima, o saltare un giro. Per questo ci sono due parole. <b>È come una playlist</b>:</p>
 <ul><li><code>continue</code> è come premere «avanti»: la canzone di adesso finisce, la playlist continua con la prossima.</li>
  <li><code>break</code> è come spegnere la musica: la playlist finisce, e fai altro.</li></ul>
 <p><code>break</code> lo conosci già dallo <a href="#m3">switch</a>: fa la stessa cosa, esce. Di solito tutti e due stanno dentro un <code>if</code>. Segui il programma con «Avanti».</p>
 <div id="g-f6a"></div>

 <div class="card lock" data-until="f6-bc"><p style="margin:0">La parte successiva si apre quando finisci <b>La playlist</b>, qui sopra.</p></div>
 <div data-after="f6-bc">
  <div class="card"><h3 style="margin-top:0">Prova sulla macchina vera</h3>
   <p>In laboratorio, nella cartella <code>/lab/5_control_statements</code>, c'è <code>break_continue.c</code>. Ha due cicli: un <code>while (1)</code> e un <code>for</code> senza condizione.</p>
   <ol><li>Leggilo con vim. Per ogni ciclo trova: dove esce, e quali numeri salta.</li>
    <li>Prima di avviarlo, scrivi su un foglio le due righe che stampa. Poi compilalo in <code>bin</code> e prova.</li>
    <li>Nel for, cambia <code>j % 2 == 0</code> in <code>j % 2 == 1</code>. Cosa stampa adesso?</li></ol>
   <details><summary>Se ti blocchi</summary><p>Tutti e due i cicli saltano i pari con <code>continue</code> ed escono con <code>break</code> quando arrivano a 10: stampano <code>1 3 5 7 9</code> due volte. Con <code>j % 2 == 1</code> il for salta i dispari e stampa <code>0 2 4 6 8</code>.</p></details></div>

  <details class="deep"><summary>Approfondimenti</summary><div>
   <h4>Dalla dispensa</h4>
   <blockquote>«break termina immediatamente il ciclo più interno nel quale è contenuta»
    <cite>2cornot2c, <a href="https://github.com/TheBitPoets/2cornot2c#break-e-continue">break e continue</a></cite></blockquote>
   <h4>Il ciclo più interno</h4>
   <p>Se c'è un ciclo dentro un altro ciclo, <code>break</code> esce solo da quello in cui si trova: il ciclo fuori continua.</p>
   <h4>continue nel for e nel while</h4>
   <p>Nel <code>for</code>, <code>continue</code> salta al <b>passo</b> (per esempio <code>j++</code>) e poi alla condizione. Nel <code>while</code> salta direttamente alla condizione: se il passo era in fondo al giro, non si fa. Per questo in <code>break_continue.c</code>, nel while, c'è un <code>++i</code> prima del <code>continue</code>: senza, i resterebbe pari per sempre.</p>
   <h4>Per chi conosce gli algoritmi di ricerca</h4>
   <p>Il <code>break</code> serve a fermare una ricerca appena si trova quello che si cerca: non serve guardare il resto. Il <code>continue</code> serve a scartare i casi che non interessano, senza un if che racchiude tutto il resto del giro.</p></div></details>

  <div class="remember"><h3>Ricorda</h3><ul>
   <li><code>break</code>: esce subito dal ciclo (o dallo switch). Il programma va alla riga dopo il ciclo.</li>
   <li><code>continue</code>: salta il resto del giro e passa al giro dopo. Nel for prima fa il passo.</li>
   <li>Con <code>while (1)</code> o <code>for (;;)</code> il ciclo finisce solo con un <code>break</code>.</li></ul></div>
 </div>
`,
  init() {
    const { $, gameBox } = LI;
    $('#g-f6a').innerHTML = gameBox('f6-bc', 'm6', 'La playlist', 'Premi «Avanti» fino alla fine. Poi la verifica su un altro ciclo.');
    const G = $('#g-f6a .gb');
    G.innerHTML = '<div class="trace"></div><div class="tgame" hidden><h4>Ora tocca a te</h4><p>Un altro ciclo: stampa i multipli di 3. Clicca le righe con il bordo e leggi cosa fanno. Poi la verifica.</p><div class="tg"></div></div>';
    const show = () => { G.querySelector('.tgame').hidden = false; };
    LI.codeTrace(G.querySelector('.trace'), { code: CODE, runs: [{ label: 'Avvia', steps: STEPS }], vars: ['n'], onEnd: show });
    if (LI.hasStar('f6-bc')) show();
    LI.exploreCheck(G.querySelector('.tg'), {
      svg: LI.codeTrace.pic(PROG, 'Il ciclo dei multipli di 3'), parts: PARTS, checks: CHECKS, star: 'f6-bc', bar: false, wide: true,
      start: '<p style="margin:0">Comincia dalla riga 2.</p>',
      show: k => H(PARTS[k].name, `<p style="margin:0">${WHAT[k]}</p>`),
      done: '<p><b>Sai usare break e continue.</b> Hai completato il percorso «Decisioni e cicli»! Sotto trovi la prova sulla macchina vera e il riassunto.</p>' });
  },
});
})(typeof window !== 'undefined' ? window : globalThis);
