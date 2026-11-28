/* Progetto «Prima di sedersi»: com'è fatto un computer e come funziona, prima ancora di usarlo per programmare.
   storageKey e id delle missioni non cambiano mai: sono le chiavi dei progressi salvati. */
(function (root) {
const LI = root.LI;
LI.project({
  id: 'computer',
  title: 'Prima di sedersi · com\'è fatto un computer',
  storageKey: 'learning-it-computer-v1',
  desc: 'I pezzi del computer, fuori e dentro: a cosa serve ognuno, come lavorano insieme, e cosa succede quando lo accendi.',
  home: String.raw`
 <h1>Prima di sedersi</h1>
 <p class="lead">Accendere un computer è facile. Qui scopri cosa c'è dentro e cosa fa ogni pezzo. Si guarda, si clicca, si prova.</p>
 <div class="card"><h3 style="margin-top:0">Come funzionano le prove</h3>
  <ul><li>Clicca sui disegni.</li><li>Non c'è un tempo limite. Se sbagli, leggi la spiegazione e riprova.</li><li>Quando una prova è completa, ottieni una <b style="color:#c99a00">★</b>.</li></ul></div>
`,
  footer: String.raw`I disegni sono semplificati: un computer vero ha più pezzi e più cavi.`,
  // [parola, spiegazione HTML, id della missione dove compare]
  glossary: [
 ['Alimentatore','Il pezzo che prende la corrente dalla presa e la dà a tutti gli altri pezzi del computer.','m1'],
 ['Case','La scatola del computer. Dentro ci sono i pezzi che fanno funzionare il computer.','m1'],
 ['Disco','Il pezzo che conserva file e programmi anche a computer spento. Più grande della RAM, ma più lento.','m1'],
 ['Entrata (input)','Le informazioni che entrano nel computer, ad esempio dalla tastiera o dal mouse.','m1'],
 ['Periferica','Un apparecchio collegato al computer: monitor, tastiera, mouse, casse, stampante.','m1'],
 ['Processore (CPU)','Il pezzo che fa i calcoli e segue le istruzioni dei programmi, una dopo l\'altra.','m1'],
 ['RAM (memoria)','Il pezzo che tiene quello che stai usando adesso. È velocissima, ma si svuota quando spegni il computer.','m1'],
 ['Scheda madre','La scheda grande a cui sono collegati tutti gli altri pezzi. Porta i dati da un pezzo all\'altro.','m1'],
 ['Scheda video','Il pezzo che prepara le immagini da mandare al monitor.','m1'],
 ['Programma','Un elenco di istruzioni per la CPU, salvato in un file sul disco. Per usarlo, passa dal disco alla RAM.','m2'],
 ['Firmware (UEFI, BIOS)','Il piccolo programma che sta in un chip della scheda madre: è il primo che parte quando accendi. Controlla i pezzi e cerca il sistema operativo.','m3'],
 ['Avvio (boot)','Tutto quello che succede dall\'accensione al desktop: firmware, sistema operativo, accesso.','m3'],
 ['Utente','La persona che usa il computer, con il suo nome, la sua password, i suoi file e le sue impostazioni.','m3'],
 ['Uscita (output)','Le informazioni che escono dal computer verso di te, ad esempio sul monitor o dalle casse.','m1']],
});
})(typeof window !== 'undefined' ? window : globalThis);
