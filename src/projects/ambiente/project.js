/* Progetto «Il laboratorio»: il computer del corso, il terminale, i comandi, vim.
   Non parla di C: serve a tutti i percorsi che vengono dopo.
   Terminale e vim stavano nella Missione 0 di C-Quest: importStars porta qui le stelle già prese.
   storageKey e id delle missioni non cambiano mai: sono le chiavi dei progressi salvati. */
(function (root) {
const LI = root.LI;
LI.project({
  id: 'ambiente',
  title: 'Il laboratorio · il computer del corso',
  storageKey: 'learning-it-ambiente-v1',
  uses: ['computer'], // il glossario mostra anche i pezzi del computer (processore, RAM, disco…)
  importStars: { from: 'cquest-v1', ids: ['m0-nav', 'm0-make', 'm0-vim'] },
  desc: 'Il computer che il docente ha preparato per il corso, il terminale, com\'è fatto un comando, vim.',
  home: String.raw`
 <h1>Il laboratorio</h1>
 <p class="lead">Prima di programmare servono gli attrezzi: il computer del corso, il terminale e un editor per scrivere i file. Ci sono 4 missioni. Ogni missione ha la stessa struttura: <b>1.</b> cosa imparerai, <b>2.</b> spiegazione, <b>3.</b> prove, <b>4.</b> riquadro giallo «Ricorda».</p>
 <div class="grid2">
  <div class="card"><h3 style="margin-top:0">Come funzionano le prove</h3>
   <ul><li>Non c'è un tempo limite.</li><li>Se sbagli, leggi la spiegazione e riprova. Non perdi niente.</li><li>Quando una prova è completa, ottieni una <b style="color:#c99a00">★</b>.</li><li>Le stelle restano salvate in questo browser.</li></ul></div>
  <div class="card"><h3 style="margin-top:0">Questo percorso serve a tutti gli altri</h3>
   <p style="margin:0">Qui non c'è ancora il linguaggio C. Impari a usare il computer del corso. Lo userai in <b>tutti</b> i percorsi che vengono dopo. Se trovi una parola che non conosci, cercala nel <a href="#glossario">Glossario</a>.</p></div>
 </div>
`,
  footer: String.raw`Contenuti tratti e semplificati dalla dispensa <a href="https://github.com/TheBitPoets/2cornot2c">2cornot2c</a> (Introduzione e Installare l'ambiente di sviluppo). Il terminale di questa pagina è una simulazione.`,
  // [parola, spiegazione HTML, id della missione dove compare]
  glossary: [
 ['Argomento','In un comando, una parola che non è il programma e non è un\'opzione. Di solito è un file o una cartella su cui lavorare.','m3'],
 ['cat','Comando che mostra sullo schermo il contenuto di un file di testo, senza modificarlo.','m2'],
 ['Cartella (directory)','Un contenitore di file. Nel terminale sei sempre dentro una cartella, e i comandi lavorano lì.','m2'],
 ['Cartella condivisa','Una cartella che si vede sia dal PC sia dalla macchina virtuale. Sono gli stessi file: se ne cambi uno da una parte, cambia anche dall\'altra. Nel corso sono <code>/lab</code> e <code>/lab2</code>.','m1'],
 ['Cartella personale (casa)','La tua cartella, <code>/home/vagrant</code>. Si scrive anche <code>~</code>. <code>cd</code> da solo ti riporta lì.','m2'],
 ['cd','Comando che cambia la cartella in cui sei (da <i>change directory</i>). <code>cd ..</code> sale di una cartella, <code>cd</code> da solo torna a casa.','m2'],
 ['clear','Comando che pulisce lo schermo del terminale. I file non cambiano.','m2'],
 ['Comando','Un ordine scritto nel terminale: una riga di parole separate da spazi. La prima parola è il programma da avviare.','m3'],
 ['cp','Comando che copia un file (da <i>copy</i>).','m2'],
 ['Editor di testo','Programma per scrivere e modificare file di testo, ad esempio vim o nano.','m4'],
 ['Linux','Un sistema operativo, come Windows. È quello che usano i programmatori del corso.','m1'],
 ['ls','Comando che elenca i file della cartella in cui ti trovi (da <i>list</i>). Con l\'opzione <code>-l</code> mostra anche dimensione e data.','m2'],
 ['Macchina virtuale (VM)','Un computer simulato da un programma, dentro il tuo PC. Nel corso è un computer con Ubuntu, simulato da VirtualBox.','m1'],
 ['Menu testuale (TUI)','Un menu fatto solo di testo, che si usa con la tastiera: frecce per scegliere, Invio per aprire. Il menu «Ambiente 2cornot2c» è così.','m1'],
 ['mkdir','Comando che crea una cartella nuova (da <i>make directory</i>).','m2'],
 ['Modalità (vim)','vim ha la modalità normale (i tasti sono comandi), inserimento (i tasti scrivono, si entra con <code>i</code>) e la riga dei comandi (si apre con <code>:</code>).','m4'],
 ['mv','Comando che sposta o rinomina un file (da <i>move</i>).','m2'],
 ['Opzione','In un comando, una parola che inizia con <code>-</code>. Cambia il modo in cui il programma lavora, ad esempio <code>-l</code> in <code>ls -l</code>.','m3'],
 ['Percorso','La strada per arrivare a un file: nomi di cartelle separati da <code>/</code>. Assoluto se inizia con <code>/</code>, relativo se parte da dove sei.','m2'],
 ['Prompt','Il simbolo <code>$</code> nel terminale: vuol dire «pronto, scrivi un comando».','m2'],
 ['pwd','Comando che dice in quale cartella ti trovi (da <i>print working directory</i>).','m2'],
 ['Radice','La cartella più esterna di tutte, scritta <code>/</code>. Tutte le altre sono dentro di lei.','m2'],
 ['rm','Comando che cancella un file (da <i>remove</i>). Nel terminale non c\'è il cestino: il file sparisce per sempre.','m2'],
 ['Sistema operativo','Il programma principale di un computer: lo fa partire e fa funzionare tutti gli altri programmi. Windows e Linux sono sistemi operativi.','m1'],
 ['Terminale','Finestra in cui dai ordini al computer scrivendo comandi.','m2'],
 ['touch','Comando che crea un file vuoto (o aggiorna la data di un file che esiste già).','m2'],
 ['Ubuntu','Una versione di Linux. È il sistema operativo della macchina virtuale del corso.','m1'],
 ['vim','Un editor di testo che funziona dentro il terminale.','m4'],
 ['VirtualBox','Il programma, installato sul PC, che fa funzionare la macchina virtuale.','m1']],
});
})(typeof window !== 'undefined' ? window : globalThis);
