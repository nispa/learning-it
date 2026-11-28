/* Missione 2 di «Dati e operatori»: i numeri negativi (dispensa: Codifica interi con segno
   (complemento a due), Mapping signed - unsigned).
   Continua la metafora della Missione 1 (gli interruttori): il primo interruttore ora vale −8.
   1. Gli interruttori con segno: «fai −1», «fai −8»…                                          -> stella d2-neg
   2. Gli stessi bit, due letture: le 16 sequenze di 4 bit, lette senza segno e con segno      -> stella d2-two
   3. Con 8 bit: gli interruttori da −128 a 1, con gli esempi della dispensa (27, −27); poi 27 e −27
      in un int vero di 32 bit e la tabella degli intervalli                                   -> stella d2-byte
   4. Sommare i bit (dispensa: Addizione senza segno, Addizione con segno): una somma in colonna
      seguita con «Avanti» (il riporto che esce a sinistra si butta), poi quattro somme nuove da
      esplorare e la verifica: quale perde il riporto, quale è giusta in quale lettura         -> stella d2-sum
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
/* ---- 4. Sommare i bit ---- */
// La somma in colonna di due file di 4 bit. r = i 4 bit del risultato; c[i] = il riporto che entra
// nella colonna i (0 = quella a destra); c[4] = il riporto che esce a sinistra e si butta.
const colAdd = (u, v) => {
  const c = [0], r = [];
  for (let i = 0; i < 4; i++) { const s = +u[3 - i] + +v[3 - i] + c[i]; r[i] = s % 2; c[i + 1] = s >> 1; }
  return { c, r: r.reverse().join('') };
};
/* Il disegno della somma, 5 colonne (la prima, a sinistra, è il posto del riporto che esce).
   n = colonne già fatte da destra, cur = colonna evidenziata, cut = mostra la riga «nella variabile»,
   carry = false per le somme della verifica: senza riporti e senza somma vera, si ragiona da soli. */
const sumPic = (u, v, { n = 4, cur = -1, cut = true, carry = true } = {}) => {
  const { c, r } = colAdd(u, v);
  const cell = (p, txt, cls = '') => `<span class="xb${cls}${p > 0 && 4 - p === cur ? ' cur' : ''}">${txt}</span>`;
  const row = (lab, f) => `<span class="sl">${lab}</span>${[0, 1, 2, 3, 4].map(f).join('')}`;
  const done = p => 4 - p < n; // la colonna in posizione p è già stata sommata
  const rows = [
    carry && row('riporti', p => cell(p, (p === 0 ? n >= 4 && c[4] : 4 - p <= n && c[4 - p]) ? '1' : '', p === 0 ? ' cy lost' : ' cy')),
    row('', p => p ? cell(p, u[p - 1]) : cell(p, '', ' nob')),
    row('+', p => p ? cell(p, v[p - 1]) : cell(p, '', ' nob')),
    row(carry ? 'somma vera' : '=', p => p === 0 ? cell(p, carry && n >= 4 && c[4] ? '1' : '', carry ? ' top lost' : ' top nob')
      : cell(p, done(p) ? r[p - 1] : '?', done(p) ? ' top' : ' top q')),
    carry && cut && row('nella variabile', p => p ? cell(p, r[p - 1], ' res') : cell(p, '', ' nob'))];
  return `<div class="sumpic" aria-hidden="true">${rows.filter(Boolean).join('')}</div>`;
};
const SUM_STEPS = [
 { n: 0, cut: false, t: 'Due numeri di 4 bit: <code>1110</code> e <code>0011</code>. Si sommano <b>in colonna</b>, come a scuola, partendo dalla colonna a destra. In binario ci sono solo quattro casi:</p><ul style="margin:4px 0"><li>0 + 0 = 0</li><li>0 + 1 = 1</li><li>1 + 1 = 2, cioè <code>10</code>: scrivi 0 e <b>riporti</b> 1</li><li>1 + 1 + 1 = 3, cioè <code>11</code>: scrivi 1 e riporti 1</li></ul><p style="margin:0">Il <b>riporto</b> è quello che non ci sta in una colonna e passa alla colonna a sinistra.' },
 { n: 1, cur: 0, cut: false, t: 'Colonna a destra: 0 + 1 = <b>1</b>. Scrivi 1. Niente riporto.' },
 { n: 2, cur: 1, cut: false, t: 'Seconda colonna: 1 + 1 = 2, cioè <code>10</code>. Scrivi <b>0</b> e riporti 1 sulla colonna a sinistra: è il piccolo 1 nella riga «riporti».' },
 { n: 3, cur: 2, cut: false, t: 'Terza colonna: 1 + 0 + il riporto 1 = 2, cioè <code>10</code>. Scrivi <b>0</b> e riporti 1.' },
 { n: 4, cur: 3, cut: false, t: 'Ultima colonna: 1 + 0 + il riporto 1 = 2, cioè <code>10</code>. Scrivi <b>0</b> e riporti 1. Ma a sinistra non ci sono più colonne: il riporto <b>esce</b>. La somma vera ha 5 bit: <code>10001</code>.' },
 { n: 4, t: 'La variabile però ha solo <b>4 bit</b>. Il bit in più, quello rosso, non ci sta: <b>si butta via</b>. Nella variabile resta <code>0001</code>.' },
 { n: 4, t: 'Leggi i bit <b>senza segno</b>: <code>1110</code> = 14 e <code>0011</code> = 3. 14 + 3 = 17, ma nella variabile c\'è <code>0001</code> = 1. Il risultato è sbagliato di 16: il bit buttato via valeva proprio 16. Nella <a href="#m3">Missione 3</a> questo ha un nome: <b>overflow</b>.' },
 { n: 4, t: 'Ora leggi <b>gli stessi bit con segno</b>: <code>1110</code> = −8 + 4 + 2 = −2 e <code>0011</code> = 3. −2 + 3 = 1, e nella variabile c\'è proprio <code>0001</code> = 1. <b>Giusto!</b><br>Il computer ha fatto una sola somma, con gli stessi bit. Non deve sapere se i numeri hanno il segno: è uno dei motivi per cui usa il complemento a due.' }];
const SUMS = { sA: { name: 'Somma A', u: '0010', v: '0011' }, sB: { name: 'Somma B', u: '1111', v: '0001' },
  sC: { name: 'Somma C', u: '0110', v: '0011' }, sD: { name: 'Somma D', u: '1100', v: '1110' } };
const SUM_CHECKS = [
 { q: 'Fai la somma in colonna. <b>Clicca una somma</b> in cui un riporto esce a sinistra e si butta via.', a: ['sB', 'sD'],
   why: { sA: 'In A l\'ultima colonna a sinistra fa 0 + 0 = 0: non c\'è niente da riportare.',
          sC: 'In C l\'ultima colonna fa 0 + 0 + il riporto 1 = 1: scrivi 1 e non riporti niente.' },
   ex: 'Un altro esempio: una calcolatrice con solo 2 cifre sullo schermo. 60 + 50 = 110, ma le cifre sono 2: l\'1 davanti non ci sta e lo schermo segna 10.',
   ok: 'Giusto: in B e in D l\'ultima colonna fa 2 o 3. Il riporto esce a sinistra e la variabile di 4 bit non lo tiene.' },
 { q: '<b>Clicca la somma</b> che è giusta letta <b>senza segno</b>, ma sbagliata letta <b>con segno</b>.', a: ['sC'],
   why: { sA: 'A è giusta in tutti e due i modi: 2 + 3 = 5, e <code>0101</code> vale 5 sia senza segno sia con segno.',
          sB: 'B è il contrario: senza segno 15 + 1 = 16 non ci sta in 4 bit (resta 0); con segno −1 + 1 = 0 è giusta.',
          sD: 'D è come B: senza segno 12 + 14 = 26 non ci sta (resta 10); con segno −4 + (−2) = −6, e <code>1010</code> vale proprio −6.' },
   ex: 'Un altro esempio: un termometro che segna solo da −8 a 7 gradi. Se ci sono 6 gradi e la temperatura sale di 3, il termometro non può segnare 9.',
   ok: 'Giusto: in C 6 + 3 = 9, e <code>1001</code> senza segno vale 9. Ma con segno 4 bit arrivano solo a 7: <code>1001</code> vale −8 + 1 = −7. Due numeri positivi hanno dato un numero negativo.' },
 { q: '<b>Clicca la somma</b> che è giusta <b>in tutti e due i modi</b>.', a: ['sA'],
   why: { sB: 'B senza segno è sbagliata: 15 + 1 = 16 non ci sta in 4 bit.',
          sC: 'C con segno è sbagliata: 6 + 3 = 9, ma con segno 4 bit arrivano solo a 7.',
          sD: 'D senza segno è sbagliata: 12 + 14 = 26 non ci sta in 4 bit.' },
   ex: 'Un altro esempio: su un orologio, 2 ore dopo le 3 sono le 5. Non passi dalle 12, quindi non ci sono sorprese.',
   ok: 'Giusto: in A non esce nessun riporto, e il risultato 5 sta sia tra 0 e 15 sia tra −8 e 7.' }];
const sumCards = () => `<div class="typerow" role="group" aria-label="Quattro somme di 4 bit">${Object.entries(SUMS).map(([k, x]) =>
  `<button class="obox part" data-p="${k}" tabindex="0" aria-label="${x.name}: ${x.u.split('').join(' ')} più ${x.v.split('').join(' ')} uguale ${colAdd(x.u, x.v).r.split('').join(' ')}"><h4>${x.name}</h4>${sumPic(x.u, x.v, { carry: false })}</button>`).join('')}</div>`;
const sumShow = k => {
  const { name, u, v } = SUMS[k], { c, r } = colAdd(u, v);
  const okU = uns(u) + uns(v) === uns(r), okS = sig(u) + sig(v) === sig(r);
  return `<h3 style="margin-top:0">${name}</h3>${sumPic(u, v)}
   <p>${c[4] ? 'Il riporto esce a sinistra e si butta via.' : 'Nessun riporto esce a sinistra.'}</p>
   <p style="margin:0"><b>Senza segno</b>: ${uns(u)} + ${uns(v)} = ${uns(u) + uns(v)}; nella variabile c'è ${uns(r)}. ${okU ? '<b>Giusto.</b>' : '<b>Sbagliato</b>: 4 bit senza segno arrivano solo a 15.'}<br>
   <b>Con segno</b>: ${num(sig(u))} + ${num(sig(v))} = ${num(sig(u) + sig(v))}; nella variabile c'è ${num(sig(r))}. ${okS ? '<b>Giusto.</b>' : '<b>Sbagliato</b>: 4 bit con segno arrivano solo a 7.'}</p>`;
};

const gridPic = () => `<div class="seqgrid" role="group" aria-label="Le 16 sequenze di 4 bit">${SEQ.map(s =>
  `<button class="seqcell part" data-p="b${s}" tabindex="0" aria-label="La sequenza ${s.split('').join(' ')}">${s}</button>`).join('')}</div>`;

LI.mission('c-dati', {
  id: 'm2', num: 2, nav: 'Negativi', title: 'I numeri negativi',
  desc: 'Il complemento a due: come il computer scrive i numeri negativi. Gli stessi bit, letti in due modi.',
  html: String.raw`
 <h1>Missione 2 · I numeri negativi</h1>
 <div class="goals"><h3>Cosa imparerai</h3><ul>
  <li>Come il computer scrive i <b>numeri negativi</b> con i bit: il <b>complemento a due</b>.</li>
  <li>Che la stessa fila di bit può valere due numeri diversi: <b>con segno</b> e <b>senza segno</b>.</li>
  <li>Come si <b>sommano</b> i bit, e perché la stessa somma va bene per tutte e due le letture.</li></ul></div>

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

  <h2>Sommare i bit</h2>
  <p>Il computer fa le somme con i bit. E con i numeri negativi come fa? Premi «Avanti» e segui una somma, una colonna alla volta.</p>
  <div id="g-d2d"></div>
  <div class="card lock" data-until="d2-sum"><p style="margin:0">La parte successiva si apre quando finisci <b>Sommare i bit</b>, qui sopra.</p></div>
 </div>

 <div data-after="d2-sum">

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
   <h4>Le somme nella dispensa</h4>
   <p>La dispensa disegna le due somme, <a href="https://github.com/TheBitPoets/2cornot2c#addizione-senza-segno">senza segno</a> e <a href="https://github.com/TheBitPoets/2cornot2c#addizione-con-segno">con segno</a>, con lo stesso schema: due numeri di <i>w</i> bit, la somma vera di <i>w</i> + 1 bit, il riporto buttato via. È quello che hai fatto in «Sommare i bit». Un altro vantaggio del complemento a due: ogni numero ha una sola fila di bit, non ci sono due zeri.</p>
   <h4>Per chi ragiona con le formule</h4>
   <p>Con W bit il valore è −x<sub>W−1</sub>·2<sup>W−1</sup> + Σ x<sub>i</sub>·2<sup>i</sup> (i da 0 a W−2): è la formula della Missione 1 con il segno meno sul primo termine. I numeri vanno da −2<sup>W−1</sup> a 2<sup>W−1</sup> − 1. Per passare da una lettura all'altra si aggiunge o si toglie 2<sup>W</sup>: <code>1110</code> senza segno vale 14, con segno 14 − 16 = −2.</p>
   <p>Buttare il riporto vuol dire fare la somma <b>modulo 2<sup>W</sup></b>: il risultato è (<i>u</i> + <i>v</i>) mod 2<sup>W</sup>. Le due letture di una fila di bit differiscono di 2<sup>W</sup>, quindi modulo 2<sup>W</sup> sono lo stesso numero: per questo una sola somma va bene per tutte e due.</p>
   <h4>I limiti di un <code>int</code></h4>
   <p>Il file <code>limits.h</code> contiene i numeri più grandi e più piccoli di ogni tipo: per esempio <code>INT_MAX</code> (2.147.483.647, circa 2 miliardi) e <code>INT_MIN</code> (−2.147.483.648) per un <code>int</code> di 32 bit.</p></div></details>

  <div class="remember"><h3>Ricorda</h3><ul>
   <li><b>Complemento a due</b>: il primo bit a sinistra ha peso negativo (con 4 bit, −8). Se è acceso, il numero è negativo.</li>
   <li>Con 4 bit: <b>senza segno</b> da 0 a 15, <b>con segno</b> da −8 a 7.</li>
   <li>La stessa fila di bit vale numeri diversi a seconda di come la leggi: <code>1111</code> è 15 oppure −1.</li>
   <li>I bit si sommano in colonna, da destra, con il <b>riporto</b>. Il riporto che esce a sinistra si butta via. La stessa somma va bene con segno e senza segno, se il risultato ci sta nei bit.</li>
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
      done: '<p><b>Sai scrivere numeri con e senza segno in un byte.</b> Sotto trovi un <code>int</code> vero e come si sommano i bit.</p>' });

    /* ---- 4. Sommare i bit: prima una somma seguita con «Avanti», poi quattro somme nuove da esplorare ---- */
    $('#g-d2d').innerHTML = gameBox('d2-sum', 'm2', 'Sommare i bit', 'Premi «Avanti» fino alla fine. Poi clicca ogni somma e fai la verifica.');
    const D = $('#g-d2d .gb');
    D.innerHTML = `<div class="sumstep"></div><div class="detail sdet" aria-live="polite"></div>
      <div class="row"><button class="btn ghost sBack">◀ Indietro</button><button class="btn sNext">Avanti ▶</button></div>
      <div class="sumgame" hidden><h4>Ora tocca a te</h4><p>Quattro somme nuove. Clicca ogni somma: vedi i riporti e le due letture.</p><div class="sg"></div></div>`;
    const dq = s => D.querySelector(s);
    let si = 0;
    const step = () => {
      const st = SUM_STEPS[si];
      dq('.sumstep').innerHTML = sumPic('1110', '0011', st);
      dq('.sdet').innerHTML = `<p class="howto" style="margin:0 0 6px">Passo ${si + 1} di ${SUM_STEPS.length}</p><p style="margin:0">${st.t}</p>`;
      dq('.sBack').disabled = si === 0; dq('.sNext').disabled = si === SUM_STEPS.length - 1;
      if (si === SUM_STEPS.length - 1) dq('.sumgame').hidden = false;
    };
    dq('.sNext').onclick = () => { si++; step(); };
    dq('.sBack').onclick = () => { si--; step(); };
    if (LI.hasStar('d2-sum')) dq('.sumgame').hidden = false; // chi ha già la stella può rifare la verifica subito
    step();
    LI.exploreCheck(dq('.sg'), {
      svg: sumCards(), parts: SUMS, checks: SUM_CHECKS, star: 'd2-sum', bar: false, wide: true,
      start: '<p style="margin:0">Comincia dalla Somma A.</p>', show: sumShow,
      done: '<p><b>Sai sommare i bit e leggere il risultato nei due modi.</b> Sotto trovi la prova sulla macchina vera.</p>' });
  },
});
})((typeof window !== 'undefined' ? window : globalThis));
