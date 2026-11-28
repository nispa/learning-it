/* Missione 2 di «Matrici e strutture»: liste di stringhe, con un vettore di puntatori o con una matrice di char
   (dispensa: Array di puntatori, Differenza tra array bidimensionali e array di puntatori; laboratori 9 e 10_pointers.c).
   Metafora dichiarata, una sola: la matrice è come un quaderno a quadretti con righe tutte lunghe uguali; il vettore
   di puntatori è come un indice, che dice a che pagina sta ogni parola.
   1. Un programma da seguire con «Avanti» (colori[3] e tab[3][6] con le stesse parole); poi la verifica su
      animali e righe, cliccando le scatole -> stella h2-liste
   Poi la prova sulla macchina vera con /lab/6_pointers/9_pointers.c e 10_pointers.c. */
(function (root) {
const LI = root.LI;
const C = s => LI.esc(s);
const { of } = LI.memBoxes;
// Una stringa in una scatola sola: i suoi char separati da spazi, con \0 alla fine e nei posti vuoti.
const chars = (w, n) => [...w, ...Array(n - w.length).fill('\\0')].join(' ');

/* ---- Il programma da seguire ---- */
const CODE = ['const char *colori[3] = {"blu", "rosso", "verde"};', 'char tab[3][6] = {"blu", "rosso", "verde"};', 'printf("%s %s\\n", colori[1], tab[1]);',
  'printf("%c %c\\n", colori[2][0], tab[2][0]);', 'colori[0] = "nero";', 'printf("%s\\n", colori[0]);'].map(C);
const PTR = [0, 1, 2].map(i => ({ a: '0x10' + ['00', '08', '10'][i], n: `colori[${i}]`, ptr: 1 }));
const TAB = [0, 1, 2].map(i => ({ a: '0x10' + ['18', '1E', '24'][i], n: `tab[${i}]` }));
const LIT = [['blu', '0x4000'], ['rosso', '0x4004'], ['verde', '0x400A'], ['nero', '0x4010']].map(([w, a]) => ({ a, n: `«${w}»`, ro: 1, w }));
const mem = (v, hi) => LI.memBoxes.zones([
  { t: '<code>colori</code>: 3 puntatori, 8 byte l\'uno', cells: of(PTR, v, hi) },
  { t: '<code>tab</code>: 3 righe da 6 char, sempre 6', cells: of(TAB, v, hi) },
  { t: 'I letterali (sola lettura), ognuno lungo quanto serve', cells: of(LIT, v, hi) }], 'La memoria: il vettore di puntatori, la matrice, i letterali');
const STEPS = LI.codeTrace.record((s, v, print) => {
  LIT.forEach(l => { v[l.n] = chars(l.w, l.w.length + 1); });
  v['colori[0]'] = '0x4000'; v['colori[1]'] = '0x4004'; v['colori[2]'] = '0x400A';
  s(0, '<code>colori</code> è un <b>vettore di puntatori</b>: 3 elementi, e ognuno contiene l\'indirizzo di un letterale. Le parole non sono dentro colori: sono nei letterali, ognuno lungo quanto serve («blu» 4 char, «rosso» 6).', PTR.map(p => p.n));
  TAB.forEach((t, i) => { v[t.n] = chars(['blu', 'rosso', 'verde'][i], 6); });
  s(1, '<code>tab</code> è una <b>matrice</b> di char: 3 righe, tutte lunghe 6, il posto per la parola più lunga e il suo <code>\\0</code>. Le parole sono <b>copiate</b> dentro. In «blu» avanzano 2 char: spazio sprecato.', TAB.map(t => t.n));
  print('rosso rosso\n'); s(2, '<code>colori[1]</code> è un indirizzo: %s segue la freccia e stampa «rosso». <code>tab[1]</code> è la riga 1 della matrice: stampa anche lei «rosso». Si usano allo stesso modo.');
  print('v v\n'); s(3, 'Con due indici si arriva a un char: <code>colori[2][0]</code> è il primo char di «verde», come <code>tab[2][0]</code>. Stampa v v.');
  v['colori[0]'] = '0x4010'; s(4, '<code>colori[0] = "nero";</code> sposta il puntatore su un altro letterale: si può, e «nero» può essere lungo quanto vuole. Con la matrice <code>tab[0] = "nero";</code> non si compila: una riga è un vettore, e un vettore non si riassegna (<a href="?progetto=c-puntatori#m7">Puntatori, Missione 7</a>).', 'colori[0]');
  print('nero\n'); s(5, 'Stampa «nero».');
});

/* ---- La verifica: animali e righe ---- */
const AN = ['gatto', 'bue', 'cavallo'];
const ZONES = [
  { t: '<code>const char *animali[3]</code>', cells: AN.map((w, i) => ({ a: '0x30' + ['00', '08', '10'][i], n: `animali[${i}]`, v: ['0x6000', '0x6006', '0x600A'][i], ptr: 1, id: 'p' + i })) },
  { t: '<code>char righe[3][8]</code>', cells: AN.map((w, i) => ({ a: '0x30' + ['18', '20', '28'][i], n: `righe[${i}]`, v: chars(w, 8), id: 'm' + i })) },
  { t: 'I letterali', cells: AN.map((w, i) => ({ a: ['0x6000', '0x6006', '0x600A'][i], n: `«${w}»`, v: chars(w, w.length + 1), ro: 1, id: 'l' + i })) }];
const PARTS = Object.fromEntries(ZONES.flatMap(z => z.cells).map(c => [c.id, { name: c.n }]));
const WHAT = Object.fromEntries(ZONES.flatMap(z => z.cells).map(c => [c.id, c.ptr ? `Un elemento del vettore di puntatori. Contiene <code>${c.v}</code>: un indirizzo.` : c.ro ? 'Un letterale: i char della parola, con il suo <code>\\0</code>, in sola lettura.' : 'Una riga della matrice: 8 char, con la parola copiata dentro e i posti che avanzano a <code>\\0</code>.']));
const CHECKS = [
 { q: '<code>printf("%s", animali[2])</code> stampa «cavallo». <b>Clicca la scatola dove sono i char che stampa.</b>', a: ['l2'],
   why: { p2: 'Questa scatola contiene solo un indirizzo: %s lo segue.', m2: 'Qui c\'è un\'altra copia di «cavallo», dentro righe. animali[2] punta al letterale.', p0: 'Questa è animali[0].', p1: 'Questa è animali[1].', m0: 'Questa è una riga della matrice.', m1: 'Questa è una riga della matrice.', l0: 'Questo è «gatto».', l1: 'Questo è «bue».' },
   ex: 'Un altro esempio: l\'indice di un libro dice «capitolo 3, pagina 40». Le parole del capitolo sono a pagina 40, non nell\'indice.',
   ok: 'Giusto: <code>animali[2]</code> contiene <code>0x600A</code>, l\'indirizzo del letterale «cavallo».' },
 { q: '<b>Clicca la riga della matrice che spreca più char.</b>', a: ['m1'],
   why: { m0: '«gatto» usa 6 char (5 lettere e \\0) su 8: ne avanzano 2.', m2: '«cavallo» usa 8 char su 8: non ne avanza nessuno.', p0: 'Questo è un puntatore, non una riga della matrice.', p1: 'Questo è un puntatore, non una riga della matrice.', p2: 'Questo è un puntatore, non una riga della matrice.', l0: 'Un letterale è lungo quanto serve: non spreca niente.', l1: 'Un letterale è lungo quanto serve: non spreca niente.', l2: 'Un letterale è lungo quanto serve: non spreca niente.' },
   ex: 'Un altro esempio: in un quaderno con righe da 8 quadretti, la parola più corta lascia più quadretti vuoti.',
   ok: 'Giusto: «bue» usa 4 char su 8: ne avanzano 4.' },
 { q: 'Il programma fa <code>animali[1] = "asino";</code>. <b>Clicca la scatola che cambia.</b>', a: ['p1'],
   why: { l1: 'Il letterale «bue» non si cambia: resta dov\'è. Cambia dove punta la freccia.', m1: 'righe è un\'altra variabile: non c\'entra.', p0: 'Questa è animali[0].', p2: 'Questa è animali[2].', m0: 'Questa è una riga della matrice.', m2: 'Questa è una riga della matrice.', l0: 'Un letterale non cambia.', l2: 'Un letterale non cambia.' },
   ex: 'Un altro esempio: nell\'indice correggi il numero di pagina di un capitolo. Le pagine del libro restano dove sono.',
   ok: 'Giusto: animali[1] riceve l\'indirizzo del letterale «asino», che può essere lungo quanto vuole.' },
 { q: 'Ultima: <b>clicca la riga della matrice che è piena</b>, senza char liberi dopo il <code>\\0</code>.', a: ['m2'],
   why: { m0: 'Dopo il \\0 di «gatto» ci sono ancora 2 char liberi.', m1: 'Dopo il \\0 di «bue» ci sono ancora 4 char liberi.', p0: 'Questo è un puntatore.', p1: 'Questo è un puntatore.', p2: 'Questo è un puntatore.', l0: 'Questo è un letterale, non una riga della matrice.', l1: 'Questo è un letterale, non una riga della matrice.', l2: 'Questo è un letterale, non una riga della matrice.' },
   ex: 'Un altro esempio: la scatola delle uova da 6 con 6 uova: non c\'è posto per niente altro.',
   ok: 'Giusto: «cavallo» ha 7 lettere più \\0: 8 char, esattamente la lunghezza delle righe. Una parola più lunga non ci starebbe.' }];

LI.traceMission('c-strutture', {
  id: 'm2', num: 2, nav: 'Liste di stringhe', title: 'Liste di stringhe',
  desc: 'Una lista di parole: con un vettore di puntatori (ogni parola lunga quanto serve) o con una matrice di char (righe tutte uguali).',
  goals: String.raw`
  <li>Due modi di tenere una lista di parole: un <b>vettore di puntatori</b> e una <b>matrice</b> di char.</li>
  <li>Come si usano: tutti e due con <code>lista[i]</code> per la parola, <code>lista[i][j]</code> per un char.</li>
  <li>Cosa cambia in memoria: righe tutte lunghe uguali, oppure parole lunghe quanto serve.</li>`,
  intro: String.raw`<p>Per una lista di parole, per esempio i mesi dell'anno, ci sono due modi. La matrice <b>è come un quaderno a quadretti</b> con righe tutte lunghe uguali: ogni parola è copiata in una riga. Il vettore di puntatori è come un <b>indice</b>: dice dove sta ogni parola. Segui il programma con «Avanti»: tutti e due tengono le stesse tre parole.</p>`,
  game: { star: 'h2-liste', title: 'Il quaderno e l\'indice', howto: 'Premi «Avanti» fino alla fine. Poi la verifica su un\'altra lista.' },
  trace: { code: CODE, runs: [{ label: 'Avvia', steps: STEPS }], wide: true, mem },
  check: {
    intro: '<p>Un\'altra lista, scritta nei due modi: <code>const char *animali[3]</code> e <code>char righe[3][8]</code>, con «gatto», «bue» e «cavallo». Clicca ogni scatola e leggi cos\'è. Poi la verifica.</p>',
    svg: LI.memBoxes.zones(ZONES, 'La memoria delle due liste'), parts: PARTS, checks: CHECKS, what: WHAT, hide: 'noarrow',
    start: '<p style="margin:0">Comincia da animali[0].</p>',
    done: '<p><b>Sai tenere una lista di parole.</b> Sotto trovi la prova sulla macchina vera.</p>' },
  prova: {
    intro: String.raw`<p>In laboratorio, in <code>/lab/6_pointers</code>, ci sono <code>9_pointers.c</code> e <code>10_pointers.c</code>.</p>`,
    steps: String.raw`<li>Leggi <code>9_pointers.c</code>: un vettore di 12 puntatori, i mesi. Compila, avvia e scrivi 7. Perché nel programma c'è <code>mese-1</code>?</li>
    <li><code>10_pointers.c</code> tiene i mesi in tutti e due i modi. Quanti byte occupa la matrice <code>matrice[12][10]</code>? Perché 10 colonne?</li>
    <li>Avvia <code>9_pointers.c</code> e scrivi 13. Cosa succede? E con 0?</li>`,
    help: String.raw`Con 7 stampa «7 -&gt; Luglio»: l'utente conta da 1, gli indici partono da 0, quindi luglio è <code>mesi_anno[6]</code>. La matrice occupa 12 × 10 = 120 byte: 10 è il posto per «Settembre», la parola più lunga (9 lettere), e il suo <code>\0</code>. Con 13 o con 0 l'indice è fuori dal vettore (12 o -1): è un comportamento indefinito. Il programma può stampare caratteri strani o fermarsi con <i>Segmentation fault</i>. Il programma non controlla il numero: si dovrebbe aggiungere un <code>if</code>.` },
  cpp: String.raw`<p>In C++ una lista di parole si scrive di solito <code>std::vector&lt;std::string&gt;</code>: ogni parola è lunga quanto serve, e si può cambiare. Vedi il percorso <a href="?progetto=cpp-base#home">Dal C al C++</a>.</p>`,
  deep: String.raw`<h4>Dalla dispensa</h4>
   <blockquote>«Benché simili, i vettori bidimensionali (matrici) e gli array di puntatori sono diversi.»
    <cite>2cornot2c, <a href="https://github.com/TheBitPoets/2cornot2c#differenza-tra-array-bidimensionali-e-array-di-puntatori">Differenza tra array bidimensionali e array di puntatori</a></cite></blockquote>
   <h4>Il vantaggio vero dei puntatori</h4>
   <p>La dispensa lo dice: non è tanto lo spazio risparmiato. È che per <b>ordinare</b> la lista basta scambiare gli indirizzi nei puntatori, 8 byte; con la matrice bisogna copiare tutti i char delle righe.</p>
   <h4>Per chi conosce le tabelle di dati</h4>
   <p>La matrice è una tabella con colonne di larghezza fissa: semplice, ma spreca spazio con valori corti. Il vettore di puntatori è un elenco di riferimenti: ogni valore ha la sua lunghezza, e riordinare l'elenco non sposta i dati.</p>`,
  remember: String.raw`
   <li><code>const char *lista[N]</code>: N puntatori, ognuno a una parola lunga quanto serve.</li>
   <li><code>char lista[N][L]</code>: N righe da L char, per la parola più lunga più il <code>\0</code>.</li>
   <li>Tutti e due: <code>lista[i]</code> è la parola i, <code>lista[i][j]</code> il suo char j.</li>
   <li>Un puntatore si sposta su un'altra parola; una riga della matrice no: si copia con <code>strcpy</code>.</li>`,
});
})(typeof window !== 'undefined' ? window : globalThis);
