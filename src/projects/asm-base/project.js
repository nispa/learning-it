/* Progetto «Assembly»: l'ultimo percorso dell'area C, dalla dispensa 2cornot2c, ASM_PROGRAMMING.md (I Registri, Le
   istruzioni e i loro operandi, Il registro RFLAGS, INC e DEC, Flag test e branch, CMP, Esaminiamo EATSYSCALL.ASM,
   Syscall del kernel). Assembly x86-64 per Linux, con la sintassi di NASM.
   Nella macchina del corso NASM non c'è (ci sono gcc e gdb): le prove sulla macchina vera usano gcc -S -masm=intel
   e GDB; la Missione 5 dice come provare NASM, se il docente lo installa. Vedi docs/note-dispensa.md.
   Le missioni sono dati per LI.traceMission; i registri si disegnano con LI.regBoxes.
   storageKey e id delle missioni non cambiano mai: sono le chiavi dei progressi salvati. */
(function (root) {
const LI = root.LI;
LI.project({
  id: 'asm-base',
  title: 'Assembly',
  storageKey: 'learning-it-asm-base-v1',
  uses: ['c-moduli', 'c-strutture', 'c-memoria', 'c-puntatori', 'c-flusso', 'c-dati', 'c-base', 'ambiente'], // il glossario mostra anche le parole dei percorsi prima
  desc: 'Il linguaggio più vicino alla CPU: i registri, mov e la memoria, i flag, i salti, e un programma che scrive da solo sul terminale.',
  home: String.raw`
 <h1>Assembly</h1>
 <p class="lead">Il compilatore trasforma il tuo C in <b>assembly</b> (<a href="?progetto=c-base#m1">C-Quest, Missione 1</a>): istruzioni brevi, una per riga, che la CPU sa fare. Qui le leggi e le segui una alla volta: dove la CPU tiene i numeri (i <b>registri</b>), come legge e scrive la memoria, come decide e come ripete.</p>
 <div class="card"><h3 style="margin-top:0">Com'è fatta una missione</h3>
  <ol><li>Un <b>programma assembly da seguire</b> con «Avanti»: la riga che la CPU sta eseguendo, i registri byte per byte, e i flag.</li>
   <li>La <b>verifica</b>, su un programma diverso: rispondi cliccando.</li>
   <li><b>Prova sulla macchina vera</b>, senza i comandi scritti: con <code>gcc</code> e GDB guardi l'assembly dei tuoi programmi C.</li>
   <li>In fondo, chiusi: <b>Approfondimenti</b>, e il riquadro giallo <b>Ricorda</b>.</li></ol></div>
 <div class="card"><h3 style="margin-top:0">Come funzionano le prove</h3>
  <ul><li>Non c'è un tempo limite. Se sbagli, leggi perché e riprova.</li><li>Al secondo errore la risposta giusta si illumina: la fai tu.</li><li>Quando una prova è completa, ottieni una <b style="color:#c99a00">★</b>.</li></ul></div>
 <div class="card" style="border:2px solid var(--star)"><p style="margin:0">Questo percorso viene dopo <a href="?progetto=c-moduli#home">Programmi in più file</a>. Usa l'esadecimale e il complemento a due (<a href="?progetto=c-dati#home">Dati e operatori</a>), gli indirizzi (<a href="?progetto=c-puntatori#home">Puntatori</a>) e GDB (<a href="?progetto=c-moduli#m4">Programmi in più file, Missione 4</a>). Se una parola non la conosci, cercala nel <a href="#glossario">Glossario</a>.</p></div>
`,
  footer: String.raw`Contenuti tratti e semplificati dalla dispensa <a href="https://github.com/TheBitPoets/2cornot2c">2cornot2c</a> (Programmazione Assembly). Gli indirizzi dei disegni sono piccoli e inventati, per leggerli bene.`,
  // [parola, spiegazione HTML, id della missione dove compare]
  glossary: [
 ['Registro','Una scatola di memoria <b>dentro la CPU</b>: velocissima, ma ce ne sono poche. Nella CPU x86-64 ci sono 16 registri per i dati, di 64 bit (8 byte): <code>rax</code>, <code>rbx</code>, <code>rcx</code>, <code>rdx</code>, <code>rsi</code>, <code>rdi</code>, <code>rbp</code>, <code>rsp</code>, e da <code>r8</code> a <code>r15</code>.','m1'],
 ['Parti di un registro (eax, ax, ah, al)','Nomi per un pezzo di un registro: in <code>rax</code>, <code>eax</code> sono i 4 byte a destra, <code>ax</code> i 2 byte a destra, <code>al</code> l\'ultimo byte, <code>ah</code> il byte prima. Non sono altri registri: sono pezzi dello stesso.','m1'],
 ['mov','Copia un valore: <code>mov destinazione,sorgente</code>. La destinazione è a <b>sinistra</b>. La sorgente non cambia.','m1'],
 ['Suffisso h','In NASM <code>0A1B2h</code> è un numero esadecimale: la <code>h</code> finale lo dice. Lo 0 davanti serve quando il numero comincerebbe con una lettera.','m1'],
 ['Etichetta (label)','Un nome per un indirizzo: <code>Nome: db "lupo"</code> dà un nome al primo byte; <code>Giro:</code> dà un nome a un punto del codice. Si scrive con i due punti dove nasce, senza dove si usa.','m2'],
 ['Parentesi quadre [ ]','<code>[Nome]</code> vuol dire «quello che c\'è in memoria a quell\'indirizzo». Senza parentesi, <code>Nome</code> è l\'indirizzo. È come <code>*</code> in C.','m2'],
 ['Dato immediato','Un numero scritto dentro l\'istruzione: in <code>mov rax,5</code>, il 5.','m2'],
 ['db, dw, dd, dq','Definiscono dati in memoria: 1 byte (db), 2 (dw), 4 (dd), 8 (dq). Con db si scrivono anche le stringhe: <code>db "ciao",10</code>.','m2'],
 ['byte, word, dword, qword','Dicono a NASM quanti byte scrivere in memoria quando non lo può capire da solo: 1, 2, 4, 8. Es. <code>mov byte [rsi],\'L\'</code>.','m2'],
 ['Little endian','Il modo in cui la CPU x86 mette in memoria un numero di più byte: il byte meno significativo (quello a destra) all\'indirizzo più basso.','m2'],
 ['Flag','Un bit del registro dei flag (RFLAGS) che la CPU accende o spegne da sola dopo un calcolo. I più usati: ZF, SF, CF, OF.','m3'],
 ['ZF, SF, CF, OF','<b>ZF</b> (zero): il risultato è 0. <b>SF</b> (segno): il bit più a sinistra del risultato è 1, cioè è negativo se è con segno. <b>CF</b> (carry, riporto): il calcolo senza segno non ci sta. <b>OF</b> (overflow): il calcolo con segno non ci sta.','m3'],
 ['inc, dec, add, sub','Aumenta di 1, diminuisce di 1, somma, sottrae: il risultato va nella destinazione, a sinistra. Cambiano i flag; inc e dec non cambiano CF.','m3'],
 ['jmp','Salto: la CPU continua dall\'etichetta scritta dopo <code>jmp</code>, sempre.','m4'],
 ['cmp','Confronta due valori: fa la sottrazione, butta via il risultato e tiene solo i flag. Dopo <code>cmp</code> c\'è un salto condizionato.','m4'],
 ['Salto condizionato','Salta solo se i flag dicono di sì: <code>je</code>/<code>jz</code> (uguale, zero), <code>jne</code>/<code>jnz</code> (diverso), <code>jg</code> (maggiore), <code>jl</code> (minore). Se no, la CPU va alla riga sotto.','m4'],
 ['Sezione (.data, .bss, .text)','Le parti di un programma assembly: <code>.data</code> i dati con un valore, <code>.bss</code> lo spazio per dati senza valore, <code>.text</code> le istruzioni.','m5'],
 ['_start','L\'etichetta da dove parte un programma assembly per Linux. Con <code>global _start</code> la vede anche il linker.','m5'],
 ['equ','Dà un nome a un numero, calcolato quando si assembla: <code>Lungo: equ $-Saluto</code>. Non occupa memoria.','m5'],
 ['syscall','L\'istruzione che chiede un servizio a Linux: in <code>rax</code> il numero del servizio (1 scrivi, 60 esci), negli altri registri i dettagli.','m5'],
 ['NASM','L\'assemblatore della dispensa: trasforma un file <code>.asm</code> in un file oggetto <code>.o</code>. Poi <code>ld</code>, il linker, fa il programma.','m5']],
});
})(typeof window !== 'undefined' ? window : globalThis);
