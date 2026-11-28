/* Progetto «Rappresentare l'informazione»: come il computer rappresenta numeri, testo, immagini e suoni con i bit.
   Fonte: le lezioni dell'Unità di apprendimento 1 del corso (repository 2cornot2c, lab/lessons/UDA_1, 8 presentazioni:
   informazione e comunicazione, digitale e binario, sistemi di numerazione posizionale, conversioni, conversioni tra le
   basi binarie, immagini raster e vettoriali, suoni e immagini in movimento). Dove le slide hanno errori o cose vecchie,
   lo dice docs/note-dispensa.md.
   Viene prima del laboratorio: le prove sul computer vero usano la calcolatrice e le proprietà dei file, non il terminale.
   Le missioni sono dati per LI.traceMission (src/components/trace-mission.js).
   storageKey e id delle missioni non cambiano mai: sono le chiavi dei progressi salvati. */
(function (root) {
const LI = root.LI;
LI.project({
  id: 'informazione',
  title: 'Rappresentare l\'informazione',
  storageKey: 'learning-it-informazione-v1',
  uses: ['computer'],
  desc: 'Come il computer scrive tutto con 0 e 1: codici, numeri in basi diverse, immagini, suoni e video.',
  home: String.raw`
 <h1>Rappresentare l'informazione</h1>
 <p class="lead">Il computer lavora solo con due simboli, 0 e 1. Eppure ci mettiamo dentro numeri, parole, foto, musica e film. Qui scopri come: con dei <b>codici</b>, cioè regole per trasformare una cosa in simboli.</p>
 <div class="card"><h3 style="margin-top:0">Com'è fatta una missione</h3>
  <ol><li>Un <b>procedimento da seguire</b> con «Avanti», un passo alla volta.</li>
   <li>La <b>verifica</b>, su un esempio diverso: rispondi cliccando.</li>
   <li>Una <b>prova sul computer vero</b>, senza i passi scritti: con la calcolatrice, o guardando i file.</li>
   <li>In fondo, chiusi: <b>Approfondimenti</b>, e il riquadro giallo <b>Ricorda</b>.</li></ol></div>
 <div class="card"><h3 style="margin-top:0">Come funzionano le prove</h3>
  <ul><li>Non c'è un tempo limite. Se sbagli, leggi perché e riprova.</li><li>Al secondo errore la risposta giusta si illumina: la fai tu.</li><li>Quando una prova è completa, ottieni una <b style="color:#c99a00">★</b>.</li></ul></div>
 <div class="card" style="border:2px solid var(--star)"><p style="margin:0">Questo percorso viene dopo <a href="?progetto=computer#home">Prima di sedersi</a>. Più avanti, in <a href="?progetto=c-dati#home">Dati e operatori</a>, ritrovi bit, byte ed esadecimale dentro i programmi in C. Se una parola non la conosci, cercala nel <a href="#glossario">Glossario</a>.</p></div>
`,
  footer: String.raw`Contenuti tratti e semplificati dalle lezioni dell'Unità di apprendimento 1 del corso (<a href="https://github.com/TheBitPoets/2cornot2c/tree/main/lab/lessons/UDA_1">2cornot2c, lab/lessons/UDA_1</a>).`,
  // [parola, spiegazione HTML, id della missione dove compare]
  glossary: [
 ['Codice','Una regola che trasforma ogni cosa da rappresentare in un gruppo di simboli. Per esempio: Lunedì = AAA.','m1'],
 ['Alfabeto sorgente, alfabeto in codice','L\'alfabeto sorgente sono le cose da rappresentare (i giorni, le lettere); l\'alfabeto in codice sono i simboli che usi per scriverle (A e B, oppure 0 e 1).','m1'],
 ['Protocollo','Le regole che chi manda e chi riceve devono rispettare tutti e due: com\'è fatto un messaggio, quanto è lungo, in che ordine arriva.','m1'],
 ['Canale','Il mezzo dove viaggia il messaggio: un filo, l\'aria (onde radio), la luce in una fibra ottica.','m1'],
 ['Analogico','Che cambia in modo continuo, senza salti: la lancetta di un orologio, la temperatura.','m2'],
 ['Digitale','Che ha un numero finito di valori, a salti: le cifre di un orologio digitale. In italiano si dice anche «numerico».','m2'],
 ['Campionamento','Leggere il valore di un segnale a istanti fissi, per esempio ogni 2 ore, o 44.100 volte al secondo.','m2'],
 ['Bit','Una cifra binaria: 0 o 1. Il nome viene da <i>binary digit</i>.','m2'],
 ['MSB, LSB','Il bit più significativo (MSB, quello più a sinistra, che pesa di più) e il bit meno significativo (LSB, quello più a destra).','m2'],
 ['Base','Quante cifre ha un sistema di numerazione: 10 (decimale), 2 (binario), 8 (ottale), 16 (esadecimale).','m3'],
 ['Peso','Quanto vale una cifra per la sua posizione: in base 10 le posizioni pesano 1, 10, 100…; in base 2 pesano 1, 2, 4, 8…','m3'],
 ['Ottale','Il sistema in base 8, con le cifre da 0 a 7.','m3'],
 ['Divisioni ripetute','Il modo per passare da un numero decimale a un\'altra base: dividi per la base finché il quoziente è 0, poi leggi i resti dall\'ultimo al primo.','m4'],
 ['Nibble','Un gruppo di 4 bit: mezzo byte. Si scrive con una sola cifra esadecimale.','m5'],
 ['Pixel','Un quadratino della griglia in cui si divide un\'immagine. Ogni pixel ha un colore, scritto con dei bit.','m6'],
 ['Profondità di colore','Quanti bit servono per il colore di un pixel: 1 (bianco e nero), 8 (256 grigi), 24 (milioni di colori RGB).','m6'],
 ['RGB','Rosso, verde, blu: ogni colore dello schermo è un miscuglio di questi tre, con un valore da 0 a 255 ciascuno.','m6'],
 ['Compressione','Scrivere gli stessi dati con meno bit. Senza perdita (lossless): torna tutto identico. Con perdita (lossy): si butta via quello che l\'occhio o l\'orecchio quasi non notano.','m6'],
 ['Immagine vettoriale','Un\'immagine salvata come istruzioni per disegnarla (linee, cerchi), non come pixel: si ingrandisce senza sgranarsi.','m6'],
 ['Framerate (fps)','Quante immagini al secondo ha un video: 24 al cinema.','m7'],
 ['Frequenza di campionamento','Quante volte al secondo si legge un suono: 44.100 per un CD audio.','m7'],
 ['MIDI','Un formato per la musica che salva le note da suonare, non il suono: per questo è piccolissimo.','m7']],
});
})(typeof window !== 'undefined' ? window : globalThis);
