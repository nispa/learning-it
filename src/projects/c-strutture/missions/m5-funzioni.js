/* Missione 5 di «Matrici e strutture»: passare una struttura a una funzione (dispensa: Passaggio di strutture a
   funzioni; laboratorio 1_structs.c).
   Metafora dichiarata, una sola: passare la struct per valore è come dare a qualcuno la fotocopia di tutto il modulo;
   passare l'indirizzo è come dirgli dov'è il modulo vero.
   1. Un programma da seguire con «Avanti», in due avvii (versa con struct conto c, che non cambia mio; versa con
      struct conto *c); poi la verifica su calcola(&luca), cliccando le righe -> stella h5-sfun
   Poi la prova sulla macchina vera con /lab/11_structs/1_structs.c. */
(function (root) {
const LI = root.LI;
const C = s => LI.esc(s);
const { of } = LI.memBoxes;

/* ---- Il programma da seguire, in due avvii ---- */
const head = ['struct conto { int saldo; int movimenti; };'];
const CODE_V = [...head, 'void versa(struct conto c, int euro) {', '    c.saldo = c.saldo + euro;', '    c.movimenti++;', '}', 'int main(void) {', '    struct conto mio = {50, 0};', '    versa(mio, 20);', '    printf("%d %d\\n", mio.saldo, mio.movimenti);', '}'].map(C);
const CODE_P = [...head, 'void versa(struct conto *c, int euro) {', '    c->saldo = c->saldo + euro;', '    c->movimenti++;', '}', 'int main(void) {', '    struct conto mio = {50, 0};', '    versa(&mio, 20);', '    printf("%d %d\\n", mio.saldo, mio.movimenti);', '}'].map(C);
const MAIN = [{ a: '0x7F08', n: 'mio.saldo' }, { a: '0x7F0C', n: 'mio.movimenti' }];
const FUN_V = [{ a: '0x7E00', n: 'c.saldo' }, { a: '0x7E04', n: 'c.movimenti' }, { a: '0x7DFC', n: 'euro' }];
const FUN_P = [{ a: '0x7E00', n: 'c', ptr: 1 }, { a: '0x7DFC', n: 'euro' }];
const mem = (v, hi) => LI.memBoxes.zones([
  ...(v['mio.saldo'] === undefined ? [] : [{ t: 'Stack · zona di <code>main</code>: la struct <code>mio</code>', cells: of(MAIN, v, hi) }]),
  ...(v.euro === undefined ? [] : [{ t: 'Stack · zona di <code>versa</code>', cells: of('c' in v ? FUN_P : FUN_V, v, hi) }])], 'La memoria: lo stack');
const start = (s, v) => { v['mio.saldo'] = 50; v['mio.movimenti'] = 0; s(6, '<code>struct conto mio = {50, 0};</code> le graffe danno i valori ai campi, in ordine: saldo 50, movimenti 0.', ['mio.saldo', 'mio.movimenti']); };
const runV = LI.codeTrace.record((s, v, print) => {
  start(s, v);
  s(7, '<code>versa(mio, 20);</code> passa la struttura <b>per valore</b>: come ogni parametro, arriva una copia.');
  v['c.saldo'] = 50; v['c.movimenti'] = 0; v.euro = 20; s(1, 'Nella zona di versa il parametro <code>c</code> è una struttura nuova: il computer copia <b>tutti</b> i campi di mio. Con una struttura grande, è tanto da copiare.', ['c.saldo', 'c.movimenti', 'euro']);
  v['c.saldo'] = 70; s(2, '<code>c.saldo</code> diventa 70: cambia la copia.', 'c.saldo');
  v['c.movimenti'] = 1; s(3, 'Anche movimenti, nella copia.', 'c.movimenti');
  ['c.saldo', 'c.movimenti', 'euro'].forEach(k => { v[k] = undefined; }); s(4, 'La funzione finisce e la copia sparisce. mio non è cambiata.');
  print('50 0\n'); s(8, 'Stampa 50 0: il versamento è andato perso.');
});
const runP = LI.codeTrace.record((s, v, print) => {
  start(s, v);
  s(7, '<code>versa(&amp;mio, 20);</code> passa l\'<b>indirizzo</b> della struttura (<a href="?progetto=c-memoria#m2">Funzioni e memoria, Missione 2</a>).');
  v.c = '0x7F08'; v.euro = 20; s(1, 'Il parametro <code>c</code> è un puntatore: 8 byte, qualunque sia la grandezza della struttura. La freccia va su mio.', ['c', 'euro']);
  v['mio.saldo'] = 70; s(2, '<code>c-&gt;saldo</code>: il campo saldo della struttura dove punta c, cioè mio. Diventa 70.', 'mio.saldo');
  v['mio.movimenti'] = 1; s(3, '<code>c-&gt;movimenti++</code>: anche movimenti, in mio.', 'mio.movimenti');
  v.c = undefined; v.euro = undefined; s(4, 'La funzione finisce: spariscono c ed euro. mio resta cambiata.');
  print('70 1\n'); s(8, 'Stampa 70 1.');
});
const RUNS = [{ label: 'Per valore', steps: runV, code: CODE_V }, { label: 'Con l\'indirizzo', steps: runP, code: CODE_P }];

/* ---- La verifica: calcola(&luca) ---- */
const PROG = ['struct atleta { int tempi[3]; float media; };', 'void calcola(struct atleta *a) {', ['c1', '    float somma = 0;'], ['c2', '    for (int k = 0; k < 3; k++)'], ['c3', '        somma = somma + a->tempi[k];'],
  ['c4', '    a->media = somma / 3;'], '}', 'int main(void) {', '    struct atleta luca = {{12, 11, 13}, 0};', ['c5', '    calcola(luca);'], ['c6', '    calcola(&luca);'], ['c7', '    printf("%.1f\\n", luca.media);'], '}'];
const PARTS = { c1: { name: 'riga 3' }, c2: { name: 'riga 4' }, c3: { name: 'riga 5' }, c4: { name: 'riga 6' }, c5: { name: 'riga 10' }, c6: { name: 'riga 11' }, c7: { name: 'riga 12' } };
const WHAT = {
 c1: 'Crea <code>somma</code>, una variabile di calcola.', c2: 'Un ciclo con k da 0 a 2.', c3: 'Aggiunge a somma il tempo numero k, letto con <code>a-&gt;tempi[k]</code>.',
 c4: 'Scrive la media nel campo media, con <code>a-&gt;media</code>.', c5: 'Chiama calcola passando <code>luca</code>.', c6: 'Chiama calcola passando <code>&amp;luca</code>.',
 c7: 'Stampa <code>luca.media</code>, con una cifra dopo la virgola (<code>%.1f</code>).' };
const CHECKS = [
 { q: 'Una delle due chiamate è sbagliata: il compilatore la rifiuta. <b>Clicca quella riga.</b>', a: ['c5'],
   why: { c6: '<code>&amp;luca</code> è l\'indirizzo di luca: proprio quello che vuole il parametro <code>struct atleta *a</code>.', c1: 'Questa non è una chiamata.', c2: 'Questa non è una chiamata.', c3: 'Questa non è una chiamata.', c4: 'Questa non è una chiamata.', c7: 'Questa chiama printf, e va bene.' },
   ex: 'Un altro esempio: se un modulo chiede l\'indirizzo di casa, non puoi rispondere con una foto della casa.',
   ok: 'Giusto: <code>calcola(luca)</code> passa una struttura, ma il parametro è un puntatore. Ci vuole <code>&amp;luca</code>.' },
 { q: '<b>Clicca la riga che scrive nella struttura di main.</b>', a: ['c4'],
   why: { c1: 'somma è una variabile di calcola, non un campo di luca.', c2: 'Il ciclo cambia k, una variabile di calcola.', c3: 'Questa <b>legge</b> i tempi di luca con la freccia, e scrive in somma, che è di calcola.', c5: 'Questa chiama, non scrive.', c6: 'Questa chiama, non scrive.', c7: 'Questa legge e stampa.' },
   ex: 'Un altro esempio: fai i conti su un foglio tuo, e poi scrivi solo il risultato sul modulo vero.',
   ok: 'Giusto: <code>a-&gt;media = somma / 3;</code> scrive nel campo media di luca, perché a punta a luca.' },
 { q: '<b>Clicca la riga che legge i campi della struttura attraverso il puntatore, senza cambiarli.</b>', a: ['c3'],
   why: { c4: 'Questa usa il puntatore per <b>scrivere</b>.', c1: 'Questa non usa il puntatore.', c2: 'Questa non usa il puntatore.', c5: 'Questa è in main.', c6: 'Questa è in main.', c7: 'Questa è in main, e usa il punto con luca.' },
   ex: 'Un altro esempio: leggi i voti sul registro e li sommi sulla calcolatrice: il registro non cambia.',
   ok: 'Giusto: <code>a-&gt;tempi[k]</code> legge il tempo k di luca. Con k = 0, 1, 2: 12 + 11 + 13 = 36, e la media è 12.0.' },
 { q: 'Ultima: se il parametro fosse <code>struct atleta a</code>, senza asterisco (e con il punto al posto della freccia), una riga non cambierebbe più luca. <b>Clicca quella riga.</b>', a: ['c4'],
   why: { c3: 'Questa legge soltanto: anche da una copia si leggono i tempi giusti.', c1: 'Questa non riguarda luca.', c2: 'Questa non riguarda luca.', c5: 'Questa riga è in main: diventerebbe proprio la chiamata giusta.', c6: 'Questa riga è in main.', c7: 'Questa stampa: stamperebbe 0.0.' },
   ex: 'Un altro esempio: compili la fotocopia del modulo e la butti. Sul modulo vero la casella resta vuota.',
   ok: 'Giusto: senza puntatore la media verrebbe scritta nella copia, e luca.media resterebbe 0.' }];

LI.traceMission('c-strutture', {
  id: 'm5', num: 5, nav: 'struct e funzioni', title: 'Strutture e funzioni',
  desc: 'Una struttura passata per valore viene copiata tutta; con l\'indirizzo la funzione la può cambiare, e si copiano solo 8 byte.',
  goals: String.raw`
  <li>Cosa succede quando passi una struttura a una funzione: arriva una <b>copia</b> di tutti i campi.</li>
  <li>Come la funzione può cambiare la struttura del chiamante: con un puntatore e la freccia <code>-&gt;</code>.</li>
  <li>Perché di solito una struttura si passa per indirizzo.</li>`,
  intro: String.raw`<p>Una struttura si passa a una funzione come ogni altra variabile: arriva una copia. <b>È come dare a qualcuno la fotocopia di tutto il modulo</b>: può scriverci sopra, ma il modulo vero non cambia. Se invece gli dai l'indirizzo, gli dici dov'è il modulo vero. Segui il programma con «Avanti», nei due avvii.</p>`,
  game: { star: 'h5-sfun', title: 'La fotocopia del modulo', howto: 'Premi «Avanti» fino alla fine, nei due avvii. Poi la verifica su un altro programma.' },
  trace: { code: CODE_V, runs: RUNS, wide: true, mem },
  check: {
    intro: '<p>Un altro programma: la media dei tempi di un atleta. <code>float</code> è il tipo per i numeri con la virgola. Clicca le righe con il bordo e leggi cosa fanno. Poi la verifica.</p>',
    svg: LI.codeTrace.pic(PROG, 'Il programma della verifica'), parts: PARTS, checks: CHECKS, what: WHAT,
    start: '<p style="margin:0">Comincia dalla riga 3.</p>',
    done: '<p><b>Sai passare una struttura a una funzione.</b> Sotto trovi la prova sulla macchina vera. Hai finito il percorso: il prossimo è «Programmi in più file».</p>' },
  prova: {
    intro: String.raw`<p>In laboratorio, nella cartella <code>/lab/11_structs</code>, c'è <code>1_structs.c</code>.</p>`,
    steps: String.raw`<li>Leggilo: una struttura per uno studente, tre studenti, e <code>calcola_media</code>. Perché la funzione riceve un puntatore?</li>
    <li>Prima di avviarlo, calcola a mano la media di Mario Rossi. Poi compila e prova: il numero stampato è proprio quello?</li>
    <li>In main metti tra commenti la riga <code>ottimo.media = 0;</code>. Cosa cambia nella media di Mario Rossi? Perché?</li>`,
    help: String.raw`Il puntatore serve perché la funzione deve scrivere nel campo <code>media</code> dello studente di main; e così non copia tutta la struttura. La media di Mario Rossi è 292 / 10 = 29.2, ma il programma stampa <code>29.200001</code>: un <code>float</code> non tiene tutti i numeri con la virgola in modo esatto, e %f ne mostra l'ultima cifra. Senza <code>ottimo.media = 0;</code> la media parte da un valore sporco, perché la funzione fa <code>i-&gt;media += …</code> sul valore che c'è già: il risultato è un numero sbagliato.` },
  cpp: String.raw`<p>In C++ la stessa funzione si scrive spesso con un riferimento: <code>void versa(conto &amp;c, int euro)</code>, con il punto dentro la funzione. E se la funzione deve solo leggere, <code>const conto &amp;c</code>: niente copia e niente modifiche. Vedi <a href="?progetto=cpp-base#m2">Dal C al C++, Missione 2</a>.</p>`,
  deep: String.raw`<h4>Dalla dispensa</h4>
   <blockquote>«il passaggio dei parametri in C avviene sempre per valore e questo può essere un problema in termini di prestazioni e spreco di risorse se la struct ha numerosi campi.»
    <cite>2cornot2c, <a href="https://github.com/TheBitPoets/2cornot2c#passaggio-di-strutture-a-funzioni">Passaggio di strutture a funzioni</a></cite></blockquote>
   <h4>Solo da leggere: const</h4>
   <p>Se la funzione deve solo leggere la struttura, si passa l'indirizzo con <code>const</code>: <code>void stampa(const struct conto *c)</code>. Niente copia, e il compilatore rifiuta <code>c-&gt;saldo = 0;</code> (<a href="?progetto=c-memoria#m3">Funzioni e memoria, Missione 3</a>).</p>
   <h4>Restituire una struttura</h4>
   <p>Una funzione può anche restituire una struttura con <code>return</code>: <code>struct punto medio(struct punto a, struct punto b)</code>. Il risultato viene copiato nella variabile del chiamante. Per strutture piccole, come un punto, va benissimo.</p>
   <h4>Per chi conosce il calcolo numerico</h4>
   <p>29.2 in binario ha infinite cifre, come 1/3 in decimale: un <code>float</code> ne tiene circa 7 significative, e l'ultima si arrotonda. Con <code>double</code> l'errore è molto più piccolo, ma c'è ancora. Per questo i numeri con la virgola non si confrontano mai con <code>==</code>.</p>`,
  remember: String.raw`
   <li>Una struttura passata per valore viene <b>copiata tutta</b>: la funzione lavora sulla copia.</li>
   <li>Per cambiarla: parametro <code>struct nome *p</code>, chiamata <code>f(&amp;v)</code>, nella funzione <code>p-&gt;campo</code>.</li>
   <li>Con l'indirizzo si copiano 8 byte, qualunque sia la grandezza della struttura.</li>
   <li>Solo da leggere: <code>const struct nome *p</code>.</li>`,
});
})(typeof window !== 'undefined' ? window : globalThis);
