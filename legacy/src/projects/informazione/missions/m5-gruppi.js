/* Missione 5 di «Rappresentare l'informazione»: tra base 2, 8 e 16 a gruppi di 3 o 4 bit, con gli zeri in più, anche
   con la virgola; tra ottale ed esadecimale passando dal binario (lezione UA1_LEZ05).
   Metafora dichiarata, una sola: raggruppare i bit è come contare le uova a confezioni: da 4 per l'esadecimale, da 3
   per l'ottale, cominciando sempre da destra.
   1. Un procedimento da seguire con «Avanti», in quattro avvii: 10101110 in esadecimale, 110111 in ottale, 1011 in
      ottale con gli zeri, 1F,4 in binario; poi la verifica su 1101011010, cliccando gruppi e risultati -> stella n5-grp */
(function (root) {
const LI = root.LI;
const DIG = '0123456789ABCDEF';

// bits -> gruppi di k da destra (con gli zeri a sinistra), ognuno con la sua cifra.
const groups = (bits, k) => { const pad = bits.padStart(Math.ceil(bits.length / k) * k, '0'); return pad.match(new RegExp(`.{${k}}`, 'g')).map(g => [g, DIG[parseInt(g, 2)]]); };
const toBase = (label, bits, k) => {
  const G = groups(bits, k), name = k === 4 ? 'esadecimale' : 'ottale', res = G.map(g => g[1]).join('');
  const code = [`${bits} in ${name}`, `Gruppi di ${k} bit da destra`, ...G.map(([g, d]) => `${g} → ${d}`), `Risultato: ${res}`].map(LI.esc);
  const steps = LI.codeTrace.record((s, v) => {
    v.g = []; v.hi = -1; v.res = '';
    s(0, `${k === 4 ? '16 = 2 × 2 × 2 × 2: ogni cifra esadecimale corrisponde esattamente a <b>4 bit</b>' : '8 = 2 × 2 × 2: ogni cifra ottale corrisponde esattamente a <b>3 bit</b>'}. Niente divisioni: basta fare gruppi.`);
    v.g = G; s(1, bits.length % k ? `I bit sono ${bits.length}: non bastano per l'ultimo gruppo a sinistra. Aggiungo degli <b>0 a sinistra</b>, che non cambiano il valore: ${G.map(g => g[0]).join(' ')}.` : `Divido i bit in gruppi di ${k}, <b>partendo da destra</b>: ${G.map(g => g[0]).join(' ')}.`);
    G.forEach(([g, d], i) => { v.hi = i; s(2 + i, `${g} vale ${parseInt(g, 2)}${parseInt(g, 2) > 9 ? `, che in esadecimale si scrive ${d}` : ''}: la cifra è <b>${d}</b>.`); });
    v.hi = -1; v.res = res; s(2 + G.length, `${bits}<sub>2</sub> = <b>${res}</b><sub>${k === 4 ? 16 : 8}</sub>.`);
  });
  return { label, steps, code };
};
const fromHex = () => {
  const P = [['1', '0001'], ['F', '1111'], ['4', '0100']];
  const code = ['1F,4 in binario', '1 → 0001', 'F → 1111', ', (la virgola resta dov\'è)', '4 → 0100', 'Tolgo gli zeri inutili: 11111,01'].map(LI.esc);
  const steps = LI.codeTrace.record((s, v) => {
    v.g = []; v.hi = -1; v.res = '';
    s(0, 'Al contrario: ogni cifra esadecimale diventa 4 bit. Anche con la virgola.');
    v.g = [[P[0][1], '1']]; v.hi = 0; s(1, '1 diventa 0001: sempre 4 bit, anche con gli 0 davanti.');
    v.g = [[P[0][1], '1'], [P[1][1], 'F']]; v.hi = 1; s(2, 'F (15) diventa 1111.');
    v.hi = -1; s(3, 'La virgola resta tra la parte intera e la parte dopo la virgola.');
    v.g = [[P[0][1], '1'], [P[1][1], 'F'], [P[2][1], ',4']]; v.hi = 2; s(4, 'Dopo la virgola, 4 diventa 0100: i gruppi dopo la virgola si contano <b>da sinistra</b>, a partire dalla virgola.');
    v.hi = -1; v.res = '11111,01'; s(5, 'Gli 0 all\'inizio e quelli alla fine dopo la virgola non cambiano il valore: 1F,4<sub>16</sub> = <b>11111,01</b><sub>2</sub>.');
  });
  return { label: '1F,4 in binario', steps, code };
};
const RUNS = [toBase('10101110 in esadecimale', '10101110', 4), toBase('110111 in ottale', '110111', 3), toBase('1011 in ottale', '1011', 3), fromHex()];
const mem = v => `<div class="igroups">${v.g.map(([g, d], i) => `<span class="${i === v.hi ? 'hi' : ''}">${g}<b>${d}</b></span>`).join('') || '<span>…</span>'}</div><p style="margin:4px 0">Risultato: <b>${v.res || '…'}</b></p>`;

/* ---- La verifica: 1101011010 ---- */
const PIC = `<p style="margin:0 0 6px">Il numero: <b class="mono">1101011010</b><sub>2</sub></p>` + LI.cardPick([['a', '', '<span class="mono">11 0101 1010</span>'], ['b', '', '<span class="mono">1101 0110 10</span>'], ['c', '', '<span class="mono">1 101 011 010</span>'], ['d', '', '<span class="mono">110 101 101 0</span>'],
  ['e', '', '<b>35A</b>'], ['f', '', '<b>D68</b>'], ['g', '', '<b>1532</b>'], ['h', '', '<b>6550</b>']], 'Modi di dividere 1101011010, e quattro risultati');
const PARTS = { a: { name: '11 0101 1010' }, b: { name: '1101 0110 10' }, c: { name: '1 101 011 010' }, d: { name: '110 101 101 0' }, e: { name: '35A' }, f: { name: 'D68' }, g: { name: '1532' }, h: { name: '6550' } };
const WHAT = { a: 'Gruppi di 4, partendo da destra.', b: 'Gruppi di 4, partendo da sinistra.', c: 'Gruppi di 3, partendo da destra.', d: 'Gruppi di 3, partendo da sinistra.', e: 'Un risultato.', f: 'Un risultato.', g: 'Un risultato.', h: 'Un risultato.' };
const res = 'Questo è un risultato, non un modo di dividere i bit.', grp = 'Questo è un modo di dividere i bit, non un risultato.';
const CHECKS = [
 { q: '<b>Clicca il modo giusto di dividere i bit per passare all\'esadecimale.</b>', a: ['a'],
   why: { b: 'Gruppi da 4, ma partiti da sinistra: l\'ultimo gruppo a destra ha solo 2 bit, e i pesi si spostano.', c: 'Gruppi da 3: servono per l\'ottale.', d: 'Gruppi da 3, e partiti da sinistra.', e: res, f: res, g: res, h: res },
   ex: 'Un altro esempio: le cifre di un numero lungo si dividono a gruppi di tre partendo da destra: 1.234.567, non 123.456.7.',
   ok: 'Giusto: da destra, 1010, 0101 e poi 11, che con gli zeri diventa 0011.' },
 { q: '<b>Clicca il modo giusto di dividere i bit per passare all\'ottale.</b>', a: ['c'],
   why: { a: 'Gruppi da 4: servono per l\'esadecimale.', b: 'Gruppi da 4, partiti da sinistra.', d: 'Gruppi da 3, ma partiti da sinistra: l\'ultimo a destra ha un bit solo.', e: res, f: res, g: res, h: res },
   ex: 'Un altro esempio: le uova si mettono nelle confezioni partendo da una parte: l\'ultima confezione può restare incompleta, ma solo quella.',
   ok: 'Giusto: da destra, 010, 011, 101 e poi 1, che diventa 001.' },
 { q: '<b>Clicca il numero in esadecimale.</b>', a: ['e'],
   why: { f: 'D68 viene dai gruppi fatti da sinistra: è sbagliato.', g: 'Questo è il numero in ottale.', h: 'Questo viene dai gruppi da 3 fatti da sinistra.', a: grp, b: grp, c: grp, d: grp },
   ex: 'Un altro esempio: se leggi l\'ora 12:05 partendo dai minuti sbagliati, ottieni un\'altra ora.',
   ok: 'Giusto: 0011 = 3, 0101 = 5, 1010 = 10 = A. 1101011010<sub>2</sub> = 35A<sub>16</sub>.' },
 { q: '<b>Clicca il numero in ottale.</b>', a: ['g'],
   why: { h: '6550 viene dai gruppi fatti da sinistra.', e: 'Questo è il numero in esadecimale: ha una A.', f: 'D68 ha una lettera: non è ottale.', a: grp, b: grp, c: grp, d: grp },
   ex: 'Un altro esempio: 858 lire, 858 euro, 858 centesimi: lo stesso numero si scrive diverso in sistemi diversi.',
   ok: 'Giusto: 001 = 1, 101 = 5, 011 = 3, 010 = 2. 1101011010<sub>2</sub> = 1532<sub>8</sub>. E tutti e due valgono 858.' }];

LI.traceMission('informazione', {
  id: 'm5', num: 5, nav: 'Gruppi di bit', title: 'Binario, ottale, esadecimale',
  desc: 'Tra base 2, 8 e 16 senza conti: gruppi di 3 o di 4 bit, da destra, con gli zeri in più.',
  goals: String.raw`
  <li>Passare da base 2 a base 16 con gruppi di <b>4</b> bit, e a base 8 con gruppi di <b>3</b>.</li>
  <li>Dove aggiungere gli zeri, anche con la virgola.</li>
  <li>Passare da base 16 o 8 a base 2, e tra 8 e 16 passando dal binario.</li>`,
  intro: String.raw`<p>8 e 16 sono potenze di 2: 8 = 2 × 2 × 2, 16 = 2 × 2 × 2 × 2. Per questo tra base 2, 8 e 16 non servono le divisioni della <a href="#m4">Missione 4</a>: basta raggruppare i bit. Un gruppo di 4 bit si chiama <b>nibble</b>, mezzo byte: una cifra esadecimale.</p>
  <p><b>È come contare le uova a confezioni</b>: da 4 per l'esadecimale, da 3 per l'ottale, cominciando sempre da destra. Segui il procedimento con «Avanti», nei quattro avvii.</p>`,
  game: { star: 'n5-grp', title: 'Le confezioni di uova', howto: 'Premi «Avanti» fino alla fine, nei quattro avvii. Poi la verifica.' },
  trace: { code: RUNS[0].code, runs: RUNS, mem, out: false, memLabel: 'I gruppi' },
  check: {
    intro: '<p>Il numero 1101011010<sub>2</sub>: quattro modi di dividerlo in gruppi e quattro risultati. Clicca ogni cartellino. Poi la verifica.</p>',
    svg: PIC, parts: PARTS, checks: CHECKS, what: WHAT, bar: false,
    start: '<p style="margin:0">Comincia dal primo modo di dividere.</p>',
    done: '<p><b>Sai passare tra binario, ottale ed esadecimale.</b> Sotto trovi la prova sul computer vero.</p>' },
  prova: {
    intro: String.raw`<p>Su un foglio, e poi con la calcolatrice in modalità Programmatore.</p>`,
    steps: String.raw`<li>Scrivi 11111111<sub>2</sub> in esadecimale e in ottale, a gruppi.</li>
    <li>Scrivi C3<sub>16</sub> in binario.</li>
    <li>Controlla con la calcolatrice. Guarda come la calcolatrice divide i bit nella riga BIN.</li>`,
    help: String.raw`11111111 = 1111 1111 = FF; in ottale 011 111 111 = 377. C3: C = 1100, 3 = 0011, quindi 11000011. La calcolatrice mostra i bit a gruppi di 4: proprio i nibble.` },
  deep: String.raw`<h4>Dalle lezioni del corso</h4>
   <blockquote>«ogni cifra in base 16 può essere rappresentata in base 2 con quattro cifre»
    <cite>Unità di apprendimento 1, <a href="https://github.com/TheBitPoets/2cornot2c/blob/main/lab/lessons/UDA_1/UA1_LEZ05_CONVERSIONI_TRA_LE_BASI_BINARIE.pptx">Conversione tra le basi binarie</a></cite></blockquote>
   <h4>Tra ottale ed esadecimale</h4>
   <p>Il modo più veloce è passare dal binario: 743<sub>8</sub> = 111 100 011 = 1 1110 0011 = 1E3<sub>16</sub>. Prima ogni cifra in bit, poi i bit raggruppati di nuovo.</p>
   <h4>Perché l'esadecimale è ovunque</h4>
   <p>Un byte sono 8 bit, cioè due cifre esadecimali: FF = 255. Per questo i colori delle pagine web si scrivono #FF8800, e gli indirizzi di memoria 0x7FFE… (<a href="?progetto=c-dati#m1">Dati e operatori, Missione 1</a>).</p>
   <h4>Per chi conosce le potenze</h4>
   <p>Funziona perché 16 = 2<sup>4</sup>: ogni cifra in base 16 è un numero tra 0 e 2<sup>4</sup> − 1, cioè esattamente un blocco di 4 cifre binarie. Tra base 10 e base 2 non c'è un trucco così, perché 10 non è una potenza di 2.</p>`,
  remember: String.raw`
   <li>Esadecimale: gruppi di <b>4</b> bit. Ottale: gruppi di <b>3</b>. Sempre <b>da destra</b> (dopo la virgola, dalla virgola verso destra).</li>
   <li>Se l'ultimo gruppo è incompleto, aggiungi 0: a sinistra nella parte intera, a destra dopo la virgola.</li>
   <li>Al contrario: ogni cifra diventa 4 (o 3) bit. Tra 8 e 16 si passa dal binario.</li>`,
});
})(typeof window !== 'undefined' ? window : globalThis);
