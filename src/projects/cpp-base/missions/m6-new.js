/* Missione 6 di «Dal C al C++»: new e delete, new[] e delete[], e perché di solito si usa std::vector.
   Le pagine del C rimandano qui (c-memoria M4). Fonte: cppreference.com.
   Metafora dichiarata, una sola: new e delete sono come prendere e restituire un libro in biblioteca: il libro
   giusto, e va restituito con il modulo giusto.
   1. Un programma da seguire con «Avanti», con stack e heap disegnati; poi la verifica su un programma con malloc,
      new, new[] e vector, cliccando le righe -> stella cpp6-new */
(function (root) {
const LI = root.LI;
const C = s => LI.esc(s);
const { of } = LI.memBoxes;

const CODE = ['int main() {', '    int *p = new int(5);', '    *p = *p + 1;', '    delete p;', '    int n = 3;', '    int *t = new int[n];', '    t[0] = 10;', '    delete[] t;', '}'].map(C);
const STACK = [{ a: '0x7F00', n: 'p', ptr: 1 }, { a: '0x7F08', n: 'n' }, { a: '0x7F0C', n: 't', ptr: 1 }];
const mem = (v, hi) => LI.memBoxes.zones([
  { t: 'Stack · zona di <code>main</code>', cells: of(STACK, v, hi) },
  { t: 'Heap', cells: [...(v.h1 === undefined ? [] : [{ a: '0x5000', n: '(new int)', v: String(v.h1), hi: hi === 'h1' }]),
    ...(v.t0 === undefined ? [] : [0, 1, 2].map(i => ({ a: '0x' + (0x5020 + 4 * i).toString(16).toUpperCase(), n: `t[${i}]`, v: i ? '??' : String(v.t0), hi: hi === 't0' && !i })))] }], 'La memoria: lo stack e lo heap');
const steps = LI.codeTrace.record((s, v) => {
  v.h1 = 5; v.p = '0x5000'; s(1, '<code>new int(5)</code> chiede allo heap lo spazio per <b>un</b> int e ci mette 5. Restituisce l\'indirizzo, che va in p. Niente <code>sizeof</code> e niente cast: new sa già il tipo. In C: <code>malloc(sizeof(int))</code> (<a href="?progetto=c-memoria#m4">Funzioni e memoria, Missione 4</a>).', ['p', 'h1']);
  v.h1 = 6; s(2, '<code>*p = *p + 1;</code> come in C: lavora sulla scatola dove punta p.', 'h1');
  v.h1 = undefined; v.p = '0x5000'; s(3, '<code>delete p;</code> restituisce la scatola: come <code>free(p)</code>. p contiene ancora l\'indirizzo, ma la scatola non è più tua: non usarla.');
  v.n = 3; s(4, 'n vale 3.', 'n');
  v.t = '0x5020'; v.t0 = '??'; s(5, '<code>new int[n]</code>, con le quadre, chiede spazio per <b>n</b> int: un vettore nello heap. I valori dentro non sono decisi.', 't');
  v.t0 = 10; s(6, '<code>t[0] = 10;</code> come un vettore normale.', 't0');
  v.t0 = undefined; s(7, '<code>delete[] t;</code> con le quadre, perché era <code>new[]</code>. Le coppie sono fisse: new con delete, new[] con delete[], malloc con free.');
});

const PROG = ['#include <cstdlib>', '#include <vector>', 'int main() {', ['c4', '    int *a = (int *) malloc(4 * sizeof(int));'], ['c5', '    int *b = new int[4];'], ['c6', '    int *c = new int(7);'],
  ['c7', '    delete c;'], ['c8', '    delete b;'], ['c9', '    free(a);'], ['c10', '    std::vector<int> d(4);'], '}'];
const PARTS = { c4: { name: 'riga 4' }, c5: { name: 'riga 5' }, c6: { name: 'riga 6' }, c7: { name: 'riga 7' }, c8: { name: 'riga 8' }, c9: { name: 'riga 9' }, c10: { name: 'riga 10' } };
const WHAT = {
 c4: 'Chiede 4 int con malloc, come in C.', c5: 'Chiede 4 int con new[].', c6: 'Chiede un int con new, e ci mette 7.', c7: 'Restituisce c con delete.',
 c8: 'Restituisce b con delete, senza quadre.', c9: 'Restituisce a con free.', c10: 'Un std::vector di 4 int, che valgono 0.' };
const CHECKS = [
 { q: 'Una riga restituisce la memoria nel modo sbagliato, diverso da come l\'ha chiesta. <b>Clicca quella riga.</b>', a: ['c8'],
   why: { c7: 'c viene da <code>new int(7)</code>, senza quadre: delete va bene.', c9: 'a viene da malloc: free va bene.', c4: 'Questa chiede la memoria.', c5: 'Questa chiede la memoria: è giusta. Il problema è come viene restituita.', c6: 'Questa chiede la memoria.', c10: 'Un vector non si restituisce a mano.' },
   ex: 'Un altro esempio: hai preso in prestito una collana di 4 libri e restituisci con il modulo per un libro solo.',
   ok: 'Giusto: b viene da <code>new int[4]</code>, quindi va <code>delete[] b;</code>. Senza quadre è un comportamento indefinito.' },
 { q: '<b>Clicca la riga che chiede la memoria per un solo int, senza sizeof e senza cast.</b>', a: ['c6'],
   why: { c4: 'Questa usa sizeof e un cast: è il modo del C.', c5: 'Questa chiede 4 int, non uno.', c7: 'Questa restituisce.', c8: 'Questa restituisce.', c9: 'Questa restituisce.', c10: 'Questo è un vector di 4.' },
   ex: 'Un altro esempio: in biblioteca chiedi «il libro di storia», e non «un oggetto da 800 grammi da trattare come un libro».',
   ok: 'Giusto: <code>new int(7)</code>. new sa il tipo, quindi sa anche quanti byte servono.' },
 { q: '<b>Clicca la riga che non ha bisogno né di delete né di free.</b>', a: ['c10'],
   why: { c4: 'malloc va restituito con free.', c5: 'new[] va restituito con delete[].', c6: 'new va restituito con delete.', c7: 'Questa è proprio un delete.', c8: 'Questa è un delete.', c9: 'Questa è un free.' },
   ex: 'Un altro esempio: un armadietto che si svuota da solo quando esci da scuola.',
   ok: 'Giusto: <code>std::vector&lt;int&gt; d(4);</code> restituisce la sua memoria da solo, quando d finisce. Per questo in C++ si usa quasi sempre lui (<a href="#m5">Missione 5</a>).' },
 { q: '<b>Clicca la riga che restituisce la memoria della riga 4.</b>', a: ['c9'],
   why: { c7: 'Questa restituisce c, che viene dalla riga 6.', c8: 'Questa restituisce b, che viene dalla riga 5.', c4: 'Questa è la riga 4, che chiede.', c5: 'Questa chiede.', c6: 'Questa chiede.', c10: 'Questa crea un vector.' },
   ex: 'Un altro esempio: le chiavi della palestra si restituiscono alla palestra, non alla biblioteca.',
   ok: 'Giusto: <code>free(a);</code>. Quello che viene da malloc torna con free, anche in C++.' }];

LI.traceMission('cpp-base', {
  id: 'm6', num: 6, nav: 'new e delete', title: 'La memoria: new e delete',
  desc: 'new e delete al posto di malloc e free; new[] con delete[]; e perché di solito si usa std::vector.',
  goals: String.raw`
  <li>Chiedere memoria allo heap con <code>new</code> e restituirla con <code>delete</code>.</li>
  <li>Le coppie fisse: new con delete, new[] con delete[], malloc con free.</li>
  <li>Perché in C++ di solito si usa std::vector.</li>`,
  intro: String.raw`<div class="card" style="border:2px solid var(--star)"><p style="margin:0"><b>Uguale al C:</b> lo heap, i puntatori, e la regola: quello che chiedi lo restituisci (<a href="?progetto=c-memoria#m4">Funzioni e memoria, Missione 4</a>). malloc e free ci sono anche in C++.</p></div>
  <p>In C++ la memoria dello heap si chiede con <code>new</code> e si restituisce con <code>delete</code>. <b>È come prendere e restituire un libro in biblioteca</b>: chiedi il libro giusto, e lo restituisci con il modulo giusto. Segui il programma con «Avanti».</p>`,
  game: { star: 'cpp6-new', title: 'Il prestito in biblioteca', howto: 'Premi «Avanti» fino alla fine. Poi la verifica su un altro programma.' },
  trace: { code: CODE, runs: [{ label: 'Avvio', steps }], mem, wide: true, out: false },
  check: {
    intro: '<p>Un altro programma, con malloc, new, new[] e un vector. Clicca le righe con il bordo e leggi cosa fanno. Poi la verifica.</p>',
    svg: LI.codeTrace.pic(PROG, 'Il programma della verifica'), parts: PARTS, checks: CHECKS, what: WHAT,
    start: '<p style="margin:0">Comincia dalla riga 4.</p>',
    done: '<p><b>Sai usare new e delete, e quando non servono.</b> Sotto trovi la prova sulla macchina vera.</p>' },
  prova: {
    intro: String.raw`<p>In laboratorio, nella tua cartella, un file <code>heap.cpp</code>.</p>`,
    steps: String.raw`<li>Chiedi con new un vettore di n int, con n letto da tastiera. Riempilo con i numeri da 1 a n, stampali, e restituisci la memoria.</li>
    <li>Riscrivi lo stesso programma con std::vector. Quante righe in meno? Cosa non devi più ricordarti?</li>`,
    help: String.raw`<code>int *t = new int[n];</code>, un for che fa <code>t[i] = i + 1;</code>, e alla fine <code>delete[] t;</code>. Con vector: <code>std::vector&lt;int&gt; t(n);</code> e niente delete. Non devi più ricordarti di restituire la memoria, né di usare le quadre giuste.` },
  deep: String.raw`<h4>Se la memoria finisce</h4>
   <p>malloc restituisce NULL, e tu devi controllare. new invece, se non trova memoria, ferma il programma con un errore (<i>std::bad_alloc</i>): non restituisce mai nullptr.</p>
   <h4>I puntatori intelligenti</h4>
   <p>Per un oggetto solo, il C++ moderno usa <code>std::unique_ptr</code>: un puntatore che fa delete da solo quando finisce. Con vector e unique_ptr, nei programmi di oggi si scrive delete molto di rado.</p>
   <h4>Per chi conosce la contabilità</h4>
   <p>Ogni new è un prestito aperto; ogni delete lo chiude. Un programma senza perdite di memoria ha il registro in pari. Un vector è un prestito che si chiude da solo alla scadenza.</p>
   <h4>Per saperne di più</h4>
   <p>Su cppreference.com, in inglese: <a href="https://en.cppreference.com/w/cpp/language/new">new</a> · <a href="https://en.cppreference.com/w/cpp/language/delete">delete</a>.</p>`,
  remember: String.raw`
   <li><code>new int(5)</code> per un valore, <code>new int[n]</code> per un vettore: niente sizeof, niente cast.</li>
   <li>Coppie fisse: <code>new</code> → <code>delete</code>, <code>new[]</code> → <code>delete[]</code>, <code>malloc</code> → <code>free</code>.</li>
   <li>Quasi sempre è meglio <code>std::vector</code>: la memoria la restituisce da solo.</li>`,
});
})(typeof window !== 'undefined' ? window : globalThis);
