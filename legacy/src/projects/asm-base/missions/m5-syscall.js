/* Missione 5 di «Assembly»: il primo programma completo, sezioni, _start, db, equ, e le syscall write ed exit
   (dispensa ASM_PROGRAMMING.md: Il primo programma assembly (eatsyscall.asm), Esaminiamo EATSYSCALL.ASM, Sezione .data,
   .bss, .text, Labels, Variabili Stringa, Derivare la lunghezza della stringa con EQU e $, Syscall del kernel, Lo schema
   dei parametri del registro ABI, Terminare un programma via SYSCALL).
   Metafora dichiarata, una sola: syscall è come telefonare alla reception di un albergo: prima prepari la richiesta
   (rax = cosa vuoi, gli altri registri = i dettagli), poi chiami.
   1. Un programma da seguire con «Avanti», simile a eatsyscall.asm («Ciao!»); poi la verifica su un programma che
      scrive «Fine» ed esce con 3, cliccando le righe -> stella a5-sys
   Poi la prova sulla macchina vera con NASM, se c'è (nella macchina del corso non è installato). */
(function (root) {
const LI = root.LI;
const R = LI.regBoxes, C = s => LI.esc(s);

/* ---- Il programma da seguire ---- */
const CODE = ['section .data', 'Saluto: db "Ciao!",10', 'Lungo:  equ $-Saluto', 'section .text', 'global _start', '_start:', '    mov rax,1', '    mov rdi,1', '    mov rsi,Saluto', '    mov rdx,Lungo', '    syscall', '    mov rax,60', '    mov rdi,0', '    syscall'].map(C);
const BASE = 0x402000, TXT = 'Ciao!\n';
const DATA = TXT.split('').map((ch, i) => ({ a: '0x' + (BASE + i).toString(16).toUpperCase(), n: i ? `Saluto+${i}` : 'Saluto', v: ch === '\n' ? '10 (a capo)' : `'${ch}'` }));
const mem = (v, hi) => R([['rax', v.rax], ['rdi', v.rdi], ['rsi', v.rsi], ['rdx', v.rdx]], { hi, label: 'I registri rax, rdi, rsi, rdx' })
  + `<p class="mzone">Memoria · sezione .data</p>` + LI.memBoxes(DATA, 'La memoria: i 6 byte di Saluto');
const steps = LI.codeTrace.record((s, v, print) => {
  const w = (ln, p, x, t) => { v[p] = R.write(v[p], p, x); s(ln, t, p); };
  s(1, '<code>Saluto: db "Ciao!",10</code>: 6 byte nella sezione <code>.data</code>, i dati con un valore. Il 10 è il codice ASCII dell\'«a capo» (<a href="?progetto=c-dati#m5">Dati e operatori, Missione 5</a>): senza, il terminale non andrebbe a capo.');
  s(2, '<code>Lungo: equ $-Saluto</code> calcola un numero quando NASM assembla, e gli dà un nome. <code>$</code> vuol dire «qui»: l\'indirizzo subito dopo l\'ultimo byte, 0x402006. Meno l\'indirizzo di Saluto fa 6, la lunghezza. Non occupa memoria.');
  s(3, '<code>section .text</code>: da qui ci sono le istruzioni. (C\'è anche <code>.bss</code>, per i dati senza un valore all\'inizio: qui non serve.)');
  s(5, '<code>_start:</code> è l\'etichetta da dove parte il programma. <code>global _start</code>, la riga sopra, la fa vedere al linker, come una funzione senza static (<a href="?progetto=c-moduli#m2">Programmi in più file, Missione 2</a>).');
  w(6, 'rax', 1, '<code>mov rax,1</code>: in rax va il <b>numero del servizio</b> che chiedi a Linux. 1 vuol dire «scrivi» (sys_write).');
  w(7, 'rdi', 1, '<code>mov rdi,1</code>: dove scrivere. 1 è lo schermo, cioè il terminale (si chiama stdout).');
  w(8, 'rsi', BASE, '<code>mov rsi,Saluto</code>: l\'<b>indirizzo</b> di quello che va scritto, senza quadre (<a href="#m2">Missione 2</a>).');
  w(9, 'rdx', 6, '<code>mov rdx,Lungo</code>: quanti byte scrivere, 6.');
  print(TXT); v.rax = 6n;
  s(10, '<code>syscall</code>: adesso Linux legge i registri e fa il lavoro. Sul terminale compare <code>Ciao!</code>. In rax Linux mette la risposta: 6, i byte scritti.', 'rax');
  w(11, 'rax', 60, '<code>mov rax,60</code>: il servizio 60 è «esci» (sys_exit). Senza, la CPU andrebbe avanti a eseguire quello che c\'è dopo in memoria, e il programma si fermerebbe con un errore.');
  w(12, 'rdi', 0, '<code>mov rdi,0</code>: il codice di uscita. 0 vuol dire «tutto bene», come <code>return 0;</code> in main.');
  s(13, '<code>syscall</code>: Linux chiude il programma. Il terminale torna libero.');
});

/* ---- La verifica: scrive «Fine» ed esce con 3 ---- */
const PROG = ['section .data', ['a', 'Testo: db "Fine",10'], ['b', 'Lun:   equ $-Testo'], 'section .text', 'global _start', ['c', '_start:'], '    mov rax,1', '    mov rdi,1',
  ['d', '    mov rsi,Testo'], ['e', '    mov rdx,Lun'], '    syscall', ['f', '    mov rax,60'], ['g', '    mov rdi,3'], '    syscall'];
const PARTS = { a: { name: 'riga 2' }, b: { name: 'riga 3' }, c: { name: 'riga 6' }, d: { name: 'riga 9' }, e: { name: 'riga 10' }, f: { name: 'riga 12' }, g: { name: 'riga 13' } };
const WHAT = {
 a: 'I byte di <code>Testo</code>: F, i, n, e, e l\'a capo.', b: 'Il numero <code>Lun</code>, calcolato con <code>$</code>.', c: 'L\'etichetta <code>_start</code>.',
 d: 'Copia <code>Testo</code> in rsi.', e: 'Copia <code>Lun</code> in rdx.', f: 'Copia 60 in rax.', g: 'Copia 3 in rdi.' };
const CHECKS = [
 { q: '<b>Clicca la riga che dice a Linux quanti byte scrivere.</b>', a: ['e'],
   why: { a: 'Qui ci sono i byte, ma Linux li conta solo se qualcuno gli dice quanti sono.', b: 'Questa calcola il numero, ma non lo mette in un registro: Linux guarda i registri.', c: 'Questa è l\'etichetta da dove si parte.', d: 'rsi è l\'indirizzo, non quanti byte.', f: 'Questa prepara l\'uscita.', g: 'Questo è il codice di uscita.' },
   ex: 'Un altro esempio: al bar dici «tre caffè»: il bar ha i caffè, ma il numero glielo devi dire tu, nell\'ordine.',
   ok: 'Giusto: <code>mov rdx,Lun</code>. Per sys_write, rdx è quanti byte.' },
 { q: '<b>Clicca la riga che dà a Linux l\'indirizzo del testo.</b>', a: ['d'],
   why: { a: 'Qui il testo nasce; Linux non legge le righe del programma, legge i registri.', b: 'Questa è la lunghezza.', c: 'Questa è l\'etichetta del codice, non del testo.', e: 'Questa è la lunghezza.', f: 'Questa prepara l\'uscita.', g: 'Questo è il codice di uscita.' },
   ex: 'Un altro esempio: per farti portare un pacco, al corriere dai l\'indirizzo, non la casa.',
   ok: 'Giusto: <code>mov rsi,Testo</code>, senza quadre: l\'indirizzo del primo byte.' },
 { q: 'Dopo il programma, <code>echo $?</code> (scrive il codice di uscita dell\'ultimo programma) scrive 3. <b>Clicca la riga che lo decide.</b>', a: ['g'],
   why: { a: 'Questi sono i byte del testo.', b: 'Questa è la lunghezza del testo, 5.', c: 'Questa è l\'etichetta di partenza.', d: 'Questa è per sys_write.', e: 'Questa è per sys_write.', f: '60 dice «esci», non con che codice.' },
   ex: 'Un altro esempio: quando esci da scuola il bidello segna l\'ora; ma il voto che porti a casa è un\'altra cosa, scritta da un\'altra parte.',
   ok: 'Giusto: per sys_exit, rdi è il codice di uscita: 3.' },
 { q: 'Ultima: <b>clicca la riga che calcola 5</b>, la lunghezza di «Fine» più l\'a capo.', a: ['b'],
   why: { a: 'Questa mette i 5 byte, ma non li conta.', c: 'Questa è un\'etichetta.', d: 'Questa copia un indirizzo.', e: 'Questa usa il 5, già calcolato.', f: 'Questa copia 60.', g: 'Questa copia 3.' },
   ex: 'Un altro esempio: la fila del cinema va dal cartello «inizio» a dove sei adesso: la lunghezza è la differenza tra i due posti.',
   ok: 'Giusto: <code>$-Testo</code> è l\'indirizzo dopo l\'ultimo byte meno l\'indirizzo del primo: 5. NASM lo calcola una volta, quando assembla.' }];

LI.traceMission('asm-base', {
  id: 'm5', num: 5, nav: 'Primo programma', title: 'Il primo programma',
  desc: 'Un programma assembly completo: le sezioni, _start, i dati con db ed equ, e due syscall per scrivere sul terminale e uscire.',
  goals: String.raw`
  <li>Com'è fatto un programma assembly completo: <code>.data</code>, <code>.text</code>, <code>_start</code>.</li>
  <li>Come si chiede un servizio a Linux con <code>syscall</code>: il numero in rax, i dettagli negli altri registri.</li>
  <li>Le due syscall del programma: scrivere (1) e uscire (60).</li>`,
  intro: String.raw`<p>Un programma assembly per Linux non ha <code>printf</code>: per scrivere sul terminale chiede a Linux, con l'istruzione <code>syscall</code>.</p>
  <p><b>È come telefonare alla reception di un albergo</b>: prima prepari la richiesta, poi chiami. In <code>rax</code> metti il numero del servizio; in <code>rdi</code>, <code>rsi</code>, <code>rdx</code> i dettagli, in quest'ordine. Il programma è simile al primo programma della dispensa, <code>eatsyscall.asm</code>. Segui il programma con «Avanti».</p>`,
  game: { star: 'a5-sys', title: 'La telefonata a Linux', howto: 'Premi «Avanti» fino alla fine. Poi la verifica su un altro programma.' },
  trace: { code: CODE, runs: [{ label: 'Avvio', steps }], mem, wide: true, memLabel: 'Registri e memoria', outLabel: 'Il terminale:' },
  check: {
    intro: '<p>Un altro programma: scrive «Fine» ed esce con il codice 3. Clicca le righe con il bordo e leggi cosa fanno. Poi la verifica.</p>',
    svg: LI.codeTrace.pic(PROG, 'Il programma della verifica'), parts: PARTS, checks: CHECKS, what: WHAT,
    start: '<p style="margin:0">Comincia dalla riga 2.</p>',
    done: '<p><b>Sai leggere un programma assembly completo.</b> Sotto trovi la prova sulla macchina vera. Hai finito il percorso, e l\'area del C.</p>' },
  prova: {
    intro: String.raw`<p>Per assemblare serve <b>NASM</b>, l'assemblatore della dispensa. Nella macchina del corso di solito non c'è: prima controlla.</p>`,
    steps: String.raw`<li>Controlla se NASM c'è: ogni programma ha un'opzione che scrive la sua versione.</li>
    <li>Se c'è: scrivi il programma della missione con un altro saluto, assemblalo, fai il programma con il linker e avvialo.</li>
    <li>Cambia il codice di uscita, rifai tutto, e leggilo dal terminale.</li>`,
    more: String.raw`<p>Se NASM non c'è, puoi comunque leggere il programma vero della dispensa, <code>eatsyscall.asm</code>, e trovare le stesse righe di questa missione.</p>`,
    help: String.raw`<code>nasm -v</code>. Se scrive «command not found», NASM non c'è: chiedi al docente, si installa con <code>sudo apt install nasm</code>. Poi: <code>nasm -f elf64 -g ciao.asm</code> (crea <code>ciao.o</code>), <code>ld -o ciao ciao.o</code> (il linker, <a href="?progetto=c-base#m4">C-Quest, Missione 4</a>), <code>./ciao</code>. Il codice di uscita si legge con <code>echo $?</code>, subito dopo. Se ld scrive «cannot find entry symbol _start», manca <code>global _start</code>. Se il testo esce tagliato, controlla la riga con equ.` },
  deep: String.raw`<h4>Dalla dispensa</h4>
   <blockquote>«In poche parole, questo codice colloca determinati valori in determinati registri e poi esegue l'istruzione SYSCALL.»
    <cite>2cornot2c, Programmazione Assembly, <a href="https://github.com/TheBitPoets/2cornot2c/blob/main/ASM_PROGRAMMING.md#lo-schema-dei-parametri-del-registro-abi">Lo schema dei parametri del registro ABI</a></cite></blockquote>
   <h4>L'ordine dei registri</h4>
   <p>Le regole su quale registro porta cosa si chiamano <b>ABI</b>. Per le syscall di Linux: il numero in rax; i dettagli in rdi, rsi, rdx, r10, r8, r9, in quest'ordine; la risposta torna in rax. Attenzione: una syscall cambia anche rcx e r11, quindi non tenerci niente di importante.</p>
   <h4>E printf?</h4>
   <p><code>printf</code> della libreria C prepara il testo e alla fine chiede a Linux con la stessa syscall, write. Il tuo programma C fa una telefonata così ogni volta che scrive sul terminale.</p>
   <h4>Per chi conosce i protocolli di comunicazione</h4>
   <p>Una syscall è come un pacchetto con i campi in posizioni fisse: il campo «tipo» (rax) dice come leggere gli altri. Lo stesso registro, rdi, vuol dire «dove scrivere» per write e «codice di uscita» per exit.</p>`,
  remember: String.raw`
   <li>Un programma assembly ha <code>.data</code> (i dati), <code>.text</code> (le istruzioni) e parte da <code>_start</code>.</li>
   <li><code>syscall</code> chiede un servizio a Linux: il numero in <b>rax</b>, i dettagli in <b>rdi</b>, <b>rsi</b>, <b>rdx</b>.</li>
   <li>Scrivere: rax = 1, rdi = 1, rsi = l'indirizzo, rdx = quanti byte. Uscire: rax = 60, rdi = il codice.</li>
   <li><code>equ $-Nome</code> calcola una lunghezza quando NASM assembla.</li>`,
});
})(typeof window !== 'undefined' ? window : globalThis);
