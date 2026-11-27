/* Progetto «Dal C al C++»: per chi ha fatto C-Quest e passa al C++, o li studia insieme.
   Ogni missione parte da quello che C-Quest ha già spiegato: prima cosa resta uguale, poi cosa cambia.
   Fonte: lo standard del C++ e cppreference.com (non c'è una dispensa del C++).
   storageKey e id delle missioni non cambiano mai: sono le chiavi dei progressi salvati. */
(function (root) {
const LI = root.LI;
LI.project({
  id: 'cpp-base',
  title: 'Dal C al C++',
  storageKey: 'learning-it-cpp-base-v1',
  uses: ['c-base', 'ambiente'], // il glossario mostra anche le parole del C e del laboratorio
  desc: 'Il C++ parte dal C. Cosa resta uguale, cosa cambia, cosa c\'è in più: g++, cout e cin, le funzioni.',
  home: String.raw`
 <h1>Dal C al C++</h1>
 <p class="lead">Il C++ è nato dal C. Quasi tutto quello che sai del C vale anche qui. In ogni missione vedi prima <b>cosa resta uguale</b>, poi <b>cosa cambia</b>.</p>
 <div class="card"><h3 style="margin-top:0">Come funzionano le prove</h3>
  <ul><li>Clicca sui disegni.</li><li>Non c'è un tempo limite. Se sbagli, leggi la spiegazione e riprova.</li><li>Quando una prova è completa, ottieni una <b style="color:#c99a00">★</b>.</li></ul></div>
 <div class="card" style="border:2px solid var(--star)"><p style="margin:0">Questo percorso usa quello che spiega <a href="?progetto=c-base#home">C-Quest</a>, dalla Missione 0 alla Missione 3: gcc, le 4 fasi, le variabili, le funzioni. Se una parola non la conosci, cercala nel <a href="#glossario">Glossario</a>.</p></div>
`,
  footer: String.raw`Contenuti basati sullo standard del C++ e su <a href="https://en.cppreference.com/">cppreference.com</a>. Il terminale di questa pagina è una simulazione.`,
  // [parola, spiegazione HTML, id della missione dove compare]
  glossary: [
 ['g++','Il programma che compila il C++. Fa le stesse 4 fasi di gcc e in più collega la libreria del C++.','m1'],
 ['.cpp','L\'estensione dei file sorgente in C++.','m1'],
 ['iostream','L\'header del C++ per scrivere sullo schermo e leggere dalla tastiera: <code>#include &lt;iostream&gt;</code>. Non ha estensione.','m1'],
 ['std::cout','Lo schermo, visto dal programma. Con <code>&lt;&lt;</code> ci mandi un valore: <code>std::cout &lt;&lt; "Ciao";</code>','m1'],
 ['std::cin','La tastiera, vista dal programma. Con <code>&gt;&gt;</code> porti quello che scrivi dentro una variabile: <code>std::cin &gt;&gt; eta;</code>','m1'],
 ['std::','Vuol dire «della libreria standard del C++». <code>std::cout</code> = il <code>cout</code> della libreria standard.','m1'],
 ['Overloading','Due o più funzioni con lo stesso nome e parametri diversi. Il compilatore sceglie quale usare guardando i valori della chiamata. In C non si può.','m2'],
 ['Riferimento','Un parametro scritto con <code>&amp;</code>, come <code>int &amp;n</code>: non è una copia, è un altro nome per la variabile di chi chiama la funzione.','m2'],
 ['Valore predefinito','Un valore pronto per un parametro: <code>void saluta(int volte = 1)</code>. Se nella chiamata manca, si usa quello.','m2'],
 ['using namespace std','Una riga che permette di scrivere <code>cout</code> invece di <code>std::cout</code>. Molti libri la usano.','m1']],
});
})(typeof window !== 'undefined' ? window : globalThis);
