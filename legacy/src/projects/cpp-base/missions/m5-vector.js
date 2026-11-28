/* Missione 5 di «Dal C al C++»: std::vector (e std::array), push_back, size, il for su tutti gli elementi, at, e il
   passaggio con riferimento const. Le pagine del C rimandano qui (c-puntatori M4, c-memoria M3, c-strutture M2 e M3).
   Fonte: cppreference.com.
   Metafora dichiarata, una sola: std::vector è come un raccoglitore ad anelli: aggiungi fogli quando servono, e sulla
   copertina c'è scritto quanti sono.
   1. Un programma da seguire con «Avanti»; poi la verifica su un altro programma, cliccando le righe -> stella cpp5-vec */
(function (root) {
const LI = root.LI;
const C = s => LI.esc(s);
const L = a => `{${a.join(', ')}}`;

const CODE = ['#include <iostream>', '#include <vector>', 'int main() {', '    std::vector<int> voti = {7, 8};', '    voti.push_back(6);', '    int somma = 0;', '    for (int v : voti)', '        somma = somma + v;', '    std::cout << voti.size() << " " << somma << "\\n";', '}'].map(C);
const steps = LI.codeTrace.record((s, v, print) => {
  v.voti = L([7, 8]); s(3, '<code>std::vector&lt;int&gt; voti = {7, 8};</code> un vettore di int, con 2 elementi. Tra <code>&lt; &gt;</code> c\'è il tipo degli elementi.', 'voti');
  v.voti = L([7, 8, 6]); s(4, '<code>voti.push_back(6);</code> aggiunge 6 in fondo: ora gli elementi sono 3. In C un vettore non cresce: con malloc dovresti chiedere memoria nuova e copiare (<a href="?progetto=c-memoria#m4">Funzioni e memoria, Missione 4</a>).', 'voti');
  v.somma = 0; s(5, 'somma parte da 0.', 'somma');
  [7, 8, 6].forEach((x, i) => {
    v.v = x; s(6, i ? `Il giro dopo: v è l'elemento seguente, ${x}.` : '<code>for (int v : voti)</code> si legge «per ogni v in voti»: v prende uno dopo l\'altro tutti gli elementi. Niente indice, niente rischio di uscire dal vettore. Primo giro: v = 7.', 'v');
    v.somma += x; s(7, `somma diventa ${v.somma}.`, 'somma');
  });
  v.v = undefined; print('3 21\n'); s(8, '<code>voti.size()</code> dice quanti elementi ci sono: 3. Il vettore lo sa da solo. Stampa <code>3 21</code>.');
});

const PROG = ['#include <vector>', ['c2', 'int conta(const std::vector<int> &v) {'], '    return v.size();', '}', 'int main() {', ['c6', '    int a[3] = {1, 2, 3};'], ['c7', '    std::vector<int> b = {1, 2, 3};'],
  ['c8', '    b.push_back(4);'], ['c9', '    int x = b.at(10);'], ['c10', '    int n = conta(b);'], '}'];
const PARTS = { c2: { name: 'riga 2' }, c6: { name: 'riga 6' }, c7: { name: 'riga 7' }, c8: { name: 'riga 8' }, c9: { name: 'riga 9' }, c10: { name: 'riga 10' } };
const WHAT = {
 c2: 'La funzione conta riceve un vettore con <code>const</code> e <code>&amp;</code>.', c6: 'Un vettore del C, di 3 int.', c7: 'Un std::vector con 3 int.',
 c8: 'Aggiunge 4 in fondo a b.', c9: 'Legge l\'elemento di indice 10 di b, con <code>at</code>.', c10: 'Chiama conta con b.' };
const CHECKS = [
 { q: '<b>Clicca la riga che fa crescere un vettore.</b>', a: ['c8'],
   why: { c6: 'Un vettore del C ha la grandezza fissa: 3 resta 3.', c7: 'Questa crea il vettore con 3 elementi.', c9: 'Questa legge.', c10: 'Questa chiama una funzione che conta.', c2: 'Questa è l\'inizio di una funzione.' },
   ex: 'Un altro esempio: nel raccoglitore ad anelli aggiungi un foglio; in un quaderno rilegato no.',
   ok: 'Giusto: <code>b.push_back(4);</code>. Ora b ha 4 elementi.' },
 { q: 'b ha 4 elementi. <b>Clicca la riga che chiede un elemento che non c\'è.</b>', a: ['c9'],
   why: { c6: 'Questa crea un vettore.', c7: 'Questa crea un vettore.', c8: 'Questa aggiunge, non legge.', c10: 'conta usa size: non esce mai dal vettore.', c2: 'Questa è l\'inizio di una funzione.' },
   ex: 'Un altro esempio: chiedi la pagina 10 di un libretto di 4 pagine.',
   ok: 'Giusto: gli indici vanno da 0 a 3. <code>at</code> controlla, e ferma il programma con un errore (<i>out_of_range</i>) invece di leggere memoria a caso. Con <code>b[10]</code> non ci sarebbe nessun controllo, come in C.' },
 { q: '<b>Clicca la riga dove il vettore arriva a una funzione senza essere copiato, e senza poter essere cambiato.</b>', a: ['c2'],
   why: { c10: 'Questa è la chiamata: il modo in cui arriva lo decide il parametro.', c6: 'Questa crea un vettore.', c7: 'Questa crea un vettore.', c8: 'Questa cambia il vettore.', c9: 'Questa legge un elemento.' },
   ex: 'Un altro esempio: al compagno fai leggere il tuo quaderno sul banco, senza dargli la penna e senza fotocopiarlo.',
   ok: 'Giusto: <code>const std::vector&lt;int&gt; &amp;v</code>. Con <code>&amp;</code> è un riferimento (<a href="#m2">Missione 2</a>), niente copia; con <code>const</code> la funzione può solo leggere.' },
 { q: '<b>Clicca il vettore che non può crescere e non sa quanti elementi ha.</b>', a: ['c6'],
   why: { c7: 'Un std::vector sa quanti elementi ha (size) e cresce con push_back.', c8: 'Questa fa crescere b.', c9: 'Questa legge da b.', c10: 'Questa usa b.', c2: 'Questo è un parametro std::vector.' },
   ex: 'Un altro esempio: una cassetta delle uova da 6: ha sempre 6 posti, e non c\'è scritto quante uova ci sono dentro.',
   ok: 'Giusto: <code>int a[3]</code>, il vettore del C. In C++ ci sono anche <code>std::array&lt;int, 3&gt;</code> (grandezza fissa, ma con size e at) e std::vector.' }];

LI.traceMission('cpp-base', {
  id: 'm5', num: 5, nav: 'vector', title: 'I vettori: std::vector',
  desc: 'Un vettore che cresce con push_back, sa quanti elementi ha, si scorre con for (x : v) e controlla l\'indice con at.',
  goals: String.raw`
  <li>Creare un <code>std::vector</code> e farlo crescere con <code>push_back</code>.</li>
  <li>Scorrere tutti gli elementi con <code>for (int x : v)</code>, sapere quanti sono con <code>.size()</code>.</li>
  <li>Controllare l'indice con <code>.at()</code>, e passare un vettore a una funzione senza copiarlo.</li>`,
  intro: String.raw`<div class="card" style="border:2px solid var(--star)"><p style="margin:0"><b>Uguale al C:</b> i vettori del C (<a href="?progetto=c-puntatori#m4">Puntatori, Missione 4</a>) funzionano anche in C++: <code>v[i]</code>, indici da 0.</p></div>
  <p>In C++ si usa di solito <code>std::vector</code>. <b>È come un raccoglitore ad anelli</b>: aggiungi fogli quando servono, e sulla copertina c'è scritto quanti sono. Chiede e restituisce la memoria da solo: niente malloc e niente free. Segui il programma con «Avanti».</p>`,
  game: { star: 'cpp5-vec', title: 'Il raccoglitore ad anelli', howto: 'Premi «Avanti» fino alla fine. Poi la verifica su un altro programma.' },
  trace: { code: CODE, runs: [{ label: 'Avvio', steps }], vars: ['voti', 'somma', 'v'] },
  check: {
    intro: '<p>Un altro programma, con un vettore del C e un std::vector. Clicca le righe con il bordo e leggi cosa fanno. Poi la verifica.</p>',
    svg: LI.codeTrace.pic(PROG, 'Il programma della verifica'), parts: PARTS, checks: CHECKS, what: WHAT,
    start: '<p style="margin:0">Comincia dalla riga 6.</p>',
    done: '<p><b>Sai usare std::vector.</b> Sotto trovi la prova sulla macchina vera.</p>' },
  prova: {
    intro: String.raw`<p>In laboratorio, nella tua cartella, un file <code>numeri.cpp</code>.</p>`,
    steps: String.raw`<li>Leggi dei numeri da tastiera finché scrivi 0, e mettili in un std::vector.</li>
    <li>Stampa quanti sono e la loro somma, con un for su tutti gli elementi.</li>
    <li>Stampa l'elemento di indice 100 con <code>at</code>: cosa succede? E con le quadre?</li>`,
    help: String.raw`<code>std::vector&lt;int&gt; v; int x; std::cin &gt;&gt; x; while (x != 0) { v.push_back(x); std::cin &gt;&gt; x; }</code>. Poi <code>for (int n : v) somma = somma + n;</code> e <code>v.size()</code>. Con <code>v.at(100)</code> il programma si ferma: <code>terminate called after throwing an instance of 'std::out_of_range'</code>. Con <code>v[100]</code> legge memoria a caso: può stampare un numero strano, o fermarsi con un segmentation fault.` },
  deep: String.raw`<h4>std::array</h4>
   <p>Se la grandezza è fissa: <code>std::array&lt;int, 3&gt; a = {1, 2, 3};</code> (con <code>#include &lt;array&gt;</code>). Non cresce, come il vettore del C, ma sa quanti elementi ha e ha <code>at</code>.</p>
   <h4>Liste e tabelle</h4>
   <p>Una lista di parole: <code>std::vector&lt;std::string&gt;</code> (<a href="?progetto=c-strutture#m2">Matrici e strutture, Missione 2</a>). Una tabella che cresce: <code>std::vector&lt;std::vector&lt;int&gt;&gt;</code> (<a href="?progetto=c-strutture#m3">Missione 3</a>). Niente malloc e niente free.</p>
   <h4>Per chi conosce le successioni</h4>
   <p>Un std::vector è una successione finita a₀, a₁, …, aₙ₋₁ che conosce il suo n. <code>for (int x : v)</code> è «per ogni termine della successione»: non serve un indice, quindi non si può sbagliare l'estremo.</p>
   <h4>Per saperne di più</h4>
   <p>Su cppreference.com, in inglese: <a href="https://en.cppreference.com/w/cpp/container/vector">std::vector</a> · <a href="https://en.cppreference.com/w/cpp/language/range-for">il for su tutti gli elementi</a>.</p>`,
  remember: String.raw`
   <li><code>std::vector&lt;int&gt; v;</code> (con <code>#include &lt;vector&gt;</code>): cresce con <code>push_back</code>, sa quanti elementi ha con <code>size()</code>.</li>
   <li><code>for (int x : v)</code> scorre tutti gli elementi, senza indice.</li>
   <li><code>v.at(i)</code> controlla l'indice; <code>v[i]</code> no.</li>
   <li>A una funzione: <code>const std::vector&lt;int&gt; &amp;v</code>, niente copia e niente modifiche.</li>`,
});
})(typeof window !== 'undefined' ? window : globalThis);
