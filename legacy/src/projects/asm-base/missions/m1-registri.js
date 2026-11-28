/* Missione 1 di «Assembly»: i registri e le loro parti, mov (dispensa ASM_PROGRAMMING.md: I Registri, I registri
   General-Purpose, Le istruzioni e i loro operandi, Dati di Registro).
   Metafora dichiarata, una sola: i registri sono come le mani di chi lavora; la RAM è lo scaffale.
   1. Un programma da seguire con «Avanti» (xor, mov tra registri e parti, mov eax che azzera la metà alta);
      poi la verifica sul disegno di RDX con i nomi delle sue parti da cliccare -> stella a1-reg
   Poi la prova sulla macchina vera con GDB (info registers, print $al). */
(function (root) {
const LI = root.LI;
const R = LI.regBoxes, C = s => LI.esc(s);

/* ---- Il programma da seguire ---- */
const CODE = ['xor rbx,rbx', 'mov rax,0A1B2h', 'mov rbx,rax', 'mov bl,0FFh', 'mov bh,al', 'mov rax,-1', 'mov ax,5', 'mov eax,5'].map(C);
const mem = (v, hi) => R([['rax', v.rax], ['rbx', v.rbx]], { hi, label: 'I registri rax e rbx, byte per byte' });
// w scrive nella parte p il valore x, come la CPU, e annota il passo.
const steps = LI.codeTrace.record((s, v) => {
  const w = (ln, p, x, t) => { const { reg } = R.part(p); v[reg] = R.write(v[reg], p, x); s(ln, t, p); };
  s(-1, 'All\'inizio i registri hanno dentro quello che c\'era prima: valori che non conosci (<code>??</code>). Ogni riga è un byte, in esadecimale (<a href="?progetto=c-dati#m1">Dati e operatori, Missione 1</a>): a sinistra il più significativo.');
  w(0, 'rbx', 0, '<code>xor rbx,rbx</code> mette 0 in tutti gli 8 byte di rbx. È il modo corto di scrivere 0 in un registro.');
  w(1, 'rax', 0xA1B2, '<code>mov rax,0A1B2h</code>: copia il numero A1B2 (esadecimale: la <code>h</code> finale lo dice) in rax. Prima la <b>destinazione</b>, rax; dopo la virgola la <b>sorgente</b>, il numero.');
  w(2, 'rbx', v.rax, '<code>mov rbx,rax</code> copia rax in rbx. rax non cambia: mov copia, non sposta.');
  w(3, 'bl', 0xFF, '<code>mov bl,0FFh</code>: <code>bl</code> è l\'ultimo byte di rbx. Cambia solo quello: gli altri 7 restano.');
  w(4, 'bh', R.read(v.rax, 'al'), '<code>mov bh,al</code>: <code>al</code> è l\'ultimo byte di rax (B2); <code>bh</code> è il byte prima dell\'ultimo, in rbx. Copia un byte in un byte: le due parti sono grandi uguali.');
  w(5, 'rax', -1, '<code>mov rax,-1</code>: -1 in complemento a due è tutti 1, cioè FF in ogni byte (<a href="?progetto=c-dati#m2">Dati e operatori, Missione 2</a>).');
  w(6, 'ax', 5, '<code>mov ax,5</code>: <code>ax</code> sono gli ultimi 2 byte. Diventano 00 05; gli altri 6 restano FF.');
  w(7, 'eax', 5, '<code>mov eax,5</code>: <code>eax</code> sono gli ultimi 4 byte. Attenzione: scrivere una parte a 32 bit <b>azzera</b> anche i 4 byte di sinistra. È una regola della CPU x86-64, solo per le parti a 32 bit.');
});

/* ---- La verifica: RDX e i nomi delle sue parti ---- */
const VAL = 0x12345678n, P = [['rdx', 1, 8, 2], ['edx', 5, 4, 3], ['dx', 7, 2, 4], ['dh', 7, 1, 5], ['dl', 8, 1, 5]];
const PIC = `<div class="regs rcheck" role="group" aria-label="Il registro RDX: 00 00 00 00 12 34 56 78, con i nomi delle sue parti">
  <div class="rrow"><span class="rn mono">RDX</span><div class="rbs">${R.bytes(VAL).map(b => `<span class="rb">${b}</span>`).join('')}
  ${P.map(([id, col, n, row]) => `<button class="rpart part" data-p="${id}" tabindex="0" style="grid-column:${col} / span ${n};grid-row:${row}">${id.toUpperCase()}</button>`).join('')}</div></div></div>`;
const PARTS = { rdx: { name: 'RDX' }, edx: { name: 'EDX' }, dx: { name: 'DX' }, dh: { name: 'DH' }, dl: { name: 'DL' } };
const WHAT = {
 rdx: 'Tutto il registro: 8 byte, 64 bit. Vale 12345678 (esadecimale).', edx: 'Gli ultimi 4 byte, 32 bit: 12 34 56 78.',
 dx: 'Gli ultimi 2 byte, 16 bit: 56 78.', dh: 'Il byte prima dell\'ultimo: 56.', dl: 'L\'ultimo byte: 78.' };
const CHECKS = [
 { q: '<code>mov al,??</code> deve copiare il byte 78 in al. <b>Clicca il nome da scrivere al posto di ??.</b>', a: ['dl'],
   why: { dh: 'DH è il byte 56, quello prima dell\'ultimo.', dx: 'DX è di 2 byte, e al è di 1: NASM dà errore, le due parti devono essere grandi uguali.', edx: 'EDX è di 4 byte: non entra in al, che è di 1.', rdx: 'RDX è di 8 byte: non entra in al, che è di 1.' },
   ex: 'Un altro esempio: nella data 2025-03-14 il giorno è l\'ultimo pezzo, 14; il mese, 03, è il pezzo accanto.',
   ok: 'Giusto: DL è l\'ultimo byte, 78, ed è di 1 byte come al.' },
 { q: '<b>Clicca il nome che vale 5678.</b>', a: ['dx'],
   why: { dl: 'DL è un byte solo: 78.', dh: 'DH è un byte solo: 56.', edx: 'EDX ha 4 byte: vale 12345678.', rdx: 'RDX ha 8 byte: vale 12345678, con quattro 00 davanti.' },
   ex: 'Un altro esempio: nel numero 2025, le ultime due cifre sono 25; le ultime tre, 025.',
   ok: 'Giusto: DX sono gli ultimi 2 byte, 56 78.' },
 { q: 'Ci vuole il numero 300. <b>Clicca la parte più piccola in cui ci sta.</b>', a: ['dx'],
   why: { dl: 'Un byte arriva a 255 (<a href="?progetto=c-dati#m1">Dati e operatori, Missione 1</a>): 300 non ci sta.', dh: 'Un byte arriva a 255: 300 non ci sta.', edx: 'Ci sta, ma c\'è una parte più piccola dove ci sta già.', rdx: 'Ci sta, ma è la parte più grande.' },
   ex: 'Un altro esempio: per 300 persone non basta un autobus da 255 posti; ne serve uno più grande, non un treno intero.',
   ok: 'Giusto: DX ha 16 bit, arriva a 65.535: 300 ci sta.' },
 { q: 'Ultima: esegui <code>mov edx,1</code>. <b>Clicca il nome che ha tutti e soli i byte che cambiano.</b>', a: ['edx'],
   why: { rdx: 'Anche i 4 byte di sinistra vengono scritti con 0: ma erano già 0, quindi non cambiano.', dx: 'Cambiano anche 12 e 34, che non sono in DX.', dh: 'Cambiano anche altri byte, non solo 56.', dl: 'Cambiano anche altri byte, non solo 78.' },
   ex: 'Un altro esempio: ridipingi di bianco tutta una parete, ma metà era già bianca: cambia solo la metà colorata.',
   ok: 'Giusto: EDX diventa 00 00 00 01. I 4 byte di sinistra vengono azzerati, ma erano già 00.' }];

LI.traceMission('asm-base', {
  id: 'm1', num: 1, nav: 'Registri', title: 'I registri',
  desc: 'Le scatole dentro la CPU: rax, rbx… e i nomi dei loro pezzi (eax, ax, ah, al). mov copia da destra a sinistra.',
  goals: String.raw`
  <li>Cos'è un <b>registro</b>, e quali sono quelli della CPU x86-64.</li>
  <li>I nomi dei pezzi di un registro: <code>rax</code>, <code>eax</code>, <code>ax</code>, <code>ah</code>, <code>al</code>.</li>
  <li>Come si legge <code>mov</code>: prima la destinazione, poi la sorgente.</li>`,
  intro: String.raw`<p>Un <b>registro</b> è una scatola di memoria <b>dentro la CPU</b>. La CPU fa i calcoli sui registri: per lavorare su un numero della RAM, prima lo porta in un registro.</p>
  <p><b>È come chi lavora a un banco: la RAM è lo scaffale</b>, con tanti oggetti ma lontano; <b>i registri sono le mani</b>, poche ma subito pronte.</p>
  <p>La CPU x86-64 ha 16 registri per i dati, ognuno di 64 bit (8 byte): <code>rax</code>, <code>rbx</code>, <code>rcx</code>, <code>rdx</code>, <code>rsi</code>, <code>rdi</code>, <code>rbp</code>, <code>rsp</code>, e da <code>r8</code> a <code>r15</code>. Un pezzo di registro ha un nome suo: in rax, <code>eax</code> sono gli ultimi 4 byte, <code>ax</code> gli ultimi 2, <code>al</code> l'ultimo, <code>ah</code> quello prima. L'istruzione <code>mov rax,5</code> copia 5 in rax: <b>la destinazione è a sinistra</b>. Segui il programma con «Avanti».</p>`,
  game: { star: 'a1-reg', title: 'Le mani della CPU', howto: 'Premi «Avanti» fino alla fine. Poi la verifica, sul disegno di un altro registro.' },
  trace: { code: CODE, runs: [{ label: 'Avvio', steps }], mem, out: false, memLabel: 'I registri' },
  check: {
    intro: '<p>Il registro <code>rdx</code> vale 12345678 (esadecimale). Sotto i byte ci sono i nomi delle sue parti: cliccali e leggi quali byte prendono. Poi la verifica.</p>',
    svg: PIC, parts: PARTS, checks: CHECKS, what: WHAT,
    start: '<p style="margin:0">Comincia da RDX, il nome più lungo.</p>',
    done: '<p><b>Sai leggere i registri e le loro parti.</b> Sotto trovi la prova sulla macchina vera.</p>' },
  prova: {
    intro: String.raw`<p>Nella macchina del corso, con GDB (<a href="?progetto=c-moduli#m4">Programmi in più file, Missione 4</a>) e un programma C qualsiasi, compilato con <code>-g</code>.</p>`,
    steps: String.raw`<li>Controlla che la CPU sia x86-64: c'è un comando che scrive il tipo della macchina.</li>
    <li>Apri il programma con GDB, fermati all'inizio di main e fallo partire. Guarda il valore di rax, in esadecimale.</li>
    <li>Guarda anche <code>eax</code>, <code>ax</code> e <code>al</code>. Ritrovi i loro byte dentro rax?</li>`,
    help: String.raw`Il comando è <code>uname -m</code>: deve scrivere <code>x86_64</code>. Se scrive <code>aarch64</code>, il computer ha una CPU ARM, con registri e istruzioni diversi: dillo al docente. In GDB: <code>break main</code>, <code>run</code>, poi <code>info registers rax</code>. Le parti: <code>print/x $eax</code>, <code>print/x $ax</code>, <code>print/x $al</code> (<code>/x</code> vuol dire «in esadecimale», il <code>$</code> davanti vuol dire «registro»). Il valore dipende dal programma: conta che i byte di al siano gli ultimi di rax.` },
  deep: String.raw`<h4>Dalla dispensa</h4>
   <blockquote>«RAX contiene EAX, AX, AH e AL. EAX contiene AX, AH e AL. AX contiene AH e AL.»
    <cite>2cornot2c, Programmazione Assembly, <a href="https://github.com/TheBitPoets/2cornot2c/blob/main/ASM_PROGRAMMING.md#i-registri-general-purpose">I registri General-Purpose</a></cite></blockquote>
   <h4>Perché tanti nomi</h4>
   <p>Le prime CPU di questa famiglia avevano registri di 16 bit (ax), poi di 32 (eax), oggi di 64 (rax). Ogni volta il registro è diventato più grande, e i nomi vecchi sono rimasti per i pezzi. Per i registri nuovi, da r8 a r15, le parti si chiamano r8d (32 bit), r8w (16), r8b (8).</p>
   <h4>Gli altri registri</h4>
   <p>Ci sono anche registri che non usi direttamente: <code>rip</code> contiene l'indirizzo della prossima istruzione, e il registro dei flag (<a href="#m3">Missione 3</a>). <code>rsp</code> e <code>rbp</code> servono per lo stack (<a href="?progetto=c-memoria#m1">Funzioni e memoria, Missione 1</a>): non usarli per i tuoi conti.</p>
   <h4>Per chi conosce la fisica dei calcolatori</h4>
   <p>Un registro è fatto di flip-flop dentro il processore: si legge in meno di un ciclo di clock. La RAM è fuori, e una lettura può costare decine o centinaia di cicli. Per questo il compilatore cerca di tenere le variabili nei registri il più possibile.</p>`,
  remember: String.raw`
   <li>Un <b>registro</b> è una scatola dentro la CPU: 64 bit, 8 byte.</li>
   <li><code>rax</code> ha dei pezzi con un nome: <code>eax</code> (4 byte), <code>ax</code> (2), <code>ah</code> e <code>al</code> (1 ciascuno).</li>
   <li><code>mov destinazione,sorgente</code> copia; le due parti devono essere grandi uguali.</li>
   <li>Scrivere <code>eax</code> azzera i 4 byte alti di rax; scrivere <code>ax</code> o <code>al</code> no.</li>`,
});
})(typeof window !== 'undefined' ? window : globalThis);
