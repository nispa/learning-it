/* Missione 2 di «Rappresentare l'informazione»: analogico e digitale, campionamento e quantizzazione, digitale non
   vuol dire binario, il bit e quante combinazioni danno n bit, i caratteri (lezione UA1_LEZ02).
   Metafora dichiarata, una sola: campionare è come fare foto a un cane che corre: tra una foto e l'altra non sai
   cosa ha fatto, ma con tante foto ricostruisci la corsa.
   1. Un procedimento da seguire con «Avanti»: la temperatura di una mattina, campionata, quantizzata e scritta in
      binario; poi la verifica: quanti bit servono per 4, 7, 21, 256 cose, cliccando i cartellini -> stella n2-dig */
(function (root) {
const LI = root.LI;
const C = s => LI.esc(s);

const READ = [[8, 11.7], [10, 14.2], [12, 17.8], [14, 19.4]];
const CODE = ['La temperatura cambia di continuo: è analogica', 'Campionamento: leggo il valore ogni 2 ore', ...READ.map(([h, t]) => `ore ${h}: ${String(t).replace('.', ',')} °C`),
  'Quantizzazione: tengo solo i gradi interi', 'Codifica: ogni valore in binario, con 5 bit', 'Digitale o binario?'].map(C);
const bin = n => n.toString(2).padStart(5, '0');
const mem = v => `<table class="itab"><tr><th>Ora</th><th>Letto</th><th>Intero</th><th>Binario</th></tr>${READ.map(([h, t], i) => `<tr${v.hi === i ? ' class="hi"' : ''}><td>${h}</td><td>${i < v.read ? String(t).replace('.', ',') : '—'}</td><td>${v.q ? Math.round(t) : '—'}</td><td class="mono">${v.b ? bin(Math.round(t)) : '—'}</td></tr>`).join('')}</table>`;
const steps = LI.codeTrace.record((s, v) => {
  v.read = 0; v.q = 0; v.b = 0; v.hi = -1;
  s(0, 'In natura la temperatura non fa salti: passa da 11 a 12 gradi attraverso tutti i valori in mezzo. Un segnale così si dice <b>analogico</b>.');
  s(1, 'Il computer non può tenere infiniti valori. Prima cosa: leggo la temperatura solo a istanti fissi, ogni 2 ore. Si chiama <b>campionamento</b>.');
  READ.forEach(([h, t], i) => { v.read = i + 1; v.hi = i; s(2 + i, `Alle ${h} leggo ${String(t).replace('.', ',')} °C.`); });
  v.hi = -1; v.q = 1; s(6, 'Seconda cosa: tengo solo i gradi interi, arrotondando. Ora i valori possibili sono pochi e precisi, a scalini: la temperatura è diventata <b>digitale</b>, cioè «a numeri». Si chiama <b>quantizzazione</b>.');
  v.b = 1; s(7, 'Terza cosa: scrivo ogni numero con <b>bit</b>, cioè 0 e 1. Con 5 bit ci sono 2 × 2 × 2 × 2 × 2 = 32 combinazioni: i gradi da 0 a 31. Il bit a sinistra, che pesa di più, è il <b>più significativo</b> (MSB); quello a destra il <b>meno significativo</b> (LSB).');
  s(8, 'Attenzione: <b>digitale</b> vuol dire «a valori separati, in numero finito»; <b>binario</b> vuol dire «scritto con due soli simboli». Un orologio digitale usa 10 cifre: è digitale, ma non binario. Il computer usa il binario perché i suoi circuiti hanno due stati: corrente sì, corrente no.');
});

const N = [1, 2, 3, 4, 5, 8];
const PIC = LI.cardPick(N.map(k => [`b${k}`, '', `<b>${k} bit</b><br>${2 ** k} combinazioni`]), 'Quanti bit: le scelte');
const PARTS = Object.fromEntries(N.map(k => [`b${k}`, { name: `${k} bit` }]));
const WHAT = Object.fromEntries(N.map(k => [`b${k}`, `Con ${k} bit ci sono ${Array(k).fill(2).join(' × ')} = <b>${2 ** k}</b> combinazioni${k <= 3 ? `: ${Array.from({ length: 2 ** k }, (_, i) => i.toString(2).padStart(k, '0')).join(', ')}` : ''}.`]));
// Il perché di ogni scelta sbagliata si calcola: troppo pochi bit, o più del necessario.
const why = need => Object.fromEntries(N.map(k => [`b${k}`, 2 ** k < need ? `${k} bit danno ${2 ** k} combinazioni: meno di ${need}.` : `${k} bit bastano (${2 ** k} combinazioni), ma ne basta${k > 1 ? 'no' : ''} di meno.`]));
const CHECK = (need, what, a, ex, ok) => { const w = why(need); delete w[a]; return { q: `${what} <b>Quanti bit servono, al minimo?</b>`, a: [a], why: w, ex, ok }; };
const CHECKS = [
 CHECK(4, 'I 4 semi delle carte: cuori, quadri, fiori, picche.', 'b2', 'Un altro esempio: con due interruttori accendi quattro combinazioni di luci: spento-spento, spento-acceso, acceso-spento, acceso-acceso.', 'Giusto: 2 bit danno 4 combinazioni, una per seme: 00, 01, 10, 11.'),
 CHECK(7, 'Le 7 note: do, re, mi, fa, sol, la, si.', 'b3', 'Un altro esempio: i 7 nani, ognuno con un numero di 3 bit; il numero 111 resta libero per Biancaneve.', 'Giusto: con 2 bit ci sono solo 4 combinazioni; con 3 ce ne sono 8, e ne avanza una.'),
 CHECK(21, 'Le 21 lettere dell\'alfabeto italiano.', 'b5', 'Un altro esempio: per dare un numero ai 25 studenti di una classe ne servono 5, di bit: 4 bit arrivano a 16.', 'Giusto: 4 bit danno 16 combinazioni, troppo poche; 5 bit ne danno 32.'),
 CHECK(256, 'I 256 caratteri dell\'ASCII esteso: lettere, cifre, simboli, lettere accentate.', 'b8', 'Un altro esempio: un byte è proprio 8 bit, e i suoi valori vanno da 0 a 255: 256 in tutto.', 'Giusto: 8 bit, cioè un <b>byte</b>, danno 256 combinazioni.')];

LI.traceMission('informazione', {
  id: 'm2', num: 2, nav: 'Digitale', title: 'Analogico, digitale, binario',
  desc: 'Da un segnale continuo a dei numeri: campionamento, quantizzazione, bit. Digitale non vuol dire binario.',
  goals: String.raw`
  <li>La differenza tra <b>analogico</b> e <b>digitale</b>, e tra digitale e <b>binario</b>.</li>
  <li>Come si digitalizza un segnale: <b>campionamento</b> e <b>quantizzazione</b>.</li>
  <li>Quante combinazioni danno n <b>bit</b>, e quanti bit servono per un certo numero di cose.</li>`,
  intro: String.raw`<p>La lancetta di un orologio si muove senza salti: è <b>analogica</b>. Le cifre di un orologio digitale cambiano a scatti: sono <b>digitali</b>. Il computer lavora solo con valori digitali, e per di più scritti con due soli simboli, 0 e 1.</p>
  <p><b>Campionare è come fare foto a un cane che corre</b>: tra una foto e l'altra non sai cosa ha fatto, ma con tante foto ricostruisci la corsa. Segui il procedimento con «Avanti».</p>`,
  game: { star: 'n2-dig', title: 'Le foto del cane che corre', howto: 'Premi «Avanti» fino alla fine. Poi la verifica: quanti bit servono.' },
  trace: { code: CODE, runs: [{ label: 'Avvio', steps }], mem, out: false, memLabel: 'Le letture' },
  check: {
    intro: '<p>Clicca ogni cartellino: quante combinazioni dà quel numero di bit. Poi la verifica: per ogni domanda, il numero di bit più piccolo che basta.</p>',
    svg: PIC, parts: PARTS, checks: CHECKS, what: WHAT, bar: false,
    start: '<p style="margin:0">Comincia da 1 bit.</p>',
    done: '<p><b>Sai quanti bit servono.</b> Sotto trovi la prova sul computer vero.</p>' },
  prova: {
    intro: String.raw`<p>A casa, o in classe.</p>`,
    steps: String.raw`<li>Trova un oggetto analogico e uno digitale che misurano la stessa cosa (l'ora, la temperatura, il peso).</li>
    <li>Quanti bit servono per i giorni di un mese? E per le ore del giorno?</li>
    <li>Guarda la grandezza di un file sul computer (tasto destro, Proprietà): trovi KB o MB? Sono byte, cioè gruppi di 8 bit.</li>`,
    help: String.raw`Orologio a lancette e orologio digitale; termometro a mercurio e termometro digitale. I giorni sono al massimo 31: con 4 bit arrivi a 16, con 5 a 32, quindi 5. Le ore sono 24: anche qui 5. 1 KB è circa mille byte, 1 MB circa un milione.` },
  deep: String.raw`<h4>Dalle lezioni del corso</h4>
   <blockquote>«con digitale indichiamo un sistema discreto, cioè descritto da valori non continui; con binario si intende una codifica che utilizza un alfabeto di rappresentazione di due simboli»
    <cite>Unità di apprendimento 1, <a href="https://github.com/TheBitPoets/2cornot2c/blob/main/lab/lessons/UDA_1/UA1_LEZ02_DIGITALE_E_BINARIO.pptx">Digitale e binario</a></cite></blockquote>
   <h4>I caratteri: ASCII e Unicode</h4>
   <p>Per il testo ogni carattere ha un numero. Il codice <b>ASCII</b> usa 7 bit (128 caratteri: lettere inglesi, cifre, punteggiatura), di solito in un byte. Per le lettere accentate e gli altri alfabeti oggi si usa <b>Unicode</b>, con più di un milione di posti; nei file e su Internet di solito è scritto in <b>UTF-8</b>, da 1 a 4 byte per carattere. Lo ritrovi in <a href="?progetto=c-dati#m5">Dati e operatori, Missione 5</a>.</p>
   <h4>KB e KiB</h4>
   <p>1 kB (kilobyte) sono 1.000 byte; 1 KiB (kibibyte) sono 1.024 byte, cioè 2<sup>10</sup>. Molti programmi scrivono «KB» per tutti e due: per questo un disco da 500 GB sul computer sembra più piccolo.</p>
   <h4>Per chi conosce l'analisi dei segnali</h4>
   <p>Campionare è discretizzare il tempo; quantizzare è discretizzare i valori. Il teorema del campionamento (Nyquist-Shannon) dice che per non perdere un segnale bisogna campionarlo più del doppio della sua frequenza più alta: per questo l'audio dei CD usa 44.100 campioni al secondo (<a href="#m7">Missione 7</a>).</p>`,
  remember: String.raw`
   <li><b>Analogico</b>: valori continui. <b>Digitale</b>: valori separati, in numero finito. <b>Binario</b>: due soli simboli, 0 e 1.</li>
   <li>Digitalizzare: <b>campionare</b> (leggo a istanti fissi) e <b>quantizzare</b> (tengo pochi valori precisi).</li>
   <li>n bit danno 2 × 2 × … (n volte) combinazioni: 1 bit 2, 2 bit 4, 3 bit 8, 8 bit (un byte) 256.</li>`,
});
})(typeof window !== 'undefined' ? window : globalThis);
