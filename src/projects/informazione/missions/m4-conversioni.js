/* Missione 4 di «Rappresentare l'informazione»: da base 10 a base 2, 8, 16 con le divisioni ripetute, e la parte dopo
   la virgola con le moltiplicazioni ripetute (lezioni UA1_LEZ04b e UA1_LEZ04a).
   Metafora dichiarata, una sola: le divisioni ripetute sono come fare le pile di monete: dividi in gruppi da 2 (o 8,
   o 16), quello che avanza è una cifra.
   1. Un procedimento da seguire con «Avanti», in quattro avvii: 59 in base 2, 3157 in base 8, 3157 in base 16,
      0,625 in base 2; poi la verifica sulla tabella di 43 in base 2, cliccando righe e risultati -> stella n4-div */
(function (root) {
const LI = root.LI;
const DIG = '0123456789ABCDEF';

// Le righe della tabella: dividendo, quoziente, resto, finché il quoziente è 0.
const rows = (n, b) => { const r = []; while (n > 0) { r.push([n, Math.floor(n / b), n % b]); n = Math.floor(n / b); } return r; };
const div = (label, n, b) => {
  const R = rows(n, b), res = R.map(x => DIG[x[2]]).reverse().join('');
  const code = [`${n} in base ${b}`, ...R.map(([d, q, r]) => `${d} : ${b} = ${q}  resto ${r}${r > 9 ? ` (${DIG[r]})` : ''}`), 'Leggo i resti dal basso in alto'].map(LI.esc);
  const steps = LI.codeTrace.record((s, v) => {
    v.rows = []; v.res = ''; v.hi = -1;
    s(0, `Voglio scrivere ${n} in base ${b}. Lo divido per ${b}, e poi divido il quoziente, e così via, finché il quoziente diventa 0.`);
    R.forEach((x, i) => { v.rows = R.slice(0, i + 1); v.hi = i; s(i + 1, `${x[0]} diviso ${b} fa ${x[1]}, con resto ${x[2]}${x[2] > 9 ? `, che in base 16 si scrive ${DIG[x[2]]}` : ''}.${x[1] === 0 ? ' Il quoziente è 0: ho finito.' : ` Ora divido ${x[1]}.`}${i === 0 ? ' Il primo resto è la cifra <b>meno significativa</b>, quella a destra.' : ''}`); });
    v.hi = -1; v.res = res; s(R.length + 1, `Leggo i resti <b>dall'ultimo al primo</b>, dal basso in alto: ${n} = <b>${res}</b><sub>${b}</sub>.`);
  });
  return { label, steps, code };
};
// La parte dopo la virgola: moltiplico per 2, la parte intera è la cifra, continuo con quello che resta.
const frac = () => {
  const code = ['0,625 in base 2', '0,625 × 2 = 1,25   cifra 1', '0,25 × 2 = 0,5     cifra 0', '0,5 × 2 = 1,0      cifra 1', 'Leggo le cifre dall\'alto in basso'].map(LI.esc);
  const R = [[0.625, 1], [0.25, 0], [0.5, 1]];
  const steps = LI.codeTrace.record((s, v) => {
    v.rows = []; v.res = ''; v.hi = -1; v.frac = 1;
    s(0, 'Per la parte dopo la virgola si fa il contrario: si <b>moltiplica</b> per la base, e la parte intera del risultato è la cifra.');
    R.forEach((x, i) => { v.rows = R.slice(0, i + 1); v.hi = i; s(i + 1, ['0,625 × 2 = 1,25: la cifra è 1; continuo con 0,25.', '0,25 × 2 = 0,5: la cifra è 0; continuo con 0,5.', '0,5 × 2 = 1,0: la cifra è 1; resta 0, ho finito.'][i]); });
    v.hi = -1; v.res = '0,101'; s(4, 'Qui le cifre si leggono <b>dall\'alto in basso</b>, nell\'ordine in cui sono uscite: 0,625 = <b>0,101</b><sub>2</sub>. Controllo: ½ + ⅛ = 0,5 + 0,125.');
  });
  return { label: '0,625 in base 2', steps, code };
};
const RUNS = [div('59 in base 2', 59, 2), div('3157 in base 8', 3157, 8), div('3157 in base 16', 3157, 16), frac()];
const mem = v => v.frac
  ? `<table class="itab"><tr><th>Numero</th><th>× 2</th><th>Cifra</th></tr>${v.rows.map(([x, c], i) => `<tr${i === v.hi ? ' class="hi"' : ''}><td>${String(x).replace('.', ',')}</td><td>${String(x * 2).replace('.', ',')}</td><td><b>${c}</b></td></tr>`).join('')}</table><p style="margin:4px 0">Risultato: <b>${v.res || '…'}</b></p>`
  : `<table class="itab"><tr><th>Dividendo</th><th>Quoziente</th><th>Resto</th></tr>${v.rows.map(([d, q, r], i) => `<tr${i === v.hi ? ' class="hi"' : ''}><td>${d}</td><td>${q}</td><td><b>${DIG[r]}</b></td></tr>`).join('')}</table><p style="margin:4px 0">Risultato: <b>${v.res || '…'}</b></p>`;

/* ---- La verifica: la tabella di 43 in base 2 ---- */
const T = rows(43, 2);
const PIC = `<table class="itab" role="group" aria-label="La tabella di 43 in base 2"><tr><th>Dividendo</th><th>Quoziente</th><th>Resto</th></tr>${T.map(([d, q, r], i) => `<tr><td>${d}</td><td>${q}</td><td><button class="lnbtn part" data-p="r${i}" tabindex="0">${r}</button></td></tr>`).join('')}</table>`
  + LI.cardPick([['ok', '', 'Risultato A: <b>101011</b>'], ['ko', '', 'Risultato B: <b>110101</b>']], 'Due modi di leggere i resti');
const PARTS = Object.assign(Object.fromEntries(T.map((x, i) => [`r${i}`, { name: `resto della riga ${i + 1}` }])), { ok: { name: 'Risultato A' }, ko: { name: 'Risultato B' } });
const WHAT = Object.assign(Object.fromEntries(T.map(([d, q, r], i) => [`r${i}`, `${d} : 2 = ${q}, resto ${r}.`])), { ok: 'I resti letti dal basso in alto.', ko: 'I resti letti dall\'alto in basso.' });
const W = (a, txt) => Object.fromEntries(Object.keys(PARTS).filter(k => !a.includes(k)).map(k => [k, txt(k)]));
const CHECKS = [
 { q: '<b>Clicca il resto che diventa la cifra più significativa</b>, quella a sinistra.', a: ['r5'],
   why: W(['r5'], k => k === 'r0' ? 'Il primo resto è la cifra meno significativa, quella a destra.' : k === 'ok' || k === 'ko' ? 'Clicca un resto nella tabella.' : 'Questo resto sta in mezzo al numero.'),
   ex: 'Un altro esempio: impilando dei piatti, l\'ultimo che metti è quello in cima.',
   ok: 'Giusto: l\'ultimo resto, quello della riga 1 : 2, è la cifra più a sinistra.' },
 { q: '<b>Clicca il resto che diventa la cifra che pesa 8.</b>', a: ['r3'],
   why: W(['r3'], k => k === 'ok' || k === 'ko' ? 'Clicca un resto nella tabella.' : `Questo resto pesa ${2 ** +k.slice(1)}: il primo pesa 1, il secondo 2, il terzo 4…`),
   ex: 'Un altro esempio: nella fila dei pesi 1, 2, 4, 8, l\'8 è il quarto partendo da destra.',
   ok: 'Giusto: il quarto resto, quello di 5 : 2, pesa 8. Vale 1.' },
 { q: '<b>Clicca il risultato letto nel verso giusto.</b>', a: ['ok'],
   why: W(['ok'], k => k === 'ko' ? 'Questo legge i resti dall\'alto in basso: il primo resto finirebbe a sinistra, ma pesa 1.' : 'Clicca uno dei due risultati.'),
   ex: 'Un altro esempio: per rifare un percorso al contrario, parti dall\'ultima tappa.',
   ok: 'Giusto: 101011<sub>2</sub> = 32 + 8 + 2 + 1 = 43.' }];

LI.traceMission('informazione', {
  id: 'm4', num: 4, nav: 'Conversioni', title: 'Da base 10 a un\'altra base',
  desc: 'Le divisioni ripetute per passare da base 10 a base 2, 8, 16; le moltiplicazioni ripetute per la parte dopo la virgola.',
  goals: String.raw`
  <li>Passare da base 10 a base 2, 8, 16 con le <b>divisioni ripetute</b>.</li>
  <li>Perché i resti si leggono dall'ultimo al primo.</li>
  <li>Passare in base 2 la parte dopo la virgola, con le moltiplicazioni ripetute.</li>`,
  intro: String.raw`<p>Nella <a href="#m3">Missione 3</a> sei andato da una base qualsiasi alla base 10. Il contrario si fa così: dividi il numero per la base di arrivo, poi dividi il quoziente, finché il quoziente è 0. I <b>resti</b> sono le cifre.</p>
  <p><b>È come fare le pile di monete</b>: metti le monete in pile da 2 (o da 8, o da 16); quello che avanza è una cifra; con le pile rifai lo stesso. Segui il procedimento con «Avanti», nei quattro avvii.</p>`,
  game: { star: 'n4-div', title: 'Le pile di monete', howto: 'Premi «Avanti» fino alla fine, nei quattro avvii. Poi la verifica.' },
  trace: { code: RUNS[0].code, runs: RUNS, mem, out: false, memLabel: 'La tabella' },
  check: {
    intro: '<p>La tabella di 43 in base 2, e due modi di leggere i resti. Clicca i resti e i due risultati, e leggi cosa sono. Poi la verifica.</p>',
    svg: PIC, parts: PARTS, checks: CHECKS, what: WHAT, wide: true,
    start: '<p style="margin:0">Comincia dal primo resto, in alto.</p>',
    done: '<p><b>Sai passare da base 10 a un\'altra base.</b> Sotto trovi la prova sul computer vero.</p>' },
  prova: {
    intro: String.raw`<p>Su un foglio, e poi con la calcolatrice in modalità Programmatore (<a href="#m3">Missione 3</a>).</p>`,
    steps: String.raw`<li>Scrivi 100 in base 2 con le divisioni ripetute.</li>
    <li>Scrivi 100 in base 16.</li>
    <li>Controlla tutti e due con la calcolatrice.</li>`,
    help: String.raw`100 : 2 = 50 resto 0, 25 r 0, 12 r 1, 6 r 0, 3 r 0, 1 r 1, 0 r 1: dal basso, 1100100. In base 16: 100 : 16 = 6 resto 4, 6 : 16 = 0 resto 6: 64. Nella calcolatrice clicca DEC, scrivi 100, e leggi BIN e HEX.` },
  deep: String.raw`<h4>Dalle lezioni del corso</h4>
   <blockquote>«Questo algoritmo è applicabile per la conversione dalla base decimale a tutte le altre basi, modificando volta per volta il divisore»
    <cite>Unità di apprendimento 1, <a href="https://github.com/TheBitPoets/2cornot2c/blob/main/lab/lessons/UDA_1/UA1_LEZ04b_CONVERSIONE_DA_DECIMALE_INTERO_ALLE_DIVERSE_BASI.pptx">Conversione da decimale intero alle diverse basi</a></cite></blockquote>
   <h4>Quando la virgola non finisce</h4>
   <p>0,625 in base 2 finisce dopo tre cifre. 0,1 invece no: 0,1 × 2 = 0,2, poi 0,4, 0,8, 1,6, 1,2, 0,4… e si ripete per sempre, come 1/3 = 0,333… in base 10. Per questo il computer non scrive molti numeri con la virgola in modo esatto: in <a href="?progetto=c-strutture#m5">Matrici e strutture, Missione 5</a>, 29,2 viene stampato 29.200001.</p>
   <h4>Per chi conosce la divisione euclidea</h4>
   <p>Ogni passo è <i>n</i> = <i>b</i>·<i>q</i> + <i>r</i> con 0 ≤ <i>r</i> &lt; <i>b</i>. Ripetendo su <i>q</i> si ottiene <i>n</i> = <i>r</i>₀ + <i>b</i>(<i>r</i>₁ + <i>b</i>(<i>r</i>₂ + …)): lo schema di Horner al contrario. Per questo il primo resto è la cifra delle unità.</p>`,
  remember: String.raw`
   <li>Da base 10 a base <i>b</i>: dividi per <i>b</i> finché il quoziente è 0; i resti, <b>dall'ultimo al primo</b>, sono le cifre.</li>
   <li>Il primo resto è la cifra meno significativa (a destra).</li>
   <li>Dopo la virgola: moltiplica per <i>b</i>; la parte intera è la cifra; le cifre si leggono dalla prima all'ultima.</li>`,
});
})(typeof window !== 'undefined' ? window : globalThis);
