/* Missione 2 di «Dal C al C++»: le funzioni in C++.
   Parte da C-Quest, Missione 3: prototipo, definizione, chiamata e parametri-copia restano uguali.
   1. Tre programmi, compilati con gcc (come C) e con g++: cosa g++ rifiuta                    -> stella cpp2-diff
   2. Overloading: due funzioni con lo stesso nome, la chiamata sceglie dai valori              -> stella cpp2-over
   3. Il riferimento: «Avanti» su copia e riferimento, poi verifiche su un altro programma
      cliccando le scatole. Metafora dichiarata, una sola: la fotocopia e l'originale            -> stella cpp2-ref
   Messaggi di gcc 13 e g++ 13, quelli di Ubuntu 24.04 (la macchina del corso).
   Fonte: lo standard del C++ e cppreference.com. */
(function (root) {
const LI = root.LI;
const esc = s => LI.esc(s);
const H = (t, b) => `<h3 style="margin-top:0">${t}</h3>${b}`;
const term = (cmd, lines, cls) => `<pre class="gccout" style="margin:6px 0">$ ${esc(cmd)}\n${lines.map(l => `<span class="${cls}">${esc(l)}</span>`).join('\n') || '<span class="okc">(nessun messaggio)</span>'}</pre>`;

/* ---- 1. Gli stessi programmi, con gcc e con g++ ---- */
const PROG = {
 s1:{name:'Programma A',code:['int main(){', '    stampa(3);', '}', '', 'int stampa(int n){ ... }'].map(esc),
   gcc:['a.c:2:5: warning: implicit declaration of function \'stampa\''], gpp:['a.cpp:2:5: error: \'stampa\' was not declared in this scope'],
   what:'<code>stampa</code> è usata prima della sua definizione, e il prototipo non c\'è. In C gcc dà un <b>warning</b> e crea il programma lo stesso. In C++ è sempre un <b>errore</b>: g++ si ferma. Il messaggio dice <i>scope</i>: in quel punto il nome non è visibile (<a href="?progetto=c-base#m2">C-Quest, Missione 2</a>).'},
 s2:{name:'Programma B',code:['int conta();', '', 'int main(){', '    conta(5);', '}', '', 'int conta(){ ... }'].map(esc),
   gcc:[], gpp:['b.cpp:4:10: error: too many arguments to function \'int conta()\''],
   what:'Il prototipo ha le parentesi <b>vuote</b>. In C (gcc 13) vogliono dire «parametri non detti»: il compilatore non controlla, e <code>conta(5)</code> passa senza messaggi. In C++ le parentesi vuote vogliono dire «<b>nessun</b> parametro»: <code>conta(5)</code> ha un valore di troppo, ed è un errore.'},
 s3:{name:'Programma C',code:['int somma(int a, int b);', '', 'int main(){', '    somma(2, 3);', '}', '', 'int somma(int a, int b){ ... }'].map(esc),
   gcc:[], gpp:[],
   what:'Prototipo completo prima della chiamata, valori giusti: va bene <b>sia in C sia in C++</b>. Scrivere i prototipi così è la regola che funziona sempre.'}};
const PROG_CHECKS = [
 { q: '<b>Clicca il programma</b> che va bene sia in C sia in C++.', a: ['s3'],
   why: { s1: 'In C++ manca il prototipo di <code>stampa</code>: g++ si ferma.', s2: 'In C++ <code>conta()</code> vuol dire «nessun parametro», e la chiamata gli passa 5.' },
   ex: 'Un altro esempio: una frase come «Il gatto dorme» è giusta in italiano scritto e parlato, ovunque. Le frasi «quasi giuste» passano solo dove nessuno controlla.',
   ok: 'Giusto: prototipo completo prima della chiamata.' },
 { q: '<b>Clicca il programma</b> che in C dà solo un warning, e in C++ un errore perché manca il prototipo.', a: ['s1'],
   why: { s2: 'Qui il prototipo c\'è: il problema sono le parentesi vuote.', s3: 'Questo va bene con tutti e due i compilatori.' },
   ex: 'Un altro esempio: in alcune palestre puoi entrare e mostrare la tessera dopo; in altre, senza tessera non passi il tornello. g++ è la palestra con il tornello.',
   ok: 'Giusto: in C++ ogni nome va dichiarato prima di usarlo.' },
 { q: '<b>Clicca il programma</b> dove le parentesi vuote vogliono dire cose diverse in C e in C++.', a: ['s2'],
   why: { s1: 'Qui il problema è il prototipo che manca.', s3: 'Qui le parentesi del prototipo non sono vuote.' },
   ex: 'Un altro esempio: un cartello «Ingresso libero» al museo vuol dire «gratis»; su una porta di casa può voler dire «senza bussare». Stesse parole, regole diverse.',
   ok: 'Giusto: in C++ <code>()</code> vuol dire nessun parametro.' }];
const progPic = () => `<div class="olink three" role="group" aria-label="Tre programmi">${Object.entries(PROG).map(([k, p]) =>
  `<button class="obox part" data-p="${k}" tabindex="0"><h4>${p.name}</h4><span class="mono" style="white-space:pre;font-size:13px;text-align:left">${p.code.join('\n')}</span></button>`).join('')}</div>`;

/* ---- 2. Overloading ---- */
const OVER = {
 d1:{name:'int area(int lato)',what:'La prima <code>area</code>: riceve <b>un</b> valore, il lato di un quadrato, e riporta lato per lato.'},
 d2:{name:'int area(int base, int altezza)',what:'La seconda <code>area</code>: stesso nome, ma riceve <b>due</b> valori, base e altezza di un rettangolo. In C non si potrebbe: due funzioni con lo stesso nome sono un errore. In C++ sì, se i parametri sono diversi.'},
 c1:{name:'area(4)',what:'Una chiamata con <b>un</b> valore. Il compilatore guarda i valori e sceglie la <code>area</code> con un parametro. Riporta 16.'},
 c2:{name:'area(3, 5)',what:'Una chiamata con <b>due</b> valori. Il compilatore sceglie la <code>area</code> con due parametri. Riporta 15.'}};
const OVER_CHECKS = [
 { q: '<b>Clicca la definizione</b> che viene usata da <code>area(3, 5)</code>.', a: ['d2'],
   why: { d1: 'Questa <code>area</code> riceve un valore solo: la chiamata ne ha due.', c1: 'Questa è una chiamata, non una definizione.', c2: 'Questa è proprio la chiamata: cerchiamo la definizione che usa.' },
   ex: 'Un altro esempio: al bar «un caffè» e «un caffè e un cornetto» sono due ordini diversi. Il barista capisce cosa preparare da quante cose chiedi.',
   ok: 'Giusto: due valori, due parametri.' },
 { q: '<b>Clicca la chiamata</b> che usa la definizione con un parametro solo.', a: ['c1'],
   why: { c2: 'Qui i valori sono due.', d1: 'Questa è la definizione: cerchiamo la chiamata che la usa.', d2: 'Questa è una definizione.' },
   ex: 'Un altro esempio: una porta con la serratura piccola si apre solo con la chiave piccola. Il compilatore cerca la definizione che «entra» nella chiamata.',
   ok: 'Giusto: <code>area(4)</code> ha un valore solo.' }];
const overPic = () => {
  const b = k => `<button class="lnbtn part" data-p="${k}" tabindex="0">${esc(OVER[k].name)}</button>`;
  const L = [`${b('d1')}{`, '    return lato * lato;', '}', `${b('d2')}{`, '    return base * altezza;', '}', '', 'int main(){', `    std::cout &lt;&lt; ${b('c1')} &lt;&lt; "\\n";`, `    std::cout &lt;&lt; ${b('c2')} &lt;&lt; "\\n";`, '}'];
  return `<div class="code fcode" role="group" aria-label="Due funzioni area">${L.map((l, i) => `<div class="ln"><span class="no">${i + 1}</span><span class="tx">${l}</span></div>`).join('')}</div>`;
};

/* ---- 3. Il riferimento ---- */
const REF = ['void raddoppiaCopia(int n){', '    n = n * 2;', '}', 'void raddoppia(int &amp;n){', '    n = n * 2;', '}', 'int main(){', '    int x = 5;', '    raddoppiaCopia(x);', '    raddoppia(x);', '    std::cout &lt;&lt; x;', '}'];
// M = scatole di main; F = scatole della funzione in corso; alias = nome della funzione che è un altro nome per la scatola x.
const RSTEP = [
 {l:8,M:{x:5},F:null,t:'Nasce <code>x</code>, con 5.'},
 {l:1,M:{x:5},F:{n:5},fn:'raddoppiaCopia',t:'Riga 9: <code>raddoppiaCopia(x)</code>. Il parametro <code>n</code> è una scatola nuova, con una <b>copia</b> di 5. È la fotocopia di <a href="?progetto=c-base#m3">C-Quest, Missione 3</a>.'},
 {l:2,M:{x:5},F:{n:10},fn:'raddoppiaCopia',t:'<code>n = n * 2;</code> cambia la copia: <code>n</code> vale 10. <code>x</code> resta 5.'},
 {l:10,M:{x:5},F:null,t:'La funzione è finita e la copia sparisce. <code>x</code> vale ancora 5: il lavoro è andato perso.'},
 {l:4,M:{x:5},alias:'n',fn:'raddoppia',t:'Riga 10: <code>raddoppia(x)</code>. Qui il parametro è <code>int &amp;n</code>: la <code>&amp;</code> lo rende un <b>riferimento</b>. <b>È come dare l\'originale invece della fotocopia:</b> <code>n</code> non è una scatola nuova, è un <b>altro nome</b> per la scatola <code>x</code>.'},
 {l:5,M:{x:10},alias:'n',fn:'raddoppia',t:'<code>n = n * 2;</code> scrive nella scatola di <code>x</code>: ora vale 10.'},
 {l:11,M:{x:10},F:null,o:'10',t:'La funzione è finita: il nome <code>n</code> sparisce, ma la scatola è quella di <code>main</code>, e tiene 10. Sullo schermo esce 10.'}];
// Verifiche su un altro programma: un parametro riferimento e uno copia nella stessa funzione.
const AZ = ['void azzera(int &amp;a, int b){', '    a = 0;', '    b = 0;', '}', 'int main(){', '    int p = 7;', '    int q = 9;', '    azzera(p, q);', '}'];
const BOXN = { 'm.p':'p di main', 'm.q':'q di main', 'f.a':'a di azzera', 'f.b':'b di azzera' };
const REF_CHECKS = [
 { q: 'Dopo <code>azzera(p, q)</code>: <b>clicca la variabile di <code>main</code></b> che vale 0.', a: ['m.p'],
   why: { 'm.q': '<code>q</code> arriva in <code>b</code>, che è una copia: <code>q</code> resta 9.', 'f.a': '<code>a</code> è della funzione: cerchiamo una variabile di <code>main</code>.', 'f.b': '<code>b</code> è della funzione, ed è sparita quando la funzione è finita.' },
   ex: 'Un altro esempio: se presti il tuo quaderno e il compagno ci scrive, la scritta la ritrovi tu. Se gli dai una fotocopia, no.',
   ok: 'Giusto: <code>a</code> è un altro nome per <code>p</code>, quindi <code>a = 0</code> azzera <code>p</code>.' },
 { q: '<b>Clicca il parametro</b> che è un altro nome per una scatola di <code>main</code>.', a: ['f.a'],
   why: { 'f.b': '<code>int b</code> non ha la <code>&amp;</code>: è una scatola nuova, con una copia.', 'm.p': 'Questa è la scatola di <code>main</code>: cerchiamo il parametro che la chiama con un altro nome.', 'm.q': 'Questa è una variabile di <code>main</code>.' },
   ex: 'Un altro esempio: «Giovanni» e «Gianni» possono essere la stessa persona con due nomi. Se saluti Gianni, hai salutato Giovanni.',
   ok: 'Giusto: <code>int &amp;a</code>, con la <code>&amp;</code>.' },
 { q: '<b>Clicca il parametro</b> che ha una scatola tutta sua, con una copia.', a: ['f.b'],
   why: { 'f.a': 'Con la <code>&amp;</code> non c\'è una scatola nuova: è la scatola di <code>p</code>.', 'm.p': 'Questa è una variabile di <code>main</code>.', 'm.q': 'Questa è una variabile di <code>main</code>.' },
   ex: 'Un altro esempio: la fotocopia di una pagina è un foglio nuovo. Puoi scriverci sopra quanto vuoi: l\'originale non cambia.',
   ok: 'Giusto: <code>int b</code>, senza <code>&amp;</code>: come in C, una copia.' }];

LI.mission('cpp-base', {
  id: 'm2', num: 2, nav: 'Funzioni', title: 'Le funzioni in C++',
  desc: 'Prototipi obbligatori, parentesi vuote, due funzioni con lo stesso nome, il passaggio per riferimento.',
  html: String.raw`
 <h1>Missione 2 · Le funzioni in C++</h1>
 <div class="goals"><h3>Cosa imparerai</h3><ul>
  <li>Cosa g++ controlla più di gcc: il <b>prototipo</b> e le <b>parentesi vuote</b>.</li>
  <li>Due funzioni con lo <b>stesso nome</b> (<i>overloading</i>).</li>
  <li>Il <b>riferimento</b>: una funzione che cambia la variabile di chi la chiama.</li></ul></div>
 <div class="card" style="border:2px solid var(--star)"><p style="margin:0"><b>Uguale al C:</b> prototipo, definizione, chiamata, e i parametri che ricevono una copia dei valori. Se non te li ricordi, rileggi <a href="?progetto=c-base#m3">C-Quest, Missione 3</a>.</p></div>

 <h2>Cosa g++ controlla di più</h2>
 <p>Qui sotto ci sono tre piccoli programmi. Clicca ognuno: vedi cosa rispondono gcc (in C) e g++ (in C++).</p>
 <div id="g-cpp2a"></div>

 <div class="card lock" data-until="cpp2-diff"><p style="margin:0">La parte successiva si apre quando finisci <b>Cosa g++ controlla di più</b>, qui sopra.</p></div>
 <div data-after="cpp2-diff">
  <h2>Due funzioni con lo stesso nome</h2>
  <p>In C++ due funzioni possono avere lo <b>stesso nome</b>, se i parametri sono diversi: per esempio <code>massimo(a, b)</code> e <code>massimo(a, b, c)</code>. Si chiama <i>overloading</i> (si legge «overlòding», vuol dire «sovraccarico»). Il compilatore sceglie quale usare guardando i valori della chiamata. Clicca ogni pezzo con il bordo.</p>
  <div id="g-cpp2b"></div>
  <div class="card lock" data-until="cpp2-over"><p style="margin:0">La parte successiva si apre quando finisci <b>Due funzioni con lo stesso nome</b>, qui sopra.</p></div>
 </div>

 <div data-after="cpp2-over">
  <h2>Il riferimento: l'originale, non la fotocopia</h2>
  <p>In C una funzione riceve sempre una copia: non può cambiare la variabile di chi la chiama. In C++ un parametro può essere un <b>riferimento</b>: si scrive con <code>&amp;</code> prima del nome, <code>int &amp;n</code>. Premi «Avanti» e guarda le scatole.</p>
  <div id="g-cpp2c"></div>
 </div>

 <div data-after="cpp2-ref">
  <div class="card"><h3 style="margin-top:0">Prova sulla macchina vera</h3>
   <p>In laboratorio, nella tua cartella dentro <code>/lab</code>, scrivi con vim il file <code>scambia.cpp</code>.</p>
   <ol><li>Scrivi una funzione <code>scambia</code> che riceve due interi per riferimento e li scambia: il primo prende il valore del secondo e il secondo quello del primo.</li>
    <li>In <code>main</code> scrivi due variabili, stampale, chiama <code>scambia</code> e stampale di nuovo.</li>
    <li>Compila con g++ e avvia. Si sono scambiate?</li>
    <li>Togli le due <code>&amp;</code> e riprova. Prima di avviare, prova a dire cosa succederà.</li></ol>
   <details><summary>Se ti blocchi</summary><p>Per scambiare due scatole serve una terza scatola, che tiene un valore per un momento: <code>int t = a;</code>. Poi <code>a</code> prende <code>b</code>, e <code>b</code> prende <code>t</code>. Per stampare, usa la forma di <a href="#m1">Missione 1</a>.</p></details></div>

  <details class="deep"><summary>Approfondimenti</summary><div>
   <h4>La <code>&amp;</code> ha due significati</h4>
   <p>In C, in <code>scanf("%d", &amp;eta)</code>, la <code>&amp;</code> davanti a una variabile vuol dire «l'indirizzo di». In C++, nella <b>definizione</b> di un parametro (<code>int &amp;n</code>), vuol dire «riferimento». Stesso simbolo, due lavori diversi: lo capisci da dove è scritto.</p>
   <h4>Valori predefiniti</h4>
   <p>In C++ un parametro può avere un valore pronto: <code>void saluta(int volte = 1)</code>. Se chiami <code>saluta()</code> senza valori, <code>volte</code> vale 1. In C non si può.</p>
   <h4>Le parentesi vuote nel C più recente</h4>
   <p>Dalla versione C23 del linguaggio, anche in C <code>int conta();</code> vuol dire «nessun parametro», come in C++. gcc 13, quello della macchina del corso, usa ancora la regola vecchia.</p>
   <h4>Per saperne di più</h4>
   <p>Su cppreference.com, in inglese: <a href="https://en.cppreference.com/w/cpp/language/reference">i riferimenti</a> · <a href="https://en.cppreference.com/w/cpp/language/overload_resolution">come il compilatore sceglie tra funzioni con lo stesso nome</a> · <a href="https://en.cppreference.com/w/cpp/language/default_arguments">valori predefiniti</a>.</p></div></details>

  <div class="remember"><h3>Ricorda</h3><ul>
   <li>In C++ una funzione va <b>dichiarata prima</b> di usarla: senza prototipo è un errore.</li>
   <li><code>int conta();</code> in C++ vuol dire <b>nessun</b> parametro.</li>
   <li>Stesso nome, parametri diversi: il compilatore sceglie dai valori della chiamata (<i>overloading</i>).</li>
   <li><code>int n</code> = una copia. <code>int &amp;n</code> = un riferimento: un altro nome per la variabile di chi chiama.</li></ul></div>
 </div>
`,
  init() {
    const { $, gameBox, give, hasStar, codeLines } = LI;

    /* ---- 1. Cosa g++ controlla di più ---- */
    $('#g-cpp2a').innerHTML = gameBox('cpp2-diff', 'm2', 'Cosa g++ controlla di più', 'Clicca ogni programma. Poi fai la verifica.');
    LI.exploreCheck($('#g-cpp2a .gb'), {
      svg: progPic(), parts: PROG, checks: PROG_CHECKS, star: 'cpp2-diff', bar: false, wide: true,
      start: '<p style="margin:0">Comincia dal programma A.</p>',
      show: k => { const p = PROG[k], n = k === 's1' ? 'a' : k === 's2' ? 'b' : 'c';
        return H(p.name, `<p style="margin:0">${p.what}</p>` + term(`gcc -o ${n} ${n}.c`, p.gcc, 'warn') + term(`g++ -o ${n} ${n}.cpp`, p.gpp, 'err')); },
      done: '<p><b>Sai cosa g++ controlla più di gcc.</b> Sotto si è aperta la parte successiva.</p>' });

    /* ---- 2. Overloading ---- */
    $('#g-cpp2b').innerHTML = gameBox('cpp2-over', 'm2', 'Due funzioni con lo stesso nome', 'Clicca ogni pezzo con il bordo. Poi fai la verifica.');
    LI.exploreCheck($('#g-cpp2b .gb'), {
      svg: overPic(), parts: OVER, checks: OVER_CHECKS, star: 'cpp2-over', bar: false,
      start: '<p style="margin:0">Comincia dalla riga 1.</p>',
      show: k => H(`<code>${esc(OVER[k].name)}</code>`, `<p style="margin:0">${OVER[k].what}</p>`),
      done: '<p><b>Sai come il compilatore sceglie tra due funzioni con lo stesso nome.</b> Sotto si è aperta la parte successiva.</p>' });

    /* ---- 3. Il riferimento ---- */
    $('#g-cpp2c').innerHTML = gameBox('cpp2-ref', 'm2', 'Copia o riferimento', 'Premi «Avanti» fino alla fine. Poi fai la verifica su un altro programma, cliccando le scatole.');
    const R = $('#g-cpp2c .gb');
    R.innerHTML = `<div class="sim tall"><div><div class="code rcode"></div>
       <div class="row"><button class="btn ghost" id="rBack">◀ Indietro</button><button class="btn" id="rNext">Avanti ▶</button><button class="btn" id="rCheck" hidden>Ho capito: verifica</button></div></div>
      <div class="mem rmem"></div></div><div class="detail rdet" aria-live="polite" style="margin-top:12px"></div>`;
    const rq = s => R.querySelector(s), rdet = rq('.rdet');
    const box = (n, v) => `<span class="boxv l"><span class="bx">${v}</span><span class="nm">${n}</span></span>`;
    let ri = 0, rmode = 'learn', rci = 0, rerr = 0;
    const learn = () => {
      const s = RSTEP[ri];
      codeLines(rq('.rcode'), REF); rq('.rcode').querySelectorAll('.ln').forEach(l => l.classList.toggle('cur', +l.dataset.n === s.l));
      // Con il riferimento la scatola è una sola: sotto ci sono due nomi, x e n.
      const xs = s.alias ? `<span class="boxv l ref"><span class="bx">${s.M.x}</span><span class="nm">x · ${s.alias}</span></span>` : box('x', s.M.x);
      const fz = s.alias ? `<span class="zt">nessuna scatola nuova: <code>${s.alias}</code> è un altro nome di <code>x</code></span>` : s.F ? Object.entries(s.F).map(([k, v]) => box(k, v)).join('') : '<span class="zt">— nessuna funzione in corso</span>';
      rq('.rmem').innerHTML = `<h4>Le scatole</h4><div class="zone"><div class="zt">di <code>main</code></div>${xs}</div>
        <div class="zone"><div class="zt">della funzione${s.fn ? ` <code>${s.fn}</code>` : ''}</div>${fz}</div><div class="zt">Schermo:</div><div class="gccout" style="min-height:36px">${s.o || ''}</div>`;
      rdet.style.borderLeftColor = 'var(--cc)';
      rdet.innerHTML = `<p class="howto" style="margin:0 0 6px">Passo ${ri + 1} di ${RSTEP.length}</p><p style="margin:0">${s.t}</p>`;
      rq('#rBack').disabled = ri === 0; rq('#rNext').disabled = ri === RSTEP.length - 1;
      if (ri === RSTEP.length - 1 || hasStar('cpp2-ref')) rq('#rCheck').hidden = false;
      rq('#rCheck').textContent = hasStar('cpp2-ref') ? 'Rifai la verifica' : 'Ho capito: verifica';
    };
    rq('#rNext').onclick = () => { ri++; learn(); };
    rq('#rBack').onclick = () => { ri--; learn(); };
    const RV = LI.checkSteps(rdet, { total: REF_CHECKS.length, question: i => `<p>${REF_CHECKS[i].q}</p>` });
    const checkPic = () => {
      codeLines(rq('.rcode'), AZ);
      const b = (k, nm) => `<button class="boxv l part" data-p="${k}" tabindex="0" aria-label="${BOXN[k]}"><span class="bx">?</span><span class="nm">${nm}</span></button>`;
      rq('.rmem').innerHTML = `<h4>Le scatole e i nomi</h4><div class="zone"><div class="zt">di <code>main</code></div>${b('m.p', 'p')}${b('m.q', 'q')}</div>
        <div class="zone"><div class="zt">parametri di <code>azzera</code></div>${b('f.a', 'a')}${b('f.b', 'b')}</div>`;
      LI.pcSvg.wire(rq('.rmem'), ranswer);
    };
    const ranswer = id => {
      if (rmode !== 'check') return;
      const c = REF_CHECKS[rci]; LI.pcSvg.mark(rq('.rmem'), id);
      if (c.a.includes(id)) {
        rci++; rerr = 0;
        if (rci < REF_CHECKS.length) return RV.right(c.ok);
        rmode = 'learn'; give('cpp2-ref'); rq('#rCheck').textContent = 'Rifai la verifica'; rq('#rCheck').hidden = false; rq('#rBack').disabled = false;
        RV.right(c.ok); RV.done('<p><b>Sai la differenza tra copia e riferimento.</b> Sotto trovi la prova sulla macchina vera e il riassunto.</p>');
        return;
      }
      rerr++;
      if (rerr === 1) return RV.wrong(`<b>${BOXN[id]}</b>: non ancora. ${c.why[id] || ''}<br>${c.ex}`);
      LI.pcSvg.mark(rq('.rmem'), c.a[0]);
      RV.wrong(`<b>${BOXN[id]}</b>: no. ${c.why[id] || ''}<br>Ora è evidenziata la risposta giusta: <b>${BOXN[c.a[0]]}</b>. Cliccala tu.`);
    };
    rq('#rCheck').onclick = () => {
      rmode = 'check'; rci = 0; rerr = 0; rq('#rCheck').hidden = true; rq('#rNext').disabled = rq('#rBack').disabled = true;
      checkPic(); rdet.style.borderLeftColor = 'var(--star)'; RV.start(); rq('.rmem .part').focus();
    };
    learn();
  },
});
})((typeof window !== 'undefined' ? window : globalThis));
