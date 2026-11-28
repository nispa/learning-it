/* Missione 3 di «Programmi in più file»: errori del compilatore ed errori del linker; nel .h solo annunci
   (dispensa: Suddivisione in moduli di un programma; Variabili globali con External Linkage; laboratori
   /lab/1_variables/4_global_external_internal_a.c e _b.c, /lab/0_intro/5_variabili*).
   Metafora dichiarata, una sola: il linker è come chi abbina le domande alle risposte: ogni nome che un file cerca
   deve avere una risposta, e una sola.
   1. gcc da seguire con «Avanti», in quattro avvii: tutto a posto; un file in meno (undefined reference);
      una definizione nel .h (multiple definition); extern dimenticato (errore del compilatore).
      Il disegno mostra i file oggetto: cosa ha ognuno e cosa cerca. Poi la verifica su voti.h, voti.c,
      pagella.c e il comando, cliccando le righe -> stella k3-link
   Poi la prova sulla macchina vera, con i laboratori. */
(function (root) {
const LI = root.LI;
const C = s => LI.esc(s);

/* ---- Il programma da seguire: quello della Missione 1, con un header, in quattro versioni ---- */
const code = ({ def = true, ext = 'extern int punti;', cmd = 'partita.c tabellone.c' }) => [
  { file: 'partita.c' }, '#include "tabellone.h"', ...(def ? ['int punti;'] : []), 'int main(void) {', '    segna(2);', '    return 0;', '}',
  { file: 'tabellone.h' }, 'void segna(int quanti);', ...(ext ? [ext] : []),
  { file: 'tabellone.c' }, '#include "tabellone.h"', 'void segna(int quanti) {', '    punti = punti + quanti;', '}',
  { file: 'Il comando' }, `$ gcc -o partita ${cmd}`].map(l => typeof l === 'string' ? C(l) : l);
// La riga numero n (da 1) del file f, come posizione nell'elenco (le intestazioni dei file contano).
const at = (c, f, n) => c.findIndex(l => l && l.file === f) + n;
// record fotografa le variabili quando si annota il passo: qui la memoria cambia insieme al passo.
const rec = fn => LI.codeTrace.record((s, v, print) => fn((i, t, set = {}) => { Object.assign(v, set); s(i, t); }, print));

const sy = a => a.length ? a.map(x => `<span class="sym">${x}</span>`).join('') : '—';
const mem = v => `${v.objs ? `<div class="objs">${v.objs.map(o => `<div class="obj"><b>${o.n}</b><p>Ha: ${sy(o.ha)}</p><p>Cerca: ${sy(o.cerca)}</p></div>`).join('')}</div>` : '<p class="howto" style="margin:6px 0">Ancora nessun file oggetto.</p>'}${
  v.link ? `<div class="lk"><b>Il linker</b>${v.link.map(([n, da, ok]) => `<p><span class="sym">${n}</span> ${ok ? `<span class="y">✓</span> in ${da}` : `<span class="x">✗</span> ${da ? `in ${da}: due volte` : 'nessuno ce l\'ha'}`}</p>`).join('')}</div>` : ''}`;
const PO = { n: 'partita.o', ha: ['main', 'punti'], cerca: ['segna'] }, TO = { n: 'tabellone.o', ha: ['segna'], cerca: ['punti'] };
const CMD = c => c.length - 1;
const start = (s, c) => {
  s(at(c, 'partita.c', 1), 'gcc compila partita.c, da solo. Il preprocessore copia dentro tabellone.h: così il compilatore conosce <code>segna</code>.');
};

const A = code({}), runA = rec(s => {
  s(CMD(A), 'Il comando dà a gcc due file <code>.c</code>. gcc fa due lavori: prima <b>compila</b> ogni file da solo, poi il <b>linker</b> unisce i pezzi (<a href="?progetto=c-base#m4">C-Quest, Missione 4</a>).');
  start(s, A);
  s(at(A, 'partita.c', 4), 'Nasce il file oggetto <b>partita.o</b>. <b>Ha</b> (definiti qui): main e punti. <b>Cerca</b> (usato qui, definito altrove): segna. Al compilatore il prototipo basta: il codice di segna lo troverà il linker.', { objs: [PO] });
  s(at(A, 'tabellone.c', 1), 'gcc compila tabellone.c, da solo. Anche lui copia tabellone.h: conosce <code>punti</code> grazie a <code>extern</code>.');
  s(at(A, 'tabellone.c', 3), 'Nasce <b>tabellone.o</b>. Ha: segna. Cerca: punti, che usa ma non definisce.', { objs: [PO, TO] });
  s(CMD(A), 'Il <b>linker</b> prende i due file oggetto. Per ogni nome cercato trova chi lo ha: segna è in tabellone.o, punti in partita.o. Tutto trovato, una volta sola: nasce il programma <code>partita</code>. gcc non scrive niente: è andato tutto bene.',
    { link: [['segna', 'tabellone.o', 1], ['punti', 'partita.o', 1]] });
});

const B = code({ cmd: 'partita.c' }), runB = rec((s, print) => {
  s(CMD(B), 'Questa volta nel comando c\'è <b>un file solo</b>: partita.c.');
  start(s, B);
  s(at(B, 'partita.c', 4), 'Nasce partita.o, come prima: ha main e punti, cerca segna. Il compilatore è contento: il prototipo c\'era.', { objs: [PO] });
  print(`/usr/bin/ld: /tmp/ccm1Xa2b.o: in function \`main':\npartita.c:(.text+0xe): undefined reference to \`segna'\ncollect2: error: ld returned 1 exit status\n`);
  s(CMD(B), 'Il linker cerca segna: nessun file oggetto ce l\'ha. Errore del <b>linker</b>: <i>undefined reference</i>, «riferimento non definito». Il programma non nasce. Mancava il codice di segna, perché tabellone.c non era nel comando.',
    { link: [['segna', null, 0]] });
});

const D = code({ def: false, ext: 'int punti;' }), runD = rec((s, print) => {
  s(at(D, 'tabellone.h', 2), 'Questa volta nel file .h c\'è <code>int punti;</code>, senza extern: non è un annuncio, è una <b>definizione</b>. E partita.c non definisce più punti.');
  start(s, D);
  s(at(D, 'partita.c', 1), 'Nasce partita.o. Con il .h è arrivato anche <code>int punti;</code>: partita.o <b>ha</b> punti.', { objs: [PO] });
  s(at(D, 'tabellone.c', 1), 'gcc compila tabellone.c: anche lui copia il .h, e anche <code>int punti;</code>.');
  s(at(D, 'tabellone.c', 3), 'Nasce tabellone.o: ha segna, e <b>anche punti</b>.', { objs: [PO, { n: 'tabellone.o', ha: ['segna', 'punti'], cerca: [] }] });
  print(`/usr/bin/ld: /tmp/ccQ2w7Zd.o:(.bss+0x0): multiple definition of \`punti'; /tmp/ccm1Xa2b.o:(.bss+0x0): first defined here\ncollect2: error: ld returned 1 exit status\n`);
  s(CMD(D), 'Il linker trova punti in <b>due</b> file oggetto: due scatole con lo stesso nome. Errore <i>multiple definition</i>, «definizione doppia». La regola: nel .h solo annunci (prototipi ed extern), le definizioni nei .c, una volta sola.',
    { link: [['segna', 'tabellone.o', 1], ['punti', 'partita.o e tabellone.o', 0]] });
});

const E = code({ ext: '' }), runE = rec((s, print) => {
  s(at(E, 'tabellone.h', 1), 'Questa volta nel .h c\'è solo il prototipo: manca <code>extern int punti;</code>.');
  start(s, E);
  s(at(E, 'partita.c', 2), 'partita.c si compila: punti è definita proprio qui. Nasce partita.o.', { objs: [PO] });
  print(`tabellone.c: In function 'segna':\ntabellone.c:3:5: error: 'punti' undeclared (first use in this function)\n`);
  s(at(E, 'tabellone.c', 3), 'gcc compila tabellone.c, da solo: alla riga 3 c\'è punti, ma in questo file nessuno l\'ha annunciata. Errore del <b>compilatore</b>, con il nome del file e la riga: <code>tabellone.c:3</code>. tabellone.o non nasce, e il linker non parte nemmeno.');
});

const RUNS = [{ label: 'Tutto a posto', steps: runA, code: A }, { label: 'Un file in meno', steps: runB, code: B },
  { label: 'Una definizione nel .h', steps: runD, code: D }, { label: 'Manca extern', steps: runE, code: E }];

/* ---- La verifica: voti.h, voti.c, pagella.c e il comando ---- */
const PROG = [{ file: 'voti.h' }, ['h1', 'int media(int a, int b);'], ['h2', 'int massimo = 10;'], { file: 'voti.c' }, ['v1', '#include "voti.h"'], ['v2', 'int media(int a, int b) {'], '    return (a + b) / 2;', '}',
  { file: 'pagella.c' }, '#include <stdio.h>', ['p2', '#include "voti.h"'], 'int main(void) {', ['p4', '    printf("%d su %d\\n", media(7, 9), massimo);'], '    return 0;', '}', { file: 'Il comando' }, ['t1', '$ gcc -o pagella pagella.c voti.c']];
const PARTS = { h1: { name: 'voti.h, riga 1' }, h2: { name: 'voti.h, riga 2' }, v1: { name: 'voti.c, riga 1' }, v2: { name: 'voti.c, riga 2' }, p2: { name: 'pagella.c, riga 2' }, p4: { name: 'pagella.c, riga 4' }, t1: { name: 'il comando' } };
const WHAT = {
 h1: 'Il prototipo di <code>media</code>: un annuncio.', h2: 'Crea la globale <code>massimo</code> con il valore 10.',
 v1: 'voti.c include il suo header: così il compilatore controlla che prototipo e definizione siano uguali.', v2: 'Comincia la definizione di <code>media</code>: il suo codice vero.',
 p2: 'pagella.c include voti.h, perché usa media e massimo.', p4: 'Stampa la media di 7 e 9, e massimo: <code>8 su 10</code>.',
 t1: 'Compila pagella.c e voti.c, poi il linker li unisce nel programma <code>pagella</code>.' };
const CHECKS = [
 { q: 'gcc scrive: <code>multiple definition of `massimo\'</code>. <b>Clicca la riga da cambiare.</b>', a: ['h2'],
   why: { h1: 'Un prototipo si può copiare in tanti file: annuncia, non crea.', v1: 'Includere il .h nel suo .c è giusto.', v2: 'Questa è la definizione di media: c\'è una volta sola, in voti.c.', p2: 'pagella.c deve includere voti.h: usa media e massimo.', p4: 'Questa usa massimo, non lo crea.', t1: 'Il comando è giusto: ci sono tutti e due i file .c.' },
   ex: 'Un altro esempio: se due moduli d\'iscrizione dicono tutti e due «crea la squadra Rossi», alla fine ci sono due squadre con lo stesso nome, e nessuno sa a quale andare.',
   ok: 'Giusto: <code>int massimo = 10;</code> è una definizione, e il .h finisce in due file .c. Nel .h ci va l\'annuncio, <code>extern int massimo;</code>.' },
 { q: 'Hai cambiato quella riga in <code>extern int massimo;</code>. Ora il linker scrive <code>undefined reference to `massimo\'</code>: la definizione non c\'è più da nessuna parte. Va in un file .c, una volta sola, nel modulo dei voti. <b>Clicca la riga dopo la quale la scrivi.</b>', a: ['v1'],
   why: { h1: 'Nel .h solo annunci: una definizione qui torna all\'errore di prima.', h2: 'Questa ora è l\'annuncio, con extern: deve restare.', v2: 'Dopo questa riga sei dentro media: la variabile diventerebbe una locale.', p2: 'Funzionerebbe anche qui, ma massimo è un dato dei voti: va nel modulo dei voti, insieme a media.', p4: 'Questa è dentro main: diventerebbe una locale.', t1: 'Il comando non contiene codice C.' },
   ex: 'Un altro esempio: l\'elenco dei libri sta nel registro della biblioteca. Sulla bacheca della scuola c\'è solo scritto «i libri: chiedete in biblioteca».',
   ok: 'Giusto: in voti.c, dopo <code>#include "voti.h"</code>, scrivi <code>int massimo = 10;</code>. La definizione nel .c del modulo, l\'annuncio nel .h.' },
 { q: 'Un compagno compila con <code>gcc -o pagella pagella.c</code>, e il linker scrive <code>undefined reference to `media\'</code>. <b>Clicca la riga che mostra cosa gli manca.</b>', a: ['t1'],
   why: { h1: 'Il prototipo c\'è, e al compilatore basta: infatti l\'errore è del linker.', h2: 'massimo non c\'entra: il messaggio parla di media.', v1: 'voti.c è giusto: il problema è che nel comando del compagno voti.c non c\'è.', v2: 'Il codice di media c\'è, in voti.c: ma se voti.c non è nel comando, al linker non arriva.', p2: 'pagella.c include il .h: il compilatore è contento.', p4: 'La chiamata è giusta: manca il codice della funzione, non la chiamata.' },
   ex: 'Un altro esempio: per montare un mobile servono tutti i pacchi. Se ne porti a casa uno solo, le istruzioni dicono «avvita la gamba», ma la gamba non c\'è.',
   ok: 'Giusto: nel comando ci vogliono tutti i file .c: <code>gcc -o pagella pagella.c voti.c</code>. Senza voti.c il codice di media non arriva al linker.' },
 { q: 'Se in pagella.c togli <code>#include "voti.h"</code>, l\'errore arriva prima: si lamenta il <b>compilatore</b>. <b>Clicca la riga dove trova i nomi che non conosce.</b>', a: ['p4'],
   why: { h1: 'Questa è in voti.h, che pagella.c non includerebbe più.', h2: 'Questa è in voti.h, che pagella.c non includerebbe più.', v1: 'voti.c si compila da solo, e include ancora voti.h: lì va tutto bene.', v2: 'Questa è in voti.c: lì va tutto bene.', p2: 'Questa è la riga che hai tolto.', t1: 'Il comando è giusto: l\'errore è dentro un file.' },
   ex: 'Un altro esempio: se in un testo trovi una parola che non conosci, ti fermi proprio lì, a quella riga.',
   ok: 'Giusto: alla riga 4 di pagella.c ci sono media e massimo, e senza il .h il compilatore non li conosce. Per massimo scrive un errore (<i>undeclared</i>), per media un avviso (<i>implicit declaration</i>).' }];

LI.traceMission('c-moduli', {
  id: 'm3', num: 3, nav: 'Linker', title: 'Gli errori del linker',
  desc: 'Errori del compilatore, file per file, ed errori del linker: undefined reference e multiple definition. Nel .h solo annunci.',
  goals: String.raw`
  <li>Distinguere un errore del <b>compilatore</b> da un errore del <b>linker</b>.</li>
  <li>Cosa vogliono dire <i>undefined reference</i> e <i>multiple definition</i>, e come si correggono.</li>
  <li>Cosa va in un file <code>.h</code> e cosa no.</li>`,
  intro: String.raw`<p>Ogni file <code>.c</code> diventa un <b>file oggetto</b> <code>.o</code>. Nel disegno, per ogni file oggetto: cosa <b>ha</b> (le variabili globali e le funzioni definite lì) e cosa <b>cerca</b> (quelle che usa, ma sono definite altrove). Poi il linker li unisce.</p>
  <p><b>Il linker è come chi abbina le domande alle risposte</b>: ogni nome che un file cerca deve avere una risposta, e una sola. Segui gcc con «Avanti», nei quattro avvii.</p>`,
  game: { star: 'k3-link', title: 'Chi ha, chi cerca', howto: 'Premi «Avanti» fino alla fine, nei quattro avvii. Poi la verifica su un altro programma.' },
  trace: { code: A, runs: RUNS, mem, memLabel: 'I file oggetto', outLabel: 'gcc scrive:' },
  check: {
    intro: '<p>Un altro programma, in tre file più il comando: la media di due voti. Clicca le righe con il bordo e leggi cosa fanno. Poi la verifica: ogni domanda è un messaggio di gcc.</p>',
    svg: LI.codeTrace.pic(PROG, 'Il programma della verifica: voti.h, voti.c, pagella.c e il comando'), parts: PARTS, checks: CHECKS, what: WHAT,
    start: '<p style="margin:0">Comincia da voti.h, riga 1.</p>',
    done: '<p><b>Sai leggere gli errori del linker.</b> Sotto trovi la prova sulla macchina vera.</p>' },
  prova: {
    intro: String.raw`<p>In laboratorio: il programma in due file della <a href="#m1">Missione 1</a>, in <code>/lab/1_variables</code>, e la calcolatrice in <code>/lab/0_intro</code>.</p>`,
    steps: String.raw`<li>Compila <b>solo</b> <code>4_global_external_internal_a.c</code>. Chi si lamenta, il compilatore o il linker? Quale nome manca?</li>
    <li>In <code>_b.c</code>, sotto la riga con extern, aggiungi <code>int count;</code> e compila i due file insieme. Cosa scrive gcc? Poi togli la riga.</li>
    <li>In <code>/lab/0_intro</code> leggi <code>5_variabili.h</code>: una riga non è un annuncio. Quale? Cosa succederebbe se anche <code>5_variabili.c</code> includesse questo header?</li>`,
    help: String.raw`Con il solo <code>_a.c</code> si lamenta il linker: <code>undefined reference to &#96;accumulate'</code>, perché il codice di accumulate è in <code>_b.c</code>. Con <code>int count;</code> anche in <code>_b.c</code>: <code>multiple definition of &#96;count'</code>, due definizioni. In <code>5_variabili.h</code> la riga è <code>const int NUM_ITERATIONS = 2;</code>: è una definizione. Ora la include un solo file .c e va bene; se la includessero due file, il linker scriverebbe <i>multiple definition</i>.` },
  cpp: String.raw`<p>In C++ i messaggi del linker scrivono anche i tipi dei parametri: <code>undefined reference to &#96;segna(int)'</code>. Il C++ permette due funzioni con lo stesso nome e parametri diversi (<a href="?progetto=cpp-base#m2">Dal C al C++, Missione 2</a>): il linker le distingue così.</p>`,
  deep: String.raw`<h4>Dalla dispensa</h4>
   <blockquote>«Nei file header .h devono essere inserite solo le definizioni dei tipi e i prototipi (le dichiarazioni) delle funzioni.»
    <cite>2cornot2c, <a href="https://github.com/TheBitPoets/2cornot2c#suddivisione-in-moduli-di-un-programma">Suddivisione in moduli di un programma</a></cite></blockquote>
   <h4>Leggere un messaggio del linker</h4>
   <p><code>/usr/bin/ld</code> è il linker. <code>/tmp/cc….o</code> è un file oggetto che gcc ha creato per un momento e poi cancellato. <code>collect2: error: ld returned 1 exit status</code> vuol dire solo «il linker non ce l'ha fatta». La parte importante è in mezzo: <i>undefined reference</i> o <i>multiple definition</i>, e il nome tra <code>&#96;</code> e <code>'</code>.</p>
   <h4>Perché tanti file</h4>
   <p>La dispensa dà tre ragioni: se cambi un file, ricompili solo quello (<a href="?progetto=c-base#m4">C-Quest, Missione 4</a>, modo B); trovi subito dov'è una funzione; più persone lavorano su file diversi. Un <b>modulo</b> è un file <code>.c</code> con il suo <code>.h</code>, con lo stesso nome.</p>
   <h4>Per chi conosce i sistemi di equazioni</h4>
   <p>Ogni nome cercato è come un'incognita, e ogni definizione come un'equazione che la fissa. Nessuna equazione: l'incognita resta libera (<i>undefined reference</i>). Due equazioni per la stessa incognita: il sistema è sovradeterminato, anche se dicono la stessa cosa (<i>multiple definition</i>). Il linker vuole esattamente una definizione per nome.</p>`,
  remember: String.raw`
   <li>Ogni file <code>.c</code> si compila da solo: un errore del <b>compilatore</b> ha il nome del file e la riga.</li>
   <li>Il <b>linker</b> unisce i file oggetto: ogni nome cercato deve esserci <b>una volta sola</b>.</li>
   <li><i>undefined reference</i>: manca la definizione, o manca un file nel comando.</li>
   <li><i>multiple definition</i>: due definizioni dello stesso nome, spesso una definizione dentro un .h.</li>
   <li>Nel <code>.h</code> solo annunci: prototipi ed <code>extern</code>.</li>`,
});
})(typeof window !== 'undefined' ? window : globalThis);
