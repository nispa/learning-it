/* Missione 1 di «Dati e operatori»: bit e byte (dispensa: Rappresentazione delle informazioni,
   Codifica interi senza segno, Big & Little endian).
   Metafora dichiarata, una sola: un bit è un interruttore della luce, spento (0) o acceso (1).
   1. Gli interruttori: 4 bit con i loro pesi 8 4 2 1; si prova liberamente, poi «fai il numero…»  -> stella d1-bit
   2. L'esadecimale: gli stessi interruttori, un simbolo da 0 a F per 4 bit                        -> stella d1-hex
   3. La memoria: passo a passo con «Avanti» (celle, 8 bit = un byte, indirizzi, int punti in 4 celle,
      l'indirizzo della variabile), poi verifica su un'altra variabile (anno, da 0x200)          -> stella d1-mem
   Al primo errore: perché, più un esempio diverso (le monete); al secondo: si illuminano gli interruttori giusti. */
(function (root) {
const LI = root.LI;
const H = (t, b) => `<h3 style="margin-top:0">${t}</h3>${b}`;
const hex = v => v.toString(16).toUpperCase();

// Esempio diverso per il primo errore: le monete (da 8, 4, 2, 1 euro).
const TIP = 'Parti dall\'interruttore più grande che ci sta.';
const coin = t => `Un altro esempio: hai monete da 8, 4, 2 e 1 euro, una per tipo. Per pagare ${t} euro prendi prima la moneta più grande che non supera ${t}, poi aggiungi le altre.`;

/* ---- 3. La memoria ----
   Prima un passo a passo con «Avanti» sullo stesso disegno (celle, 8 bit, indirizzi, una variabile, il suo
   indirizzo); poi la verifica su un'altra variabile in altre celle (anno, da 0x200), senza parentesi né colori. */
const STEPS = [
 { t: 'La memoria del computer è una fila lunghissima di <b>celle</b>, una dopo l\'altra. Qui ne vedi sei.' },
 { t: 'Ogni cella contiene <b>8 bit</b>: 8 interruttori, come quelli che hai acceso prima. Un gruppo di 8 bit si chiama <b>byte</b>. Quindi ogni cella è grande un byte.', bits: 1 },
 { t: 'Ogni cella ha un numero: il suo <b>indirizzo</b>. Il computer usa l\'indirizzo per trovare la cella giusta.<br>Gli indirizzi di solito si scrivono in esadecimale, quindi hanno <code>0x</code> davanti. Ricorda: <code>0x</code> non fa parte del numero, dice solo «le cifre che seguono sono esadecimali». Non serve calcolare quanto vale <code>0x100</code>: basta sapere che gli indirizzi vanno in ordine, di uno in uno: <code>0x100</code>, poi <code>0x101</code>, poi <code>0x102</code>…', bits: 1, addr: 1 },
 { t: 'Ora nel programma c\'è una variabile: <code>int punti = 5;</code> (le variabili le hai viste nella <a href="?progetto=c-base#m2">Missione 2 di C-Quest</a>). Un <code>int</code> occupa 4 byte, quindi il computer le dà <b>4 celle</b>, una dopo l\'altra.', bits: 1, addr: 1, used: 1 },
 { t: 'L\'<b>indirizzo di una variabile</b> è l\'indirizzo della sua <b>prima</b> cella: l\'indirizzo di <code>punti</code> è <code>0x100</code>. Le celle dopo l\'ultima sono libere: lì il computer metterà le variabili che vengono dopo.', bits: 1, addr: 1, used: 1, first: 1 }];
const memRow = (base, o = {}) => `<div class="memrow" role="group" aria-label="Sei celle di memoria">${[0, 1, 2, 3, 4, 5].map(i => {
  const a = base + i, use = o.used && i < 4;
  return `<div class="memcol${use ? ' used' : ''}${use && o.first && i === 0 ? ' first' : ''}"><button class="memcell part" data-p="c${hex(a)}" tabindex="0" aria-label="Cella ${o.addr === false ? i + 1 : '0x' + hex(a)}">${o.bits ? '8 bit' : ''}</button><span class="mono addr"${o.addr ? '' : ' style="visibility:hidden"'}>0x${hex(a)}</span></div>`;
}).join('')}</div>${o.used ? `<p class="membrace"><span>${o.name} · 4 celle${o.first ? ` · indirizzo <code>0x${hex(base)}</code>` : ''}</span></p>` : ''}`;
const ANNO = ['c200', 'c201', 'c202', 'c203', 'c204', 'c205'];
const MEM_CHECKS = [
 { q: 'Un altro programma: <code>int anno = 2026;</code>. Il computer le dà le 4 celle che cominciano qui sotto. <b>Clicca la cella</b> che ha lo stesso indirizzo di <code>anno</code>.', a: ['c200'],
   why: { c201: 'Questa è la seconda cella di <code>anno</code>. L\'indirizzo di una variabile è quello della <b>prima</b> cella.', c202: 'Questa è la terza cella di <code>anno</code>: l\'indirizzo è quello della prima.', c203: 'Questa è l\'ultima cella di <code>anno</code>: l\'indirizzo è quello della prima.', c204: 'Questa cella non è di <code>anno</code>: le sue sono le prime 4.', c205: 'Questa cella non è di <code>anno</code>: le sue sono le prime 4.' },
   ex: 'Un altro esempio: una famiglia occupa quattro stanze di un albergo, dalla 21 alla 24. Per trovarla, alla reception dicono il numero della prima: 21.',
   ok: 'Giusto: l\'indirizzo di <code>anno</code> è <code>0x200</code>, la sua prima cella.' },
 { q: '<b>Clicca l\'ultima cella</b> occupata da <code>anno</code>.', a: ['c203'],
   why: { c200: 'Questa è la prima: un <code>int</code> ne occupa 4.', c201: 'Questa è la seconda: un <code>int</code> ne occupa 4.', c202: 'Questa è la terza: un <code>int</code> ne occupa 4.', c204: 'Conta da <code>0x200</code>: 0x200, 0x201, 0x202, 0x203 sono già 4.', c205: 'Conta da <code>0x200</code>: 0x200, 0x201, 0x202, 0x203 sono già 4.' },
   ex: 'Un altro esempio: se prenoti 4 posti al cinema a partire dal posto 10, hai il 10, l\'11, il 12 e il 13. Il 14 è di qualcun altro.',
   ok: 'Giusto: 4 celle, da <code>0x200</code> a <code>0x203</code>.' },
 { q: 'Dopo <code>anno</code> il programma ha una variabile grande un byte. <b>Clicca la cella</b> dove la mette il computer.', a: ['c204'],
   why: { c200: 'Questa è di <code>anno</code>.', c201: 'Questa è di <code>anno</code>.', c202: 'Questa è di <code>anno</code>.', c203: 'Questa è l\'ultima cella di <code>anno</code>: è già occupata.', c205: 'Questa non è la prima libera: ce n\'è una prima.' },
   ex: 'Un altro esempio: in un parcheggio con i posti numerati, la macchina che arriva dopo si mette nel primo posto libero dopo l\'ultima macchina.',
   ok: 'Giusto: la prima cella libera dopo <code>0x203</code> è <code>0x204</code>.' }];
const ANAME = Object.fromEntries(ANNO.map(k => [k, `La cella 0x${k.slice(1)}`]));

LI.mission('c-dati', {
  id: 'm1', num: 1, nav: 'Bit e byte', title: 'Bit e byte',
  desc: 'Il bit, i numeri in binario e in esadecimale, la memoria fatta di celle.',
  html: String.raw`
 <h1>Missione 1 · Bit e byte</h1>
 <div class="goals"><h3>Cosa imparerai</h3><ul>
  <li>Cos'è un <b>bit</b>, e come tanti bit fanno un numero.</li>
  <li>Scrivere un numero in <b>esadecimale</b>.</li>
  <li>Come è fatta la <b>memoria</b>: celle da un byte, ognuna con il suo indirizzo.</li></ul></div>

 <p>Dentro il computer tutto è fatto di <b>bit</b>. Un bit vale solo <b>0</b> oppure <b>1</b>. <b>È come un interruttore della luce:</b> spento è 0, acceso è 1.</p>
 <p>Con più interruttori in fila si scrivono i numeri. Ogni posizione ha un <b>peso</b>: quella più a destra vale 1, e andando a sinistra il peso <b>raddoppia</b>: 2, 4, 8. Il numero è la somma dei pesi accesi. Questo modo di scrivere i numeri si chiama <b>binario</b>.</p>
 <div id="g-d1a"></div>

 <div class="card lock" data-until="d1-bit"><p style="margin:0">La parte successiva si apre quando finisci <b>Gli interruttori</b>, qui sopra.</p></div>
 <div data-after="d1-bit">
  <h2>L'esadecimale</h2>
  <p>Una fila di bit è lunga e difficile da leggere. Per questo si usa l'<b>esadecimale</b>: 16 simboli, da 0 a 9 e poi A (10), B (11), C (12), D (13), E (14), F (15). Un simbolo vale esattamente <b>4 bit</b>.</p>
  <p><b>Il segno <code>0x</code>.</b> Le cifre da 0 a 9 sono uguali nei due modi di scrivere: se leggi «10», non sai se è dieci o un numero esadecimale. Per questo in C davanti a un numero esadecimale si scrive <code>0x</code> (zero e x). <code>0x</code> non è una cifra: è un'etichetta che dice «ciò che segue è esadecimale». Così <code>0xA</code> vale 10 e <code>0xF</code> vale 15. Lo ritrovi tra poco, negli indirizzi della memoria.</p>
  <p>Un numero esadecimale può avere più simboli, come un numero normale ha unità e decine. In <code>0x1A</code> il simbolo a sinistra vale 16 volte tanto: 1 × 16 + A (10) = <b>26</b>.</p>
  <div id="g-d1b"></div>
  <div class="card lock" data-until="d1-hex"><p style="margin:0">La parte successiva si apre quando finisci <b>L'esadecimale</b>, qui sopra.</p></div>
 </div>

 <div data-after="d1-hex">
  <h2>La memoria</h2>
  <p>Dove stanno i bit, dentro il computer? Nella <b>memoria</b>. Premi «Avanti»: il disegno si costruisce un pezzo alla volta.</p>
  <div id="g-d1c"></div>
 </div>

 <div data-after="d1-mem">
  <div class="card"><h3 style="margin-top:0">Prova sulla macchina vera</h3>
   <p>In laboratorio, nella tua cartella dentro <code>/lab</code>, scrivi con vim un programma <code>numeri.c</code> con queste due righe dentro <code>main</code>:</p>
<pre><code>printf("%x\n", 26);
printf("%d\n", 0x1A);</code></pre>
   <p><code>%x</code> scrive un numero in esadecimale, <code>%d</code> in decimale.</p>
   <ol><li><b>Prima</b> di compilare, scrivi su un foglio cosa ti aspetti che stampi ogni riga.</li><li>Compila e avvia. Avevi ragione?</li><li>Cambia 26 con 255: cosa stampa la prima riga? Quanti interruttori servono per 255?</li></ol>
   <details><summary>Se ti blocchi</summary><p>26 = 16 + 10, e 10 in esadecimale è A. Con 4 interruttori arrivi a 15 (F): per 255 ne servono 8, cioè due simboli esadecimali. Per compilare e avviare guarda la <a href="?progetto=c-base#m0">Missione 0 di C-Quest</a>.</p></details></div>

  <details class="cpp"><summary>E in C++?</summary><div>
   <p style="margin:0">Bit, byte e celle sono del computer, non del linguaggio: in C++ è tutto uguale. In più, in C++ (dalla versione C++14) un numero si può scrivere anche in binario: <code>0b1011</code> vale 11.</p></div></details>

  <details class="deep"><summary>Approfondimenti</summary><div>
   <h4>Dalla dispensa</h4>
   <blockquote>«Il bit è l'unità atomica, l'elemento minimo, per rappresentare informazioni.»
    <cite>2cornot2c, <a href="https://github.com/TheBitPoets/2cornot2c#rappresentazione-delle-informazioni">Rappresentazione delle informazioni</a></cite></blockquote>
   <blockquote>«La memoria è una sequenza di byte (8 bit), detti celle.»
    <cite>2cornot2c, <a href="https://github.com/TheBitPoets/2cornot2c#big--little-endian">Big &amp; Little endian</a></cite></blockquote>
   <h4>Quanto vale <code>0x100</code></h4>
   <p>In esadecimale ogni posizione vale 16 volte quella alla sua destra: 1, 16, 256… (in decimale: 1, 10, 100). Quindi <code>0x100</code> = 1 × 256 = 256, e <code>0x101</code> = 257. Gli indirizzi veri sono molto più lunghi, per esempio <code>0x7ffd5e8c</code>: la memoria ha miliardi di celle.</p>
   <h4>Quanti numeri con N bit</h4>
   <p>Con 4 interruttori hai fatto i numeri da 0 a 15: sono 16 combinazioni, cioè 2<sup>4</sup>. Con N bit le combinazioni sono 2<sup>N</sup>, e il numero più grande è 2<sup>N</sup> − 1. Con un byte (8 bit): da 0 a 255.</p>
   <h4>Per chi ragiona con le formule</h4>
   <p>Il valore di una fila di bit <i>x</i><sub>W−1</sub> … <i>x</i><sub>1</sub> <i>x</i><sub>0</sub> è la somma di <i>x</i><sub>i</sub> · 2<sup>i</sup>: è la stessa idea della base 10 (unità, decine, centinaia), con la base 2. La dispensa la scrive proprio così.</p>
   <h4>In che ordine stanno i byte</h4>
   <p>Un <code>int</code> ha 4 byte e occupa 4 celle: in che ordine li mette il computer? Ci sono due modi. <b>Big endian</b>: il byte «più grande» (a sinistra) nella prima cella. <b>Little endian</b>: il byte «più piccolo» (a destra) nella prima cella. I PC di oggi usano il little endian. La dispensa lo spiega con un esempio nella sezione <a href="https://github.com/TheBitPoets/2cornot2c#big--little-endian">Big &amp; Little endian</a>.</p></div></details>

  <div class="remember"><h3>Ricorda</h3><ul>
   <li>Un <b>bit</b> vale 0 o 1. Con più bit si scrivono i numeri: i pesi sono 1, 2, 4, 8… da destra a sinistra.</li>
   <li><b>Esadecimale</b>: 16 simboli, da 0 a F. Un simbolo = 4 bit. In C si scrive <code>0x1A</code>.</li>
   <li><b>Byte</b> = 8 bit = una cella di memoria. Ogni cella ha un <b>indirizzo</b>.</li>
   <li>L'indirizzo di una variabile è quello della sua <b>prima</b> cella.</li></ul></div>
 </div>
`,
  init() {
    const { $, gameBox } = LI;

    /* ---- 1. Gli interruttori ---- */
    $('#g-d1a').innerHTML = gameBox('d1-bit', 'm1', 'Gli interruttori', 'Prova liberamente. Poi la verifica: fai i numeri che ti chiede e premi «Controlla».');
    LI.bitSwitches($('#g-d1a .gb'), { star: 'd1-bit', n: 4, tip: TIP, ex: coin, tasks: [
      { t: 5, q: '<b>Fai il numero 5</b> con gli interruttori, poi premi «Controlla».', ok: '' },
      { t: 12, q: '<b>Fai il numero 12.</b>', ok: '' },
      { t: 15, q: '<b>Fai il numero più grande</b> che si può fare con 4 interruttori.', ok: 'Con 4 bit i numeri vanno da 0 a 15: sono 16 in tutto.' }],
      done: '<p><b>Sai scrivere un numero in binario.</b> Sotto si è aperta la parte successiva.</p>' });

    /* ---- 2. L'esadecimale ---- */
    $('#g-d1b').innerHTML = gameBox('d1-hex', 'm1', 'L\'esadecimale', 'Gli stessi 4 interruttori: ora sotto vedi anche il simbolo esadecimale. Prova, poi la verifica.');
    LI.bitSwitches($('#g-d1b .gb'), { star: 'd1-hex', n: 4, hex: true, tip: TIP, ex: coin, tasks: [
      { t: 10, q: '<b>Fai il simbolo A.</b>', ok: 'A vale 10.' },
      { t: 15, q: '<b>Fai il simbolo F.</b>', ok: 'F vale 15: tutti accesi.' },
      { t: 7, q: '<b>Fai il simbolo 7.</b>', ok: 'Fino a 9 i simboli sono gli stessi del decimale.' }],
      done: '<p><b>Sai leggere l\'esadecimale.</b> Sotto si è aperta la parte successiva.</p>' });

    /* ---- 3. La memoria ---- */
    $('#g-d1c').innerHTML = gameBox('d1-mem', 'm1', 'La memoria', 'Premi «Avanti» fino alla fine. Poi la verifica, su un\'altra variabile: si risponde cliccando le celle.');
    const M = $('#g-d1c .gb');
    M.innerHTML = `<div class="mpic"></div><div class="row"><button class="btn ghost mBack">◀ Indietro</button><button class="btn mNext">Avanti ▶</button><button class="btn mGo" hidden>Ho capito: verifica</button></div>
      <div class="detail mdet" aria-live="polite"></div>`;
    const mq = s => M.querySelector(s), mdet = mq('.mdet');
    let si = 0, mmode = 'learn', mci = 0, merr = 0;
    const learn = () => {
      const st = STEPS[si];
      mq('.mpic').innerHTML = memRow(0x100, { bits: st.bits, addr: st.addr, used: st.used, first: st.first, name: '<code>punti</code>' });
      mdet.style.borderLeftColor = 'var(--cc)';
      mdet.innerHTML = `<p class="howto" style="margin:0 0 6px">Passo ${si + 1} di ${STEPS.length}</p><p style="margin:0">${st.t}</p>`;
      mq('.mBack').disabled = si === 0; mq('.mNext').disabled = si === STEPS.length - 1;
      if (si === STEPS.length - 1 || LI.hasStar('d1-mem')) mq('.mGo').hidden = false;
      mq('.mGo').textContent = LI.hasStar('d1-mem') ? 'Rifai la verifica' : 'Ho capito: verifica';
    };
    mq('.mNext').onclick = () => { si++; learn(); };
    mq('.mBack').onclick = () => { si--; learn(); };
    // La verifica: le celle di anno, senza parentesi e senza colori. Si ragiona su «4 celle, la prima è l'indirizzo».
    const MV = LI.checkSteps(mdet, { total: MEM_CHECKS.length, question: i => `<p>${MEM_CHECKS[i].q}</p>` });
    const answer = id => {
      if (mmode !== 'check') return;
      const c = MEM_CHECKS[mci]; LI.pcSvg.mark(mq('.mpic'), id);
      if (c.a.includes(id)) {
        mci++; merr = 0;
        if (mci < MEM_CHECKS.length) return MV.right(c.ok);
        mmode = 'learn'; LI.give('d1-mem'); mq('.mGo').textContent = 'Rifai la verifica'; mq('.mGo').hidden = false;
        mq('.mBack').disabled = si === 0; mq('.mNext').disabled = si === STEPS.length - 1;
        MV.right(c.ok); MV.done('<p><b>Sai come è fatta la memoria.</b> Sotto trovi la prova sulla macchina vera e il riassunto.</p>');
        return;
      }
      merr++;
      if (merr === 1) return MV.wrong(`<b>${ANAME[id]}</b>: non ancora. ${c.why[id] || ''}<br>${c.ex}`);
      LI.pcSvg.mark(mq('.mpic'), c.a[0]);
      MV.wrong(`<b>${ANAME[id]}</b>: no. ${c.why[id] || ''}<br>Ora è evidenziata la cella giusta: <b>${ANAME[c.a[0]].replace('La cella ', '')}</b>. Cliccala tu.`);
    };
    mq('.mGo').onclick = () => {
      mmode = 'check'; mci = 0; merr = 0; mq('.mGo').hidden = true; mq('.mNext').disabled = mq('.mBack').disabled = true;
      mq('.mpic').innerHTML = memRow(0x200, { bits: 1, addr: 1 });
      LI.pcSvg.wire(mq('.mpic'), answer);
      mdet.style.borderLeftColor = 'var(--star)'; MV.start(); mq('.mpic .part').focus();
    };
    learn();
  },
});
})((typeof window !== 'undefined' ? window : globalThis));
