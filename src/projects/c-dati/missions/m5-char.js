/* Missione 5 di «Dati e operatori»: il tipo char (dispensa: char, Stampare un char).
   Metafora dichiarata, una sola: la tabella ASCII è come il guardaroba di un teatro (in memoria c'è il numero del
   cartellino; quando stampi con %c il computer guarda la tabella e mostra il carattere corrispondente).
   1. La tabella ASCII: un carattere in memoria è un numero di 1 byte ('0'=48, 'A'=65, 'a'=97) -> stella d5-ascii
   2. Scrivere un char in C: apici singoli 'T', numero 84, errori con "T" e T senza apici       -> stella d5-quote
   3. Stampare un char: %c (carattere), %d (numero), %#x (esadecimale), 'C' + 1                 -> stella d5-print
   Poi la prova sulla macchina vera in /lab/3_datatype con print_char.c e ascii.c. */
(function (root) {
const LI = root.LI;
const H = (t, b) => `<h3 style="margin-top:0">${t}</h3>${b}`;
const byte = n => n.toString(2).padStart(8, '0');
const hex = n => '0x' + n.toString(16).toUpperCase();
const cells = bits => bits.split('').map(b => `<span class="xb">${b}</span>`).join('');

/* ---- 1. La tabella ASCII ---- */
const ASCII = {
 c33:{name:"'!'",ch:'!',code:33,grp:'un segno di punteggiatura',what:'È il primo carattere visibile dopo lo spazio (che vale 32).'},
 c48:{name:"'0'",ch:'0',code:48,grp:'una cifra',what:'Attenzione: il carattere <code>\'0\'</code> scritto sulla tastiera in memoria vale <b>48</b>, non 0. Le cifre vanno in fila da <code>\'0\'</code> (48) a <code>\'9\'</code> (57).'},
 c57:{name:"'9'",ch:'9',code:57,grp:'una cifra',what:'È l\'ultima cifra: 48 + 9 = <b>57</b>.'},
 c65:{name:"'A'",ch:'A',code:65,grp:'una lettera maiuscola',what:'È l\'esempio della dispensa: vale <b>65</b> (64 + 1, in esadecimale <code>0x41</code>). Le maiuscole vanno in ordine alfabetico da <code>\'A\'</code> (65) a <code>\'Z\'</code> (90).'},
 c66:{name:"'B'",ch:'B',code:66,grp:'una lettera maiuscola',what:'Viene subito dopo <code>\'A\'</code> (65), quindi vale 65 + 1 = <b>66</b>.'},
 c90:{name:"'Z'",ch:'Z',code:90,grp:'una lettera maiuscola',what:'È l\'ultima lettera maiuscola dell\'alfabeto inglese (26 lettere: da 65 a 90).'},
 c97:{name:"'a'",ch:'a',code:97,grp:'una lettera minuscola',what:'Le minuscole sono separate dalle maiuscole: partono da <b>97</b> e arrivano a 122. Ogni minuscola vale <b>32 in più</b> della sua maiuscola: 65 + 32 = 97.'},
 c98:{name:"'b'",ch:'b',code:98,grp:'una lettera minuscola',what:'Viene subito dopo <code>\'a\'</code> (97), oppure è <code>\'B\'</code> (66) + 32 = <b>98</b>.'}};
const aWhy = (ans, extra = () => '') => Object.fromEntries(Object.entries(ASCII).filter(([k]) => !ans.includes(k)).map(([k, c]) =>
  [k, `<code>${c.name}</code> nella tabella ASCII vale <b>${c.code}</b> (${c.grp}).${extra(k, c)}`]));
const ASCII_CHECKS = [
 { q: '<b>Clicca il carattere</b> che in memoria vale <b>65</b> (in esadecimale <code>0x41</code>): è l\'esempio della dispensa.', a: ['c65'],
   why: aWhy(['c65'], (k, c) => k === 'c97' ? ' Questa è la <code>a</code> minuscola: le maiuscole vengono prima.' : ''),
   ex: 'Un altro esempio: nel guardaroba il cartellino 65 è della prima giacca della fila delle maiuscole, la A.',
   ok: 'Giusto: <code>\'A\'</code> vale 65 = <code>01000001</code> = <code>0x41</code>.' },
 { q: 'Le lettere vanno in ordine alfabetico, di uno in uno. Se <code>\'A\'</code> vale 65, <b>clicca il carattere</b> che vale <b>66</b>.', a: ['c66'],
   why: aWhy(['c66']),
   ex: 'Un altro esempio: se la stanza A di un corridoio ha il numero 65, la stanza B subito accanto ha il 66.',
   ok: 'Giusto: dopo <code>\'A\'</code> (65) viene <code>\'B\'</code> (66).' },
 { q: 'Il carattere <code>\'0\'</code> scritto sulla tastiera non ha codice 0. <b>Clicca il carattere</b> che in memoria vale <b>48</b>.', a: ['c48'],
   why: aWhy(['c48']),
   ex: 'Un altro esempio: su una maglia da calcio il numero «0» stampato sulla schiena è un disegno, non vuol dire «nessuna maglia». Nella tabella ASCII il disegno dello zero sta alla casella 48.',
   ok: 'Giusto: <code>\'0\'</code> vale 48, e le cifre vanno da 48 (<code>\'0\'</code>) a 57 (<code>\'9\'</code>).' },
 { q: 'Ogni minuscola vale <b>32 in più</b> della sua maiuscola (<code>\'a\'</code> è 65 + 32 = 97). Se <code>\'B\'</code> vale 66, <b>clicca il carattere</b> che vale <b>98</b> (66 + 32).', a: ['c98'],
   why: aWhy(['c98'], (k) => k === 'c66' ? ' Questa è la <code>B</code> maiuscola (66): aggiungendo 32 passi alla minuscola.' : ''),
   ex: 'Un altro esempio: se i posti del piano di sopra hanno tutti 32 in più di quelli del piano di sotto, sopra il posto 66 c\'è il 98.',
   ok: 'Giusto: <code>\'b\'</code> vale 66 + 32 = 98 (ed è anche <code>\'a\'</code> + 1 = 97 + 1).' }];
const asciiFull = () => {
  const cells = [];
  for (let i = 32; i < 128; i++) {
    const ch = i === 32 ? 'spazio' : i === 127 ? 'DEL' : LI.esc(String.fromCharCode(i));
    const cls = i >= 48 && i <= 57 ? ' d' : i >= 65 && i <= 90 ? ' u' : i >= 97 && i <= 122 ? ' l' : '';
    cells.push(`<div class="acell${cls}"><span class="an">${i}</span><b class="mono">${ch}</b></div>`);
  }
  return `<details class="deep ascii-ref"><summary>La tabella ASCII completa (da 32 a 127, come in <code>ascii.c</code> della dispensa)</summary><div>
   <p style="margin:8px 0">Nella dispensa questa tabella viene stampata dal programma <a href="https://github.com/TheBitPoets/2cornot2c/blob/main/lab/3_datatype/ascii.c"><code>/lab/3_datatype/ascii.c</code></a> (sezioni <a href="https://github.com/TheBitPoets/2cornot2c#char"><code>char</code></a> e <a href="https://github.com/TheBitPoets/2cornot2c#stampare-un-char">Stampare un <code>char</code></a>). I codici da 0 a 31 sono comandi di controllo non stampabili (come <code>10</code> = a capo <code>'\\n'</code>).</p>
   <p class="alegend"><span class="acell d"><span class="an">48…57</span><b>cifre</b></span> <span class="acell u"><span class="an">65…90</span><b>MAIUSCOLE</b></span> <span class="acell l"><span class="an">97…122</span><b>minuscole</b></span></p>
   <div class="agrid" role="region" aria-label="Tabella ASCII da 32 a 127">${cells.join('')}</div></div></details>`;
};
const asciiPic = () => `<div class="typerow ascii" role="group" aria-label="Caratteri della tabella ASCII">${Object.entries(ASCII).map(([k, c]) =>
  `<button class="obox part" data-p="${k}" tabindex="0"><h4>${c.name}</h4><span class="mono acode">${c.code}</span></button>`).join('')}</div>
  <div class="xpic aview"><div class="xrow"><span class="xlab">1 byte in memoria (8 bit)</span></div>
  <div class="xrow"><span class="xgrp">${cells('????????')}</span></div><p class="xval" aria-live="polite"></p></div>`;

/* ---- 2. Scrivere un char in C: gli apici singoli ---- */
const QUOTE = {
 q1:{name:"char c1 = 'T';",ok:1,gcc:'<span class="okc">✔ Nessun errore.</span> <code>\'T\'</code> tra <b>apici singoli</b> è un carattere: nella cella di <code>c1</code> va il suo codice ASCII, <b>84</b>.',
     what:'Gli <b>apici singoli</b> <code>\'T\'</code> dicono al compilatore: «cerca la lettera T nella tabella ASCII e metti quel numero (84) nella variabile».'},
 q2:{name:'char c2 = 84;',ok:1,gcc:'<span class="okc">✔ Nessun errore.</span> <code>char</code> è un tipo intero da 1 byte: nella cella di <code>c2</code> va <b>84</b>, lo stesso identico byte di <code>\'T\'</code>.',
     what:'Un <code>char</code> contiene un numero di 1 byte: scrivere <code>84</code> oppure <code>\'T\'</code> mette in memoria gli stessi identici 8 bit (<code>01010100</code>).'},
 q3:{name:'char errore = "T";',ok:0,gcc:'<span class="warn">warning: initialization of \'char\' from \'char *\' makes integer from pointer without a cast</span>',
     what:'<b>Errore della dispensa:</b> le <b>virgolette doppie</b> <code>"T"</code> in C servono per le <b>stringhe</b> (testo di più caratteri, che vedrai nel percorso sui puntatori), non per un singolo <code>char</code>.'},
 q4:{name:'char altro_errore = T;',ok:0,gcc:'<span class="err">error: \'T\' undeclared (first use in this function)</span>',
     what:'<b>Errore della dispensa:</b> senza apici, per il compilatore <code>T</code> è il nome di una <b>variabile</b>. La cerca, non la trova e si ferma.'}};
const QUOTE_CHECKS = [
 { q: '<b>Clicca la riga</b> dove il compilatore pensa che <code>T</code> sia una <b>variabile</b> e si ferma con un errore.', a: ['q4'],
   why: { q1: 'Qui <code>\'T\'</code> ha gli apici singoli: per il compilatore è il carattere T, non una variabile.',
          q2: 'Qui c\'è il numero 84: nessuna variabile <code>T</code>.',
          q3: 'Qui ci sono le virgolette doppie <code>"T"</code>: il compilatore la legge come una stringa, non come una variabile.' },
   ex: 'Un altro esempio: se scrivi «chiama Marco» senza virgolette parli di una persona; se scrivi «la parola \'Marco\'» parli delle cinque lettere.',
   ok: 'Giusto: senza apici, <code>T</code> per il compilatore è l\'identificatore di una variabile.' },
 { q: '<b>Clicca la riga</b> sbagliata perché usa le virgolette delle <b>stringhe</b> al posto degli apici singoli.', a: ['q3'],
   why: { q1: 'Qui ci sono gli apici singoli <code>\'T\'</code>, che sono quelli giusti per un <code>char</code>.',
          q2: 'Qui c\'è un numero intero, senza virgolette.',
          q4: 'Qui non ci sono virgolette di nessun tipo: <code>T</code> è scritto senza apici.' },
   ex: 'Un altro esempio: mettere una lettera sola in una busta da pacchi postali invece che in una busta da lettera.',
   ok: 'Giusto: <code>"T"</code> con le virgolette doppie è una stringa; per un <code>char</code> servono gli apici singoli <code>\'T\'</code>.' },
 { q: 'Nella tabella ASCII <code>\'T\'</code> vale 84. <b>Clicca l\'altra riga giusta</b> che mette in memoria gli stessi bit di <code>char c1 = \'T\';</code>.', a: ['q2'],
   why: { q1: 'Questa è già <code>char c1 = \'T\';</code>: la domanda chiede l\'<b>altra</b> riga che mette in memoria lo stesso valore.',
          q3: 'Questa riga è sbagliata: usa le virgolette doppie.',
          q4: 'Questa riga non compila: <code>T</code> senza apici non esiste.' },
   ex: 'Un altro esempio: dire «la lettera A» o «il cartellino numero 65» indica lo stesso posto nella tabella ASCII.',
   ok: 'Giusto: <code>char c2 = 84;</code> e <code>char c1 = \'T\';</code> salvano in memoria lo stesso byte (84).' }];
const quotePic = () => `<div class="code fcode" role="group" aria-label="Quattro modi di inizializzare un char">${Object.entries(QUOTE).map(([k, r], i) =>
  `<div class="ln"><span class="no">${i + 1}</span><span class="tx"><button class="lnbtn part" data-p="${k}" tabindex="0">${LI.esc(r.name)}</button></span></div>`).join('')}</div>
  <div class="gccout qgcc" style="margin-top:10px" aria-live="polite">Clicca una riga per vedere cosa risponde gcc.</div>`;

/* ---- 3. Stampare un char: %c oppure %d? ---- */
const PRINT = {
 p1:{name:'printf("%c\\n", voto);',out:'C',what:'<code>%c</code> (c come <i>character</i>, carattere): <code>printf</code> prende il numero nella cella (67), lo cerca nella tabella ASCII e stampa la lettera <b>C</b>.'},
 p2:{name:'printf("%d\\n", voto);',out:'67',what:'<code>%d</code>: <code>printf</code> stampa direttamente il <b>numero intero</b> contenuto nella cella, in decimale: <b>67</b>.'},
 p3:{name:'printf("%#x\\n", voto);',out:'0x43',what:'<code>%#x</code>: stampa lo stesso numero (67 = 4 × 16 + 3) in <b>esadecimale</b> con <code>0x</code> davanti: <b>0x43</b>.'},
 p4:{name:'printf("%c\\n", voto + 1);',out:'D',what:'In memoria <code>voto</code> è il numero 67: <code>voto + 1</code> fa <b>68</b>. Poi <code>%c</code> cerca 68 nella tabella ASCII e stampa la lettera dopo la C: <b>D</b>.'}};
const PRINT_CHECKS = [
 { q: 'Nella tabella ASCII <code>\'C\'</code> vale 67. <b>Clicca la riga</b> che stampa <b>67</b>.', a: ['p2'],
   why: { p1: '<code>%c</code> traduce il numero nella lettera della tabella ASCII: stampa <code>C</code>, non 67.',
          p3: '<code>%#x</code> stampa il numero in esadecimale: <code>0x43</code>.',
          p4: 'Qui c\'è <code>%c</code> e c\'è anche <code>+ 1</code>: stampa la lettera <code>D</code>.' },
   ex: 'Un altro esempio: al guardaroba chiedi «che numero c\'è sul cartellino?» invece di chiedere il cappotto.',
   ok: 'Giusto: <code>%d</code> mostra il numero decimale salvato nel byte: 67.' },
 { q: '<b>Clicca la riga</b> che stampa la lettera <b>C</b>.', a: ['p1'],
   why: { p2: '<code>%d</code> stampa il numero 67, non la lettera.',
          p3: '<code>%#x</code> stampa <code>0x43</code>, in esadecimale.',
          p4: 'Questa aggiunge 1 al codice di <code>\'C\'</code> (67 + 1 = 68) e stampa la lettera successiva, <code>D</code>.' },
   ex: 'Un altro esempio: consegni il cartellino 67 al guardaroba e ritiri l\'oggetto corrispondente, la lettera C.',
   ok: 'Giusto: <code>%c</code> è il segnaposto che stampa il carattere corrispondente al codice ASCII.' },
 { q: '<b>Clicca la riga</b> che stampa la lettera <b>D</b>, cioè il carattere subito dopo <code>\'C\'</code>.', a: ['p4'],
   why: { p1: 'Questa stampa <code>voto</code> così com\'è: <code>C</code>.',
          p2: 'Questa stampa il numero 67.',
          p3: 'Questa stampa <code>0x43</code>.' },
   ex: 'Un altro esempio: in un elenco numerato in ordine alfabetico, se passi al numero successivo (+1) trovi la lettera successiva.',
   ok: 'Giusto: <code>voto + 1</code> vale 68, e con <code>%c</code> il codice 68 diventa la lettera <code>D</code>.' }];
const printPic = () => {
  const b = k => `<button class="lnbtn part" data-p="${k}" tabindex="0">${LI.esc(PRINT[k].name)}</button>`;
  const L = ["char voto = 'C';", b('p1'), b('p2'), b('p3'), b('p4')];
  return `<div class="code fcode" role="group" aria-label="Stampare una variabile char con diversi segnaposto">${L.map((l, i) =>
    `<div class="ln"><span class="no">${i + 1}</span><span class="tx">${l}</span></div>`).join('')}</div>
    <div class="gccout pout" style="margin-top:10px" aria-live="polite">Clicca una riga per vedere cosa stampa sullo schermo.</div>`;
};

LI.mission('c-dati', {
  id: 'm5', num: 5, nav: 'Il tipo char', title: 'Il tipo char',
  desc: 'Come il computer conserva le lettere e i simboli: la tabella ASCII, gli apici singoli, %c e %d.',
  html: String.raw`
 <h1>Missione 5 · Il tipo <code>char</code></h1>
 <div class="goals"><h3>Cosa imparerai</h3><ul>
  <li>Come fa il computer a conservare una lettera se in memoria ci sono solo numeri: la tabella <b>ASCII</b>.</li>
  <li>Come si scrive un carattere in C: gli <b>apici singoli</b> <code>'A'</code> (e gli errori da evitare).</li>
  <li>Come stampare lo stesso <code>char</code> come lettera (<code>%c</code>) o come numero (<code>%d</code>, <code>%#x</code>).</li></ul></div>

 <p>Nella <a href="#m1">Missione 1</a> hai visto che una cella di memoria contiene solo bit, cioè un numero. Come fa allora il computer a salvare una lettera, come <code>A</code>, o un punto esclamativo <code>!</code>?</p>
 <p>Usa una tabella che dà un numero a ogni carattere: la tabella <b>ASCII</b>. <b>È come il guardaroba di un teatro:</b> nella cella di memoria c'è solo il numero del cartellino (per esempio <b>65</b>); quando il programma deve mostrare una lettera sullo schermo, guarda la tabella e disegna il simbolo numero 65, cioè <b>A</b>.</p>
 <p>Il tipo del C per un carattere si chiama <code>char</code> (da <i>character</i>) e occupa <b>1 byte</b> (8 bit). Nella tabella ASCII (spiegata nella dispensa alla sezione <a href="https://github.com/TheBitPoets/2cornot2c#char"><code>char</code></a>) i caratteri sono ordinati a gruppi, di uno in uno: le cifre da <code>'0'</code> (48) a <code>'9'</code> (57), le maiuscole da <code>'A'</code> (65) a <code>'Z'</code> (90), le minuscole da <code>'a'</code> (97) a <code>'z'</code> (122). Qui sotto trovi sia la tabella completa da aprire, sia 8 caratteri da provare uno per uno.</p>
 <div id="ascii-full"></div>
 <div id="g-d5a"></div>

 <div class="card lock" data-until="d5-ascii"><p style="margin:0">La parte successiva si apre quando finisci <b>La tabella ASCII</b>, qui sopra.</p></div>
 <div data-after="d5-ascii">
  <h2>Scrivere un <code>char</code> in C: gli apici singoli</h2>
  <p>Nel codice C un carattere si scrive chiuso tra <b>apici singoli</b>: <code>'A'</code>. La dispensa mostra due errori molto frequenti: usare le virgolette doppie <code>"T"</code> (che in C sono per le stringhe, cioè testo di più caratteri) oppure dimenticare gli apici e scrivere <code>T</code> (che il compilatore scambia per il nome di una variabile). Clicca ogni riga.</p>
  <div id="g-d5b"></div>
  <div class="card lock" data-until="d5-quote"><p style="margin:0">La parte successiva si apre quando finisci <b>Gli apici singoli</b>, qui sopra.</p></div>
 </div>

 <div data-after="d5-quote">
  <h2>Stampare un <code>char</code>: <code>%c</code> oppure <code>%d</code>?</h2>
  <p>Dentro una variabile <code>char</code> c'è un numero. Quando la stampi con <code>printf</code>, è il <b>segnaposto</b> (<a href="#m3">Missione 3</a>) a decidere cosa appare sullo schermo: con <code>%c</code> vedi il carattere della tabella ASCII, con <code>%d</code> vedi il numero. E siccome è un numero, puoi anche sommarci 1. Clicca ogni riga con il bordo.</p>
  <div id="g-d5c"></div>
 </div>

 <div data-after="d5-print">
  <div class="card"><h3 style="margin-top:0">Prova sulla macchina vera</h3>
   <p>In laboratorio vai nella cartella <code>/lab/3_datatype</code>: ci sono due programmi della dispensa dedicati a <code>char</code>.</p>
   <ol><li>Apri <code>print_char.c</code> con vim: dentro c'è <code>char lettera_a = 'A';</code> stampata quattro volte (con <code>%c</code>, <code>%d</code>, <code>%u</code>, <code>%#x</code>). <b>Prima</b> di avviarlo, scrivi su un foglio le 4 righe che ti aspetti.</li>
    <li>Compilalo in <code>bin/print_char</code> e avvialo. Avevi ragione?</li>
    <li>Ora apri <code>ascii.c</code>: stampa tutti i codici da 33 a 127 con <code>printf("%d\t%c\n", i, i);</code> (la stessa variabile <code>i</code> stampata prima come numero e poi come carattere!). Compilalo e avvialo, poi cerca nell'elenco dove cominciano le cifre, le maiuscole e le minuscole.</li></ol>
   <details><summary>Se ti blocchi</summary><p><code>'A'</code> vale 65: in esadecimale 65 = 4 × 16 + 1 = <code>0x41</code>. Quindi <code>print_char</code> stampa <code>A</code>, <code>65</code>, <code>65</code>, <code>0x41</code>. Per compilare: <code>gcc -o bin/print_char print_char.c</code> e poi <code>bin/print_char</code>.</p></details></div>

  <details class="cpp"><summary>E in C++?</summary><div>
   <p>Il tipo <code>char</code>, gli apici singoli <code>'A'</code> e la tabella ASCII funzionano allo stesso modo.</p>
   <p style="margin:0">Con <code>std::cout</code> non ci sono segnaposto (<a href="?progetto=cpp-base#m1">Dal C al C++, Missione 1</a>): se scrivi <code>std::cout &lt;&lt; lettera_a;</code>, <code>cout</code> vede che la variabile è un <code>char</code> e stampa la lettera <code>A</code>. Se vuoi vedere il numero 65, usi un cast a <code>int</code>: <code>std::cout &lt;&lt; (int) lettera_a;</code>.</p></div></details>

  <details class="deep"><summary>Approfondimenti</summary><div>
   <h4>Dalla dispensa</h4>
   <blockquote>«Per inizializzare una variabile di tipo char a uno specifico carattere è necessario usare il singolo apice: '»
    <cite>2cornot2c, <a href="https://github.com/TheBitPoets/2cornot2c#char">char</a></cite></blockquote>
   <blockquote>«Il valore decimale per rappresentare il carattere A è 65; in memoria vengono salvati valori binari che poi, attraverso il sistema di codifica ASCII, vengono convertiti in caratteri.»
    <cite>2cornot2c, <a href="https://github.com/TheBitPoets/2cornot2c#stampare-un-char">Stampare un char</a></cite></blockquote>
   <h4>Perché tra maiuscole e minuscole c'è proprio 32?</h4>
   <p>Non è un numero a caso: 32 è una potenza di 2 (2<sup>5</sup>), cioè <b>un solo bit</b> (il sesto da destra). Guarda gli 8 bit di <code>'A'</code> (65) e di <code>'a'</code> (97):<br>
   <code>'A'</code> = <code>01<b>0</b>00001</code> (64 + 1 = 65)<br>
   <code>'a'</code> = <code>01<b>1</b>00001</code> (64 + 32 + 1 = 97)<br>
   Cambia un solo interruttore! Chi ha progettato l'ASCII lo ha scelto apposta per rendere semplicissimo passare da maiuscolo a minuscolo.</p>
   <h4>Caratteri speciali e lettere accentate</h4>
   <p>I codici ASCII da 0 a 31 non sono simboli stampabili, ma comandi di controllo: per esempio 10 è l'andata a capo, che in C si scrive <code>'\n'</code>, e 9 è la tabulazione <code>'\t'</code> (usata in <code>ascii.c</code>). L'ASCII usa 7 bit (da 0 a 127) e contiene solo le lettere inglesi: le lettere accentate (<code>è</code>, <code>à</code>) e le emoji oggi usano la codifica <b>UTF-8</b>, che per i primi 128 codici è identica all'ASCII e per gli altri usa da 2 a 4 byte.</p></div></details>

  <div class="remember"><h3>Ricorda</h3><ul>
   <li>Un <code>char</code> occupa <b>1 byte</b> e contiene un numero: la tabella <b>ASCII</b> dice a quale carattere corrisponde.</li>
   <li>Nella tabella ASCII vanno in ordine: cifre <code>'0'</code>…<code>'9'</code> (48…57), maiuscole <code>'A'</code>…<code>'Z'</code> (65…90), minuscole <code>'a'</code>…<code>'z'</code> (97…122, cioè maiuscola + 32).</li>
   <li>Un carattere si scrive tra <b>apici singoli</b>: <code>'A'</code>. Con le virgolette doppie <code>"A"</code> è una stringa; senza apici <code>A</code> è il nome di una variabile.</li>
   <li>In <code>printf</code>: <code>%c</code> stampa il carattere, <code>%d</code> stampa il numero intero, <code>%#x</code> il numero in esadecimale.</li></ul></div>
 </div>
`,
  init() {
    const { $, gameBox } = LI;

    /* ---- 1. La tabella ASCII ---- */
    $('#ascii-full').innerHTML = asciiFull();
    $('#g-d5a').innerHTML = gameBox('d5-ascii', 'm5', 'La tabella ASCII', 'Clicca ogni carattere e guarda il byte in memoria. Poi la verifica.');
    const A = $('#g-d5a .gb');
    const setAscii = c => {
      A.querySelector('.aview .xgrp').innerHTML = cells(c ? byte(c.code) : '????????');
      A.querySelector('.aview .xval').innerHTML = c ? `<code>${c.name}</code> → in memoria: <code>${byte(c.code)}</code> = <b>${c.code}</b> (in esadecimale <code>${hex(c.code)}</code>)` : '';
    };
    LI.exploreCheck(A, {
      svg: asciiPic(), parts: ASCII, checks: ASCII_CHECKS, star: 'd5-ascii', bar: false, wide: true,
      start: '<p style="margin:0">Comincia da <code>\'A\'</code> (65), l\'esempio della dispensa.</p>',
      show: k => { const c = ASCII[k]; A.querySelector('.ascii').classList.remove('hidecode'); setAscii(c);
        return H(`<code>${c.name}</code> → codice <b>${c.code}</b>`, `<p style="margin:0">È ${c.grp}. ${c.what}</p>`); },
      onCheck: () => { A.querySelector('.ascii').classList.add('hidecode'); setAscii(null); const d = $('#ascii-full details'); if (d) d.open = false; },
      done: '<p><b>Sai come i caratteri diventano numeri in memoria.</b> Sotto si è aperta la parte successiva.</p>' });

    /* ---- 2. Scrivere un char in C: gli apici singoli ---- */
    $('#g-d5b').innerHTML = gameBox('d5-quote', 'm5', 'Gli apici singoli', 'Clicca ogni riga e guarda cosa risponde gcc. Poi la verifica.');
    const B = $('#g-d5b .gb');
    LI.exploreCheck(B, {
      svg: quotePic(), parts: QUOTE, checks: QUOTE_CHECKS, star: 'd5-quote', bar: false, wide: true,
      start: '<p style="margin:0">Comincia dalla riga 1.</p>',
      show: k => { const r = QUOTE[k]; B.querySelector('.qgcc').innerHTML = r.gcc;
        return H(`<code>${LI.esc(r.name)}</code>`, `<p style="margin:0">${r.what}</p>`); },
      onCheck: () => { B.querySelector('.qgcc').textContent = 'Durante la verifica il messaggio di gcc è nascosto.'; },
      done: '<p><b>Sai scrivere un carattere in C senza cadere nelle trappole.</b> Sotto si è aperta la parte successiva.</p>' });

    /* ---- 3. Stampare un char: %c oppure %d? ---- */
    $('#g-d5c').innerHTML = gameBox('d5-print', 'm5', 'Stampare un char', 'Clicca ogni riga con il bordo. Poi la verifica.');
    const C = $('#g-d5c .gb');
    LI.exploreCheck(C, {
      svg: printPic(), parts: PRINT, checks: PRINT_CHECKS, star: 'd5-print', bar: false, wide: true,
      start: '<p style="margin:0">Comincia dalla riga 2 (<code>%c</code>).</p>',
      show: k => { const r = PRINT[k]; C.querySelector('.pout').innerHTML = `<span class="dim">$ ./stampa_char</span>\n<span class="okc">${r.out}</span>`;
        return H(`<code>${LI.esc(r.name)}</code>`, `<p style="margin:0">${r.what}</p>`); },
      onCheck: () => { C.querySelector('.pout').textContent = 'Durante la verifica l\'uscita sul terminale è nascosta.'; },
      done: '<p><b>Sai stampare un <code>char</code> come carattere e come numero.</b> Sotto trovi la prova sulla macchina vera e il riassunto.</p>' });
  },
});
})((typeof window !== 'undefined' ? window : globalThis));
