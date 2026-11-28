/* Missione 3 di «Il sistema operativo»: la memoria dei processi. Ogni processo ha la sua zona; non può toccare quella
   degli altri (protezione: il segmentation fault); RAM piena e swap; chiudere libera la memoria.
   Metafora dichiarata, una sola: la RAM è come un parcheggio con i posti assegnati: il custode (il sistema operativo)
   dà a ogni auto i suoi posti, e nessuno può parcheggiare in quelli degli altri.
   1. Una situazione da seguire con «Avanti»: tre processi, uno che sbaglia indirizzo, la RAM che si riempie; poi la
      verifica su un'altra situazione, cliccando i cartellini -> stella so3-mem */
(function (root) {
const LI = root.LI;
const C = s => LI.esc(s);

// La RAM come 8 blocchi; ogni blocco ha il nome del processo che lo usa, o è libero.
const board = v => `<p style="margin:4px 0">RAM</p><div class="igroups">${v.ram.map((x, i) => `<span class="${v.hi.includes(i) ? 'hi' : ''}" style="min-width:64px">${x || '<i>libero</i>'}</span>`).join('')}</div>
  <p style="margin:6px 0">Swap (sul disco)</p><div class="igroups">${v.swap.length ? v.swap.map(x => `<span>${x}</span>`).join('') : '<span><i>vuoto</i></span>'}</div>${v.msg ? `<p style="margin:6px 0">${v.msg}</p>` : ''}`;
const CODE = ['La RAM è libera; il sistema operativo ne usa una parte', 'Apri Musica: il sistema operativo le dà dei blocchi', 'Apri Gioco', 'Apri Browser', 'Gioco sbaglia: prova a scrivere nella zona di Musica', 'Il sistema operativo ferma Gioco',
  'Apri un programma grande: la RAM non basta', 'Il sistema operativo sposta Musica, che è ferma, sul disco', 'Chiudi Browser: i suoi blocchi tornano liberi'].map(C);
const steps = LI.codeTrace.record((s, v) => {
  const st = (ln, ram, hi, t, msg = '', swap) => { v.ram = ram; v.hi = hi; v.msg = msg; if (swap) v.swap = swap; s(ln, t); };
  v.swap = [];
  st(0, ['SO', 'SO', '', '', '', '', '', ''], [0, 1], 'La RAM, divisa in blocchi. Una parte la usa il <b>sistema operativo</b> stesso: è sempre in RAM, mentre il computer è acceso.');
  st(1, ['SO', 'SO', 'Musica', 'Musica', '', '', '', ''], [2, 3], 'Apri Musica. Il sistema operativo cerca dei blocchi liberi e li <b>assegna</b> al processo: quella è la sua zona.');
  st(2, ['SO', 'SO', 'Musica', 'Musica', 'Gioco', 'Gioco', '', ''], [4, 5], 'Apri Gioco: altri blocchi, solo suoi.');
  st(3, ['SO', 'SO', 'Musica', 'Musica', 'Gioco', 'Gioco', 'Browser', ''], [6], 'Apri Browser. Ogni processo crede di avere una memoria tutta per sé, che parte da 0: il sistema operativo traduce i suoi indirizzi in quelli veri della RAM (<b>memoria virtuale</b>).');
  st(4, ['SO', 'SO', 'Musica', 'Musica', 'Gioco', 'Gioco', 'Browser', ''], [2], 'Gioco ha un errore: prova a scrivere a un indirizzo che non è suo, nella zona di Musica.', '⚠ Gioco → zona di Musica');
  st(5, ['SO', 'SO', 'Musica', 'Musica', '', '', 'Browser', ''], [4, 5], 'Il sistema operativo se ne accorge e <b>ferma</b> Gioco. In Linux il messaggio è <code>Segmentation fault</code> (<a href="?progetto=c-puntatori#m3">Puntatori, Missione 3</a>). Musica non si è accorta di niente: le zone sono protette.', 'Gioco chiuso: i suoi blocchi sono liberi');
  st(6, ['SO', 'SO', 'Musica', 'Musica', 'Grande', 'Grande', 'Browser', 'Grande'], [4, 5, 7], 'Apri un programma grande, che vuole 4 blocchi. Liberi ce ne sono solo 3.', 'Ne manca uno');
  st(7, ['SO', 'SO', 'Grande', 'Musica', 'Grande', 'Grande', 'Browser', 'Grande'], [2], 'Il sistema operativo prende un blocco di Musica, che in questo momento è ferma, e lo copia sul disco, nello <b>swap</b>. Funziona, ma il disco è molto più lento della RAM: quando Musica riparte, aspetta.', '', ['Musica (un blocco)']);
  st(8, ['SO', 'SO', 'Grande', 'Musica', 'Grande', 'Grande', '', 'Grande'], [6], 'Chiudi Browser: il sistema operativo riprende i suoi blocchi. Ora sono liberi per chi ne ha bisogno.');
});

const PIC = LI.cardPick([['zona', '🅿️', 'La zona di memoria di un processo'], ['seg', '💥', 'Un processo scrive nella zona di un altro'], ['swap', '💽', 'Lo swap'], ['chiudi', '❌', 'Chiudere un programma'], ['so', '🪟', 'Il sistema operativo'], ['lento', '🐢', 'Il computer diventa lentissimo']], 'La memoria dei processi');
const PARTS = { zona: { name: 'La zona di un processo' }, seg: { name: 'Scrivere nella zona di un altro' }, swap: { name: 'Lo swap' }, chiudi: { name: 'Chiudere un programma' }, so: { name: 'Il sistema operativo' }, lento: { name: 'Il computer lentissimo' } };
const WHAT = { zona: 'I blocchi di RAM che il sistema operativo ha dato a un processo.', seg: 'Un errore del programma.', swap: 'Una parte del disco usata come RAM di riserva.', chiudi: 'Un processo che finisce.', so: 'Il programma che gestisce la memoria.', lento: 'Una cosa che a volte succede.' };
const CHECKS = [
 { q: '<b>Clicca chi decide quali blocchi di RAM dare a un processo.</b>', a: ['so'],
   why: { zona: 'Questa è la memoria data, non chi la dà.', seg: 'Questo è un errore.', swap: 'Lo swap è un posto, non decide.', chiudi: 'Chiudere libera la memoria, non la assegna.', lento: 'Questo è un effetto.' },
   ex: 'Un altro esempio: in un hotel è la reception ad assegnare le camere, non gli ospiti.',
   ok: 'Giusto: il sistema operativo assegna la memoria, e la riprende quando il processo finisce.' },
 { q: '<b>Clicca la cosa che fa fermare il processo</b>, con un errore come «Segmentation fault».', a: ['seg'],
   why: { zona: 'Usare la propria zona va benissimo.', swap: 'Lo swap rallenta, ma non ferma nessuno.', chiudi: 'Chiudere è un modo normale di finire, non un errore.', so: 'Il sistema operativo ferma il processo, ma la causa è un\'altra.', lento: 'Lento non vuol dire fermo.' },
   ex: 'Un altro esempio: se parcheggi nel posto riservato di un altro, il custode ti fa uscire.',
   ok: 'Giusto: il sistema operativo protegge le zone. Chi scrive fuori dalla sua viene fermato.' },
 { q: 'Hai aperto tantissimi programmi, e il computer diventa <b>lentissimo</b>. <b>Clicca dove stanno finendo dei pezzi di memoria.</b>', a: ['swap'],
   why: { zona: 'Le zone in RAM sono veloci: il problema è che la RAM è finita.', seg: 'Nessuno ha sbagliato indirizzo.', chiudi: 'Chiudere aiuterebbe, ma la domanda è dove finisce la memoria.', so: 'Il sistema operativo li sposta; la domanda è dove.', lento: 'Questo è l\'effetto; la domanda è la causa.' },
   ex: 'Un altro esempio: se la scrivania è piena, metti dei quaderni nello zaino; ogni volta che ti servono devi tirarli fuori.',
   ok: 'Giusto: nello swap, sul disco. Il disco è molto più lento della RAM: per questo il computer rallenta.' },
 { q: '<b>Clicca la cosa che libera la memoria di un processo.</b>', a: ['chiudi'],
   why: { zona: 'Questa è la memoria occupata.', seg: 'Anche questo la libera, ma è un errore: c\'è un modo normale.', swap: 'Lo swap sposta, non libera.', so: 'Il sistema operativo la riprende, ma quando succede una cosa precisa.', lento: 'Questo è un effetto.' },
   ex: 'Un altro esempio: quando esci dal parcheggio, il tuo posto torna libero.',
   ok: 'Giusto: chiuso il programma, il sistema operativo riprende i suoi blocchi.' }];

LI.traceMission('sistema-operativo', {
  id: 'm3', num: 3, nav: 'Memoria', title: 'La memoria dei programmi',
  desc: 'Il sistema operativo dà a ogni processo la sua zona di RAM, la protegge, e quando finisce usa il disco (swap).',
  goals: String.raw`
  <li>Come il sistema operativo divide la RAM tra i processi.</li>
  <li>Perché un processo non può toccare la memoria di un altro: la protezione e il <i>segmentation fault</i>.</li>
  <li>Cosa succede quando la RAM finisce: lo <b>swap</b>.</li>`,
  intro: String.raw`<p>Ogni processo (<a href="#m2">Missione 2</a>) ha bisogno di RAM. A dargliela è il sistema operativo.</p>
  <p><b>La RAM è come un parcheggio con i posti assegnati</b>: il custode (il sistema operativo) dà a ogni auto i suoi posti, e nessuno può parcheggiare in quelli degli altri. Segui con «Avanti».</p>`,
  game: { star: 'so3-mem', title: 'Il parcheggio', howto: 'Premi «Avanti» fino alla fine. Poi la verifica.' },
  trace: { code: CODE, runs: [{ label: 'Avvio', steps }], mem: board, out: false, wide: true, memLabel: 'La memoria' },
  check: {
    intro: '<p>La memoria dei processi. Clicca ogni cartellino e leggi cos\'è. Poi la verifica.</p>',
    svg: PIC, parts: PARTS, checks: CHECKS, what: WHAT, bar: false,
    start: '<p style="margin:0">Comincia dalla zona di un processo.</p>',
    done: '<p><b>Sai come il sistema operativo gestisce la memoria.</b> Sotto trovi la prova sul computer vero.</p>' },
  prova: {
    intro: String.raw`<p>Sul computer con Windows, con la Gestione attività (<a href="#m2">Missione 2</a>).</p>`,
    steps: String.raw`<li>Nella scheda delle prestazioni, trova quanta RAM ha il computer e quanta è usata.</li>
    <li>Nella scheda dei processi, ordina per memoria: quale processo ne usa di più?</li>
    <li>Chiudi quel programma (se puoi!) e guarda la memoria usata.</li>`,
    help: String.raw`Scheda Prestazioni, voce Memoria: per esempio «8 GB», e la parte «In uso». Nella scheda Processi clicca sul titolo della colonna Memoria per ordinare. Spesso il primo è il browser: ogni scheda aperta è una zona di memoria. Non chiudere i processi che non conosci: possono essere del sistema operativo.` },
  deep: String.raw`<h4>La memoria di un processo, dentro</h4>
   <p>La zona di un processo C è divisa in parti: le istruzioni, le globali, lo heap, lo stack (<a href="?progetto=c-memoria#m5">Funzioni e memoria, Missione 5</a>). Il sistema operativo dà al processo questa memoria, e malloc gliene chiede altra.</p>
   <h4>Pagine</h4>
   <p>I blocchi del disegno, nella realtà, si chiamano <b>pagine</b>, e di solito sono di 4 KiB. Un processo ne usa migliaia. Lo swap sposta pagine, non programmi interi.</p>
   <h4>Per chi conosce le funzioni</h4>
   <p>La memoria virtuale è una funzione dagli indirizzi del processo agli indirizzi veri della RAM, tenuta in una tabella dal sistema operativo e applicata dall'hardware a ogni accesso. Indirizzi fuori dal dominio del processo non hanno immagine: l'accesso viene bloccato, ed è il segmentation fault.</p>`,
  remember: String.raw`
   <li>Il sistema operativo dà a ogni processo la sua zona di RAM, e la riprende quando il processo finisce.</li>
   <li>Un processo non può toccare la zona di un altro: se ci prova, viene fermato (<i>segmentation fault</i>).</li>
   <li>Se la RAM finisce, il sistema operativo usa il disco come riserva (<b>swap</b>): funziona, ma è lento.</li>`,
});
})(typeof window !== 'undefined' ? window : globalThis);
