/* Missione 2 di «Dati e operatori»: i numeri negativi (dispensa: Codifica interi con segno
   (complemento a due), Mapping signed - unsigned).
   Continua la metafora della Missione 1 (gli interruttori): il primo interruttore ora vale −8.
   1. Gli interruttori con segno: «fai −1», «fai −8»…                                          -> stella d2-neg
   2. Gli stessi bit, due letture: le 16 sequenze di 4 bit, lette senza segno e con segno      -> stella d2-two
   3. Con 8 bit: gli interruttori da −128 a 1, con gli esempi della dispensa (27, −27); poi 27 e −27
      in un int vero di 32 bit e la tabella degli intervalli                                   -> stella d2-byte
   Poi la prova sulla macchina vera: printf con %d e %u dello stesso -1. */
(function (root) {
const LI = root.LI;

/* ---- 1. Gli interruttori con segno ---- */
const TIP = 'Se il numero è negativo, accendi prima il −8, poi aggiungi i pesi positivi che servono per arrivarci.';
const ex = t => t < 0
  ? `Un altro esempio: hai un debito di 8 euro (−8). Se ricevi 2 euro e poi 1, il debito scende: −8 + 2 + 1 = −5. Per arrivare a ${t.toString().replace('-', '−')} parti dal debito e aggiungi quello che serve.`
  : `Un altro esempio: hai monete da 4, 2 e 1 euro. Per pagare ${t} euro non ti serve il debito: lascia spento il −8.`;

/* ---- 2. Gli stessi bit, due letture ---- */
const SEQ = [...Array(16)].map((_, u) => u.toString(2).padStart(4, '0'));
const uns = s => parseInt(s, 2), sig = s => uns(s) - (s[0] === '1' ? 16 : 0);
const num = v => (v < 0 ? `−${-v}` : `${v}`);
const PARTS = Object.fromEntries(SEQ.map(s => [`b${s}`, { name: s }]));
// La spiegazione di ogni sequenza sbagliata è la stessa idea: ecco quanto vale nei due modi.
const whyAll = (but, extra) => Object.fromEntries(SEQ.filter(s => !but.includes(s)).map(s => [`b${s}`, `<code>${s}</code> senza segno vale ${uns(s)}, con segno vale ${num(sig(s))}.${extra ? ' ' + extra(s) : ''}`]));
const CHECKS = [
 { q: '<b>Clicca la sequenza</b> che senza segno vale 15 e con segno vale −1.', a: ['b1111'],
   why: whyAll(['1111']),
   ex: 'Un altro esempio: sul quadrante di un orologio, le 12 vogliono dire mezzogiorno o mezzanotte. Lo stesso segno, due letture: dipende da quando lo guardi.',
   ok: 'Giusto: <code>1111</code> = 8 + 4 + 2 + 1 = 15 senza segno, −8 + 4 + 2 + 1 = −1 con segno.' },
 { q: '<b>Clicca il numero più grande</b> che si può scrivere <b>con segno</b>, con 4 bit.', a: ['b0111'],
   why: whyAll(['0111'], s => s[0] === '1' ? 'Il primo bit è acceso: con segno è negativo.' : ''),
   ex: 'Un altro esempio: in un palazzo con i piani da −8 a 7 (otto piani di garage sotto, poi il piano terra 0), l\'ultimo piano è il 7, non l\'8: un posto è andato allo zero.',
   ok: 'Giusto: <code>0111</code> = 7. Con il primo bit spento, il massimo è 4 + 2 + 1.' },
 { q: '<b>Clicca il numero più piccolo</b> che si può scrivere <b>con segno</b>.', a: ['b1000'],
   why: whyAll(['1000']),
   ex: 'Un altro esempio: nel palazzo con i piani da −8 a 7, il garage più in basso è il −8: lì non si aggiunge nessun piano sopra.',
   ok: 'Giusto: <code>1000</code> = −8, solo il bit di segno acceso.' }];
const gridPic = () => `<div class="seqgrid" role="group" aria-label="Le 16 sequenze di 4 bit">${SEQ.map(s =>
  `<button class="seqcell part" data-p="b${s}" tabindex="0" aria-label="La sequenza ${s.split('').join(' ')}">${s}</button>`).join('')}</div>`;

LI.mission('c-dati', {
  id: 'm2', num: 2, nav: 'Negativi', title: 'I numeri negativi',
  desc: 'Il complemento a due: come il computer scrive i numeri negativi. Gli stessi bit, letti in due modi.',
  html: String.raw`
 <h1>Missione 2 · I numeri negativi</h1>
 <div class="goals"><h3>Cosa imparerai</h3><ul>
  <li>Come il computer scrive i <b>numeri negativi</b> con i bit: il <b>complemento a due</b>.</li>
  <li>Che la stessa fila di bit può valere due numeri diversi: <b>con segno</b> e <b>senza segno</b>.</li></ul></div>

 <p>Nella <a href="#m1">Missione 1</a> i 4 interruttori facevano i numeri da 0 a 15: solo positivi. Per i numeri <b>negativi</b> il computer usa un trucco, il <b>complemento a due</b>: il primo interruttore a sinistra ha un peso <b>negativo</b>. Con 4 bit vale <b>−8</b> invece di 8. Gli altri restano 4, 2, 1.</p>
 <p>Quindi, se il primo interruttore è acceso, il numero è negativo. Per questo si chiama <b>bit di segno</b>. Per esempio <code>1011</code> = −8 + 2 + 1 = <b>−5</b>. Prova.</p>
 <div id="g-d2a"></div>

 <div class="card lock" data-until="d2-neg"><p style="margin:0">La parte successiva si apre quando finisci <b>Gli interruttori con segno</b>, qui sopra.</p></div>
 <div data-after="d2-neg">
  <h2>Gli stessi bit, due letture</h2>
  <p>Una fila di bit, da sola, non dice se è un numero <b>con segno</b> o <b>senza segno</b>. Lo decide chi la legge: nel programma, il <b>tipo</b> della variabile (lo vedi nella Missione 3). Con 4 bit:</p>
  <ul><li><b>senza segno</b> (in inglese <i>unsigned</i>): i numeri da 0 a 15;</li><li><b>con segno</b> (<i>signed</i>), in complemento a due: i numeri da −8 a 7.</li></ul>
  <p>Qui sotto ci sono tutte le 16 file di 4 bit. Clicca qualche sequenza e guarda quanto vale nei due modi.</p>
  <div id="g-d2b"></div>
  <div class="card lock" data-until="d2-two"><p style="margin:0">La parte successiva si apre quando finisci <b>Due letture</b>, qui sopra.</p></div>
 </div>

 <div data-after="d2-two">
  <h2>Con 8 bit</h2>
  <p>4 bit servono per capire. I numeri veri hanno più bit, ma le regole sono le stesse. Con 8 bit, cioè <b>un byte</b>, i pesi continuano a raddoppiare fino a 64, e il primo vale <b>−128</b>. Quindi con un byte:</p>
  <ul><li><b>senza segno</b>: i numeri da 0 a 255;</li><li><b>con segno</b>: i numeri da −128 a 127.</li></ul>
  <p>I numeri della verifica sono quelli dell'esempio della dispensa: 27 e −27. Prova liberamente: sotto vedi anche la lettura senza segno degli stessi bit.</p>
  <div id="g-d2c"></div>
  <div class="card lock" data-until="d2-byte"><p style="margin:0">La parte successiva si apre quando finisci <b>Con 8 bit</b>, qui sopra.</p></div>
 </div>

 <div data-after="d2-byte">
  <h2>E in un <code>int</code> vero?</h2>
  <p>Un <code>int</code> occupa 4 byte, cioè 4 × 8 = <b>32 bit</b>. Ecco 27 e −27 in un <code>int</code>, una cella per byte:</p>
  <div class="intpic" aria-label="27 e meno 27 in un int di 4 byte">
   <div class="introw"><span class="intl">27</span><span class="mono cellb">00000000</span><span class="mono cellb">00000000</span><span class="mono cellb">00000000</span><span class="mono cellb last">00011011</span><span class="mono intx">= <code>0x0000001B</code></span></div>
   <div class="introw"><span class="intl">−27</span><span class="mono cellb one">11111111</span><span class="mono cellb one">11111111</span><span class="mono cellb one">11111111</span><span class="mono cellb last">11100101</span><span class="mono intx">= <code>0xFFFFFFE5</code></span></div></div>
  <p>L'ultimo byte è quello che hai fatto con gli interruttori. I tre byte prima, per un numero <b>positivo</b>, sono tutti 0; per un numero <b>negativo</b> sono tutti 1: si copia il bit di segno. Lo rivedi nella <a href="#m4">Missione 4</a>, quando un numero passa da un tipo piccolo a uno grande.</p>
  <div class="scroll"><table class="rtable"><tr><th>Bit</th><th>Senza segno</th><th>Con segno</th></tr>
   <tr><td>4</td><td>0 … 15</td><td>−8 … 7</td></tr>
   <tr><td>8 (un byte)</td><td>0 … 255</td><td>−128 … 127</td></tr>
   <tr><td>16</td><td>0 … 65.535 <span class="circa">(circa 66 mila)</span></td><td>−32.768 … 32.767 <span class="circa">(circa 33 mila)</span></td></tr>
   <tr><td>32 (un <code>int</code>)</td><td>0 … 4.294.967.295 <span class="circa">(circa 4 miliardi)</span></td><td>−2.147.483.648 … 2.147.483.647 <span class="circa">(circa 2 miliardi)</span></td></tr></table></div>

  <div class="card"><h3 style="margin-top:0">Prova sulla macchina vera</h3>
   <p>In laboratorio, nella cartella <code>/lab/3_datatype</code>, c'è <code>print_int.c</code>: stampa 27 e −27 in esadecimale, con <code>%#x</code> (il <code>#</code> aggiunge <code>0x</code> davanti).</p>
   <ol><li><b>Prima</b> di avviarlo, scrivi su un foglio cosa ti aspetti per 27 e per −27. Guarda il disegno qui sopra.</li><li>Compilalo in <code>bin</code> e avvialo. Avevi ragione?</li>
    <li>Scrivi un programma tuo con <code>printf("%d\n", -1);</code> e <code>printf("%u\n", -1);</code>. <code>%u</code> legge i bit <b>senza segno</b> (u come <i>unsigned</i>). Perché il secondo numero è così grande?</li></ol>
   <details><summary>Se ti blocchi</summary><p>−27 in un <code>int</code> è <code>0xFFFFFFE5</code>: <code>printf</code> lo scrive in minuscolo, <code>0xffffffe5</code>. −1 ha tutti i 32 bit a 1: letti senza segno sono 2<sup>32</sup> − 1 = 4.294.967.295, circa 4 miliardi: l'ultimo numero della tabella.</p></details></div>

  <details class="cpp"><summary>E in C++?</summary><div>
   <p style="margin:0">È tutto uguale. Una curiosità: per anni lo standard del C e del C++ non obbligava a usare il complemento a due, anche se lo usavano quasi tutti i computer. Dal C++20 (e dal C23) è obbligatorio.</p></div></details>

  <details class="deep"><summary>Approfondimenti</summary><div>
   <h4>Dalla dispensa</h4>
   <blockquote>«Se MSB è alto (1), il numero sarà negativo; se MSB è basso (0), il numero è positivo.»
    <cite>2cornot2c, <a href="https://github.com/TheBitPoets/2cornot2c#codifica-interi-con-segno-complemento-a-due">Codifica interi con segno (complemento a due)</a></cite></blockquote>
   <p>MSB (<i>most significant bit</i>) è il bit più a sinistra: il bit di segno.</p>
   <h4>Perché proprio così</h4>
   <p>La dispensa spiega che il complemento a due permette di fare le somme con gli stessi circuiti dei numeri senza segno: il computer non deve sapere se un numero è negativo per sommarlo. E ogni numero ha una sola fila di bit: non ci sono due zeri.</p>
   <h4>Per chi ragiona con le formule</h4>
   <p>Con W bit il valore è −x<sub>W−1</sub>·2<sup>W−1</sup> + Σ x<sub>i</sub>·2<sup>i</sup> (i da 0 a W−2): è la formula della Missione 1 con il segno meno sul primo termine. I numeri vanno da −2<sup>W−1</sup> a 2<sup>W−1</sup> − 1. Per passare da una lettura all'altra si aggiunge o si toglie 2<sup>W</sup>: <code>1110</code> senza segno vale 14, con segno 14 − 16 = −2.</p>
   <h4>I limiti di un <code>int</code></h4>
   <p>Il file <code>limits.h</code> contiene i numeri più grandi e più piccoli di ogni tipo: per esempio <code>INT_MAX</code> (2.147.483.647, circa 2 miliardi) e <code>INT_MIN</code> (−2.147.483.648) per un <code>int</code> di 32 bit.</p></div></details>

  <div class="remember"><h3>Ricorda</h3><ul>
   <li><b>Complemento a due</b>: il primo bit a sinistra ha peso negativo (con 4 bit, −8). Se è acceso, il numero è negativo.</li>
   <li>Con 4 bit: <b>senza segno</b> da 0 a 15, <b>con segno</b> da −8 a 7.</li>
   <li>La stessa fila di bit vale numeri diversi a seconda di come la leggi: <code>1111</code> è 15 oppure −1.</li>
   <li><code>printf</code>: <code>%d</code> legge con segno, <code>%u</code> senza segno.</li></ul></div>
 </div>
`,
  init() {
    const { $, gameBox } = LI;

    /* ---- 1. Gli interruttori con segno ---- */
    $('#g-d2a').innerHTML = gameBox('d2-neg', 'm2', 'Gli interruttori con segno', 'Il primo interruttore vale −8. Prova liberamente, poi la verifica.');
    LI.bitSwitches($('#g-d2a .gb'), { star: 'd2-neg', n: 4, signed: true, tip: TIP, ex, tasks: [
      { t: -1, q: '<b>Fai il numero −1</b> e premi «Controlla».', ok: '' },
      { t: -8, q: '<b>Fai −8</b>, il numero più piccolo.', ok: '' },
      { t: 6, q: '<b>Fai il numero 6.</b>', ok: 'I numeri positivi si fanno come nella Missione 1, con il −8 spento.' },
      { t: -3, q: '<b>Fai −3.</b>', ok: '' }],
      done: '<p><b>Sai scrivere i numeri negativi con i bit.</b> Sotto si è aperta la parte successiva.</p>' });

    /* ---- 2. Gli stessi bit, due letture ---- */
    $('#g-d2b').innerHTML = gameBox('d2-two', 'm2', 'Due letture', 'Clicca qualche sequenza. Poi la verifica.');
    LI.exploreCheck($('#g-d2b .gb'), {
      svg: gridPic(), parts: PARTS, checks: CHECKS, star: 'd2-two', bar: false, wide: true, need: 4,
      start: '<p style="margin:0">Comincia da <code>1111</code>, l\'ultima.</p>',
      show: k => { const s = PARTS[k].name;
        return `<h3 style="margin-top:0"><code>${s}</code></h3><p style="margin:0">Senza segno: ${s.split('').map((b, i) => b === '1' ? [8, 4, 2, 1][i] : null).filter(x => x).join(' + ') || '0'} = <b>${uns(s)}</b>.<br>Con segno: ${s.split('').map((b, i) => b === '1' ? ['−8', 4, 2, 1][i] : null).filter(x => x).join(' + ') || '0'} = <b>${num(sig(s))}</b>.${uns(s) === sig(s) ? ' Il bit di segno è spento: i due numeri sono uguali.' : ' Il bit di segno è acceso: con segno il numero è negativo.'}</p>`; },
      done: '<p><b>Sai leggere gli stessi bit nei due modi.</b> Sotto si è aperta la parte successiva.</p>' });

    /* ---- 3. Con 8 bit (gli esempi della dispensa: 27 e −27) ---- */
    $('#g-d2c').innerHTML = gameBox('d2-byte', 'm2', 'Con 8 bit', 'Il primo interruttore vale −128. Prova liberamente, poi la verifica.');
    LI.bitSwitches($('#g-d2c .gb'), { star: 'd2-byte', n: 8, signed: true, both: true,
      tip: t => t < 0 ? `Per un numero negativo accendi −128, poi aggiungi i pesi positivi: per arrivare a ${num(t)} ti servono ancora ${128 + t}.` : 'Il numero è positivo: lascia spento −128 e parti dal peso più grande che ci sta.',
      ex: t => t < 0 ? 'Un altro esempio: hai un debito di 128 euro (−128). Ogni moneta che ricevi lo fa scendere, finché arrivi al numero che ti serve.' : 'Un altro esempio: con monete da 64, 32, 16, 8, 4, 2 e 1 euro paghi qualunque cifra fino a 127, prendendo prima la moneta più grande che ci sta.',
      tasks: [
      { t: 27, q: '<b>Fai 27</b>, il primo numero dell\'esempio della dispensa.', ok: 'Come nella dispensa: <code>00011011</code>.' },
      { t: -27, q: '<b>Fai −27.</b>', ok: 'Come nella dispensa: <code>11100101</code>. In esadecimale è <code>E5</code>.' },
      { t: 127, q: '<b>Fai il numero più grande</b> che un byte con segno può contenere.', ok: '<code>01111111</code> = 127.' },
      { t: -128, q: '<b>Fai il numero più piccolo.</b>', ok: '<code>10000000</code> = −128.' }],
      done: '<p><b>Sai scrivere numeri con e senza segno in un byte.</b> Sotto trovi un <code>int</code> vero e la prova sulla macchina vera.</p>' });
  },
});
})((typeof window !== 'undefined' ? window : globalThis));
