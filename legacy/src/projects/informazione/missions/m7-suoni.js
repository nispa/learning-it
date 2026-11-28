/* Missione 7 di «Rappresentare l'informazione»: suoni e video. Campionamento e quantizzazione dell'audio, il CD (44.100
   campioni al secondo, 16 bit, stereo), MP3 e MIDI; framerate e peso di un video (lezione UA1_LEZ07).
   Metafora dichiarata, una sola: un video è come un blocchetto di disegni sfogliato velocemente (flipbook).
   1. Un procedimento da seguire con «Avanti»: quanti byte fa un minuto di CD, un MP3, un MIDI, un secondo di video;
      poi la verifica sui formati e le parole dell'audio e del video, cliccando i cartellini -> stella n7-av */
(function (root) {
const LI = root.LI;
const C = s => LI.esc(s);
const n = x => x.toLocaleString('it-IT'); // solo i punti delle migliaia: la lettura a parole è già nella riga

const CODE = ['Il suono è analogico: un\'onda che cambia nel tempo', 'Campionamento: 44.100 letture al secondo', 'Quantizzazione: 16 bit per lettura', 'Stereo: 2 canali', '1 secondo: 44.100 × 16 × 2 bit', '1 minuto di CD', 'MP3: circa 12 volte meno', 'MIDI: le note, non il suono',
  'Video: 24 immagini al secondo', '1 secondo di video HD, senza compressione'].map(C);
const mem = v => `<table class="itab"><tr><th>Cosa</th><th>Quanto</th></tr>${v.rows.map(([a, b], i) => `<tr${i === v.rows.length - 1 ? ' class="hi"' : ''}><td>${a}</td><td>${b}</td></tr>`).join('')}</table>`;
const steps = LI.codeTrace.record((s, v) => {
  const add = (ln, a, b, t) => { v.rows = [...v.rows, [a, b]]; s(ln, t); };
  v.rows = [];
  s(0, 'Il suono è aria che vibra: un microfono lo trasforma in un segnale elettrico che sale e scende senza salti. È analogico, come la temperatura della <a href="#m2">Missione 2</a>.');
  add(1, 'Letture al secondo', '44.100', 'Per un CD audio il segnale si legge 44.100 volte al secondo: la <b>frequenza di campionamento</b>, 44.100 Hz (hertz, «volte al secondo»).');
  add(2, 'Bit per lettura', '16', 'Ogni lettura diventa un numero di 16 bit: 65.536 livelli possibili. È la <b>quantizzazione</b>.');
  add(3, 'Canali', '2', 'Stereo: un canale per l\'altoparlante di sinistra e uno per quello di destra.');
  add(4, '1 secondo', `${n(1411200)} bit = ${n(176400)} byte`, '44.100 × 16 × 2 = 1.411.200 bit in un secondo, cioè 176.400 byte (diviso 8).');
  add(5, '1 minuto di CD', `${n(10584000)} byte (circa 10 MB)`, 'Per 60 secondi: 10.584.000 byte, circa 10 MB al minuto. È il formato WAV, quello dei CD.');
  add(6, '1 minuto di MP3', 'circa 1 MB', 'L\'<b>MP3</b> comprime circa 12 volte: toglie i suoni che l\'orecchio non sente, perché troppo deboli o coperti da altri più forti. È una compressione con perdita, come il JPEG.');
  add(7, '1 ora di MIDI', 'circa 500 KB', 'Il <b>MIDI</b> non salva il suono: salva le note, come uno spartito (quale strumento, quale nota, quanto dura). Pesa pochissimo; il suono lo crea chi lo suona, cioè il computer.');
  add(8, 'Immagini al secondo', '24', 'Un video è una fila di immagini, i fotogrammi. L\'occhio tiene un\'immagine per circa 1/10 di secondo: se le immagini arrivano più in fretta, vedi un movimento continuo. Al cinema sono 24 al secondo: il <b>framerate</b> (fps).');
  add(9, '1 secondo di video HD', `${n(149299200)} byte (circa 150 MB)`, 'Una immagine 1920 × 1080 in RGB pesa 6.220.800 byte (<a href="#m6">Missione 6</a>); per 24 fa 149.299.200 byte, circa 150 MB in un secondo. Per questo i video sono sempre compressi.');
});

const PIC = LI.cardPick([['wav', '💿', 'WAV (CD audio)'], ['mp3', '🎧', 'MP3'], ['midi', '🎹', 'MIDI'], ['fc', '〰️', 'Frequenza di campionamento'], ['q', '📶', 'Bit di quantizzazione'], ['fps', '🎞️', 'Framerate']], 'Formati e parole dell\'audio e del video');
const PARTS = { wav: { name: 'WAV' }, mp3: { name: 'MP3' }, midi: { name: 'MIDI' }, fc: { name: 'Frequenza di campionamento' }, q: { name: 'Bit di quantizzazione' }, fps: { name: 'Framerate' } };
const WHAT = {
 wav: 'Un formato audio: tutte le letture del suono, senza compressione.', mp3: 'Un formato audio compresso.', midi: 'Un formato per la musica, fatto di note.',
 fc: 'Quante letture al secondo di un suono.', q: 'Con quanti bit si scrive ogni lettura.', fps: 'Quante immagini al secondo in un video.' };
const fmt = 'Questa è una misura, non un formato di file.', mis = 'Questo è un formato di file, non una misura.';
const CHECKS = [
 { q: '<b>Clicca il formato che contiene le note da suonare, non il suono.</b>', a: ['midi'],
   why: { wav: 'Il WAV ha tutte le letture del suono vero.', mp3: 'L\'MP3 ha il suono vero, compresso.', fc: fmt, q: fmt, fps: fmt },
   ex: 'Un altro esempio: lo spartito di una canzone non è la canzone registrata: è l\'elenco di cosa suonare.',
   ok: 'Giusto: il MIDI salva le note. Per questo un\'ora di musica pesa pochi KB, e suona diversa su computer diversi.' },
 { q: '<b>Clicca il formato che toglie i suoni che l\'orecchio non sente</b>, per pesare meno.', a: ['mp3'],
   why: { wav: 'Il WAV non comprime: ha tutto.', midi: 'Il MIDI non ha suoni da togliere: ha le note.', fc: fmt, q: fmt, fps: fmt },
   ex: 'Un altro esempio: in una foto JPEG spariscono piccole differenze di colore che l\'occhio non nota.',
   ok: 'Giusto: l\'MP3 è una compressione con perdita: circa 12 volte più piccolo di un WAV.' },
 { q: '<b>Clicca la misura che dice quante immagini al secondo ha un video.</b>', a: ['fps'],
   why: { fc: 'Questa dice quante letture al secondo ha un suono.', q: 'Questa dice con quanti bit si scrive ogni lettura.', wav: mis, mp3: mis, midi: mis },
   ex: 'Un altro esempio: un blocchetto con 12 disegni sfogliato in mezzo secondo fa 24 disegni al secondo.',
   ok: 'Giusto: il framerate, in fps (<i>frames per second</i>). Al cinema 24.' },
 { q: '<b>Clicca la misura che, per un CD, vale 44.100.</b>', a: ['fc'],
   why: { q: 'Per un CD i bit di quantizzazione sono 16.', fps: 'Il framerate è dei video.', wav: mis, mp3: mis, midi: mis },
   ex: 'Un altro esempio: un termometro che legge la temperatura ogni minuto ha una frequenza di una lettura al minuto.',
   ok: 'Giusto: 44.100 letture al secondo, cioè 44.100 Hz.' }];

LI.traceMission('informazione', {
  id: 'm7', num: 7, nav: 'Suoni e video', title: 'Suoni e video',
  desc: 'Il suono campionato e quantizzato, quanto pesa un minuto di CD, MP3 e MIDI; i video come fotogrammi, e perché vanno compressi.',
  goals: String.raw`
  <li>Come un suono diventa bit: frequenza di campionamento e bit di quantizzazione.</li>
  <li>Quanto pesa un minuto di audio, e cosa cambia con MP3 e MIDI.</li>
  <li>Cos'è il <b>framerate</b>, e perché i video sono sempre compressi.</li>`,
  intro: String.raw`<p>Suoni e video si digitalizzano come la temperatura (<a href="#m2">Missione 2</a>) e le immagini (<a href="#m6">Missione 6</a>): si campiona, si quantizza, si scrive in bit. Solo che le letture sono tantissime.</p>
  <p><b>Un video è come un blocchetto di disegni sfogliato velocemente</b>: ogni pagina è ferma, ma sfogliandole vedi il movimento. Segui il procedimento con «Avanti».</p>`,
  game: { star: 'n7-av', title: 'Il blocchetto sfogliato', howto: 'Premi «Avanti» fino alla fine. Poi la verifica.' },
  trace: { code: CODE, runs: [{ label: 'Avvio', steps }], mem, out: false, wide: true, memLabel: 'I conti' },
  check: {
    intro: '<p>Formati e misure dell\'audio e del video. Clicca ogni cartellino e leggi cos\'è. Poi la verifica.</p>',
    svg: PIC, parts: PARTS, checks: CHECKS, what: WHAT, bar: false,
    start: '<p style="margin:0">Comincia dai formati.</p>',
    done: '<p><b>Sai come suoni e video diventano bit.</b> Sotto trovi la prova sul computer vero. Hai finito il percorso.</p>' },
  prova: {
    intro: String.raw`<p>Sul computer, con un file audio e un video.</p>`,
    steps: String.raw`<li>Trova la «velocità in bit» di un file audio (MP3 o WAV).</li>
    <li>Confrontala con quella di un CD, 1.411 kbps. Quante volte più piccola è?</li>
    <li>Trova il framerate di un video.</li>`,
    help: String.raw`In Windows: tasto destro sul file, Proprietà, scheda Dettagli. Un MP3 ha spesso 128 o 320 kbps (kilobit al secondo): 1.411 / 128 ≈ 11, circa 11 volte più piccolo. Per un video la stessa scheda mostra «Frequenza fotogrammi», per esempio 30 fotogrammi al secondo.` },
  deep: String.raw`<h4>Dalle lezioni del corso</h4>
   <blockquote>«nel file MIDI non è presente il suono (timbro), ma solamente il codice dello strumento un numero che individua la nota e il suo valore musicale»
    <cite>Unità di apprendimento 1, <a href="https://github.com/TheBitPoets/2cornot2c/blob/main/lab/lessons/UDA_1/UA1_LEZ07_SUONI_IMMAGINI_IN_MOVIMENTO.pptx">Suoni e immagini in movimento</a></cite></blockquote>
   <h4>Contenitore e codec</h4>
   <p>Un file video (MP4, AVI, MOV) è un <b>contenitore</b>: dentro ci sono il video e l'audio, ognuno compresso con un suo <b>codec</b>, il programma che codifica e decodifica (H.264, AAC…). Se un lettore non conosce il codec, il file non si apre, anche se il contenitore è giusto.</p>
   <h4>Per chi conosce l'analisi di Fourier</h4>
   <p>L'orecchio sente fino a circa 20.000 Hz; per il teorema del campionamento servono più di 40.000 letture al secondo: da qui 44.100. L'MP3 lavora sulle frequenze: elimina quelle mascherate da altre più forti vicine (mascheramento psicoacustico).</p>`,
  remember: String.raw`
   <li>Audio: <b>frequenza di campionamento</b> (letture al secondo) × <b>bit</b> per lettura × canali.</li>
   <li>Un minuto di CD (44.100 Hz, 16 bit, stereo) è circa 10 MB; un MP3 circa 1 MB; il MIDI salva le note, non il suono.</li>
   <li>Un video è una fila di immagini: il <b>framerate</b> (fps) dice quante al secondo. Senza compressione peserebbe troppo.</li>`,
});
})(typeof window !== 'undefined' ? window : globalThis);
