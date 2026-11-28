/* Missione 4 di «Il sistema operativo»: i file visti dal sistema operativo. Nome ed estensione, i blocchi del disco,
   il file system come registro, le cartelle come elenchi di nomi, il percorso, il Cestino.
   Le cartelle come albero e i comandi per muoversi sono nel Laboratorio, Missione 2: qui non si ripetono.
   Metafora dichiarata, una sola: il file system è come lo schedario di una biblioteca: i libri (i blocchi) stanno
   dove c'è posto, e lo schedario dice dove trovarli.
   1. Una situazione da seguire con «Avanti»: salvare, aprire ed eliminare una foto; poi la verifica, cliccando i
      cartellini -> stella so4-file */
(function (root) {
const LI = root.LI;
const C = s => LI.esc(s);

const board = v => `<p style="margin:4px 0">Il disco, a blocchi</p><div class="igroups">${v.disk.map((x, i) => `<span class="${v.hi.includes(i) ? 'hi' : ''}" style="min-width:58px">${i}<b>${x || '·'}</b></span>`).join('')}</div>
  <table class="itab"><tr><th>File system: nome</th><th>Blocchi</th></tr>${v.fs.map(([n, b]) => `<tr><td>${n}</td><td>${b}</td></tr>`).join('') || '<tr><td colspan="2">…</td></tr>'}</table>${v.msg ? `<p style="margin:4px 0">${v.msg}</p>` : ''}`;
const CODE = ['Salvi la foto «gita.jpg» nella cartella Foto', 'Il nome è gita; l\'estensione è .jpg', 'Il sistema operativo cerca blocchi liberi', 'Scrive la foto in 3 blocchi, anche separati', 'Si segna nel file system dove l\'ha messa',
  'La cartella Foto è un elenco di nomi', 'Il percorso: C:\\Users\\Luca\\Foto\\gita.jpg', 'Doppio clic: .jpg si apre con il programma delle foto', 'Elimini la foto: va nel Cestino', 'Svuoti il Cestino: i blocchi tornano liberi'].map(C);
const steps = LI.codeTrace.record((s, v) => {
  const F = ['A', 'A', '', '', 'B', '', '', 'B'];
  const st = (ln, disk, fs, hi, t, msg = '') => { v.disk = disk; v.fs = fs; v.hi = hi; v.msg = msg; s(ln, t); };
  const OLD = [['lettera.txt', '0, 1'], ['canzone.mp3', '4, 7']];
  st(0, F, OLD, [], 'Sul disco ci sono già due file, A (lettera.txt) e B (canzone.mp3). Salvi una foto.');
  st(1, F, OLD, [], 'Un file ha un <b>nome</b> e, dopo il punto, un\'<b>estensione</b>: <code>.jpg</code> dice che è un\'immagine JPEG (<a href="?progetto=informazione#m6">Rappresentare l\'informazione, Missione 6</a>).');
  st(2, F, OLD, [2, 3, 5], 'Il disco è diviso in <b>blocchi</b>. Il sistema operativo cerca quelli liberi: 2, 3, 5, 6.');
  const G = ['A', 'A', 'G', 'G', 'B', 'G', '', 'B'];
  st(3, G, OLD, [2, 3, 5], 'Scrive la foto in tre blocchi, anche se non sono uno dopo l\'altro: 2, 3 e 5. Non importa: basta ricordarsi dove sono.');
  const FS = [...OLD, ['Foto\\gita.jpg', '2, 3, 5']];
  st(4, G, FS, [], 'Se lo segna nel <b>file system</b>: il registro con i nomi dei file e i loro blocchi. Senza il registro, i blocchi sarebbero solo bit senza nome.');
  st(5, G, FS, [], 'Una <b>cartella</b>, per il sistema operativo, è un elenco di nomi: nella cartella Foto ora c\'è gita.jpg. Le cartelle stanno una dentro l\'altra, ad albero (<a href="?progetto=ambiente#m2">Laboratorio, Missione 2</a>).');
  st(6, G, FS, [], 'Il <b>percorso</b> dice dove sta il file, cartella per cartella. In Windows parte da una lettera di disco e usa <code>\\</code>; in Linux parte da <code>/</code> e usa <code>/</code>: <code>/home/luca/Foto/gita.jpg</code>.');
  st(7, G, FS, [2, 3, 5], 'Doppio clic: il sistema operativo guarda l\'estensione, sceglie il programma delle foto, e gli passa il file. Il programma legge i blocchi 2, 3 e 5.');
  st(8, G, FS.map(r => r[0] === 'Foto\\gita.jpg' ? ['Cestino\\gita.jpg', '2, 3, 5'] : r), [], 'Elimini la foto: non sparisce, va nel <b>Cestino</b>, che è solo un\'altra cartella. Da lì la puoi rimettere a posto.');
  st(9, F, OLD, [2, 3, 5], 'Svuoti il Cestino: il sistema operativo cancella la riga dal registro e segna i blocchi come liberi. I bit, spesso, sono ancora lì finché un altro file non li usa: per questo a volte i programmi speciali recuperano i file cancellati.');
});

const PIC = LI.cardPick([['est', '🏷️', 'L\'estensione .txt'], ['fs', '🗂️', 'Il file system'], ['perc', '🧭', 'Il percorso'], ['cest', '🗑️', 'Il Cestino'], ['cart', '📁', 'Una cartella'], ['blocchi', '🧱', 'I blocchi del disco']], 'Le parti di un file e del file system');
const PARTS = { est: { name: 'L\'estensione' }, fs: { name: 'Il file system' }, perc: { name: 'Il percorso' }, cest: { name: 'Il Cestino' }, cart: { name: 'Una cartella' }, blocchi: { name: 'I blocchi del disco' } };
const WHAT = { est: 'La parte del nome dopo il punto.', fs: 'Il registro del sistema operativo con i file e i loro blocchi.', perc: 'Una riga come C:\\Users\\Sara\\Scuola\\tema.txt.', cest: 'Una cartella speciale.', cart: 'Un elenco di nomi di file.', blocchi: 'I pezzi in cui è diviso il disco.' };
const CHECKS = [
 { q: '<b>Clicca la cosa che dice con quale programma aprire un file.</b>', a: ['est'],
   why: { fs: 'Il file system dice dove sta il file, non con cosa aprirlo.', perc: 'Il percorso dice dove sta il file.', cest: 'Il Cestino tiene i file eliminati.', cart: 'Una cartella raccoglie i file.', blocchi: 'I blocchi tengono i bit.' },
   ex: 'Un altro esempio: l\'etichetta «surgelato» sulla scatola ti dice che va nel freezer, non in dispensa.',
   ok: 'Giusto: <code>.txt</code> vuol dire testo, e il sistema operativo lo apre con un editor di testo.' },
 { q: '<b>Clicca dove il sistema operativo si segna in quali blocchi sta ogni file.</b>', a: ['fs'],
   why: { blocchi: 'I blocchi sono il posto; la domanda è dove si segna quali.', cart: 'Una cartella ha i nomi, non i blocchi.', perc: 'Il percorso dice in che cartella, non in quali blocchi.', est: 'L\'estensione dice il tipo.', cest: 'Il Cestino è una cartella.' },
   ex: 'Un altro esempio: in un magazzino, il registro dice in quale scaffale sta ogni scatola.',
   ok: 'Giusto: il file system è il registro dei file.' },
 { q: 'Hai eliminato un file per sbaglio. <b>Clicca da dove lo puoi riprendere.</b>', a: ['cest'],
   why: { fs: 'Il registro non ha una copia del file.', blocchi: 'I bit forse ci sono ancora, ma senza un programma speciale non li ritrovi.', cart: 'Nella sua cartella non c\'è più.', perc: 'Il percorso vecchio non porta più al file.', est: 'L\'estensione non tiene file.' },
   ex: 'Un altro esempio: un foglio buttato nel cestino della classe si recupera finché il bidello non lo svuota.',
   ok: 'Giusto: il Cestino. Finché non lo svuoti, il file è lì.' },
 { q: '<b>Clicca la cosa che scrive dove sta un file, cartella per cartella.</b>', a: ['perc'],
   why: { cart: 'Una cartella è una tappa del percorso, non tutto il percorso.', fs: 'Il file system ha i blocchi; il percorso è per le persone e i programmi.', est: 'L\'estensione è la fine del nome.', cest: 'Il Cestino è una cartella.', blocchi: 'I blocchi sono il posto sul disco.' },
   ex: 'Un altro esempio: un indirizzo postale: nazione, città, via, numero.',
   ok: 'Giusto: il percorso, come C:\\Users\\Sara\\Scuola\\tema.txt.' }];

LI.traceMission('sistema-operativo', {
  id: 'm4', num: 4, nav: 'File', title: 'File e cartelle',
  desc: 'Cosa fa il sistema operativo con i file: i blocchi del disco, il file system, l\'estensione, il percorso, il Cestino.',
  goals: String.raw`
  <li>Come il sistema operativo mette un file sul disco: i <b>blocchi</b> e il <b>file system</b>.</li>
  <li>A cosa servono l'<b>estensione</b> e il <b>percorso</b>.</li>
  <li>Cosa succede quando elimini un file.</li>`,
  intro: String.raw`<p>Per te un file è un'icona. Per il disco è una fila di bit. Chi tiene insieme le due cose è il sistema operativo.</p>
  <p><b>Il file system è come lo schedario di una biblioteca</b>: i libri stanno dove c'è posto, e lo schedario dice dove trovarli. Segui con «Avanti».</p>`,
  game: { star: 'so4-file', title: 'Lo schedario della biblioteca', howto: 'Premi «Avanti» fino alla fine. Poi la verifica.' },
  trace: { code: CODE, runs: [{ label: 'Avvio', steps }], mem: board, out: false, wide: true, memLabel: 'Il disco e il file system' },
  check: {
    intro: '<p>Le parti di un file e del file system. Clicca ogni cartellino e leggi cos\'è. Poi la verifica.</p>',
    svg: PIC, parts: PARTS, checks: CHECKS, what: WHAT, bar: false,
    start: '<p style="margin:0">Comincia dall\'estensione.</p>',
    done: '<p><b>Sai cosa fa il sistema operativo con i file.</b> Sotto trovi la prova sul computer vero.</p>' },
  prova: {
    intro: String.raw`<p>Sul computer con Windows, in Esplora file.</p>`,
    steps: String.raw`<li>Fai vedere le estensioni dei file, che di solito sono nascoste.</li>
    <li>Trova il percorso completo di un tuo file.</li>
    <li>Elimina un file di prova e rimettilo a posto dal Cestino.</li>`,
    help: String.raw`In Esplora file: menu Visualizza, Mostra, «Estensioni nomi file». Il percorso: clicca nella barra in alto, o tasto destro sul file e «Copia come percorso». Nel Cestino: tasto destro sul file, «Ripristina».` },
  deep: String.raw`<h4>Nomi diversi dei file system</h4>
   <p>Windows usa di solito il file system NTFS, Linux ext4, le chiavette USB spesso FAT32 o exFAT, che vanno bene per tutti. Per questo una chiavetta si legge su ogni computer.</p>
   <h4>Formattare</h4>
   <p>Formattare un disco vuol dire scriverci un file system nuovo, vuoto: il registro riparte da zero. Per questo i file «spariscono».</p>
   <h4>Per chi conosce le strutture dati</h4>
   <p>Un file system è un albero (le cartelle) le cui foglie (i file) puntano a liste di blocchi. Cancellare un file toglie solo il puntatore e restituisce i blocchi all'elenco dei liberi: per questo è velocissimo, e i dati restano fisicamente lì finché non vengono riscritti.</p>`,
  remember: String.raw`
   <li>Il disco è diviso in <b>blocchi</b>; un file può stare in blocchi sparsi.</li>
   <li>Il <b>file system</b> è il registro dei nomi e dei blocchi; una <b>cartella</b> è un elenco di nomi.</li>
   <li>L'<b>estensione</b> dice con che programma aprire il file; il <b>percorso</b> dice dove sta.</li>
   <li>Elimini → Cestino; svuoti il Cestino → i blocchi tornano liberi.</li>`,
});
})(typeof window !== 'undefined' ? window : globalThis);
