/* Missione 0 del progetto c-base: gli attrezzi del C (gcc, le estensioni dei file, ./).
   Stesso schema di Il laboratorio, Missione 1 (regole 10-12 di AGENTS.md):
   1. gcc parola per parola: si cliccano le parole di due comandi, poi si trovano le parti in comandi NUOVI.
      Le tre parti di un comando le spiega già Il laboratorio, Missione 3: qui c'è solo la novità, il valore di -o.
   2. I file del C: una cartella da esplorare (giochi, non hello), poi verifiche cliccando i file.
   3. Costruisci e avvia: si compone il comando con le parole; il terminale finto dice cosa succede.
   4. Dalla simulazione alla macchina vera: la cartella vera /lab/0_intro, poi una prova senza comandi scritti.
   Una sola metafora dichiarata nella teoria: nessuna (il comando-frase è già in Il laboratorio).
   Le stelle tengono i loro id: m0-parts, m0-ext, m0-build, m0-q (ora: il passaggio alla macchina vera). */
(function (root) {
const LI = root.LI;

/* ---- 1. gcc parola per parola ---- */
// Per gcc ci sono 4 ruoli: la parola subito dopo -o non è un file da leggere, è il nome del file da creare.
const ROLE = {
  prog: { name: 'programma', how: 'È la prima parola.' },
  opt: { name: 'opzione', how: 'Comincia con il trattino <code>-</code>.' },
  val: { name: 'nome del file da creare', how: 'Viene subito dopo <code>-o</code>.' },
  arg: { name: 'file da leggere', how: 'Non è la prima parola, non comincia con <code>-</code> e non viene dopo <code>-o</code>.' } };
const roleOf = (w, i) => i === 0 ? 'prog' : w[i].startsWith('-') ? 'opt' : w[i - 1] === '-o' ? 'val' : 'arg';
const LEARN = ['gcc', 'gcc2'];
// Comandi NUOVI per la verifica: altri nomi, stesse regole (regola 10).
const CHECKS = [
 { cmd: 'gcc meteo.c -o previsioni', want: 'val', q: 'il <b>nome del programma</b> che gcc crea' },
 { cmd: 'gcc -o calc main.c conti.c', want: 'arg', q: 'un <b>file che gcc legge</b>' },
 { cmd: 'gcc -o saluto saluto.c', want: 'val', q: 'il <b>nome del programma</b> che gcc crea' },
 { cmd: 'gcc gioco.c -o gioco', want: 'opt', q: 'l\'<b>opzione</b>' }];
const EX = {
  val: 'Un altro esempio: sull\'etichetta di un pacco, dopo «Destinatario:» c\'è sempre il nome di chi lo riceve. Dopo <code>-o</code> c\'è sempre il nome del file che gcc crea.',
  arg: 'Un altro esempio: in una ricetta gli ingredienti sono quello che usi, il piatto è quello che ottieni. I file <code>.c</code> sono gli ingredienti. Il nome dopo <code>-o</code> è il piatto.',
  opt: 'Un altro esempio: in lavatrice scegli il lavaggio, poi aggiungi un\'opzione come «centrifuga». Nel terminale un\'opzione si riconosce dal trattino all\'inizio.' };
const tiles = (words, o = {}) => `<div class="cmdA"><span class="dl">$</span>${words.map((w, i) => {
  const r = roleOf(words, i), show = o.show && o.show(i);
  return `<button class="tk${show ? ' k-' + r : ''}${o.sel === i ? ' sel' : ''}" data-i="${i}"><code>${LI.esc(w)}</code><small>${show ? ROLE[r].name : '?'}</small></button>`;
}).join('')}</div>`;

/* ---- 2. I file del C: la cartella giochi ---- */
const GIOCHI = {
 'dado.c': { name: 'dado.c', ic: '📝', what: '<b>Sorgente.</b> Il codice C che scrivi tu, con vim. Estensione <code>.c</code>.' },
 'dado.h': { name: 'dado.h', ic: '📋', what: '<b>Header</b>, cioè file di intestazione. Estensione <code>.h</code>. Contiene informazioni che servono ai file <code>.c</code>. A cosa serve lo vedi nella <a href="#m3">Missione 3</a>.' },
 'dado.o': { name: 'dado.o', ic: '⚙️', what: '<b>File oggetto.</b> Estensione <code>.o</code>. gcc lo crea a metà del lavoro: <b>non si può avviare</b>. Lo vedi nella <a href="#m1">Missione 1</a>.' },
 'dado': { name: 'dado', ic: '▶️', what: '<b>Eseguibile</b>: il programma da avviare. Non ha estensione. L\'ha creato <code>gcc -o dado dado.c</code>.' },
 'a.out': { name: 'a.out', ic: '▶️', what: '<b>Eseguibile</b> anche questo. <code>a.out</code> è il nome che gcc usa quando <b>non</b> scrivi <code>-o</code>. Qui <code>.out</code> fa parte del nome: non indica un tipo di file.' } };
const EXT_CHECKS = [
 { q: '<b>Clicca un file</b> che puoi avviare.', a: ['dado', 'a.out'],
   why: { 'dado.c': 'È codice C: prima gcc deve trasformarlo in un programma.', 'dado.h': 'Un header non si avvia: lo usano i file <code>.c</code>.', 'dado.o': 'Il file oggetto è a metà strada: manca ancora l\'ultimo passo di gcc.' },
   ex: 'Un altro esempio: sul telefono una foto si apre, un\'app si avvia. Anche i file hanno un tipo, e il nome te lo dice.',
   ok: 'Giusto: un eseguibile si avvia. Di solito non ha estensione; <code>a.out</code> è il nome che sceglie gcc.' },
 { q: 'Nel tuo programma c\'è un errore. <b>Clicca il file</b> da aprire con vim per correggerlo.', a: ['dado.c'],
   why: { dado: 'È il programma creato da gcc: non è testo da leggere.', 'a.out': 'È un programma creato da gcc: non è testo da leggere.', 'dado.o': 'Contiene codice macchina: non si legge come testo.', 'dado.h': 'È testo, ma le istruzioni del programma non sono qui.' },
   ex: 'Un altro esempio: per correggere un tema correggi il foglio che hai scritto, non la fotocopia. Poi rifai la fotocopia: qui, compili di nuovo.',
   ok: 'Giusto: correggi il sorgente <code>.c</code>, poi compili di nuovo.' },
 { q: 'Hai scritto <code>gcc dado.c</code>, senza <code>-o</code>. <b>Clicca il file</b> che gcc ha creato.', a: ['a.out'],
   why: { dado: 'Il nome <code>dado</code> gcc lo usa solo se scrivi <code>-o dado</code>.', 'dado.c': 'Questo è il file che gcc ha letto, non quello che ha creato.', 'dado.o': 'Questo file gcc lo crea solo se glielo chiedi (Missione 1).', 'dado.h': 'Un header lo scrivi tu: gcc non lo crea.' },
   ex: 'Un altro esempio: una foto appena scattata prende un nome automatico, come IMG_0001. Se non scegli tu, gcc fa lo stesso.',
   ok: 'Giusto: senza <code>-o</code> il programma si chiama <code>a.out</code>.' }];

/* ---- 3. Costruisci e avvia ---- */
const BUILD = [
 { g: 'Nella cartella c\'è <code>dado.c</code>. Compila e crea il programma <code>dado</code>.', tiles: ['gcc', '-o', 'dado', 'dado.c', './dado'],
   ok: ['gcc -o dado dado.c', 'gcc dado.c -o dado'], out: '', after: 'Nessun messaggio: va bene così. gcc ha creato il programma <code>dado</code>.',
   ex: 'Un altro esempio: in un modulo, dopo «Nome:» scrivi il nome. Dopo <code>-o</code> scrivi il nome del programma.' },
 { g: 'Avvia il programma <code>dado</code>.', tiles: ['dado', './dado', 'gcc', 'dado.c'],
   ok: ['./dado'], out: 'Il dado dice: 4', after: 'Il programma è partito e ha scritto una riga.',
   ex: 'Un altro esempio: «la penna» può essere una qualunque; «la penna qui sul banco» è una sola. <code>./</code> vuol dire «qui».' },
 { g: 'Compila <code>moneta.c</code> <b>senza</b> scegliere il nome del programma.', tiles: ['gcc', '-o', 'moneta', 'moneta.c'],
   ok: ['gcc moneta.c'], out: '', after: 'Nessun messaggio. gcc ha creato un programma con il nome che sceglie lui.',
   ex: 'Un altro esempio: un documento nuovo che non hai nominato si chiama «Senza titolo». Anche gcc ha un nome pronto.' },
 { g: 'Avvia il programma che gcc ha appena creato da <code>moneta.c</code>.', tiles: ['./moneta', './a.out', 'a.out', 'gcc'],
   ok: ['./a.out'], out: 'Testa!', after: 'Il programma si chiamava <code>a.out</code>, e con <code>./</code> l\'hai avviato.',
   ex: 'Un altro esempio: se a scuola non scegli il posto, il professore te ne dà uno. Per trovarti, si cerca quel posto, non il tuo nome.' }];
function whyBuild(r, s) {
  const w = s.split(' ');
  if (!s) return 'Non hai ancora scelto nessuna parola.';
  if (r === 0 || r === 2) {
    if (w[0] !== 'gcc') return 'La prima parola è il <b>programma</b> da avviare. Per compilare serve <code>gcc</code>.';
    if (w.includes('./dado')) return '<code>./dado</code> serve per <b>avviare</b> un programma, non per compilarlo.';
    const o = w.indexOf('-o');
    if (o >= 0 && /\.c$/.test(w[o + 1] || '')) return `Dopo <code>-o</code> va il nome del file da <b>creare</b>. <code>${w[o + 1]}</code> è il tuo codice: è il file da leggere.`;
    if (o >= 0 && o === w.length - 1) return 'Dopo <code>-o</code> manca il nome del file da creare.';
    if (!w.some(x => /\.c$/.test(x))) return 'Manca il file da leggere: il sorgente <code>.c</code>.';
    if (r === 0 && o < 0) return 'Senza <code>-o</code> il programma si chiamerebbe <code>a.out</code>. La sfida chiede il nome <code>dado</code>.';
    if (r === 2 && o >= 0) return 'Con <code>-o</code> scegli tu il nome. La sfida chiede di <b>non</b> sceglierlo.';
    if (r === 2 && w.length > 2) return 'Ci sono parole in più: bastano il programma e il file da leggere.';
  } else {
    if (w[0] === 'gcc') return '<code>gcc</code> crea un programma, non lo avvia.';
    if (!w[0].startsWith('./')) return `Senza <code>./</code> il terminale cerca <code>${w[0]}</code> tra i programmi di sistema e risponde <code>${w[0]}: command not found</code>.`;
    if (r === 3 && w[0] === './moneta') return 'Il programma <code>moneta</code> non esiste: senza <code>-o</code> gcc non l\'ha chiamato così.';
    if (w.length > 1) return 'Per avviare un programma basta una parola sola.';
  }
  return 'Non è ancora giusto. Rileggi la sfida e controlla l\'ordine delle parole.';
}
// Cosa risponderebbe il terminale vero a un comando sbagliato (regola 8: la simulazione dice cosa è successo).
function termSays(r, s) {
  const w = s.split(' ');
  if (r === 1 || r === 3) {
    if (w[0] && !w[0].startsWith('./') && w[0] !== 'gcc') return `${w[0]}: command not found`;
    if (w[0] === './moneta') return 'bash: ./moneta: No such file or directory';
  }
  return '';
}

/* ---- 4. La cartella vera del primo laboratorio ---- */
const REAL = {
 '0_hello.c': { name: '0_hello.c', ic: '📝', what: 'Il primo esempio della dispensa. Estensione <code>.c</code>: è un sorgente.' },
 '1_funzioni.c': { name: '1_funzioni.c', ic: '📝', what: 'Un altro sorgente. Il numero all\'inizio dice l\'ordine: questo è il secondo esempio.' },
 '4_variabili.h': { name: '4_variabili.h', ic: '📋', what: 'Estensione <code>.h</code>: è un header.' },
 bin: { name: 'bin', ic: '📁', what: 'Una <b>cartella</b>. Il nome viene da <i>binary</i>, binario. Nel laboratorio i programmi creati da gcc vanno qui.' } };
const REAL_CHECKS = [
 { q: 'Nella simulazione il file era <code>dado.c</code>. Qui vuoi compilare il <b>primo</b> esempio. <b>Clicca il file</b> da dare a gcc.', a: ['0_hello.c'],
   why: { '1_funzioni.c': 'È un sorgente anche lui, ma il numero dice che è il secondo esempio.', '4_variabili.h': 'Un header non è il programma da compilare.', bin: 'È una cartella: gcc legge file.' },
   ex: 'Un altro esempio: in un libro di esercizi cominci dall\'esercizio 1. Qui i file sono numerati da 0.',
   ok: 'Giusto: <code>0_hello.c</code>. Stessa regola di <code>dado.c</code>, altro nome.' },
 { q: 'Il laboratorio dice di scrivere <code>gcc -o bin/0_hello 0_hello.c</code>. Dopo <code>-o</code> c\'è un <b>percorso</b>. <b>Clicca dove</b> finisce il programma.', a: ['bin'],
   why: { '0_hello.c': 'Questo è il file che gcc legge.', '1_funzioni.c': 'Questo file non c\'entra con il comando.', '4_variabili.h': 'Questo file non c\'entra con il comando.' },
   ex: 'Un altro esempio: «metti il quaderno nello zaino» dice dove e cosa. <code>bin/0_hello</code> dice dove (<code>bin</code>) e il nome (<code>0_hello</code>).',
   ok: 'Giusto: il programma <code>0_hello</code> finisce nella cartella <code>bin</code>. Per avviarlo il laboratorio scrive <code>bin/0_hello</code>: il nome contiene già una <code>/</code>, quindi è un percorso e il terminale lo cerca lì. Anche <code>./bin/0_hello</code> funziona.' },
 { q: '<b>Clicca il file</b> header.', a: ['4_variabili.h'],
   why: { '0_hello.c': 'Estensione <code>.c</code>: è un sorgente.', '1_funzioni.c': 'Estensione <code>.c</code>: è un sorgente.', bin: 'È una cartella.' },
   ex: 'Un altro esempio: il cognome dice di che famiglia sei, in ogni città. L\'estensione dice che tipo di file è, in ogni cartella.',
   ok: 'Giusto: <code>.h</code> vuol dire header, anche con un nome nuovo.' }];

LI.mission('c-base', {
  id: 'm0', num: 0, nav: 'Attrezzi', title: 'Gli attrezzi del C',
  desc: 'Il comando gcc parola per parola, le estensioni dei file, ./ per avviare un programma.',
  html: String.raw`
 <h1>Missione 0 · Gli attrezzi del C</h1>
 <div class="goals"><h3>Cosa imparerai</h3><ul>
  <li>Leggere un comando di <b>gcc</b> parola per parola.</li>
  <li>Riconoscere i file del C dalla loro <b>estensione</b>.</li>
  <li>Creare un programma e <b>avviarlo</b> con <code>./</code>.</li></ul></div>
 <div class="card" style="border:2px solid var(--star)"><p style="margin:0">Qui usi il terminale. Se non sai ancora cos'è un comando, fai prima <a href="?progetto=ambiente#m3">Il laboratorio, Missione 3</a>.</p></div>

 <h2>gcc parola per parola</h2>
 <p><b>gcc</b> è il programma che trasforma il codice C in un programma da avviare. Si usa nel terminale, con le stesse regole di tutti i comandi. Una cosa è nuova: la parola <b>dopo</b> <code>-o</code>. Clicca ogni parola.</p>
 <div id="g-m0a"></div>

 <div class="card lock" data-until="m0-parts"><p style="margin:0">La parte successiva si apre quando finisci <b>gcc parola per parola</b>, qui sopra.</p></div>
 <div data-after="m0-parts">
  <h2>I file del C</h2>
  <p>L'<b>estensione</b> è la parte del nome dopo il punto: <code>hello<b>.c</b></code>. Dice che tipo di file è. Questa è una cartella con dentro un piccolo gioco. Clicca ogni file.</p>
  <div id="g-m0b"></div>
  <div class="card lock" data-until="m0-ext"><p style="margin:0">La parte successiva si apre quando finisci <b>I file del C</b>, qui sopra.</p></div>
 </div>

 <div data-after="m0-ext">
  <h2>Crea il programma e avvialo</h2>
  <p>Per avviare un programma che sta nella tua cartella scrivi <code>./</code> e il nome: <code>./hello</code>. Il punto <code>.</code> vuol dire «la cartella dove sei». Senza <code>/</code> nel nome, il terminale cerca solo tra i programmi di sistema, come <code>ls</code> e <code>gcc</code>.</p>
  <div id="g-m0c"></div>
  <div class="card lock" data-until="m0-build"><p style="margin:0">La parte successiva si apre quando finisci <b>Crea il programma e avvialo</b>, qui sopra.</p></div>
 </div>

 <div data-after="m0-build">
  <h2>Dalla simulazione alla macchina vera</h2>
  <p>Nella macchina vera i nomi cambiano. Le regole no. Questa è la cartella del primo laboratorio, <code>/lab/0_intro</code>. Clicca ogni file.</p>
  <div id="g-m0d"></div>
  <div class="card" data-after="m0-q"><h3 style="margin-top:0">Prova sulla macchina vera</h3>
   <p>In laboratorio, apri il terminale nella macchina virtuale e fai questi passi. I comandi non sono scritti: li sai già.</p>
   <ol><li>Vai nella cartella del primo laboratorio.</li><li>Guarda quali file ci sono.</li><li>Compila il primo esempio. Il programma deve finire nella cartella <code>bin</code>, con il nome <code>0_hello</code>.</li><li>Avvia il programma. Cosa scrive?</li><li>Compila di nuovo, ma senza scegliere il nome. Quale file nuovo compare? Avvialo.</li></ol>
   <p>Poi chiediti: <b>cosa era diverso</b> rispetto alla simulazione? <b>Cosa era uguale?</b></p>
   <details><summary>Se ti blocchi</summary><p>Il comando per compilare ha la stessa forma di quello di <code>dado</code>: cambiano solo i nomi, e dopo <code>-o</code> c'è il percorso <code>bin/0_hello</code>. Per cambiare cartella e guardare i file, rileggi <a href="?progetto=ambiente#m2">Il laboratorio, Missione 2</a>.</p></details></div>
 </div>

 <div data-after="m0-q">
 <details class="cpp"><summary>E in C++?</summary><div>
  <p>Il C++ si compila con <b>g++</b>, con le stesse regole di gcc: <code>g++ -o hello hello.cpp</code>. Nella macchina virtuale del corso g++ c'è già.</p>
  <ul><li>I sorgenti C++ hanno l'estensione <code>.cpp</code>.</li>
   <li>Gli header della libreria del C++ non hanno estensione: <code>#include &lt;iostream&gt;</code>.</li>
   <li><code>-o</code>, <code>a.out</code> e <code>./</code> funzionano allo stesso modo.</li></ul>
  <p style="margin:0">Le differenze tra C e C++, una per volta, sono nel percorso <a href="?progetto=cpp-base#home">Dal C al C++</a>.</p></div></details>
 <details class="deep"><summary>Approfondimenti</summary><div>
  <h4>Dalla dispensa</h4>
  <blockquote>«Ogni lab contiene al suo interno una cartella bin destinata a ospitare i file eseguibili ottenuti al termine del processo di compilazione.»
   <cite>2cornot2c, <a href="https://github.com/TheBitPoets/2cornot2c#laboratori">Laboratori</a></cite></blockquote>
  <p>Per questo nel laboratorio si scrive <code>-o bin/0_hello</code>: il programma va in <code>bin</code>, i sorgenti restano fuori.</p>
  <h4>Perché serve <code>./</code></h4>
  <p>Quando il nome di un comando non contiene <code>/</code>, il terminale lo cerca solo in un elenco fisso di cartelle di sistema, per esempio <code>/usr/bin</code>. La cartella dove sei non è nell'elenco: così nessun file sconosciuto parte per sbaglio. Se il nome contiene una <code>/</code>, è un percorso: <code>./hello</code> e <code>bin/0_hello</code> funzionano tutti e due.</p>
  <h4>Dove sta <code>stdio.h</code></h4>
  <p>Nella macchina virtuale prova <code>ls /usr/include</code>: c'è <code>stdio.h</code>. È il file che <code>#include &lt;stdio.h&gt;</code> copia nel tuo codice (<a href="#m5">Missione 5</a>).</p></div></details>

 <div class="remember"><h3>Ricorda</h3><ul>
  <li><code>gcc -o nome file.c</code>: la parola dopo <code>-o</code> è il <b>nome del programma da creare</b>. L'ordine delle parole non conta.</li>
  <li>Senza <code>-o</code> il programma si chiama <code>a.out</code>.</li>
  <li><code>.c</code> = sorgente, <code>.h</code> = header, <code>.o</code> = file oggetto, senza estensione = eseguibile.</li>
  <li><code>./nome</code> avvia il programma che sta nella cartella dove sei.</li></ul></div>
 </div>
`,
  init() {
    const { $, esc, gameBox, give, hasStar } = LI;

    /* ---- 1. gcc parola per parola ---- */
    $('#g-m0a').innerHTML = gameBox('m0-parts', 'm0', 'gcc parola per parola', 'Clicca ogni parola dei due comandi. Poi fai la verifica.');
    const F = $('#g-m0a .gb');
    F.innerHTML = '<div class="fcmd"></div><div class="detail fdet" aria-live="polite"></div><div class="row"><button class="btn" hidden>Avanti</button></div>';
    const fdet = F.querySelector('.fdet'), fnext = F.querySelector('.row .btn');
    let li = 0, seen = new Set(), sel = null, ci = 0, errs = 0;
    const drawLearn = () => {
      const c = LI.commands[LEARN[li]], words = c.t.map(x => x[0]);
      F.querySelector('.fcmd').innerHTML = `<p class="howto" style="margin:0">Comando ${li + 1} di ${LEARN.length}</p>` + tiles(words, { show: i => seen.has(i), sel });
      F.querySelectorAll('.fcmd .tk').forEach(b => { b.onclick = () => {
        const i = +b.dataset.i, r = roleOf(words, i); seen.add(i); sel = i; drawLearn();
        fdet.style.borderLeftColor = 'var(--cc)';
        fdet.innerHTML = `<p style="margin:0 0 6px"><code>${esc(words[i])}</code>: <b>${ROLE[r].name}</b>. ${ROLE[r].how}</p><p style="margin:0">${c.t[i][2]}</p>`;
        if (seen.size === words.length) { fnext.hidden = false; fnext.textContent = li < LEARN.length - 1 ? 'Avanti: le stesse parole in un altro ordine' : 'Ho capito: verifica'; }
        F.querySelector(`.fcmd .tk[data-i="${i}"]`).focus();
      }; });
    };
    const V = LI.checkSteps(fdet, { total: CHECKS.length, question: k => `<p>Un comando nuovo. <b>Clicca</b> ${CHECKS[k].q}.</p>` + tiles(CHECKS[k].cmd.split(' ')) });
    const wire = () => fdet.querySelectorAll('.cstep.now .tk').forEach(b => { b.onclick = () => answer(+b.dataset.i); });
    const mark = j => fdet.querySelectorAll('.cstep.now .tk').forEach(b => b.classList.toggle('sel', +b.dataset.i === j));
    const startCheck = () => {
      ci = 0; errs = 0; F.querySelector('.fcmd').innerHTML = '';
      fdet.style.borderLeftColor = 'var(--star)'; V.start(); wire(); fdet.querySelector('.cstep.now .tk').focus();
    };
    const answer = i => {
      const c = CHECKS[ci], words = c.cmd.split(' '), r = roleOf(words, i);
      if (r === c.want) {
        // Il blocco fatto si ferma: le parole mostrano il loro ruolo e non si cliccano più.
        const b = fdet.querySelector('.cstep.now');
        b.querySelector('.cmdA').outerHTML = tiles(words, { show: () => true, sel: i });
        b.querySelectorAll('.tk').forEach(x => { x.disabled = true; });
        ci++; errs = 0;
        if (!V.right(`Giusto: <code>${esc(words[i])}</code> è ${c.want === 'opt' ? 'l\'' : 'il '}${ROLE[r].name}. ${ROLE[r].how}`)) { wire(); fdet.querySelector('.cstep.now .tk').focus(); return; }
        give('m0-parts');
        V.done('<p><b>Sai leggere un comando di gcc, anche uno che non hai mai visto.</b> Sotto si è aperta la parte successiva.</p>');
        return;
      }
      errs++;
      const why = `<code>${esc(words[i])}</code> è ${r === 'opt' ? 'un\'' : 'il '}${ROLE[r].name}. ${ROLE[r].how}`;
      if (errs === 1) { mark(i); return V.wrong(`Non ancora. ${why}<br>${EX[c.want]}`); }
      mark(words.findIndex((w, j) => roleOf(words, j) === c.want));
      V.wrong(`${why}<br>La parola giusta ora è evidenziata. Cliccala tu.`);
    };
    fnext.onclick = () => {
      fnext.hidden = true; sel = null;
      if (li < LEARN.length - 1 && !fdet.querySelector('.cstep')) { li++; seen = new Set(); fdet.innerHTML = '<p style="margin:0">Le stesse parole, in un altro ordine. Clicca ogni parola.</p>'; drawLearn(); F.querySelector('.fcmd .tk').focus(); return; }
      startCheck();
    };
    fdet.innerHTML = '<p style="margin:0">Comincia dalla prima parola.</p>';
    drawLearn();
    if (hasStar('m0-parts')) { fnext.hidden = false; fnext.textContent = 'Rifai la verifica'; fnext.onclick = () => { fnext.hidden = true; startCheck(); }; }

    /* ---- 2. I file del C ---- */
    $('#g-m0b').innerHTML = gameBox('m0-ext', 'm0', 'I file del C', 'Clicca ogni file della cartella. Quando li hai visti tutti, fai la verifica.');
    LI.exploreCheck($('#g-m0b .gb'), {
      svg: `<div class="fpic" role="group" aria-label="La cartella giochi"><span class="fl">giochi</span>${Object.entries(GIOCHI).map(([id, f]) => LI.fileCard(id, f.ic, f.name)).join('')}</div>`,
      parts: GIOCHI, checks: EXT_CHECKS, star: 'm0-ext', bar: false,
      start: '<p style="margin:0">Comincia da <code>dado.c</code>: è il file che scrivi tu.</p>',
      show: id => `<h3 style="margin-top:0"><code>${id}</code></h3><p style="margin:0">${GIOCHI[id].what}</p>`,
      done: '<p><b>Riconosci i file dal nome.</b> Sotto si è aperta la parte successiva.</p>' });

    /* ---- 3. Crea il programma e avvialo ---- */
    $('#g-m0c').innerHTML = gameBox('m0-build', 'm0', 'Crea il programma e avvialo', 'Clicca le parole nell\'ordine giusto, poi premi «Prova nel terminale».');
    const B = $('#g-m0c .gb');
    B.innerHTML = '<div class="bsteps" aria-live="polite"></div>';
    const BV = LI.checkSteps(B.querySelector('.bsteps'), { total: BUILD.length, question: k => `<p>${BUILD[k].g}</p>
      <div class="cmdline">$ <span class="bcur"></span><span class="cu">&nbsp;</span></div>
      <div class="opts">${BUILD[k].tiles.map((x, i) => `<button class="opt mono" data-i="${i}">${esc(x)}</button>`).join('')}</div>
      <div class="row"><button class="btn bchk">Prova nel terminale</button><button class="btn ghost bundo">Togli l'ultima parola</button><button class="btn ghost bclr">Cancella tutto</button></div>` });
    let br = 0, berr = 0, cur = [];
    const now = () => B.querySelector('.cstep.now');
    const bdraw = () => {
      const n = now(); if (!n) return;
      n.querySelector('.bcur').textContent = cur.join(' ');
      n.querySelectorAll('.opts .opt').forEach(b => { b.disabled = cur.includes(BUILD[br].tiles[+b.dataset.i]); });
    };
    const bwire = () => {
      const n = now(), q = BUILD[br];
      n.querySelectorAll('.opts .opt').forEach(b => { b.onclick = () => { cur.push(q.tiles[+b.dataset.i]); bdraw(); }; });
      n.querySelector('.bundo').onclick = () => { cur.pop(); bdraw(); };
      n.querySelector('.bclr').onclick = () => { cur = []; bdraw(); };
      n.querySelector('.bchk').onclick = () => {
        const s = cur.join(' ');
        if (q.ok.includes(s)) {
          // Il blocco fatto si ferma: si vede il comando con la risposta del terminale.
          n.querySelectorAll('.opts, .row').forEach(x => x.remove());
          n.querySelector('.cmdline').outerHTML = `<pre class="gccout">$ ${esc(s)}${q.out ? '\n' + esc(q.out) : ''}</pre>`;
          br++; berr = 0; cur = [];
          if (!BV.right(`Giusto. ${q.after}`)) { bwire(); bdraw(); now().querySelector('.opts .opt').focus(); return; }
          give('m0-build');
          BV.done('<p><b>Sai creare un programma e avviarlo.</b> Sotto si è aperta la parte successiva: la macchina vera.</p>');
          return;
        }
        berr++;
        const t = termSays(br, s), term = t ? `<pre class="gccout" style="margin:6px 0">$ ${esc(s)}\n${esc(t)}</pre>` : '';
        BV.wrong(term + (berr === 1 ? `${whyBuild(br, s)}<br>${q.ex}`
          : `${whyBuild(br, s)}<br>Il comando giusto è <code>${esc(q.ok[0])}</code>. Componilo tu.`));
      };
    };
    const bstart = () => { br = 0; berr = 0; cur = []; BV.start(); bwire(); bdraw(); };
    bstart();

    /* ---- 4. Dalla simulazione alla macchina vera ---- */
    $('#g-m0d').innerHTML = gameBox('m0-q', 'm0', 'Dalla simulazione alla macchina vera', 'Clicca ogni file della cartella vera. Poi fai la verifica.');
    LI.exploreCheck($('#g-m0d .gb'), {
      svg: `<div class="fpic" role="group" aria-label="La cartella /lab/0_intro"><span class="fl">/lab/0_intro</span>${Object.entries(REAL).map(([id, f]) => LI.fileCard(id, f.ic, f.name)).join('')}</div>`,
      parts: REAL, checks: REAL_CHECKS, star: 'm0-q', bar: false,
      start: '<p style="margin:0">Nella cartella vera ci sono più file: qui ne vedi quattro. Clicca ogni file.</p>',
      show: id => `<h3 style="margin-top:0"><code>${id}</code></h3><p style="margin:0">${REAL[id].what}</p>`,
      done: '<p><b>Hai portato quello che sai sulla macchina vera.</b> Sotto trovi la prova da fare in laboratorio e il riassunto.</p>' });
  },
});
})((typeof window !== 'undefined' ? window : globalThis));
