/* Missione 5 di «Programmi in più file»: cercare un errore con GDB in un programma di due file (dispensa:
   Introduzione al debugging con GDB; laboratori /lab/1_variables/4_global_external_internal_a.c e _b.c).
   Metafora dichiarata, una sola: cercare un errore è come fare l'investigatore: sai cosa doveva succedere,
   controlli gli indizi (print) nei punti giusti, e trovi il primo che non torna.
   1. Un GDB finto (LI.gdbSim) su main.c e giri.c, con un errore: il programma stampa 42 invece di 117. I compiti:
      run senza breakpoint, break nella funzione dell'altro file, print alle fermate, next fino alla riga sbagliata;
      poi la verifica su un altro programma con un errore (meteo.c e misure.c), cliccando le righe -> stella k5-bug
   Poi la prova sulla macchina vera con i laboratori. */
(function (root) {
const LI = root.LI;

/* ---- Il programma per GDB, con l'errore alla riga 5 di giri.c ---- */
const M = 'main.c', G = 'giri.c';
const PROG = {
  name: 'giri', build: 'gcc -g -o giri main.c giri.c',
  files: {
    [M]: ['#include <stdio.h>', 'int aggiungi_giro(int secondi);', 'int main(void) {', '    int t = 0;', '    t = aggiungi_giro(40);', '    t = aggiungi_giro(35);', '    t = aggiungi_giro(42);', '    printf("tempo totale: %d\\n", t);', '    return 0;', '}'],
    [G]: ['static int giri = 0;', 'int aggiungi_giro(int secondi) {', '    static int totale = 0;', '    giri++;', '    totale = secondi;', '    return totale;', '}'] },
  // Le righe 1 e 3 di giri.c non si eseguono: i valori delle static li mette il programma quando parte.
  funcs: { main: [M, 4], aggiungi_giro: [G, 4] },
  globals: { giri: 0 },
  states: LI.gdbSim.record((at, v, print) => {
    v.giri = 0; v.t = null; at(M, 4);
    v.t = 0; at(M, 5);
    let tot = 0;
    [[5, 40], [6, 35], [7, 42]].forEach(([ln, sec]) => {
      const w = `aggiungi_giro (secondi=${sec})`, t = v.t;
      v.t = undefined; v.secondi = sec; v.totale = tot; at(G, 4, w, 1);
      v.giri++; at(G, 5, w, 1);
      v.totale = tot = sec; at(G, 6, w, 1);
      at(G, 7, w, 1);
      v.secondi = undefined; v.totale = undefined; v.t = t; at(M, ln);
      v.t = sec; at(M, ln + 1);
    });
    print('tempo totale: 42\n'); at(M, 9);
  }),
};
const inG = ev => ev.st && !ev.st.end && ev.st.f === G;
const TASKS = [
 { text: 'Fai partire il programma senza breakpoint e leggi cosa stampa. Doveva stampare 117: 40 + 35 + 42.', hint: 'run   (se hai già messo un breakpoint, prima premi «Ricomincia»)', check: ev => ev.cmd === 'run' && ev.st && ev.st.end },
 { text: 'Metti un breakpoint dentro <code>aggiungi_giro</code>, che è in un altro file, giri.c.', hint: 'break aggiungi_giro   (oppure break giri.c:4)', check: (ev, S) => ev.cmd === 'break' && S.bps.some(b => b.f === G) },
 { text: 'Fai ripartire il programma da capo.', hint: 'run', check: ev => ev.cmd === 'run' && inG(ev) },
 { text: 'Prima fermata: guarda <code>secondi</code> e <code>totale</code>. Prima del primo giro, totale deve valere 0.', hint: 'print secondi, poi print totale', check: ev => ev.cmd === 'print' && ev.name === 'totale' && inG(ev) && ev.st.v.secondi === 40 },
 { text: 'Vai alla fermata dopo, la seconda chiamata, e guarda di nuovo <code>totale</code>. Dopo un giro di 40 secondi, deve valere 40.', hint: 'continue, poi print totale', check: ev => ev.cmd === 'print' && ev.name === 'totale' && inG(ev) && ev.st.v.secondi === 35 },
 { text: 'Esegui le righe una alla volta, fino a dopo la riga 5. Poi guarda <code>totale</code>: dopo due giri, 40 + 35, deve valere 75. È così?', hint: 'next, next, poi print totale', check: ev => ev.cmd === 'print' && ev.name === 'totale' && inG(ev) && ev.st.ln === 6 && ev.st.v.secondi === 35 },
 { text: 'Hai trovato la riga che non fa quello che deve. Esci da GDB.', hint: 'quit', check: ev => ev.cmd === 'quit' }];

/* ---- La verifica: un altro programma con un errore, meteo.c e misure.c ---- */
const PIC = [{ file: 'meteo.c' }, '#include <stdio.h>', 'void registra(int t);', 'int media(void);', 'int main(void) {', ['m5', '    registra(10);'], '    registra(20);', '    registra(30);', ['m8', '    printf("media: %d\\n", media());'], '}',
  { file: 'misure.c' }, 'static int conta = 0;', 'static int somma = 0;', ['s3', 'void registra(int t) {'], ['s4', '    conta = 1;'], ['s5', '    somma = somma + t;'], '}', ['s7', 'int media(void) {'], ['s8', '    return somma / conta;'], '}'];
const PARTS = { m5: { name: 'meteo.c, riga 5' }, m8: { name: 'meteo.c, riga 8' }, s3: { name: 'misure.c, riga 3' }, s4: { name: 'misure.c, riga 4' }, s5: { name: 'misure.c, riga 5' }, s7: { name: 'misure.c, riga 7' }, s8: { name: 'misure.c, riga 8' } };
const WHAT = {
 m5: 'Chiama <code>registra</code> con 10. Le due righe sotto, con 20 e con 30.', m8: 'Stampa la media.',
 s3: 'Comincia <code>registra</code>: riceve una temperatura, <code>t</code>.', s4: '<code>conta</code> diventa 1.', s5: 'Aggiunge t a <code>somma</code>.',
 s7: 'Comincia <code>media</code>.', s8: 'Restituisce somma diviso conta.' };
const CHECKS = [
 { q: 'Il programma stampa <code>media: 60</code>, ma 10, 20 e 30 hanno media 20. Vuoi fermarti ogni volta che arriva una temperatura, e scrivi <code>break registra</code>. <b>Clicca la riga dove si ferma GDB.</b>', a: ['s4'],
   why: { s3: '<code>break registra</code> si ferma alla prima riga <b>dentro</b> la funzione, non su quella con il nome.', m5: 'Questa è la chiamata, in main: GDB si ferma dentro registra.', m8: 'Questa è in main.', s5: 'Questa è la seconda riga dentro registra: GDB si ferma alla prima.', s7: 'Questa è un\'altra funzione.', s8: 'Questa è dentro media.' },
   ex: 'Un altro esempio: «aspettami in biblioteca» vuol dire dentro, non sulla porta.',
   ok: 'Giusto: GDB si ferma alla riga 4 di misure.c, la prima dentro registra, prima di eseguirla.' },
 { q: 'Alla terza fermata scrivi <code>print conta</code> e <code>print somma</code>. GDB scrive <code>$1 = 1</code> e <code>$2 = 30</code>. Dopo due temperature, conta doveva valere 2. <b>Clicca la riga sbagliata.</b>', a: ['s4'],
   why: { s5: 'somma vale 30, cioè 10 + 20: è giusta.', s3: 'Questa comincia la funzione.', s7: 'Questa comincia media, che non è ancora stata chiamata.', s8: 'La divisione è giusta: sbagliato è il numero per cui divide.', m5: 'Le chiamate sono giuste: arrivano 10, 20 e 30.', m8: 'Questa stampa quello che riceve.' },
   ex: 'Un altro esempio: il contagiri della bici segna sempre 1, anche dopo tre giri: è rotto il contagiri, non le ruote.',
   ok: 'Giusto: <code>conta = 1;</code> rimette conta a 1 ogni volta. Ci va <code>conta++;</code>: così conta arriva a 3, e la media è 60 / 3 = 20.' },
 { q: 'Hai corretto. Ora vuoi controllare il calcolo finale: somma e conta un attimo prima della divisione. <b>Clicca la riga dove metti il breakpoint.</b>', a: ['s8'],
   why: { s7: 'Questa riga ha solo il nome della funzione: il breakpoint va alla prima riga dentro. Clicca quella.', m8: 'Qui media non è ancora partita: ti fermeresti prima, e poi dovresti entrarci.', s3: 'Qui sei in registra: la divisione viene alla fine, in media.', s4: 'Qui sei in registra: la divisione viene alla fine, in media.', s5: 'Qui sei in registra: la divisione viene alla fine, in media.', m5: 'Questa è la prima chiamata: la divisione viene alla fine.' },
   ex: 'Un altro esempio: per controllare il conto al ristorante guardi lo scontrino prima di pagare, non quando ordini.',
   ok: 'Giusto: <code>break misure.c:8</code>. GDB si ferma prima della divisione: <code>print somma</code> e <code>print conta</code> scrivono 60 e 3.' }];

LI.traceMission('c-moduli', {
  id: 'm5', num: 5, nav: 'Caccia all\'errore', title: 'Caccia all\'errore in più file',
  desc: 'Un programma in due file stampa un numero sbagliato. Con GDB ti fermi nella funzione dell\'altro file, guardi i valori e trovi la riga sbagliata.',
  goals: String.raw`
  <li>Un metodo per trovare un errore: cosa doveva succedere, dove guardare, cosa confrontare.</li>
  <li>Mettere un breakpoint in una funzione di un <b>altro file</b>.</li>
  <li>Trovare la prima riga dove un valore diventa sbagliato.</li>`,
  intro: String.raw`<p>Il programma qui sotto somma i tempi di tre giri di pista, in secondi. Ha un errore: stampa un numero sbagliato. Lo cerchi con GDB (<a href="#m4">Missione 4</a>).</p>
  <p><b>È come fare l'investigatore</b>: sai cosa doveva succedere, controlli gli indizi nei punti giusti, e cerchi il primo che non torna.</p>
  <div class="card"><h3 style="margin-top:0">Il metodo</h3>
   <ol><li>Fai partire il programma: cosa stampa? Cosa doveva stampare?</li>
    <li>Metti un breakpoint dove i valori cambiano. Si può fare anche in un altro file: <code>break aggiungi_giro</code>, con il nome della funzione, oppure <code>break giri.c:4</code>, con il file e la riga.</li>
    <li>A ogni fermata: prima pensa quanto deve valere una variabile, poi guardala con <code>print</code>.</li>
    <li>La prima riga dopo la quale il valore è sbagliato è la riga con l'errore.</li></ol></div>`,
  game: { star: 'k5-bug', title: 'Il tempo sbagliato', howto: 'Scrivi i comandi nel terminale e premi Invio. Fai tutti i compiti. Poi la verifica su un altro programma.' },
  gdb: { prog: PROG, tasks: TASKS, start: 'GDB ha caricato <code>giri</code>, compilato con <code>-g</code> dai due file. Il programma non è ancora partito.' },
  check: {
    intro: '<p>Un altro programma con un errore, in due file: la media di tre temperature. Clicca le righe con il bordo e leggi cosa fanno. Poi la verifica.</p>',
    svg: LI.codeTrace.pic(PIC, 'Il programma della verifica, in due file'), parts: PARTS, checks: CHECKS, what: WHAT,
    start: '<p style="margin:0">Comincia da meteo.c, riga 5.</p>',
    done: '<p><b>Sai cercare un errore con il debugger.</b> Sotto trovi la prova sulla macchina vera. Hai finito il percorso.</p>' },
  after: String.raw`<div class="card"><h3 style="margin-top:0">L'errore dei giri</h3>
   <p>Era alla riga 5 di giri.c: <code>totale = secondi;</code> butta via il totale di prima. Ci va <code>totale = totale + secondi;</code>: con questa riga, il programma stampa <code>tempo totale: 117</code>.</p></div>`,
  prova: {
    intro: String.raw`<p>In laboratorio, il programma in due file di <code>/lab/1_variables</code> (<a href="#m1">Missione 1</a>). Qui non ci sono errori: lo usi per guardare i valori dentro <code>accumulate</code>, che è nel secondo file.</p>`,
    steps: String.raw`<li>Compila i due file con le informazioni per il debugger, e apri il programma con GDB.</li>
    <li>Metti un breakpoint dentro <code>accumulate</code>, fai partire il programma e scrivi un numero quando te lo chiede.</li>
    <li>A ogni fermata, prima prevedi e poi guarda <code>number</code>, <code>count</code> e <code>subtotal</code>. Vai avanti con un altro numero; per finire scrivi 0, poi esci.</li>`,
    help: String.raw`<code>gcc -g -o bin/4_global_external_internal 4_global_external_internal_a.c 4_global_external_internal_b.c</code>, poi <code>gdb bin/4_global_external_internal</code>. In GDB: <code>break accumulate</code>, <code>run</code>, scrivi 3 e Invio. Alla fermata: <code>print number</code> (3), <code>print count</code> (1), <code>print subtotal</code> (0). subtotal vale 0 e non un numero a caso: è <code>static</code>, e una static parte da 0. Poi <code>continue</code>, scrivi 5: subtotal vale 3. Per finire <code>continue</code>, 0, e <code>quit</code>.` },
  deep: String.raw`<h4>Dalla dispensa</h4>
   <blockquote>«Un debugger ci permette invece di interrompere temporaneamente l'esecuzione in un punto scelto e osservare lo stato del programma»
    <cite>2cornot2c, <a href="https://github.com/TheBitPoets/2cornot2c#introduzione-al-debugging-con-gdb">Introduzione al debugging con GDB</a></cite></blockquote>
   <h4>Di nuovo la riga della chiamata</h4>
   <p>Se dentro aggiungi_giro vai avanti con <code>next</code> fino alla fine, GDB torna a main e ti mostra <b>di nuovo</b> la riga della chiamata, per esempio <code>t = aggiungi_giro(40);</code>. Non è tornato indietro: quella riga deve ancora finire, cioè mettere il risultato in t.</p>
   <h4>Le static e GDB</h4>
   <p><code>static int totale = 0;</code> dentro la funzione non è una riga da eseguire: il valore 0 lo mette il programma quando parte. Per questo GDB non si ferma mai lì, e <code>break aggiungi_giro</code> si ferma alla riga 4.</p>
   <h4>Per chi conosce il metodo sperimentale</h4>
   <p>Cercare un errore è come fare una misura: fai un'ipotesi («qui totale deve valere 40»), misuri con <code>print</code>, confronti. Come quando cerchi un guasto in un circuito, punto per punto: il primo punto dove la misura non torna dice dove guardare.</p>`,
  remember: String.raw`
   <li>Prima di tutto: cosa stampa il programma, e cosa doveva stampare.</li>
   <li><code>break nome_funzione</code> o <code>break file.c:riga</code>: funziona anche in un altro file.</li>
   <li>A ogni fermata prima prevedi il valore, poi guardalo con <code>print</code>.</li>
   <li>La prima riga dopo la quale un valore è sbagliato è dove sta l'errore.</li>`,
});
})(typeof window !== 'undefined' ? window : globalThis);
