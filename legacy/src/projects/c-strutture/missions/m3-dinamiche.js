/* Missione 3 di «Matrici e strutture»: una matrice chiesta con malloc (dispensa: Differenza tra array bidimensionali
   e array di puntatori, Allocazione dinamica di matrici; laboratori 11_pointers.c e 12_pointers.c).
   Metafora dichiarata, una sola: prima prendi in prestito lo scaffale (il vettore di puntatori), poi una scatola
   per ogni ripiano (le righe). Per restituire si fa al contrario: prima le scatole, poi lo scaffale.
   1. Un programma da seguire con «Avanti» (char **lista con 2 righe, strcpy, free delle righe e poi di lista);
      poi la verifica su int **m, cliccando le righe -> stella h3-dyn
   Poi la prova sulla macchina vera con /lab/6_pointers/11_pointers.c e 12_pointers.c. */
(function (root) {
const LI = root.LI;
const C = s => LI.esc(s);
const { of } = LI.memBoxes;

/* ---- Il programma da seguire ---- */
const CODE = ['char **lista = (char **) malloc(2 * sizeof(char *));', 'for (int k = 0; k < 2; k++)', '    lista[k] = (char *) malloc(4 * sizeof(char));', 'strcpy(lista[0], "uno");', 'strcpy(lista[1], "due");',
  'printf("%s %s\\n", lista[0], lista[1]);', 'for (int k = 0; k < 2; k++)', '    free(lista[k]);', 'free(lista);'].map(C);
const STACK = [{ a: '0x7F00', n: 'lista', ptr: 1 }];
const VEC = [{ a: '0x5000', n: 'lista[0]', ptr: 1 }, { a: '0x5008', n: 'lista[1]', ptr: 1 }];
const ROWS = [{ a: '0x5020', n: 'riga 0' }, { a: '0x5030', n: 'riga 1' }];
const mem = (v, hi) => LI.memBoxes.zones([
  { t: 'Stack · <code>main</code>', cells: of(STACK, v, hi) },
  ...(v['lista[0]'] === undefined ? [] : [{ t: 'Heap · il vettore di puntatori, uno per riga', cells: of(VEC, v, hi) }]),
  ...(v['riga 0'] === undefined && v['riga 1'] === undefined ? [] : [{ t: 'Heap · le righe', cells: of(ROWS.filter(r => v[r.n] !== undefined), v, hi) }])], 'La memoria: stack e heap');
const STEPS = LI.codeTrace.record((s, v, print) => {
  v.lista = '0x5000'; v['lista[0]'] = '???'; v['lista[1]'] = '???';
  s(0, 'Primo <code>malloc</code>: lo spazio per 2 <b>puntatori</b> a char, 2 × 8 = 16 byte. È il vettore delle righe, ancora senza righe. <code>lista</code> è un <code>char **</code>: un puntatore a puntatore, perché punta a dei puntatori.', ['lista', 'lista[0]', 'lista[1]']);
  ['0x5020', '0x5030'].forEach((a, k) => {
    v[`lista[${k}]`] = a; v[`riga ${k}`] = '? ? ? ?';
    s(2, `k = ${k}: un altro <code>malloc</code>, 4 char per la riga ${k}. Il suo indirizzo va in <code>lista[${k}]</code>.`, [`lista[${k}]`, `riga ${k}`]);
  });
  v['riga 0'] = 'u n o \\0'; s(3, '<code>strcpy</code> copia «uno» nella riga 0. Si usa strcpy, non <code>lista[0] = "uno";</code>: quella riga sposterebbe il puntatore sul letterale, e la riga chiesta con malloc andrebbe persa.', 'riga 0');
  v['riga 1'] = 'd u e \\0'; s(4, 'E «due» nella riga 1.', 'riga 1');
  print('uno due\n'); s(5, 'Si usa come una lista normale: stampa «uno due». E <code>lista[1][0]</code> sarebbe la d.');
  [0, 1].forEach(k => { v[`riga ${k}`] = undefined; s(7, `<code>free(lista[${k}])</code> restituisce la riga ${k}. Per farlo legge <code>lista[${k}]</code>: per questo il vettore di puntatori deve esserci ancora.`); });
  v['lista[0]'] = undefined; v['lista[1]'] = undefined; s(8, '<code>free(lista)</code>: per ultimo, il vettore dei puntatori. Ora tutta la memoria chiesta è restituita. lista contiene ancora <code>0x5000</code>, ma non va più usato.');
});

/* ---- La verifica: int **m ---- */
const PROG = ['int righe = 3;', ['d1', 'int **m = (int **) malloc(righe * sizeof(int *));'], ['d2', 'for (int i = 0; i < righe; i++)'], ['d3', '    m[i] = (int *) malloc(5 * sizeof(int));'],
  ['d4', 'm[2][4] = 7;'], ['d5', 'free(m);'], ['d6', 'for (int i = 0; i < righe; i++)'], ['d7', '    free(m[i]);']];
const PARTS = { d1: { name: 'riga 2' }, d2: { name: 'riga 3' }, d3: { name: 'riga 4' }, d4: { name: 'riga 5' }, d5: { name: 'riga 6' }, d6: { name: 'riga 7' }, d7: { name: 'riga 8' } };
const WHAT = {
 d1: 'Chiede lo spazio per 3 puntatori a int.', d2: 'Un ciclo con i da 0 a 2.', d3: 'Dentro il ciclo: chiede lo spazio per 5 int, e mette l\'indirizzo in <code>m[i]</code>.',
 d4: 'Scrive 7 in <code>m[2][4]</code>.', d5: 'Chiama <code>free(m)</code>.', d6: 'Un altro ciclo con i da 0 a 2.', d7: 'Dentro il ciclo: chiama <code>free(m[i])</code>.' };
const CHECKS = [
 { q: '<b>Clicca la riga che chiede la memoria per le righe della matrice</b>, quella dove vanno i numeri.', a: ['d3'],
   why: { d1: 'Questa chiede lo spazio per i 3 <b>puntatori</b>, uno per riga: non le righe con i numeri.', d2: 'Questa ripete, ma non chiede niente da sola.', d4: 'Questa usa la memoria.', d5: 'Questa restituisce.', d6: 'Questa ripete, per restituire.', d7: 'Questa restituisce.' },
   ex: 'Un altro esempio: prima compri lo scaffale, poi una scatola per ogni ripiano. Le cose vanno nelle scatole.',
   ok: 'Giusto: <code>malloc(5 * sizeof(int))</code>, una volta per riga: 3 righe da 5 int.' },
 { q: '<code>m[2][4] = 7;</code> scrive nell\'ultimo elemento della terza riga. <b>Clicca la riga che l\'ha preparato.</b>', a: ['d3'],
   why: { d1: 'Questa prepara il puntatore <code>m[2]</code>, non i 5 int della riga.', d2: 'Il ciclo ripete la riga sotto: è lei che chiede la memoria.', d4: 'Questa la usa.', d5: 'Questa restituisce.', d6: 'Questa ripete, per restituire.', d7: 'Questa restituisce.' },
   ex: 'Un altro esempio: per mettere un libro nella terza scatola, la terza scatola deve essere stata comprata.',
   ok: 'Giusto: al giro i = 2 la riga 4 ha chiesto i 5 int della terza riga; <code>m[2][4]</code> è l\'ultimo, l\'indice 4.' },
 { q: 'Due righe sono nell\'ordine sbagliato. <b>Clicca la riga che va spostata in fondo.</b>', a: ['d5'],
   why: { d7: '<code>free(m[i])</code> deve venire prima: per sapere quale riga restituire legge <code>m[i]</code>, che è dentro il vettore dei puntatori.', d6: 'Il ciclo può restare: è la riga 6 che va spostata.', d1: 'Questa chiede, all\'inizio: è al suo posto.', d2: 'Questo ciclo chiede le righe: è al suo posto.', d3: 'Questa chiede le righe: è al suo posto.', d4: 'Questa usa la matrice prima di restituirla: è al suo posto.' },
   ex: 'Un altro esempio: se restituisci prima lo scaffale, non sai più dove erano le scatole da restituire.',
   ok: 'Giusto: <code>free(m)</code> va per ultimo. Dopo, leggere <code>m[i]</code> vuol dire usare memoria già restituita.' },
 { q: 'Ultima: senza una di queste righe, le 3 righe di numeri resterebbero occupate fino alla fine (un <i>memory leak</i>). <b>Clicca quella riga.</b>', a: ['d7'],
   why: { d5: '<code>free(m)</code> restituisce solo i 3 puntatori. Le righe sono state chieste con altri malloc, e vanno restituite una per una.', d6: 'Il ciclo da solo non restituisce niente: è la riga dentro che lo fa.', d1: 'Questa chiede, non restituisce.', d2: 'Questo ciclo chiede.', d3: 'Questa chiede.', d4: 'Questa scrive.' },
   ex: 'Un altro esempio: restituisci lo scaffale ma tieni le scatole: le scatole restano tue, ingombrano, e nessuno le usa.',
   ok: 'Giusto: un <code>free</code> per ogni <code>malloc</code>. Qui sono 4 malloc: 1 per i puntatori e 3 per le righe.' }];

LI.traceMission('c-strutture', {
  id: 'm3', num: 3, nav: 'Matrici con malloc', title: 'Matrici con malloc',
  desc: 'Una matrice chiesta mentre il programma gira: un vettore di puntatori, e una riga chiesta con malloc per ognuno. Poi free, nell\'ordine giusto.',
  goals: String.raw`
  <li>Come si chiede una matrice con <code>malloc</code>: prima il vettore di puntatori, poi una riga per ognuno.</li>
  <li>Cos'è un <b>puntatore a puntatore</b>, <code>char **</code>.</li>
  <li>Come si restituisce: prima le righe, poi il vettore di puntatori. Un <code>free</code> per ogni <code>malloc</code>.</li>`,
  intro: String.raw`<p>Nella <a href="?progetto=c-memoria#m4">Missione 4 di Funzioni e memoria</a> hai chiesto un vettore con <code>malloc</code>. Una matrice si chiede in due passi. <b>È come prendere in prestito uno scaffale e poi una scatola per ogni ripiano</b>: lo scaffale è il vettore dei puntatori, le scatole sono le righe. Per restituire si fa al contrario. Segui il programma con «Avanti».</p>`,
  game: { star: 'h3-dyn', title: 'Lo scaffale e le scatole', howto: 'Premi «Avanti» fino alla fine. Poi la verifica su un altro programma.' },
  trace: { code: CODE, runs: [{ label: 'Avvia', steps: STEPS }], wide: true, mem },
  check: {
    intro: '<p>Un altro programma: una matrice di int, 3 righe da 5, chiesta con malloc. Ha un errore. Clicca le righe con il bordo e leggi cosa fanno. Poi la verifica.</p>',
    svg: LI.codeTrace.pic(PROG, 'Il programma della verifica'), parts: PARTS, checks: CHECKS, what: WHAT,
    start: '<p style="margin:0">Comincia dalla riga 2.</p>',
    done: '<p><b>Sai chiedere e restituire una matrice.</b> Sotto trovi la prova sulla macchina vera.</p>' },
  prova: {
    intro: String.raw`<p>In laboratorio, in <code>/lab/6_pointers</code>, ci sono <code>11_pointers.c</code> e <code>12_pointers.c</code>.</p>`,
    steps: String.raw`<li>Leggi <code>11_pointers.c</code>: i mesi in tre modi, l'ultimo con malloc. Conta i malloc e i free: sono lo stesso numero?</li>
    <li>Compilalo e avvialo con 7.</li>
    <li>Nel programma c'è un blocco tra commenti con <code>matrice_dinamica[0] = "Gennaio";</code> e così via. Leggi il commento sopra: perché quelle righe, insieme ai free alla fine, sono un errore?</li>
    <li><code>12_pointers.c</code> fa lo stesso con i pianeti, ma con delle funzioni. Trova la funzione che chiede la memoria e quella che la restituisce.</li>`,
    help: String.raw`In <code>11_pointers.c</code> ci sono 13 malloc (1 per i 12 puntatori, 12 per le righe) e 13 free. Con 7 stampa «7 -&gt; Luglio» tre volte. Con <code>matrice_dinamica[0] = "Gennaio";</code> il puntatore va sul letterale: la riga chiesta con malloc è persa (memory leak), e poi <code>free</code> riceve l'indirizzo di un letterale, che non viene da malloc. È un comportamento indefinito: di solito il programma si ferma con un messaggio come <i>free(): invalid pointer</i>. In <code>12_pointers.c</code> sono <code>alloc_planets_mat_dyn</code> e <code>dealloc_planets_mat_dyn</code>.` },
  cpp: String.raw`<p>In C++ una matrice che cresce si scrive di solito <code>std::vector&lt;std::vector&lt;int&gt;&gt;</code>: chiede e restituisce la memoria da sola, righe comprese. Vedi il percorso <a href="?progetto=cpp-base#home">Dal C al C++</a>.</p>`,
  deep: String.raw`<h4>Dalla dispensa</h4>
   <blockquote>«Usa l'allocazione dinamica solo quando la dimensione del vettore o della matrice non e' nota se non durante l'esecuzione»
    <cite>2cornot2c, <a href="https://github.com/TheBitPoets/2cornot2c#allocazione-dinamica-di-matrici">Allocazione dinamica di matrici</a>, dal laboratorio 11_pointers.c</cite></blockquote>
   <h4>Le righe non sono in fila</h4>
   <p>In una matrice normale (<a href="#m1">Missione 1</a>) le righe sono una dopo l'altra. Qui ogni riga ha il suo malloc: può stare ovunque nell'heap. Per questo la formula <code>i × colonne + j</code> non vale: si usano sempre i due indici.</p>
   <h4>Righe di lunghezza diversa</h4>
   <p>Siccome ogni riga ha il suo malloc, ogni riga può avere la sua lunghezza: per i mesi, <code>malloc(strlen(mese) + 1)</code>, il posto giusto per ognuno. È quello che dice il commento di <code>11_pointers.c</code>.</p>
   <h4>Per chi conosce le matrici sparse</h4>
   <p>Una matrice triangolare (solo i valori sotto la diagonale) si tiene bene così: la riga i ha i + 1 elementi, e si chiede solo quello che serve.</p>`,
  remember: String.raw`
   <li><code>m = malloc(righe * sizeof(int *))</code>: i puntatori. Poi per ogni riga <code>m[i] = malloc(colonne * sizeof(int))</code>.</li>
   <li><code>m</code> è un <b>puntatore a puntatore</b>: <code>int **</code>. Si usa con due indici: <code>m[i][j]</code>.</li>
   <li>Per restituire, al contrario: prima <code>free(m[i])</code> per ogni riga, poi <code>free(m)</code>.</li>
   <li>Un <code>free</code> per ogni <code>malloc</code>. Mai <code>free</code> di un indirizzo che non viene da malloc.</li>`,
});
})(typeof window !== 'undefined' ? window : globalThis);
