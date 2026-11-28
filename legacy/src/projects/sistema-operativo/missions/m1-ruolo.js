/* Missione 1 di «Il sistema operativo»: cos'è e cosa fa. Gli strati (utente, programmi, sistema operativo, hardware),
   le richieste dei programmi (chiamate di sistema), il kernel e i driver.
   Metafora dichiarata, una sola: il sistema operativo è come la reception di un albergo: gli ospiti (i programmi) non
   entrano in cucina o nella caldaia; chiedono alla reception, che sa a chi rivolgersi.
   1. Una situazione da seguire con «Avanti»: un programma di scrittura salva un file; poi la verifica su un gioco che
      suona un'esplosione, cliccando i cartellini -> stella so1-ruolo */
(function (root) {
const LI = root.LI;
const C = s => LI.esc(s);

const LAYERS = [['tu', '🙂', 'Tu'], ['app', '📝', 'Programma di scrittura'], ['so', '🪟', 'Sistema operativo'], ['drv', '🔌', 'Driver del disco'], ['hw', '💽', 'Disco']];
const board = v => `<div class="regs" role="group" aria-label="Gli strati, dall'alto in basso">${LAYERS.map(([id, ic, nm]) => `<div class="igroups" style="margin:0"><span class="${[].concat(v.on).includes(id) ? 'hi' : ''}" style="min-width:240px;text-align:left">${ic} <b style="display:inline">${nm}</b></span></div>`).join('')}</div>${v.msg ? `<p style="margin:6px 0">${v.msg}</p>` : ''}`;
const CODE = ['Premi «Salva» nel programma di scrittura', 'Il programma chiede al sistema operativo: «scrivi questo file»', 'Il sistema operativo controlla: puoi scrivere lì?', 'Il sistema operativo decide dove mettere il file sul disco',
  'Il driver parla con il disco nella sua lingua', 'Il disco scrive i bit', 'La risposta torna su: «fatto»', 'Il programma ti mostra: salvato'].map(C);
const steps = LI.codeTrace.record((s, v) => {
  const st = (ln, on, t, msg = '') => { v.on = on; v.msg = msg; s(ln, t); };
  st(0, ['tu', 'app'], 'Tu parli solo con il programma: premi «Salva». Gli strati, dall\'alto in basso, sono: tu, i programmi, il sistema operativo, l\'hardware.');
  st(1, ['app', 'so'], 'Il programma <b>non</b> scrive sul disco da solo: chiede al <b>sistema operativo</b>. Questa richiesta si chiama <b>chiamata di sistema</b>.', 'Richiesta: «scrivi lettera.txt»');
  st(2, ['so'], 'Il sistema operativo controlla che sia permesso: la cartella è tua? C\'è spazio? Lo vedrai nella <a href="#m5">Missione 5</a>.');
  st(3, ['so'], 'Poi decide dove mettere i byte sul disco, e si segna dove li ha messi (<a href="#m4">Missione 4</a>).');
  st(4, ['so', 'drv'], 'Ogni modello di disco, stampante o scheda audio si comanda in un modo diverso. Il pezzo del sistema operativo che sa parlare con una periferica precisa si chiama <b>driver</b>.');
  st(5, ['drv', 'hw'], 'Il disco scrive i bit.');
  st(6, ['hw', 'drv', 'so'], 'La risposta torna su, strato per strato.', 'Risposta: «fatto»');
  st(7, ['app', 'tu'], 'Il programma ti dice che il file è salvato. Il programma di scrittura funziona su qualsiasi disco, perché i dettagli li conosce il sistema operativo.');
});

const PIC = LI.cardPick([['gioco', '🎮', 'Il gioco'], ['so', '🪟', 'Il sistema operativo'], ['drv', '🔌', 'Il driver audio'], ['scheda', '🎛️', 'La scheda audio'], ['casse', '🔊', 'Le casse'], ['tu', '🙂', 'Tu']], 'Un gioco suona un\'esplosione: gli strati');
const PARTS = { gioco: { name: 'Il gioco' }, so: { name: 'Il sistema operativo' }, drv: { name: 'Il driver audio' }, scheda: { name: 'La scheda audio' }, casse: { name: 'Le casse' }, tu: { name: 'Tu' } };
const WHAT = { gioco: 'Un programma.', so: 'Il programma che gestisce tutti gli altri.', drv: 'Il pezzo del sistema operativo che sa comandare questa scheda audio.', scheda: 'L\'hardware che trasforma i numeri in suono.', casse: 'Una periferica di uscita.', tu: 'Chi usa il computer.' };
const CHECKS = [
 { q: 'Nel gioco c\'è un\'esplosione. <b>Clicca chi decide che bisogna suonare.</b>', a: ['gioco'],
   why: { so: 'Il sistema operativo esegue la richiesta, ma non sa niente del gioco e delle sue esplosioni.', drv: 'Il driver comanda la scheda audio quando glielo chiedono.', scheda: 'La scheda audio fa il suono, non decide.', casse: 'Le casse fanno uscire il suono.', tu: 'Tu hai sparato, ma il suono lo decide il programma.' },
   ex: 'Un altro esempio: all\'albergo è l\'ospite che decide di volere la colazione in camera.',
   ok: 'Giusto: il gioco, il programma. Poi chiede al sistema operativo di suonare.' },
 { q: '<b>Clicca chi fa da intermediario</b> tra il gioco e l\'hardware.', a: ['so'],
   why: { gioco: 'Il gioco chiede: non parla direttamente con l\'hardware.', drv: 'Il driver è un pezzo dell\'intermediario, quello specializzato nella scheda audio.', scheda: 'Questa è l\'hardware.', casse: 'Questa è l\'hardware.', tu: 'Tu usi il gioco.' },
   ex: 'Un altro esempio: in un ristorante il cliente non va ai fornelli: chiede al cameriere.',
   ok: 'Giusto: il sistema operativo riceve la richiesta del gioco e la fa arrivare all\'hardware.' },
 { q: 'Cambi la scheda audio con un altro modello. <b>Clicca la cosa da cambiare</b> perché il gioco suoni ancora.', a: ['drv'],
   why: { gioco: 'Il gioco non deve cambiare: chiede al sistema operativo, come prima.', so: 'Il sistema operativo resta lo stesso: cambia solo un suo pezzo.', casse: 'Le casse vanno bene con qualsiasi scheda.', scheda: 'La scheda l\'hai già cambiata.', tu: 'Tu non devi cambiare niente.' },
   ex: 'Un altro esempio: se in albergo cambiano la caldaia, serve un tecnico che conosca quel modello; gli ospiti non se ne accorgono.',
   ok: 'Giusto: serve il driver della scheda nuova. Il gioco non se ne accorge.' },
 { q: '<b>Clicca la periferica di uscita.</b>', a: ['casse'],
   why: { scheda: 'La scheda audio è dentro il case: prepara il suono.', gioco: 'Questo è un programma.', so: 'Questo è un programma.', drv: 'Questo è un pezzo di programma.', tu: 'Tu ascolti.' },
   ex: 'Un altro esempio: la stampante fa uscire su carta quello che il computer prepara.',
   ok: 'Giusto: le casse fanno uscire il suono verso di te.' }];

LI.traceMission('sistema-operativo', {
  id: 'm1', num: 1, nav: 'Cos\'è', title: 'Cos\'è il sistema operativo',
  desc: 'Il programma in mezzo tra i programmi e l\'hardware: riceve le richieste, controlla, usa i driver.',
  goals: String.raw`
  <li>Gli strati del computer: tu, i programmi, il <b>sistema operativo</b>, l'hardware.</li>
  <li>Perché i programmi non comandano l'hardware direttamente: le <b>chiamate di sistema</b>.</li>
  <li>Cosa sono il <b>kernel</b> e i <b>driver</b>.</li>`,
  intro: String.raw`<p>Un computer da solo è solo hardware. I programmi che usi (il browser, un gioco, la scrittura) non comandano direttamente il disco o lo schermo: lo chiedono al <b>sistema operativo</b>. Il suo cuore, la parte che comanda davvero l'hardware, si chiama <b>kernel</b>.</p>
  <p><b>Il sistema operativo è come la reception di un albergo</b>: gli ospiti (i programmi) non entrano in cucina o nella caldaia; chiedono alla reception, che sa a chi rivolgersi. Segui con «Avanti».</p>`,
  game: { star: 'so1-ruolo', title: 'La reception dell\'albergo', howto: 'Premi «Avanti» fino alla fine. Poi la verifica su un\'altra situazione.' },
  trace: { code: CODE, runs: [{ label: 'Avvio', steps }], mem: board, out: false, memLabel: 'Gli strati' },
  check: {
    intro: '<p>In un gioco c\'è un\'esplosione, e dalle casse esce il suono. Clicca ogni cartellino e leggi cos\'è. Poi la verifica.</p>',
    svg: PIC, parts: PARTS, checks: CHECKS, what: WHAT, bar: false,
    start: '<p style="margin:0">Comincia dal gioco.</p>',
    done: '<p><b>Sai cosa fa il sistema operativo.</b> Sotto trovi la prova sul computer vero.</p>' },
  prova: {
    intro: String.raw`<p>Sul computer con Windows.</p>`,
    steps: String.raw`<li>Trova quale sistema operativo c'è sul computer, e quale versione.</li>
    <li>Trova l'elenco dei driver: c'è uno per la scheda audio? E per lo schermo?</li>
    <li>Sul telefono: quale sistema operativo ha?</li>`,
    help: String.raw`In Windows: Impostazioni, Sistema, Informazioni (lì c'è «Specifiche di Windows»). I driver sono in <b>Gestione dispositivi</b>: tasto destro sul pulsante Start. Ogni voce (Schede video, Controller audio…) è una periferica con il suo driver. Il telefono di solito ha Android o iOS: Impostazioni, Info sul telefono.` },
  deep: String.raw`<h4>Una chiamata di sistema vera</h4>
   <p>In assembly si vede bene: il programma mette in un registro il numero della richiesta (1 = scrivi) e poi esegue l'istruzione <code>syscall</code>. In C lo fa <code>printf</code> per te. Lo vedi in <a href="?progetto=asm-base#m5">Assembly, Missione 5</a>.</p>
   <h4>Perché tanti sistemi operativi</h4>
   <p>Windows (Microsoft) è il più usato sui PC; macOS c'è sui computer Apple; Linux è libero e gratuito, ed è nei server, negli smartphone Android e nella macchina virtuale del corso (<a href="?progetto=ambiente#m1">Laboratorio, Missione 1</a>). Fanno tutti lo stesso lavoro.</p>
   <h4>Per chi conosce le architetture a strati</h4>
   <p>Come nei protocolli di rete, ogni strato offre un servizio a quello sopra e usa quello sotto, con un'interfaccia fissa. Il programma conosce solo le chiamate di sistema; il driver nasconde i dettagli dell'hardware. Così si può cambiare uno strato senza toccare gli altri.</p>`,
  remember: String.raw`
   <li>Il <b>sistema operativo</b> sta in mezzo tra i programmi e l'hardware.</li>
   <li>I programmi gli fanno delle richieste: le <b>chiamate di sistema</b>.</li>
   <li>Il <b>kernel</b> è il suo cuore; i <b>driver</b> sanno comandare ognuno una periferica.</li>`,
});
})(typeof window !== 'undefined' ? window : globalThis);
