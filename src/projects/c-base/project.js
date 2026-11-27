/* Progetto «C base»: dal file .c al programma, sulla dispensa 2cornot2c.
   storageKey e id delle missioni non cambiano mai: sono le chiavi dei progressi salvati. */
(function (root) {
const LI = root.LI;
LI.project({
  id: 'c-base',
  title: 'C-Quest · dal codice al programma',
  storageKey: 'cquest-v1',
  uses: ['ambiente'], // il glossario mostra anche le parole del laboratorio (terminale, comandi, vim)
  desc: 'Cosa succede quando scrivi un file <code>.c</code> e lo trasformi in un programma. gcc, le 4 fasi, le variabili, le funzioni, più file, il preprocessore.',
  home: String.raw`
 <h1>Dal file <code>.c</code> al programma che gira</h1>
 <p class="lead">Ci sono 6 missioni, da 0 a 5. Si guarda, si clicca, si prova. Ogni missione è fatta sempre allo stesso modo.</p>
 <div class="card"><h3 style="margin-top:0">Com'è fatta una missione</h3>
  <ol><li><b>Cosa imparerai</b>: due o tre righe in alto.</li>
   <li>Un <b>disegno</b>: clicca ogni pezzo e leggi cosa fa.</li>
   <li>La <b>verifica</b>: si risponde cliccando il disegno. Quando una parte è finita, sotto si apre la parte dopo.</li>
   <li><b>Prova sulla macchina vera</b>: le stesse cose nella macchina virtuale del corso, senza i comandi scritti.</li>
   <li>In fondo, chiusi: <b>E in C++?</b> (cosa cambia nel C++), <b>Approfondimenti</b> (estratti della dispensa e curiosità), e il riquadro giallo <b>Ricorda</b>.</li></ol></div>
 <div class="grid2">
  <div class="card"><h3 style="margin-top:0">Come funzionano le prove</h3>
   <ul><li>Non c'è un tempo limite.</li><li>Se sbagli, leggi perché e riprova. Al secondo errore la risposta giusta si illumina: la clicchi tu.</li><li>Quando una prova è completa, ottieni una <b style="color:#c99a00">★</b>.</li><li>Le stelle restano salvate in questo browser.</li></ul></div>
  <div class="card"><h3 style="margin-top:0">I colori hanno sempre lo stesso significato</h3>
   <p style="margin:0"><span class="tag t-pp">Preprocessore</span> <span class="tag t-cc">Compilatore</span> <span class="tag t-as">Assemblatore</span> <span class="tag t-ld">Linker</span></p>
   <p style="margin:.6em 0 0"><span class="tag t-g">variabile globale</span> <span class="tag t-l">variabile locale</span></p>
   <p style="margin:.6em 0 0"><span class="tag t-p">prototipo</span> <span class="tag t-d">definizione</span> <span class="tag t-c">chiamata</span></p></div>
 </div>
 <div class="card" style="border:2px solid var(--star)"><p style="margin:0">Prima di questo percorso fai <a href="?progetto=ambiente#home">Il laboratorio</a>: spiega il computer del corso, il terminale, com'è fatto un comando e vim. Poi comincia dalla <b>Missione 0</b>. Se trovi una parola che non conosci, cercala nel <a href="#glossario">Glossario</a>.</p></div>
`,
  footer: String.raw`Contenuti tratti e semplificati dalla dispensa <a href="https://github.com/TheBitPoets/2cornot2c">2cornot2c</a>. Il terminale e il compilatore di questa pagina sono simulazioni.`,
  // [parola, spiegazione HTML, id della missione dove compare]
  glossary: [
 ['a.out','Il nome che gcc dà al programma quando non scegli un nome con <code>-o</code>.','m0'],
 ['Assemblatore (as)','La fase 3 della compilazione. Trasforma l\'assembly in codice macchina e crea il file oggetto <code>.o</code>.','m1'],
 ['Assembly','Linguaggio con istruzioni per la CPU scritte come parole brevi (<code>mov</code>, <code>call</code>). Si trova nei file <code>.s</code>.','m1'],
 ['Blocco','Un gruppo di istruzioni tra <code>{</code> e <code>}</code>. Il corpo di una funzione è un blocco.','m2'],
 ['Chiamata di funzione','Il punto del codice in cui usi una funzione: <code>somma(2, 3)</code>.','m3'],
 ['Codice macchina','Le istruzioni in binario (0 e 1) che la CPU sa eseguire direttamente.','m1'],
 ['Codice sorgente','Il testo del programma scritto da te in linguaggio C, nei file <code>.c</code> e <code>.h</code>.','m0'],
 ['Compilatore','La fase 2: traduce il codice C in assembly e controlla gli errori. Spesso si chiama «compilatore» anche tutto gcc.','m1'],
 ['Definizione di funzione','Intestazione più corpo <code>{ }</code>: dice cosa fa la funzione.','m3'],
 ['Definizione di variabile','L\'istruzione che crea la variabile in memoria.','m2'],
 ['Dichiarazione','Annuncia al compilatore nome e tipo (di una variabile o di una funzione) senza crearla. Per le funzioni è il prototipo.','m2'],
 ['Direttiva','Una riga che inizia con <code>#</code>: un ordine per il preprocessore (<code>#include</code>, <code>#define</code>, <code>#if</code>…).','m5'],
 ['Eseguibile','Il file finale, creato dal linker, che si può avviare con <code>./nome</code>.','m0'],
 ['extern','Parola del C che vuol dire «esiste da un\'altra parte». Si usa per <b>dichiarare</b> una variabile globale creata in un altro file.','m2'],
 ['Espansione','Quando il preprocessore sostituisce il nome di una macro con il suo testo.','m5'],
 ['Estensione','La parte del nome di un file dopo il punto: <code>.c</code>, <code>.h</code>, <code>.o</code>. Indica il tipo di file.','m0'],
 ['File oggetto (.o)','Codice macchina di un solo file sorgente, non ancora completo. Lo crea l\'assemblatore (<code>gcc -c</code>). Non si può avviare.','m1'],
 ['Funzione','Un gruppo di istruzioni con un nome, che svolge un compito. Riceve parametri e restituisce un valore.','m3'],
 ['gcc','Il programma che compila il codice C. Esegue le 4 fasi: preprocessore, compilatore, assemblatore, linker.','m0'],
 ['Header (.h)','File di intestazione: contiene prototipi. Si copia nel codice con <code>#include</code>.','m3'],
 ['Identificatore','Il nome di una variabile o di una funzione.','m2'],
 ['Libreria','Raccolta di funzioni già scritte e già compilate (in file oggetto), ad esempio <code>printf</code> della libreria C.','m3'],
 ['Linker (ld)','La fase 4: unisce i file oggetto (i tuoi e quelli della libreria) e crea l\'eseguibile.','m1'],
 ['Macro','Un nome a cui colleghi un pezzo di testo con <code>#define</code>. Il preprocessore sostituisce il nome con il testo.','m5'],
 ['Parametro','Una variabile locale di una funzione che riceve il valore passato nella chiamata.','m3'],
 ['Preprocessore (cpp)','La fase 1: lavora sul testo. Esegue le direttive <code>#</code>, sostituisce le macro, toglie i commenti. Crea il file <code>.i</code>.','m5'],
 ['Protezione dell\'header','Tre righe intorno a un file <code>.h</code> (<code>#ifndef NOME_H</code>, <code>#define NOME_H</code>, <code>#endif</code>) che lo fanno copiare una volta sola, anche se è incluso più volte.','m5'],
 ['Prototipo','La dichiarazione di una funzione: tipo di ritorno, nome, tipi dei parametri e <code>;</code>. Serve al compilatore per controllare le chiamate.','m3'],
 ['Tempo di vita','Il periodo, durante l\'esecuzione, in cui una variabile esiste in memoria.','m2'],
 ['Tipo','Dice che genere di dato contiene una variabile e quanti byte occupa: <code>int</code>, <code>char</code>, <code>double</code>.','m2'],
 ['Undefined reference','Errore del linker: una funzione è usata, ma il linker non trova il suo codice in nessun file oggetto.','m4'],
 ['Valore di ritorno','Il risultato che una funzione restituisce con <code>return</code>.','m3'],
 ['Variabile globale','Definita fuori da tutte le funzioni. Visibile in tutto il file (dalla sua riga in giù) e vive per tutto il programma.','m2'],
 ['Variabile locale','Definita dentro un blocco (anche i parametri). Visibile solo nel blocco, vive solo mentre il blocco è in esecuzione.','m2'],
 ['Visibilità (scope)','Le righe di codice in cui puoi usare il nome di una variabile.','m2'],
 ['Warning','Un avviso del compilatore: il programma viene creato, ma probabilmente c\'è un errore da correggere.','m3']],
});
})((typeof window !== 'undefined' ? window : globalThis));
