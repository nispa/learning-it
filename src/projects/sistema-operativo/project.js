/* Progetto «Il sistema operativo»: cos'è e cosa fa, programmi e processi, la memoria, i file, gli utenti e i permessi.
   Non c'è nella dispensa né nelle slide UDA_1: fonti generali (vedi docs/note-dispensa.md). Prepara il Laboratorio
   (Ubuntu nella macchina virtuale, il terminale) e i percorsi del C (segmentation fault, memoria dei programmi).
   Viene prima del laboratorio: le prove sul computer vero usano Windows (Gestione attività, Esplora file).
   Le missioni sono dati per LI.traceMission.
   storageKey e id delle missioni non cambiano mai: sono le chiavi dei progressi salvati. */
(function (root) {
const LI = root.LI;
LI.project({
  id: 'sistema-operativo',
  title: 'Il sistema operativo',
  storageKey: 'learning-it-sistema-operativo-v1',
  uses: ['computer'],
  desc: 'Il programma che gestisce tutti gli altri: processi, memoria, file, utenti e permessi.',
  home: String.raw`
 <h1>Il sistema operativo</h1>
 <p class="lead">Quando accendi il computer, il primo programma vero che parte è il <b>sistema operativo</b> (<a href="?progetto=computer#m3">Prima di sedersi, Missione 3</a>). Windows, Linux, macOS, Android: cambiano l'aspetto, ma fanno lo stesso lavoro. Qui scopri quale.</p>
 <div class="card"><h3 style="margin-top:0">Com'è fatta una missione</h3>
  <ol><li>Una situazione da seguire con «Avanti», un passo alla volta.</li>
   <li>La <b>verifica</b>, su una situazione diversa: rispondi cliccando.</li>
   <li>Una <b>prova sul computer vero</b>, senza i passi scritti.</li>
   <li>In fondo, chiusi: <b>Approfondimenti</b>, e il riquadro giallo <b>Ricorda</b>.</li></ol></div>
 <div class="card"><h3 style="margin-top:0">Come funzionano le prove</h3>
  <ul><li>Non c'è un tempo limite. Se sbagli, leggi perché e riprova.</li><li>Al secondo errore la risposta giusta si illumina: la fai tu.</li><li>Quando una prova è completa, ottieni una <b style="color:#c99a00">★</b>.</li></ul></div>
 <div class="card" style="border:2px solid var(--star)"><p style="margin:0">Questo percorso viene dopo <a href="?progetto=computer#home">Prima di sedersi</a>, e prima del <a href="?progetto=ambiente#home">Laboratorio</a>, dove userai Linux. Se una parola non la conosci, cercala nel <a href="#glossario">Glossario</a>.</p></div>
`,
  footer: String.raw`I disegni sono semplificati: un sistema operativo vero ha molte più parti. Questo percorso non viene dalla dispensa del corso.`,
  // [parola, spiegazione HTML, id della missione dove compare]
  glossary: [
 ['Sistema operativo','Il programma che gestisce il computer: fa partire gli altri programmi, divide la CPU e la memoria tra loro, tiene i file, parla con le periferiche. Windows, Linux, macOS, Android sono sistemi operativi.','m1'],
 ['Kernel','Il cuore del sistema operativo: la parte che comanda davvero la CPU, la memoria e le periferiche.','m1'],
 ['Driver','Un pezzo del sistema operativo che sa parlare con una periferica precisa: la stampante, la scheda audio, il disco.','m1'],
 ['Chiamata di sistema','Una richiesta di un programma al sistema operativo: «scrivi questo file», «suona questo», «dammi memoria».','m1'],
 ['Processo','Un programma in esecuzione, con la sua memoria. Lo stesso programma aperto due volte fa due processi.','m2'],
 ['Multitasking','Più processi che vanno «insieme»: la CPU fa un pezzetto di ognuno, a turno, così in fretta che sembrano andare tutti nello stesso momento.','m2'],
 ['Scheduler','La parte del sistema operativo che decide a chi tocca la CPU, e per quanto.','m2'],
 ['Memoria virtuale','Ogni processo vede una sua memoria tutta per sé; il sistema operativo decide dove sta davvero, in RAM o, se la RAM è piena, sul disco (swap).','m3'],
 ['Swap','Una parte del disco usata come RAM di riserva quando la RAM è piena. Funziona, ma è molto più lenta.','m3'],
 ['File system','Il modo in cui il sistema operativo organizza i file sul disco: nomi, cartelle, e dove sta ogni pezzo di ogni file.','m4'],
 ['Estensione','La parte del nome di un file dopo il punto: .jpg, .txt, .c. Dice al sistema operativo con quale programma aprirlo.','m4'],
 ['Amministratore','Un utente che può cambiare tutto il computer: installare programmi, toccare i file di sistema. In Linux si chiama root.','m5'],
 ['Permessi','Le regole su chi può leggere, scrivere o eseguire un file.','m5']],
});
})(typeof window !== 'undefined' ? window : globalThis);
