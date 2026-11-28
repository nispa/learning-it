/* Missione 4 di «Dati e operatori»: cambiare tipo (dispensa: Estensione e Troncamento della
   rappresentazione binaria, Cast, Cast tra signed e unsigned).
   Metafora dichiarata, una sola: cambiare tipo è come travasare in un contenitore più grande o più piccolo.
   1. Allargare: passo a passo (5 e −5 in 16 bit: perché gli zeri non bastano), poi verifica    -> stella d4-ext
   2. Restringere: un numero di 16 bit in 8 bit; restano solo gli 8 bit a destra             -> stella d4-trunc
   3. Il cast: (tipo) davanti a un valore; esplicito e implicito                               -> stella d4-cast
   Poi la prova sulla macchina vera con mistero.c della dispensa (esercizio di previsione). */
(function (root) {
const LI = root.LI;
const H = (t, b) => `<h3 style="margin-top:0">${t}</h3>${b}`;
const cells = (bits, cls = '') => bits.split('').map(b => `<span class="xb ${cls}${b === '?' ? ' q' : ''}">${b}</span>`).join('');
const byte = n => (n & 255).toString(2).padStart(8, '0');

/* ---- 1. Allargare ----
   Prima un passo a passo con «Avanti» (perché ci sono posti nuovi, perché gli zeri vanno bene per 5 e non per −5),
   poi la verifica: il disegno mostra il byte della domanda, si clicca «Riempi con 0» o «Riempi con 1». */
const v8 = b => { const u = parseInt(b, 2); return u >= 128 ? u - 256 : u; };
const v16 = (b, signed) => { const u = parseInt(b.replace(/ /g, ''), 2); return signed && u >= 32768 ? u - 65536 : u; };
const EXT_STEPS = [
 { fill: '', old: '00000101', t: 'Il numero <b>5</b> sta in un byte: <code>00000101</code>.' },
 { fill: '????????', old: '00000101', t: 'Ora lo metti in uno <code>short</code>, che ha <b>16 bit</b>. Il byte va a destra. A sinistra ci sono <b>8 posti nuovi</b>.<br>Un bit non può restare vuoto: deve valere 0 oppure 1. Il computer deve scegliere cosa scriverci.<br>Una sola cosa conta: <b>il numero deve restare 5</b>.' },
 { fill: '00000000', old: '00000101', t: 'Il computer scrive <b>zeri</b>: <code>00000000 00000101</code>.<br>Gli zeri non aggiungono niente alla somma: vale ancora <b>5</b>. Bene.' },
 { fill: '', old: '11111011', t: 'Ora un numero negativo: <b>−5</b>, in un byte con segno, è <code>11111011</code> (−128 + 64 + 32 + 16 + 8 + 2 + 1, <a href="#m2">Missione 2</a>).' },
 { fill: '00000000', old: '11111011', bad: 1, t: 'Con gli zeri diventa <code>00000000 11111011</code> = <b>251</b>. Non è più −5!<br>Perché? In 16 bit il bit di segno è il <b>primo a sinistra</b>. Con gli zeri è diventato 0, quindi il numero è positivo.' },
 { fill: '11111111', old: '11111011', t: 'Il computer allora scrive <b>tutti 1</b>: <code>11111111 11111011</code> = <b>−5</b>. Giusto!<br>Ha copiato il bit di segno del byte (1) in tutti i posti nuovi.' },
 { fill: '', old: '', t: '<b>La regola</b>, in due righe:<br>• tipo <b>senza segno</b>: i posti nuovi sono sempre <b>0</b>;<br>• tipo <b>con segno</b>: i posti nuovi <b>copiano il bit di segno</b>. Negativo → tutti 1. Positivo → tutti 0.<br>Così il numero non cambia. Si chiama <b>estensione</b>.' }];
const FILL_CHECKS = [
 { byte: '11001000', signed: false, q: 'Un <code>unsigned char</code> (un byte senza segno) vale 200: <code>11001000</code>. Lo metti in un <code>unsigned short</code> (16 bit). <b>Clicca come riempi</b> gli 8 posti nuovi.', a: ['f0'],
   why: { f1: 'Il tipo è <b>senza segno</b>: non c\'è un bit di segno da copiare. Con tutti 1 il numero diventerebbe 65.480, non più 200.' },
   ex: 'Un altro esempio: se travasi un litro d\'acqua in una bottiglia da due litri, lo spazio in più resta vuoto. Vuoto, come gli zeri.',
   ok: 'Giusto: <code>00000000 11001000</code> = 200. Il numero non cambia.' },
 { byte: '11001000', signed: true, q: 'Un <code>char</code> <b>con segno</b> vale −56: <code>11001000</code>. Lo metti in uno <code>short</code> (16 bit, con segno). <b>Clicca come riempi</b> gli 8 posti nuovi.', a: ['f1'],
   why: { f0: 'Con gli zeri il primo bit a sinistra diventerebbe 0: il numero diventerebbe positivo, 200. Per un tipo con segno si copia il bit di segno, che qui è 1.' },
   ex: 'Un altro esempio: se ricopi un debito di −56 euro su un quaderno nuovo, il segno meno lo devi copiare, altrimenti diventa un credito.',
   ok: 'Giusto: il bit di segno è 1, quindi <code>11111111 11001000</code> = −56.' },
 { byte: '01100100', signed: true, q: 'Un <code>char</code> <b>con segno</b> vale 100: <code>01100100</code>. Lo metti in uno <code>short</code>. <b>Clicca come riempi</b> gli 8 posti nuovi.', a: ['f0'],
   why: { f1: 'Il tipo è con segno, quindi si copia il bit di segno. Ma qui il bit di segno è <b>0</b>: copiarlo vuol dire mettere zeri. Con tutti 1 diventerebbe <code>11111111 01100100</code> = −156.' },
   ex: 'Un altro esempio: copiare il segno di un numero positivo vuol dire non mettere nessun segno meno.',
   ok: 'Giusto: il bit di segno è 0, e copiarlo dà zeri: <code>00000000 01100100</code> = 100.' }];
const FILL_NAME = { f0: 'Riempi con 0', f1: 'Riempi con 1' };
const extPic = () => `<div class="xpic"><div class="xrow"><span class="xlab">posti nuovi</span><span class="xlab">il byte di partenza</span></div>
  <div class="xrow"><span class="xgrp xnew"></span><span class="xgrp xold"></span></div><p class="xval" aria-live="polite"></p></div>`;

/* ---- 2. Restringere ---- */
// Numeri di 16 bit messi in un unsigned char (8 bit): restano gli 8 bit a destra.
const TRUNC = {
 n100:{name:'100',v:100},
 n300:{name:'300',v:300},
 n256:{name:'256',v:256},
 n259:{name:'259',v:259}};
const bits16 = v => v.toString(2).padStart(16, '0');
const tWhy = (ans, what) => Object.fromEntries(Object.keys(TRUNC).filter(k => !ans.includes(k)).map(k => [k, `${TRUNC[k].v} = <code>${bits16(TRUNC[k].v).slice(0, 8)} ${byte(TRUNC[k].v)}</code>: restano gli 8 bit a destra, <code>${byte(TRUNC[k].v)}</code> = ${TRUNC[k].v & 255}. ${what}`]));
const TRUNC_CHECKS = [
 { q: '<b>Clicca il numero</b> che in un <code>unsigned char</code> resta uguale.', a: ['n100'], why: tWhy(['n100'], 'Il numero cambia.'),
   ex: 'Un altro esempio: un litro d\'acqua sta tutto in una bottiglia da un litro e mezzo. Due litri no: quello che avanza si perde.',
   ok: 'Giusto: 100 è minore di 256, quindi sta tutto negli 8 bit a destra. Il byte a sinistra era tutto 0.' },
 { q: '<b>Clicca il numero</b> che in un <code>unsigned char</code> diventa <b>0</b>.', a: ['n256'], why: tWhy(['n256'], 'Non è 0.'),
   ex: 'Un altro esempio: un contachilometri a 2 cifre che ha fatto 100 km segna 00: la cifra delle centinaia non c\'è.',
   ok: 'Giusto: 256 = <code>00000001 00000000</code>. Il byte che resta è tutto 0.' },
 { q: '<b>Clicca il numero</b> che diventa <b>3</b>: è l\'esempio della dispensa.', a: ['n259'], why: tWhy(['n259'], 'Non è 3.'),
   ex: 'Un altro esempio: di un orario come 26:00 un orologio da 24 ore tiene solo quello che avanza dopo un giro: le 2.',
   ok: 'Giusto: 259 = 256 + 3, e il 256 sta nel byte che si perde.' }];
const truncPic = () => `<div class="typerow" role="group" aria-label="Quattro numeri da mettere in 8 bit">${Object.entries(TRUNC).map(([k, t]) =>
  `<button class="obox part" data-p="${k}" tabindex="0"><h4>${t.name}</h4></button>`).join('')}</div>
  <div class="xpic tview"><div class="xrow"><span class="xlab">si perde</span><span class="xlab">resta nel char</span></div>
  <div class="xrow"><span class="xgrp xlost">${cells('????????')}</span><span class="xgrp">${cells('????????')}</span></div></div>`;

/* ---- 3. Il cast ---- */
const CODE = {
 l2:{name:'printf("%d\\n", a / b);',what:'<code>a</code> e <code>b</code> sono due <code>int</code>: anche il risultato di <code>/</code> (la divisione) è un <code>int</code>. 7 / 2 = 3,5, ma la parte dopo la virgola si butta: stampa <b>3</b>.'},
 l3:{name:'printf("%f\\n", a / (double) b);',what:'<code>(double)</code> è un <b>cast esplicito</b>: trasforma <code>b</code> in un <code>double</code>, un tipo per i numeri con la virgola. Ora la divisione è tra un <code>int</code> e un <code>double</code>, e il risultato è un <code>double</code>: stampa <b>3.500000</b> (<code>%f</code> è il segnaposto dei numeri con la virgola).'},
 l5:{name:'int t = (int) u;',what:'Cast esplicito da <code>unsigned int</code> a <code>int</code>. I 32 bit restano gli stessi (tutti 1 tranne l\'ultimo), ma ora si leggono <b>con segno</b>: da 4.294.967.294 (circa 4 miliardi) diventa <b>−2</b> (<a href="#m2">Missione 2</a>).'},
 l6:{name:'int t2 = u;',what:'Qui non c\'è nessun <code>(int)</code>, ma il tipo cambia lo stesso: il valore va in un <code>int</code>. È un <b>cast implicito</b>, cioè fatto dal compilatore senza scriverlo. Il risultato è lo stesso: <b>−2</b>.'}};
const CAST_CHECKS = [
 { q: '<b>Clicca la riga</b> che stampa <b>3</b>.', a: ['l2'],
   why: { l3: 'Questa ha il cast a <code>double</code>: stampa 3.500000.', l5: 'Questa non stampa niente: mette un valore in <code>t</code>.', l6: 'Questa non stampa niente: mette un valore in <code>t2</code>.' },
   ex: 'Un altro esempio: se dividi 7 biscotti tra 2 bambini e i biscotti non si spezzano, ognuno ne ha 3. Quello che avanza non conta.',
   ok: 'Giusto: tra due <code>int</code> la divisione butta la parte dopo la virgola.' },
 { q: '<b>Clicca la riga</b> dove il tipo cambia <b>senza</b> scrivere il cast.', a: ['l6'],
   why: { l2: 'Qui nessun valore cambia tipo: sono tutti <code>int</code>.', l3: 'Qui il cast c\'è, scritto: <code>(double)</code>.', l5: 'Qui il cast c\'è, scritto: <code>(int)</code>.' },
   ex: 'Un altro esempio: se versi l\'acqua di una bottiglia in un bicchiere, l\'acqua prende la forma del bicchiere anche se nessuno lo dice.',
   ok: 'Giusto: il valore di <code>u</code> va in un <code>int</code>, e il compilatore lo converte da solo.' },
 { q: '<b>Clicca la riga</b> con un cast esplicito che non cambia i bit, ma cambia il numero.', a: ['l5'],
   why: { l2: 'Qui non c\'è nessun cast.', l3: 'Qui il cast c\'è, ma i bit di un <code>double</code> sono fatti in un altro modo: cambiano anche i bit.', l6: 'Qui il cast non è scritto: è implicito.' },
   ex: 'Un altro esempio: la stessa parola «burro» in spagnolo vuol dire «asino». Le lettere sono le stesse, il significato cambia.',
   ok: 'Giusto: <code>(int) u</code> legge gli stessi 32 bit con segno: da circa 4 miliardi a −2.' }];
const castPic = () => {
  const b = k => `<button class="lnbtn part" data-p="${k}" tabindex="0">${LI.esc(CODE[k].name)}</button>`;
  const L = ['int a = 7, b = 2;', b('l2'), b('l3'), '', 'unsigned int u = 4294967294;', b('l5'), b('l6')];
  return `<div class="code fcode" role="group" aria-label="Righe con e senza cast">${L.map((l, i) => `<div class="ln"><span class="no">${i + 1}</span><span class="tx">${l}</span></div>`).join('')}</div>`;
};

LI.mission('c-dati', {
  id: 'm4', num: 4, nav: 'Cambiare tipo', title: 'Cambiare tipo',
  desc: 'Da un tipo piccolo a uno grande e viceversa: estensione e troncamento. Il cast, esplicito e implicito.',
  html: String.raw`
 <h1>Missione 4 · Cambiare tipo</h1>
 <div class="goals"><h3>Cosa imparerai</h3><ul>
  <li>Cosa succede ai bit quando un numero passa in un tipo <b>più grande</b>: l'<b>estensione</b>.</li>
  <li>E quando passa in un tipo <b>più piccolo</b>: il <b>troncamento</b>.</li>
  <li>Il <b>cast</b>: come si cambia tipo a un valore, e quando lo fa il compilatore da solo.</li></ul></div>

 <p>In questa missione usiamo anche il tipo <code>char</code>: occupa <b>1 byte</b>. Di solito contiene una lettera (lo vedi nella Missione 5), ma per il computer è un numero piccolo, con o senza segno come gli altri: <code>unsigned char</code> va da 0 a 255, <code>char</code> con segno da −128 a 127.</p>
 <p>Spesso un valore passa da un tipo all'altro: per esempio un <code>char</code> (1 byte) messo in uno <code>short</code> (2 byte). <b>È come travasare un liquido</b> in un contenitore più grande o più piccolo: nel più grande avanza spazio, nel più piccolo qualcosa può andare perso.</p>
 <h2>Allargare: l'estensione</h2>
 <p>Cosa succede quando un numero passa da 8 bit a 16 bit? Premi «Avanti»: il disegno si costruisce un passo alla volta.</p>
 <div id="g-d4a"></div>

 <div class="card lock" data-until="d4-ext"><p style="margin:0">La parte successiva si apre quando finisci <b>Allargare</b>, qui sopra.</p></div>
 <div data-after="d4-ext">
  <h2>Restringere: il troncamento</h2>
  <p>Ora al contrario: un numero di 16 bit va in un <code>unsigned char</code>, che ha solo 8 bit. Il computer tiene gli <b>8 bit a destra</b> e butta via quelli a sinistra. Se a sinistra c'era qualcosa, il numero cambia. Clicca ogni numero.</p>
  <div id="g-d4b"></div>
  <div class="card lock" data-until="d4-trunc"><p style="margin:0">La parte successiva si apre quando finisci <b>Restringere</b>, qui sopra.</p></div>
 </div>

 <div data-after="d4-trunc">
  <h2>Il cast</h2>
  <p>Per cambiare tipo a un valore si scrive il tipo nuovo tra parentesi, davanti: <code>(int) u</code>. Si chiama <b>cast esplicito</b>. A volte il tipo cambia anche senza scriverlo, per esempio quando metti un valore in una variabile di un altro tipo: è un <b>cast implicito</b>. Nell'esempio della dispensa, <code>8 / 5</code> tra due <code>int</code> fa 1, e con un cast fa 1,6. Clicca ogni riga con il bordo.</p>
  <div id="g-d4c"></div>
 </div>

 <div data-after="d4-cast">
  <div class="card"><h3 style="margin-top:0">Prova sulla macchina vera</h3>
   <p>In laboratorio, nella cartella <code>/lab/3_datatype</code>, c'è <code>mistero.c</code>. La dispensa lo propone come esercizio di <b>previsione</b>: prima si ragiona, poi si avvia. Dentro c'è uno <code>short</code> che vale −12345 e viene messo in un <code>unsigned</code>.</p>
   <ol><li>Apri il file con vim e leggilo. Lo <code>short</code> ha 16 bit, l'<code>unsigned</code> 32: i 16 bit nuovi con cosa si riempiono?</li>
    <li>Scrivi su un foglio cosa pensi che stampi. Basta dire: un numero piccolo o enorme? In esadecimale, comincia con <code>ffff</code> o con <code>0000</code>?</li>
    <li>Compilalo in <code>bin</code> e avvialo. Avevi ragione?</li>
    <li>Fai lo stesso con <code>troncamento_bit.c</code>.</li></ol>
   <details><summary>Se ti blocchi</summary><p>−12345 è negativo, quindi il bit di segno è 1: lo <code>short</code> è con segno e si copia il segno. I 16 bit nuovi sono tutti 1, cioè <code>ffff</code>. Poi i 32 bit si leggono <b>senza segno</b>: esce un numero enorme, 4.294.954.951 (circa 4 miliardi).</p></details></div>

  <div class="card"><h3 style="margin-top:0">Altre prove nella stessa cartella</h3>
   <p>Sempre in <code>/lab/3_datatype</code>. Per ogni file: leggilo, scrivi su un foglio cosa stamperà, poi compilalo e avvialo.</p>
   <ol><li><code>estensione_della_rappresentazione_binaria.c</code>: lo stesso −12345 passa in quattro variabili, con e senza segno, da 16 e da 32 bit. In quali righe l'esadecimale comincia con <code>ffff</code>? (<code>%#hx</code> stampa in esadecimale un numero di 16 bit.)</li>
    <li><code>cast_esplicito_implicito.c</code>: trova i cast scritti tra parentesi (espliciti) e quelli che fa il compilatore da solo (impliciti). Le righe che cominciano con <code>ux =</code> e <code>ux_ =</code> stampano gli stessi numeri?</li>
    <li><code>cast_tra_signed_unsigned.c</code> e <code>cast_tra_unsigned_signed.c</code>: i bit non cambiano, cambia la lettura. Quanto vale −27 letto senza segno in 16 bit? E 65.535 letto con segno?</li></ol>
   <details><summary>Se ti blocchi</summary><p>Estensione: comincia con <code>ffff</code> solo la riga di <code>x</code>, l'<code>int</code> con segno: si copia il bit di segno. L'<code>unsigned</code> <code>ux</code> si riempie di 0, e <code>printf</code> non scrive gli 0 davanti. Cast: esplicito o implicito, il risultato è lo stesso (−1 da 4.294.967.295). Con 16 bit le due letture differiscono di 65.536: −27 + 65.536 = 65.509, e 65.535 − 65.536 = −1.</p></details></div>

  <details class="cpp"><summary>E in C++?</summary><div>
   <p>Le regole sono le stesse. Il C++ ha anche un modo più chiaro di scrivere il cast: <code>static_cast&lt;int&gt;(u)</code> al posto di <code>(int) u</code>. Si vede meglio nel codice, ed è più facile cercarlo.</p>
   <p style="margin:0">E con le graffe il C++ blocca i travasi pericolosi: <code>char c{300};</code> è un errore, perché 300 non sta in un byte. Con <code>char c = 300;</code> invece il programma viene creato lo stesso: il troncamento avviene, al massimo con un warning.</p></div></details>

  <details class="deep"><summary>Approfondimenti</summary><div>
   <h4>Dalla dispensa</h4>
   <blockquote>«Per i numeri senza segno (positivi) basterà effettuare una zero extension: cioè porre a zero i k bit»
    <cite>2cornot2c, <a href="https://github.com/TheBitPoets/2cornot2c#estensione-rappresentazione-binaria-di-un-numero-intero">Estensione rappresentazione binaria di un numero intero</a></cite></blockquote>
   <blockquote>«Per i numeri con segno (complemento a 2) basterà effettuare una sign extension: cioè copiare nei nuovi k bit il valore contenuto nel MSB»
    <cite>2cornot2c, <a href="https://github.com/TheBitPoets/2cornot2c#estensione-rappresentazione-binaria-di-un-numero-intero">Estensione rappresentazione binaria di un numero intero</a></cite></blockquote>
   <h4>Per chi ragiona con le formule</h4>
   <p>Il troncamento a W bit di un numero senza segno è il resto della divisione per 2<sup>W</sup>: con 8 bit, 259 mod 256 = 3. È lo stesso «giro» del contachilometri della <a href="#m3">Missione 3</a>.</p>
   <h4>La conversione automatica</h4>
   <p>In un calcolo tra due tipi diversi, il C trasforma il più piccolo nel più grande: <code>int</code> e <code>double</code> danno un <code>double</code>. Per questo nella riga 3 basta il cast su <code>b</code>: anche <code>a</code> diventa <code>double</code> da solo.</p>
   <h4>Attenzione ai warning</h4>
   <p>Con l'opzione <code>-Wconversion</code> gcc avvisa di ogni cast implicito che può perdere bit, come <code>char c = un_int;</code>.</p></div></details>

  <div class="remember"><h3>Ricorda</h3><ul>
   <li><b>Allargare</b>: senza segno, i bit nuovi sono 0; con segno, si copia il bit di segno. Il numero resta uguale.</li>
   <li><b>Restringere</b>: restano solo i bit a destra. Se il numero non ci sta, cambia.</li>
   <li><b>Cast esplicito</b>: <code>(tipo) valore</code>. <b>Cast implicito</b>: il compilatore cambia tipo da solo, per esempio nell'assegnamento.</li>
   <li>Tra due <code>int</code>, <code>/</code> butta la parte dopo la virgola: <code>7 / 2</code> fa 3.</li></ul></div>
 </div>
`,
  init() {
    const { $, gameBox, num } = LI;

    /* ---- 1. Allargare: passo a passo, poi verifica ---- */
    $('#g-d4a').innerHTML = gameBox('d4-ext', 'm4', 'Allargare', 'Premi «Avanti» fino alla fine. Poi la verifica: per ogni byte scegli come riempire i posti nuovi.');
    const A = $('#g-d4a .gb');
    A.innerHTML = `${extPic()}<div class="row"><button class="btn ghost xBack">◀ Indietro</button><button class="btn xNext">Avanti ▶</button><button class="btn xGo" hidden>Ho capito: verifica</button></div>
      <div class="row xfill" role="group" aria-label="Come riempire i posti nuovi" hidden>${Object.entries(FILL_NAME).map(([k, n]) => `<button class="obox part" data-p="${k}" tabindex="0"><h4>${n}</h4></button>`).join('')}</div>
      <div class="detail xdet" aria-live="polite"></div>`;
    const aq = x => A.querySelector(x), xdet = aq('.xdet');
    // Il disegno: i posti nuovi (vuoti, «?» o riempiti) e il byte; sotto, il valore in 16 bit se è completo.
    const setExt = (fill, old, signed = true, note = '') => {
      A.querySelectorAll('.xrow').forEach(r => { r.hidden = !old; });
      aq('.xnew').innerHTML = fill ? cells(fill) : cells('        ');
      aq('.xold').innerHTML = old ? cells(old) : '';
      aq('.xpic').classList.toggle('only8', !fill);
      aq('.xval').innerHTML = !old ? '' : !fill ? `<code>${old}</code> = <b>${num(v8(old))}</b>`
        : fill.includes('?') ? `<code>${fill} ${old}</code> = <b>?</b>`
        : `<code>${fill} ${old}</code> = <b>${num(v16(fill + old, signed))}</b>${note}`;
    };
    let ei = 0, emode = 'learn', eci = 0, eerr = 0, tid = 0;
    const learn = () => {
      const st = EXT_STEPS[ei];
      if (st.old) setExt(st.fill, st.old, true, st.bad ? ' <b class="jump">← sbagliato</b>' : '');
      else setExt('', '', true, '');
      if (!st.old) aq('.xval').innerHTML = `<table class="rtable extt"><tr><th></th><th>senza segno</th><th>con segno</th></tr>
        <tr><td>il byte</td><td class="mono">11100101</td><td class="mono">11100101</td></tr>
        <tr><td>vale</td><td>229</td><td>−27</td></tr>
        <tr><td>posti nuovi</td><td class="mono">00000000</td><td class="mono">11111111</td></tr>
        <tr><td>in 16 bit vale</td><td><b>229</b></td><td><b>−27</b></td></tr></table>`;
      xdet.style.borderLeftColor = 'var(--cc)';
      xdet.innerHTML = `<p class="howto" style="margin:0 0 6px">Passo ${ei + 1} di ${EXT_STEPS.length}</p><p style="margin:0">${st.t}</p>`;
      aq('.xBack').disabled = ei === 0; aq('.xNext').disabled = ei === EXT_STEPS.length - 1;
      if (ei === EXT_STEPS.length - 1 || LI.hasStar('d4-ext')) aq('.xGo').hidden = false;
      aq('.xGo').textContent = LI.hasStar('d4-ext') ? 'Rifai la verifica' : 'Ho capito: verifica';
    };
    aq('.xNext').onclick = () => { ei++; learn(); };
    aq('.xBack').onclick = () => { ei--; learn(); };
    const EV = LI.checkSteps(xdet, { total: FILL_CHECKS.length, question: i => `<p>${FILL_CHECKS[i].q}</p>` });
    const ask = () => { tid = 0; if (emode !== 'check') return; const c = FILL_CHECKS[eci]; setExt('????????', c.byte, c.signed); LI.pcSvg.mark(aq('.xfill'), null); };
    const answer = id => {
      if (emode !== 'check') return;
      if (tid) { clearTimeout(tid); ask(); }
      const c = FILL_CHECKS[eci]; LI.pcSvg.mark(aq('.xfill'), id);
      if (c.a.includes(id)) {
        setExt(id === 'f0' ? '00000000' : '11111111', c.byte, c.signed);
        eci++; eerr = 0;
        if (eci < FILL_CHECKS.length) { EV.right(c.ok); tid = setTimeout(ask, 900); return; }
        emode = 'learn'; LI.give('d4-ext'); aq('.xfill').hidden = true; aq('.xGo').textContent = 'Rifai la verifica'; aq('.xGo').hidden = false;
        aq('.xBack').disabled = ei === 0; aq('.xNext').disabled = ei === EXT_STEPS.length - 1;
        EV.right(c.ok); EV.done('<p><b>Sai allargare un numero senza cambiarlo.</b> Sotto si è aperta la parte successiva.</p>');
        return;
      }
      eerr++;
      if (eerr === 1) return EV.wrong(`<b>${FILL_NAME[id]}</b>: non ancora. ${c.why[id] || ''}<br>${c.ex}`);
      LI.pcSvg.mark(aq('.xfill'), c.a[0]);
      EV.wrong(`<b>${FILL_NAME[id]}</b>: no. ${c.why[id] || ''}<br>Ora è evidenziata la scelta giusta: <b>${FILL_NAME[c.a[0]]}</b>. Cliccala tu.`);
    };
    LI.pcSvg.wire(aq('.xfill'), answer);
    aq('.xGo').onclick = () => {
      clearTimeout(tid); tid = 0;
      emode = 'check'; eci = 0; eerr = 0; aq('.xGo').hidden = true; aq('.xNext').disabled = aq('.xBack').disabled = true; aq('.xfill').hidden = false;
      xdet.style.borderLeftColor = 'var(--star)'; EV.start(); ask(); aq('.xfill .part').focus();
    };
    learn();

    /* ---- 2. Restringere ---- */
    $('#g-d4b').innerHTML = gameBox('d4-trunc', 'm4', 'Restringere', 'Clicca ogni numero e guarda quali bit restano. Poi la verifica.');
    const B = $('#g-d4b .gb');
    const setTrunc = v => { const g = B.querySelectorAll('.tview .xgrp'), s = v === null ? '????????????????' : bits16(v); g[0].innerHTML = cells(s.slice(0, 8)); g[1].innerHTML = cells(s.slice(8)); };
    LI.exploreCheck(B, {
      svg: truncPic(), parts: TRUNC, checks: TRUNC_CHECKS, star: 'd4-trunc', bar: false, wide: true,
      start: '<p style="margin:0">Comincia da 100.</p>',
      show: k => { const v = TRUNC[k].v, r = v & 255; setTrunc(v);
        return H(`${v} in 8 bit`, `<p style="margin:0">${v} in 16 bit è <code>${bits16(v).slice(0, 8)} ${byte(v)}</code>. Restano gli 8 bit a destra: <code>${byte(v)}</code> = <b>${r}</b>.${r === v ? ' Il numero non cambia: a sinistra c\'erano solo zeri.' : ` Il numero è cambiato: si è perso ${v - r}.`}</p>`); },
      onCheck: () => setTrunc(null),
      done: '<p><b>Sai cosa succede quando un numero non ci sta.</b> Sotto si è aperta la parte successiva.</p>' });

    /* ---- 3. Il cast ---- */
    $('#g-d4c').innerHTML = gameBox('d4-cast', 'm4', 'Il cast', 'Clicca ogni riga con il bordo. Poi la verifica.');
    LI.exploreCheck($('#g-d4c .gb'), {
      svg: castPic(), parts: CODE, checks: CAST_CHECKS, star: 'd4-cast', bar: false,
      start: '<p style="margin:0">Comincia dalla riga 2.</p>',
      show: k => H(`<code>${LI.esc(CODE[k].name)}</code>`, `<p style="margin:0">${CODE[k].what}</p>`),
      done: '<p><b>Sai cos\'è un cast.</b> Sotto trovi la prova sulla macchina vera e il riassunto.</p>' });
  },
});
})((typeof window !== 'undefined' ? window : globalThis));
