/* Missione 2 di «Funzioni e memoria»: il passaggio per indirizzo (dispensa: Passaggio di parametri per indirizzo).
   Metafora dichiarata, una sola: passare l'indirizzo è come dare a qualcuno l'indirizzo di casa tua invece di
   una foto della casa: con l'indirizzo può venire a cambiare le cose.
   1. Un programma da seguire con «Avanti», in due avvii (ricarica con int *p, e lo stesso con int c che non
      funziona); poi la verifica su scambia(&x, &y), cliccando le righe -> stella g2-ind
   Poi la prova sulla macchina vera con /lab/9_functions/2_functions.c. */
(function (root) {
const LI = root.LI;
const H = (t, b) => `<h3 style="margin-top:0">${t}</h3>${b}`;
const C = s => LI.esc(s);
const { of } = LI.memBoxes;

/* ---- Il programma da seguire, in due avvii ---- */
const CODE_P = ['void ricarica(int *p, int quanti);', 'int main(void) {', '    int credito = 2;', '    ricarica(&credito, 10);', '    printf("%d\\n", credito);', '}', 'void ricarica(int *p, int quanti) {', '    *p = *p + quanti;', '}'].map(C);
const CODE_V = ['void ricarica(int c, int quanti);', 'int main(void) {', '    int credito = 2;', '    ricarica(credito, 10);', '    printf("%d\\n", credito);', '}', 'void ricarica(int c, int quanti) {', '    c = c + quanti;', '}'].map(C);
const MAIN = [{ a: '0x7F0C', n: 'credito' }];
const FUN_P = [{ a: '0x7E08', n: 'p', ptr: 1 }, { a: '0x7E04', n: 'quanti' }], FUN_V = [{ a: '0x7E08', n: 'c' }, { a: '0x7E04', n: 'quanti' }];
const mem = (v, hi) => LI.memBoxes.zones([{ t: 'Stack · zona di <code>main</code>', cells: of(MAIN, v, hi) },
  ...(v.quanti === undefined ? [] : [{ t: 'Stack · zona di <code>ricarica</code>', cells: of('p' in v ? FUN_P : FUN_V, v, hi) }])], 'La memoria: lo stack');
const runP = LI.codeTrace.record((s, v, print) => {
  v.credito = 2; s(2, 'In main, <code>credito</code> vale 2.', 'credito');
  s(3, '<code>ricarica(&amp;credito, 10);</code> Questa volta non si passa il valore di credito: si passa il suo <b>indirizzo</b>, <code>0x7F0C</code>.');
  v.p = '0x7F0C'; v.quanti = 10; s(6, 'Nella zona di ricarica, il parametro <code>p</code> è un puntatore: riceve una copia dell\'indirizzo. È sempre una copia, ma un indirizzo porta alla scatola vera: la freccia va da p a credito, nella zona di main.', ['p', 'quanti']);
  v.credito = 12; s(7, '<code>*p</code> è la scatola dove punta p: credito. <code>*p + quanti</code> fa 2 + 10 = 12, e si scrive <b>in credito</b>.', 'credito');
  v.p = undefined; v.quanti = undefined; s(8, 'La funzione finisce: spariscono p e quanti. credito, in main, resta 12.');
  print('12\n'); s(4, 'Stampa 12: la funzione ha cambiato la variabile del chiamante.');
});
const runV = LI.codeTrace.record((s, v, print) => {
  v.credito = 2; s(2, 'In main, <code>credito</code> vale 2.', 'credito');
  s(3, '<code>ricarica(credito, 10);</code> si passa il <b>valore</b> di credito, 2.');
  v.c = 2; v.quanti = 10; s(6, 'Il parametro <code>c</code> è un int: una scatola nuova con una copia di 2. Nessuna freccia.', ['c', 'quanti']);
  v.c = 12; s(7, '<code>c = c + quanti;</code> cambia la copia: c vale 12.', 'c');
  v.c = undefined; v.quanti = undefined; s(8, 'La funzione finisce e la copia sparisce, con il suo 12.');
  print('2\n'); s(4, 'Stampa 2: credito non è cambiato. Il lavoro della funzione è andato perso.');
});
const RUNS = [{ label: 'Con l\'indirizzo', steps: runP, code: CODE_P }, { label: 'Con il valore', steps: runV, code: CODE_V }];

/* ---- La verifica: scambia ---- */
const PROG = ['void scambia(int *a, int *b) {', ['s1', '    int t = *a;'], ['s2', '    *a = *b;'], ['s3', '    *b = t;'], '}', 'int main(void) {', '    int x = 1, y = 2;', '    scambia(&x, &y);', '    printf("%d %d\\n", x, y);', '}'];
const ZONES = [{ t: 'Stack · zona di <code>main</code>', cells: [{ a: '0x7F0C', n: 'x', v: '1' }, { a: '0x7F08', n: 'y', v: '2' }] },
  { t: 'Stack · zona di <code>scambia</code>', cells: [{ a: '0x7E08', n: 'a', v: '0x7F0C', ptr: 1 }, { a: '0x7E00', n: 'b', v: '0x7F08', ptr: 1 }, { a: '0x7DFC', n: 't' }] }];
const PARTS = { s1: { name: 'riga 2' }, s2: { name: 'riga 3' }, s3: { name: 'riga 4' } };
const WHAT = {
 s1: 'Crea <code>t</code>, una scatola di scambia, e ci mette <code>*a</code>: il valore della scatola dove punta a.',
 s2: 'A sinistra <code>*a</code>, a destra <code>*b</code>: tutti e due con l\'asterisco.',
 s3: 'A sinistra <code>*b</code>, a destra <code>t</code>.' };
const CHECKS = [
 { q: '<b>Clicca la riga che cambia <code>x</code>.</b>', a: ['s2'],
   why: { s1: 'Questa <b>legge</b> x (con <code>*a</code>) e copia 1 in t: x non cambia.', s3: '<code>*b</code> è la scatola dove punta b: è y, non x.' },
   ex: 'Un altro esempio: hai l\'indirizzo di casa di Lia e quello di Teo. «Porta a casa di Lia quello che c\'è a casa di Teo»: cambia la casa di Lia.',
   ok: 'Giusto: a punta a x, quindi <code>*a = *b;</code> scrive in x il valore di y: 2.' },
 { q: '<b>Clicca la riga che cambia <code>y</code>.</b>', a: ['s3'],
   why: { s1: 'Questa cambia t, una scatola di scambia.', s2: 'Questa cambia x: a sinistra c\'è <code>*a</code>.' },
   ex: 'Un altro esempio: per scambiare il contenuto di due bicchieri serve un terzo bicchiere vuoto. L\'ultimo passo riempie il secondo bicchiere con quello che avevi messo da parte.',
   ok: 'Giusto: <code>*b = t;</code> scrive in y il vecchio valore di x, messo da parte in t: 1. Alla fine x vale 2 e y vale 1.' },
 { q: 'Senza una di queste righe, <code>t</code> non avrebbe un valore, e y prenderebbe un valore sporco. <b>Clicca quella riga.</b>', a: ['s1'],
   why: { s2: 'Senza questa, x resta 1; ma t ha il suo valore e y riceve 1.', s3: 'Senza questa, y non cambia affatto: resta 2.' },
   ex: 'Un altro esempio: se ti dimentichi di versare l\'acqua nel bicchiere vuoto, alla fine versi «niente» nel secondo bicchiere.',
   ok: 'Giusto: <code>int t = *a;</code> mette da parte il vecchio valore di x. Senza, t ha un valore sporco.' }];

LI.mission('c-memoria', {
  id: 'm2', num: 2, nav: 'Passare l\'indirizzo', title: 'Passare l\'indirizzo',
  desc: 'Il passaggio per indirizzo: con un parametro puntatore, una funzione può cambiare la variabile di chi la chiama.',
  html: String.raw`
 <h1>Missione 2 · Passare l'indirizzo</h1>
 <div class="goals"><h3>Cosa imparerai</h3><ul>
  <li>Come una funzione può cambiare una variabile del <b>chiamante</b>: le passi il suo <b>indirizzo</b>.</li>
  <li>Come si scrive: <code>f(&amp;x)</code> nella chiamata, <code>int *p</code> nel parametro, <code>*p</code> nella funzione.</li>
  <li>A cosa serve: per esempio a <b>scambiare</b> due variabili, o a dare più di un risultato.</li></ul></div>

 <p>Nella <a href="#m1">Missione 1</a> la funzione lavorava su una copia, e la copia spariva. Se invece passi l'<b>indirizzo</b> della variabile, il parametro è un puntatore (lo hai visto in <a href="?progetto=c-puntatori#m2">Puntatori, Missione 2</a>), e con <code>*</code> la funzione arriva alla scatola vera. <b>È come dare a qualcuno l'indirizzo di casa tua</b> invece di una foto della casa: con l'indirizzo può venire a cambiare le cose. Segui il programma con «Avanti», nei due avvii.</p>
 <div id="g-g2a"></div>

 <div class="card lock" data-until="g2-ind"><p style="margin:0">La parte successiva si apre quando finisci <b>L'indirizzo di casa</b>, qui sopra.</p></div>
 <div data-after="g2-ind">
  <div class="card"><h3 style="margin-top:0">Prova sulla macchina vera</h3>
   <p>In laboratorio, in <code>/lab/9_functions</code>, c'è <code>2_functions.c</code>: è come <code>1_functions.c</code> della Missione 1, ma con il passaggio per indirizzo.</p>
   <ol><li>Trova le tre cose che cambiano rispetto a <code>1_functions.c</code>: nel prototipo, nella chiamata, dentro la funzione.</li>
    <li>Prevedi quanto vale <code>valore</code> alla fine. Poi compila e prova.</li>
    <li>Confronta <code>&amp;valore</code> in main con l'indirizzo che stampa la funzione: cosa noti?</li></ol>
   <details><summary>Se ti blocchi</summary><p>Il prototipo ha <code>int *</code> al posto di <code>int</code>; la chiamata passa <code>&amp;valore</code>; dentro la funzione si scrive <code>(*valore_f)++</code>. Alla fine valore vale 103. L'indirizzo stampato dalla funzione è uguale a <code>&amp;valore</code>: il puntatore contiene l'indirizzo della scatola di main.</p></details></div>

  <details class="cpp"><summary>E in C++?</summary><div>
   <p>In C++ lo stesso lavoro si fa più spesso con un <b>riferimento</b>: <code>void ricarica(int &amp;c, int quanti)</code>, e la chiamata è <code>ricarica(credito, 10)</code>, senza <code>&amp;</code> e senza <code>*</code>. Vedi <a href="?progetto=cpp-base#m2">Dal C al C++, Missione 2</a>.</p></div></details>

  <details class="deep"><summary>Approfondimenti</summary><div>
   <h4>Dalla dispensa</h4>
   <blockquote>«ritornare più di un valore da una funzione»
    <cite>2cornot2c, <a href="https://github.com/TheBitPoets/2cornot2c#passaggio-di-parametri-per-indirizzo">Passaggio di parametri per indirizzo</a>, uno dei due vantaggi</cite></blockquote>
   <h4>Ecco perché scanf vuole &amp;</h4>
   <p><code>scanf("%d", &amp;x);</code> deve scrivere il numero letto dentro x: per questo le passi l'indirizzo di x. Con <code>scanf("%d", x);</code> le daresti il valore, e scanf scriverebbe in una cella a caso.</p>
   <h4>(*p)++ e *p++</h4>
   <p>Nella dispensa c'è <code>(*valore_f)++</code>, con le parentesi: aggiunge 1 alla scatola dove punta il puntatore. Senza parentesi, <code>*valore_f++</code> fa un'altra cosa: il <code>++</code> va sul puntatore, che si sposta all'int dopo (<a href="?progetto=c-puntatori#m5">Puntatori, Missione 5</a>), e la scatola non cambia. Nel dubbio, metti le parentesi.</p>
   <h4>Il secondo vantaggio</h4>
   <p>La dispensa ne dice anche un altro: con un dato grande (per esempio un vettore) passare l'indirizzo evita di copiare tutto. Per i vettori il C lo fa sempre: lo vedi nella <a href="#m3">Missione 3</a>.</p>
   <h4>Per chi conosce le equazioni</h4>
   <p>Una funzione C restituisce un solo valore, come una funzione matematica. Per un sistema con due incognite servono due risultati: si passano gli indirizzi di x e y, e la funzione li scrive tutti e due.</p></div></details>

  <div class="remember"><h3>Ricorda</h3><ul>
   <li>Per far cambiare a una funzione una variabile del chiamante: passale l'<b>indirizzo</b>.</li>
   <li>Nella chiamata <code>f(&amp;x)</code>; nel parametro <code>int *p</code>; nella funzione <code>*p = …</code>.</li>
   <li>Anche l'indirizzo arriva come copia: ma porta sempre alla stessa scatola.</li>
   <li>Così una funzione può dare più di un risultato, come <code>scambia(&amp;x, &amp;y)</code>.</li></ul></div>
 </div>
`,
  init() {
    const { $, gameBox } = LI;
    $('#g-g2a').innerHTML = gameBox('g2-ind', 'm2', 'L\'indirizzo di casa', 'Premi «Avanti» fino alla fine, nei due avvii. Poi la verifica su un altro programma.');
    const G = $('#g-g2a .gb');
    G.innerHTML = `<div class="trace"></div><div class="tgame" hidden><h4>Ora tocca a te</h4><p>Un altro programma: <code>scambia</code> scambia i valori di x e y. Questa è la memoria quando il computer entra in scambia:</p>${LI.memBoxes.zones(ZONES, 'La memoria quando inizia scambia')}<p>Clicca le righe con il bordo e leggi cosa fanno. Poi la verifica.</p><div class="tg"></div></div>`;
    const ended = new Set(), show = () => { G.querySelector('.tgame').hidden = false; };
    LI.codeTrace(G.querySelector('.trace'), { code: CODE_P, runs: RUNS, mem, onEnd: ri => { ended.add(ri); if (ended.size === RUNS.length) show(); } });
    if (LI.hasStar('g2-ind')) show();
    LI.exploreCheck(G.querySelector('.tg'), {
      svg: LI.codeTrace.pic(PROG, 'Il programma della verifica'), parts: PARTS, checks: CHECKS, star: 'g2-ind', bar: false, wide: true,
      start: '<p style="margin:0">Comincia dalla riga 2.</p>',
      show: k => H(PARTS[k].name, `<p style="margin:0">${WHAT[k]}</p>`),
      done: '<p><b>Sai passare un indirizzo.</b> Sotto trovi la prova sulla macchina vera.</p>' });
  },
});
})(typeof window !== 'undefined' ? window : globalThis);
