/* Missione 2 di «Il sistema operativo»: programmi e processi; il multitasking, con la CPU a turni; lo scheduler;
   i processi pronti, in esecuzione, in attesa.
   Metafora dichiarata, una sola: la CPU è come un campione di scacchi che gioca contro tre avversari: una mossa a
   ognuno, a turno, così in fretta che ognuno pensa di avere tutta la sua attenzione.
   1. Una situazione da seguire con «Avanti»: Musica, Browser e Gioco che si dividono la CPU; poi la verifica su
      un'altra situazione, cliccando i cartellini -> stella so2-proc */
(function (root) {
const LI = root.LI;
const C = s => LI.esc(s);

const LBL = { run: 'in esecuzione', ready: 'pronto', wait: 'in attesa', '': '—' };
const board = v => `<table class="itab"><tr><th>Processo</th><th>Stato</th></tr>${v.p.map(([n, st]) => `<tr${st === 'run' ? ' class="hi"' : ''}><td>${n}</td><td>${LBL[st]}</td></tr>`).join('')}</table><p style="margin:4px 0">Tempo passato: <b>${v.t} millesimi di secondo</b></p>`;
const CODE = ['Sul disco ci sono tre programmi. Li apri tutti e tre', 'Ogni programma aperto diventa un processo', 'Turno: la CPU fa un pezzetto di Musica', 'Turno: un pezzetto di Browser', 'Turno: un pezzetto di Gioco', 'Di nuovo Musica',
  'Browser aspetta una pagina da Internet', 'Turno: Gioco (Browser salta il turno)', 'La pagina è arrivata: Browser è di nuovo pronto', 'Apri Musica una seconda volta'].map(C);
const steps = LI.codeTrace.record((s, v) => {
  const P = (m, b, g, extra) => [['Musica', m], ['Browser', b], ['Gioco', g], ...(extra ? [['Musica (seconda)', extra]] : [])];
  v.t = 0; v.p = P('', '', '');
  s(0, 'Sul disco i programmi sono file: Musica, Browser, Gioco. Fermi. Li apri tutti e tre (<a href="?progetto=computer#m2">Prima di sedersi, Missione 2</a>).');
  v.p = P('ready', 'ready', 'ready'); s(1, 'Ogni programma aperto diventa un <b>processo</b>: il programma <b>in esecuzione</b>, con la sua memoria in RAM. La CPU però è una sola: chi va per primo?');
  v.p = P('run', 'ready', 'ready'); v.t = 10; s(2, 'Lo decide lo <b>scheduler</b>, una parte del sistema operativo. Musica ha la CPU per 10 millesimi di secondo: prepara un pezzetto di suono.');
  v.p = P('ready', 'run', 'ready'); v.t = 20; s(3, 'Tempo scaduto: lo scheduler toglie la CPU a Musica e la dà a Browser.');
  v.p = P('ready', 'ready', 'run'); v.t = 30; s(4, 'Poi a Gioco.');
  v.p = P('run', 'ready', 'ready'); v.t = 40; s(5, 'Poi di nuovo a Musica. In un secondo ci sono 100 turni così: per te i tre programmi vanno tutti insieme. Si chiama <b>multitasking</b>.');
  v.p = P('ready', 'wait', 'ready'); s(6, 'Browser chiede una pagina a Internet: la risposta ci mette tempo. Intanto è <b>in attesa</b>: non ha niente da fare con la CPU.');
  v.p = P('ready', 'wait', 'run'); v.t = 50; s(7, 'Lo scheduler non dà turni a chi è in attesa: la CPU va a Gioco. Niente tempo sprecato.');
  v.p = P('ready', 'ready', 'run'); s(8, 'La pagina arriva: Browser torna <b>pronto</b>, e al prossimo turno avrà la CPU.');
  v.p = P('ready', 'ready', 'run', 'ready'); s(9, 'Apri Musica un\'altra volta: lo stesso programma, ma un <b>nuovo processo</b>, con la sua memoria. Ora i processi sono quattro.');
});

const PIC = LI.cardPick([['file', '💾', 'Il file Disegno.exe, sul disco'], ['due', '🖼️🖼️', 'Disegno aperto due volte'], ['sch', '⏱️', 'Lo scheduler'], ['run', '▶️', 'Il processo che ha la CPU adesso'], ['wait', '⏳', 'Un processo che aspetta il disco'], ['ga', '📋', 'Gestione attività']], 'Programmi, processi e turni');
const PARTS = { file: { name: 'Il file sul disco' }, due: { name: 'Disegno aperto due volte' }, sch: { name: 'Lo scheduler' }, run: { name: 'Il processo in esecuzione' }, wait: { name: 'Il processo in attesa' }, ga: { name: 'Gestione attività' } };
const WHAT = { file: 'Un programma che nessuno ha aperto.', due: 'Lo stesso programma, aperto due volte.', sch: 'Una parte del sistema operativo.', run: 'Un processo nel suo turno.', wait: 'Un processo che ha chiesto dei dati al disco.', ga: 'Un programma di Windows che mostra cosa sta girando.' };
const CHECKS = [
 { q: '<b>Clicca la cosa che è un programma, ma non un processo.</b>', a: ['file'],
   why: { due: 'Aperto, il programma è diventato processo: anzi, due.', sch: 'Lo scheduler è un pezzo del sistema operativo, che gira.', run: 'Questo è un processo.', wait: 'Anche in attesa, è un processo: esiste, aspetta.', ga: 'Gestione attività, aperta, è un processo anche lei.' },
   ex: 'Un altro esempio: una ricetta nel ricettario non è una torta che sta cuocendo.',
   ok: 'Giusto: un file sul disco, che nessuno ha aperto, è solo un programma.' },
 { q: '<b>Clicca la cosa che fa due processi.</b>', a: ['due'],
   why: { file: 'Questo è un programma fermo: zero processi.', sch: 'Lo scheduler è uno solo.', run: 'Questo è un processo solo.', wait: 'Questo è un processo solo.', ga: 'Questo è un programma, aperto una volta.' },
   ex: 'Un altro esempio: dalla stessa ricetta cuoci due torte in due forni: due torte diverse.',
   ok: 'Giusto: due processi, ognuno con la sua memoria. Disegni in uno, e l\'altro non cambia.' },
 { q: '<b>Clicca chi decide a chi tocca la CPU.</b>', a: ['sch'],
   why: { run: 'Questo usa la CPU, ma non ha scelto lui.', wait: 'Questo aspetta: non decide niente.', file: 'Un file non fa niente.', due: 'Questi sono processi: chiedono, non decidono.', ga: 'Gestione attività mostra i processi, ma non dà i turni.' },
   ex: 'Un altro esempio: all\'ufficio postale il numerino decide chi va allo sportello.',
   ok: 'Giusto: lo scheduler del sistema operativo dà i turni, di pochi millesimi di secondo.' },
 { q: '<b>Clicca il processo che non riceve turni</b> finché non arrivano i suoi dati.', a: ['wait'],
   why: { run: 'Questo ha la CPU adesso.', file: 'Questo non è un processo.', due: 'Questi sono pronti: aspettano solo il turno.', sch: 'Lo scheduler è il sistema operativo.', ga: 'Gestione attività è pronta.' },
   ex: 'Un altro esempio: a un torneo, chi è andato a prendere l\'acqua salta il turno finché non torna.',
   ok: 'Giusto: un processo in attesa non serve alla CPU: lo scheduler la dà agli altri.' },
 { q: 'Ultima: <b>clicca dove puoi vedere tutti i processi</b>, sul computer vero.', a: ['ga'],
   why: { file: 'Il file è uno solo, e fermo.', due: 'Questi sono due processi, non l\'elenco.', sch: 'Lo scheduler lavora dentro il sistema operativo: non lo vedi.', run: 'Questo è un processo solo.', wait: 'Questo è un processo solo.' },
   ex: 'Un altro esempio: il tabellone della stazione mostra tutti i treni, in partenza e in arrivo.',
   ok: 'Giusto: Gestione attività. Lo usi nella prova qui sotto.' }];

LI.traceMission('sistema-operativo', {
  id: 'm2', num: 2, nav: 'Processi', title: 'Programmi e processi',
  desc: 'Un programma aperto diventa un processo. Una sola CPU per tanti processi: lo scheduler dà i turni.',
  goals: String.raw`
  <li>La differenza tra un <b>programma</b> (un file) e un <b>processo</b> (un programma in esecuzione).</li>
  <li>Come una sola CPU fa andare tanti processi: il <b>multitasking</b> e lo <b>scheduler</b>.</li>
  <li>I processi pronti, in esecuzione, in attesa.</li>`,
  intro: String.raw`<p>Hai la musica accesa, il browser aperto e un gioco: tre programmi insieme. Ma la CPU fa una cosa alla volta. Come può essere?</p>
  <p><b>La CPU è come un campione di scacchi che gioca contro tre avversari</b>: una mossa a ognuno, a turno, così in fretta che ognuno pensa di avere tutta la sua attenzione. Segui con «Avanti».</p>`,
  game: { star: 'so2-proc', title: 'Il campione di scacchi', howto: 'Premi «Avanti» fino alla fine. Poi la verifica.' },
  trace: { code: CODE, runs: [{ label: 'Avvio', steps }], mem: board, out: false, memLabel: 'I processi' },
  check: {
    intro: '<p>Programmi, processi e turni. Clicca ogni cartellino e leggi cos\'è. Poi la verifica.</p>',
    svg: PIC, parts: PARTS, checks: CHECKS, what: WHAT, bar: false,
    start: '<p style="margin:0">Comincia dal file sul disco.</p>',
    done: '<p><b>Sai cos\'è un processo e come si divide la CPU.</b> Sotto trovi la prova sul computer vero.</p>' },
  prova: {
    intro: String.raw`<p>Sul computer con Windows, con la Gestione attività.</p>`,
    steps: String.raw`<li>Aprila e conta, più o meno, quanti processi ci sono. Più di quanti programmi hai aperto?</li>
    <li>Apri il Blocco note due volte: quanti processi «Blocco note» vedi?</li>
    <li>Nella scheda delle prestazioni, guarda quanto è usata la CPU. Poi apri un video: cambia?</li>`,
    help: String.raw`<code>Ctrl</code> + <code>Maiusc</code> + <code>Esc</code>. I processi sono decine o centinaia: molti sono del sistema operativo e lavorano senza finestre. Il Blocco note aperto due volte compare due volte (a volte raggruppato: apri il gruppo con la freccia). Nella scheda Prestazioni c'è la percentuale della CPU: con un video sale.` },
  deep: String.raw`<h4>E se la CPU ha più core?</h4>
   <p>Una CPU di oggi ha più <b>core</b>: più CPU nello stesso chip. Con 4 core, 4 processi vanno davvero nello stesso istante; gli altri comunque fanno a turno. Lo scheduler divide i turni tra tutti i core.</p>
   <h4>I processi in Linux</h4>
   <p>Ogni processo ha un numero, il PID. In Linux i processi si vedono con il comando <code>ps</code>, e si creano dai programmi con delle chiamate di sistema: è l'area «Programmare con Linux» del corso.</p>
   <h4>Per chi conosce la teoria delle code</h4>
   <p>Lo scheduler gestisce una coda di processi pronti: il più semplice è il <i>round robin</i>, un quanto di tempo a testa, a giro. I processi in attesa stanno in un'altra coda, e rientrano tra i pronti quando arriva l'evento che aspettano (i dati dal disco, un tasto, un pacchetto di rete).</p>`,
  remember: String.raw`
   <li>Un <b>programma</b> è un file; un <b>processo</b> è un programma in esecuzione, con la sua memoria.</li>
   <li>Lo stesso programma aperto due volte fa due processi.</li>
   <li>La CPU fa un pezzetto di ogni processo, a turno: <b>multitasking</b>. I turni li dà lo <b>scheduler</b>.</li>
   <li>Un processo è pronto, in esecuzione, o in attesa (di dati, di un tasto…).</li>`,
});
})(typeof window !== 'undefined' ? window : globalThis);
