/* Missione 2 di «Programmi in più file»: static davanti a una globale o a una funzione, internal linkage
   (dispensa: Linkage; Variabili globali con Internal Linkage; Classi di memorizzazione per le funzioni;
   laboratorio 3_global_internal.c).
   Metafora dichiarata, una sola: static è come il quaderno personale: due compagni hanno ognuno un quaderno
   «Matematica», con lo stesso nome, ma ognuno scrive nel suo.
   1. Un programma in due file da seguire con «Avanti» (main.c e luci.c hanno tutti e due static int conta);
      poi la verifica su cassa.c e negozio.c, cliccando le righe -> stella k2-static
   Poi la prova sulla macchina vera con /lab/1_variables/3_global_internal.c e 4_global_external_internal_a.c. */
(function (root) {
const LI = root.LI;
const C = s => LI.esc(s);
const { of } = LI.memBoxes;

/* ---- Il programma da seguire: due static int conta, due scatole ---- */
const CODE = [{ file: 'main.c' }, ...['#include <stdio.h>', 'static int conta = 100;', 'void accendi(void);', 'int main(void) {', '    accendi();', '    accendi();', '    printf("main: %d\\n", conta);', '    return 0;', '}'].map(C),
  { file: 'luci.c' }, ...['#include <stdio.h>', 'static int conta;', 'void accendi(void) {', '    conta++;', '    printf("luci: %d\\n", conta);', '}'].map(C)];
// Due scatole con lo stesso nome: nel disegno si distinguono con il nome del file.
const M = [{ a: '0x4010', n: 'conta (main.c)' }], L = [{ a: '0x4018', n: 'conta (luci.c)' }];
const mem = (v, hi) => LI.memBoxes.zones([
  { t: 'Globali di main.c', cells: of(M, v, hi) }, { t: 'Globali di luci.c', cells: of(L, v, hi) }], 'La memoria: le globali dei due file');
const steps = LI.codeTrace.record((s, v, print) => {
  const m = 'conta (main.c)', l = 'conta (luci.c)';
  v[m] = 100; v[l] = 0;
  s(2, 'Quando il programma parte ci sono <b>due</b> scatole che si chiamano <code>conta</code>. Questa è di main.c e vale 100. Con <code>static</code> davanti, il suo nome si usa <b>solo in main.c</b>.', m);
  s(12, 'Anche luci.c ha la sua <code>static int conta;</code>: un\'altra scatola, che parte da 0. Si usa solo in luci.c. Il linker non si confonde: i due nomi non escono dal loro file.', l);
  s(5, '<code>accendi();</code> chiama la funzione di luci.c.');
  [1, 2].forEach(n => {
    if (n === 2) s(6, 'Di nuovo accendi.');
    v[l] = n; s(14, `<code>conta++</code> in luci.c: cambia la conta di <b>luci.c</b>, che diventa ${n}. Quella di main.c resta 100.`, l);
    print(`luci: ${n}\n`); s(15, `Stampa <code>luci: ${n}</code>.`);
  });
  print('main: 100\n'); s(7, 'main stampa la <b>sua</b> conta: <code>main: 100</code>. Stesso nome, due scatole diverse.', m);
});

/* ---- La verifica: cassa.c e negozio.c ---- */
const PROG = [{ file: 'cassa.c' }, ['c1', 'static int totale = 0;'], ['c2', 'static void azzera(void) {'], '    totale = 0;', '}', ['c5', 'void incassa(int euro) {'], '    totale = totale + euro;', '}',
  ['c8', 'int totale_cassa(void) {'], ['c9', '    return totale;'], '}', { file: 'negozio.c' }, '#include <stdio.h>', 'void incassa(int euro);', 'int totale_cassa(void);', 'int main(void) {', '    incassa(12);', ['n6', '    printf("%d euro\\n", totale_cassa());'], '}'];
const PARTS = { c1: { name: 'cassa.c, riga 1' }, c2: { name: 'cassa.c, riga 2' }, c5: { name: 'cassa.c, riga 5' }, c8: { name: 'cassa.c, riga 8' }, c9: { name: 'cassa.c, riga 9' }, n6: { name: 'negozio.c, riga 6' } };
const WHAT = {
 c1: 'Crea la globale <code>totale</code>. Con <code>static</code>: il nome si usa solo in cassa.c.',
 c2: 'Comincia la funzione <code>azzera</code>, con <code>static</code> davanti: si chiama solo da cassa.c.',
 c5: 'Comincia la funzione <code>incassa</code>, senza static: la chiamano anche gli altri file.',
 c8: 'Comincia la funzione <code>totale_cassa</code>, senza static.', c9: 'Restituisce il valore di <code>totale</code>.',
 n6: 'Chiama <code>totale_cassa</code> e stampa quello che restituisce.' };
const CHECKS = [
 { q: 'In negozio.c qualcuno scrive <code>extern int totale;</code> e poi <code>totale = 0;</code>. Il linker scrive: <code>undefined reference to `totale\'</code>, cioè «totale non c\'è». <b>Clicca la riga che lo impedisce.</b>', a: ['c1'],
   why: { c2: 'Questa riguarda la funzione azzera, non la variabile.', c5: 'Questa è una funzione senza static: non impedisce niente.', c8: 'Questa è una funzione che gli altri file possono chiamare.', c9: 'Questa legge totale dentro cassa.c: è permesso.', n6: 'Questa chiama una funzione permessa.' },
   ex: 'Un altro esempio: un tuo compagno cerca il tuo quaderno nel suo zaino. Non lo trova: è nel tuo.',
   ok: 'Giusto: <code>static int totale</code> tiene il nome dentro cassa.c. Per il linker, fuori da cassa.c, totale non esiste.' },
 { q: '<b>Clicca la funzione che si può chiamare solo dentro cassa.c.</b>', a: ['c2'],
   why: { c1: 'Questa è una variabile, non una funzione.', c5: 'incassa non ha static: negozio.c la chiama alla riga 5.', c8: 'totale_cassa non ha static: negozio.c la chiama alla riga 6.', c9: 'Questa è una riga dentro totale_cassa.', n6: 'Questa è in negozio.c.' },
   ex: 'Un altro esempio: in una squadra c\'è lo schema «solo per noi». Gli altri ne vedono il risultato, ma non lo possono usare.',
   ok: 'Giusto: <code>static void azzera</code>. Anche una funzione con static resta nel suo file.' },
 { q: 'negozio.c vuole sapere quanto c\'è in cassa, senza poter cambiare <code>totale</code>. <b>Clicca la riga che glielo permette.</b>', a: ['c8'],
   why: { c1: 'Questa nasconde totale: è il motivo per cui serve un\'altra strada.', c2: 'Questa funzione ha static: da negozio.c non si chiama. E poi azzera, non legge.', c5: 'incassa cambia totale: è il contrario di solo sapere.', c9: 'Questa è una riga dentro la funzione: la strada è la funzione intera, che comincia sopra.', n6: 'Questa usa la strada: la strada è la funzione che chiama.' },
   ex: 'Un altro esempio: il tuo compagno non apre il tuo quaderno; ti chiede «quanto ti è venuto?» e tu glielo dici.',
   ok: 'Giusto: <code>totale_cassa</code>, senza static, restituisce il valore. Gli altri file leggono il totale, ma non lo toccano.' },
 { q: 'Ultima: nello stesso programma c\'è anche magazzino.c, con <code>static int totale = 50;</code>. Il linker non si lamenta. <b>Clicca la riga che legge il totale di cassa.c, e non quello di magazzino.c.</b>', a: ['c9'],
   why: { c1: 'Questa crea il totale di cassa.c, non lo legge.', c2: 'Questa comincia azzera.', c5: 'Questa comincia incassa.', c8: 'Questa comincia la funzione: la riga che legge è dentro.', n6: 'negozio.c non usa il nome totale: chiama una funzione.' },
   ex: 'Un altro esempio: due classi hanno ognuna il suo registro. Il professore della 3B scrive nel registro della 3B, non in quello della 3A.',
   ok: 'Giusto: <code>return totale;</code> è in cassa.c, quindi legge la scatola di cassa.c. Il totale di magazzino.c è un\'altra scatola. Il programma stampa <code>12 euro</code>.' }];

LI.traceMission('c-moduli', {
  id: 'm2', num: 2, nav: 'static', title: 'static: solo in questo file',
  desc: 'Con static davanti, una globale o una funzione resta nel suo file: gli altri file non la vedono, e possono usare lo stesso nome.',
  goals: String.raw`
  <li>Cosa fa <code>static</code> davanti a una globale o a una funzione.</li>
  <li>Perché due file possono avere due globali con lo stesso nome.</li>
  <li>Come un file fa leggere un suo dato agli altri, senza farlo cambiare.</li>`,
  intro: String.raw`<p>Con <code>static</code> davanti, una globale (o una funzione) si usa <b>solo nel suo file</b>: il suo linkage è <b>internal</b>. Esiste sempre per tutto il programma, come ogni globale; cambia solo chi la può usare. Non confonderla con <code>static</code> dentro una funzione (<a href="?progetto=c-memoria#m5">Funzioni e memoria, Missione 5</a>): stessa parola, effetto diverso.</p>
  <p><b>È come il quaderno personale: due compagni hanno ognuno un quaderno «Matematica».</b> Stesso nome, ma ognuno scrive nel suo. Segui il programma con «Avanti».</p>`,
  game: { star: 'k2-static', title: 'Due scatole con lo stesso nome', howto: 'Premi «Avanti» fino alla fine. Poi la verifica su un altro programma.' },
  trace: { code: CODE, runs: [{ label: 'Avvio', steps }], mem },
  check: {
    intro: '<p>Un altro programma, in due file: la cassa di un negozio. Clicca le righe con il bordo e leggi cosa fanno. Poi la verifica.</p>',
    svg: LI.codeTrace.pic(PROG, 'Il programma della verifica, in due file'), parts: PARTS, checks: CHECKS, what: WHAT,
    start: '<p style="margin:0">Comincia da cassa.c, riga 1.</p>',
    done: '<p><b>Sai tenere un nome dentro il suo file.</b> Sotto trovi la prova sulla macchina vera.</p>' },
  prova: {
    intro: String.raw`<p>In laboratorio, nella cartella <code>/lab/1_variables</code>.</p>`,
    steps: String.raw`<li>Leggi <code>3_global_internal.c</code>: quale variabile ha <code>static</code>? Prevedi i tre numeri che stampa, poi compila e prova.</li>
    <li>Torna al programma in due file della <a href="#m1">Missione 1</a>. In <code>_a.c</code> metti <code>static</code> davanti a <code>int count;</code> e compila i due file insieme. Chi si lamenta, il compilatore o il linker? Perché?</li>
    <li>Togli <code>static</code> e ricompila: torna tutto a posto?</li>`,
    help: String.raw`<code>3_global_internal.c</code> stampa 0, 1, 2: <code>global_internal</code> parte da 0 e la aumentano one e two. Con <code>static int count;</code> si lamenta il <b>linker</b>: <code>undefined reference to &#96;count'</code>, perché <code>_b.c</code> la annuncia con extern, ma nessun file la fa vedere fuori. Il compilatore invece è contento: compila ogni file da solo, e a <code>_b.c</code> basta l'annuncio.` },
  cpp: String.raw`<p>In C++ <code>static</code> fuori dalle funzioni fa la stessa cosa. Due differenze: una globale <code>const</code> è già solo del suo file, anche senza static; e al posto di static si usa spesso un <code>namespace</code> senza nome: <code>namespace { int conta; }</code>. Vedi <a href="?progetto=cpp-base#home">Dal C al C++</a>.</p>`,
  deep: String.raw`<h4>Dalla dispensa</h4>
   <blockquote>«è buona norma, soprattutto se il tuo programma è di grandi dimensioni in termini di file, dichiarare static le variabili globali che servono solo all'interno del file corrente.»
    <cite>2cornot2c, <a href="https://github.com/TheBitPoets/2cornot2c#linkage">Linkage</a></cite></blockquote>
   <h4>Due static, due significati</h4>
   <p>Dentro una funzione, <code>static</code> cambia il <b>tempo di vita</b>: la variabile resta tra una chiamata e l'altra. Fuori dalle funzioni il tempo di vita è già tutto il programma: <code>static</code> cambia <b>chi la vede</b>. Nella tabella della dispensa sono due colonne diverse: <i>storage duration</i> e <i>linkage</i>.</p>
   <h4>Senza static, con lo stesso nome</h4>
   <p>Se main.c e luci.c avessero tutti e due <code>int conta;</code>, senza static, il linker troverebbe due definizioni dello stesso nome: errore <i>multiple definition</i> (<a href="#m3">Missione 3</a>).</p>
   <h4>Per chi conosce la programmazione a oggetti</h4>
   <p>Un file con i suoi dati static e le sue funzioni pubbliche è come una classe con i campi privati e i metodi pubblici: da fuori si passa solo dalle funzioni, come <code>totale_cassa</code>. La dispensa lo chiama <i>information hiding</i>, nascondere le informazioni.</p>`,
  remember: String.raw`
   <li><code>static</code> davanti a una globale o a una funzione: il nome resta <b>nel suo file</b> (internal linkage).</li>
   <li>Due file possono avere due <code>static</code> con lo stesso nome: sono due scatole diverse.</li>
   <li>Per far leggere un dato static agli altri file: una funzione senza static che lo restituisce.</li>
   <li>Una globale che serve solo al suo file: mettila <code>static</code>.</li>`,
});
})(typeof window !== 'undefined' ? window : globalThis);
