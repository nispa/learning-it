/* Missione 3 di «Rappresentare l'informazione»: numero e numerale, sistemi posizionali, base, cifre e pesi; da base
   2, 8, 16 a base 10, anche con la virgola (lezioni UA1_LEZ03 e UA1_LEZ04a).
   Metafora dichiarata, una sola: le posizioni di un numero sono come i cassetti di un mobile: ogni cassetto vale
   base volte quello alla sua destra.
   1. Un procedimento da seguire con «Avanti», in quattro avvii: 7354 in base 10, 101101 in base 2, 2F in base 16,
      101,11 in base 2; poi la verifica su quattro numeri in basi diverse, cliccando i cartellini -> stella n3-pos */
(function (root) {
const LI = root.LI;
const DIG = '0123456789ABCDEF';
const it = n => String(n).replace('.', ',');

// Un avvio: le cifre del numero, il peso di ognuna (base elevata alla posizione), e la somma, da destra a sinistra.
const run = (label, num, base) => {
  const [ip, fp = ''] = num.split(','), cells = [...ip].map((d, i) => ({ d, w: base ** (ip.length - 1 - i) })).concat([...fp].map((d, i) => ({ d, w: base ** -(i + 1) })));
  const order = [...cells.keys()].filter(i => i < ip.length).reverse().concat([...cells.keys()].filter(i => i >= ip.length));
  const code = [`${num} in base ${base}`, ...order.map(i => `${cells[i].d} × ${it(cells[i].w)} = ${it(DIG.indexOf(cells[i].d) * cells[i].w)}`), 'Totale'].map(LI.esc);
  const steps = LI.codeTrace.record((s, v) => {
    v.cells = cells; v.on = -1; v.sum = 0;
    s(0, base === 10 ? 'Il numero 7354 in base 10, quella di tutti i giorni. Ogni cifra vale di più a seconda di <b>dove</b> sta: è un sistema <b>posizionale</b>. Le posizioni si contano da destra.'
      : base === 2 ? (fp ? 'Un numero binario con la virgola. Dopo la virgola i pesi continuano a dividersi per 2: ½ = 0,5, ¼ = 0,25…' : 'Lo stesso metodo in base 2: le cifre sono solo 0 e 1, e ogni posizione vale il doppio di quella a destra: 1, 2, 4, 8, 16, 32.')
      : 'In base 16 servono 16 cifre: dopo il 9 si usano le lettere, A = 10, B = 11, … F = 15. Ogni posizione vale 16 volte quella a destra.');
    order.forEach((i, k) => {
      const c = cells[i], val = DIG.indexOf(c.d) * c.w; v.on = i; v.sum = Math.round((v.sum + val) * 1000) / 1000;
      s(k + 1, `${c.d} ${c.d === 'F' ? '(cioè 15) ' : ''}nella posizione che pesa ${it(c.w)} vale ${c.d} × ${it(c.w)} = ${it(val)}.${k === 0 && !fp ? ' Questa è la cifra <b>meno significativa</b>.' : ''}`);
    });
    v.on = -1; s(order.length + 1, `Sommando: ${num}<sub>${base}</sub> = <b>${it(v.sum)}</b> in base 10.`);
  });
  return { label, steps, code };
};
const RUNS = [run('7354 in base 10', '7354', 10), run('101101 in base 2', '101101', 2), run('2F in base 16', '2F', 16), run('101,11 in base 2', '101,11', 2)];
const mem = v => `<div class="igroups">${v.cells.map((c, i) => `<span class="${v.on === i ? 'hi' : ''}"><b>${c.d}</b>× ${it(c.w)}</span>`).join('')}</div><p style="margin:4px 0">Somma: <b>${it(v.sum)}</b></p>`;

const PIC = LI.cardPick([['a', '', '352<sub>8</sub>'], ['b', '', '1012<sub>2</sub>'], ['c', '', '1A<sub>16</sub>'], ['d', '', '11011<sub>2</sub>']], 'Quattro numeri in basi diverse');
const PARTS = { a: { name: '352 in base 8' }, b: { name: '1012 in base 2' }, c: { name: '1A in base 16' }, d: { name: '11011 in base 2' } };
const WHAT = {
 a: 'Un numero in base 8, l\'<b>ottale</b>: le cifre vanno da 0 a 7, i pesi sono 1, 8, 64…', b: 'Un numero che dice di essere in base 2: i pesi sono 1, 2, 4, 8…',
 c: 'Un numero in base 16: i pesi sono 1, 16, 256…', d: 'Un numero in base 2: i pesi sono 1, 2, 4, 8, 16.' };
const CHECKS = [
 { q: 'Un numero non è scritto bene: ha una cifra che nella sua base non esiste. <b>Clicca quel numero.</b>', a: ['b'],
   why: { a: 'In base 8 le cifre vanno da 0 a 7: 3, 5 e 2 vanno bene.', c: 'In base 16 dopo il 9 ci sono le lettere da A a F: 1 e A vanno bene.', d: 'In base 2 ci sono solo 0 e 1: qui va bene.' },
   ex: 'Un altro esempio: in un orologio non c\'è l\'ora 25. Le cifre di una base vanno da 0 alla base meno uno.',
   ok: 'Giusto: in base 2 le cifre sono solo 0 e 1. Il 2 non esiste.' },
 { q: '<b>Clicca il numero che vale 26</b> in base 10.', a: ['c'],
   why: { a: '3 × 64 + 5 × 8 + 2 = 234.', b: 'Questo numero non è scritto bene.', d: '16 + 8 + 2 + 1 = 27, uno in più.' },
   ex: 'Un altro esempio: 2 monete da 10 e 6 da 1 fanno 26; 1 moneta da 16 e 10 da 1, anche.',
   ok: 'Giusto: 1A<sub>16</sub> = 1 × 16 + 10 (la A) = 26.' },
 { q: '<b>Clicca il numero che vale 234</b> in base 10.', a: ['a'],
   why: { b: 'Questo numero non è scritto bene.', c: 'Vale 26.', d: 'Vale 27.' },
   ex: 'Un altro esempio: 234 secondi sono 3 minuti e 54 secondi: anche lì ogni posizione pesa diverso.',
   ok: 'Giusto: 352<sub>8</sub> = 3 × 64 + 5 × 8 + 2 × 1 = 192 + 40 + 2 = 234.' },
 { q: '<b>Clicca il numero in cui la cifra più a sinistra pesa 64.</b>', a: ['a'],
   why: { b: 'In base 2 la quarta posizione da destra pesa 8.', c: 'Qui la cifra a sinistra è nella seconda posizione di base 16: pesa 16.', d: 'Qui la cifra a sinistra è nella quinta posizione di base 2: pesa 16.' },
   ex: 'Un altro esempio: nel numero 500 il 5 pesa 100, perché è nella terza posizione di base 10: 10 × 10.',
   ok: 'Giusto: in 352<sub>8</sub> il 3 è nella terza posizione: pesa 8 × 8 = 64.' }];

LI.traceMission('informazione', {
  id: 'm3', num: 3, nav: 'Basi', title: 'I sistemi di numerazione',
  desc: 'Base, cifre e pesi: leggere un numero in base 2, 8, 16 e trasformarlo in base 10, anche con la virgola.',
  goals: String.raw`
  <li>Cos'è un sistema <b>posizionale</b>: la base, le cifre, il <b>peso</b> di ogni posizione.</li>
  <li>Passare da base 2, 8 e 16 a base 10, sommando cifra × peso.</li>
  <li>I pesi dopo la virgola.</li>`,
  intro: String.raw`<p>Un <b>numero</b> è una quantità; il modo di scriverlo è un <b>numerale</b>. Dieci si scrive 10, X, oppure 1010 in binario: è sempre lo stesso numero. Noi scriviamo in <b>base 10</b>: dieci cifre, e ogni posizione vale 10 volte quella a destra. Il computer usa la base 2; per leggere meglio i bit si usano anche la base 8 (<b>ottale</b>) e la base 16 (<b>esadecimale</b>).</p>
  <p><b>Le posizioni sono come i cassetti di un mobile</b>: ogni cassetto vale «base» volte quello alla sua destra. La base si scrive piccola in basso: 101<sub>2</sub>. Segui il procedimento con «Avanti», nei quattro avvii.</p>`,
  game: { star: 'n3-pos', title: 'I cassetti del mobile', howto: 'Premi «Avanti» fino alla fine, nei quattro avvii. Poi la verifica.' },
  trace: { code: RUNS[0].code, runs: RUNS, mem, out: false, memLabel: 'Le cifre e i loro pesi' },
  check: {
    intro: '<p>Quattro numeri in basi diverse. Clicca ogni cartellino e leggi in che base è. Poi la verifica: i conti falli tu, anche su un foglio.</p>',
    svg: PIC, parts: PARTS, checks: CHECKS, what: WHAT, bar: false,
    start: '<p style="margin:0">Comincia dal primo numero.</p>',
    done: '<p><b>Sai leggere un numero in qualsiasi base.</b> Sotto trovi la prova sul computer vero.</p>' },
  prova: {
    intro: String.raw`<p>Con la calcolatrice del computer, in modalità <b>Programmatore</b>.</p>`,
    steps: String.raw`<li>Trova la modalità che mostra un numero in BIN, OCT, DEC e HEX insieme.</li>
    <li>Prima calcola a mano quanto vale 110010<sub>2</sub>, poi controlla con la calcolatrice.</li>
    <li>Fai lo stesso con 77<sub>8</sub> e con FF<sub>16</sub>.</li>`,
    help: String.raw`Nella Calcolatrice di Windows apri il menu (le tre righe in alto a sinistra) e scegli «Programmatore». Clicca BIN, scrivi 110010 e leggi la riga DEC: 32 + 16 + 2 = 50. 77<sub>8</sub> = 7 × 8 + 7 = 63; FF<sub>16</sub> = 15 × 16 + 15 = 255.` },
  deep: String.raw`<h4>Dalle lezioni del corso</h4>
   <blockquote>«Un sistema si chiama posizionale se una stessa cifra ha un valore diverso (peso) a seconda della posizione»
    <cite>Unità di apprendimento 1, <a href="https://github.com/TheBitPoets/2cornot2c/blob/main/lab/lessons/UDA_1/UA1_LEZ03_SISTEMI_DI_NUMERAZIONE_POSIZIONALE.pptx">Sistemi di numerazione posizionale</a></cite></blockquote>
   <h4>E i numeri romani?</h4>
   <p>I numeri romani non sono posizionali: X vale sempre dieci, dovunque sia. Per questo fare i conti in numeri romani è così difficile, e scrivere numeri grandi richiede tanti simboli.</p>
   <h4>Più cifre, numeri più corti</h4>
   <p>Lo stesso numero è più lungo in una base piccola: 255 è <code>11111111</code> in base 2, <code>377</code> in base 8, <code>FF</code> in base 16. Per questo l'esadecimale si usa per leggere i bit (<a href="#m5">Missione 5</a>).</p>
   <h4>Per chi conosce i polinomi</h4>
   <p>Un numerale in base <i>b</i> è un polinomio in <i>b</i> con coefficienti tra 0 e <i>b</i> − 1: 352<sub>8</sub> = 3<i>b</i>² + 5<i>b</i> + 2 con <i>b</i> = 8. Le cifre dopo la virgola sono le potenze negative: 0,11<sub>2</sub> = 1·2<sup>−1</sup> + 1·2<sup>−2</sup>.</p>`,
  remember: String.raw`
   <li>In un sistema <b>posizionale</b> ogni posizione pesa «base» volte quella alla sua destra.</li>
   <li>In base <i>b</i> le cifre vanno da 0 a <i>b</i> − 1; in base 16 dopo il 9 ci sono A–F (10–15).</li>
   <li>Per passare a base 10: somma ogni cifra × il suo peso. Dopo la virgola i pesi sono ½, ¼, ⅛…</li>`,
});
})(typeof window !== 'undefined' ? window : globalThis);
