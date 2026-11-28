/* Missione 1 di «Rappresentare l'informazione»: comunicazione e codici (lezione UA1_LEZ01: i livelli della
   comunicazione, gli elementi di un sistema di comunicazione, alfabeto sorgente e alfabeto in codice, codifica a
   lunghezza fissa e variabile, protocollo).
   Metafora dichiarata, una sola: un codice è come un cifrario segreto tra due amici: funziona solo se tutti e due
   conoscono la stessa tabella.
   1. Un procedimento da seguire con «Avanti»: i 7 giorni della settimana con due soli simboli, A e B;
      poi la verifica sugli elementi di un SMS, cliccando i cartellini -> stella n1-com */
(function (root) {
const LI = root.LI;
const C = s => LI.esc(s);
const DAYS = ['Lunedì', 'Martedì', 'Mercoledì', 'Giovedì', 'Venerdì', 'Sabato', 'Domenica'];
const codes = n => Array.from({ length: 2 ** n }, (_, i) => i.toString(2).padStart(n, '0').replace(/0/g, 'A').replace(/1/g, 'B'));

const CODE = ['Alfabeto sorgente: i 7 giorni della settimana', 'Alfabeto in codice: 2 simboli, A e B', 'Parole di 1 simbolo:  A  B', 'Parole di 2 simboli:  AA  AB  BA  BB', 'Parole di 3 simboli:  AAA  AAB  …  BBB', 'Lunedì = AAA, Martedì = AAB, …', 'Lunghezza variabile: il codice Morse'].map(C);
const mem = v => {
  if (!v.n) return '<p class="howto" style="margin:6px 0">Ancora nessun codice.</p>';
  const c = codes(v.n), got = DAYS.map((d, i) => v.n === 3 ? c[i] : c[Math.floor(i * c.length / 7)]);
  const dup = x => got.filter(y => y === x).length > 1;
  return `<p style="margin:4px 0">Parole di <b>${v.n}</b> simbol${v.n > 1 ? 'i' : 'o'}: <b>${2 ** v.n}</b> combinazioni per 7 giorni.</p>
  <table class="itab"><tr><th>Giorno</th><th>Codice</th></tr>${DAYS.map((d, i) => `<tr${dup(got[i]) ? ' class="hi"' : ''}><td>${d}</td><td class="mono">${got[i]}</td></tr>`).join('')}</table>
  ${got.some(dup) ? '<p class="howto" style="margin:4px 0">Le righe gialle hanno lo stesso codice di un\'altra: chi riceve non sa quale giorno è.</p>' : ''}`;
};
const steps2 = LI.codeTrace.record((s, v) => {
  s(0, 'L\'<b>alfabeto sorgente</b> sono le cose da rappresentare: qui i 7 giorni della settimana.');
  s(1, 'L\'<b>alfabeto in codice</b> sono i simboli che puoi usare: qui solo due, A e B. Il computer fa lo stesso con 0 e 1.');
  v.n = 1; s(2, 'Con parole di 1 simbolo ci sono solo 2 codici, A e B: 4 giorni hanno A e 3 hanno B. Se ricevi A, non sai se è lunedì o giovedì.');
  v.n = 2; s(3, 'Con 2 simboli i codici sono 4 (2 × 2): ancora troppo pochi per 7 giorni.');
  v.n = 3; s(4, 'Con 3 simboli i codici sono 8 (2 × 2 × 2): bastano. Ogni giorno ha il suo, e ne avanza uno, BBB.');
  s(5, 'Questa tabella è il <b>codice</b>. Tutte le parole hanno la stessa lunghezza, 3: si chiama codifica <b>a lunghezza fissa</b>. Chi riceve legge 3 simboli alla volta.');
  s(6, 'Esistono anche codici <b>a lunghezza variabile</b>: nel Morse la E, una lettera molto usata, è un punto solo; la Q è lunga quattro segni. Così i messaggi diventano più corti.');
});

const PIC = LI.cardPick([['msg', '💬', 'Il testo «arrivo alle 5»'], ['tx', '📱', 'Il telefono di Luca'], ['can', '📡', 'Le onde radio'], ['rx', '📲', 'Il telefono di Sara'], ['cod', '🔢', 'Le lettere scritte come numeri'], ['prot', '📏', 'La regola: al massimo 160 caratteri']], 'Luca manda un SMS a Sara: i pezzi della comunicazione');
const PARTS = { msg: { name: 'Il testo' }, tx: { name: 'Il telefono di Luca' }, can: { name: 'Le onde radio' }, rx: { name: 'Il telefono di Sara' }, cod: { name: 'Le lettere come numeri' }, prot: { name: 'La regola dei 160 caratteri' } };
const WHAT = {
 msg: 'Il <b>messaggio</b>: quello che Luca vuole dire a Sara.', tx: 'Il <b>trasmettitore</b>: l\'apparecchio che manda il messaggio.',
 can: 'Il <b>canale</b>: dove viaggia il messaggio, dal telefono di Luca alla rete e poi a quello di Sara.', rx: 'Il <b>ricevitore</b>: l\'apparecchio che riceve il messaggio e lo rimette in lettere.',
 cod: 'Il <b>codice</b>: ogni lettera diventa un numero, e il numero diventa bit.', prot: 'Il <b>protocollo</b>: una regola che i due telefoni rispettano tutti e due, su com\'è fatto un messaggio.' };
const CHECKS = [
 { q: '<b>Clicca il canale.</b>', a: ['can'],
   why: { msg: 'Questo è quello che viaggia, non dove viaggia.', tx: 'Questo manda il messaggio.', rx: 'Questo lo riceve.', cod: 'Questo dice come scrivere il messaggio con dei simboli.', prot: 'Questa è una regola sul messaggio.' },
   ex: 'Un altro esempio: con due barattoli e uno spago, il canale è lo spago.',
   ok: 'Giusto: le onde radio sono il canale, il mezzo dove viaggia il messaggio.' },
 { q: '<b>Clicca il protocollo.</b>', a: ['prot'],
   why: { cod: 'Il codice dice come scrivere ogni lettera; il protocollo dice com\'è fatto tutto il messaggio.', msg: 'Questo è il messaggio.', tx: 'Questo è un apparecchio.', rx: 'Questo è un apparecchio.', can: 'Questo è il canale.' },
   ex: 'Un altro esempio: nelle lettere di carta, il protocollo dice che l\'indirizzo va sulla busta, il francobollo in alto a destra.',
   ok: 'Giusto: la regola dei 160 caratteri vale per tutti e due i telefoni. È un pezzo del protocollo degli SMS.' },
 { q: '<b>Clicca il codice.</b>', a: ['cod'],
   why: { prot: 'Il protocollo è una regola su tutto il messaggio, non su come si scrive ogni simbolo.', msg: 'Questo è quello da dire, prima di trasformarlo.', tx: 'Questo è un apparecchio.', rx: 'Questo è un apparecchio.', can: 'Questo è il canale.' },
   ex: 'Un altro esempio: nel linguaggio dei segni dei sub, «pollice in su» vuol dire «risaliamo».',
   ok: 'Giusto: ogni lettera diventa un numero, cioè dei bit. Lo vedrai nella <a href="#m2">Missione 2</a>.' },
 { q: 'Sara riceve dei bit, ma il suo telefono usa un codice diverso da quello di Luca. <b>Clicca il pezzo che non riesce a fare il suo lavoro.</b>', a: ['rx'],
   why: { tx: 'Il telefono di Luca ha fatto il suo lavoro: ha mandato.', can: 'Il canale ha portato i bit: sono arrivati.', msg: 'Il messaggio era giusto, alla partenza.', cod: 'Il codice di Luca è giusto: il problema è che Sara ne usa un altro.', prot: 'Le regole sul messaggio sono rispettate: il problema è nel leggere i simboli.' },
   ex: 'Un altro esempio: ricevi una lettera scritta in un alfabeto che non conosci. È arrivata, ma non la puoi leggere.',
   ok: 'Giusto: il ricevitore deve rimettere i bit in lettere, e senza la stessa tabella non ci riesce. Escono caratteri strani: è il primo livello della comunicazione, i simboli.' }];

LI.traceMission('informazione', {
  id: 'm1', num: 1, nav: 'Comunicare', title: 'Informazione e comunicazione',
  desc: 'Chi manda, chi riceve, il canale, il codice e il protocollo. Codici a lunghezza fissa e variabile.',
  goals: String.raw`
  <li>Gli elementi di una comunicazione: messaggio, trasmettitore, canale, ricevitore, codice, protocollo.</li>
  <li>Cos'è un <b>codice</b>: un alfabeto sorgente scritto con un alfabeto in codice.</li>
  <li>Quanti simboli servono per rappresentare un certo numero di cose.</li>`,
  intro: String.raw`<p>Per comunicare con il computer, o tra due computer, bisogna mettersi d'accordo su due cose: <b>quali simboli</b> usare e <b>cosa vogliono dire</b>. In ogni comunicazione ci sono un <b>messaggio</b>, chi lo manda (il <b>trasmettitore</b>), dove viaggia (il <b>canale</b>), chi lo riceve (il <b>ricevitore</b>), il <b>codice</b> con cui è scritto e le regole del messaggio (il <b>protocollo</b>).</p>
  <p><b>Un codice è come un cifrario segreto tra due amici</b>: funziona solo se tutti e due hanno la stessa tabella. Segui il procedimento con «Avanti»: si costruisce un codice per i giorni della settimana.</p>`,
  game: { star: 'n1-com', title: 'Il cifrario dei giorni', howto: 'Premi «Avanti» fino alla fine. Poi la verifica su un esempio diverso.' },
  trace: { code: CODE, runs: [{ label: 'Avvio', steps: steps2 }], mem, out: false, memLabel: 'Il codice' },
  check: {
    intro: '<p>Luca manda un SMS a Sara: «arrivo alle 5». Clicca ogni cartellino e leggi che pezzo della comunicazione è. Poi la verifica.</p>',
    svg: PIC, parts: PARTS, checks: CHECKS, what: WHAT, bar: false,
    start: '<p style="margin:0">Comincia dal testo.</p>',
    done: '<p><b>Sai riconoscere i pezzi di una comunicazione.</b> Sotto trovi la prova sul computer vero.</p>' },
  prova: {
    intro: String.raw`<p>Sul tuo telefono, o sul computer, con un'app di messaggi.</p>`,
    steps: String.raw`<li>Manda un messaggio a qualcuno. Trova il messaggio, il trasmettitore, il canale, il ricevitore.</li>
    <li>Inventa un codice con due simboli (per esempio ☀ e 🌙) per i 12 mesi. Di quanti simboli per parola hai bisogno?</li>`,
    help: String.raw`Con il Wi-Fi il canale sono le onde radio fino al router, poi i cavi di Internet. Per 12 mesi: con 3 simboli hai 8 parole, troppo poche; con 4 ne hai 16 (2 × 2 × 2 × 2), e ne avanzano 4.` },
  deep: String.raw`<h4>Dalle lezioni del corso</h4>
   <blockquote>«La comunicazione prevede due specifici livelli […] primo livello: trasmissione dei simboli; secondo livello: trasmissione del significato»
    <cite>Unità di apprendimento 1, <a href="https://github.com/TheBitPoets/2cornot2c/blob/main/lab/lessons/UDA_1/UA1_LEZ01_INFORMAZIONE_E_COMUNICAZIONE.pptx">Informazione e comunicazione</a></cite></blockquote>
   <h4>Disturbo e rumore</h4>
   <p>Nel canale il messaggio si può rovinare. Un <b>disturbo</b> è prevedibile, e si può togliere; un <b>rumore</b> no. Per accorgersi degli errori si aggiungono simboli in più al codice: il messaggio è più lungo, ma più sicuro.</p>
   <h4>Per chi conosce il calcolo combinatorio</h4>
   <p>Con un alfabeto di <i>k</i> simboli e parole lunghe <i>n</i> ci sono <i>k</i><sup>n</sup> parole diverse. Per <i>N</i> cose servono parole lunghe almeno log<sub>k</sub> <i>N</i>, arrotondato in su: per 7 giorni con 2 simboli, log₂ 7 ≈ 2,8, quindi 3.</p>`,
  remember: String.raw`
   <li>Una comunicazione ha: messaggio, trasmettitore, canale, ricevitore, codice, protocollo.</li>
   <li>Un <b>codice</b> trasforma l'alfabeto sorgente in parole dell'alfabeto in codice.</li>
   <li>Con 2 simboli e parole di n simboli hai 2 × 2 × … (n volte) parole: 2, 4, 8, 16…</li>
   <li>Lunghezza fissa: tutte le parole lunghe uguali. Variabile: le cose frequenti hanno parole corte (Morse).</li>`,
});
})(typeof window !== 'undefined' ? window : globalThis);
