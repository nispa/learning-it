/* Missione 3 di «Funzioni e memoria»: un vettore passato a una funzione, e const nei parametri (dispensa: Array
   come parametri a funzioni, Passaggio di puntatori const).
   Metafora dichiarata, una sola: passare un vettore è come dire a un collega dove sta lo scaffale, invece di
   portargli tutti i libri; e gli dici anche quanti sono. const è come aggiungere «guarda, ma non toccare».
   1. Un programma da seguire con «Avanti» (somma(dadi, 3) con const int *v); poi la verifica su conta,
      cliccando le righe -> stella g3-vet
   Poi la prova sulla macchina vera con /lab/9_functions/3_functions.c e /lab/6_pointers/5_pointers.c. */
(function (root) {
const LI = root.LI;
const H = (t, b) => `<h3 style="margin-top:0">${t}</h3>${b}`;
const C = s => LI.esc(s);
const { of } = LI.memBoxes;

/* ---- Il programma da seguire ---- */
const CODE = ['int somma(const int *v, int n);', 'int main(void) {', '    int dadi[3] = {4, 1, 6};', '    int s = somma(dadi, 3);', '    printf("%d\\n", s);', '}',
  'int somma(const int *v, int n) {', '    int tot = 0;', '    for (int i = 0; i < n; i++)', '        tot = tot + v[i];', '    return tot;', '}'].map(C);
const D3 = ['dadi[0]', 'dadi[1]', 'dadi[2]'];
const MAIN = [{ a: '0x7F00', n: 'dadi[0]' }, { a: '0x7F04', n: 'dadi[1]' }, { a: '0x7F08', n: 'dadi[2]' }, { a: '0x7F0C', n: 's' }];
const FUN = [{ a: '0x7E08', n: 'v', ptr: 1 }, { a: '0x7E04', n: 'n' }, { a: '0x7E00', n: 'tot' }, { a: '0x7DFC', n: 'i' }];
const mem = (v, hi) => LI.memBoxes.zones([{ t: 'Stack · zona di <code>main</code>', cells: of(MAIN, v, hi) },
  ...(v.n === undefined ? [] : [{ t: 'Stack · zona di <code>somma</code>', cells: of(FUN, v, hi) }])], 'La memoria: lo stack');
const STEPS = LI.codeTrace.record((s, v, print) => {
  [4, 1, 6].forEach((x, i) => { v[D3[i]] = x; }); s(2, 'In main, un vettore di 3 int.', D3);
  s(3, 'Chiamata <code>somma(dadi, 3)</code>. Il nome del vettore, in un calcolo, diventa l\'indirizzo del primo elemento (<a href="?progetto=c-puntatori#m5">Puntatori, Missione 5</a>): si passa <code>0x7F00</code>.');
  v.v = '0x7F00'; v.n = 3; s(6, 'Il parametro <code>v</code> è un puntatore: riceve solo l\'indirizzo. I 3 elementi <b>non</b> vengono copiati. Per questo serve anche <code>n</code>: dall\'indirizzo da solo la funzione non sa quanti elementi ci sono. <code>const int *v</code> vuol dire: attraverso v gli elementi si <b>leggono</b>, ma non si cambiano.', ['v', 'n']);
  v.tot = 0; s(7, '<code>tot</code> parte da 0.', 'tot');
  for (v.i = 0; ; v.i++) {
    const ok = v.i < v.n;
    s(8, `i vale ${v.i}: ${v.i} &lt; n (3) è ${ok ? 'vero.' : '<b>falso</b>: il ciclo finisce.'}`, 'i');
    if (!ok) break;
    const x = v[D3[v.i]]; v.tot += x;
    s(9, `<code>v[${v.i}]</code> è un elemento di dadi, nella zona di main: vale ${x}. tot diventa ${v.tot}.`, 'tot');
  }
  s(10, `<code>return tot;</code> restituisce ${v.tot}.`);
  ['v', 'n', 'tot', 'i'].forEach(k => { v[k] = undefined; }); s(11, 'La funzione finisce: la sua zona sparisce. Il vettore, in main, è ancora lì, come prima.');
  v.s = 11; s(3, 'Il risultato va in <code>s</code>.', 's');
  print('11\n'); s(4, 'Stampa 11.');
});

/* ---- La verifica: conta ---- */
const PROG = ['void conta(const int *v, int n) {', ['c1', '    int tot = 0;'], ['c2', '    for (int i = 0; i < n; i++)'], ['c3', '        tot = tot + v[i];'], ['c4', '    v[0] = 0;'], ['c5', '    printf("%d\\n", tot);'], '}'];
const PARTS = { c1: { name: 'riga 2' }, c2: { name: 'riga 3' }, c3: { name: 'riga 4' }, c4: { name: 'riga 5' }, c5: { name: 'riga 6' } };
const WHAT = {
 c1: 'Crea <code>tot</code>, una variabile di conta, e ci mette 0.',
 c2: 'Il ciclo: i va da 0 fino a n - 1.',
 c3: 'Legge l\'elemento <code>v[i]</code> e lo aggiunge a tot.',
 c4: 'Prova a scrivere 0 nel primo elemento del vettore.',
 c5: 'Stampa tot.' };
const CHECKS = [
 { q: 'Il compilatore <b>rifiuta</b> una riga. <b>Clicca quella riga.</b>', a: ['c4'],
   why: { c1: 'tot è una variabile di conta: non è const, si può cambiare.', c2: 'i è una variabile di conta: <code>i++</code> si può fare.', c3: 'Qui <code>v[i]</code> si <b>legge</b> soltanto: const lo permette. Cambia tot.', c5: 'printf legge tot: non cambia niente.' },
   ex: 'Un altro esempio: in biblioteca puoi leggere un libro e prendere appunti sul tuo quaderno. Non puoi scrivere sul libro.',
   ok: 'Giusto: <code>v</code> è un <code>const int *</code>, e <code>v[0] = 0;</code> prova a cambiare un elemento. gcc dice <i>assignment of read-only location</i>.' },
 { q: 'Dentro conta, <code>sizeof(v)</code> vale 8: i byte di un puntatore, non del vettore. <b>Clicca la riga che usa quello che serve al posto di sizeof.</b>', a: ['c2'],
   why: { c1: 'Questa riga non dice niente su quanti elementi ci sono.', c3: 'Questa legge un elemento; quanti sono lo dice un\'altra riga.', c4: 'Questa riga è sbagliata, e non conta niente.', c5: 'Questa stampa il risultato.' },
   ex: 'Un altro esempio: se dici a un collega «i libri sono sullo scaffale 4» e non quanti sono, non sa quando fermarsi.',
   ok: 'Giusto: la riga 3 usa <code>n</code>, il numero di elementi che il chiamante ha passato.' },
 { q: 'Chi chiama scrive <code>conta(voti, 5);</code>. <b>Clicca la riga che, all\'ultimo giro, legge <code>voti[4]</code>.</b>', a: ['c3'],
   why: { c2: 'Questa controlla <code>i &lt; n</code>: con i = 4 è vera, ma non legge l\'elemento.', c1: 'Questa si fa una volta, prima del ciclo.', c4: 'Questa riga parla di v[0], non di v[4].', c5: 'Questa viene dopo il ciclo.' },
   ex: 'Un altro esempio: «per ogni libro dello scaffale, leggi il titolo». L\'ultimo titolo lo leggi nello stesso passo degli altri.',
   ok: 'Giusto: con i = 4, <code>v[i]</code> è <code>v[4]</code>, che è <code>voti[4]</code> nel chiamante: v contiene l\'indirizzo di voti.' },
 { q: 'Ultima: <b>clicca una riga che cambia una variabile</b> ed è permessa.', a: ['c1', 'c2', 'c3'],
   why: { c4: '<code>v[0]</code> è un elemento del vettore del chiamante: const lo vieta.', c5: 'printf legge e stampa: non cambia nessuna variabile.' },
   ex: 'Un altro esempio: sul tuo quaderno scrivi quello che vuoi; sul libro della biblioteca no.',
   ok: 'Giusto: tot e i sono variabili di conta, e si cambiano. È il vettore a essere protetto, non la funzione.' }];

LI.mission('c-memoria', {
  id: 'm3', num: 3, nav: 'Vettori e const', title: 'Vettori alle funzioni, e const',
  desc: 'Un vettore passato a una funzione: si passa l\'indirizzo del primo elemento, non i valori. const per non cambiarlo.',
  html: String.raw`
 <h1>Missione 3 · Vettori alle funzioni, e const</h1>
 <div class="goals"><h3>Cosa imparerai</h3><ul>
  <li>Cosa riceve una funzione quando le passi un vettore: l'<b>indirizzo</b> del primo elemento, non i valori.</li>
  <li>Perché si passa anche il <b>numero di elementi</b>.</li>
  <li>Come si protegge il vettore con <code>const</code>: la funzione lo legge, ma non lo cambia.</li></ul></div>

 <p>Un vettore può avere mille elementi: copiarli tutti a ogni chiamata sarebbe lento. Per questo il C non li copia mai: alla funzione arriva solo l'indirizzo del primo. <b>È come dire a un collega dove sta lo scaffale</b>, invece di portargli tutti i libri; e gli dici anche quanti sono. Se aggiungi <code>const</code>, è come dirgli anche «guarda, ma non toccare». Segui il programma con «Avanti».</p>
 <div id="g-g3a"></div>

 <div class="card lock" data-until="g3-vet"><p style="margin:0">La parte successiva si apre quando finisci <b>Lo scaffale</b>, qui sopra.</p></div>
 <div data-after="g3-vet">
  <div class="card"><h3 style="margin-top:0">Prova sulla macchina vera</h3>
   <p>In laboratorio ci sono <code>/lab/9_functions/3_functions.c</code> e <code>/lab/6_pointers/5_pointers.c</code>.</p>
   <ol><li><code>3_functions.c</code> ha due funzioni quasi uguali: una ha il parametro <code>int a[]</code>, l'altra <code>int *a</code>. Prevedi cosa stampano, poi compila e prova.</li>
    <li>Dentro <code>sum</code> aggiungi una riga che stampa <code>sizeof(a)</code> con <code>%zu</code>. Prima di compilare, scrivi cosa ti aspetti. Leggi anche cosa dice gcc.</li>
    <li>In <code>5_pointers.c</code> main cambia le prime lettere della stringa, poi la passa a <code>leggi</code>. Togli il commento alla riga dentro <code>leggi</code> e compila.</li></ol>
   <details><summary>Se ti blocchi</summary><p>Le due funzioni stampano tutte e due 100: <code>int a[]</code> in un parametro vuol dire proprio <code>int *a</code>. <code>sizeof(a)</code> dentro sum stampa 8, i byte di un puntatore; gcc ti avvisa (warning) che <code>sizeof</code> su un parametro vettore dà la grandezza di un <code>int *</code>. In <code>5_pointers.c</code> gcc dà l'errore <i>assignment of read-only location</i>: main può cambiare la stringa, <code>leggi</code> no, perché il suo parametro è <code>const char *</code>. Senza quella riga il programma stampa «xxx voglio essere modificata».</p></details></div>

  <details class="cpp"><summary>E in C++?</summary><div>
   <p>In C++ si usa spesso <code>std::vector</code>, che sa quanti elementi ha (<code>v.size()</code>). Per non copiarlo lo si passa come riferimento <code>const</code>: <code>int somma(const std::vector&lt;int&gt; &amp;v)</code>. Vedi il percorso <a href="?progetto=cpp-base#home">Dal C al C++</a>.</p></div></details>

  <details class="deep"><summary>Approfondimenti</summary><div>
   <h4>Dalla dispensa</h4>
   <blockquote>«gli elementi degli array non vengono mai copiati»
    <cite>2cornot2c, <a href="https://github.com/TheBitPoets/2cornot2c#array-come-parametri-a-funzioni">Array come parametri a funzioni</a></cite></blockquote>
   <h4>int a[] e int *a</h4>
   <p>Nel parametro di una funzione, e solo lì, <code>int a[]</code> e <code>int *a</code> sono la stessa cosa: tutti e due sono un puntatore. Le quadre vuote servono solo a ricordare a chi legge che arriva un vettore.</p>
   <h4>Senza const la funzione può cambiare il vettore</h4>
   <p>Siccome arriva l'indirizzo, una funzione senza const può scrivere negli elementi: <code>v[0] = 0;</code> cambia il vettore di main. A volte è quello che vuoi (una funzione che azzera o ordina un vettore). Se invece la funzione deve solo leggere, scrivi <code>const</code>: un errore lo trova il compilatore, invece che tu dopo.</p>
   <h4>Per chi conosce le tabelle di dati</h4>
   <p>Invece di ricopiare una tabella per un collega, gli dici in quale file è e quante righe ha. Lui la legge dall'originale; se scrive, cambia l'originale. «Sola lettura» sul file è il <code>const</code>.</p></div></details>

  <div class="remember"><h3>Ricorda</h3><ul>
   <li>A una funzione un vettore arriva come <b>indirizzo</b> del primo elemento. Gli elementi non si copiano.</li>
   <li>Passa sempre anche il <b>numero di elementi</b>: dentro la funzione <code>sizeof</code> dà 8, i byte del puntatore.</li>
   <li><code>int a[]</code> nel parametro = <code>int *a</code>.</li>
   <li><code>const int *v</code>: la funzione legge gli elementi, ma non li cambia.</li></ul></div>
 </div>
`,
  init() {
    const { $, gameBox } = LI;
    $('#g-g3a').innerHTML = gameBox('g3-vet', 'm3', 'Lo scaffale', 'Premi «Avanti» fino alla fine. Poi la verifica su un\'altra funzione.');
    const G = $('#g-g3a .gb');
    G.innerHTML = '<div class="trace"></div><div class="tgame" hidden><h4>Ora tocca a te</h4><p>Un\'altra funzione, <code>conta</code>, che riceve un vettore. Clicca le righe con il bordo e leggi cosa fanno. Poi la verifica.</p><div class="tg"></div></div>';
    const show = () => { G.querySelector('.tgame').hidden = false; };
    LI.codeTrace(G.querySelector('.trace'), { code: CODE, runs: [{ label: 'Avvia', steps: STEPS }], wide: true, mem, onEnd: show });
    if (LI.hasStar('g3-vet')) show();
    LI.exploreCheck(G.querySelector('.tg'), {
      svg: LI.codeTrace.pic(PROG, 'La funzione della verifica'), parts: PARTS, checks: CHECKS, star: 'g3-vet', bar: false, wide: true,
      start: '<p style="margin:0">Comincia dalla riga 2.</p>',
      show: k => H(PARTS[k].name, `<p style="margin:0">${WHAT[k]}</p>`),
      done: '<p><b>Sai passare un vettore a una funzione.</b> Sotto trovi la prova sulla macchina vera.</p>' });
  },
});
})(typeof window !== 'undefined' ? window : globalThis);
