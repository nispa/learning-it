/* Missione 6 di «Rappresentare l'informazione»: le immagini. Pixel, bianco e nero, grigi, RGB, profondità di colore,
   peso, risoluzione, compressione lossless (RLE) e lossy (JPEG), immagini vettoriali (lezione UA1_LEZ06).
   Metafora dichiarata, una sola: un'immagine raster è come un mosaico: tante tessere, ognuna di un colore solo.
   1. Un procedimento da seguire con «Avanti»: una casetta di 7 × 5 pixel scritta in bit, poi grigi, colori, il peso di
      una foto, la compressione e il vettoriale; poi la verifica su una T di 5 × 5 pixel, cliccando i cartellini -> stella n6-img */
(function (root) {
const LI = root.LI;
const C = s => LI.esc(s);
const ROWS = ['0001000', '0011100', '0111110', '0110110', '0110110'];
const grid = (rows, n, cols) => `<div class="igrid" style="grid-template-columns:repeat(${cols},26px)" role="img" aria-label="Una griglia di pixel">${rows.map((r, i) => [...r].map(b => `<span class="${i < n ? (b === '1' ? 'on' : '') : 'no'}">${i < n ? b : ''}</span>`).join('')).join('')}</div>`;

const CODE = ['Divido il disegno in una griglia di 7 × 5 pixel', ...ROWS.map((r, i) => `Riga ${i + 1}: ${r}`), '7 × 5 = 35 pixel × 1 bit = 35 bit', '256 grigi: 8 bit per pixel', 'Colori RGB: 24 bit per pixel',
  'Una foto 1920 × 1080 in RGB', 'Compressione: RLE e JPEG', 'Immagine vettoriale'].map(C);
const mem = v => grid(ROWS, v.n, 7) + (v.note ? `<p style="margin:4px 0">${v.note}</p>` : '');
const steps = LI.codeTrace.record((s, v) => {
  v.n = 0; v.note = '';
  s(0, 'Prima cosa: sopra il disegno metto una griglia. Ogni quadratino si chiama <b>pixel</b> (da <i>picture element</i>). È il campionamento dell\'immagine (<a href="#m2">Missione 2</a>).');
  ROWS.forEach((r, i) => { v.n = i + 1; s(1 + i, i ? `Riga ${i + 1}: ${r}.` : 'Seconda cosa: ogni pixel diventa un numero. In bianco e nero basta 1 bit: <b>0 = bianco</b>, <b>1 = nero</b>. La prima riga è 0001000.'); });
  v.note = '35 bit'; s(6, 'Le righe una dopo l\'altra, da sinistra a destra e dall\'alto in basso: 35 bit in fila. Chi le legge, sapendo che la griglia è larga 7, ridisegna la casetta. Con più pixel, il disegno è più preciso.');
  v.note = '35 pixel × 8 bit = 35 byte'; s(7, 'Per i grigi servono più bit per pixel: con 8 bit, cioè un byte, ci sono 256 grigi, dallo 0 (nero) al 255 (bianco). L\'occhio non ne distingue di più.');
  v.note = '35 pixel × 3 byte = 105 byte'; s(8, 'A colori, ogni pixel ha tre numeri: quanto <b>rosso</b>, quanto <b>verde</b>, quanto <b>blu</b> (RGB), da 0 a 255 ciascuno. 3 byte, 24 bit: più di 16 milioni di colori. I bit per pixel si chiamano <b>profondità di colore</b>.');
  v.note = '1920 × 1080 × 3 = 6.220.800 byte (circa 6 MB)'; s(9, 'Una foto grande come uno schermo HD: 1920 × 1080 = 2.073.600 pixel, per 3 byte: 6.220.800 byte, circa 6 MB. Il <b>peso</b> di un\'immagine è pixel × profondità di colore.');
  v.note = 'Riga 3 con RLE: «1 volta 0, 5 volte 1, 1 volta 0»'; s(10, 'Per pesare meno, le immagini si <b>comprimono</b>. Senza perdita (<i>lossless</i>): RLE scrive «5 volte 1» invece di 11111, e si torna identici. Con perdita (<i>lossy</i>): il JPEG butta via piccole differenze di colore che l\'occhio quasi non nota. Una foto da 6 MB diventa di qualche centinaio di KB.');
  v.note = 'Vettoriale: «un triangolo sopra un rettangolo, con una porta»'; s(11, 'Un\'immagine <b>vettoriale</b> non salva i pixel: salva le istruzioni per disegnarla (linee, cerchi, colori). Pesa poco, e si ingrandisce quanto vuoi senza vedere i quadratini. Va bene per loghi e disegni, non per le foto. Un esempio: i file SVG.');
});

/* ---- La verifica: una T di 5 × 5 pixel ---- */
const T = ['11111', '00100', '00100', '00100', '00100'];
const PIC = grid(T, 5, 5) + LI.cardPick([['b25', '', '25 bit'], ['B25', '', '25 byte'], ['B75', '', '75 byte'], ['b8', '', '8 bit'], ['jpg', '📷', 'Una foto JPEG'], ['svg', '✏️', 'Un logo SVG (vettoriale)'], ['rle', '🗜️', 'Un file compresso con RLE']], 'Una T di 5 × 5 pixel, dei pesi e dei tipi di immagine');
const PARTS = { b25: { name: '25 bit' }, B25: { name: '25 byte' }, B75: { name: '75 byte' }, b8: { name: '8 bit' }, jpg: { name: 'Foto JPEG' }, svg: { name: 'Logo SVG' }, rle: { name: 'File RLE' } };
const WHAT = { b25: 'Un peso: 25 bit.', B25: 'Un peso: 25 byte, cioè 200 bit.', B75: 'Un peso: 75 byte.', b8: 'Un peso: 8 bit, un byte.', jpg: 'Una foto compressa in JPEG.', svg: 'Un disegno salvato come istruzioni.', rle: 'Un file compresso senza perdita.' };
const NUM = { b25: '25 pixel × 1 bit: è il bianco e nero.', B25: '25 pixel × 1 byte: sono i 256 grigi.', B75: '25 pixel × 3 byte: sono i colori RGB.', b8: '8 bit bastano per un pixel solo, non per l\'immagine.' };
const KIND = 'Questo è un tipo di immagine, non un peso.', PESO = 'Questo è un peso, non un tipo di immagine.';
const W = (a, extra = {}) => Object.fromEntries(Object.keys(PARTS).filter(k => k !== a).map(k => [k, extra[k] || (NUM[k] ? NUM[k] : KIND)]));
const W2 = (a, extra) => Object.fromEntries(Object.keys(PARTS).filter(k => k !== a).map(k => [k, extra[k] || PESO]));
const CHECKS = [
 { q: 'La T, in bianco e nero. <b>Clicca quanto pesa.</b>', a: ['b25'], why: W('b25'),
   ex: 'Un altro esempio: una scacchiera di 8 × 8 caselle, bianche o nere, sono 64 bit.',
   ok: 'Giusto: 5 × 5 = 25 pixel, 1 bit ciascuno: 25 bit.' },
 { q: 'La stessa T, in 256 grigi. <b>Clicca quanto pesa.</b>', a: ['B25'], why: W('B25'),
   ex: 'Un altro esempio: per scrivere 25 voti da 0 a 255 serve un byte per voto: 25 byte.',
   ok: 'Giusto: 25 pixel × 8 bit = 25 byte.' },
 { q: 'La stessa T, a colori RGB. <b>Clicca quanto pesa.</b>', a: ['B75'], why: W('B75'),
   ex: 'Un altro esempio: 25 persone, e per ognuna altezza, peso ed età: 75 numeri.',
   ok: 'Giusto: 25 pixel × 3 byte = 75 byte.' },
 { q: '<b>Clicca l\'immagine che puoi ingrandire quanto vuoi senza vedere i quadratini.</b>', a: ['svg'],
   why: W2('svg', { jpg: 'Una foto è fatta di pixel: ingrandita, si vedono i quadratini.', rle: 'RLE comprime dei pixel: ingrandita, l\'immagine resta a quadratini.' }),
   ex: 'Un altro esempio: una ricetta («un cerchio grande») funziona per una torta piccola o grande; una fotografia della torta, ingrandita, sgrana.',
   ok: 'Giusto: un\'immagine vettoriale salva le istruzioni per disegnarla, e il disegno si rifà a ogni grandezza.' },
 { q: 'Ultima: <b>clicca l\'immagine compressa che ha perso dei dettagli</b> per pesare meno.', a: ['jpg'],
   why: W2('jpg', { svg: 'Un vettoriale non è compresso: è fatto in un altro modo.', rle: 'RLE è senza perdita: si torna all\'immagine identica.' }),
   ex: 'Un altro esempio: un riassunto è più corto, ma alcuni dettagli del libro non ci sono più; una fotocopia ridotta no, è tutta lì.',
   ok: 'Giusto: il JPEG è una compressione con perdita (<i>lossy</i>): piccole differenze di colore spariscono.' }];

LI.traceMission('informazione', {
  id: 'm6', num: 6, nav: 'Immagini', title: 'Le immagini',
  desc: 'Pixel, bianco e nero, grigi e colori RGB, il peso di un\'immagine, la compressione, le immagini vettoriali.',
  goals: String.raw`
  <li>Come un'immagine diventa bit: <b>pixel</b> e <b>profondità di colore</b>.</li>
  <li>Calcolare il <b>peso</b> di un'immagine.</li>
  <li>Compressione con e senza perdita, e immagini <b>vettoriali</b>.</li>`,
  intro: String.raw`<p>Una foto, per il computer, è una lunga fila di numeri. <b>Un'immagine è come un mosaico</b>: tante tessere, ognuna di un colore solo. Le tessere sono i <b>pixel</b>; il colore di ognuna è scritto con dei bit. Segui il procedimento con «Avanti».</p>`,
  game: { star: 'n6-img', title: 'Il mosaico', howto: 'Premi «Avanti» fino alla fine. Poi la verifica su un\'altra immagine.' },
  trace: { code: CODE, runs: [{ label: 'Avvio', steps }], mem, out: false, memLabel: 'L\'immagine' },
  check: {
    intro: '<p>Una T di 5 × 5 pixel, e dei cartellini. Clicca ognuno e leggi cos\'è. Poi la verifica.</p>',
    svg: PIC, parts: PARTS, checks: CHECKS, what: WHAT, bar: false,
    start: '<p style="margin:0">Comincia dai pesi.</p>',
    done: '<p><b>Sai come un\'immagine diventa bit.</b> Sotto trovi la prova sul computer vero.</p>' },
  prova: {
    intro: String.raw`<p>Sul computer, con una foto qualsiasi in formato JPEG.</p>`,
    steps: String.raw`<li>Trova quanti pixel è larga e alta, e la sua profondità in bit.</li>
    <li>Calcola quanto peserebbe senza compressione.</li>
    <li>Confronta con la grandezza vera del file. Quante volte più piccola è?</li>`,
    help: String.raw`In Windows: tasto destro sulla foto, Proprietà, scheda Dettagli: «Larghezza», «Altezza», «Profondità in bit» (di solito 24). Peso senza compressione = larghezza × altezza × 3 byte. Per esempio 4000 × 3000 × 3 = 36.000.000 byte, circa 36 MB; il file JPEG è spesso 3 o 4 MB: circa 10 volte più piccolo.` },
  deep: String.raw`<h4>Dalle lezioni del corso</h4>
   <blockquote>«non viene memorizzata l'immagine ma il procedimento per costruirla»
    <cite>Unità di apprendimento 1, <a href="https://github.com/TheBitPoets/2cornot2c/blob/main/lab/lessons/UDA_1/UA1_LEZ06_IMMAGINI_RASTER_VETTORIALI.pptx">Immagini raster e vettoriali</a>, sulle immagini vettoriali</cite></blockquote>
   <h4>RGB e CMYK</h4>
   <p>Lo schermo fa i colori con la luce: rosso, verde e blu insieme fanno il bianco (sintesi <b>additiva</b>). La stampante li fa con l'inchiostro: ciano, magenta, giallo e nero (CMYK); più inchiostro, più scuro (sintesi <b>sottrattiva</b>).</p>
   <h4>Risoluzione: PPI e DPI</h4>
   <p>La risoluzione dice quanti pixel ci sono in un pollice (2,54 cm): PPI sullo schermo, DPI (punti) in stampa. La stessa foto stampata più grande ha meno punti per pollice, e si vede meno nitida. Per stampare bene bastano circa 300 DPI.</p>
   <h4>Per chi conosce la teoria dell'informazione</h4>
   <p>RLE e ZIP sfruttano la ridondanza: tante ripetizioni si scrivono con pochi simboli, e niente si perde. Il JPEG invece trasforma l'immagine in frequenze spaziali e scarta quelle che l'occhio percepisce meno: l'errore è voluto, ed è sotto la soglia della percezione.</p>`,
  remember: String.raw`
   <li>Un'immagine raster è una griglia di <b>pixel</b>; ogni pixel ha un colore scritto in bit.</li>
   <li>Profondità di colore: 1 bit bianco e nero, 8 bit 256 grigi, 24 bit (RGB) milioni di colori.</li>
   <li><b>Peso</b> = numero di pixel × bit per pixel.</li>
   <li>Compressione: senza perdita (RLE, ZIP) o con perdita (JPEG). Un'immagine vettoriale salva le istruzioni, non i pixel.</li>`,
});
})(typeof window !== 'undefined' ? window : globalThis);
