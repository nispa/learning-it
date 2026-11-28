/* Missione 1 di «Matrici e strutture»: le matrici (dispensa: Array bidimensionali; laboratorio 7_array.c).
   Metafora dichiarata, una sola: una matrice è come i posti di un cinema: fila e numero del posto. In memoria però
   i posti sono messi in una fila sola: prima tutta la fila 0, poi la fila 1.
   1. Un programma da seguire con «Avanti» (tab[2][3] riempita con due for); poi la verifica su posti[3][4],
      cliccando le scatole -> stella h1-mat
   Poi la prova sulla macchina vera con /lab/7_array/7_array.c. */
(function (root) {
const LI = root.LI;
const C = s => LI.esc(s);
const { of } = LI.memBoxes;
const hex = n => '0x' + n.toString(16).toUpperCase();

/* ---- Il programma da seguire ---- */
const CODE = ['#define R 2', '#define COL 3', 'int tab[R][COL];', 'for (int i = 0; i < R; i++)', '    for (int j = 0; j < COL; j++)', '        tab[i][j] = i * COL + j;', 'printf("%d\\n", tab[1][2]);'].map(C);
const cell = (i, j) => `tab[${i}][${j}]`;
const ROW = i => [0, 1, 2].map(j => ({ a: hex(0x1000 + (i * 3 + j) * 4), n: cell(i, j) }));
const mem = (v, hi) => LI.memBoxes.zones([
  { t: '<code>tab[0]</code>, la riga 0', cells: of(ROW(0), v, hi) },
  { t: '<code>tab[1]</code>, la riga 1: in memoria viene subito dopo la riga 0', cells: of(ROW(1), v, hi) },
  { t: 'I contatori', cells: of([{ a: '0x1018', n: 'i' }, { a: '0x101C', n: 'j' }], v, hi) }], 'La memoria della matrice');
const ALL = [0, 1].flatMap(i => [0, 1, 2].map(j => cell(i, j)));
const STEPS = LI.codeTrace.record((s, v, print) => {
  ALL.forEach(k => { v[k] = '???'; });
  s(2, '<code>int tab[R][COL];</code> con R = 2 e COL = 3: una <b>matrice</b> di 2 righe e 3 colonne, 6 int. Il primo indice è la riga, il secondo la colonna. In memoria i 6 int sono <b>in fila</b>: prima tutta la riga 0, poi la riga 1. Per ora hanno valori sporchi.', ALL);
  for (v.i = 0; v.i < 2; v.i++) {
    s(3, `Il ciclo di fuori sceglie la riga: i = ${v.i}.`, 'i');
    for (v.j = 0; v.j < 3; v.j++) {
      const x = v.i * 3 + v.j; v[cell(v.i, v.j)] = x;
      s(5, `Il ciclo di dentro scorre le colonne: j = ${v.j}. <code>tab[${v.i}][${v.j}] = ${v.i} * 3 + ${v.j} = ${x}</code>. ${x} è anche la sua posizione nella fila della memoria, contando da 0.`, [cell(v.i, v.j), 'j']);
    }
    s(4, `j vale 3: 3 &lt; 3 è falso, la riga ${v.i} è finita.`, 'j');
  }
  s(3, 'i vale 2: 2 &lt; 2 è falso, la matrice è piena.', 'i');
  print('5\n'); s(6, '<code>tab[1][2]</code>: riga 1, colonna 2. Vale 5: nella fila della memoria è il numero 1 × 3 + 2 = 5.');
});

/* ---- La verifica: posti[3][4] ---- */
const R3 = [0, 1, 2], C4 = [0, 1, 2, 3], id = (r, c) => `r${r}c${c}`, k = (r, c) => r * 4 + c;
const ZONES = R3.map(r => ({ t: `La riga ${r}`, cells: C4.map(c => ({ a: hex(0x2000 + k(r, c) * 4), n: 'posti', v: String(10 + k(r, c)), id: id(r, c) })) }));
const IDS = R3.flatMap(r => C4.map(c => [r, c]));
const PARTS = Object.fromEntries(IDS.map(([r, c]) => [id(r, c), { name: `la scatola ${k(r, c) + 1}` }]));
const WHAT = Object.fromEntries(IDS.map(([r, c]) => [id(r, c), `Un elemento di <code>posti</code>, nella riga ${r}. Vale ${10 + k(r, c)}. Comincia da <code>${hex(0x2000 + k(r, c) * 4)}</code>.`]));
// Le spiegazioni degli errori si calcolano dalla posizione: per ogni scatola sbagliata, perché non è lei.
const whyRC = (tr, tc) => Object.fromEntries(IDS.filter(([r, c]) => r !== tr || c !== tc).map(([r, c]) => [id(r, c),
  r !== tr ? `Questa è nella riga ${r}: il primo indice dice la riga, e la riga giusta è la ${tr}.` : `La riga è giusta, ma questa è la colonna ${c}: le colonne si contano da 0, da sinistra.`]));
const whyK = (tk, how) => Object.fromEntries(IDS.filter(([r, c]) => k(r, c) !== tk).map(([r, c]) => [id(r, c), `Questa è la numero ${k(r, c)} della fila (riga ${r} × 4 + colonna ${c}). ${how}`]));
const CHECKS = [
 { q: 'Il programma è <code>int posti[3][4];</code>: 3 righe, 4 colonne. <b>Clicca <code>posti[1][2]</code>.</b>', a: [id(1, 2)], why: whyRC(1, 2),
   ex: 'Un altro esempio: al cinema «fila 1, posto 2», se le file e i posti si contano da 0, è la seconda fila, terzo posto.',
   ok: 'Giusto: riga 1, colonna 2. Vale 16.' },
 { q: 'In memoria gli elementi sono in fila. L\'elemento <code>posti[i][j]</code> è il numero <code>i × 4 + j</code> della fila, contando da 0. <b>Clicca il numero 9.</b>', a: [id(2, 1)], why: whyK(9, 'Cerca i e j con i × 4 + j = 9: 2 × 4 + 1.'),
   ex: 'Un altro esempio: in un calendario con le settimane da 7 giorni, il giorno numero 9 (da 0) è nella seconda settimana (1 × 7 = 7), il terzo giorno.',
   ok: 'Giusto: 9 = 2 × 4 + 1, cioè <code>posti[2][1]</code>.' },
 { q: '<b>Clicca l\'elemento che in memoria viene subito dopo <code>posti[0][3]</code>.</b>', a: [id(1, 0)], why: whyK(4, '<code>posti[0][3]</code> è il numero 3; subito dopo c\'è il 4, il primo della riga dopo.'),
   ex: 'Un altro esempio: dopo l\'ultima pagina di un capitolo viene la prima pagina del capitolo dopo, non un\'altra pagina dello stesso.',
   ok: 'Giusto: finita la riga 0, in memoria comincia la riga 1. È <code>posti[1][0]</code>, il numero 4.' },
 { q: 'In verifica vedi solo l\'indirizzo del primo elemento di ogni riga. Un int occupa 4 byte e posti comincia da <code>0x2000</code>. <b>Clicca l\'elemento che comincia da <code>0x2014</code>.</b>', a: [id(1, 1)], why: whyK(5, '<code>0x14</code> è 20: 20 byte dal primo, cioè 20 / 4 = 5 elementi.'),
   ex: 'Un altro esempio: se ogni gradino è alto 4 cm, a 20 cm di altezza sei sul quinto gradino dopo quello di partenza.',
   ok: 'Giusto: 0x2014 - 0x2000 = 0x14 = 20 byte, cioè 5 int. Il numero 5 è <code>posti[1][1]</code>.' }];

LI.traceMission('c-strutture', {
  id: 'm1', num: 1, nav: 'Matrici', title: 'Matrici: righe e colonne',
  desc: 'Una matrice ha due indici, riga e colonna. In memoria è una fila sola: prima la riga 0, poi la riga 1.',
  goals: String.raw`
  <li>Cos'è una <b>matrice</b>: un vettore con due indici, <b>riga</b> e <b>colonna</b>.</li>
  <li>Come si riempie una matrice con due cicli <code>for</code>, uno dentro l'altro.</li>
  <li>Come sta in memoria: una fila sola, riga dopo riga. Il numero dell'elemento nella fila è <code>i × colonne + j</code>.</li>`,
  intro: String.raw`<p>Una matrice si scrive con due coppie di quadre: <code>int tab[2][3];</code> ha 2 righe e 3 colonne. <b>È come i posti di un cinema</b>: la fila e il numero del posto. Però la memoria non ha righe, è una fila sola: il computer mette prima tutti i posti della fila 0, poi quelli della fila 1. Segui il programma con «Avanti».</p>`,
  game: { star: 'h1-mat', title: 'I posti del cinema', howto: 'Premi «Avanti» fino alla fine. Poi la verifica su un\'altra matrice.' },
  trace: { code: CODE, runs: [{ label: 'Avvia', steps: STEPS }], wide: true, mem },
  check: {
    intro: '<p>Un\'altra matrice, <code>int posti[3][4];</code>, già piena di numeri da 10 a 21. Le scatole sono divise per righe. Clicca ogni scatola e leggi cos\'è. Poi la verifica.</p>',
    svg: LI.memBoxes.zones(ZONES, 'La memoria della matrice posti'), parts: PARTS, checks: CHECKS, what: WHAT, hide: 'noaddr', need: 4,
    start: '<p style="margin:0">Comincia da una scatola qualunque: ne bastano 4 per passare alla verifica.</p>',
    done: '<p><b>Sai leggere una matrice.</b> Sotto trovi la prova sulla macchina vera.</p>' },
  prova: {
    intro: String.raw`<p>In laboratorio, nella cartella <code>/lab/7_array</code>, c'è <code>7_array.c</code>.</p>`,
    steps: String.raw`<li>Leggilo con vim: una matrice di 6 righe e 7 colonne, riempita con <code>(i*N_COLONNE) + j</code>. Prima di avviarlo, scrivi quanto vale <code>mat[2][6]</code>.</li>
    <li>Compilalo in <code>bin</code> e avvialo: guarda le due stampe. Perché la seconda, su una riga sola, ha gli stessi numeri in ordine?</li>
    <li>Metti 5 al posto di 7 in <code>#define N_COLONNE</code>. Prevedi l'ultimo numero stampato, poi prova.</li>`,
    help: String.raw`<code>mat[2][6]</code> vale 2 × 7 + 6 = 20. La seconda stampa legge la memoria come una fila sola, con l'aritmetica dei puntatori: siccome la matrice è riga dopo riga, i numeri escono in ordine da 0 a 41. Con 5 colonne gli elementi sono 6 × 5 = 30: l'ultimo è 29.` },
  deep: String.raw`<h4>Dalla dispensa</h4>
   <blockquote>«in memoria lo spazio allocato è lineare e contiguo (la RAM ha una struttura monodimensionale)»
    <cite>2cornot2c, <a href="https://github.com/TheBitPoets/2cornot2c#array-bidimensionali">Array bidimensionali</a></cite></blockquote>
   <h4>Una riga è un vettore</h4>
   <p><code>tab[1]</code>, con un indice solo, è la riga 1: un vettore di 3 int. Per questo una matrice si chiama anche «vettore di vettori». E <code>tab[1][2]</code> è l'elemento 2 di quel vettore.</p>
   <h4>Dare i valori subito</h4>
   <p>Si può scrivere <code>int tab[2][3] = {{0, 1, 2}, {3, 4, 5}};</code>: una coppia di graffe per ogni riga. Come per i vettori, i valori che mancano diventano 0.</p>
   <h4>Per chi conosce le matrici</h4>
   <p>È proprio la matrice della matematica, con gli indici da 0: a<sub>11</sub> è <code>tab[0][0]</code>. Il C la memorizza «per righe» (in inglese <i>row-major</i>): l'elemento (i, j) di una matrice con n colonne sta nella posizione i·n + j. Altri linguaggi, come il Fortran, la memorizzano per colonne.</p>`,
  remember: String.raw`
   <li><code>int tab[R][C];</code> = R righe, C colonne. <code>tab[i][j]</code>: riga i, colonna j, tutti e due da 0.</li>
   <li>Per riempirla: un <code>for</code> per le righe, dentro un <code>for</code> per le colonne.</li>
   <li>In memoria è una fila sola, riga dopo riga: <code>tab[i][j]</code> è il numero <code>i × C + j</code>.</li>`,
});
})(typeof window !== 'undefined' ? window : globalThis);
