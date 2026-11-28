/* Missione 2 di «Prima di sedersi»: come lavorano insieme i pezzi quando apri un programma e un file: entrata, CPU,
   disco -> RAM, CPU che esegue dalla RAM, scheda video, monitor; chiudere libera la RAM.
   Non c'è nella dispensa: è la base per la Missione 1 del Laboratorio e per i percorsi del C (vedi docs/note-dispensa.md).
   Metafora dichiarata, una sola: il disco è la libreria di casa, la RAM è la scrivania, la CPU è chi studia: per
   lavorare su un libro lo prendi dalla libreria e lo apri sulla scrivania.
   1. Un procedimento da seguire con «Avanti»: apri la foto mare.jpg con l'app Foto; poi la verifica su un'altra
      situazione (scrivere e salvare una lettera), cliccando i pezzi -> stella pc-insieme */
(function (root) {
const LI = root.LI;
const C = s => LI.esc(s);

const PIECES = [['in', '🖱️', 'Mouse', 'entrata'], ['cpu', '🧠', 'CPU', 'esegue'], ['ram', '🗒️', 'RAM', 'adesso'], ['disk', '💽', 'Disco', 'per sempre'], ['gpu', '🎨', 'Scheda video', 'immagini'], ['out', '🖥️', 'Monitor', 'uscita']];
const board = v => `<div class="igroups" role="group" aria-label="I pezzi del computer">${PIECES.map(([id, ic, nm, sub]) => {
  const extra = id === 'ram' ? (v.ram.length ? v.ram.join(', ') : 'vuota') : id === 'disk' ? 'Foto, mare.jpg, …' : sub;
  return `<span class="${[].concat(v.on).includes(id) ? 'hi' : ''}" style="min-width:96px"><b>${ic} ${nm}</b>${extra}</span>`; }).join('')}</div>`;
const CODE = ['Fai doppio clic sull\'icona «Foto»', 'Il mouse manda il clic al computer', 'La CPU capisce: bisogna aprire «Foto»', 'Il programma «Foto» passa dal disco alla RAM',
  'La foto mare.jpg passa dal disco alla RAM', 'La CPU esegue le istruzioni di «Foto»', 'La scheda video prepara l\'immagine', 'Il monitor mostra la foto', 'Chiudi «Foto»: la RAM si libera'].map(C);
const steps = LI.codeTrace.record((s, v) => {
  const st = (ln, on, t) => { v.on = on; s(ln, t); };
  v.ram = []; v.on = [];
  st(0, [], 'Sul disco c\'è il programma <b>Foto</b> e c\'è la foto <b>mare.jpg</b>. Un <b>programma</b> è un elenco di istruzioni per la CPU, salvato in un file. Fai doppio clic sull\'icona.');
  st(1, ['in'], 'Il mouse è una periferica di <b>entrata</b>: manda al computer «doppio clic, in questo punto».');
  st(2, ['cpu'], 'La <b>CPU</b> riceve il clic e capisce che deve aprire Foto. La CPU fa tutto il lavoro di calcolo, ma non tiene i programmi: li legge dalla RAM.');
  v.ram = ['Foto']; st(3, ['disk', 'ram'], 'Il programma Foto viene <b>copiato</b> dal disco alla RAM. Il disco è grande ma lento; la RAM è più piccola ma molto più veloce. La CPU lavora solo con quello che è in RAM.');
  v.ram = ['Foto', 'mare.jpg']; st(4, ['disk', 'ram'], 'Anche la foto viene copiata dal disco alla RAM. Sul disco resta l\'originale.');
  st(5, ['cpu', 'ram'], 'Ora la CPU legge le istruzioni di Foto dalla RAM, una dopo l\'altra, e le esegue: leggi i pixel della foto, preparali per lo schermo (<a href="?progetto=informazione#m6">i pixel</a>).');
  st(6, ['gpu'], 'La <b>scheda video</b> prepara l\'immagine da mandare al monitor, pixel per pixel.');
  st(7, ['out'], 'Il monitor è una periferica di <b>uscita</b>: la foto compare sullo schermo.');
  v.ram = []; st(8, ['ram'], 'Quando chiudi Foto, il suo posto in RAM si libera per altri programmi. Sul disco programma e foto restano: il disco tiene i file anche a computer spento.');
});

const PIC = LI.cardPick([['tast', '⌨️', 'Tastiera'], ['cpu', '🧠', 'CPU'], ['ram', '🗒️', 'RAM'], ['disk', '💽', 'Disco'], ['mon', '🖥️', 'Monitor']], 'I pezzi del computer mentre scrivi una lettera');
const PARTS = { tast: { name: 'Tastiera' }, cpu: { name: 'CPU' }, ram: { name: 'RAM' }, disk: { name: 'Disco' }, mon: { name: 'Monitor' } };
const WHAT = { tast: 'Periferica di entrata: le lettere che premi.', cpu: 'Esegue le istruzioni dei programmi.', ram: 'Tiene i programmi e i dati che stai usando adesso. Si svuota quando spegni.', disk: 'Tiene i file anche a computer spento.', mon: 'Periferica di uscita: mostra quello che il computer prepara.' };
const CHECKS = [
 { q: 'Stai scrivendo una lettera e non l\'hai ancora salvata. <b>Clicca dove si trova la lettera adesso.</b>', a: ['ram'],
   why: { disk: 'Sul disco la lettera arriva solo quando salvi.', cpu: 'La CPU lavora sulla lettera, ma la lettera sta in un altro pezzo.', tast: 'Dalla tastiera le lettere entrano soltanto: non restano lì.', mon: 'Il monitor mostra la lettera, ma non la tiene: è solo un\'immagine.' },
   ex: 'Un altro esempio: gli appunti scritti alla lavagna ci sono finché nessuno la cancella; per tenerli li ricopi sul quaderno.',
   ok: 'Giusto: nella RAM. Se ora va via la corrente, la lettera si perde.' },
 { q: 'Premi «Salva». <b>Clicca dove va la lettera</b> per restare anche a computer spento.', a: ['disk'],
   why: { ram: 'La RAM si svuota quando spegni.', cpu: 'La CPU fa il lavoro di salvare, ma non tiene i file.', tast: 'La tastiera manda il comando, non tiene il file.', mon: 'Il monitor non tiene niente.' },
   ex: 'Un altro esempio: rimetti il libro nella libreria prima di uscire: sulla scrivania non resta niente.',
   ok: 'Giusto: sul disco, in un file. Ora la lettera c\'è anche domani.' },
 { q: 'Scrivi così tanto che la riga va a capo da sola. <b>Clicca chi decide dove mettere ogni parola.</b>', a: ['cpu'],
   why: { ram: 'La RAM tiene la lettera e le istruzioni, ma non le esegue.', disk: 'Il disco tiene i file, non fa calcoli.', tast: 'La tastiera manda le lettere e basta.', mon: 'Il monitor mostra il risultato, non lo calcola.' },
   ex: 'Un altro esempio: in cucina il ricettario dice cosa fare, ma è il cuoco che lo fa.',
   ok: 'Giusto: la CPU esegue le istruzioni del programma di scrittura e calcola dove va ogni parola.' },
 { q: '<b>Clicca la periferica di entrata.</b>', a: ['tast'],
   why: { mon: 'Il monitor è di uscita: le informazioni vanno da lui verso di te.', cpu: 'La CPU è dentro il case, non è una periferica.', ram: 'La RAM è dentro il case, non è una periferica.', disk: 'Il disco è dentro il case, e tiene i file.' },
   ex: 'Un altro esempio: il microfono fa entrare la tua voce nel computer; le casse la fanno uscire.',
   ok: 'Giusto: dalla tastiera le lettere entrano nel computer.' }];

LI.traceMission('computer', {
  id: 'm2', num: 2, nav: 'Insieme', title: 'Come lavorano insieme',
  desc: 'Cosa succede quando apri un programma: dal disco alla RAM, la CPU che esegue, la scheda video e il monitor.',
  goals: String.raw`
  <li>Cos'è un <b>programma</b>, e dove sta.</li>
  <li>Il viaggio di un programma: dal disco alla RAM, poi la CPU lo esegue.</li>
  <li>Perché si salva: cosa resta e cosa sparisce quando spegni.</li>`,
  intro: String.raw`<p>Nella <a href="#m1">Missione 1</a> hai visto i pezzi uno per uno. Qui li vedi lavorare insieme, quando apri una foto.</p>
  <p><b>Il disco è come la libreria di casa, la RAM come la scrivania, la CPU come chi studia</b>: per lavorare su un libro lo prendi dalla libreria e lo apri sulla scrivania; quando hai finito, la scrivania si libera. Segui con «Avanti».</p>`,
  game: { star: 'pc-insieme', title: 'La libreria e la scrivania', howto: 'Premi «Avanti» fino alla fine. Poi la verifica su un\'altra situazione.' },
  trace: { code: CODE, runs: [{ label: 'Avvio', steps }], mem: board, out: false, wide: true, memLabel: 'I pezzi' },
  check: {
    intro: '<p>Ora scrivi una lettera e la salvi. Clicca ogni pezzo e leggi cosa fa. Poi la verifica.</p>',
    svg: PIC, parts: PARTS, checks: CHECKS, what: WHAT, bar: false,
    start: '<p style="margin:0">Comincia dalla tastiera.</p>',
    done: '<p><b>Sai come lavorano insieme i pezzi del computer.</b> Sotto trovi la prova sul computer vero.</p>' },
  prova: {
    intro: String.raw`<p>Sul computer con Windows.</p>`,
    steps: String.raw`<li>Apri il programma che mostra quanta RAM usa ogni programma.</li>
    <li>Guarda quanta RAM è usata. Apri un programma grande (un browser con molte schede, o un gioco): cosa cambia?</li>
    <li>Chiudi il programma: la RAM usata torna come prima?</li>`,
    help: String.raw`È la <b>Gestione attività</b>: tasti <code>Ctrl</code> + <code>Maiusc</code> + <code>Esc</code> insieme, oppure tasto destro sulla barra in basso. Nella scheda Processi c'è la colonna Memoria; nella scheda Prestazioni la RAM totale. Aprendo un programma la memoria usata sale; chiudendolo scende.` },
  deep: String.raw`<h4>Veloce o grande</h4>
   <p>Più una memoria è veloce, più costa e più è piccola. Dentro la CPU ci sono i <b>registri</b> (velocissimi, pochi byte) e la <b>cache</b>; poi la RAM (miliardi di byte); poi il disco (migliaia di miliardi, ma lento). I programmi si spostano verso la CPU quando servono. I registri li incontri in <a href="?progetto=asm-base#m1">Assembly</a>.</p>
   <h4>Chi decide cosa va in RAM</h4>
   <p>Non è la CPU da sola: è il <b>sistema operativo</b>, il programma che gestisce tutti gli altri. Lo incontri nella <a href="#m3">Missione 3</a>.</p>
   <h4>Per chi conosce la fisica dei semiconduttori</h4>
   <p>La RAM (DRAM) tiene ogni bit come carica in un minuscolo condensatore, che si scarica: va rinfrescata migliaia di volte al secondo, e senza corrente perde tutto. Un disco SSD tiene la carica in celle isolate (flash) che restano cariche anche senza corrente.</p>`,
  remember: String.raw`
   <li>Un <b>programma</b> è un file con le istruzioni per la CPU; sta sul disco.</li>
   <li>Per usarlo, il programma (e i suoi file) passa dal disco alla <b>RAM</b>; la <b>CPU</b> lo esegue dalla RAM.</li>
   <li>Il disco tiene i file per sempre; la RAM solo finché il computer è acceso. Per questo si salva.</li>`,
});
})(typeof window !== 'undefined' ? window : globalThis);
