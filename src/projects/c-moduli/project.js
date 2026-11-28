/* Progetto «Programmi in più file»: il settimo percorso C, dalla dispensa 2cornot2c (Linkage, Variabili globali con
   External Linkage e con Internal Linkage, Classi di memorizzazione per le funzioni, Suddivisione in moduli di un
   programma, Introduzione al debugging con GDB). Laboratori in /lab/1_variables (2-4) e /lab/0_intro (4-5).
   Le missioni sono dati per LI.traceMission (src/components/trace-mission.js); M4 e M5 usano LI.gdbSim.
   storageKey e id delle missioni non cambiano mai: sono le chiavi dei progressi salvati. */
(function (root) {
const LI = root.LI;
LI.project({
  id: 'c-moduli',
  title: 'Programmi in più file',
  storageKey: 'learning-it-c-moduli-v1',
  uses: ['c-strutture', 'c-memoria', 'c-puntatori', 'c-flusso', 'c-dati', 'c-base', 'ambiente'], // il glossario mostra anche le parole dei percorsi prima
  desc: 'Dividere un programma in moduli: chi vede cosa fra i file, gli errori del linker, e cercare gli errori con un debugger.',
  home: String.raw`
 <h1>Programmi in più file</h1>
 <p class="lead">Un programma vero è fatto di tanti file <code>.c</code>. Qui impari <b>chi vede cosa</b> fra un file e l'altro (<code>extern</code> e <code>static</code>), a leggere gli <b>errori del linker</b>, e a usare un <b>debugger</b>: un programma che ferma il tuo, una riga alla volta, per guardarci dentro.</p>
 <div class="card"><h3 style="margin-top:0">Com'è fatta una missione</h3>
  <ol><li>Un <b>programma da seguire</b> con «Avanti», oppure, nelle missioni 4 e 5, un <b>debugger finto</b> dove scrivi tu i comandi.</li>
   <li>La <b>verifica</b>, su un programma diverso: rispondi cliccando le righe.</li>
   <li><b>Prova sulla macchina vera</b>, senza i comandi scritti.</li>
   <li>In fondo, chiusi: <b>Approfondimenti</b>, e il riquadro giallo <b>Ricorda</b>.</li></ol></div>
 <div class="card"><h3 style="margin-top:0">Come funzionano le prove</h3>
  <ul><li>Non c'è un tempo limite. Se sbagli, leggi perché e riprova.</li><li>Al secondo errore la risposta giusta si illumina: la fai tu.</li><li>Quando una prova è completa, ottieni una <b style="color:#c99a00">★</b>.</li></ul></div>
 <div class="card" style="border:2px solid var(--star)"><p style="margin:0">Questo percorso viene dopo <a href="?progetto=c-strutture#home">Matrici e strutture</a>. Usa soprattutto due cose di <a href="?progetto=c-base#home">C-Quest</a>: globali e <code>extern</code> (<a href="?progetto=c-base#m2">Missione 2</a>), e la compilazione di più file con <code>gcc</code> (<a href="?progetto=c-base#m4">Missione 4</a>). Se una parola non la conosci, cercala nel <a href="#glossario">Glossario</a>.</p></div>
`,
  footer: String.raw`Contenuti tratti e semplificati dalla dispensa <a href="https://github.com/TheBitPoets/2cornot2c">2cornot2c</a>. Il debugger delle missioni 4 e 5 è una simulazione: conosce solo i comandi che servono, e i suoi messaggi sono quelli di GDB, un po' accorciati.`,
  // [parola, spiegazione HTML, id della missione dove compare]
  glossary: [
 ['Modulo','Un pezzo di programma su un argomento: un file <code>.c</code> con le funzioni e i dati, più un file <code>.h</code> con lo stesso nome, con i prototipi e le dichiarazioni per gli altri file.','m1'],
 ['Linkage','Dice se un nome (di una variabile globale o di una funzione) si può usare anche dagli altri file del programma. <b>External</b>: sì. <b>Internal</b>: solo nel suo file. Le variabili locali non hanno linkage.','m1'],
 ['static (fuori dalle funzioni)','Davanti a una variabile globale o a una funzione: quel nome resta <b>solo nel suo file</b> (internal linkage). Gli altri file non lo vedono, e possono usare lo stesso nome per altre cose.','m2'],
 ['Multiple definition','Errore del linker: «definizione doppia». Due file oggetto definiscono la stessa variabile globale o la stessa funzione, e il linker non sa quale usare.','m3'],
 ['Debugger','Un programma che fa partire il tuo e lo ferma dove vuoi tu, per guardare la riga a cui è arrivato e il valore delle variabili.','m4'],
 ['GDB','GNU Debugger: il debugger che c\'è nella macchina del corso. Si avvia con <code>gdb ./programma</code>; i comandi si scrivono dopo <code>(gdb)</code>.','m4'],
 ['Breakpoint','Un punto in cui il debugger ferma il programma, <b>prima</b> di eseguire quella riga. In GDB: <code>break main</code> o <code>break 5</code>.','m4'],
 ['Opzione -g','<code>gcc -g</code> mette nell\'eseguibile le informazioni per il debugger: i numeri delle righe e i nomi delle variabili.','m4']],
});
})(typeof window !== 'undefined' ? window : globalThis);
