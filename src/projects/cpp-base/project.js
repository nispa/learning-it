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
  uses: ['c-strutture', 'c-memoria', 'c-puntatori', 'c-flusso', 'c-dati', 'c-base', 'ambiente'], // il glossario mostra anche le parole del C e del laboratorio
  desc: 'Il C++ parte dal C. Cosa resta uguale, cosa cambia, cosa c\'è in più: g++, cout e cin, le funzioni, i tipi più sicuri, string e vector, new e delete, le classi.',
  home: String.raw`
 <h1>Dal C al C++</h1>
 <p class="lead">Il C++ è nato dal C. Quasi tutto quello che sai del C vale anche qui. In ogni missione vedi prima <b>cosa resta uguale</b>, poi <b>cosa cambia</b>.</p>
 <div class="card"><h3 style="margin-top:0">Come funzionano le prove</h3>
  <ul><li>Clicca sui disegni.</li><li>Non c'è un tempo limite. Se sbagli, leggi la spiegazione e riprova.</li><li>Quando una prova è completa, ottieni una <b style="color:#c99a00">★</b>.</li></ul></div>
 <div class="card" style="border:2px solid var(--star)"><p style="margin:0">Le missioni 1 e 2 usano quello che spiega <a href="?progetto=c-base#home">C-Quest</a>: gcc, le 4 fasi, le variabili, le funzioni. Dalla missione 3 servono anche i percorsi del C dopo: i tipi e i cast (<a href="?progetto=c-dati#home">Dati e operatori</a>), puntatori, vettori e stringhe (<a href="?progetto=c-puntatori#home">Puntatori</a>), malloc (<a href="?progetto=c-memoria#home">Funzioni e memoria</a>) e le struct (<a href="?progetto=c-strutture#home">Matrici e strutture</a>). Se una parola non la conosci, cercala nel <a href="#glossario">Glossario</a>.</p></div>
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
 ['bool','Il tipo per vero e falso: vale <code>true</code> o <code>false</code>. Un confronto dà un bool.','m3'],
 ['static_cast','Il cast del C++: <code>static_cast&lt;int&gt;(x)</code> fa quello che in C fa <code>(int) x</code>, ma si vede meglio.','m3'],
 ['nullptr','Il puntatore che non punta a niente, al posto di NULL.','m3'],
 ['Inizializzazione con le graffe','<code>int k{x};</code>: come <code>int k = x;</code>, ma g++ dà errore se si perde un pezzo del valore (per esempio la parte dopo la virgola).','m3'],
 ['std::string','Il tipo del C++ per le stringhe (<code>#include &lt;string&gt;</code>): sa quanto è lunga (<code>size()</code>), cresce da sola, si attacca con <code>+</code> e si confronta con <code>==</code>.','m4'],
 ['std::vector','Un vettore che cresce (<code>#include &lt;vector&gt;</code>): <code>push_back</code> aggiunge in fondo, <code>size()</code> dice quanti elementi ha, <code>at(i)</code> controlla l\'indice.','m5'],
 ['for su tutti gli elementi','<code>for (int x : v)</code>: x prende uno dopo l\'altro tutti gli elementi di v. Niente indice.','m5'],
 ['new, delete','Chiedono e restituiscono memoria nello heap: <code>new int(5)</code> con <code>delete</code>, <code>new int[n]</code> con <code>delete[]</code>.','m6'],
 ['Classe','Un tipo con dati (campi) e funzioni (metodi) insieme. Si scrive <code>class Nome { … };</code>.','m7'],
 ['Oggetto','Una variabile di una classe: in <code>Conto mio(50);</code>, mio è un oggetto.','m7'],
 ['Metodo','Una funzione che sta dentro una classe e lavora sui campi dell\'oggetto: si chiama con il punto, <code>mio.versa(20)</code>.','m7'],
 ['Costruttore','Il metodo con lo stesso nome della classe: parte da solo quando un oggetto nasce, e gli dà i primi valori.','m7'],
 ['public, private','Dentro una classe: quello che è <code>public</code> si usa anche da fuori; quello che è <code>private</code> solo dai metodi della classe.','m7'],
 ['using namespace std','Una riga che permette di scrivere <code>cout</code> invece di <code>std::cout</code>. Molti libri la usano.','m1']],
});
})(typeof window !== 'undefined' ? window : globalThis);
