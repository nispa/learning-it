/* Missione 1 di «Funzioni e memoria»: il passaggio per valore e lo stack (dispensa: Passaggio di parametri
   per valore). C-Quest, Missione 3 ha già spiegato che il parametro è una copia: qui si vede DOVE sta la copia
   (un'altra scatola, con un altro indirizzo, nella zona della funzione) e che la zona sparisce alla fine.
   Metafora dichiarata, una sola: la zona della funzione è come un foglio di brutta, che alla fine si butta.
   1. Un programma da seguire con «Avanti» (monete, aggiungi); poi la verifica su un altro programma
      (punti, vite, cambia), cliccando le scatole -> stella g1-copia
   Poi la prova sulla macchina vera con /lab/9_functions/1_functions.c. */
(function (root) {
const LI = root.LI;
const H = (t, b) => `<h3 style="margin-top:0">${t}</h3>${b}`;
const C = s => LI.esc(s);
const { of } = LI.memBoxes;

/* ---- Il programma da seguire ---- */
const CODE = ['int aggiungi(int n, int quanti);', 'int main(void) {', '    int monete = 10;', '    int tot = aggiungi(monete, 5);', '    printf("%d %d\\n", monete, tot);', '}',
  'int aggiungi(int n, int quanti) {', '    n = n + quanti;', '    return n;', '}'].map(C);
const MAIN = [{ a: '0x7F0C', n: 'monete' }, { a: '0x7F08', n: 'tot' }], FUN = [{ a: '0x7E0C', n: 'n' }, { a: '0x7E08', n: 'quanti' }];
const mem = (v, hi) => LI.memBoxes.zones([{ t: 'Stack · zona di <code>main</code>', cells: of(MAIN, v, hi) },
  ...(v.n === undefined ? [] : [{ t: 'Stack · zona di <code>aggiungi</code> (più in basso)', cells: of(FUN, v, hi) }])], 'La memoria: lo stack');
const STEPS = LI.codeTrace.record((s, v, print) => {
  v.monete = 10; s(2, 'Il programma parte da <code>main</code>. Il computer gli prepara una zona nello <b>stack</b>, la memoria delle variabili locali, e ci crea <code>monete</code> = 10.', 'monete');
  s(3, 'Chiamata: <code>aggiungi(monete, 5)</code>. main si ferma su questa riga e aspetta.');
  v.n = 10; v.quanti = 5; s(6, 'Il computer prepara la zona di <code>aggiungi</code>, <b>sotto</b> quella di main: lo stack cresce verso il basso, verso indirizzi più piccoli. Crea i parametri <code>n</code> e <code>quanti</code> e ci <b>copia</b> 10 e 5. Guarda l\'indirizzo di n: è un\'altra scatola, non monete.', ['n', 'quanti']);
  v.n = 15; s(7, '<code>n = n + quanti;</code> n diventa 15. Cambia la copia: monete, nella zona di main, resta 10.', 'n');
  s(8, '<code>return n;</code> restituisce 15 a chi ha chiamato, cioè a main.');
  v.n = undefined; v.quanti = undefined; s(9, 'La funzione finisce: la sua zona dello stack <b>sparisce</b>, con n e quanti dentro. Il computer torna in main, sulla riga della chiamata.');
  v.tot = 15; s(3, 'Il valore restituito, 15, va in <code>tot</code>.', 'tot');
  print('10 15\n'); s(4, 'Stampa 10 15: monete non è cambiata, tot ha il risultato.');
});

/* ---- La verifica: un altro programma, fermo un attimo prima del return ---- */
const PROG = ['int cambia(int x, int y);', 'int main(void) {', '    int punti = 7;', '    int vite = 3;', '    int r = cambia(punti, vite);', '}', 'int cambia(int x, int y) {', '    x = x * 2;', '    y = 0;', '    return x + y;   /* il computer è fermo qui */', '}'];
const ZONES = [{ t: 'Stack · zona di <code>main</code>', cells: [{ a: '0x7F0C', n: 'punti', v: '7', id: 'punti' }, { a: '0x7F08', n: 'vite', v: '3', id: 'vite' }, { a: '0x7F04', n: 'r', id: 'r' }] },
  { t: 'Stack · zona di <code>cambia</code>', cells: [{ a: '0x7E0C', n: 'x', v: '14', id: 'x' }, { a: '0x7E08', n: 'y', v: '0', id: 'y' }] }];
const PARTS = { punti: { name: 'punti' }, vite: { name: 'vite' }, r: { name: 'r' }, x: { name: 'x' }, y: { name: 'y' } };
const WHAT = {
 punti: 'Una variabile di main. Vale 7.', vite: 'Una variabile di main. Vale 3.',
 r: 'Una variabile di main. Non ha ancora un valore: lo riceverà quando la chiamata finisce.',
 x: 'Il primo parametro di cambia. Ora vale 14.', y: 'Il secondo parametro di cambia. Ora vale 0.' };
const MAINW = 'Questa scatola è nella zona di main: resta finché main non finisce.';
const CHECKS = [
 { q: '<b>Clicca la copia di <code>punti</code>.</b>', a: ['x'],
   why: { punti: 'Questa è punti stessa, nella zona di main.', vite: 'Questa è vite, nella zona di main.', r: 'r è in main, e aspetta il risultato.', y: 'y riceve il <b>secondo</b> valore della chiamata: è la copia di vite.' },
   ex: 'Un altro esempio: copi un numero di telefono dalla rubrica su un post-it. Il post-it è un altro foglio: se ci scarabocchi sopra, la rubrica non cambia.',
   ok: 'Giusto: x ha ricevuto 7, poi è diventata 14. Ha un altro indirizzo: è un\'altra scatola.' },
 { q: '<code>y = 0;</code> ha cambiato una sola scatola. <b>Clicca quella.</b>', a: ['y'],
   why: { vite: 'y è una copia: vite resta 3.', punti: 'punti non è nemmeno nella riga.', x: 'x è cambiata con la riga prima, <code>x = x * 2;</code>.', r: 'r non ha ancora un valore.' },
   ex: 'Un altro esempio: correggi un errore sulla fotocopia di un compito. L\'originale, sulla cattedra, ha ancora l\'errore.',
   ok: 'Giusto: y vale 0; vite, in main, vale ancora 3.' },
 { q: 'Ora <code>return x + y;</code>. <b>Clicca la scatola che riceverà il valore.</b>', a: ['r'],
   why: { x: 'x è nella zona di cambia, che sta per sparire.', y: 'y è nella zona di cambia, che sta per sparire.', punti: 'punti resta 7: il valore va nella variabile a sinistra dell\'uguale, nella riga della chiamata.', vite: 'vite resta 3: il valore va nella variabile a sinistra dell\'uguale.' },
   ex: 'Un altro esempio: fai un conto sul foglio di brutta, poi scrivi solo il risultato sul foglio del compito.',
   ok: 'Giusto: r riceve 14 + 0 = 14.' },
 { q: 'La funzione finisce. <b>Clicca una scatola che sparisce.</b>', a: ['x', 'y'],
   why: { punti: MAINW, vite: MAINW, r: MAINW },
   ex: 'Un altro esempio: finito il conto, il foglio di brutta si butta. Il foglio del compito resta.',
   ok: 'Giusto: x e y sono nella zona di cambia, e la zona sparisce quando la funzione finisce.' }];

LI.mission('c-memoria', {
  id: 'm1', num: 1, nav: 'Copie e stack', title: 'Le copie e lo stack',
  desc: 'Dove sta la copia di un parametro: una scatola nuova nella zona della funzione, che sparisce quando la funzione finisce.',
  html: String.raw`
 <h1>Missione 1 · Le copie e lo stack</h1>
 <div class="goals"><h3>Cosa imparerai</h3><ul>
  <li>Dove stanno le variabili di una funzione: nello <b>stack</b>, in una zona che il computer prepara a ogni chiamata.</li>
  <li>Che il parametro è una <b>scatola nuova</b>, con un altro indirizzo: per questo cambiarlo non cambia la variabile del chiamante.</li>
  <li>Che la zona della funzione <b>sparisce</b> quando la funzione finisce.</li></ul></div>

 <p>Nella <a href="?progetto=c-base#m3">Missione 3 di C-Quest</a> hai visto che un parametro riceve una copia del valore. Ora guardi la memoria, con gli indirizzi. Quando chiami una funzione, il computer le prepara una zona di memoria. <b>È come un foglio di brutta</b>: ci copia i dati, la funzione fa i suoi conti, il risultato torna a chi ha chiamato, e il foglio si butta. Segui il programma con «Avanti».</p>
 <div id="g-g1a"></div>

 <div class="card lock" data-until="g1-copia"><p style="margin:0">La parte successiva si apre quando finisci <b>Il foglio di brutta</b>, qui sopra.</p></div>
 <div data-after="g1-copia">
  <div class="card"><h3 style="margin-top:0">Prova sulla macchina vera</h3>
   <p>In laboratorio, nella cartella <code>/lab/9_functions</code>, c'è <code>1_functions.c</code>.</p>
   <ol><li>Leggilo con vim. Prima di avviarlo, scrivi su un foglio quanto valgono <code>valore</code> e <code>risultato</code> alla fine.</li>
    <li>Compilalo in <code>bin</code> e avvialo. Confronta <code>&amp;valore</code> e <code>&amp;valore_f</code>: sono uguali? Quale è più piccolo?</li>
    <li>Nella chiamata metti 10 al posto di 3. Cosa cambia, e cosa resta uguale?</li></ol>
   <details><summary>Se ti blocchi</summary><p><code>valore</code> resta 100 e <code>risultato</code> vale 103. Gli indirizzi sono diversi: <code>valore_f</code> è un'altra scatola, nella zona di <code>incrementa</code>, e di solito ha l'indirizzo più piccolo, perché lo stack cresce verso il basso. Con 10, risultato vale 110 e valore resta 100. L'indirizzo di valore_f è lo stesso a ogni giro del ciclo: è sempre la stessa scatola.</p></details></div>

  <details class="cpp"><summary>E in C++?</summary><div>
   <p>In C++ un parametro può essere un <b>riferimento</b> (<code>int &amp;n</code>): allora non c'è la copia, e la funzione lavora sulla scatola del chiamante. Lo vedi in <a href="?progetto=cpp-base#m2">Dal C al C++, Missione 2</a>.</p></div></details>

  <details class="deep"><summary>Approfondimenti</summary><div>
   <h4>Dalla dispensa</h4>
   <blockquote>«I parametri di ingresso di una funzione sono passati sempre per valore»
    <cite>2cornot2c, <a href="https://github.com/TheBitPoets/2cornot2c#passaggio-di-parametri-per-valore">Passaggio di parametri per valore</a></cite></blockquote>
   <h4>Cosa c'è ancora nella zona</h4>
   <p>Oltre ai parametri e alle variabili locali, nella zona di una funzione il computer scrive anche l'<b>indirizzo di ritorno</b>: il punto di main da cui ripartire quando la funzione finisce. Nei disegni non c'è, per non riempirli.</p>
   <h4>Restituire una variabile locale</h4>
   <p><code>return n;</code> va bene: restituisce una copia del valore. Restituire l'<b>indirizzo</b> di una variabile locale (<code>return &amp;n;</code>) invece è un errore: quando la funzione finisce, quella scatola non c'è più. gcc ti avvisa con un warning.</p>
   <h4>Per chi conosce le funzioni composte</h4>
   <p>Per calcolare f(g(x)) serve prima g. Nello stack la zona di g si apre dopo quella di f e si chiude prima: l'ultima zona aperta è la prima a chiudersi. Per questo si chiama <i>stack</i>, «pila»: come una pila di piatti, si prende sempre quello in cima.</p></div></details>

  <div class="remember"><h3>Ricorda</h3><ul>
   <li>A ogni chiamata il computer prepara una <b>zona nello stack</b> per la funzione: parametri e variabili locali.</li>
   <li>Il parametro è una <b>scatola nuova</b>, con un altro indirizzo: riceve una copia del valore.</li>
   <li>Cambiare il parametro <b>non</b> cambia la variabile del chiamante.</li>
   <li>Quando la funzione finisce, la sua zona sparisce. Resta solo il valore del <code>return</code>.</li></ul></div>
 </div>
`,
  init() {
    const { $, gameBox } = LI;
    $('#g-g1a').innerHTML = gameBox('g1-copia', 'm1', 'Il foglio di brutta', 'Premi «Avanti» fino alla fine. Poi la verifica su un altro programma.');
    const G = $('#g-g1a .gb');
    G.innerHTML = `<div class="trace"></div><div class="tgame" hidden><h4>Ora tocca a te</h4><p>Un altro programma. Il computer è dentro <code>cambia</code>, fermo un attimo prima del <code>return</code>:</p>${LI.codeTrace.pic(PROG, 'Il programma della verifica')}<p>Questa è la memoria in quel momento. Clicca ogni scatola e leggi cos'è. Poi la verifica.</p><div class="tg"></div></div>`;
    const show = () => { G.querySelector('.tgame').hidden = false; };
    LI.codeTrace(G.querySelector('.trace'), { code: CODE, runs: [{ label: 'Avvia', steps: STEPS }], mem, onEnd: show });
    if (LI.hasStar('g1-copia')) show();
    LI.exploreCheck(G.querySelector('.tg'), {
      svg: LI.memBoxes.zones(ZONES, 'La memoria del programma della verifica'), parts: PARTS, checks: CHECKS, star: 'g1-copia', bar: false,
      start: '<p style="margin:0">Comincia da punti.</p>',
      show: k => H(PARTS[k].name, `<p style="margin:0">${WHAT[k]}</p>`),
      done: '<p><b>Sai dove sta la copia.</b> Sotto trovi la prova sulla macchina vera.</p>' });
  },
});
})(typeof window !== 'undefined' ? window : globalThis);
