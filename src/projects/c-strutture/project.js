/* Progetto «Matrici e strutture»: il sesto percorso C, dalla dispensa 2cornot2c (Array bidimensionali, Array di
   puntatori, Differenza tra array bidimensionali e array di puntatori, Allocazione dinamica di matrici, Le strutture,
   Passaggio di strutture a funzioni). Laboratori in /lab/7_array/7_array.c, /lab/6_pointers (9-12), /lab/11_structs.
   Le missioni sono dati per LI.traceMission (src/components/trace-mission.js).
   storageKey e id delle missioni non cambiano mai: sono le chiavi dei progressi salvati. */
(function (root) {
const LI = root.LI;
LI.project({
  id: 'c-strutture',
  title: 'Matrici e strutture',
  storageKey: 'learning-it-c-strutture-v1',
  uses: ['c-memoria', 'c-puntatori', 'c-flusso', 'c-dati', 'c-base', 'ambiente'], // il glossario mostra anche le parole dei percorsi prima
  desc: 'Tabelle di valori (le matrici), liste di stringhe, e dati fatti di più parti (le strutture).',
  home: String.raw`
 <h1>Matrici e strutture</h1>
 <p class="lead">Finora una variabile era un valore, o una fila di valori dello stesso tipo. Qui impari le <b>tabelle</b> (righe e colonne: le matrici), le <b>liste di stringhe</b>, e le <b>strutture</b>: dati fatti di più parti, anche di tipo diverso, come una scheda con delle caselle.</p>
 <div class="card"><h3 style="margin-top:0">Com'è fatta una missione</h3>
  <ol><li>Un <b>programma da seguire</b> con «Avanti»: la riga che il computer sta facendo e la memoria, a scatole.</li>
   <li>La <b>verifica</b>, su un programma diverso: rispondi cliccando le scatole o le righe.</li>
   <li><b>Prova sulla macchina vera</b>, senza i comandi scritti.</li>
   <li>In fondo, chiusi: <b>Approfondimenti</b>, e il riquadro giallo <b>Ricorda</b>.</li></ol></div>
 <div class="card"><h3 style="margin-top:0">Come funzionano le prove</h3>
  <ul><li>Non c'è un tempo limite. Se sbagli, leggi perché e riprova.</li><li>Al secondo errore la risposta giusta si illumina: la fai tu.</li><li>Quando una prova è completa, ottieni una <b style="color:#c99a00">★</b>.</li></ul></div>
 <div class="card" style="border:2px solid var(--star)"><p style="margin:0">Questo percorso viene dopo <a href="?progetto=c-memoria#home">Funzioni e memoria</a>: usa i vettori, i puntatori, le stringhe, <code>malloc</code> e <code>free</code>, e il passaggio per indirizzo. Se una parola non la conosci, cercala nel <a href="#glossario">Glossario</a>.</p></div>
`,
  footer: String.raw`Contenuti tratti e semplificati dalla dispensa <a href="https://github.com/TheBitPoets/2cornot2c">2cornot2c</a>. Gli indirizzi dei disegni sono piccoli e in ordine, per leggerli bene: sul computer vero sono numeri lunghi e cambiano a ogni avvio.`,
  // [parola, spiegazione HTML, id della missione dove compare]
  glossary: [
 ['Matrice','Un vettore con due indici, righe e colonne: <code>int tab[2][3];</code> ha 2 righe e 3 colonne. La dispensa la chiama anche <b>array bidimensionale</b>. In memoria è una fila sola: prima tutta la riga 0, poi la riga 1.','m1'],
 ['Indice di riga, indice di colonna','In <code>tab[i][j]</code>, i sceglie la riga e j la colonna. Tutti e due partono da 0.','m1'],
 ['Vettore di puntatori','Un vettore i cui elementi sono puntatori, per esempio <code>const char *colori[3]</code>: tre indirizzi di stringhe, che possono essere lunghe in modo diverso.','m2'],
 ['Puntatore a puntatore','Un puntatore che contiene l\'indirizzo di un altro puntatore: <code>char **lista</code>. Serve, per esempio, per un vettore di puntatori chiesto con malloc.','m3'],
 ['Struttura (struct)','Un tipo nuovo fatto di più parti, anche di tipo diverso: <code>struct punto { int x; int y; };</code>. Ogni parte si chiama <b>campo</b>.','m4'],
 ['Campo','Una parte di una struttura, con il suo tipo e il suo nome: in <code>struct punto</code>, x e y sono campi.','m4'],
 ['Operatore . (punto)','Sceglie un campo di una variabile struttura: <code>a.x</code>.','m4'],
 ['Operatore ->','Sceglie un campo attraverso un puntatore a struttura: <code>pa-&gt;x</code>, che vuol dire <code>(*pa).x</code>.','m4']],
});
})(typeof window !== 'undefined' ? window : globalThis);
