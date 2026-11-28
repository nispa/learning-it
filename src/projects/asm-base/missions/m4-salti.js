/* Missione 4 di «Assembly»: etichette nel codice, jmp, cmp e i salti condizionati; un ciclo e un if
   (dispensa ASM_PROGRAMMING.md: Flag test e branch, Salti incondizionati, Salti condizionati, Confronti con CMP,
   Una giungla di istruzioni JUMP; l'esempio DoMore con dec e jnz).
   Metafora dichiarata, una sola: un salto è come «torna alla casella…» nel gioco dell'oca; l'etichetta è la casella.
   1. Un programma da seguire con «Avanti»: un ciclo con dec e jnz (somma 3 + 2 + 1), poi cmp e jg (un if);
      poi la verifica su un ciclo con cmp e jne, cliccando le righe -> stella a4-jmp
   Poi la prova sulla macchina vera con gcc -S -masm=intel su un for. */
(function (root) {
const LI = root.LI;
const R = LI.regBoxes, C = s => LI.esc(s);

/* ---- Il programma da seguire ---- */
const CODE = ['    mov rax,0', '    mov rcx,3', 'Giro:', '    add rax,rcx', '    dec rcx', '    jnz Giro', '    cmp rax,5', '    jg Grande', '    mov rbx,0', '    jmp Fine', 'Grande:', '    mov rbx,1', 'Fine:'].map(C);
const mem = (v, hi) => R([['rax', v.rax], ['rbx', v.rbx], ['rcx', v.rcx]], { hi, flags: v.fl, fhi: v.fhi, label: 'I registri rax, rbx, rcx e i flag' });
const steps = LI.codeTrace.record((s, v) => {
  v.fl = { ZF: 0, SF: 0, CF: 0, OF: 0 }; v.fhi = [];
  const mov = (ln, p, x, t) => { v[p] = R.write(v[p], p, x); v.fhi = []; s(ln, t, p); };
  const op = (ln, o, p, b, t) => {
    const r = R.alu(o, v[p], b, v.fl, 64);
    v.fhi = Object.keys(r.flags).filter(k => r.flags[k] !== v.fl[k]); v.fl = r.flags;
    if (o !== 'cmp') v[p] = r.res;
    s(ln, t, o === 'cmp' ? null : p);
  };
  const jump = (ln, t) => { v.fhi = []; s(ln, t); };
  mov(0, 'rax', 0, '<code>mov rax,0</code>: rax terrà la somma.');
  mov(1, 'rcx', 3, '<code>mov rcx,3</code>: rcx conta i giri che mancano.');
  s(2, '<code>Giro:</code> è un\'<b>etichetta</b>: non è un\'istruzione, è il nome di questo punto del codice. Serve per tornarci.');
  [3, 2, 1].forEach(n => {
    op(3, 'add', 'rax', n, `<code>add rax,rcx</code>: rax diventa ${Number(v.rax) + n}.`);
    op(4, 'dec', 'rcx', 1, n > 1 ? `<code>dec rcx</code>: rcx diventa ${n - 1}. Non è 0: ZF resta spento.` : '<code>dec rcx</code>: rcx diventa 0. Si accende <b>ZF</b>.');
    jump(5, n > 1 ? '<code>jnz Giro</code>: «salta a Giro se <b>non</b> è zero», cioè se ZF è spento. È spento: la CPU torna su, a Giro.'
      : '<code>jnz Giro</code>: ZF è acceso, quindi <b>non</b> salta. La CPU va alla riga sotto: il ciclo è finito. rax = 3 + 2 + 1 = 6.');
  });
  op(6, 'cmp', 'rax', 5, '<code>cmp rax,5</code> confronta: calcola rax − 5 = 1, butta via il risultato e tiene solo i flag. rax non cambia. Il risultato non è 0 e non è negativo: ZF e SF spenti.');
  jump(7, '<code>jg Grande</code>: «salta se è maggiore». Dopo il cmp, maggiore vuol dire: non zero, e non negativo. È così: salta a Grande. La riga 9 e la 10 vengono saltate.');
  mov(11, 'rbx', 1, '<code>mov rbx,1</code>: rbx = 1 vuol dire «la somma è grande». In C sarebbe <code>if (rax &gt; 5) rbx = 1; else rbx = 0;</code>.');
  s(12, '<code>Fine:</code> è l\'etichetta dove si ritrovano le due strade. Se la somma fosse stata piccola, la CPU avrebbe fatto <code>mov rbx,0</code> e poi <code>jmp Fine</code>, un salto che si fa sempre, per non eseguire anche <code>mov rbx,1</code>.');
});

/* ---- La verifica: un ciclo con cmp e jne ---- */
const PROG = ['    mov rcx,10', ['a', 'Conta:'], ['b', '    dec rcx'], ['c', '    cmp rcx,4'], ['d', '    jne Conta'], ['e', '    mov rax,rcx']];
const PARTS = { a: { name: 'riga 2' }, b: { name: 'riga 3' }, c: { name: 'riga 4' }, d: { name: 'riga 5' }, e: { name: 'riga 6' } };
const WHAT = { a: 'L\'etichetta <code>Conta</code>.', b: 'Toglie 1 da rcx.', c: 'Confronta rcx con 4.', d: 'Salta a Conta se il confronto dice «diverso».', e: 'Copia rcx in rax.' };
const CHECKS = [
 { q: 'Il ciclo continua finché rcx è diverso da 4. <b>Clicca la riga che decide se tornare indietro.</b>', a: ['d'],
   why: { a: 'Questa è la casella dove si torna, non chi decide di tornarci.', b: 'Questa cambia rcx: non salta.', c: 'Questa confronta e accende i flag, ma non salta: la decisione la prende la riga dopo, guardando i flag.', e: 'Questa viene dopo il ciclo.' },
   ex: 'Un altro esempio: il cartello «strada chiusa, torna indietro» ti fa tornare; la piazza dove torni è solo un posto.',
   ok: 'Giusto: <code>jne Conta</code> salta indietro se il confronto ha detto «diverso», cioè se ZF è spento.' },
 { q: '<b>Clicca la riga che non è un\'istruzione: è solo un segnalibro.</b>', a: ['a'],
   why: { b: 'dec è un\'istruzione: toglie 1.', c: 'cmp è un\'istruzione: confronta.', d: 'jne è un\'istruzione: salta.', e: 'mov è un\'istruzione: copia.' },
   ex: 'Un altro esempio: il titolo di un capitolo non si «fa»: ti dice solo dove comincia.',
   ok: 'Giusto: <code>Conta:</code>, con i due punti, è un\'etichetta: il nome di quel punto del codice.' },
 { q: '<code>cmp</code> non cambia rcx: cambia solo i flag. <b>Clicca la riga che cambia rcx a ogni giro.</b>', a: ['b'],
   why: { a: 'Un\'etichetta non cambia niente.', c: 'cmp calcola rcx − 4, ma butta via il risultato.', d: 'Un salto cambia la prossima riga da fare, non rcx.', e: 'Questa cambia rax, e una volta sola, dopo il ciclo.' },
   ex: 'Un altro esempio: guardare l\'orologio non cambia l\'ora; è il tempo che passa a cambiarla.',
   ok: 'Giusto: <code>dec rcx</code>. Da 10 scende a 9, 8, … finché arriva a 4.' },
 { q: 'Ultima: in C questo ciclo è <code>do { rcx--; } while (rcx != 4);</code> (<a href="?progetto=c-flusso#m4">Decisioni e cicli, Missione 4</a>). <b>Clicca la riga che fa il confronto <code>rcx != 4</code>.</b>', a: ['c'],
   why: { a: 'L\'etichetta è l\'inizio del do.', b: 'Questa è <code>rcx--</code>.', d: 'jne usa il risultato del confronto; il confronto vero è la riga prima.', e: 'Questa viene dopo il while.' },
   ex: 'Un altro esempio: l\'arbitro guarda se la palla è entrata (il confronto), poi fischia (il salto).',
   ok: 'Giusto: <code>cmp rcx,4</code> confronta; poi <code>jne</code> salta se sono diversi. In assembly un <code>while</code> è sempre un cmp più un salto.' }];

LI.traceMission('asm-base', {
  id: 'm4', num: 4, nav: 'Salti', title: 'Salti e cicli',
  desc: 'Le etichette nel codice, jmp, cmp, e i salti che guardano i flag: così si fanno gli if e i cicli in assembly.',
  goals: String.raw`
  <li>Cosa fa un <b>salto</b>: <code>jmp</code>, sempre; <code>jnz</code>, <code>je</code>, <code>jne</code>, <code>jg</code>, <code>jl</code>, solo se i flag dicono di sì.</li>
  <li>Cosa fa <code>cmp</code>: un confronto che cambia solo i flag.</li>
  <li>Come si scrivono un ciclo e un if in assembly.</li>`,
  intro: String.raw`<p>La CPU esegue le righe una dopo l'altra. Un <b>salto</b> le fa continuare da un'altra parte, da un'<b>etichetta</b> (<code>Giro:</code>).</p>
  <p><b>È come «torna alla casella 5» nel gioco dell'oca</b>: l'etichetta è la casella. <code>jmp</code> salta sempre. Gli altri salti guardano i flag (<a href="#m3">Missione 3</a>): <code>jz</code>/<code>je</code> se ZF è acceso (zero, uguale), <code>jnz</code>/<code>jne</code> se è spento; <code>jg</code> (maggiore) e <code>jl</code> (minore) dopo un confronto. <code>cmp a,b</code> confronta: calcola a − b, tiene i flag e butta via il risultato. Segui il programma con «Avanti».</p>`,
  game: { star: 'a4-jmp', title: 'Il gioco dell\'oca', howto: 'Premi «Avanti» fino alla fine. Guarda come la riga gialla torna su. Poi la verifica su un altro programma.' },
  trace: { code: CODE, runs: [{ label: 'Avvio', steps }], mem, out: false, memLabel: 'I registri e i flag' },
  check: {
    intro: '<p>Un altro ciclo. Clicca le righe con il bordo e leggi cosa fanno. Poi la verifica.</p>',
    svg: LI.codeTrace.pic(PROG, 'Il programma della verifica'), parts: PARTS, checks: CHECKS, what: WHAT,
    start: '<p style="margin:0">Comincia dalla riga 2.</p>',
    done: '<p><b>Sai leggere i salti e i cicli in assembly.</b> Sotto trovi la prova sulla macchina vera.</p>' },
  prova: {
    intro: String.raw`<p>Nella macchina del corso: guardi come gcc traduce un <code>for</code>.</p>`,
    steps: String.raw`<li>Scrivi un programma C con <code>int s = 0;</code> e un <code>for</code> con i da 0 a 2 che fa <code>s = s + i;</code>.</li>
    <li>Fai fare a gcc il file assembly, con la sintassi di questo percorso, e aprilo.</li>
    <li>Trova le etichette (cominciano con <code>.L</code>), il <code>cmp</code> e il salto che torna indietro. Con che numero confronta?</li>`,
    help: String.raw`<code>gcc -S -masm=intel ciclo.c</code>, poi apri <code>ciclo.s</code>. In fondo al ciclo c'è qualcosa come <code>cmp DWORD PTR [rbp-8], 2</code> e <code>jle .L3</code>: <code>jle</code> salta se è «minore o uguale». gcc ha trasformato <code>i &lt; 3</code> in <code>i &lt;= 2</code>, e ha messo il controllo in fondo: all'inizio c'è un <code>jmp</code> che va dritto al controllo.` },
  deep: String.raw`<h4>Dalla dispensa</h4>
   <blockquote>«CMP è in gran parte un'operazione di sottrazione in cui il risultato della sottrazione viene scartato e solo i flag vengono influenzati.»
    <cite>2cornot2c, Programmazione Assembly, <a href="https://github.com/TheBitPoets/2cornot2c/blob/main/ASM_PROGRAMMING.md#confronti-con-cmp">Confronti con CMP</a></cite></blockquote>
   <h4>Maggiore con o senza segno</h4>
   <p><code>jg</code> e <code>jl</code> confrontano numeri con segno (guardano SF e OF). Per i numeri senza segno ci sono <code>ja</code> (above, sopra) e <code>jb</code> (below, sotto), che guardano CF. Con FF e 01: con segno FF è −1, minore; senza segno è 255, maggiore.</p>
   <h4>Due nomi per lo stesso salto</h4>
   <p><code>je</code> e <code>jz</code> sono la stessa istruzione: dopo un cmp, «uguale» vuol dire «la differenza è zero». Lo stesso per <code>jne</code> e <code>jnz</code>. Si sceglie il nome che si legge meglio.</p>
   <h4>Per chi conosce i diagrammi di flusso</h4>
   <p>Ogni rombo di un diagramma di flusso diventa un cmp più un salto condizionato; ogni freccia che torna indietro è un salto verso un'etichetta più in alto. L'assembly è il diagramma di flusso scritto riga per riga.</p>`,
  remember: String.raw`
   <li>Un'<b>etichetta</b> (<code>Giro:</code>) è il nome di un punto del codice.</li>
   <li><code>jmp</code> salta sempre; <code>je</code>, <code>jne</code>, <code>jz</code>, <code>jnz</code>, <code>jg</code>, <code>jl</code> solo se i flag dicono di sì.</li>
   <li><code>cmp a,b</code> calcola a − b, tiene i flag e non cambia a.</li>
   <li>Un ciclo è: lavoro, poi un salto condizionato che torna all'etichetta.</li>`,
});
})(typeof window !== 'undefined' ? window : globalThis);
