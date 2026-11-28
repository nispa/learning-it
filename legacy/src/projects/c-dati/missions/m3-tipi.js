/* Missione 3 di «Dati e operatori»: i tipi interi (dispensa: Tipi di dato, int, Stampare int,
   Altri tipi interi, Stampare altri tipi di interi, Overflow int).
   Le dimensioni sono quelle della macchina del corso (Ubuntu a 64 bit): short 2, int 4, long 8, long long 8 byte.
   Metafora dichiarata, una sola, quella della dispensa: l'overflow è come il contachilometri che torna a zero.
   1. Quanto è grande ogni tipo: le celle che occupa, i numeri che contiene                  -> stella d3-size
   2. Il segnaposto giusto per printf: %d %u %hd %ld %lld %x                                 -> stella d3-fmt
   3. L'overflow: le 16 sequenze di 4 bit in cerchio, come il rullo di un contachilometri     -> stella d3-over */
(function (root) {
const LI = root.LI;
const H = (t, b) => `<h3 style="margin-top:0">${t}</h3>${b}`;
// I numeri da/a, con i punti delle migliaia e la lettura a parole (LI.num).
const range = (bytes, uns) => { const b = BigInt(bytes * 8); return uns ? ['0', LI.num(2n ** b - 1n)] : [LI.num(-(2n ** (b - 1n))), LI.num(2n ** (b - 1n) - 1n)]; };

/* ---- 1. Quanto è grande ogni tipo ---- */
const TYPES = {
 short:{name:'short',bytes:2,what:'Per numeri piccoli, quando vuoi risparmiare memoria.'},
 int:{name:'int',bytes:4,what:'Il tipo di tutti i giorni per i numeri interi. Lo usi se non hai motivi per sceglierne un altro.'},
 uint:{name:'unsigned int',bytes:4,uns:1,what:'Come <code>int</code>, ma <b>senza segno</b> (<a href="#m2">Missione 2</a>): niente negativi, e quindi arriva al doppio più in alto. Adatto per contare.'},
 long:{name:'long',bytes:8,what:'Per numeri molto grandi. Qui è di 8 byte; su altri computer può essere di 4.'},
 llong:{name:'long long',bytes:8,what:'Sempre almeno 8 byte (64 bit), su qualunque computer.'}};
const TYPE_CHECKS = [
 { q: '<b>Clicca il tipo</b> che occupa 2 celle.', a: ['short'],
   why: { int: '<code>int</code> occupa 4 celle.', uint: '<code>unsigned int</code> occupa 4 celle, come <code>int</code>.', long: '<code>long</code> qui occupa 8 celle.', llong: '<code>long long</code> occupa 8 celle.' },
   ex: 'Un altro esempio: per le bottiglie ci sono quelle da mezzo litro, da uno e da due. Scegli la grandezza secondo quanto ti serve.',
   ok: 'Giusto: <code>short</code>, 2 byte = 16 bit.' },
 { q: 'Un programma conta i visitatori di un sito: mai numeri negativi, e possono essere più di due miliardi. <b>Clicca il tipo da 4 byte</b> che ci arriva.', a: ['uint'],
   why: { int: 'Con 4 byte e il segno, <code>int</code> arriva a poco più di due miliardi: i posti per i negativi qui sono sprecati.', short: '<code>short</code> arriva solo a 32.767 (circa 33 mila).', long: '<code>long</code> va bene, ma occupa 8 byte: cerchiamo un tipo da 4.', llong: '<code>long long</code> occupa 8 byte: cerchiamo un tipo da 4.' },
   ex: 'Un altro esempio: un termometro ha anche i gradi sotto zero; un contapassi no, e con le stesse cifre arriva più in alto.',
   ok: 'Giusto: <code>unsigned int</code> va da 0 a 4.294.967.295, circa 4 miliardi.' },
 { q: '<b>Clicca un tipo</b> che occupa 8 celle.', a: ['long', 'llong'],
   why: { short: '<code>short</code> occupa 2 celle.', int: '<code>int</code> occupa 4 celle.', uint: '<code>unsigned int</code> occupa 4 celle.' },
   ex: 'Un altro esempio: un furgone e un camion portano tutti e due tanto, anche se hanno nomi diversi.',
   ok: 'Giusto: qui <code>long</code> e <code>long long</code> sono tutti e due di 8 byte.' }];
const typePic = () => `<div class="typerow" role="group" aria-label="I tipi interi">${Object.entries(TYPES).map(([k, t]) =>
  `<button class="obox part" data-p="${k}" tabindex="0"><h4>${t.name}</h4></button>`).join('')}</div>
  <div class="memrow tmem" aria-hidden="true">${[...Array(8)].map(() => '<div class="memcol"><div class="memcell"></div></div>').join('')}</div>`;

/* ---- 2. Il segnaposto giusto ---- */
const FMT = {
 d:{name:'%d',type:'<code>int</code>',what:'<code>%d</code> (d come <i>decimal</i>): un <code>int</code>, scritto in decimale.'},
 u:{name:'%u',type:'<code>unsigned int</code>',what:'<code>%u</code> (u come <i>unsigned</i>): un <code>unsigned int</code>, letto senza segno.'},
 hd:{name:'%hd',type:'<code>short</code>',what:'<code>%hd</code> (h come <i>half</i>, metà): uno <code>short</code>.'},
 ld:{name:'%ld',type:'<code>long</code>',what:'<code>%ld</code> (l come <i>long</i>): un <code>long</code>.'},
 lld:{name:'%lld',type:'<code>long long</code>',what:'<code>%lld</code>: un <code>long long</code>. Due <i>l</i>, come le due parole.'},
 x:{name:'%x',type:'un numero da scrivere in esadecimale',what:'<code>%x</code>: scrive il numero in <b>esadecimale</b> (<a href="#m1">Missione 1</a>). Il numero viene letto senza segno.'}};
const fmtWhy = (ok, v, t) => Object.fromEntries(Object.keys(FMT).filter(k => !ok.includes(k)).map(k => [k, `<code>${FMT[k].name}</code> è il segnaposto per ${FMT[k].type}, ma <code>${v}</code> è ${t}. Con il segnaposto sbagliato <code>printf</code> legge i bit nel modo sbagliato.`]));
const FMT_CHECKS = [
 { q: '<code>long distanza = 384400;</code> (i km dalla Terra alla Luna: circa 384 mila). <b>Clicca il segnaposto</b> per stamparla.', a: ['ld'], why: fmtWhy(['ld'], 'distanza', 'un <code>long</code>'),
   ex: 'Un altro esempio: per aprire una porta serve la chiave di quella porta. Una chiave simile entra, ma non gira.',
   ok: 'Giusto: <code>printf("%ld\\n", distanza);</code>' },
 { q: '<code>unsigned int visite = 3000000000;</code> (3 miliardi) <b>Clicca il segnaposto</b> per stamparla in decimale.', a: ['u'], why: fmtWhy(['u'], 'visite', 'un <code>unsigned int</code>'),
   ex: 'Un altro esempio: lo stesso orario, 15:00, letto da chi usa le 12 ore sembra «3». Bisogna leggerlo nel modo giusto.',
   ok: 'Giusto: con <code>%d</code> uscirebbe un numero negativo, perché leggerebbe i bit con segno (<a href="#m2">Missione 2</a>).' },
 { q: '<code>int colore = 255;</code> Vuoi vederlo <b>in esadecimale</b>. <b>Clicca il segnaposto.</b>', a: ['x'], why: { ...fmtWhy(['x', 'd'], 'colore', 'un <code>int</code>'), d: '<code>%d</code> va bene per un <code>int</code>, ma lo scrive in decimale: 255. Tu lo vuoi in esadecimale.' },
   ex: 'Un altro esempio: la stessa ora si può dire «le quindici» o «le tre del pomeriggio». Il segnaposto sceglie in che modo dirla.',
   ok: 'Giusto: <code>printf("%x\\n", colore);</code> scrive <code>ff</code>.' }];
const fmtPic = () => `<div class="code fcode" role="group" aria-label="I segnaposto di printf"><div class="ln"><span class="tx">printf("${Object.entries(FMT).map(([k, f]) => `<button class="vbtn part" data-p="${k}" tabindex="0">${f.name}</button>`).join(' ')}\\n", ...);</span></div></div>`;

/* ---- 3. L'overflow ---- */
const SEQ = [...Array(16)].map((_, u) => u.toString(2).padStart(4, '0'));
const uns = s => parseInt(s, 2), sig = s => uns(s) - (s[0] === '1' ? 16 : 0), num = v => (v < 0 ? `−${-v}` : `${v}`);
const next = s => SEQ[(uns(s) + 1) % 16];
const RING = Object.fromEntries(SEQ.map(s => [`r${s}`, { name: s }]));
const ringWhy = (ans, from) => Object.fromEntries(SEQ.filter(s => s !== ans).map(s => [`r${s}`, `Con +1 il contachilometri avanza di <b>un solo</b> scatto: da <code>${from}</code> va alla casella subito dopo, in senso orario. <code>${s}</code> non è quella.`]));
const RING_CHECKS = [
 { q: 'Il contatore è a <code>0111</code>: con segno vale 7, il più grande. Aggiungi 1. <b>Clicca dove arriva.</b>', a: ['r1000'], why: ringWhy('1000', '0111'),
   ex: 'Un altro esempio: un orologio digitale da cucina arriva a 59 minuti e poi torna a 00. Non mostra 60: le cifre non bastano.',
   ok: 'Giusto: <code>1000</code>. Con segno, da 7 si passa a <b>−8</b>: è l\'overflow.' },
 { q: 'Ora il contatore è a <code>1111</code>, letto <b>senza segno</b>: vale 15, il più grande. Aggiungi 1. <b>Clicca dove arriva.</b>', a: ['r0000'], why: ringWhy('0000', '1111'),
   ex: 'Un altro esempio: il contachilometri di una bicicletta a 4 cifre, dopo 9999 segna 0000.',
   ok: 'Giusto: <code>0000</code>. Il quinto bit, quello che servirebbe, non c\'è: senza segno da 15 si torna a 0.' },
 { q: 'Il contatore è a <code>1111</code>, letto <b>con segno</b>: vale −1. Aggiungi 1. <b>Clicca dove arriva.</b>', a: ['r0000'], why: ringWhy('0000', '1111'),
   ex: 'Un altro esempio: in ascensore, dal piano −1 sali di uno e sei al piano terra, lo 0.',
   ok: 'Giusto: <code>0000</code>, cioè 0. Qui non c\'è nessun salto: −1 + 1 = 0.' }];
const ringPic = () => `<div class="ring" role="group" aria-label="Le 16 sequenze di 4 bit in cerchio">${SEQ.map((s, i) => {
  const a = (i / 16) * 2 * Math.PI - Math.PI / 2;
  return `<button class="seqcell part" data-p="r${s}" tabindex="0" style="left:${(50 + 41 * Math.cos(a)).toFixed(1)}%;top:${(50 + 41 * Math.sin(a)).toFixed(1)}%" aria-label="${s.split('').join(' ')}">${s}</button>`;
}).join('')}<span class="ringc" aria-hidden="true">+1<br>↻</span></div>`;

LI.mission('c-dati', {
  id: 'm3', num: 3, nav: 'Tipi interi', title: 'I tipi interi',
  desc: 'short, int, unsigned, long: quanta memoria occupano. Il segnaposto giusto per printf. L\'overflow.',
  html: String.raw`
 <h1>Missione 3 · I tipi interi</h1>
 <div class="goals"><h3>Cosa imparerai</h3><ul>
  <li>I tipi per i numeri interi: <code>short</code>, <code>int</code>, <code>unsigned int</code>, <code>long</code>, <code>long long</code>.</li>
  <li>Il <b>segnaposto</b> giusto di <code>printf</code> per ogni tipo.</li>
  <li>Cosa succede quando un numero è troppo grande per il suo tipo: l'<b>overflow</b>.</li></ul></div>

 <p>Il <b>tipo</b> di una variabile decide quante celle occupa (<a href="#m1">Missione 1</a>) e come si leggono i suoi bit, con o senza segno (<a href="#m2">Missione 2</a>). Più celle vuol dire più bit, quindi numeri più grandi. Le grandezze qui sotto sono quelle della macchina del corso. Clicca ogni tipo e guarda quante celle occupa.</p>
 <div id="g-d3a"></div>

 <div class="card lock" data-until="d3-size"><p style="margin:0">La parte successiva si apre quando finisci <b>Quanto è grande ogni tipo</b>, qui sopra.</p></div>
 <div data-after="d3-size">
  <h2>Il segnaposto giusto</h2>
  <p>In <code>printf("%d\n", x);</code> il pezzo <code>%d</code> si chiama <b>segnaposto</b>: è il posto dove <code>printf</code> scrive il valore di <code>x</code>. Il segnaposto dice anche <b>come leggere i bit</b> di <code>x</code>: per questo deve andare d'accordo con il tipo. Clicca ogni segnaposto.</p>
  <div id="g-d3b"></div>
  <div class="card lock" data-until="d3-fmt"><p style="margin:0">La parte successiva si apre quando finisci <b>Il segnaposto giusto</b>, qui sopra.</p></div>
 </div>

 <div data-after="d3-fmt">
  <h2>L'overflow</h2>
  <p>Un tipo ha un numero più grande: oltre non può andare, perché i bit sono finiti. Se aggiungi 1 al più grande, succede l'<b>overflow</b> (in inglese «traboccare»). <b>È come il contachilometri di un'auto:</b> arrivato a 9999 non segna 10000, ricomincia da 0000. Qui il contachilometri ha 4 bit: le 16 sequenze sono in cerchio e +1 fa un passo in senso orario. Clicca qualche sequenza.</p>
  <div id="g-d3c"></div>
 </div>

 <div data-after="d3-over">
  <div class="card"><h3 style="margin-top:0">Prova sulla macchina vera</h3>
   <p>In laboratorio vai nella cartella <code>/lab/3_datatype</code>.</p>
   <ol><li>Apri <code>print_others_ints.c</code>: ogni riga stampa la stessa variabile due volte, con il segnaposto giusto e con uno sbagliato. Prima di avviarlo, prova a dire quali righe daranno numeri strani.</li>
    <li>Compilalo in <code>bin</code> e avvialo. Guarda la riga di <code>big</code>: 65537 con <code>%hd</code> diventa 1. Perché? Aiuto: 65537 = 65536 + 1, e uno <code>short</code> ha 16 bit.</li>
    <li>Scrivi un programma tuo con <code>int i = 2147483647;</code> (circa 2 miliardi: il più grande <code>int</code>) e stampa <code>i</code> e <code>i + 1</code>. Cosa esce?</li></ol>
   <details><summary>Se ti blocchi</summary><p>Con 16 bit si arriva a 65535: 65536 è il «giro completo» del contachilometri, e resta 1. 2147483647 è il più grande <code>int</code>: +1 fa il giro e diventa il più piccolo, −2147483648.</p></details></div>

  <details class="cpp"><summary>E in C++?</summary><div>
   <p>I tipi interi sono gli stessi, con le stesse grandezze. In più c'è <code>bool</code>.</p>
   <p style="margin:0">Con <code>std::cout</code> non ci sono segnaposto: <code>cout</code> riconosce il tipo da solo, quindi il problema del segnaposto sbagliato non c'è (<a href="?progetto=cpp-base#m1">Dal C al C++, Missione 1</a>). Il numero più grande di un tipo si chiede con <code>std::numeric_limits&lt;int&gt;::max()</code>.</p></div></details>

  <details class="deep"><summary>Approfondimenti</summary><div>
   <h4>Dalla dispensa</h4>
   <blockquote>«La rappresentazione dei numeri interi si comporta come un odometro»
    <cite>2cornot2c, <a href="https://github.com/TheBitPoets/2cornot2c#overflow-int">Overflow int</a></cite></blockquote>
   <p>L'odometro è il contachilometri. La dispensa mostra anche i numeri veri con 32 bit: <code>2147483647 + 1</code> (circa 2 miliardi) con segno diventa <code>-2147483648</code> (circa meno 2 miliardi); <code>4294967295 + 1</code> (circa 4 miliardi) senza segno diventa <code>0</code>.</p>
   <h4>Le grandezze cambiano da un computer all'altro</h4>
   <p>Lo standard del C dice solo che <code>int</code> ha almeno 16 bit, che <code>short</code> non è più grande di <code>int</code>, che <code>long</code> non è più piccolo di <code>int</code> e che <code>long long</code> ha almeno 64 bit. Per sapere le grandezze vere sul tuo computer usa <code>sizeof</code>: <code>printf("%zu\n", sizeof(long));</code> (<code>%zu</code> è il segnaposto per il risultato di <code>sizeof</code>).</p>
   <h4>Per il docente: l'overflow con segno</h4>
   <p>Per i tipi <b>senza segno</b> il giro del contachilometri è una regola del C. Per i tipi <b>con segno</b> no: lo standard lo chiama «comportamento non definito». Sul computer del corso di solito si vede il giro, ma il compilatore può ottimizzare il codice come se l'overflow non potesse mai succedere. Per contare oltre il limite si usa un tipo più grande.</p>
   <h4>Altri tipi</h4>
   <p>Oltre agli interi il C ha <code>float</code> e <code>double</code>, per i numeri con la virgola, e <code>char</code>, che vedi nella Missione 5.</p></div></details>

  <div class="remember"><h3>Ricorda</h3><ul>
   <li>Sulla macchina del corso: <code>short</code> 2 byte, <code>int</code> 4, <code>long</code> e <code>long long</code> 8. <code>unsigned</code> = senza segno, arriva più in alto.</li>
   <li>Segnaposto: <code>%d</code> int, <code>%u</code> unsigned, <code>%hd</code> short, <code>%ld</code> long, <code>%lld</code> long long, <code>%x</code> esadecimale.</li>
   <li>Segnaposto sbagliato = bit letti nel modo sbagliato = numero strano.</li>
   <li><b>Overflow</b>: oltre il più grande si ricomincia dal più piccolo, come un contachilometri.</li></ul></div>
 </div>
`,
  init() {
    const { $, gameBox } = LI;

    /* ---- 1. Quanto è grande ogni tipo ---- */
    $('#g-d3a').innerHTML = gameBox('d3-size', 'm3', 'Quanto è grande ogni tipo', 'Clicca ogni tipo. Poi fai la verifica.');
    const A = $('#g-d3a .gb');
    const fill = k => A.querySelectorAll('.tmem .memcol').forEach((c, i) => c.classList.toggle('used', !!k && i < TYPES[k].bytes));
    LI.exploreCheck(A, {
      svg: typePic(), parts: TYPES, checks: TYPE_CHECKS, star: 'd3-size', bar: false, wide: true,
      start: '<p style="margin:0">Comincia da <code>short</code>.</p>',
      // Durante la verifica le celle colorate darebbero la risposta: si svuotano.
      onCheck: () => fill(null),
      show: k => { const t = TYPES[k], [lo, hi] = range(t.bytes, t.uns); fill(k);
        return H(`<code>${t.name}</code>`, `<p>${t.bytes} byte = ${t.bytes * 8} bit: le celle colorate qui sotto.</p><p>Numeri da <b>${lo}</b> a <b>${hi}</b>.</p><p style="margin:0">${t.what}</p>`); },
      done: '<p><b>Sai quanto è grande ogni tipo intero.</b> Sotto si è aperta la parte successiva.</p>' });

    /* ---- 2. Il segnaposto giusto ---- */
    $('#g-d3b').innerHTML = gameBox('d3-fmt', 'm3', 'Il segnaposto giusto', 'Clicca ogni segnaposto. Poi fai la verifica.');
    LI.exploreCheck($('#g-d3b .gb'), {
      svg: fmtPic(), parts: FMT, checks: FMT_CHECKS, star: 'd3-fmt', bar: false, wide: true,
      start: '<p style="margin:0">Comincia da <code>%d</code>, il più usato.</p>',
      show: k => H(`<code>${FMT[k].name}</code>`, `<p style="margin:0">${FMT[k].what}</p>`),
      done: '<p><b>Sai scegliere il segnaposto.</b> Sotto si è aperta la parte successiva.</p>' });

    /* ---- 3. L'overflow ---- */
    $('#g-d3c').innerHTML = gameBox('d3-over', 'm3', 'Il contachilometri', 'Clicca qualche sequenza: vedi quanto vale e dove va con +1. Poi la verifica.');
    LI.exploreCheck($('#g-d3c .gb'), {
      svg: ringPic(), parts: RING, checks: RING_CHECKS, star: 'd3-over', bar: false, wide: true, need: 4,
      start: '<p style="margin:0">Comincia da <code>0000</code>, in alto, e segui il giro.</p>',
      show: k => { const s = RING[k].name, n = next(s);
        // Una tabellina «adesso / dopo +1»: il salto, se c'è, è segnato nella riga dove avviene.
        const jumpU = uns(n) === 0, jumpS = sig(n) === -8, mark = j => j ? ' <b class="jump">← salto</b>' : '';
        return H(`Il contatore è a <code>${s}</code>`, `<table class="rtable ringt"><tr><th></th><th>adesso</th><th>dopo +1</th></tr>
          <tr><td>i bit</td><td class="mono">${s}</td><td class="mono">${n}</td></tr>
          <tr><td>senza segno</td><td>${uns(s)}</td><td>${uns(n)}${mark(jumpU)}</td></tr>
          <tr><td>con segno</td><td>${num(sig(s))}</td><td>${num(sig(n))}${mark(jumpS)}</td></tr></table>`
          + (jumpU ? '<p style="margin:0">Senza segno il contatore <b>fa il giro</b>: da 15, il più grande, torna a 0.</p>'
            : jumpS ? '<p style="margin:0">Con segno il contatore <b>fa il giro</b>: da 7, il più grande, salta a −8, il più piccolo.</p>'
            : '<p style="margin:0">Nessun salto: tutti e due i numeri crescono di 1.</p>')); },
      done: '<p><b>Sai cos\'è l\'overflow.</b> Sotto trovi la prova sulla macchina vera e il riassunto.</p>' });
  },
});
})((typeof window !== 'undefined' ? window : globalThis));
