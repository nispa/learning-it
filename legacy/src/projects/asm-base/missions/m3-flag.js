/* Missione 3 di «Assembly»: i flag ZF, SF, CF, OF con inc, dec, add, sub (dispensa ASM_PROGRAMMING.md: Il registro
   RFLAGS, Aggiungere e sottrarre 1 con INC e DEC, Come i flag cambiano l'esecuzione del programma).
   Metafora dichiarata, una sola: i flag sono come le spie del cruscotto: si accendono da sole dopo ogni calcolo.
   1. Un programma da seguire con «Avanti» su al: dec, sub fino a 0, dec sotto lo 0, add con riporto, inc da 127;
      poi la verifica su bl, cl, dl, cliccando le righe -> stella a3-flag
   Poi la prova sulla macchina vera con GDB (display $eflags). */
(function (root) {
const LI = root.LI;
const R = LI.regBoxes, C = s => LI.esc(s);

/* ---- Il programma da seguire ---- */
const CODE = ['mov al,3', 'dec al', 'sub al,2', 'dec al', 'add al,1', 'mov al,127', 'inc al'].map(C);
const mem = (v, hi) => R([['rax', v.rax]], { hi, flags: v.fl, fhi: v.fhi, label: 'Il registro rax e i flag' });
const steps = LI.codeTrace.record((s, v) => {
  v.rax = 0n; v.fl = { ZF: 0, SF: 0, CF: 0, OF: 0 }; v.fhi = [];
  const mov = (ln, x, t) => { v.rax = R.write(v.rax, 'al', x); v.fhi = []; s(ln, t, 'al'); };
  const op = (ln, o, b, t) => {
    const r = R.alu(o, R.read(v.rax, 'al'), b, v.fl);
    v.fhi = Object.keys(r.flags).filter(k => r.flags[k] !== v.fl[k]); v.fl = r.flags; v.rax = R.write(v.rax, 'al', r.res); s(ln, t, 'al');
  };
  s(-1, 'rax vale 0 e i flag sono tutti spenti (0). Guarda i flag sotto il registro: <b>ZF</b> zero, <b>SF</b> segno, <b>CF</b> riporto, <b>OF</b> overflow.');
  mov(0, 3, '<code>mov al,3</code>: al vale 3. <code>mov</code> non tocca mai i flag.');
  op(1, 'dec', 1, '<code>dec al</code> toglie 1: al vale 2. Il risultato non è 0, non è negativo: i flag restano spenti.');
  op(2, 'sub', 2, '<code>sub al,2</code>: 2 − 2 = 0. Il risultato è zero: si accende <b>ZF</b>.');
  op(3, 'dec', 1, '<code>dec al</code>: 0 − 1. In un byte diventa FF: con segno è −1 (<a href="?progetto=c-dati#m2">Dati e operatori, Missione 2</a>). Il bit più a sinistra è 1: si accende <b>SF</b>, il segno. ZF si spegne. Attenzione: <code>dec</code> e <code>inc</code> non cambiano mai CF.');
  op(4, 'add', 1, '<code>add al,1</code>: FF + 1 = 100, ma in un byte ci stanno solo le ultime due cifre: 00. Il 1 in più è il <b>riporto</b> (<a href="?progetto=c-dati#m2">Dati e operatori, Missione 2</a>): si accende <b>CF</b>. Il risultato è 0: si accende di nuovo ZF.');
  mov(5, 127, '<code>mov al,127</code>: 7F, il numero con segno più grande in un byte. I flag non cambiano: mov non li tocca.');
  op(6, 'inc', 1, '<code>inc al</code>: 127 + 1 = 128, cioè 80. Senza segno va bene; con segno 80 è −128: il calcolo con segno <b>non ci sta</b>, e si accende <b>OF</b>, l\'overflow. CF resta acceso da prima: inc non lo tocca.');
});

/* ---- La verifica: bl, cl, dl ---- */
const PROG = [['a', 'mov bl,200'], ['b', 'add bl,100'], ['c', 'mov cl,5'], ['d', 'sub cl,5'], ['e', 'mov dl,0'], ['f', 'dec dl']];
const PARTS = { a: { name: 'riga 1' }, b: { name: 'riga 2' }, c: { name: 'riga 3' }, d: { name: 'riga 4' }, e: { name: 'riga 5' }, f: { name: 'riga 6' } };
const WHAT = { a: 'Mette 200 in bl.', b: 'Somma 100 a bl.', c: 'Mette 5 in cl.', d: 'Toglie 5 da cl.', e: 'Mette 0 in dl.', f: 'Toglie 1 da dl.' };
const CHECKS = [
 { q: 'I flag partono tutti spenti. <b>Clicca la riga dopo la quale si accende ZF.</b>', a: ['d'],
   why: { a: 'mov non cambia i flag.', b: '200 + 100 non fa 0 in un byte: fa 44 (300 − 256).', c: 'mov non cambia i flag.', e: 'Scrive 0, ma con mov: i flag non cambiano. ZF era già acceso da prima.', f: '0 − 1 fa FF, non 0: ZF si spegne.' },
   ex: 'Un altro esempio: la spia della benzina si accende quando il serbatoio arriva a zero mentre guidi, non quando guardi il libretto dell\'auto.',
   ok: 'Giusto: <code>sub cl,5</code> fa 5 − 5 = 0, e ZF si accende.' },
 { q: '<b>Clicca la riga dopo la quale si accende CF, il riporto.</b>', a: ['b'],
   why: { a: 'mov non cambia i flag.', c: 'mov non cambia i flag.', d: '5 − 5 si fa senza prestito: CF resta spento.', e: 'mov non cambia i flag.', f: 'dec non cambia mai CF, anche se va sotto lo 0.' },
   ex: 'Un altro esempio: il contachilometri a 5 cifre passa da 99.999 a 00.000: il chilometro in più non ci sta, è il riporto.',
   ok: 'Giusto: 200 + 100 = 300, che in un byte non ci sta (il massimo è 255): resta 44, e CF si accende.' },
 { q: '<b>Clicca la riga dopo la quale si accende SF, il segno.</b>', a: ['f'],
   why: { a: 'mov non cambia i flag.', b: 'Il risultato è 44, cioè 2C: il bit più a sinistra è 0.', c: 'mov non cambia i flag.', d: 'Il risultato è 0, non negativo.', e: 'mov non cambia i flag.' },
   ex: 'Un altro esempio: il termometro scende da 0 a −1: compare il segno meno.',
   ok: 'Giusto: <code>dec dl</code> fa 0 − 1 = FF, cioè −1 con segno: il bit più a sinistra è 1, e SF si accende.' },
 { q: 'Ultima: <b>clicca la riga che mette 0 in un registro, ma non tocca i flag.</b>', a: ['e'],
   why: { a: 'Questa mette 200.', b: 'add cambia i flag.', c: 'Questa mette 5.', d: 'Anche questa fa 0, ma sub cambia i flag: accende ZF.', f: 'dec cambia i flag, e non fa 0.' },
   ex: 'Un altro esempio: se azzeri il contachilometri a mano, nessuna spia si accende; le spie guardano solo quello che succede guidando.',
   ok: 'Giusto: <code>mov dl,0</code> copia, non calcola: i flag restano come prima.' }];

LI.traceMission('asm-base', {
  id: 'm3', num: 3, nav: 'Flag', title: 'I flag',
  desc: 'Dopo ogni calcolo la CPU accende o spegne dei flag: zero (ZF), segno (SF), riporto (CF), overflow (OF).',
  goals: String.raw`
  <li>Cosa sono i <b>flag</b>, e i quattro più usati: ZF, SF, CF, OF.</li>
  <li>Le istruzioni <code>inc</code>, <code>dec</code>, <code>add</code>, <code>sub</code>, e come cambiano i flag.</li>
  <li>Perché <code>mov</code> non cambia i flag, e <code>inc</code> e <code>dec</code> non cambiano CF.</li>`,
  intro: String.raw`<p>Dentro la CPU c'è un registro speciale, RFLAGS: ogni suo bit è un <b>flag</b>, un sì o un no su com'è andato l'ultimo calcolo. Li accende la CPU, da sola.</p>
  <p><b>È come il cruscotto di un'auto</b>: le spie si accendono da sole, e chi guida decide cosa fare guardandole. Nella <a href="#m4">Missione 4</a> vedrai che i salti guardano proprio i flag.</p>
  <ul><li><code>inc al</code> aumenta al di 1; <code>dec al</code> lo diminuisce di 1.</li><li><code>add al,1</code> somma 1 ad al; <code>sub al,2</code> toglie 2. Il risultato va nella destinazione, a sinistra.</li></ul>
  <p>Segui il programma con «Avanti»: i flag che cambiano sono colorati.</p>`,
  game: { star: 'a3-flag', title: 'Le spie del cruscotto', howto: 'Premi «Avanti» fino alla fine. Poi la verifica su un altro programma.' },
  trace: { code: CODE, runs: [{ label: 'Avvio', steps }], mem, out: false, memLabel: 'Il registro rax e i flag' },
  check: {
    intro: '<p>Un altro programma, su bl, cl e dl. Clicca le righe con il bordo e leggi cosa fanno. Poi la verifica: questa volta i flag non li vedi, li devi pensare.</p>',
    svg: LI.codeTrace.pic(PROG, 'Il programma della verifica'), parts: PARTS, checks: CHECKS, what: WHAT,
    start: '<p style="margin:0">Comincia dalla riga 1.</p>',
    done: '<p><b>Sai quando si accendono i flag.</b> Sotto trovi la prova sulla macchina vera.</p>' },
  prova: {
    intro: String.raw`<p>Nella macchina del corso, con GDB e un tuo programma C.</p>`,
    steps: String.raw`<li>Scrivi un programma C: in main <code>int x = 5;</code> e poi <code>x = x - 5;</code>. Compilalo con le informazioni per il debugger.</li>
    <li>In GDB fermati all'inizio di main e fai partire il programma. Chiedi a GDB di mostrarti i flag dopo ogni passo.</li>
    <li>Vai avanti una riga alla volta. Dopo quale riga compare ZF?</li>`,
    help: String.raw`<code>gcc -g -o flag flag.c</code>, <code>gdb ./flag</code>, poi <code>break main</code>, <code>run</code>, <code>display $eflags</code> (lo mostra dopo ogni comando), e <code>next</code>. GDB scrive i flag accesi tra parentesi quadre, per esempio <code>[ ZF PF ]</code>: PF è un altro flag, la parità, che puoi ignorare. ZF compare dopo <code>x = x - 5;</code>: gcc l'ha tradotta con una <code>sub</code>.` },
  deep: String.raw`<h4>Dalla dispensa</h4>
   <blockquote>«Il flag Zero viene impostato quando i risultati di un'operazione diventano zero. […] Userai questo flag molto spesso per i salti condizionali.»
    <cite>2cornot2c, Programmazione Assembly, <a href="https://github.com/TheBitPoets/2cornot2c/blob/main/ASM_PROGRAMMING.md#il-registro-rflags">Il registro RFLAGS</a></cite></blockquote>
   <h4>CF o OF?</h4>
   <p>La CPU non sa se per te il numero è con segno o senza: calcola tutti e due i flag. CF dice «senza segno non ci sta» (255 + 1); OF dice «con segno non ci sta» (127 + 1). Sei tu, con il salto che scegli, a dire quale ti interessa.</p>
   <h4>Gli altri flag</h4>
   <p>RFLAGS ha anche PF (parità: quanti bit a 1 nell'ultimo byte), AF (un riporto a metà byte, per un vecchio modo di contare in decimale), DF, IF, TF. Per questo percorso bastano i quattro della missione.</p>
   <h4>Per chi conosce l'aritmetica modulare</h4>
   <p>Un registro di 8 bit conta modulo 256: 255 + 1 ≡ 0. CF segnala che il risultato vero è uscito dall'intervallo 0…255; OF che è uscito da −128…127, l'intervallo dei numeri con segno nello stesso byte.</p>`,
  remember: String.raw`
   <li>I <b>flag</b> si accendono da soli dopo i calcoli: <b>ZF</b> risultato 0, <b>SF</b> negativo, <b>CF</b> riporto senza segno, <b>OF</b> overflow con segno.</li>
   <li><code>add</code> e <code>sub</code> cambiano tutti e quattro; <code>inc</code> e <code>dec</code> tutti tranne CF.</li>
   <li><code>mov</code> non cambia mai i flag.</li>`,
});
})(typeof window !== 'undefined' ? window : globalThis);
