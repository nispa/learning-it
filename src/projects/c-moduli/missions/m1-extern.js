/* Missione 1 di «Programmi in più file»: una variabile globale usata da due file, con extern (dispensa: Linkage;
   Variabili globali con External Linkage; laboratori 4_global_external_internal_a.c e _b.c).
   Metafora dichiarata, una sola: extern è come un biglietto sul frigo «la torta c'è, è in un altro posto».
   1. Un programma in due file da seguire con «Avanti» (partita.c definisce punti, tabellone.c la cambia);
      poi la verifica su meteo.c e sensore.c, cliccando le righe -> stella k1-ext
   Poi la prova sulla macchina vera con /lab/1_variables/4_global_external_internal_a.c e _b.c. */
(function (root) {
const LI = root.LI;
const C = s => LI.esc(s);
const { of } = LI.memBoxes;

/* ---- Il programma da seguire: due file, una globale ---- */
const CODE = [{ file: 'partita.c' }, ...['#include <stdio.h>', 'void segna(int quanti);', 'int punti;', 'int main(void) {', '    segna(2);', '    segna(3);', '    printf("punti: %d\\n", punti);', '    return 0;', '}'].map(C),
  { file: 'tabellone.c' }, ...['extern int punti;', 'void segna(int quanti) {', '    punti = punti + quanti;', '}'].map(C),
  { file: 'Il comando' }, C('$ gcc -o partita partita.c tabellone.c')];
const GLOB = [{ a: '0x4010', n: 'punti' }], FUN = [{ a: '0x7E0C', n: 'quanti' }];
const mem = (v, hi) => LI.memBoxes.zones([
  { t: 'Globali · una scatola sola, per tutti e due i file', cells: of(GLOB, v, hi) },
  ...(v.quanti === undefined ? [] : [{ t: 'Stack · zona di <code>segna</code>', cells: of(FUN, v, hi) }])], 'La memoria: le globali e lo stack');
const steps = LI.codeTrace.record((s, v, print) => {
  s(16, 'Prima di tutto: <b>come si uniscono i due file?</b> Non si scrive niente dentro partita.c per «importare» tabellone.c. Si danno <b>tutti e due</b> a gcc, nello stesso comando. gcc compila ogni file da solo, poi il <b>linker</b> li unisce in un solo programma, <code>partita</code> (<a href="?progetto=c-base#m4">C-Quest, Missione 4</a>).');
  s(2, 'Mentre compila partita.c, gcc non guarda tabellone.c. Per sapere che <code>segna</code> esiste, gli basta il <b>prototipo</b>: il nome, cosa riceve e cosa restituisce. Il codice vero lo trova il linker, nell\'altro file.');
  v.punti = 0; s(3, 'Quando il programma parte, la scatola <code>punti</code> c\'è già, e vale 0. L\'ha creata la riga 3 di partita.c, fuori da ogni funzione: è una <b>globale</b> (<a href="?progetto=c-base#m2">C-Quest, Missione 2</a>).', 'punti');
  s(5, '<code>segna(2);</code> chiama una funzione che sta in un <b>altro file</b>, tabellone.c. Il compilatore di partita.c la conosceva grazie al prototipo, alla riga 2.');
  [2, 3].forEach((q, i) => {
    if (i) s(6, 'Di nuovo segna, con 3.');
    v.quanti = q; s(12, `Ora il computer è in tabellone.c. Nella zona di segna c'è <code>quanti</code> = ${q}.`, 'quanti');
    v.punti += q; s(13, i ? `punti diventa ${v.punti}.` : '<code>punti = punti + quanti;</code> tabellone.c usa la scatola di partita.c: <b>la stessa</b>, non una copia. Può farlo grazie alla riga 1, <code>extern int punti;</code>. punti diventa 2.', 'punti');
    v.quanti = undefined; s(14, 'segna finisce: quanti sparisce. punti resta: è globale, esiste finché il programma va.');
  });
  print('punti: 5\n'); s(7, 'main stampa <code>punti: 5</code>. Due file, una scatola sola.');
});

/* ---- La verifica: meteo.c e sensore.c ---- */
const PROG = [{ file: 'meteo.c' }, '#include <stdio.h>', ['m2', 'void misura(int gradi);'], ['m3', 'int letture;'], 'int main(void) {', ['m5', '    misura(18);'], '    misura(21);',
  ['m7', '    printf("%d letture\\n", letture);'], '    return 0;', '}', { file: 'sensore.c' }, ['s1', 'extern int letture;'], ['s2', 'void misura(int gradi) {'], ['s3', '    letture++;'], '}', { file: 'Il comando' }, '$ gcc -o meteo meteo.c sensore.c'];
const PARTS = { m2: { name: 'meteo.c, riga 2' }, m3: { name: 'meteo.c, riga 3' }, m5: { name: 'meteo.c, riga 5' }, m7: { name: 'meteo.c, riga 7' }, s1: { name: 'sensore.c, riga 1' }, s2: { name: 'sensore.c, riga 2' }, s3: { name: 'sensore.c, riga 3' } };
const WHAT = {
 m2: 'Il prototipo di <code>misura</code>: dice al compilatore di meteo.c com\'è fatta. Il suo codice è in sensore.c.',
 m3: 'Crea la globale <code>letture</code>, che parte da 0. È la <b>definizione</b>: c\'è una volta sola in tutto il programma.',
 m5: 'Chiama <code>misura</code>, che è in sensore.c.', m7: 'Stampa quante letture ci sono state.',
 s1: '<code>extern</code>: «letture esiste, è un int, è in un altro file». Non crea una scatola.',
 s2: 'L\'inizio della definizione di <code>misura</code>: il suo codice vero.', s3: 'Aggiunge 1 a <code>letture</code>.' };
const CHECKS = [
 { q: '<b>Clicca la riga che crea la scatola <code>letture</code>.</b>', a: ['m3'],
   why: { m2: 'Questo è il prototipo di una funzione: non crea variabili.', m5: 'Questa chiama una funzione.', m7: 'Questa legge letture e la stampa: la scatola deve già esserci.', s1: '<code>extern</code> annuncia soltanto: «esiste da un\'altra parte». Non crea niente.', s2: 'Questa comincia la funzione misura.', s3: 'Questa cambia letture: la scatola c\'è già.' },
   ex: 'Un altro esempio: in una scuola c\'è una sola bacheca, appesa nell\'atrio. Nelle aule c\'è solo un cartello: «la bacheca è nell\'atrio».',
   ok: 'Giusto: <code>int letture;</code> fuori da ogni funzione è la definizione. Crea la scatola, una volta sola.' },
 { q: 'Se togli una riga di sensore.c, il compilatore scrive <code>error: \'letture\' undeclared</code>, cioè «letture non è dichiarata». <b>Clicca quella riga.</b>', a: ['s1'],
   why: { m2: 'Questa è in meteo.c, e il messaggio parla di sensore.c.', m3: 'Questa è in meteo.c. Ogni file <code>.c</code> viene compilato da solo: il compilatore di sensore.c non la vede.', m5: 'Questa è in meteo.c, e chiama una funzione.', m7: 'Questa è in meteo.c.', s2: 'Senza questa riga mancherebbe la funzione, non la variabile.', s3: 'Senza questa riga sensore.c non userebbe più letture: nessun errore, solo il conto sbagliato.' },
   ex: 'Un altro esempio: se dalla tua aula togli il cartello, nessuno sa che la bacheca esiste, anche se è sempre nell\'atrio.',
   ok: 'Giusto: senza <code>extern int letture;</code> il compilatore di sensore.c non sa che letture esiste.' },
 { q: '<b>Clicca la riga che cambia la scatola <code>letture</code> da un altro file.</b>', a: ['s3'],
   why: { m3: 'Questa crea la scatola, nel suo file.', m7: 'Questa legge letture, nel file dove è definita.', s1: 'Questa annuncia la scatola, non la cambia.', m2: 'Questo è un prototipo.', m5: 'Questa chiama misura: è misura che cambia letture.', s2: 'Questa è l\'inizio di misura: la riga che cambia letture viene dopo.' },
   ex: 'Un altro esempio: dalla tua aula vai nell\'atrio e scrivi un avviso sulla bacheca. La bacheca è una sola: tutti vedranno il tuo avviso.',
   ok: 'Giusto: <code>letture++</code> in sensore.c cambia la scatola di meteo.c, la stessa. Alla fine il programma stampa <code>2 letture</code>.' },
 { q: 'Per usare la <b>funzione</b> misura, meteo.c non scrive <code>extern</code>. <b>Clicca la riga che basta.</b>', a: ['m2'],
   why: { m3: 'Questa è una variabile, non la funzione.', m5: 'Questa usa misura: prima, il compilatore deve conoscerla.', m7: 'Questa stampa.', s1: 'Questa è in sensore.c, e parla di letture.', s2: 'Questa è la definizione, in un altro file: il compilatore di meteo.c non la vede.', s3: 'Questa è dentro misura, in sensore.c.' },
   ex: 'Un altro esempio: per telefonare a un negozio ti basta il suo numero; il negozio può essere in un\'altra città.',
   ok: 'Giusto: per una funzione basta il prototipo. Le funzioni si possono già usare dagli altri file: <code>extern</code> è sottinteso.' }];

LI.traceMission('c-moduli', {
  id: 'm1', num: 1, nav: 'extern', title: 'Una variabile per due file',
  desc: 'Una globale si definisce in un file solo; gli altri file la usano con extern. È la stessa scatola, non una copia.',
  goals: String.raw`
  <li>Come due file <code>.c</code> usano <b>la stessa</b> variabile globale.</li>
  <li>Dove va la definizione (una volta sola) e dove va <code>extern</code>.</li>
  <li>Cosa vuol dire <b>linkage</b>, e perché per le funzioni basta il prototipo.</li>`,
  intro: String.raw`<p>Un programma può essere fatto di più file <code>.c</code>. Un file <code>.c</code> <b>non si importa</b> dentro un altro: i file si compilano <b>insieme</b>, con un solo comando, <code>gcc -o partita partita.c tabellone.c</code>, e il linker li unisce (<a href="?progetto=c-base#m4">C-Quest, Missione 4</a>). Per usare una funzione dell'altro file basta il suo prototipo. Una variabile globale si crea in un file solo. Gli altri file, per usarla, la <b>annunciano</b> con <code>extern</code>.</p>
  <p><b>È come un biglietto sul frigo: «la torta c'è, è in un altro posto».</b> Il biglietto non è una torta: dice solo che esiste. Il <b>linkage</b> di un nome dice se gli altri file lo possono usare: per una globale, sì. Segui il programma con «Avanti».</p>`,
  game: { star: 'k1-ext', title: 'Una scatola, due file', howto: 'Premi «Avanti» fino alla fine. Poi la verifica su un altro programma.' },
  trace: { code: CODE, runs: [{ label: 'Avvio', steps }], mem },
  check: {
    intro: '<p>Un altro programma, in due file: conta le misure di un termometro. Clicca le righe con il bordo e leggi cosa fanno. Poi la verifica.</p>',
    svg: LI.codeTrace.pic(PROG, 'Il programma della verifica, in due file'), parts: PARTS, checks: CHECKS, what: WHAT,
    start: '<p style="margin:0">Comincia da meteo.c, riga 2.</p>',
    done: '<p><b>Sai usare una variabile da due file.</b> Sotto trovi la prova sulla macchina vera.</p>' },
  prova: {
    intro: String.raw`<p>In laboratorio, nella cartella <code>/lab/1_variables</code>, ci sono <code>4_global_external_internal_a.c</code> e <code>4_global_external_internal_b.c</code>: un solo programma, in due file.</p>`,
    steps: String.raw`<li>Leggi i due file. Trova la riga che <b>crea</b> <code>count</code> e quella che la <b>annuncia</b>.</li>
    <li>Compila i due file insieme e avvia il programma. Scrivi 3, poi 5, poi 0. Prima di ogni Invio, prevedi il numero dopo «You call me».</li>
    <li>In <code>_b.c</code> metti tra commenti la riga con <code>extern</code> e ricompila: cosa dice il compilatore? Poi togli i commenti.</li>`,
    help: String.raw`<code>count</code> si crea in <code>_a.c</code> con <code>int count;</code> e si annuncia in <code>_b.c</code> con <code>extern int count;</code>. Per compilare: <code>gcc -o bin/4_global_external_internal 4_global_external_internal_a.c 4_global_external_internal_b.c</code>, poi <code>bin/4_global_external_internal</code>. Scrive «You call me 1 times» e poi «2 times»: main aumenta count prima di chiamare accumulate. Senza extern: <code>error: 'count' undeclared</code>. I commenti sono <code>/*</code> prima della riga e <code>*/</code> dopo.` },
  deep: String.raw`<h4>Dalla dispensa</h4>
   <blockquote>«Il linkage definisce se una variabile è visibile in più file diversi o solo nel file in cui è definita.»
    <cite>2cornot2c, <a href="https://github.com/TheBitPoets/2cornot2c#linkage">Linkage</a></cite></blockquote>
   <h4>E se scrivo #include "tabellone.c"?</h4>
   <p>Il preprocessore copierebbe tutto tabellone.c dentro partita.c (<a href="?progetto=c-base#m5">C-Quest, Missione 5</a>): con un file solo nel comando funzionerebbe. Ma se nel comando c'è anche tabellone.c, il codice di <code>segna</code> c'è due volte, e il linker si ferma con un errore (<a href="#m3">Missione 3</a>). Per questo si includono solo i file <code>.h</code>, con i prototipi, e mai i <code>.c</code>.</p>
   <h4>extern con un valore</h4>
   <p><code>extern int punti = 5;</code> non è più un annuncio: con il valore diventa una definizione, e gcc scrive un warning. Se <code>punti</code> è definita anche in un altro file, il linker trova due scatole con lo stesso nome: è un errore (<a href="#m3">Missione 3</a>). Il valore si dà solo nella definizione.</p>
   <h4>Le locali non hanno linkage</h4>
   <p>Una variabile dentro una funzione non si vede neanche dal resto del suo file: <code>extern</code> non serve a usarla da fuori. Si dice che ha <i>no linkage</i>.</p>
   <h4>Per chi usa i fogli di calcolo</h4>
   <p>Una globale è come una cella di un foglio, che un altro foglio dello stesso file legge con un riferimento (<code>Foglio1!B3</code>). La cella è una sola: se cambia, tutti i fogli vedono il valore nuovo. <code>extern</code> è il riferimento.</p>`,
  remember: String.raw`
   <li>Una globale si <b>definisce</b> in un solo file: <code>int punti;</code>, fuori da ogni funzione.</li>
   <li>Negli altri file si <b>annuncia</b> con <code>extern int punti;</code>: è la stessa scatola, non una copia.</li>
   <li>Ogni file <code>.c</code> viene compilato da solo: senza <code>extern</code>, il compilatore scrive <i>undeclared</i>.</li>
   <li>Per una funzione basta il prototipo.</li>`,
});
})(typeof window !== 'undefined' ? window : globalThis);
