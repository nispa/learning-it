/* Missione 1 di «Puntatori, vettori e stringhe»: l'indirizzo di una variabile e il puntatore (dispensa: I puntatori).
   Metafora dichiarata, una sola, quella della dispensa: un puntatore è come una freccia che indica un'altra scatola.
   1. Un programma da seguire con «Avanti» (voto, anni, pv = &voto); poi la verifica su un altro programma
      (passi, lettera, pp), cliccando le scatole della memoria; in verifica le frecce si tolgono -> stella p1-addr
   Poi la prova sulla macchina vera con /lab/6_pointers/0_pointers.c. */
(function (root) {
const LI = root.LI;
const H = (t, b) => `<h3 style="margin-top:0">${t}</h3>${b}`;
const C = s => LI.esc(s);

/* ---- Il programma da seguire ---- */
const CODE = ['int voto = 8;', 'int anni = 15;', 'printf("&voto = %p\\n", &voto);', 'printf("&anni = %p\\n", &anni);',
  'int *pv;', 'pv = &voto;', 'printf("pv = %p\\n", pv);'].map(C);
const MEM = [{ a: '0x1000', n: 'voto' }, { a: '0x1004', n: 'anni' }, { a: '0x1008', n: 'pv', ptr: 1 }];
const STEPS = LI.codeTrace.record((s, v, print) => {
  v.voto = 8; s(0, 'Il computer crea <code>voto</code> e ci mette 8. Un <code>int</code> occupa 4 celle: sopra la scatola c\'è l\'indirizzo della prima, <code>0x1000</code>.', 'voto');
  v.anni = 15; s(1, 'Crea <code>anni</code>. Le 4 celle di voto vanno da <code>0x1000</code> a <code>0x1003</code>, quindi anni comincia da <code>0x1004</code>.', 'anni');
  print('&voto = 0x1000\n'); s(2, '<code>&amp;voto</code> vuol dire «<b>l\'indirizzo di</b> voto». <code>%p</code> è il segnaposto per gli indirizzi. Stampa <code>0x1000</code>: il numero <b>sopra</b> la scatola, non quello dentro.');
  print('&anni = 0x1004\n'); s(3, 'Lo stesso per anni: stampa <code>0x1004</code>.');
  v.pv = '???'; s(4, '<code>int *pv;</code> crea un <b>puntatore</b>: una variabile che contiene un indirizzo. L\'asterisco <code>*</code> dice «pv è un puntatore»; <code>int</code> dice a cosa punterà: a un int. Un puntatore occupa 8 byte. Per ora dentro c\'è un valore a caso (lo vedi nella <a href="#m3">Missione 3</a>).', 'pv');
  v.pv = '0x1000'; s(5, '<code>pv = &amp;voto;</code> mette in pv l\'indirizzo di voto. Ora pv <b>punta a</b> voto: sotto la scatola di voto compare la freccia <b style="color:var(--addr)">↑ pv</b>.', 'pv');
  print('pv = 0x1000\n'); s(6, 'Stampa il valore di pv: è lo stesso numero di <code>&amp;voto</code>. Il programma è finito.');
});

/* ---- La verifica: un altro programma, altre scatole ---- */
const PROG = ['int passi = 300;', 'char lettera = \'K\';', 'int *pp = &passi;'];
const CELLS = [{ a: '0x2000', n: 'pp', v: '0x2008', ptr: 1, id: 'pp' }, { a: '0x2008', n: 'passi', v: '300', id: 'passi' }, { a: '0x200C', n: 'lettera', v: "'K'", id: 'lettera' }];
const PARTS = { pp: { name: 'pp' }, passi: { name: 'passi' }, lettera: { name: 'lettera' } };
const WHAT = {
 pp: 'Contiene <code>0x2008</code>: un indirizzo. È un puntatore a int (<code>int *pp</code>). La freccia <b style="color:var(--addr)">↑ pp</b> è sotto la scatola che ha quell\'indirizzo.',
 passi: 'Un <code>int</code> che vale 300. Il suo indirizzo, scritto sopra, è <code>0x2008</code>.',
 lettera: 'Un <code>char</code> che vale <code>\'K\'</code>. Occupa una cella sola, all\'indirizzo <code>0x200C</code>.' };
const CHECKS = [
 { q: '<b>Clicca la variabile che contiene un indirizzo.</b>', a: ['pp'],
   why: { passi: 'Dentro passi c\'è 300: un numero di passi. L\'indirizzo di passi è scritto <b>sopra</b> la scatola, non dentro.', lettera: 'Dentro lettera c\'è un carattere, <code>\'K\'</code>.' },
   ex: 'Un altro esempio: nella rubrica, accanto a «Marta» c\'è «via Roma 3». La via non è Marta: dice dove trovarla.',
   ok: 'Giusto: pp contiene <code>0x2008</code>. È un puntatore.' },
 { q: 'Ora le frecce non ci sono più. pp contiene <code>0x2008</code>: <b>clicca la variabile a cui punta.</b>', a: ['passi'],
   why: { pp: 'L\'indirizzo di pp è <code>0x2000</code>, quello scritto sopra. Il valore dentro, <code>0x2008</code>, dice dove guardare: cerca la scatola che ha sopra <code>0x2008</code>.', lettera: 'Sopra lettera c\'è <code>0x200C</code>, non <code>0x2008</code>.' },
   ex: 'Un altro esempio: un biglietto dice «armadietto 12». Non apri l\'armadietto dove hai trovato il biglietto: cerchi quello con il numero 12.',
   ok: 'Giusto: sopra passi c\'è <code>0x2008</code>. pp punta a passi.' },
 { q: 'Il programma fa <code>printf("%p\\n", &amp;passi);</code>. <b>Clicca la scatola che contiene lo stesso numero</b> che stampa.', a: ['pp'],
   why: { passi: 'Dentro passi c\'è 300. <code>&amp;passi</code> è il suo <b>indirizzo</b>: <code>0x2008</code>. Quel numero è scritto sopra passi, e dentro un\'altra scatola.', lettera: 'Dentro lettera c\'è <code>\'K\'</code>.' },
   ex: 'Un altro esempio: il numero di una stanza d\'albergo è sulla porta, non dentro la stanza. Ma puoi scriverlo su un biglietto: il biglietto contiene il numero.',
   ok: 'Giusto: <code>&amp;passi</code> vale <code>0x2008</code>, proprio il valore di pp, perché <code>pp = &amp;passi</code>.' },
 { q: 'Vuoi un puntatore <code>char *pl;</code>. <b>Clicca la sola variabile</b> il cui indirizzo puoi mettere in pl.', a: ['lettera'],
   why: { passi: 'passi è un <code>int</code>: il suo indirizzo va in un <code>int *</code>, come pp.', pp: 'pp è un puntatore a int, non un char: il suo indirizzo va in un altro tipo di puntatore.' },
   ex: 'Un altro esempio: un portapenne ha i buchi tondi. Ci entrano le penne, non le gomme: ogni contenitore è fatto per una cosa.',
   ok: 'Giusto: lettera è un <code>char</code>, quindi <code>char *pl = &amp;lettera;</code> va bene.' }];

LI.mission('c-puntatori', {
  id: 'm1', num: 1, nav: 'Indirizzi', title: 'Indirizzi e puntatori',
  desc: 'L\'indirizzo di una variabile, l\'operatore &, e una variabile che contiene un indirizzo: il puntatore.',
  html: String.raw`
 <h1>Missione 1 · Indirizzi e puntatori</h1>
 <div class="goals"><h3>Cosa imparerai</h3><ul>
  <li>Ogni variabile ha un <b>indirizzo</b>: <code>&amp;x</code> vuol dire «l'indirizzo di x».</li>
  <li>Come si stampa un indirizzo, con <code>%p</code>.</li>
  <li>Cos'è un <b>puntatore</b>: una variabile che contiene un indirizzo. Si dichiara con <code>*</code>.</li></ul></div>

 <p>Nella <a href="?progetto=c-dati#m1">Missione 1 di Dati e operatori</a> hai visto che la memoria è fatta di celle, e che ogni cella ha un indirizzo. Ogni variabile occupa delle celle: il suo indirizzo è quello della prima.</p>
 <p>Un <b>puntatore</b> è una variabile che contiene un indirizzo. <b>È come una freccia</b>: indica un'altra scatola. Nei disegni la freccia è la scritta <b style="color:var(--addr)">↑ nome</b> sotto la scatola indicata. Segui il programma con «Avanti».</p>
 <div id="g-p1a"></div>

 <div class="card lock" data-until="p1-addr"><p style="margin:0">La parte successiva si apre quando finisci <b>Le frecce</b>, qui sopra.</p></div>
 <div data-after="p1-addr">
  <div class="card"><h3 style="margin-top:0">Prova sulla macchina vera</h3>
   <p>In laboratorio, nella cartella <code>/lab/6_pointers</code>, c'è <code>0_pointers.c</code>.</p>
   <ol><li>Leggilo con vim. Ci sono due variabili, <code>i</code> e <code>j</code>, e due puntatori, <code>p</code> e <code>q</code>. A chi punta p? E q?</li>
    <li>Compilalo in <code>bin</code> e avvialo. La riga <code>getchar();</code> fa aspettare il programma: premi Invio per farlo continuare.</li>
    <li>Confronta i numeri: quali indirizzi stampati sono uguali tra loro?</li>
    <li>Avvialo una seconda volta. Gli indirizzi sono gli stessi di prima? E 42 e 107?</li></ol>
   <p>Le righe con <code>*p</code> e <code>*q</code> le capisci nella Missione 2: per ora guarda solo gli indirizzi.</p>
   <details><summary>Se ti blocchi</summary><p><code>p = &amp;i</code>, quindi p punta a i; q punta a j. Il valore stampato di p è uguale a <code>&amp;i</code>, quello di q è uguale a <code>&amp;j</code>. L'ultima riga scrive «p =» ma stampa q: è un errore di battitura nel programma. Di solito gli indirizzi cambiano a ogni avvio, perché il sistema operativo mette il programma in un posto diverso della memoria; 42 e 107 restano uguali.</p></details></div>

  <details class="cpp"><summary>E in C++?</summary><div>
   <p>I puntatori si scrivono allo stesso modo. Il C++ ha anche il <b>riferimento</b> (<code>int &amp;r = voto;</code>): un altro nome per la stessa scatola, senza indirizzi da scrivere. Lo vedi in <a href="?progetto=cpp-base#m2">Dal C al C++, Missione 2</a>.</p></div></details>

  <details class="deep"><summary>Approfondimenti</summary><div>
   <h4>Dalla dispensa</h4>
   <blockquote>«Un puntatore è una variabile che contiene un indirizzo di memoria (di un'altra cella di memoria).»
    <cite>2cornot2c, <a href="https://github.com/TheBitPoets/2cornot2c#i-puntatori">I puntatori</a></cite></blockquote>
   <h4>Quanto è grande un puntatore</h4>
   <p>Tutti i puntatori hanno la stessa grandezza, qualunque sia il tipo a cui puntano: sulle macchine del laboratorio 8 byte (64 bit). Lo verifichi con <code>sizeof(int *)</code> e <code>sizeof(char *)</code>. Il tipo (<code>int *</code>, <code>char *</code>) serve a sapere <b>cosa</b> c'è all'indirizzo: lo usi nella Missione 2 e nella Missione 5.</p>
   <h4>Dove mette le variabili il computer</h4>
   <p>Il computer sceglie dove mettere ogni variabile: non sempre nell'ordine in cui le scrivi, e a volte lascia qualche cella vuota tra una e l'altra. Per questo nella verifica pp viene prima di passi, anche se nel programma è scritto dopo.</p>
   <h4>Per chi conosce le coordinate</h4>
   <p>Un indirizzo è come la coordinata di un punto su una retta: le celle sono i punti, in ordine. Il puntatore non è il punto: è una variabile che contiene la sua coordinata.</p></div></details>

  <div class="remember"><h3>Ricorda</h3><ul>
   <li><code>&amp;x</code> = l'indirizzo di x. Si stampa con <code>%p</code>.</li>
   <li><code>int *p;</code> = p è un <b>puntatore</b> a int: contiene l'indirizzo di un int.</li>
   <li><code>p = &amp;x;</code> = ora p <b>punta a</b> x.</li>
   <li>L'indirizzo è scritto <b>sopra</b> la scatola; il valore è <b>dentro</b>.</li></ul></div>
 </div>
`,
  init() {
    const { $, gameBox } = LI;
    $('#g-p1a').innerHTML = gameBox('p1-addr', 'm1', 'Le frecce', 'Premi «Avanti» fino alla fine. Poi la verifica su un altro programma.');
    const G = $('#g-p1a .gb');
    G.innerHTML = `<div class="trace"></div><div class="tgame" hidden><h4>Ora tocca a te</h4><p>Un altro programma:</p>${LI.codeTrace.pic(PROG, 'Il programma della verifica')}<p>Qui sotto c'è la sua memoria. Clicca ogni scatola e leggi cosa contiene. Poi la verifica.</p><div class="tg"></div></div>`;
    const show = () => { G.querySelector('.tgame').hidden = false; };
    LI.codeTrace(G.querySelector('.trace'), { code: CODE, runs: [{ label: 'Avvia', steps: STEPS }], mem: (v, hi) => LI.memBoxes(LI.memBoxes.of(MEM, v, hi)), onEnd: show });
    if (LI.hasStar('p1-addr')) show();
    const tg = G.querySelector('.tg');
    LI.exploreCheck(tg, {
      svg: LI.memBoxes(CELLS, 'La memoria del programma della verifica'), parts: PARTS, checks: CHECKS, star: 'p1-addr', bar: false,
      start: '<p style="margin:0">Comincia da pp.</p>',
      show: k => H(PARTS[k].name, `<p style="margin:0">${WHAT[k]}</p>`),
      onCheck: () => tg.classList.add('noarrow'),
      done: '<p><b>Sai cos\'è un puntatore.</b> Sotto trovi la prova sulla macchina vera.</p>' });
  },
});
})(typeof window !== 'undefined' ? window : globalThis);
