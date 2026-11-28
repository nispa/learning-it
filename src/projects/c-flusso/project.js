/* Progetto «Decisioni e cicli»: il terzo percorso C, dalla dispensa 2cornot2c («Controllo del flusso»:
   operatori logici e relazionali, if-else, condizioni complesse, for, while, do-while, switch, break e continue).
   Laboratori in /lab/5_control_statements.
   storageKey e id delle missioni non cambiano mai: sono le chiavi dei progressi salvati. */
(function (root) {
const LI = root.LI;
LI.project({
  id: 'c-flusso',
  title: 'Decisioni e cicli',
  storageKey: 'learning-it-c-flusso-v1',
  uses: ['c-dati', 'c-base', 'ambiente'], // il glossario mostra anche le parole dei percorsi prima
  desc: 'Far scegliere al programma cosa fare, e fargli ripetere delle istruzioni. Condizioni, if, switch, cicli.',
  home: String.raw`
 <h1>Decisioni e cicli</h1>
 <p class="lead">Finora i tuoi programmi facevano le righe una dopo l'altra, dalla prima all'ultima. Qui impari a far <b>scegliere</b> al programma quali righe fare, e a fargli <b>ripetere</b> delle righe.</p>
 <div class="card"><h3 style="margin-top:0">Com'è fatta una missione</h3>
  <ol><li>Un <b>programma da seguire</b> con «Avanti»: vedi la riga che il computer sta facendo, le variabili e quello che stampa.</li>
   <li>La <b>verifica</b>, su un programma diverso: rispondi cliccando le righe. Quando una parte è finita, sotto si apre la parte dopo.</li>
   <li><b>Prova sulla macchina vera</b>, senza i comandi scritti.</li>
   <li>In fondo, chiusi: <b>Approfondimenti</b>, e il riquadro giallo <b>Ricorda</b>.</li></ol></div>
 <div class="card"><h3 style="margin-top:0">Come funzionano le prove</h3>
  <ul><li>Non c'è un tempo limite. Se sbagli, leggi perché e riprova.</li><li>Al secondo errore la risposta giusta si illumina: la fai tu.</li><li>Quando una prova è completa, ottieni una <b style="color:#c99a00">★</b>.</li></ul></div>
 <div class="card" style="border:2px solid var(--star)"><p style="margin:0">Questo percorso viene dopo <a href="?progetto=c-dati#home">Dati e operatori</a>: usa le variabili, <code>printf</code>, <code>char</code>, gli operatori <code>%</code> e <code>++</code>. Se una parola non la conosci, cercala nel <a href="#glossario">Glossario</a>.</p></div>
`,
  footer: String.raw`Contenuti tratti e semplificati dalla dispensa <a href="https://github.com/TheBitPoets/2cornot2c">2cornot2c</a>. I programmi da seguire sono disegni semplificati: il computer vero fa le stesse cose, molto più in fretta.`,
  // [parola, spiegazione HTML, id della missione dove compare]
  glossary: [
 ['Condizione','Una domanda a cui il programma risponde sì o no, per esempio <code>x &lt; 10</code>. In C la risposta è un numero: 1 se è vera, 0 se è falsa.','m1'],
 ['Vero e falso','In C <b>falso</b> è 0. <b>Vero</b> è ogni numero diverso da 0; un confronto vero vale 1.','m1'],
 ['Operatori di confronto','<code>&lt;</code> minore, <code>&gt;</code> maggiore, <code>&lt;=</code> minore o uguale, <code>&gt;=</code> maggiore o uguale, <code>==</code> uguale, <code>!=</code> diverso. La dispensa li chiama <b>operatori relazionali</b>.','m1'],
 ['Operatori logici','Uniscono o capovolgono le condizioni. <code>&amp;&amp;</code> (e): vera solo se tutte e due sono vere. <code>||</code> (o): vera se almeno una è vera. <code>!</code> (non): capovolge, il vero diventa falso.','m1'],
 ['if, else','<code>if (condizione) { … }</code>: le righe tra le graffe si fanno solo se la condizione è vera. Con <code>else { … }</code> dopo: le righe dell\'else si fanno solo se è falsa.','m2'],
 ['else if','Una scelta tra più strade: <code>if (…) { … } else if (…) { … } else { … }</code>. Si controllano le condizioni in ordine; si fa solo la strada della prima vera.','m2'],
 ['switch, case','<code>switch (valore) { case 1: … }</code>: il programma salta al <code>case</code> che ha lo stesso valore. Il valore deve essere un numero intero (anche un <code>char</code>).','m3'],
 ['break','Esce subito dallo <code>switch</code> o dal ciclo in cui si trova. Senza <code>break</code>, in uno switch si continua con le righe del case dopo.','m3'],
 ['default','Nello <code>switch</code>, la strada da fare quando nessun <code>case</code> ha il valore giusto. Si può non scrivere.','m3'],
 ['Ciclo','Un gruppo di righe che il programma ripete. Ogni ripetizione è un <b>giro</b> (la dispensa dice <i>iterazione</i>). In inglese <i>loop</i>.','m4'],
 ['while','<code>while (condizione) { … }</code>: controlla la condizione; se è vera fa le righe tra le graffe e torna a controllare. Se è falsa già all\'inizio, non fa nessun giro.','m4'],
 ['do-while','<code>do { … } while (condizione);</code>: come il <code>while</code>, ma la condizione si controlla alla fine del giro. Quindi fa sempre almeno un giro.','m4'],
 ['Ciclo infinito','Un ciclo la cui condizione resta sempre vera: non finisce mai. Nel terminale si ferma con Ctrl+C.','m4'],
 ['for','<code>for (inizio; condizione; passo) { … }</code>: un ciclo con le tre parti sulla stessa riga. L\'inizio si fa una volta; la condizione prima di ogni giro; il passo alla fine di ogni giro.','m5'],
 ['continue','In un ciclo, salta il resto del giro e passa subito al giro dopo (nel <code>for</code>, prima fa il passo).','m6']],
});
})(typeof window !== 'undefined' ? window : globalThis);
