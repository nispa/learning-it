/* Missione 3 di «Dal C al C++»: i tipi più sicuri. bool, const al posto di #define, static_cast, nullptr, le graffe
   che non perdono pezzi. Le pagine del C rimandano qui (c-base M2 e M5, c-dati M4 e M6, c-flusso M1, c-puntatori M3).
   Fonte: cppreference.com.
   Metafora dichiarata, una sola: il C++ è come un controllore più attento: le stesse regole del C, ma controlla di più.
   1. Un programma da seguire con «Avanti»; poi la verifica su un altro programma, cliccando le righe -> stella cpp3-tipi */
(function (root) {
const LI = root.LI;
const C = s => LI.esc(s);

const CODE = ['#include <iostream>', 'int main() {', '    const int MAX = 10;', '    double media = 7.8;', '    int voto = static_cast<int>(media);', '    bool promosso = voto >= 6;', '    int *p = nullptr;', '    std::cout << voto << " su " << MAX << " " << promosso << "\\n";', '}'].map(C);
const steps = LI.codeTrace.record((s, v, print) => {
  v.MAX = 10; s(2, '<code>const int MAX = 10;</code> è una costante con un tipo e un nome, che il compilatore conosce. In C si usava spesso <code>#define MAX 10</code> (<a href="?progetto=c-base#m5">C-Quest, Missione 5</a>): lì il preprocessore sostituisce solo il testo. Se provi a cambiare MAX, g++ dà errore.', 'MAX');
  v.media = 7.8; s(3, '<code>double media = 7.8;</code> un numero con la virgola.', 'media');
  v.voto = 7; s(4, '<code>static_cast&lt;int&gt;(media)</code> è il cast del C++: fa lo stesso lavoro di <code>(int) media</code> (<a href="?progetto=c-dati#m4">Dati e operatori, Missione 4</a>), ma si vede meglio e si trova facilmente nel codice. Taglia la parte dopo la virgola: 7.', 'voto');
  v.promosso = 'true'; s(5, '<code>bool</code> è un tipo con due soli valori: <code>true</code> (vero) e <code>false</code> (falso). Il confronto <code>voto &gt;= 6</code> dà un bool: true.', 'promosso');
  v.p = 'nullptr'; s(6, '<code>nullptr</code> è il puntatore che non punta a niente: il <code>NULL</code> del C (<a href="?progetto=c-puntatori#m3">Puntatori, Missione 3</a>). Con nullptr il compilatore sa sempre che è un puntatore, mai il numero 0.', 'p');
  print('7 su 10 1\n'); s(7, 'cout stampa un bool come 1 (true) o 0 (false): <code>7 su 10 1</code>.');
});

const PROG = [['c1', '#define LATO 4'], ['c2', 'const int ALTEZZA = 5;'], 'int main() {', '    double prezzo = 9.5;', ['c5', '    int euro = (int) prezzo;'], ['c6', '    int tondo = static_cast<int>(prezzo + 0.5);'],
  ['c7', '    bool pari = euro % 2 == 0;'], ['c8', '    char *s = NULL;'], ['c9', '    int k{prezzo};'], '}'];
const PARTS = { c1: { name: 'riga 1' }, c2: { name: 'riga 2' }, c5: { name: 'riga 5' }, c6: { name: 'riga 6' }, c7: { name: 'riga 7' }, c8: { name: 'riga 8' }, c9: { name: 'riga 9' } };
const WHAT = {
 c1: 'Una macro: il preprocessore sostituisce LATO con 4.', c2: 'Una costante con tipo e nome.', c5: 'Un cast scritto come in C: euro vale 9.',
 c6: 'Un cast scritto come in C++: 9.5 + 0.5 = 10.', c7: 'Una variabile con il risultato di un confronto.', c8: 'Un puntatore che non punta a niente.',
 c9: 'Una variabile int con il valore tra graffe: <code>int k{prezzo};</code>.' };
const CHECKS = [
 { q: '<b>Clicca la costante scritta come si preferisce in C++.</b>', a: ['c2'],
   why: { c1: '<code>#define</code> funziona anche in C++, ma è solo testo: il compilatore non vede mai un nome con un tipo.', c5: 'Questa è una variabile.', c6: 'Questa è una variabile.', c7: 'Questa è una variabile.', c8: 'Questa è una variabile.', c9: 'Questa è una variabile.' },
   ex: 'Un altro esempio: un cartello con scritto il nome del bidello è meglio di un foglio con «chiedi a quello alto»: il nome lo controlli.',
   ok: 'Giusto: <code>const int ALTEZZA = 5;</code> ha un tipo, e g++ blocca chi prova a cambiarla.' },
 { q: '<b>Clicca il cast scritto alla maniera del C++.</b>', a: ['c6'],
   why: { c5: '<code>(int) prezzo</code> è il cast del C: funziona, ma in C++ si preferisce l\'altro.', c1: 'Questa è una macro.', c2: 'Questa è una costante.', c7: 'Qui non c\'è un cast.', c8: 'Qui non c\'è un cast.', c9: 'Qui non c\'è un cast: ci sono le graffe.' },
   ex: 'Un altro esempio: un cartello «LAVORI IN CORSO» si vede da lontano; una nota a matita, no.',
   ok: 'Giusto: <code>static_cast&lt;int&gt;(…)</code>. Lungo apposta: si vede subito che lì c\'è un cambio di tipo.' },
 { q: '<b>Clicca la riga che in C++ si scrive meglio con nullptr.</b>', a: ['c8'],
   why: { c5: 'Qui non ci sono puntatori.', c6: 'Qui non ci sono puntatori.', c7: 'Qui non ci sono puntatori.', c9: 'Qui non ci sono puntatori.', c1: 'Questa è una macro con un numero.', c2: 'Questa è una costante con un numero.' },
   ex: 'Un altro esempio: «nessun indirizzo» si dice meglio con una casella «nessuno» che scrivendo 0 nel numero civico.',
   ok: 'Giusto: <code>char *s = nullptr;</code>.' },
 { q: 'g++ dà un errore su una riga: con le graffe non si possono perdere pezzi, come la parte dopo la virgola. <b>Clicca quella riga.</b>', a: ['c9'],
   why: { c5: 'Qui la parte dopo la virgola si perde, ma il cast dice che lo vuoi: va bene.', c6: 'Anche qui c\'è un cast: va bene.', c7: 'Qui non si perde niente.', c8: 'Qui non si perde niente.', c1: 'Una macro è solo testo.', c2: 'Qui 5 è già un int.' },
   ex: 'Un altro esempio: il bancomat non ti dà 9,50 euro arrotondando di nascosto: o li cambi tu, o niente.',
   ok: 'Giusto: <code>int k{prezzo};</code>. Da 9.5 si perderebbe 0.5: con le graffe g++ si rifiuta (<i>narrowing conversion</i>, «conversione che restringe»). Con <code>=</code> passerebbe senza dire niente.' }];

LI.traceMission('cpp-base', {
  id: 'm3', num: 3, nav: 'Tipi sicuri', title: 'Tipi più sicuri',
  desc: 'bool, const al posto di #define, static_cast, nullptr, e le graffe che non perdono pezzi.',
  goals: String.raw`
  <li>Il tipo <code>bool</code>, con <code>true</code> e <code>false</code>.</li>
  <li>Perché in C++ le costanti si scrivono con <code>const</code>, e i cast con <code>static_cast</code>.</li>
  <li><code>nullptr</code> al posto di NULL, e le graffe che bloccano i travasi.</li>`,
  intro: String.raw`<div class="card" style="border:2px solid var(--star)"><p style="margin:0"><b>Uguale al C:</b> i tipi interi, double, i confronti, i cast, i puntatori. Qui vedi i modi del C++ di scriverli, più sicuri.</p></div>
  <p><b>Il C++ è come un controllore più attento</b>: le regole sono quelle del C, ma ti dà più modi per dire cosa vuoi, e controlla di più. Segui il programma con «Avanti».</p>`,
  game: { star: 'cpp3-tipi', title: 'Il controllore attento', howto: 'Premi «Avanti» fino alla fine. Poi la verifica su un altro programma.' },
  trace: { code: CODE, runs: [{ label: 'Avvio', steps }], vars: ['MAX', 'media', 'voto', 'promosso', 'p'] },
  check: {
    intro: '<p>Un altro programma, un po\' C e un po\' C++. Clicca le righe con il bordo e leggi cosa fanno. Poi la verifica.</p>',
    svg: LI.codeTrace.pic(PROG, 'Il programma della verifica'), parts: PARTS, checks: CHECKS, what: WHAT,
    start: '<p style="margin:0">Comincia dalla riga 1.</p>',
    done: '<p><b>Sai scrivere i tipi alla maniera del C++.</b> Sotto trovi la prova sulla macchina vera.</p>' },
  prova: {
    intro: String.raw`<p>In laboratorio, nella tua cartella, un file <code>tipi.cpp</code>.</p>`,
    steps: String.raw`<li>Scrivi un programma con una costante <code>const</code>, un double e un bool che dice se il double è maggiore della costante. Stampa il bool.</li>
    <li>Prova a cambiare la costante dopo averla creata: cosa dice g++?</li>
    <li>Metti il double in un int con le graffe. Cosa dice g++? E con <code>static_cast</code>?</li>`,
    help: String.raw`Compila con <code>g++ -o tipi tipi.cpp</code> (<a href="#m1">Missione 1</a>). Cambiare una const: <code>error: assignment of read-only variable</code>, «variabile di sola lettura». Con le graffe: <code>error: narrowing conversion</code>. Con <code>int n = static_cast&lt;int&gt;(x);</code> va bene. Se cout stampa 1 e 0 e vuoi true e false, scrivi prima <code>std::cout &lt;&lt; std::boolalpha;</code>.` },
  deep: String.raw`<h4>Gli altri cast</h4>
   <p><code>static_cast</code> è quello per i numeri e per le conversioni normali. Il C++ ne ha altri tre (<code>const_cast</code>, <code>reinterpret_cast</code>, <code>dynamic_cast</code>), per casi speciali: il nome dice cosa fanno, e così un cast pericoloso si riconosce.</p>
   <h4>constexpr</h4>
   <p>Una <code>const</code> può avere un valore che si sa solo quando il programma va. <code>constexpr int MAX = 10;</code> dice in più che il valore si conosce già quando compili: si può usare anche per la grandezza di un vettore.</p>
   <h4>Per chi conosce le unità di misura</h4>
   <p>Un tipo è come l'unità di misura di una grandezza: il C++ controlla che non sommi metri e secondi per sbaglio. Un cast è il cambio di unità dichiarato: lo fai, ma si vede.</p>
   <h4>Per saperne di più</h4>
   <p>Su cppreference.com, in inglese: <a href="https://en.cppreference.com/w/cpp/language/static_cast">static_cast</a> · <a href="https://en.cppreference.com/w/cpp/language/nullptr">nullptr</a> · <a href="https://en.cppreference.com/w/cpp/language/list_initialization">le graffe</a>.</p>`,
  remember: String.raw`
   <li><code>bool</code>: <code>true</code> o <code>false</code>. Un confronto dà un bool.</li>
   <li>Costanti con <code>const</code>, non con <code>#define</code>; cast con <code>static_cast&lt;tipo&gt;(…)</code>.</li>
   <li>Un puntatore che non punta a niente: <code>nullptr</code>.</li>
   <li>Con le graffe, <code>int k{x};</code>, g++ non ti lascia perdere pezzi.</li>`,
});
})(typeof window !== 'undefined' ? window : globalThis);
