/* Missione 6 di «Puntatori, vettori e stringhe»: le stringhe (dispensa: Le stringhe, Dimensione dell'array,
   lunghezza della stringa e capacità, Stampare una stringa).
   Metafora dichiarata, una sola: \0 è come il punto alla fine di una frase: dice «qui la frase finisce».
   1. Un programma da seguire con «Avanti» (animale[8] = "gatto": i numeri ASCII, %s, animale[0] = 'p',
      sizeof e strlen); poi la verifica su un'altra stringa (citta[7] = "Roma"), cliccando le celle -> stella p6-str
   Poi la prova sulla macchina vera con /lab/8_strings/0_strings.c e 4_strings.c. */
(function (root) {
const LI = root.LI;
const H = (t, b) => `<h3 style="margin-top:0">${t}</h3>${b}`;
const C = s => LI.esc(s);
const ch = c => (c === 0 ? "'\\0'" : `'${c}'`);

/* ---- Il programma da seguire ---- */
const CODE = ['char animale[8] = "gatto";', 'for (int i = 0; i < 8; i++)', '    printf("%d ", animale[i]);', 'printf("\\n%s\\n", animale);', 'animale[0] = \'p\';', 'printf("%s\\n", animale);', 'printf("%zu %zu\\n", sizeof animale, strlen(animale));'].map(C);
const A8 = [0, 1, 2, 3, 4, 5, 6, 7].map(i => `animale[${i}]`);
const MEM = [...A8.map((n, i) => ({ a: '0x100' + i, n })), { a: '0x1008', n: 'i' }];
const STEPS = LI.codeTrace.record((s, v, print) => {
  const txt = ['g', 'a', 't', 't', 'o', 0, 0, 0];
  txt.forEach((c, i) => { v[A8[i]] = ch(c); });
  s(0, 'Una stringa è un <b>vettore di char</b>. «gatto» ha 5 lettere; il computer aggiunge un sesto char, <code>\\0</code>, il <b>carattere di fine stringa</b>: vale 0. Il vettore ha 8 posti: gli ultimi due, senza valore, diventano 0 anche loro. Un char occupa 1 byte: gli indirizzi vanno di 1 in 1.', A8);
  txt.forEach((c, i) => {
    v.i = i; const code = c === 0 ? 0 : c.charCodeAt(0); print(`${code} `);
    s(2, c === 0 ? `i = ${i}: <code>animale[${i}]</code> è <code>\\0</code>, il numero 0. Non è il carattere <code>'0'</code>, che in ASCII vale 48.` : `i = ${i}: <code>animale[${i}]</code> è <code>'${c}'</code>. Con <code>%d</code> si stampa il suo numero ASCII: ${code}.`, 'i');
  });
  print('\ngatto\n'); s(3, '<code>%s</code> stampa una <b>stringa</b>: parte dall\'indirizzo del primo char e stampa i char uno dopo l\'altro, fino al primo <code>\\0</code>. Stampa «gatto».');
  v['animale[0]'] = ch('p'); s(4, 'Una stringa in un vettore si può cambiare, un char alla volta: il primo ora è <code>\'p\'</code>.', 'animale[0]');
  print('patto\n'); s(5, 'Stampa «patto».');
  print('8 5\n'); s(6, '<code>sizeof animale</code>: i byte di tutto il vettore, 8. <code>strlen(animale)</code>: i char prima del <code>\\0</code>, 5. <code>%zu</code> è il segnaposto per questi due numeri. <code>strlen</code> è nel file <code>string.h</code>: il programma deve avere <code>#include &lt;string.h&gt;</code>.');
});

/* ---- La verifica: un'altra stringa ---- */
const ROMA = ['R', 'o', 'm', 'a', 0, 0, 0];
const CELLS = ROMA.map((c, i) => ({ a: '0x200' + i, n: 'citta', v: ch(c), id: 'c' + i }));
const PARTS = Object.fromEntries(CELLS.map((c, i) => [c.id, { name: `la cella ${i + 1}` }]));
const WHAT = Object.fromEntries(ROMA.map((c, i) => [`c${i}`, c === 0 ? `Contiene <code>\\0</code>: vale 0. Indirizzo <code>0x200${i}</code>.` : `Contiene <code>'${c}'</code>, ASCII ${c.charCodeAt(0)}. Indirizzo <code>0x200${i}</code>.`]));
const LET = 'Questa è una lettera di «Roma».';
const CHECKS = [
 { q: 'Il programma è <code>char citta[7] = "Roma";</code>. <b>Clicca il carattere di fine stringa</b> che chiude «Roma».', a: ['c4'],
   why: { c0: LET, c1: LET, c2: LET, c3: LET, c5: 'Anche questa vale 0, ma la stringa finisce al <b>primo</b> <code>\\0</code>, e questa viene dopo.', c6: 'Anche questa vale 0, ma la stringa finisce al <b>primo</b> <code>\\0</code>.' },
   ex: 'Un altro esempio: in un tema la frase finisce al primo punto. Se dopo ci sono righe vuote, non fanno parte della frase.',
   ok: 'Giusto: <code>citta[4]</code> è il primo <code>\\0</code>: lì finisce «Roma».' },
 { q: '<code>strlen(citta)</code> conta i char prima del <code>\\0</code>. <b>Clicca l\'ultimo char che conta.</b>', a: ['c3'],
   why: { c0: 'Dopo questa ci sono altre lettere, prima del \\0.', c1: 'Dopo questa ci sono altre lettere, prima del \\0.', c2: 'Dopo questa c\'è ancora una lettera.', c4: 'Il <code>\\0</code> non si conta.', c5: 'Dopo il primo \\0 strlen ha già smesso di contare.', c6: 'Dopo il primo \\0 strlen ha già smesso di contare.' },
   ex: 'Un altro esempio: per sapere quante lettere ha una parola non conti il punto alla fine.',
   ok: 'Giusto: R, o, m, a. <code>strlen(citta)</code> vale 4, mentre <code>sizeof citta</code> vale 7.' },
 { q: 'Ora il programma fa <code>citta[4] = \'!\';</code>. <code>printf("%s", citta)</code> stampa «Roma!». <b>Clicca la cella dove si ferma.</b>', a: ['c5'],
   why: { c4: 'Qui adesso c\'è <code>\'!\'</code>: non è più la fine. %s lo stampa e va avanti.', c6: 'Si ferma al primo 0 che trova, e ce n\'è uno prima.', c0: LET, c1: LET, c2: LET, c3: LET },
   ex: 'Un altro esempio: leggi una lista fino alla prima riga vuota. Se scrivi qualcosa su quella riga, continui fino alla riga vuota dopo.',
   ok: 'Giusto: si ferma a <code>citta[5]</code>, il primo <code>\\0</code> rimasto. Qui va bene perché il vettore ne aveva altri; senza, %s andrebbe oltre la fine.' },
 { q: 'Riparti da «Roma». Il programma fa <code>citta[1] = \'0\';</code> (il carattere zero). <b>Clicca l\'ultima cella</b> che <code>printf("%s", citta)</code> stampa.', a: ['c3'],
   why: { c0: '<code>\'0\'</code> non è <code>\\0</code>: non ferma la stringa. %s va avanti dopo R.', c1: '<code>\'0\'</code> è una cifra, ASCII 48: si stampa, e la stringa continua.', c2: 'Dopo questa c\'è ancora una lettera.', c4: '<code>\\0</code> non si stampa: ferma la stampa.', c5: 'La stampa si è già fermata prima.', c6: 'La stampa si è già fermata prima.' },
   ex: 'Un altro esempio: la lettera «O» e il numero 0 sembrano uguali, ma sulla tastiera sono due tasti diversi.',
   ok: 'Giusto: stampa «R0ma». <code>\'0\'</code> è una cifra come le altre; solo <code>\\0</code> chiude la stringa.' }];

LI.mission('c-puntatori', {
  id: 'm6', num: 6, nav: 'Stringhe', title: 'Stringhe: testo che finisce con \\0',
  desc: 'Una stringa è un vettore di char che finisce con \\0. Come si stampa con %s, quanto è lunga con strlen.',
  html: String.raw`
 <h1>Missione 6 · Stringhe: testo che finisce con \0</h1>
 <div class="goals"><h3>Cosa imparerai</h3><ul>
  <li>Cos'è una <b>stringa</b> in C: un vettore di <code>char</code> che finisce con <code>\0</code>.</li>
  <li>Come si stampa una stringa, con <code>%s</code>.</li>
  <li>La differenza tra <code>sizeof</code> (quanto è grande il vettore) e <code>strlen</code> (quante lettere ha la stringa).</li></ul></div>

 <p>Il C non ha un tipo per il testo: un testo è un <b>vettore di char</b>, una lettera per elemento. Le lettere sono numeri della tabella ASCII (la hai vista in <a href="?progetto=c-dati#m5">Dati e operatori, Missione 5</a>).</p>
 <p>Chi legge la stringa deve sapere dove finisce. Per questo dopo l'ultima lettera c'è sempre un char speciale, <code>\0</code>, che vale 0. <b>È come il punto alla fine di una frase</b>: dice «qui il testo finisce». Il testo si scrive tra <b>virgolette doppie</b>: <code>"gatto"</code>. Segui il programma con «Avanti».</p>
 <div id="g-p6a"></div>

 <div class="card lock" data-until="p6-str"><p style="margin:0">La parte successiva si apre quando finisci <b>Il punto finale</b>, qui sopra.</p></div>
 <div data-after="p6-str">
  <div class="card"><h3 style="margin-top:0">Prova sulla macchina vera</h3>
   <p>In laboratorio, in <code>/lab/8_strings</code>, ci sono <code>0_strings.c</code> e <code>4_strings.c</code>.</p>
   <ol><li>Leggi <code>0_strings.c</code>. Prevedi le due righe che stampa, poi compila e prova.</li>
    <li>Metti <code>"ciao!"</code> al posto di <code>"ciao"</code>, e lascia il vettore di 5. Cosa stampa la seconda riga? C'è ancora lo 0?</li>
    <li>Scrivi un programma tuo con <code>char testo[10] = "ciao";</code> che stampa <code>sizeof testo</code> e <code>strlen(testo)</code>. Prima prevedi i due numeri.</li>
    <li>Leggi <code>4_strings.c</code>: quattro <code>printf</code> con <code>%s</code>. Cosa stampano?</li></ol>
   <details><summary>Se ti blocchi</summary><p><code>0_strings.c</code> stampa <code>c i a o</code> (il <code>\0</code> non si vede) e poi <code>99 105 97 111 0</code>. Con <code>"ciao!"</code> stampa <code>99 105 97 111 33</code>: lo 0 non c'è più. Il C lo permette senza avvisare: le 5 lettere riempiono il vettore e il <code>\0</code> resta fuori. Così non è più una stringa: usarla con <code>%s</code> sarebbe un comportamento indefinito. Il tuo programma stampa 10 e 4 (ricorda <code>#include &lt;string.h&gt;</code> e <code>%zu</code>). <code>4_strings.c</code> stampa «ciao» quattro volte: i tre modi di scrivere una stringa li confronti nella <a href="#m7">Missione 7</a>.</p></details></div>

  <details class="cpp"><summary>E in C++?</summary><div>
   <p>In C++ c'è <code>std::string</code>: una stringa che sa quanto è lunga e cresce da sola, senza pensare al <code>\0</code>. Le stringhe del C funzionano anche in C++. Vedi il percorso <a href="?progetto=cpp-base#home">Dal C al C++</a>.</p></div></details>

  <details class="deep"><summary>Approfondimenti</summary><div>
   <h4>Dalla dispensa</h4>
   <blockquote>«Il carattere di fine stringa \0 è diverso dal carattere '0' (il valore in ASCII del carattere '0' è 48).»
    <cite>2cornot2c, <a href="https://github.com/TheBitPoets/2cornot2c#le-stringhe">Le stringhe</a></cite></blockquote>
   <h4>Virgolette doppie e singole</h4>
   <p><code>'a'</code> con le virgolette singole è un <b>char</b>: un numero, 97. <code>"a"</code> con le doppie è una <b>stringa</b>: due char, <code>'a'</code> e <code>\0</code>. Non si scambiano.</p>
   <h4>Tre numeri diversi</h4>
   <p>Per <code>char testo[10] = "ciao";</code> la dispensa distingue tre cose. La <b>dimensione</b> del vettore: <code>sizeof testo</code>, 10 byte. La <b>lunghezza</b> della stringa: <code>strlen(testo)</code>, 4. La <b>capacità</b>: la stringa più lunga che ci sta, 10 - 1 = 9 lettere, perché un posto serve al <code>\0</code>. Lo trovi nella sezione <a href="https://github.com/TheBitPoets/2cornot2c#dimensione-dellarray-lunghezza-della-stringa-e-capacit%C3%A0">Dimensione dell'array, lunghezza della stringa e capacità</a>.</p>
   <h4>Per chi conosce le serie di dati</h4>
   <p>Una stringa è come una serie di misure che finisce con un valore speciale «fine dati». Chi legge non sa quanti dati ci sono: va avanti finché lo trova. Se il valore manca, continua a leggere oltre.</p></div></details>

  <div class="remember"><h3>Ricorda</h3><ul>
   <li>Una stringa è un vettore di char che finisce con <code>\0</code> (vale 0). <code>"gatto"</code> occupa 6 char.</li>
   <li><code>'\0'</code> (vale 0) non è <code>'0'</code> (la cifra, vale 48).</li>
   <li><code>printf("%s", s)</code> stampa da s fino al primo <code>\0</code>.</li>
   <li><code>sizeof</code> = i byte del vettore. <code>strlen</code> = le lettere prima del <code>\0</code>.</li></ul></div>
 </div>
`,
  init() {
    const { $, gameBox } = LI;
    $('#g-p6a').innerHTML = gameBox('p6-str', 'm6', 'Il punto finale', 'Premi «Avanti» fino alla fine. Poi la verifica su un\'altra stringa.');
    const G = $('#g-p6a .gb');
    G.innerHTML = '<div class="trace"></div><div class="tgame" hidden><h4>Ora tocca a te</h4><p>Un\'altra stringa, <code>char citta[7] = "Roma";</code>, nelle sue 7 celle. Clicca ogni cella e leggi cosa contiene. Poi la verifica.</p><div class="tg"></div></div>';
    const show = () => { G.querySelector('.tgame').hidden = false; };
    LI.codeTrace(G.querySelector('.trace'), { code: CODE, runs: [{ label: 'Avvia', steps: STEPS }], wide: true, mem: (v, hi) => LI.memBoxes(LI.memBoxes.of(MEM, v, hi)), onEnd: show });
    if (LI.hasStar('p6-str')) show();
    LI.exploreCheck(G.querySelector('.tg'), {
      svg: LI.memBoxes(CELLS, 'La memoria della stringa citta'), parts: PARTS, checks: CHECKS, star: 'p6-str', bar: false, wide: true,
      start: '<p style="margin:0">Comincia dalla prima cella a sinistra.</p>',
      show: k => H(PARTS[k].name, `<p style="margin:0">${WHAT[k]}</p>`),
      done: '<p><b>Sai com\'è fatta una stringa.</b> Sotto trovi la prova sulla macchina vera.</p>' });
  },
});
})(typeof window !== 'undefined' ? window : globalThis);
