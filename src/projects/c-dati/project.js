/* Progetto «Dati e operatori»: il secondo percorso C, dalla dispensa 2cornot2c
   («Rappresentazione delle informazioni» fino a «Operatori»). Laboratori in /lab/3_datatype e /lab/4_operators.
   storageKey e id delle missioni non cambiano mai: sono le chiavi dei progressi salvati. */
(function (root) {
const LI = root.LI;
LI.project({
  id: 'c-dati',
  title: 'Dati e operatori',
  storageKey: 'learning-it-c-dati-v1',
  uses: ['c-base', 'ambiente'], // il glossario mostra anche le parole di C-Quest e del laboratorio
  desc: 'Come il computer conserva i numeri e le lettere. Bit e byte, tipi di dato, costanti, operazioni.',
  home: String.raw`
 <h1>Dati e operatori</h1>
 <p class="lead">Dentro il computer ogni cosa è fatta di 0 e di 1: i numeri, le lettere, le immagini. Qui scopri come, e cosa vuol dire per i tuoi programmi in C.</p>
 <div class="card"><h3 style="margin-top:0">Com'è fatta una missione</h3>
  <ol><li>Un <b>disegno</b> da usare: clicca, accendi, prova.</li>
   <li>La <b>verifica</b>, dentro il disegno. Quando una parte è finita, sotto si apre la parte dopo.</li>
   <li><b>Prova sulla macchina vera</b>, senza i comandi scritti.</li>
   <li>In fondo, chiusi: <b>E in C++?</b>, <b>Approfondimenti</b>, e il riquadro giallo <b>Ricorda</b>.</li></ol></div>
 <div class="card"><h3 style="margin-top:0">Come funzionano le prove</h3>
  <ul><li>Non c'è un tempo limite. Se sbagli, leggi perché e riprova.</li><li>Al secondo errore la risposta giusta si illumina: la fai tu.</li><li>Quando una prova è completa, ottieni una <b style="color:#c99a00">★</b>.</li></ul></div>
 <div class="card" style="border:2px solid var(--star)"><p style="margin:0">Questo percorso viene dopo <a href="?progetto=c-base#home">C-Quest</a>: usa gcc, le variabili e <code>printf</code>. Se una parola non la conosci, cercala nel <a href="#glossario">Glossario</a>.</p></div>
`,
  footer: String.raw`Contenuti tratti e semplificati dalla dispensa <a href="https://github.com/TheBitPoets/2cornot2c">2cornot2c</a>. Gli interruttori e la memoria di questa pagina sono disegni semplificati.`,
  // [parola, spiegazione HTML, id della missione dove compare]
  glossary: [
 ['Bit','La cosa più piccola che il computer conserva: vale 0 oppure 1, come un interruttore spento o acceso.','m1'],
 ['Byte','Un gruppo di 8 bit. È la grandezza di una cella di memoria.','m1'],
 ['Binario','Il modo di scrivere i numeri con due sole cifre, 0 e 1. Ogni posizione vale il doppio di quella alla sua destra: 1, 2, 4, 8…','m1'],
 ['Esadecimale','Il modo di scrivere i numeri con 16 simboli, da 0 a 9 e da A a F. Un simbolo vale 4 bit. In C si scrive con <code>0x</code> davanti: <code>0x1A</code>.','m1'],
 ['Cella di memoria','Un posto nella memoria grande un byte. Ogni cella ha un indirizzo.','m1'],
 ['Complemento a due','Il modo in cui il computer scrive i numeri negativi: il bit più a sinistra ha un peso negativo. Con 4 bit vale −8, quindi <code>1011</code> = −8 + 2 + 1 = −5.','m2'],
 ['Bit di segno','Il bit più a sinistra, nel complemento a due. Se è 1, il numero è negativo.','m2'],
 ['Con segno, senza segno','Due modi di leggere la stessa fila di bit. Senza segno (<i>unsigned</i>): solo numeri da 0 in su. Con segno (<i>signed</i>): anche negativi, in complemento a due.','m2'],
 ['Riporto','Nella somma in colonna, quello che non ci sta in una colonna e passa alla colonna a sinistra. In binario 1 + 1 = <code>10</code>: scrivi 0 e riporti 1. Il riporto che esce dall\'ultima colonna a sinistra si butta via.','m2'],
 ['short, long, long long','Tipi per i numeri interi, più piccoli o più grandi di <code>int</code>. Sulla macchina del corso: <code>short</code> 2 byte, <code>long</code> e <code>long long</code> 8 byte.','m3'],
 ['unsigned','Parola del C che rende un tipo <b>senza segno</b>: niente numeri negativi, ma arriva più in alto. <code>unsigned int</code> va da 0 a 4.294.967.295.','m3'],
 ['Segnaposto','Il pezzo che comincia con <code>%</code> nella frase di <code>printf</code>, come <code>%d</code>: il posto dove va il valore, e il modo di leggerlo.','m3'],
 ['Overflow','Quando un numero è troppo grande per il suo tipo: come un contachilometri, ricomincia dal più piccolo.','m3'],
 ['Estensione di un numero','Quando un numero passa in un tipo più grande, i bit nuovi a sinistra si riempiono: con 0 se il tipo è senza segno, con copie del bit di segno se è con segno. Il numero non cambia.','m4'],
 ['Troncamento','Quando un numero passa in un tipo più piccolo, restano solo i bit a destra. Se il numero non ci sta, cambia: 259 in 8 bit diventa 3.','m4'],
 ['Cast','Il cambio di tipo di un valore. Esplicito: si scrive il tipo tra parentesi, <code>(int) u</code>. Implicito: lo fa il compilatore da solo, per esempio quando metti un valore in una variabile di un altro tipo.','m4'],
 ['Indirizzo','Il numero di una cella di memoria. Serve per leggerla e scriverla. Di solito si scrive in esadecimale: <code>0x100</code>.','m1'],
 ['char','Il tipo per un singolo carattere, grande 1 byte. In memoria conserva un numero: il codice del carattere nella tabella ASCII. Si scrive tra apici singoli: <code>\'A\'</code>.','m5'],
 ['ASCII','La tabella che associa un numero (da 0 a 127) a ogni carattere: per esempio <code>\'A\'</code> = 65, <code>\'a\'</code> = 97, <code>\'0\'</code> = 48.','m5'],
 ['Costante (const)','Una variabile con la parola <code>const</code> davanti (es. <code>const int tre = 3;</code>): riceve un valore quando viene creata e non può più essere modificata.','m6'],
 ['Operatore','Un simbolo (come <code>=</code>, <code>+</code>, <code>/</code>, <code>%</code>, <code>++</code>) o una parola (<code>sizeof</code>) che fa un\'operazione su uno o due valori, detti <b>operandi</b>.','m6'],
 ['lvalue, rvalue','In un assegnamento <code>a = b</code>, <b>lvalue</b> (da <i>left</i>, sinistra) è la variabile in memoria che riceve il valore; <b>rvalue</b> (da <i>right</i>, destra) è il valore o il calcolo da metterci dentro.','m6'],
 ['Modulo (%)','L\'operatore <code>%</code> che calcola il <b>resto</b> della divisione tra due interi: <code>9 % 2</code> vale 1.','m6'],
 ['sizeof','Operatore del C che restituisce quanti <b>byte</b> occupa un tipo o una variabile: <code>sizeof(int)</code> vale 4.','m6']],
});
})(typeof window !== 'undefined' ? window : globalThis);
