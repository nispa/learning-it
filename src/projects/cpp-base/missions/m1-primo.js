/* Missione 1 di «Dal C al C++»: il primo programma in C++.
   1. Lo stesso programma in C e in C++, affiancati: si cliccano le righe del C++ (uguale / diversa)  -> stella cpp1-pair
   2. Scrivere e leggere: std::cout << e std::cin >>. Metafora dichiarata, una sola: le frecce dicono
      da che parte vanno i dati, come su un nastro trasportatore                                     -> stella cpp1-io
   3. Compilare con g++: terminale finto con ciao.cpp (non hello.cpp: regola 10). Con gcc il linker
      non trova la libreria del C++, e il terminale lo mostra                                       -> stella cpp1-gpp
   Poi la prova sulla macchina vera, senza comandi scritti.
   Fonte: lo standard del C++ e cppreference.com. */
(function (root) {
const LI = root.LI;
const esc = s => LI.esc(s);

/* ---- 1. Lo stesso programma, in C e in C++ ---- */
const PAIR = {
 inc:{name:'#include <iostream>',c:'#include <stdio.h>',what:'<b>Diversa.</b> In C++ per scrivere sullo schermo si usa l\'header <code>iostream</code>. Come <code>stdio.h</code> per <code>printf</code>, porta al compilatore le informazioni su <code>std::cout</code>. Gli header della libreria del C++ non hanno <code>.h</code>.'},
 main:{name:'int main(){',c:'int main(void){',what:'<b>Quasi uguale.</b> In C++ le parentesi vuote vogliono già dire «nessun parametro», quindi <code>void</code> non serve. Puoi anche scriverlo: <code>int main(void)</code> va bene lo stesso.'},
 cout:{name:'std::cout << "Ciao!\\n";',c:'printf("Ciao!\\n");',what:'<b>Diversa.</b> Al posto di <code>printf</code> c\'è <code>std::cout</code>: lo schermo, visto dal programma. Le frecce <code>&lt;&lt;</code> mandano la frase verso lo schermo. <code>\\n</code> va a capo, come in C.'},
 ret:{name:'return 0;',c:'return 0;',what:'<b>Uguale.</b> <code>main</code> riporta 0 al sistema operativo: «tutto bene». In C++ questa riga si può anche togliere da <code>main</code>: il programma riporta 0 lo stesso.'}};
const PAIR_CHECKS = [
 { q: '<b>Clicca la riga</b> scritta uguale in C e in C++.', a: ['ret'],
   why: { inc: 'In C la riga era <code>#include &lt;stdio.h&gt;</code>: qui l\'header è un altro.', main: 'Il significato è lo stesso, ma in C c\'era <code>void</code> tra le parentesi.', cout: 'In C si scriveva con <code>printf</code>.' },
   ex: 'Un altro esempio: l\'italiano e lo spagnolo hanno parole scritte uguali, come «casa», e parole diverse, come «ciao» e «hola».',
   ok: 'Giusto: <code>return 0;</code> è identica.' },
 { q: '<b>Clicca la riga</b> che porta al compilatore le informazioni su <code>std::cout</code>.', a: ['inc'],
   why: { main: 'Qui comincia il programma: non porta informazioni su altro.', cout: 'Qui <code>std::cout</code> si usa. Il compilatore deve già sapere cos\'è.', ret: 'Questa riga chiude <code>main</code>.' },
   ex: 'Un altro esempio: prima di usare un elettrodomestico nuovo leggi il libretto. Il libretto arriva con la scatola, prima dell\'uso.',
   ok: 'Giusto: <code>#include &lt;iostream&gt;</code>, come <code>#include &lt;stdio.h&gt;</code> per <code>printf</code>.' },
 { q: '<b>Clicca la riga</b> che scrive sullo schermo.', a: ['cout'],
   why: { inc: 'Questa riga prepara: porta le informazioni, ma non scrive niente.', main: 'Qui comincia <code>main</code>.', ret: 'Questa riga chiude <code>main</code> e non scrive niente.' },
   ex: 'Un altro esempio: al telefono, comporre il numero non è ancora parlare. Si parla quando l\'altro risponde.',
   ok: 'Giusto: <code>std::cout &lt;&lt;</code> manda la frase verso lo schermo.' }];
const pairPic = () => {
  const L = k => `<div class="ln"><span class="tx"><button class="lnbtn part" data-p="${k}" tabindex="0">${esc(PAIR[k].name)}</button></span></div>`;
  const C = t => `<div class="ln"><span class="tx">${esc(t)}</span></div>`;
  return `<div class="two pair" role="group" aria-label="Lo stesso programma in C e in C++">
   <div class="code fcode"><div class="fname">ciao.c · in C</div>${C(PAIR.inc.c)}${C('')}${C(PAIR.main.c)}${C('    ' + PAIR.cout.c)}${C('    ' + PAIR.ret.c)}${C('}')}</div>
   <div class="code fcode"><div class="fname">ciao.cpp · in C++</div>${L('inc')}${C('')}${L('main')}<div class="ln"><span class="tx">    <button class="lnbtn part" data-p="cout" tabindex="0">${esc(PAIR.cout.name)}</button></span></div><div class="ln"><span class="tx">    <button class="lnbtn part" data-p="ret" tabindex="0">${esc(PAIR.ret.name)}</button></span></div>${C('}')}</div></div>`;
};

/* ---- 2. Scrivere e leggere ---- */
const IO = {
 std:{name:'std::',what:'<code>std::</code> vuol dire «della <b>libreria standard</b> del C++». <code>std::cout</code> = il <code>cout</code> della libreria standard. I due punti doppi <code>::</code> legano il nome della libreria al nome della cosa.'},
 cout:{name:'cout',what:'<code>cout</code> (si legge «si-àut», da <i>character output</i>) è lo <b>schermo</b>, visto dal programma.'},
 out:{name:'<<',what:'<code>&lt;&lt;</code> è una freccia: manda quello che c\'è a destra <b>verso</b> lo schermo. Al posto di <code>%d</code> non serve niente: <code>cout</code> capisce da solo il tipo del valore.'},
 cin:{name:'cin',what:'<code>cin</code> (si legge «si-ìn», da <i>character input</i>) è la <b>tastiera</b>, vista dal programma. Il programma si ferma e aspetta che tu scriva e prema Invio.'},
 in:{name:'>>',what:'<code>&gt;&gt;</code> è una freccia: porta quello che hai scritto <b>dalla</b> tastiera <b>dentro</b> la variabile. In C serviva <code>scanf("%d", &amp;eta)</code>.'},
 eta:{name:'eta',what:'La variabile che <b>riceve</b> il numero scritto con la tastiera. È definita sopra, con <code>int eta;</code>, come in C.'},
 chain:{name:'<<',what:'Su una riga puoi mettere più pezzi, uno dopo l\'altro, ognuno con la sua freccia <code>&lt;&lt;</code>: una frase, un numero, un a capo. Escono nell\'ordine in cui li scrivi.'}};
const IO_CHECKS = [
 { q: '<b>Clicca il pezzo</b> che aspetta quello che scrivi con la tastiera.', a: ['cin'],
   why: { cout: '<code>cout</code> è lo schermo: lì il programma scrive, non legge.', std: '<code>std::</code> dice solo da quale libreria viene la cosa.', out: 'Questa freccia va verso lo schermo.', in: 'La freccia porta il valore, ma chi aspetta la tastiera è il pezzo prima.', eta: '<code>eta</code> riceve il valore: è la scatola, non la tastiera.', chain: 'Questa freccia va verso lo schermo.' },
   ex: 'Un altro esempio: in un modulo di carta, lo spazio vuoto «Nome: ____» aspetta che tu scriva. La riga stampata «Nome:» invece la leggi e basta.',
   ok: 'Giusto: <code>cin</code> è la tastiera.' },
 { q: '<b>Clicca la variabile</b> che riceve il numero scritto.', a: ['eta'],
   why: { cin: '<code>cin</code> è la tastiera: il numero parte da lì.', in: 'La freccia porta il numero: dove va a finire?', cout: 'Lo schermo non riceve dalla tastiera.', std: '<code>std::</code> dice solo da quale libreria viene la cosa.', out: 'Questa freccia va verso lo schermo.', chain: 'Questa freccia va verso lo schermo.' },
   ex: 'Un altro esempio: quando versi l\'acqua dalla bottiglia nel bicchiere, l\'acqua finisce nel bicchiere, dalla parte dove punta la bottiglia.',
   ok: 'Giusto: la freccia <code>&gt;&gt;</code> punta verso <code>eta</code>.' },
 { q: '<b>Clicca una freccia</b> che manda un valore verso lo schermo.', a: ['out', 'chain'],
   why: { in: '<code>&gt;&gt;</code> punta dall\'altra parte: dalla tastiera alla variabile.', cin: '<code>cin</code> è la tastiera.', cout: '<code>cout</code> è lo schermo: cerchiamo la freccia.', std: '<code>std::</code> dice solo da quale libreria viene la cosa.', eta: 'Questa è la variabile.' },
   ex: 'Un altro esempio: i cartelli stradali con la freccia ti dicono da che parte andare. Qui la freccia dice da che parte vanno i dati.',
   ok: 'Giusto: <code>&lt;&lt;</code> punta verso <code>cout</code>, lo schermo.' },
 { q: '<b>Clicca il pezzo</b> che vuol dire «della libreria standard».', a: ['std'],
   why: { cout: '<code>cout</code> è il nome della cosa. Cerchiamo il pezzo che dice da dove viene.', cin: '<code>cin</code> è il nome della cosa. Cerchiamo il pezzo che dice da dove viene.', out: 'Questa è una freccia.', in: 'Questa è una freccia.', eta: 'Questa è la tua variabile.', chain: 'Questa è una freccia.' },
   ex: 'Un altro esempio: «Rossi Mario» dice la famiglia e poi la persona. <code>std::cout</code> dice la libreria e poi la cosa.',
   ok: 'Giusto: <code>std::</code> è la libreria standard del C++.' }];
const ioPic = () => {
  const t = (k, s) => `<button class="vbtn part" data-p="${k}" tabindex="0">${esc(s || IO[k].name)}</button>`;
  const L = ['int eta;', `${t('std')}${t('cout')} ${t('out')} "Quanti anni hai? ";`, `std::${t('cin')} ${t('in')} ${t('eta')};`, `std::cout &lt;&lt; "Fra un anno ne avrai " ${t('chain')} eta + 1 &lt;&lt; "\\n";`];
  return `<div class="code hunt" role="group" aria-label="Tre righe che scrivono e leggono">${L.map((l, i) => `<div class="ln"><span class="no">${i + 1}</span><span class="tx">${l}</span></div>`).join('')}</div>`;
};

/* ---- 3. Compilare con g++ ---- */
const SRC = ['#include <iostream>', 'int main(){', '    std::cout << "Ciao! Sono un programma C++.\\n";', '    return 0;', '}'];
const TASKS = [
 { id: 'gpp', text: 'Compila <code>ciao.cpp</code> con <b>g++</b> e crea il programma <code>ciao</code>.' },
 { id: 'run', text: 'Avvia il programma <code>ciao</code>.' },
 { id: 'gcc', text: 'Ora prova a compilare <code>ciao.cpp</code> con <b>gcc</b>, come in C. Leggi cosa succede.' }];
// Il linker senza la libreria del C++: messaggi come quelli veri, accorciati.
const LDERR = ['/usr/bin/ld: /tmp/ccQ3aZ1x.o: in function `main\':', 'ciao.cpp:(.text+0x13): undefined reference to `std::cout\'', '(altre righe simili)', 'collect2: error: ld returned 1 exit status'];

LI.mission('cpp-base', {
  id: 'm1', num: 1, nav: 'Primo programma', title: 'Il primo programma in C++',
  desc: 'Lo stesso programma in C e in C++. std::cout e std::cin. Compilare con g++.',
  html: String.raw`
 <h1>Missione 1 · Il primo programma in C++</h1>
 <div class="goals"><h3>Cosa imparerai</h3><ul>
  <li>Cosa resta <b>uguale</b> e cosa <b>cambia</b> tra un programma C e lo stesso programma in C++.</li>
  <li>Scrivere sullo schermo con <code>std::cout</code> e leggere dalla tastiera con <code>std::cin</code>.</li>
  <li>Compilare con <b>g++</b>, e perché non con gcc.</li></ul></div>

 <p>Qui sotto c'è lo stesso programma due volte: a sinistra in C, a destra in C++. Clicca ogni riga con il bordo, a destra.</p>
 <div id="g-cpp1a"></div>

 <div class="card lock" data-until="cpp1-pair"><p style="margin:0">La parte successiva si apre quando finisci <b>Lo stesso programma</b>, qui sopra.</p></div>
 <div data-after="cpp1-pair">
  <h2>Scrivere e leggere</h2>
  <p>In C++ lo schermo e la tastiera hanno un nome: <code>std::cout</code> e <code>std::cin</code>. <b>È come un nastro trasportatore:</b> le frecce <code>&lt;&lt;</code> e <code>&gt;&gt;</code> dicono da che parte vanno i dati. Clicca ogni pezzo con il bordo.</p>
  <div id="g-cpp1b"></div>
  <div class="card lock" data-until="cpp1-io"><p style="margin:0">La parte successiva si apre quando finisci <b>Scrivere e leggere</b>, qui sopra.</p></div>
 </div>

 <div data-after="cpp1-io">
  <h2>Compilare con g++</h2>
  <p>Il C++ si compila con <b>g++</b>. Le regole sono quelle di gcc (<a href="?progetto=c-base#m0">C-Quest, Missione 0</a>): <code>-o</code> e il nome, il file da leggere, <code>./</code> per avviare. In questa cartella c'è <code>ciao.cpp</code>. Scrivi i comandi nel terminale.</p>
  <div id="g-cpp1c"></div>
 </div>

 <div data-after="cpp1-gpp">
  <div class="card"><h3 style="margin-top:0">Prova sulla macchina vera</h3>
   <p>In laboratorio, nella tua cartella dentro <code>/lab</code>, fai questi passi. I comandi non sono scritti: li sai già.</p>
   <ol><li>Con vim crea il file <code>anni.cpp</code>: il programma chiede quanti anni hai e scrive quanti ne avrai fra un anno.</li>
    <li>Compilalo con g++ e crea il programma <code>anni</code>.</li><li>Avvialo e prova con due numeri diversi.</li>
    <li>Prova anche con gcc: cosa dice il linker?</li></ol>
   <details><summary>Se ti blocchi</summary><p>Le righe che leggono e scrivono sono quelle della parte «Scrivere e leggere»: copia la loro forma dentro <code>main</code>. Non dimenticare <code>#include &lt;iostream&gt;</code> in alto. Il comando per compilare ha la forma di quello di <code>ciao</code>.</p></details></div>

  <details class="deep"><summary>Approfondimenti</summary><div>
   <h4><code>using namespace std;</code></h4>
   <p>In molti libri e programmi trovi in alto la riga <code>using namespace std;</code>. Vuol dire: «quando scrivo <code>cout</code>, intendo <code>std::cout</code>». Così si può scrivere <code>cout &lt;&lt; "Ciao";</code> senza <code>std::</code>. Funziona tutte e due le forme. Qui scriviamo <code>std::</code> perché si vede da dove viene ogni cosa.</p>
   <h4>Posso usare <code>printf</code> in C++?</h4>
   <p>Sì: il C++ contiene quasi tutta la libreria del C. Con <code>#include &lt;cstdio&gt;</code> puoi usare <code>printf</code>. Nei programmi C++ però si usa <code>std::cout</code>: non servono <code>%d</code> e simili, perché <code>cout</code> riconosce da solo il tipo del valore.</p>
   <h4>Per saperne di più</h4>
   <p>Su cppreference.com, in inglese: <a href="https://en.cppreference.com/w/cpp/io/cout">std::cout</a> · <a href="https://en.cppreference.com/w/cpp/io/cin">std::cin</a> · <a href="https://en.cppreference.com/w/cpp/language/main_function">la funzione main</a> (perché <code>return 0;</code> si può togliere).</p></div></details>

  <div class="remember"><h3>Ricorda</h3><ul>
   <li>Il C++ si compila con <b>g++</b>: <code>g++ -o nome nome.cpp</code>. Con gcc il linker non trova la libreria del C++.</li>
   <li><code>#include &lt;iostream&gt;</code>, poi <code>std::cout &lt;&lt;</code> per scrivere e <code>std::cin &gt;&gt;</code> per leggere.</li>
   <li>Le frecce dicono da che parte vanno i dati: <code>&lt;&lt;</code> verso lo schermo, <code>&gt;&gt;</code> verso la variabile.</li>
   <li><code>std::</code> = della libreria standard del C++.</li></ul></div>
 </div>
`,
  init() {
    const { $, gameBox, give, hasStar } = LI;
    const H = (t, b) => `<h3 style="margin-top:0">${t}</h3>${b}`;

    /* ---- 1. Lo stesso programma ---- */
    $('#g-cpp1a').innerHTML = gameBox('cpp1-pair', 'm1', 'Lo stesso programma', 'Clicca ogni riga con il bordo, a destra. Poi fai la verifica.');
    LI.exploreCheck($('#g-cpp1a .gb'), {
      svg: pairPic(), parts: PAIR, checks: PAIR_CHECKS, star: 'cpp1-pair', bar: false, wide: true,
      start: '<p style="margin:0">Comincia dalla prima riga del C++. Guarda anche la riga di fianco, in C.</p>',
      show: k => H(`<code>${esc(PAIR[k].name)}</code>`, `<p style="margin:0 0 6px">In C: <code>${esc(PAIR[k].c)}</code></p><p style="margin:0">${PAIR[k].what}</p>`),
      done: '<p><b>Sai cosa cambia nel primo programma.</b> Sotto si è aperta la parte successiva.</p>' });

    /* ---- 2. Scrivere e leggere ---- */
    $('#g-cpp1b').innerHTML = gameBox('cpp1-io', 'm1', 'Scrivere e leggere', 'Clicca ogni pezzo con il bordo. Poi fai la verifica.');
    LI.exploreCheck($('#g-cpp1b .gb'), {
      svg: ioPic(), parts: IO, checks: IO_CHECKS, star: 'cpp1-io', bar: false, wide: true,
      start: '<p style="margin:0">Comincia dalla riga 2: <code>std::</code>.</p>',
      show: k => H(`<code>${esc(IO[k].name)}</code>`, `<p style="margin:0">${IO[k].what}</p>`),
      done: '<p><b>Sai scrivere e leggere in C++.</b> Sotto si è aperta la parte successiva.</p>' });

    /* ---- 3. Compilare con g++ ---- */
    $('#g-cpp1c').innerHTML = gameBox('cpp1-gpp', 'm1', 'Compilare con g++', 'Scrivi un comando e premi Invio. I compiti sono a destra.');
    const T = $('#g-cpp1c .gb');
    T.innerHTML = `<div class="sim"><div><div class="gccout mterm" style="min-height:180px"><span class="mout"></span><label class="mline">$ <input autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Terminale: scrivi un comando e premi Invio"></label></div></div>
      <div class="mem"><h4>Compiti</h4><ul class="tasks"></ul><h4 style="margin-top:10px">Nella cartella</h4><p class="files mono" style="margin:0"></p></div></div>
      <div class="note tnote" aria-live="polite"></div>`;
    const out = T.querySelector('.mout'), inp = T.querySelector('input'), note = h => { T.querySelector('.tnote').innerHTML = h; };
    const files = ['ciao.cpp'], done = {};
    const draw = () => {
      T.querySelector('.tasks').innerHTML = TASKS.map(t => `<li class="${done[t.id] ? 'ok' : ''}"><span class="ck">${done[t.id] ? '✓' : ''}</span><span class="tx">${t.text}</span></li>`).join('');
      T.querySelector('.files').textContent = files.join('  ');
    };
    const say = (cmd, lines) => { out.textContent += `$ ${cmd}\n` + (lines.length ? lines.join('\n') + '\n' : ''); out.parentElement.scrollTop = out.parentElement.scrollHeight; };
    const run = v => {
      const w = v.split(/\s+/).filter(Boolean), c = w[0] || '';
      if (!c) return note('Il terminale aspetta un comando: scrivilo e premi Invio.');
      if (c === 'g++' || c === 'gcc') {
        const o = w.indexOf('-o'), name = o >= 0 ? w[o + 1] : null;
        const srcs = w.slice(1).filter((x, i) => !x.startsWith('-') && i + 1 !== o + 1);
        if (o >= 0 && !name) { say(v, [`${c}: error: missing filename after '-o'`]); return note('Dopo <code>-o</code> manca il nome del programma da creare.'); }
        if (!srcs.length) { say(v, [`${c}: fatal error: no input files`, 'compilation terminated.']); return note(`Manca il file da leggere: <code>${c}</code> non sa cosa compilare.`); }
        const miss = srcs.find(s => !files.includes(s));
        if (miss) { say(v, [`${c}: error: ${miss}: No such file or directory`]); return note(`Nella cartella non c'è <code>${esc(miss)}</code>.` + (miss === 'ciao.c' ? ' Il sorgente C++ si chiama <code>ciao.cpp</code>.' : ' Guarda i file a destra.')); }
        if (name && srcs.includes(name)) { say(v, [`${c}: fatal error: input file '${name}' is the same as output file`, 'compilation terminated.']); return note('Dopo <code>-o</code> va il nome del programma da <b>creare</b>, non il sorgente: gcc e g++ si fermano per non cancellarlo.'); }
        if (c === 'gcc') {
          say(v, LDERR); done.gcc = 1; draw();
          note('<b>gcc ha compilato il C++</b> (capisce dall\'estensione <code>.cpp</code>), ma il <b>linker</b> non ha cercato nella libreria del C++: non trova il codice di <code>std::cout</code>. <code>undefined reference</code> è un errore del linker (<a href="?progetto=c-base#m4">C-Quest, Missione 4</a>). Nessun programma creato: per il C++ si usa <code>g++</code>.');
        } else {
          const p = name || 'a.out';
          if (!files.includes(p)) files.push(p);
          say(v, []); if (p === 'ciao') done.gpp = 1; draw();
          note(`Nessun messaggio: va bene così. g++ ha fatto le 4 fasi e ha creato <code>${esc(p)}</code>.` + (p === 'ciao' ? '' : name ? ' Il compito chiede il nome <code>ciao</code>.' : ' Senza <code>-o</code> il programma si chiama <code>a.out</code>, come con gcc. Il compito chiede il nome <code>ciao</code>.'));
        }
      } else if (c.startsWith('./')) {
        const p = c.slice(2);
        if (files.includes(p) && p !== 'ciao.cpp') { say(v, ['Ciao! Sono un programma C++.']); if (p === 'ciao') done.run = 1; draw(); note('Il programma è partito e ha scritto la sua frase con <code>std::cout</code>.'); }
        else if (p === 'ciao.cpp') { say(v, [`bash: ./ciao.cpp: Permission denied`]); note('<code>ciao.cpp</code> è il sorgente: è testo, non si avvia. Prima crealo con g++, poi avvia il programma.'); }
        else { say(v, [`bash: ./${p}: No such file or directory`]); note(`Nella cartella non c'è <code>${esc(p)}</code>.` + (p === 'ciao' ? ' Prima devi crearlo con g++.' : '')); }
      } else if (c === 'ls') { say(v, [files.join('  ')]); note('<code>ls</code> mostra i file della cartella.'); }
      else if (c === 'cat' && w[1] === 'ciao.cpp') { say(v, SRC); note('Questo è il programma: lo stesso della prima parte, con una frase diversa.'); }
      else if (files.includes(c)) { say(v, [`${c}: command not found`]); note(`Senza <code>./</code> il terminale cerca <code>${esc(c)}</code> solo tra i programmi di sistema. Scrivi <code>./${esc(c)}</code>.`); }
      else if (c === 'ciao' || c === './ciao') { say(v, [`${c}: command not found`]); note('Il programma <code>ciao</code> non c\'è ancora: prima crealo con g++. Poi, per avviarlo, scrivi <code>./ciao</code>.'); }
      else if (c.toLowerCase() === 'g++' || c.toLowerCase() === 'gcc') { say(v, [`${c}: command not found`]); note(`Maiuscole e minuscole sono diverse: il programma si chiama <code>${c.toLowerCase()}</code>.`); }
      else { say(v, [`${c}: command not found`]); note('Qui il terminale conosce <code>g++</code>, <code>gcc</code>, <code>./nome</code>, <code>ls</code> e <code>cat ciao.cpp</code>.'); }
      if (TASKS.every(t => done[t.id]) && !hasStar('cpp1-gpp')) { give('cpp1-gpp'); T.querySelector('.tnote').innerHTML += '<p><b>Hai compilato il tuo primo programma C++, e sai perché si usa g++.</b> Sotto trovi la prova sulla macchina vera e il riassunto.</p>'; }
    };
    inp.addEventListener('keydown', e => { if (e.key !== 'Enter') return; const v = inp.value.trim(); inp.value = ''; run(v); });
    draw();
  },
});
})((typeof window !== 'undefined' ? window : globalThis));
