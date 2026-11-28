/* Missione 2 di «Assembly»: mov con la memoria; l'etichetta è un indirizzo, le quadre leggono la memoria; byte e
   little endian (dispensa ASM_PROGRAMMING.md: Dati Immediati, Dati di Memoria ed Effective Addresses, Il dato e il suo
   indirizzo, La dimensione dei dati di memoria, Variabili per i dati inizializzati).
   Metafora dichiarata, una sola: l'etichetta è come il numero civico; le quadre vogliono dire «entra e prendi».
   1. Un programma da seguire con «Avanti» (Nome: db "lupo"; mov rsi,Nome; mov al,[Nome]; mov bl,[rsi+1];
      mov byte [rsi],'L'; mov eax,[Nome]); poi la verifica su Voto e Conta, cliccando le righe -> stella a2-mem
   Poi la prova sulla macchina vera con gcc -S -masm=intel. */
(function (root) {
const LI = root.LI;
const R = LI.regBoxes, C = s => LI.esc(s);

/* ---- Il programma da seguire ---- */
const CODE = ['section .data', 'Nome: db "lupo"', 'section .text', 'mov rsi,Nome', 'mov al,[Nome]', 'mov bl,[rsi+1]', "mov byte [rsi],'L'", 'mov eax,[Nome]'].map(C);
const BASE = 0x402000;
const cell = ch => `'${ch}' ${ch.charCodeAt(0).toString(16).toUpperCase()}`;
const mem = (v, hi) => R([['rsi', v.rsi], ['rax', v.rax], ['rbx', v.rbx]], { hi: hi && hi.startsWith('m') ? null : hi, label: 'I registri rsi, rax e rbx' })
  + `<p class="mzone">Memoria · sezione .data</p>` + LI.memBoxes(v.txt.split('').map((ch, i) => ({ a: '0x' + (BASE + i).toString(16).toUpperCase(), n: i ? `Nome+${i}` : 'Nome', v: cell(ch), hi: hi === 'm' + i })), 'La memoria: i 4 byte di Nome');
const steps = LI.codeTrace.record((s, v) => {
  const w = (ln, p, x, t) => { const { reg } = R.part(p); v[reg] = R.write(v[reg], p, x); s(ln, t, p); };
  v.txt = 'lupo';
  s(1, '<code>Nome: db "lupo"</code> mette 4 byte in memoria, nella sezione dei dati: i codici ASCII di l, u, p, o (<a href="?progetto=c-dati#m5">Dati e operatori, Missione 5</a>). <code>Nome</code> è un\'<b>etichetta</b>: il nome dell\'indirizzo del primo byte, 0x402000. Questa riga non si esegue: la prepara l\'assemblatore.');
  w(3, 'rsi', BASE, '<code>mov rsi,Nome</code> copia in rsi l\'<b>indirizzo</b>, 0x402000: non le lettere. Come <code>p = &amp;x</code> in C (<a href="?progetto=c-puntatori#m1">Puntatori, Missione 1</a>).');
  w(4, 'al', 0x6C, '<code>mov al,[Nome]</code>: le <b>parentesi quadre</b> vogliono dire «quello che c\'è in memoria a questo indirizzo». Va a 0x402000 e legge 1 byte, perché al è di 1 byte: 6C, la l.');
  w(5, 'bl', 0x75, '<code>mov bl,[rsi+1]</code>: l\'indirizzo può essere un calcolo. rsi + 1 = 0x402001: legge la u, 75.');
  v.txt = 'Lupo'; s(6, '<code>mov byte [rsi],\'L\'</code> <b>scrive</b> in memoria, all\'indirizzo in rsi: la l diventa L (4C). Qui NASM non sa quanti byte scrivere, perché un numero o una lettera possono stare in 1, 2, 4 o 8 byte: <code>byte</code> lo dice.', 'm0');
  w(7, 'eax', 0x6F70754C, '<code>mov eax,[Nome]</code> legge 4 byte, perché eax è di 4 byte. Ma guarda l\'ordine: in eax c\'è 6F 70 75 4C, cioè «opuL». La CPU x86 è <b>little endian</b>: il primo byte della memoria va nella parte bassa del registro, a destra, in al.');
});

/* ---- La verifica: Voto e Conta ---- */
const PROG = ['section .data', 'Voto: db 7', 'Conta: dq 0', 'section .text', ['a', 'mov rbx,Voto'], ['b', 'mov cl,[Voto]'], ['c', 'mov rdx,[Conta]'], ['d', 'mov byte [rbx],8'], ['e', 'mov [Conta],rdx'], ['f', 'mov rax,5']];
const PARTS = { a: { name: 'riga 5' }, b: { name: 'riga 6' }, c: { name: 'riga 7' }, d: { name: 'riga 8' }, e: { name: 'riga 9' }, f: { name: 'riga 10' } };
const WHAT = {
 a: 'Copia <code>Voto</code> in rbx.', b: 'Copia <code>[Voto]</code> in cl, un registro di 1 byte.', c: 'Copia <code>[Conta]</code> in rdx, un registro di 8 byte.',
 d: 'Scrive 8 con <code>byte</code>, all\'indirizzo che c\'è in rbx.', e: 'Copia rdx all\'indirizzo <code>Conta</code>.', f: 'Copia 5 in rax.' };
const CHECKS = [
 { q: '<b>Clicca la riga che mette in un registro un indirizzo, non un valore della memoria.</b>', a: ['a'],
   why: { b: 'Con le quadre, <code>[Voto]</code> è quello che c\'è in memoria: 7.', c: 'Con le quadre: legge gli 8 byte di Conta.', d: 'Questa scrive in memoria.', e: 'Questa scrive in memoria.', f: '5 è un numero scritto nell\'istruzione, non un indirizzo di una variabile.' },
   ex: 'Un altro esempio: «la biblioteca è in via Roma 3» è un indirizzo; il libro che prendi là dentro è il valore.',
   ok: 'Giusto: <code>mov rbx,Voto</code>, senza quadre, copia l\'indirizzo di Voto. Ora rbx è come un puntatore.' },
 { q: '<b>Clicca la riga che legge dalla memoria un byte solo.</b>', a: ['b'],
   why: { a: 'Questa non legge la memoria: copia l\'indirizzo.', c: 'rdx è di 8 byte: legge 8 byte.', d: 'Questa scrive, non legge.', e: 'Questa scrive, non legge.', f: 'Questa non tocca la memoria.' },
   ex: 'Un altro esempio: da una scatola di uova ne prendi una sola, perché hai una mano sola libera.',
   ok: 'Giusto: cl è di 1 byte, quindi <code>mov cl,[Voto]</code> legge 1 byte: 7.' },
 { q: '<b>Clicca la riga che cambia Voto, in memoria.</b>', a: ['d'],
   why: { a: 'Questa cambia rbx, non la memoria.', b: 'Questa legge Voto e cambia cl.', c: 'Questa legge Conta.', e: 'Questa scrive in memoria, ma in Conta.', f: 'Questa cambia rax.' },
   ex: 'Un altro esempio: per cambiare il voto sul registro, vai alla pagina giusta e scrivi lì; copiarlo sul quaderno non cambia il registro.',
   ok: 'Giusto: rbx contiene l\'indirizzo di Voto, quindi <code>mov byte [rbx],8</code> scrive 8 in Voto.' },
 { q: 'Ultima: <b>clicca la riga che mette in un registro un numero scritto dentro l\'istruzione</b>: niente indirizzi, niente memoria.', a: ['f'],
   why: { a: 'Questa copia un indirizzo, quello di Voto.', b: 'Questa legge la memoria.', c: 'Questa legge la memoria.', d: 'Qui c\'è un numero, 8, ma va in memoria, non in un registro.', e: 'Questa scrive in memoria.' },
   ex: 'Un altro esempio: scrivere 5 sul tuo foglio non ti fa andare allo scaffale.',
   ok: 'Giusto: in <code>mov rax,5</code> il 5 è un <b>dato immediato</b>, scritto dentro l\'istruzione: niente memoria.' }];

LI.traceMission('asm-base', {
  id: 'm2', num: 2, nav: 'Memoria', title: 'mov e la memoria',
  desc: 'Un\'etichetta è un indirizzo; le parentesi quadre leggono o scrivono la memoria. Quanti byte, e in che ordine.',
  goals: String.raw`
  <li>I tre tipi di operando: un numero (immediato), un registro, la memoria.</li>
  <li>La differenza tra <code>Nome</code> (l'indirizzo) e <code>[Nome]</code> (quello che c'è in memoria).</li>
  <li>Quanti byte legge o scrive <code>mov</code>, e perché in un registro i byte sembrano al contrario.</li>`,
  intro: String.raw`<p>In assembly un nome con i due punti, come <code>Nome:</code>, è un'<b>etichetta</b>: il nome di un indirizzo. <code>db</code> mette dei byte in memoria a quell'indirizzo.</p>
  <p><b>È come il numero civico</b>: <code>mov rsi,Nome</code> copia il numero civico; <code>mov al,[Nome]</code> vuol dire «entra e prendi quello che c'è». Le parentesi quadre fanno quello che fa <code>*</code> in C. Segui il programma con «Avanti».</p>`,
  game: { star: 'a2-mem', title: 'Il numero civico', howto: 'Premi «Avanti» fino alla fine. Poi la verifica su un altro programma.' },
  trace: { code: CODE, runs: [{ label: 'Avvio', steps }], mem, out: false, wide: true, memLabel: 'Registri e memoria' },
  check: {
    intro: '<p>Un altro programma, con due dati in memoria: <code>Voto</code> (1 byte) e <code>Conta</code> (8 byte, <code>dq</code>). Clicca le righe con il bordo e leggi cosa fanno. Poi la verifica.</p>',
    svg: LI.codeTrace.pic(PROG, 'Il programma della verifica'), parts: PARTS, checks: CHECKS, what: WHAT,
    start: '<p style="margin:0">Comincia dalla riga 5.</p>',
    done: '<p><b>Sai leggere e scrivere la memoria in assembly.</b> Sotto trovi la prova sulla macchina vera.</p>' },
  prova: {
    intro: String.raw`<p>Nella macchina del corso: guardi l'assembly che gcc fa da un tuo programma C.</p>`,
    steps: String.raw`<li>Scrivi un programma C piccolo: in main una variabile <code>int x</code> che vale 5, poi <code>x = x + 2;</code>.</li>
    <li>Fai fare a gcc il file assembly, con la sintassi di questo percorso, e aprilo.</li>
    <li>Trova la riga che scrive 5 in memoria. Cosa c'è tra le quadre? Perché non c'è un nome come <code>x</code>?</li>`,
    help: String.raw`Il comando è <code>gcc -S -masm=intel prova.c</code>: crea <code>prova.s</code> (<code>-S</code> si ferma dopo il compilatore, <a href="?progetto=c-base#m1">C-Quest, Missione 1</a>; <code>-masm=intel</code> sceglie la sintassi di NASM, a destinazione a sinistra). Cerca <code>mov DWORD PTR [rbp-4], 5</code>: <code>DWORD PTR</code> è il <code>dword</code> di NASM, 4 byte, perché un int è di 4 byte. <code>[rbp-4]</code> è un indirizzo sullo stack: x è una variabile locale, e nel programma finito le variabili non hanno più un nome, solo un indirizzo.` },
  deep: String.raw`<h4>Dalla dispensa</h4>
   <blockquote>«Quella istruzione MOV copia effettivamente l'indirizzo di EatMsg, non ciò che è memorizzato in EatMsg.»
    <cite>2cornot2c, Programmazione Assembly, <a href="https://github.com/TheBitPoets/2cornot2c/blob/main/ASM_PROGRAMMING.md#il-dato-e-il-suo-indirizzo">Il dato e il suo indirizzo</a></cite></blockquote>
   <h4>Cosa può stare tra le quadre</h4>
   <p>Un registro, un'etichetta, e dei calcoli semplici: <code>[rbx+16]</code>, <code>[rbx+rcx]</code>, <code>[rbx+rcx+11]</code>. Non tre registri insieme: <code>[rbx+rcx+rdx]</code> NASM lo rifiuta. E mai memoria con memoria: <code>mov [a],[b]</code> non esiste, si passa da un registro.</p>
   <h4>NASM non ricorda i tipi</h4>
   <p>In C <code>int x</code> dice per sempre che x è di 4 byte. In NASM un'etichetta è solo un indirizzo: la grandezza la decide il registro (<code>al</code> 1 byte, <code>eax</code> 4) o la parola <code>byte</code>, <code>word</code>, <code>dword</code>, <code>qword</code>.</p>
   <h4>Per chi conosce i vettori in matematica</h4>
   <p>La memoria è un vettore enorme di byte, M[0], M[1], …; un'etichetta è un indice. <code>[Nome+1]</code> è M[Nome + 1]. Little endian vuol dire che un numero di 4 byte si legge da M[i] (le unità) a M[i+3] (la parte più alta), come scrivere le cifre a partire dalle unità.</p>`,
  remember: String.raw`
   <li>Un'etichetta (<code>Nome:</code>) è un <b>indirizzo</b>. <code>mov rsi,Nome</code> copia l'indirizzo.</li>
   <li>Le quadre leggono o scrivono la memoria: <code>mov al,[Nome]</code>, <code>mov byte [rsi],'L'</code>.</li>
   <li>Quanti byte: li decide il registro, o <code>byte</code>, <code>word</code>, <code>dword</code>, <code>qword</code>.</li>
   <li>Little endian: il primo byte della memoria va nella parte bassa del registro.</li>`,
});
})(typeof window !== 'undefined' ? window : globalThis);
