/* Progetto «Funzioni e memoria»: il quinto percorso C, dalla dispensa 2cornot2c (Passaggio di parametri per
   valore e per indirizzo, Passaggio di puntatori const, Array come parametri a funzioni, Allocazione dinamica
   della memoria, Sezioni di memoria di un programma C, L'inizializzazione delle variabili, Variabili statiche locali).
   Laboratori in /lab/9_functions, /lab/10_dynamic_memory, /lab/6_pointers/5_pointers.c, /lab/1_variables/1_static_local.c.
   Prototipo, definizione e chiamata sono già in C-Quest (c-base, Missione 3): qui non si ripetono.
   storageKey e id delle missioni non cambiano mai: sono le chiavi dei progressi salvati. */
(function (root) {
const LI = root.LI;
LI.project({
  id: 'c-memoria',
  title: 'Funzioni e memoria',
  storageKey: 'learning-it-c-memoria-v1',
  uses: ['c-puntatori', 'c-flusso', 'c-dati', 'c-base', 'ambiente'], // il glossario mostra anche le parole dei percorsi prima
  desc: 'Passare dati alle funzioni (copie e indirizzi), e chiedere memoria mentre il programma gira, con malloc e free.',
  home: String.raw`
 <h1>Funzioni e memoria</h1>
 <p class="lead">Quando chiami una funzione, il computer le prepara un pezzo di memoria tutto suo. Qui vedi <b>dove</b> stanno le variabili mentre il programma gira, come una funzione può cambiare le variabili di chi la chiama, e come si chiede memoria nuova con <code>malloc</code>.</p>
 <div class="card"><h3 style="margin-top:0">Com'è fatta una missione</h3>
  <ol><li>Un <b>programma da seguire</b> con «Avanti»: la riga che il computer sta facendo e la <b>memoria</b>, divisa in zone: quella di <code>main</code>, quella della funzione chiamata, e le altre.</li>
   <li>La <b>verifica</b>, su un programma diverso: rispondi cliccando le scatole o le righe.</li>
   <li><b>Prova sulla macchina vera</b>, senza i comandi scritti.</li>
   <li>In fondo, chiusi: <b>Approfondimenti</b>, e il riquadro giallo <b>Ricorda</b>.</li></ol></div>
 <div class="card"><h3 style="margin-top:0">Come funzionano le prove</h3>
  <ul><li>Non c'è un tempo limite. Se sbagli, leggi perché e riprova.</li><li>Al secondo errore la risposta giusta si illumina: la fai tu.</li><li>Quando una prova è completa, ottieni una <b style="color:#c99a00">★</b>.</li></ul></div>
 <div class="card" style="border:2px solid var(--star)"><p style="margin:0">Questo percorso viene dopo <a href="?progetto=c-puntatori#home">Puntatori, vettori e stringhe</a>. Usa anche quello che sai sulle funzioni da <a href="?progetto=c-base#m3">C-Quest, Missione 3</a>: prototipo, definizione, chiamata, <code>return</code>. Se una parola non la conosci, cercala nel <a href="#glossario">Glossario</a>.</p></div>
`,
  footer: String.raw`Contenuti tratti e semplificati dalla dispensa <a href="https://github.com/TheBitPoets/2cornot2c">2cornot2c</a>. Gli indirizzi dei disegni sono piccoli e in ordine, per leggerli bene: sul computer vero sono numeri lunghi e cambiano a ogni avvio.`,
  // [parola, spiegazione HTML, id della missione dove compare]
  glossary: [
 ['Chiamante','La funzione che ne chiama un\'altra. In <code>int r = somma(a, b);</code> dentro <code>main</code>, il chiamante è <code>main</code>.','m1'],
 ['Stack','La zona della memoria dove stanno le variabili locali e i parametri. Quando chiami una funzione, il computer le prepara un pezzo di stack; quando la funzione finisce, quel pezzo sparisce.','m1'],
 ['Passaggio per valore','Il modo normale del C: il parametro riceve una <b>copia</b> del valore. Se la funzione cambia la copia, la variabile del chiamante non cambia.','m1'],
 ['Passaggio per indirizzo','Passare a una funzione l\'<b>indirizzo</b> di una variabile (<code>f(&amp;x)</code>), in un parametro puntatore. Con <code>*</code> la funzione può cambiare la variabile del chiamante.','m2'],
 ['Heap','La zona della memoria da cui arriva la memoria chiesta con <code>malloc</code>. Resta finché non la restituisci con <code>free</code>.','m4'],
 ['malloc','Una funzione di <code>stdlib.h</code>: <code>malloc(n)</code> chiede n byte di memoria nell\'heap e restituisce l\'indirizzo del primo. Se non ci riesce, restituisce NULL.','m4'],
 ['free','Una funzione di <code>stdlib.h</code>: <code>free(p)</code> restituisce la memoria chiesta con <code>malloc</code>. Dopo, p non va più usato con <code>*</code> o <code>[]</code>.','m4'],
 ['Allocazione dinamica','Chiedere memoria mentre il programma gira (con <code>malloc</code>), per esempio quando la grandezza di un vettore si sa solo dopo l\'avvio. Il contrario è l\'allocazione <b>statica</b>, decisa quando compili.','m4'],
 ['Memory leak','Memoria chiesta con <code>malloc</code> e mai restituita con <code>free</code>: resta occupata finché il programma non finisce. In italiano «perdita di memoria».','m4'],
 ['Zone della memoria','Le parti in cui il sistema operativo divide la memoria di un programma: <b>text</b> (le istruzioni), <b>data</b> e <b>BSS</b> (variabili globali e <code>static</code>), <b>heap</b>, <b>stack</b>. La dispensa le chiama <i>sezioni</i> o <i>segmenti</i>.','m5'],
 ['static (dentro una funzione)','<code>static int n;</code> in una funzione: una variabile che si vede solo lì dentro, ma non sta nello stack. Nasce all\'avvio del programma, parte da 0 e tiene il suo valore da una chiamata all\'altra.','m5']],
});
})(typeof window !== 'undefined' ? window : globalThis);
