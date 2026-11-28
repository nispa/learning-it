/* Missione 4 di «Programmi in più file»: il debugger GDB, fermare, avanzare, guardare (dispensa: Introduzione al
   debugging con GDB; laboratorio /lab/1_variables/3_global_internal.c).
   Metafora dichiarata, una sola: GDB è come il telecomando di un film: pausa in un punto scelto (breakpoint),
   avanti di un passo (next), e intanto guardi i dettagli (print).
   1. Un GDB finto (LI.gdbSim) su passi.c, con i compiti uno alla volta: break main, run, print prima e dopo
      la riga, break dentro il ciclo, continue, quit; poi la verifica su un altro programma, cliccando le righe -> stella k4-gdb
   Poi la prova sulla macchina vera con /lab/1_variables/3_global_internal.c. */
(function (root) {
const LI = root.LI;

/* ---- Il programma per GDB ---- */
const F = 'passi.c';
const PROG = {
  name: 'passi', build: 'gcc -g -o passi passi.c',
  files: { [F]: ['#include <stdio.h>', 'int main(void) {', '    int totale = 0;', '    for (int i = 1; i <= 3; i++)', '        totale = totale + i;', '    printf("totale: %d\\n", totale);', '    return 0;', '}'] },
  funcs: { main: [F, 3] },
  // Prima di ogni riga: dove è il programma e cosa c'è in memoria. La riga 4 torna dopo ogni giro (i++ e la condizione).
  states: LI.gdbSim.record((at, v, print) => {
    v.totale = null; at(F, 3);
    v.totale = 0; at(F, 4);
    for (let i = 1; i <= 3; i++) { v.i = i; at(F, 5); v.totale += i; at(F, 4); }
    v.i = undefined; at(F, 6);
    print('totale: 6\n'); at(F, 7);
  }),
};
const TASKS = [
 { text: 'Metti un breakpoint all\'inizio di <code>main</code>.', hint: 'break main', check: (ev, S) => ev.cmd === 'break' && S.bps.some(b => b.ln === 3) },
 { text: 'Avvia il programma.', hint: 'run', check: ev => ev.cmd === 'run' && ev.st && !ev.st.end },
 { text: 'Guarda il valore di <code>totale</code>. La riga 3 non è ancora stata eseguita: cosa ti aspetti?', hint: 'print totale', check: ev => ev.cmd === 'print' && ev.name === 'totale' },
 { text: 'Fai eseguire la riga 3, poi guarda di nuovo <code>totale</code>.', hint: 'next, poi print totale', check: ev => ev.cmd === 'print' && ev.name === 'totale' && ev.val === 0 },
 { text: 'Metti un breakpoint alla riga 5, dentro il ciclo.', hint: 'break 5', check: (ev, S) => ev.cmd === 'break' && S.bps.some(b => b.ln === 5) },
 { text: 'Fai ripartire il programma fino alla prossima fermata. Ogni volta che si ferma, guarda <code>i</code> e <code>totale</code>. Continua finché non ti fermi con <code>i</code> che vale 3.', hint: 'continue, poi print i e print totale; di nuovo continue…',
   check: ev => ev.cmd === 'print' && ev.st && ev.st.ln === 5 && ev.st.v.i === 3 },
 { text: 'Fai finire il programma, poi esci da GDB.', hint: 'continue, poi quit', check: ev => ev.cmd === 'quit' && ev.st && ev.st.end }];

/* ---- La verifica: un altro programma, GDB fermo a una riga ---- */
const PIC = ['int main(void) {', ['c2', '    int a = 7;'], ['c3', '    int b = 2;'], ['c4', '    int r = a % b;'], ['c5', '    b = b + r;'], ['c6', '    return 0;'], '}'];
const PARTS = { c2: { name: 'riga 2' }, c3: { name: 'riga 3' }, c4: { name: 'riga 4' }, c5: { name: 'riga 5' }, c6: { name: 'riga 6' } };
const WHAT = { c2: 'Crea <code>a</code> con il valore 7.', c3: 'Crea <code>b</code> con il valore 2.', c4: 'Crea <code>r</code> con il resto di 7 diviso 2, cioè 1 (<a href="?progetto=c-dati#m6">Dati e operatori, Missione 6</a>).', c5: '<code>b</code> diventa b più r: 2 più 1, cioè 3.', c6: 'main finisce.' };
const CHECKS = [
 { q: 'Hai scritto <code>break 4</code> e <code>run</code>. GDB scrive <code>4   int r = a % b;</code>. <b>Clicca l\'ultima riga già eseguita.</b>', a: ['c3'],
   why: { c2: 'La riga 2 è eseguita, ma dopo ce n\'è un\'altra già eseguita.', c4: 'GDB si ferma <b>prima</b> della riga del breakpoint: la riga 4 non è ancora eseguita.', c5: 'Questa viene dopo il breakpoint.', c6: 'Questa viene dopo il breakpoint.' },
   ex: 'Un altro esempio: il segnalibro è sulla pagina 40, che stai per leggere. L\'ultima pagina letta è la 39.',
   ok: 'Giusto: GDB è fermo sulla riga 4, che deve ancora essere eseguita. L\'ultima eseguita è la 3.' },
 { q: 'Adesso <code>print r</code> scrive un numero strano, come 21845. <b>Clicca la riga che darà a <code>r</code> il suo valore.</b>', a: ['c4'],
   why: { c2: 'Questa riga dà il valore ad a, non a r.', c3: 'Questa riga dà il valore a b, non a r.', c5: 'Questa usa r, non le dà il valore.', c6: 'Questa finisce main.' },
   ex: 'Un altro esempio: apri la scatola delle scarpe prima di metterci le scarpe: dentro c\'è quello che c\'era prima, cose a caso.',
   ok: 'Giusto: r prende il valore alla riga 4, che non è ancora stata eseguita. Prima, in r c\'è un numero a caso, rimasto in memoria.' },
 { q: 'Scrivi <code>next</code>. <b>Clicca la riga dove si ferma GDB.</b>', a: ['c5'],
   why: { c4: '<code>next</code> esegue la riga 4 e va avanti: non resta lì.', c3: 'GDB non torna indietro.', c2: 'GDB non torna indietro.', c6: '<code>next</code> fa una riga sola.' },
   ex: 'Un altro esempio: sali le scale un gradino alla volta. Dopo il gradino 4 c\'è il 5, non il 6.',
   ok: 'Giusto: next esegue la riga 4 e si ferma prima della 5. Adesso <code>print r</code> scrive 1.' },
 { q: 'Ricominci da capo. Vuoi vedere <code>b</code> un attimo prima che la riga 5 la cambi. <b>Clicca la riga dove metti il breakpoint.</b>', a: ['c5'],
   why: { c2: 'Qui b non ha ancora il suo valore.', c3: 'Ti fermeresti prima della riga 3: b non vale ancora 2.', c4: 'Ti fermeresti una riga prima: poi ti servirebbe un next in più. Il breakpoint va sulla riga che cambia b.', c6: 'Qui la riga 5 è già stata eseguita: b vale già 3.' },
   ex: 'Un altro esempio: per fotografare il bicchiere pieno, scatti prima di versarlo, non dopo.',
   ok: 'Giusto: <code>break 5</code>. GDB si ferma prima della riga 5: <code>print b</code> scrive 2. Dopo un next, scrive 3.' }];

LI.traceMission('c-moduli', {
  id: 'm4', num: 4, nav: 'GDB', title: 'Il debugger: fermarsi e guardare',
  desc: 'Con GDB fermi il programma dove vuoi (breakpoint), vai avanti una riga alla volta e guardi le variabili.',
  goals: String.raw`
  <li>Cos'è un <b>debugger</b>, e come si apre GDB.</li>
  <li>Fermare il programma con un <b>breakpoint</b>: si ferma <b>prima</b> della riga.</li>
  <li>Andare avanti con <code>next</code> e <code>continue</code>, guardare con <code>print</code>.</li>`,
  intro: String.raw`<p>Finora vedevi solo quello che il programma stampa. Un <b>debugger</b> ti fa vedere anche <b>dentro</b>: ferma il programma dove vuoi, e ti fa guardare le variabili. Nella macchina del corso c'è <b>GDB</b>.</p>
  <p><b>È come il telecomando di un film</b>: metti in pausa in un punto, vai avanti di un passo, e intanto guardi i dettagli.</p>
  <div class="card"><h3 style="margin-top:0">Prima di aprire GDB</h3>
   <ul><li><code>gcc -g -o passi passi.c</code>: <code>-g</code> mette nel programma le informazioni per il debugger (i numeri delle righe e i nomi delle variabili). Il resto lo conosci (<a href="?progetto=c-base#m4">C-Quest, Missione 4</a>).</li>
    <li><code>gdb ./passi</code>: apre GDB con il programma, ma non lo fa partire. Ora i comandi si scrivono dopo <code>(gdb)</code>.</li></ul></div>
  <div class="card"><h3 style="margin-top:0">I comandi di GDB</h3>
   <ul><li><code>break main</code> o <code>break 5</code>: mette un <b>breakpoint</b>, un punto dove fermarsi: all'inizio di main, o alla riga 5. Il programma si ferma <b>prima</b> di eseguire quella riga.</li>
    <li><code>run</code>: fa partire il programma, fino al primo breakpoint.</li>
    <li><code>next</code>: esegue la riga dove sei fermo, e si ferma alla successiva.</li>
    <li><code>print totale</code>: scrive il valore di <code>totale</code> adesso.</li>
    <li><code>continue</code>: riparte, fino al prossimo breakpoint o alla fine.</li>
    <li><code>quit</code>: esce da GDB.</li></ul></div>
  <p>Qui sotto c'è un GDB finto, con un programma già compilato. A destra il programma: la riga gialla è quella dove GDB è fermo, ● è un breakpoint. Fai i compiti uno alla volta.</p>`,
  game: { star: 'k4-gdb', title: 'Pausa, avanti, guarda', howto: 'Scrivi i comandi nel terminale e premi Invio. Fai tutti i compiti. Poi la verifica su un altro programma.' },
  gdb: { prog: PROG, tasks: TASKS, start: 'GDB ha caricato <code>passi</code>, ma il programma non è ancora partito. Scrivi un comando dopo <code>(gdb)</code> e premi Invio.' },
  check: {
    intro: '<p>Un altro programma. Clicca le righe con il bordo e leggi cosa fanno. Poi la verifica: ogni domanda è una sessione di GDB.</p>',
    svg: LI.codeTrace.pic(PIC, 'Il programma della verifica'), parts: PARTS, checks: CHECKS, what: WHAT,
    start: '<p style="margin:0">Comincia dalla riga 2.</p>',
    done: '<p><b>Sai fermare un programma e guardarci dentro.</b> Sotto trovi la prova sulla macchina vera.</p>' },
  prova: {
    intro: String.raw`<p>In laboratorio, nella cartella <code>/lab/1_variables</code>, c'è <code>3_global_internal.c</code>: main stampa <code>global_internal</code>, poi la aumentano <code>one</code> e <code>two</code>.</p>`,
    steps: String.raw`<li>Compilalo con le informazioni per il debugger, e aprilo con GDB.</li>
    <li>Fermati all'inizio di <code>one</code>. Prima di guardare, prevedi quanto vale <code>global_internal</code>; poi guardalo.</li>
    <li>Esegui una riga e guardalo di nuovo. Poi fai finire il programma ed esci da GDB.</li>`,
    help: String.raw`<code>gcc -g -o bin/3_global_internal 3_global_internal.c</code>, poi <code>gdb bin/3_global_internal</code>. Dentro GDB: <code>break one</code>, <code>run</code>, <code>print global_internal</code> (vale 0: la riga che la aumenta non è ancora eseguita), <code>next</code>, <code>print global_internal</code> (1), <code>continue</code>, <code>quit</code>. Il GDB vero scrive anche altri messaggi, sul programma che parte e che finisce: puoi non leggerli.` },
  deep: String.raw`<h4>Dalla dispensa</h4>
   <blockquote>«Un breakpoint (punto di interruzione) è un punto del programma nel quale chiediamo al debugger di sospendere temporaneamente l'esecuzione quando viene raggiunto.»
    <cite>2cornot2c, <a href="https://github.com/TheBitPoets/2cornot2c#introduzione-al-debugging-con-gdb">Introduzione al debugging con GDB</a></cite></blockquote>
   <h4>I comandi corti</h4>
   <p>Ogni comando ha una forma corta: <code>b</code> per break, <code>r</code> run, <code>n</code> next, <code>p</code> print, <code>c</code> continue, <code>q</code> quit. E Invio da solo ripete l'ultimo next o continue: comodo per andare avanti di tante righe.</p>
   <h4>next e step</h4>
   <p>Se la riga chiama una tua funzione, <code>next</code> la esegue tutta e si ferma alla riga dopo. <code>step</code> invece entra nella funzione e si ferma alla sua prima riga. Nella <a href="#m5">Missione 5</a> ti fermi dentro una funzione in un altro modo: con un breakpoint.</p>
   <h4>Per chi conosce la simulazione numerica</h4>
   <p>È come fermare una simulazione a un passo scelto e leggere lo stato: il breakpoint è il passo, <code>print</code> legge una variabile di stato. Il programma non cambia: lo osservi mentre lavora.</p>`,
  remember: String.raw`
   <li>Compila con <code>gcc -g</code>, poi <code>gdb ./programma</code>.</li>
   <li><code>break</code> dice dove fermarsi: GDB si ferma <b>prima</b> di quella riga.</li>
   <li><code>run</code> parte, <code>next</code> fa una riga, <code>continue</code> va alla prossima fermata, <code>print</code> guarda, <code>quit</code> esce.</li>
   <li>Una variabile guardata prima della riga che le dà il valore contiene un numero a caso.</li>`,
});
})(typeof window !== 'undefined' ? window : globalThis);
