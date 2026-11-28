/* Missione 3 di «Decisioni e cicli»: switch (dispensa: switch).
   Metafora dichiarata, una sola: uno switch è come i pulsanti di un ascensore: il valore dice a quale
   piano (case) scendere; break è la porta che si apre per uscire.
   1. Uno switch da seguire con «Avanti» (un menu di un gioco: tasto 'G', 'r', 'x'), poi la verifica
      su un altro switch, con un break che manca (livelli 1, 2, 3)                                -> stella f3-sw
   Poi la prova sulla macchina vera con switch.c della dispensa. */
(function (root) {
const LI = root.LI;
const H = (t, b) => `<h3 style="margin-top:0">${t}</h3>${b}`;
const C = s => LI.esc(s);

/* ---- Il programma da seguire: il menu di un gioco ---- */
const CODE = rest => [`char tasto = '${rest}';`, 'switch (tasto) {', "    case 'g':", "    case 'G':", '        printf("Gioca\\n");', '        break;',
  "    case 'r':", '        printf("Regole\\n");', '        break;', '    default:', '        printf("Tasto sbagliato\\n");', '}', 'printf("Fine\\n");'];
const run = t => LI.codeTrace.record((s, v, print) => {
  v.tasto = `'${t}'`; s(0, `La variabile <code>tasto</code> è un <code>char</code> e contiene <code>'${t}'</code>. Per il computer è un numero: il suo codice ASCII.`, 'tasto');
  s(1, `<code>switch (tasto)</code>: guarda il valore di <code>tasto</code>, <code>'${t}'</code>, e cerca un <code>case</code> con lo stesso valore. Non controlla i case uno alla volta come un if: <b>salta</b> direttamente lì.`);
  if (t === 'G') {
    s(3, `Trovato: <code>case 'G':</code>. Il computer entra qui. (Il <code>case 'g':</code> sopra è vuoto: serve per far fare la stessa cosa alla g minuscola e alla G maiuscola.)`);
    print('Gioca\n'); s(4, 'Stampa «Gioca».');
    s(5, '<code>break</code>: esce subito dallo switch. Le righe dei case sotto non si fanno.');
  } else if (t === 'r') {
    s(6, "Trovato: <code>case 'r':</code>. Le righe del case 'g' e 'G' si saltano.");
    print('Regole\n'); s(7, 'Stampa «Regole».');
    s(8, '<code>break</code>: esce dallo switch.');
  } else {
    s(9, `Nessun case vale <code>'${t}'</code>. Allora il computer va a <code>default:</code>, la strada per tutti gli altri valori.`);
    print('Tasto sbagliato\n'); s(10, 'Stampa «Tasto sbagliato». Dopo c\'è la graffa che chiude lo switch: qui il break non serve.');
  }
  print('Fine\n'); s(12, 'Fuori dallo switch: questa riga si fa sempre. Stampa «Fine».');
});
const RUNS = ['G', 'r', 'x'].map(t => ({ label: `Avvia con tasto = '${t}'`, steps: run(t), code: CODE(t).map(C) }));

/* ---- La verifica: un altro switch, con un break che manca ---- */
const LIV = ['int livello; // il valore cambia in ogni domanda', 'switch (livello) {', '    case 1:', ['p1', '        printf("Facile\\n");'], ['b1', '        break;'],
  '    case 2:', ['p2', '        printf("Medio\\n");'], '    case 3:', ['p3', '        printf("Difficile\\n");'], ['b3', '        break;'],
  '    default:', ['pd', '        printf("Livello sconosciuto\\n");'], '}'];
const PARTS = { p1: { name: 'riga 4' }, b1: { name: 'riga 5' }, p2: { name: 'riga 7' }, p3: { name: 'riga 9' }, b3: { name: 'riga 10' }, pd: { name: 'riga 12' } };
const WHAT = {
 p1: 'Stampa «Facile». Si arriva qui con <code>livello</code> uguale a 1.',
 b1: '<code>break</code>: esce dallo switch. Dopo «Facile» il programma va oltre la graffa finale.',
 p2: 'Stampa «Medio». Si arriva qui con <code>livello</code> uguale a 2. <b>Guarda bene la riga sotto</b>: dopo questa printf non c\'è un break.',
 p3: 'Stampa «Difficile». Si arriva qui con <code>livello</code> uguale a 3… e non solo.',
 b3: '<code>break</code>: esce dallo switch dopo «Difficile».',
 pd: 'Stampa «Livello sconosciuto»: è la strada di <code>default</code>, per ogni valore che non ha un suo case.' };
const notPrint = 'Questa riga è un <code>break</code>, non stampa niente.';
const CHECKS = [
 { q: 'livello vale <b>2</b>. <b>Clicca la prima riga che stampa.</b>', a: ['p2'],
   why: { p1: 'Questa è la strada di <code>case 1</code>: con 2 il computer la salta.', b1: notPrint, p3: 'Ci si arriva, ma non per prima: prima c\'è la riga 7.', b3: notPrint, pd: 'C\'è un <code>case 2</code>, quindi il default non serve.' },
   ex: 'Un altro esempio: in ascensore premi il 2 e scendi al secondo piano, non al primo.',
   ok: 'Giusto: lo switch salta a <code>case 2:</code> e stampa «Medio».' },
 { q: 'Sempre con livello <b>2</b>. Dopo «Medio» non c\'è <code>break</code>. <b>Clicca la riga che stampa subito dopo.</b>', a: ['p3'],
   why: { p1: 'Il programma va avanti verso il basso, non torna indietro.', b1: notPrint, b3: notPrint,
          p2: 'Questa è la riga di «Medio», che si è appena fatta. La domanda chiede quella dopo.',
          pd: 'Prima del default c\'è il <code>break</code> della riga 10, che fa uscire.' },
   ex: 'Un altro esempio: una fila di tessere del domino. Se nessuna barriera le ferma, cade anche la tessera dopo.',
   ok: 'Giusto: senza break il computer continua con le righe del case dopo, anche se il valore è diverso. Stampa anche «Difficile», poi il break della riga 10 lo fa uscire.' },
 { q: 'livello vale <b>7</b>. <b>Clicca la riga che stampa.</b>', a: ['pd'],
   why: { p1: 'Non c\'è un <code>case 7</code>: il computer non entra in case 1.', b1: notPrint, p2: 'Non c\'è un <code>case 7</code>.', p3: 'Non c\'è un <code>case 7</code>.', b3: notPrint },
   ex: 'Un altro esempio: un distributore con i tasti 1, 2 e 3. Premi il 7: il display dice «scelta non valida».',
   ok: 'Giusto: nessun case vale 7, quindi si va a <code>default</code>.' },
 { q: 'livello vale <b>1</b>. <b>Clicca la riga che fa uscire dallo switch.</b>', a: ['b1'],
   why: { p1: 'Questa stampa «Facile», ma non fa uscire.', p2: 'Con 1 il computer non arriva qui: esce prima.', p3: 'Con 1 il computer non arriva qui.',
          b3: 'Anche questo è un break, ma con 1 il computer esce prima, alla riga 5.', pd: 'Con 1 il computer non arriva qui.' },
   ex: 'Un altro esempio: scendi al primo piano e la porta dell\'ascensore si apre: esci subito, senza fermarti agli altri piani.',
   ok: 'Giusto: dopo «Facile» il <code>break</code> della riga 5 fa uscire dallo switch.' }];

LI.mission('c-flusso', {
  id: 'm3', num: 3, nav: 'switch', title: 'Tante strade: switch',
  desc: 'switch, case, break, default: saltare alla strada giusta secondo un valore intero.',
  html: String.raw`
 <h1>Missione 3 · Tante strade: switch</h1>
 <div class="goals"><h3>Cosa imparerai</h3><ul>
  <li>Come <code>switch</code> salta al <code>case</code> con lo stesso valore.</li>
  <li>A cosa serve <code>break</code>, e cosa succede se manca.</li>
  <li>Quando si fa <code>default</code>.</li></ul></div>

 <p>Quando le strade sono tante e dipendono da un valore preciso (un tasto, un numero del menu), invece di tanti <code>else if</code> si può usare <code>switch</code>. <b>È come i pulsanti di un ascensore</b>: il valore dice a quale piano scendere. Ogni piano è un <code>case</code>. Il <code>break</code> è la porta che si apre per uscire.</p>
 <div class="code"><div class="ln"><span class="tx">switch (valore) {
    case 1:
        righe per il valore 1
        break;
    case 2:
        righe per il valore 2
        break;
    default:
        righe per tutti gli altri valori
}</span></div></div>
 <p>Il valore deve essere un numero <b>intero</b>: va bene anche un <code>char</code>, che per il computer è un numero (<a href="?progetto=c-dati#m5">Dati e operatori, Missione 5</a>). Dopo <code>case</code> si scrive un valore fisso, non una variabile. Segui il programma con tutti e tre i tasti.</p>
 <div id="g-f3a"></div>

 <div class="card lock" data-until="f3-sw"><p style="margin:0">La parte successiva si apre quando finisci <b>L'ascensore</b>, qui sopra.</p></div>
 <div data-after="f3-sw">
  <div class="card"><h3 style="margin-top:0">Prova sulla macchina vera</h3>
   <p>In laboratorio, nella cartella <code>/lab/5_control_statements</code>, c'è <code>switch.c</code>. Chiede una lettera: scrivila e premi Invio.</p>
   <ol><li>Leggilo con vim. Quale variabile aumenta con <code>A</code>? E con <code>b</code>? E con <code>z</code>?</li>
    <li>Compilalo in <code>bin</code> e avvialo. Guarda i numeri della prima riga stampata: sono quelli che ti aspettavi?</li>
    <li>Togli il <code>break</code> del <code>case 'b'</code> e <code>case 'B'</code>. Ricompila e prova con <code>b</code>: cosa cambia?</li></ol>
   <details><summary>Se ti blocchi</summary><p>Con <code>A</code> aumenta <code>a</code>, con <code>b</code> aumenta <code>b</code>, con <code>z</code> aumenta <code>other</code>. I numeri della prima riga possono essere qualsiasi: le quattro variabili non hanno un valore iniziale, e la memoria contiene quello che c'era prima. Scrivi <code>int a = 0, b = 0, c = 0, other = 0;</code> e saranno tutti 0. Senza il break, con <code>b</code> aumentano sia <code>b</code> sia <code>c</code>.</p></details></div>

  <details class="deep"><summary>Approfondimenti</summary><div>
   <h4>Dalla dispensa</h4>
   <blockquote>«la mancanza di break determina il proseguimento dell'esecuzione del codice associato al case successivo»
    <cite>2cornot2c, <a href="https://github.com/TheBitPoets/2cornot2c#switch">switch</a></cite></blockquote>
   <h4>switch o if?</h4>
   <p>Ogni switch si può scrivere con <code>if</code> ed <code>else if</code>. Il contrario no: lo switch confronta solo con valori interi fissi, quindi non può chiedere <code>eta &lt; 18</code>. Lo switch è comodo per i menu: si legge meglio.</p>
   <h4>Il default non deve essere per forza l'ultimo</h4>
   <p>La dispensa ricorda che <code>default</code> può stare in qualunque punto dello switch. Se non è l'ultimo, gli serve il suo <code>break</code>, come agli altri case.</p>
   <h4>Per chi conosce le tabelle</h4>
   <p>Con molti case vicini (1, 2, 3, …) il compilatore spesso costruisce una tabella di indirizzi: il valore è l'indice, e il salto è immediato, senza confrontare un case alla volta.</p></div></details>

  <div class="remember"><h3>Ricorda</h3><ul>
   <li><code>switch (valore)</code> salta al <code>case</code> con lo stesso valore. Il valore deve essere intero (anche un <code>char</code>).</li>
   <li><code>break</code> esce dallo switch. <b>Senza break</b> si continua con le righe del case sotto.</li>
   <li><code>default</code> è la strada per tutti i valori che non hanno un case.</li></ul></div>
 </div>
`,
  init() {
    const { $, gameBox } = LI;
    $('#g-f3a').innerHTML = gameBox('f3-sw', 'm3', 'L\'ascensore', 'Premi «Avanti» fino alla fine, con tutti e tre i tasti. Poi la verifica su un altro switch.');
    const G = $('#g-f3a .gb');
    G.innerHTML = '<div class="trace"></div><div class="tgame" hidden><h4>Ora tocca a te</h4><p>Un altro switch, per scegliere il livello di un gioco. Clicca le righe con il bordo e leggi cosa fanno. Poi la verifica.</p><div class="tg"></div></div>';
    const ended = new Set(), show = () => { G.querySelector('.tgame').hidden = false; };
    LI.codeTrace(G.querySelector('.trace'), { code: RUNS[0].code, runs: RUNS, vars: ['tasto'],
      onEnd: ri => { ended.add(ri); if (ended.size === RUNS.length) show(); } });
    if (LI.hasStar('f3-sw')) show();
    LI.exploreCheck(G.querySelector('.tg'), {
      svg: LI.codeTrace.pic(LIV, 'Lo switch dei livelli'), parts: PARTS, checks: CHECKS, star: 'f3-sw', bar: false, wide: true,
      start: '<p style="margin:0">Comincia dalla riga 4.</p>',
      show: k => H(PARTS[k].name, `<p style="margin:0">${WHAT[k]}</p>`),
      done: '<p><b>Sai seguire uno switch.</b> Sotto trovi la prova sulla macchina vera.</p>' });
  },
});
})(typeof window !== 'undefined' ? window : globalThis);
