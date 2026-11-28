/* Missione 4 del progetto c-base: compilare con gcc un programma fatto da più file.
   1. Il disegno: main.c, operazioni.h, operazioni.c -> file oggetto -> linker -> calc.
      Si esplora, poi verifiche cliccando i file (il .h non si scrive, cosa ricompilare, cosa manca)  -> stella m4-q
   2. Il terminale di prova, con un programma diverso da quello della teoria (regola 10):
      ciao.c, meteo.c + conversioni.c. Ogni compito ha la sua stella                              -> stelle m4-t1 … m4-t7
   Poi la prova sulla macchina vera con 5_variabili_main.c e 5_variabili.c della dispensa. */
(function (root) {
const LI = root.LI;
const esc = s => LI.esc(s);

/* ---- 1. Un programma in più file ---- */
const FILES = {
 mc:{name:'main.c',what:'Il file con <code>main</code>. Chiama <code>somma</code> e <code>differenza</code>, ma non le definisce. In alto c\'è <code>#include "operazioni.h"</code>, così il compilatore conosce i loro prototipi.'},
 h:{name:'operazioni.h',what:'L\'<b>header</b>: solo i prototipi di <code>somma</code> e <code>differenza</code>. Le virgolette in <code>#include "operazioni.h"</code> vogliono dire «un file mio, in questa cartella». Il preprocessore lo copia dentro i file <code>.c</code>: per questo <b>non si scrive</b> nel comando gcc.'},
 oc:{name:'operazioni.c',what:'Le <b>definizioni</b> di <code>somma</code> e <code>differenza</code>: il loro codice vero. Anche lui fa <code>#include "operazioni.h"</code>.'},
 mo:{name:'main.o',what:'Il file oggetto di <code>main.c</code>, creato con <code>gcc -c main.c</code>. Chiama <code>somma</code>, ma il suo codice qui non c\'è.'},
 oo:{name:'operazioni.o',what:'Il file oggetto di <code>operazioni.c</code>, creato con <code>gcc -c operazioni.c</code>. Contiene il codice di <code>somma</code> e <code>differenza</code>.'},
 x:{name:'calc',what:'L\'<b>eseguibile</b>. Il linker unisce <code>main.o</code>, <code>operazioni.o</code> e la libreria C. Ogni chiamata trova il suo codice.'}};
const FILE_CHECKS = [
 { q: 'Nel comando gcc c\'è un file che <b>non si scrive</b> mai. <b>Clicca quale.</b>', a: ['h'],
   why: { mc: 'Senza <code>main.c</code> non c\'è <code>main</code>: il programma non può partire.', oc: 'Senza <code>operazioni.c</code> manca il codice di <code>somma</code>.', mo: 'I file oggetto si scrivono nel comando del linker, nel modo B.', oo: 'I file oggetto si scrivono nel comando del linker, nel modo B.', x: '<code>calc</code> si scrive dopo <code>-o</code>: è il nome da creare.' },
   ex: 'Un altro esempio: in una ricetta non scrivi «aggiungi la ricetta della besciamella»: c\'è già un rimando che la copia al posto giusto. <code>#include</code> fa questo.',
   ok: 'Giusto: <code>operazioni.h</code> lo copia già <code>#include</code>.' },
 { q: 'Nel modo B, cambi solo <code>operazioni.c</code>. <b>Clicca il file oggetto</b> che resta buono e non va ricreato.', a: ['mo'],
   why: { oo: 'Questo viene proprio da <code>operazioni.c</code>, che hai cambiato: va ricreato.', mc: 'Cerchiamo un file oggetto, con <code>.o</code>.', oc: 'Questo è il file che hai cambiato.', h: 'Cerchiamo un file oggetto, con <code>.o</code>.', x: 'L\'eseguibile va rifatto, con il linker.' },
   ex: 'Un altro esempio: se cambi una pagina di un quaderno ad anelli, sostituisci solo quella pagina. Le altre restano dove sono.',
   ok: 'Giusto: <code>main.o</code> è ancora valido. Ricrei <code>operazioni.o</code> e rifai solo il linking.' },
 { q: 'Scrivi <code>gcc -o calc main.c</code> e il linker risponde <code>undefined reference to \'somma\'</code>. <b>Clicca il file</b> che manca nel comando.', a: ['oc'],
   why: { h: 'Il prototipo c\'è già, grazie a <code>#include</code>: il compilatore è contento. Al linker serve il codice.', mc: '<code>main.c</code> è nel comando.', mo: 'Nel comando ci sono file <code>.c</code>: cerchiamo il <code>.c</code> che manca.', oo: 'Nel comando ci sono file <code>.c</code>: cerchiamo il <code>.c</code> che manca.', x: '<code>calc</code> è il nome da creare.' },
   ex: 'Un altro esempio: un puzzle con un pezzo mancante. La scatola dice che il pezzo esiste, ma se non lo metti sul tavolo il quadro resta con il buco.',
   ok: 'Giusto: il codice di <code>somma</code> è in <code>operazioni.c</code>. <code>undefined reference</code> è sempre un errore del linker.' }];
const filesPic = () => {
  const b = (k, cls) => `<button class="file part${cls ? ' ' + cls : ''}" data-p="${k}" tabindex="0" aria-label="Il file ${FILES[k].name}">${FILES[k].name}</button>`;
  return `<div class="linkd" role="group" aria-label="Un programma in più file">
   <div class="col">${b('mc')}${b('h')}${b('oc')}<div class="lab">il tuo codice</div></div>
   <div class="arrow" aria-hidden="true">→</div>
   <div class="col">${b('mo', 'objf')}${b('oo', 'objf')}<div class="lab"><code>gcc -c</code>: un <code>.o</code> per ogni <code>.c</code></div></div>
   <div class="arrow" aria-hidden="true">→</div>
   <div class="col"><div class="station s-ld" style="min-height:60px">Linker</div>${b('x', 'exef')}<div class="lab">+ libreria C</div></div></div>`;
};

/* ---- 2. Il terminale di prova ---- */
const SRC = {
 'ciao.c':'#include <stdio.h>\nint main(void){\n    printf("Ciao!\\n");\n    return 0;\n}',
 'meteo.c':'#include <stdio.h>\n#include "conversioni.h"\n\nint main(void){\n    int oggi = 20;\n    printf("%d gradi C = %d gradi F\\n", oggi, fahrenheit(oggi));\n    printf("%d gradi C = %d kelvin\\n", oggi, kelvin(oggi));\n    return 0;\n}',
 'conversioni.h':'int fahrenheit(int c);\nint kelvin(int c);',
 'conversioni.c':'#include "conversioni.h"\n\nint fahrenheit(int c){\n    return c * 9 / 5 + 32;\n}\n\nint kelvin(int c){\n    return c + 273;\n}'};
// Simboli di ogni file: def = funzioni definite, use = funzioni usate (tolte quelle della libreria C).
const SYM = { ciao: { def: ['main'], use: [] }, meteo: { def: ['main'], use: ['fahrenheit', 'kelvin'] }, conversioni: { def: ['fahrenheit', 'kelvin'], use: [] } };
const TASKS = [
 { id: 't1', t: 'Compila <code>ciao.c</code> e crea l\'eseguibile <code>ciao</code>.', h: 'gcc -o ciao ciao.c' },
 { id: 't2', t: 'Avvia il programma <code>ciao</code>.', h: './ciao' },
 { id: 't3', t: 'Modo A: crea l\'eseguibile <code>meteo</code> da <code>meteo.c</code> e <code>conversioni.c</code> con <b>un solo comando</b>.', h: 'gcc -o meteo meteo.c conversioni.c' },
 { id: 't4', t: 'Modo B, passo 1: crea i file oggetto <code>meteo.o</code> e <code>conversioni.o</code>.', h: 'gcc -c meteo.c   e poi   gcc -c conversioni.c' },
 { id: 't5', t: 'Modo B, passo 2: unisci i due file oggetto nell\'eseguibile <code>meteo</code>.', h: 'gcc -o meteo meteo.o conversioni.o' },
 { id: 't6', t: 'Avvia <code>meteo</code>.', h: './meteo' },
 { id: 't7', t: 'Prova a sbagliare: compila <b>solo</b> <code>meteo.c</code> come eseguibile e leggi l\'errore del linker.', h: 'gcc -o meteo meteo.c' }];

LI.mission('c-base', {
  id: 'm4', num: 4, nav: 'gcc', title: 'Compilare con gcc',
  desc: 'Un programma in più file: in un solo comando o in due passi. L\'errore undefined reference.',
  html: String.raw`
 <h1>Missione 4 · Compilare con gcc</h1>
 <div class="goals"><h3>Cosa imparerai</h3><ul>
  <li>Compilare un programma fatto da <b>più file</b>.</li>
  <li>Farlo in un solo comando, oppure in due passi: prima <code>-c</code>, poi il linker.</li>
  <li>Riconoscere l'errore del linker <code>undefined reference</code>.</li></ul></div>

 <p>Un programma grande si divide in più file <code>.c</code>: ognuno contiene le funzioni di un argomento. Le funzioni di un file si usano negli altri grazie a un header <code>.h</code> con i prototipi (<a href="#m3">Missione 3</a>). Clicca ogni file.</p>
 <div id="g-m4a"></div>
 <div class="grid2">
  <div class="card"><h3 style="margin-top:0">Modo A · un solo comando</h3><pre><code>gcc -o calc main.c operazioni.c</code></pre><p style="margin:0">Tutti i file <code>.c</code>, nessun <code>.h</code>.</p></div>
  <div class="card"><h3 style="margin-top:0">Modo B · due passi</h3><pre><code>gcc -c main.c
gcc -c operazioni.c
gcc -o calc main.o operazioni.o</code></pre><p style="margin:0">Prima i file oggetto, poi il linker li unisce.</p></div>
 </div>

 <div class="card lock" data-until="m4-q"><p style="margin:0">La parte successiva si apre quando finisci <b>Un programma in più file</b>, qui sopra.</p></div>
 <div data-after="m4-q">
  <h2>Terminale di prova</h2>
  <p>Ora un altro programma: <code>meteo.c</code> usa le funzioni di <code>conversioni.c</code>. Clicca nel riquadro nero, scrivi un comando e premi Invio. Con la freccia ↑ ritrovi il comando precedente. Comandi che funzionano: <code>ls</code>, <code>cat</code> e un nome di file, <code>gcc</code>, <code>./</code> e un nome, <code>rm</code> e un nome (cancella: nel terminale vero <b>non c'è il cestino</b>), <code>clear</code>, <code>reset</code> (solo qui: riporta la cartella all'inizio).</p>
  <div class="files" id="files"></div>
  <div class="sim">
   <div class="term" id="term"><div class="out" id="tout"></div><div class="inl"><span>$</span><input id="tin" aria-label="Comando" autocomplete="off" autocapitalize="off" spellcheck="false"></div></div>
   <div class="mem"><h4>Compiti</h4><ul class="tasks" id="tasks"></ul></div>
  </div>

  <div class="card"><h3 style="margin-top:0">Prova sulla macchina vera</h3>
   <p>Nel primo laboratorio c'è un programma in tre file: <code>5_variabili_main.c</code>, <code>5_variabili.c</code> e <code>5_variabili.h</code>. Fai questi passi; i comandi non sono scritti.</p>
   <ol><li>Guarda i tre file: in quale ci sono i prototipi? In quale c'è <code>main</code>?</li>
    <li>Crea il programma in un solo comando: deve finire in <code>bin</code>, con il nome <code>5_variabili</code>. Avvialo.</li>
    <li>Ora crealo in due passi: prima i file oggetto, poi il linker.</li>
    <li>Prova a lasciare fuori <code>5_variabili.c</code>. Quale funzione non trova il linker?</li></ol>
   <details><summary>Se ti blocchi</summary><p>Sono gli stessi comandi del terminale di prova, con i nomi veri. Il file <code>.h</code> non si scrive nel comando. Per mettere il programma in <code>bin</code>, dopo <code>-o</code> scrivi <code>bin/5_variabili</code> (<a href="#m0">Missione 0</a>).</p></details></div>

  <details class="cpp"><summary>E in C++?</summary><div>
   <p>È tutto uguale, con <code>g++</code> e i file <code>.cpp</code>: <code>g++ -o meteo meteo.cpp conversioni.cpp</code>, oppure <code>g++ -c</code> per ogni file e poi <code>g++ -o</code> con i file oggetto.</p>
   <p style="margin:0">L'ultimo passo, il linker, si fa sempre con <code>g++</code>: con gcc non trova la libreria del C++ (<a href="?progetto=cpp-base#m1">Dal C al C++, Missione 1</a>).</p></div></details>

  <details class="deep"><summary>Approfondimenti</summary><div>
   <h4>Dalla dispensa</h4>
   <blockquote>«ogni modulo contiene il codice relativo a una singola funzionalità, isolando al suo interno tutto il codice necessario»
    <cite>2cornot2c, <a href="https://github.com/TheBitPoets/2cornot2c#suddivisione-in-moduli-di-un-programma">Suddivisione in moduli di un programma</a></cite></blockquote>
   <p>Un «modulo» è una coppia di file: <code>conversioni.c</code> con il codice e <code>conversioni.h</code> con i prototipi. La dispensa dice anche che i moduli si possono riusare in altri programmi, e che in un progetto grande ognuno può lavorare sul suo.</p>
   <h4>Perché il modo B</h4>
   <p>Nei programmi grandi ci sono centinaia di file. Se ne cambi uno, ricompili solo quello e rifai il linking: si risparmia molto tempo. Il programma <code>make</code> fa questo lavoro da solo.</p>
   <h4>L'opzione <code>-Wall</code></h4>
   <p><code>gcc -Wall -o meteo meteo.c conversioni.c</code>: <code>-Wall</code> (<i>Warnings: all</i>) chiede a gcc di mostrare <b>tutti</b> gli avvisi, anche quelli che normalmente tace. È una buona abitudine: i warning spesso indicano errori veri.</p></div></details>

  <div class="remember"><h3>Ricorda</h3><ul>
   <li>Modo A: <code>gcc -o calc main.c operazioni.c</code>. I file <code>.h</code> non si scrivono.</li>
   <li>Modo B: <code>gcc -c</code> per ogni <code>.c</code>, poi <code>gcc -o calc main.o operazioni.o</code>. Se cambi un file, ricompili solo quello.</li>
   <li><code>undefined reference to ...</code> = errore del <b>linker</b>: manca il file con il codice di quella funzione.</li></ul></div>
 </div>
`,
  init() {
    const { $, gameBox, regStar, give } = LI;
    const stars = LI.progress.stars;

    /* ---- 1. Un programma in più file ---- */
    $('#g-m4a').innerHTML = gameBox('m4-q', 'm4', 'Un programma in più file', 'Clicca ogni file. Poi fai la verifica.');
    LI.exploreCheck($('#g-m4a .gb'), {
      svg: filesPic(), parts: FILES, checks: FILE_CHECKS, star: 'm4-q', bar: false, wide: true,
      start: '<p style="margin:0">Comincia da <code>main.c</code>, in alto a sinistra.</p>',
      show: k => `<h3 style="margin-top:0"><code>${FILES[k].name}</code></h3><p style="margin:0">${FILES[k].what}</p>`,
      done: '<p><b>Sai come si costruisce un programma da più file.</b> Sotto si è aperto il terminale di prova.</p>' });

    /* ---- 2. Il terminale di prova ---- */
    let FS = {}, hist = [], hp = 0, newF = new Set();
    TASKS.forEach(t => regStar('m4-' + t.id, 'm4'));
    const fsReset = () => { FS = {}; Object.keys(SRC).forEach(k => { FS[k] = { kind: 'src' }; }); newF = new Set(); };
    fsReset();
    const drawFiles = () => { $('#files').innerHTML = '<b style="align-self:center">File nella cartella:</b> ' + Object.keys(FS).sort().map(f => `<span class="${newF.has(f) ? 'new' : ''}">${f}</span>`).join(''); };
    const drawTasks = () => { $('#tasks').innerHTML = TASKS.map(t => { const ok = stars['m4-' + t.id]; return `<li class="${ok ? 'ok' : ''}"><span class="ck">${ok ? '✓' : ''}</span><span class="tx">${t.t}</span><details><summary>Se ti blocchi</summary><code>${esc(t.h)}</code></details></li>`; }).join(''); };
    const tout = $('#tout');
    const pr = (s, c) => { const d = document.createElement('div'); d.className = c || ''; d.innerHTML = s; tout.appendChild(d); const t = $('#term'); t.scrollTop = t.scrollHeight; };
    const done = id => { if (!stars['m4-' + id]) { give('m4-' + id); drawTasks(); pr('★ Compito completato!', 'info'); } };
    const base = f => f.replace(/\.[^.]+$/, '');
    function gcc(args) {
      let out = null, mode = 'link', ins = [], redir = null;
      for (let i = 0; i < args.length; i++) {
        const a = args[i];
        if (a === '-o') { out = args[++i]; if (!out) { pr('gcc: error: missing filename after \'-o\'', 'err'); return; } }
        else if (a === '-c') mode = 'c'; else if (a === '-S') mode = 'S'; else if (a === '-E') mode = 'E';
        else if (a === '>') redir = args[++i];
        else if (/^-(W|g|O|std)/.test(a)) { /* opzioni che non cambiano il risultato della simulazione */ }
        else if (a.startsWith('-')) { pr(`gcc: error: opzione sconosciuta '${esc(a)}' (in questa simulazione)`, 'err'); return; }
        else ins.push(a);
      }
      if (!ins.length) { pr('gcc: fatal error: no input files\ncompilation terminated.', 'err'); return; }
      for (const f of ins) if (!FS[f]) { pr(`gcc: error: ${esc(f)}: No such file or directory`, 'err'); return; }
      if (out && SRC[out]) { pr(`gcc: fatal error: input file '${esc(out)}' is the same as output file`, 'err'); pr('Dopo <code>-o</code> va il nome del file da <b>creare</b>, non un tuo sorgente.', 'info'); return; }
      const hs = ins.filter(f => f.endsWith('.h'));
      if (hs.length) { pr(`Nota: ${hs.join(', ')} è un header. Non si scrive nel comando gcc: lo copia già il preprocessore, grazie a <code>#include "conversioni.h"</code>. Lo ignoro.`, 'warn'); ins = ins.filter(f => !f.endsWith('.h')); if (!ins.length) return; }
      const bad = ins.find(f => !/\.(c|o)$/.test(f)); if (bad) { pr(`gcc: ${esc(bad)}: file non riconosciuto (in questa simulazione uso solo .c e .o)`, 'err'); return; }
      if (mode === 'E') {
        const f = ins[0];
        if (redir || out) { const t = redir || out; FS[t] = { kind: 'i' }; newF.add(t); pr(`(il preprocessore ha scritto ${esc(t)}: codice C con gli #include già copiati)`, 'info'); }
        else pr(esc(`# 1 "${f}"\n... centinaia di righe copiate da stdio.h ...\nextern int printf (const char *__format, ...);\n...`) + '\n' + esc(SRC[f] ? SRC[f].replace(/#include.*\n/g, '') : ''));
        drawFiles(); return;
      }
      if (mode === 'S' || mode === 'c') {
        const ext = mode === 'S' ? '.s' : '.o';
        if (out && ins.length > 1) { pr('gcc: fatal error: cannot specify \'-o\' with \'-c\', \'-S\' or \'-E\' with multiple files', 'err'); return; }
        for (const f of ins) {
          if (f.endsWith('.o')) { pr(`gcc: warning: ${esc(f)}: linker input file unused because linking not done`, 'warn'); continue; }
          const t = out || base(f) + ext; FS[t] = { kind: mode === 'c' ? 'obj' : 'asm', from: base(f) }; newF.add(t);
        }
        drawFiles(); pr('', '');
        if (mode === 'c' && FS['meteo.o'] && FS['conversioni.o'] && FS['meteo.o'].from === 'meteo' && FS['conversioni.o'].from === 'conversioni') done('t4');
        return;
      }
      // Linker: ogni funzione usata deve essere definita in uno dei file, una volta sola.
      const units = ins.map(f => f.endsWith('.c') ? base(f) : (FS[f].from || null));
      if (units.includes(null)) { pr('ld: file non valido', 'err'); return; }
      const defs = {}, uses = new Set();
      for (const u of units) {
        const s = SYM[u];
        for (const d of s.def) {
          if (defs[d]) { pr(`/usr/bin/ld: ${u}.o: in function \`${d}':\n${u}.c:(.text+0x0): multiple definition of \`${d}'; ${defs[d]}.o: first defined here\ncollect2: error: ld returned 1 exit status`, 'err'); pr('Ci sono due funzioni con lo stesso nome: per esempio due <code>main</code>. Un programma ha una sola definizione per ogni funzione.', 'info'); return; }
          defs[d] = u;
        }
        s.use.forEach(x => uses.add(x));
      }
      const miss = [...uses].filter(x => !defs[x]);
      if (!defs.main) { pr('/usr/bin/ld: /usr/lib/x86_64-linux-gnu/crt1.o: in function `_start\':\n(.text+0x1b): undefined reference to `main\'\ncollect2: error: ld returned 1 exit status', 'err'); pr('Il linker non trova la funzione <code>main</code>. Ogni eseguibile ne deve avere una: è nel file <code>meteo.c</code>.', 'info'); return; }
      if (miss.length) {
        pr(miss.map(x => `/usr/bin/ld: /tmp/ccA1b2c3.o: in function \`main':\nmeteo.c:(.text+0x2a): undefined reference to \`${x}'`).join('\n') + '\ncollect2: error: ld returned 1 exit status', 'err');
        pr('È un errore del <b>linker</b>. Il compilatore era contento: i prototipi ci sono, in <code>conversioni.h</code>. Ma il <b>codice</b> di ' + miss.join(' e ') + ' è in <code>conversioni.c</code>, che non è nel comando.', 'info');
        done('t7'); return;
      }
      const t = out || 'a.out', prog = units.includes('ciao') ? 'ciao' : 'meteo';
      FS[t] = { kind: 'exe', prog }; newF.add(t); drawFiles();
      if (!out) pr('(senza -o il programma si chiama a.out)', 'info');
      if (t === 'ciao' && prog === 'ciao') done('t1');
      if (t === 'meteo' && prog === 'meteo') { if (ins.every(f => f.endsWith('.c'))) done('t3'); if (ins.every(f => f.endsWith('.o'))) done('t5'); }
    }
    const seen = new Set();
    function run(line) {
      pr('$ ' + esc(line), 'cmd');
      const a = line.trim().split(/\s+/).filter(Boolean); if (!a.length) return;
      const c = a[0];
      if (c === 'help') pr('Comandi:\n  ls          elenca i file della cartella\n  cat FILE    mostra il contenuto di un file\n  gcc ...     compila\n  ./NOME      avvia il programma NOME di questa cartella\n  rm FILE     cancella un file\n  clear       pulisce lo schermo\n  reset       riporta la cartella come all\'inizio', 'info');
      else if (c === 'ls') { pr(Object.keys(FS).sort().join('   ')); if (!seen.has('ls')) { seen.add('ls'); pr('(ls ha elencato i file di questa cartella. I file nuovi creati da gcc compariranno qui.)', 'info'); } }
      else if (c === 'clear') tout.innerHTML = '';
      else if (c === 'reset') { fsReset(); drawFiles(); pr('Cartella riportata all\'inizio.', 'info'); }
      else if (c === 'cat') { const f = a[1]; if (!f) pr('cat: scrivi il nome di un file', 'err'); else if (!FS[f]) pr(`cat: ${esc(f)}: No such file or directory`, 'err'); else if (SRC[f]) pr(esc(SRC[f])); else pr(FS[f].kind === 'i' ? '(file .i: codice C molto lungo, con il contenuto di stdio.h copiato dentro)' : FS[f].kind === 'asm' ? '(file .s: testo in linguaggio assembly)' : '(file binario: codice macchina, non leggibile come testo)', 'info'); }
      else if (c === 'rm') { if (!a[1]) pr('rm: scrivi il nome del file da cancellare, ad esempio rm meteo.o', 'err'); a.slice(1).forEach(f => { if (FS[f]) { delete FS[f]; newF.delete(f); pr(`(il file ${esc(f)} è stato cancellato)`, 'info'); if (SRC[f]) pr('Era un file scritto da te: nel terminale vero sarebbe perso per sempre. Qui puoi scrivere <code>reset</code> per riaverlo.', 'warn'); } else pr(`rm: ${esc(f)}: No such file or directory`, 'err'); }); drawFiles(); }
      else if (c === 'gcc') gcc(a.slice(1));
      else if (c.startsWith('./')) {
        const f = c.slice(2), x = FS[f];
        if (!x) pr(`bash: ${esc(c)}: No such file or directory`, 'err');
        else if (x.kind !== 'exe') { pr(`bash: ${esc(c)}: Permission denied`, 'err'); pr(x.kind === 'obj' ? 'Un file oggetto <b>non si può avviare</b>: prima va passato al linker.' : 'Questo file non è un programma: è testo.', 'info'); }
        else if (x.prog === 'ciao') { pr('Ciao!'); done('t2'); }
        else { pr('20 gradi C = 68 gradi F\n20 gradi C = 293 kelvin'); if (stars['m4-t3'] || stars['m4-t5']) done('t6'); }
      }
      else if (FS[c]) { pr(`bash: ${esc(c)}: command not found`, 'err'); pr(`Per avviare un programma scrivi <code>./</code> prima del nome: <code>./${esc(c)}</code>.`, 'info'); }
      else if (c.toLowerCase() === 'gcc') { pr(`bash: ${esc(c)}: command not found`, 'err'); pr('Maiuscole e minuscole sono diverse: il programma si chiama <code>gcc</code>.', 'info'); }
      else pr(`bash: ${esc(c)}: command not found (scrivi help)`, 'err');
    }
    $('#tin').addEventListener('keydown', e => {
      const i = e.target;
      if (e.key === 'Enter') { const v = i.value; if (v.trim()) hist.push(v); hp = hist.length; i.value = ''; run(v); }
      else if (e.key === 'ArrowUp') { if (hp > 0) { hp--; i.value = hist[hp]; } e.preventDefault(); }
      else if (e.key === 'ArrowDown') { if (hp < hist.length) { hp++; i.value = hist[hp] || ''; } e.preventDefault(); }
    });
    $('#term').addEventListener('click', () => $('#tin').focus());
    pr('Benvenuto nel terminale di prova. Scrivi <code>ls</code> per vedere i file, <code>help</code> per i comandi.', 'info');
    drawFiles(); drawTasks();
  },
});
})((typeof window !== 'undefined' ? window : globalThis));
