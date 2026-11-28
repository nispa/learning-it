/* Progetto «Puntatori, vettori e stringhe»: il quarto percorso C, dalla dispensa 2cornot2c (I puntatori,
   Puntatori non inizializzati, Il puntatore nullo, Aritmetica puntatori, Vettori, Relazione tra array e
   puntatori, Differenza tra puntatori, Le stringhe, Dettagli sull'inizializzazione, Stampare una stringa).
   Laboratori in /lab/6_pointers, /lab/7_array, /lab/8_strings. I laboratori con funzioni, matrici e malloc
   (5, 9-12 dei puntatori, 7_array.c) sono dei percorsi dopo.
   storageKey e id delle missioni non cambiano mai: sono le chiavi dei progressi salvati. */
(function (root) {
const LI = root.LI;
LI.project({
  id: 'c-puntatori',
  title: 'Puntatori, vettori e stringhe',
  storageKey: 'learning-it-c-puntatori-v1',
  uses: ['c-flusso', 'c-dati', 'c-base', 'ambiente'], // il glossario mostra anche le parole dei percorsi prima
  desc: 'Lavorare con gli indirizzi della memoria, con le liste di valori (i vettori) e con il testo (le stringhe).',
  home: String.raw`
 <h1>Puntatori, vettori e stringhe</h1>
 <p class="lead">Ogni variabile sta in un posto della memoria, e quel posto ha un <b>indirizzo</b>. Qui impari a usare gli indirizzi: con i <b>puntatori</b>, con i <b>vettori</b> (tanti valori in fila) e con le <b>stringhe</b> (il testo).</p>
 <div class="card"><h3 style="margin-top:0">Com'è fatta una missione</h3>
  <ol><li>Un <b>programma da seguire</b> con «Avanti»: vedi la riga che il computer sta facendo, e la <b>memoria</b> disegnata a scatole, con gli indirizzi.</li>
   <li>La <b>verifica</b>, su un programma diverso: rispondi cliccando le scatole o le righe. Quando una parte è finita, sotto si apre la parte dopo.</li>
   <li><b>Prova sulla macchina vera</b>, senza i comandi scritti.</li>
   <li>In fondo, chiusi: <b>Approfondimenti</b>, e il riquadro giallo <b>Ricorda</b>.</li></ol></div>
 <div class="card"><h3 style="margin-top:0">Come leggere la memoria</h3>
  <p>Ogni scatola è una variabile. <b>Sopra</b> c'è il suo indirizzo, <b>dentro</b> il valore, <b>sotto</b> il nome.</p>
  ${LI.memBoxes([{ a: '0x1000', n: 'pv', v: '0x1008', ptr: 1 }, { a: '0x1008', n: 'voto', v: '8' }], 'Esempio: due scatole')}
  <p style="margin:0">Le scatole di questo colore contengono un <b style="color:var(--addr)">indirizzo</b>. La scritta <b style="color:var(--addr)">↑ pv</b> sotto una scatola vuol dire: «<code>pv</code> contiene l'indirizzo di questa scatola».</p></div>
 <div class="card"><h3 style="margin-top:0">Come funzionano le prove</h3>
  <ul><li>Non c'è un tempo limite. Se sbagli, leggi perché e riprova.</li><li>Al secondo errore la risposta giusta si illumina: la fai tu.</li><li>Quando una prova è completa, ottieni una <b style="color:#c99a00">★</b>.</li></ul></div>
 <div class="card" style="border:2px solid var(--star)"><p style="margin:0">Questo percorso viene dopo <a href="?progetto=c-flusso#home">Decisioni e cicli</a>: usa il ciclo <code>for</code>, <code>char</code> e la tabella ASCII, <code>sizeof</code> e gli indirizzi in esadecimale (<a href="?progetto=c-dati#m1">Dati e operatori, Missione 1</a>). Se una parola non la conosci, cercala nel <a href="#glossario">Glossario</a>.</p></div>
`,
  footer: String.raw`Contenuti tratti e semplificati dalla dispensa <a href="https://github.com/TheBitPoets/2cornot2c">2cornot2c</a>. Gli indirizzi dei disegni sono piccoli e in ordine, per leggerli bene: sul computer vero sono numeri lunghi, come <code>0x7ffd5a3c8e10</code>, e cambiano ogni volta che avvii il programma.`,
  // [parola, spiegazione HTML, id della missione dove compare]
  glossary: [
 ['Puntatore','Una variabile che contiene un <b>indirizzo</b>: dice dove sta un\'altra variabile. Si dichiara con <code>*</code>: <code>int *p;</code> è un puntatore a <code>int</code>.','m1'],
 ['Operatore &','<code>&amp;x</code> vuol dire «l\'indirizzo di x». La dispensa lo chiama <b>operatore di indirizzamento</b>.','m1'],
 ['%p','Il segnaposto di <code>printf</code> per stampare un indirizzo, in esadecimale.','m1'],
 ['Dereferenziazione','Usare un puntatore per arrivare alla variabile a cui punta, con l\'operatore <code>*</code>: <code>*p</code> vuol dire «la variabile dove punta p». Si può leggere e anche scrivere: <code>*p = 5;</code>.','m2'],
 ['Valore sporco','Il valore che ha una variabile locale quando la crei senza darle un valore: un numero rimasto in quella memoria, a caso. Non si può prevedere.','m3'],
 ['NULL','Il puntatore nullo: vale 0 e vuol dire «non punta a niente». Non si può usare con <code>*</code>. Si controlla prima: <code>if (p != NULL)</code>.','m3'],
 ['Segmentation fault','Il messaggio che compare quando il programma tocca memoria che non è sua: il sistema operativo lo ferma. Capita spesso usando con <code>*</code> un puntatore sbagliato.','m3'],
 ['Comportamento indefinito','Una cosa che il C non permette, ma che il compilatore non sempre blocca: il programma può fare qualunque cosa (fermarsi, stampare numeri strani, sembrare giusto). Non si fa mai. In inglese <i>undefined behavior</i>.','m3'],
 ['Vettore (array)','Tanti valori dello stesso tipo, uno dopo l\'altro in memoria, con un nome solo: <code>int gol[4];</code> ha 4 <b>elementi</b>.','m4'],
 ['Indice','Il numero tra quadre che sceglie un elemento: <code>gol[0]</code> è il primo. Con N elementi gli indici vanno da 0 a N - 1.','m4'],
 ['Aritmetica dei puntatori','Fare <code>+</code> e <code>-</code> con un puntatore: <code>p + 1</code> è l\'indirizzo dell\'elemento dopo, cioè tanti byte più avanti quanti ne occupa un elemento.','m5'],
 ['float, double','I tipi per i numeri con la virgola, come <code>2.5</code>. Un <code>float</code> occupa 4 byte, un <code>double</code> 8 ed è più preciso. Si stampano con <code>%f</code>; <code>%.1f</code> stampa una sola cifra dopo la virgola.','m5'],
 ['Stringa','Un testo. In C è un vettore di <code>char</code> che finisce con il carattere <code>\0</code>. Si scrive tra virgolette doppie: <code>"ciao"</code>.','m6'],
 ['Carattere di fine stringa (\\0)','Il <code>char</code> che vale 0 e chiude ogni stringa. Non si stampa. È diverso dal carattere <code>\'0\'</code>, che in ASCII vale 48.','m6'],
 ['%s','Il segnaposto di <code>printf</code> per stampare una stringa: parte dall\'indirizzo che gli dai e stampa i caratteri fino al <code>\\0</code>.','m6'],
 ['strlen','Una funzione di <code>string.h</code>: conta i caratteri di una stringa prima del <code>\\0</code>. <code>strlen("ciao")</code> vale 4.','m6'],
 ['Letterale stringa','Una stringa scritta nel programma tra virgolette, come <code>"ciao"</code>. Il computer la mette in una memoria che non va cambiata.','m7'],
 ['strcpy','Una funzione di <code>string.h</code>: <code>strcpy(dove, "testo")</code> copia una stringa in un vettore di <code>char</code>. Non controlla se c\'è posto: lo devi sapere tu.','m7']],
});
})(typeof window !== 'undefined' ? window : globalThis);
