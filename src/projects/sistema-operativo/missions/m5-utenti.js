/* Missione 5 di «Il sistema operativo»: utenti e permessi. Ogni utente ha i suoi file; il sistema operativo controlla
   chi può leggere, scrivere, eseguire; l'amministratore (in Linux root, con sudo).
   Metafora dichiarata, una sola: gli utenti sono come gli abitanti di un condominio: ognuno ha le chiavi di casa sua;
   l'amministratore ha anche le chiavi della cantina e del contatore.
   1. Una situazione da seguire con «Avanti»: Luca e Sara sullo stesso computer; poi la verifica sui permessi,
      cliccando i cartellini -> stella so5-user */
(function (root) {
const LI = root.LI;
const C = s => LI.esc(s);

const board = v => `<p style="margin:4px 0">Utente: <b>${v.who}</b></p><table class="itab"><tr><th>Cosa</th><th>Leggere</th><th>Scrivere</th></tr>${v.rows.map(([a, r, w], i) => `<tr${i === v.hi ? ' class="hi"' : ''}><td>${a}</td><td>${r}</td><td>${w}</td></tr>`).join('')}</table>`;
const Y = '✓ sì', N = '✗ no';
const CODE = ['Sul computer ci sono due utenti: Luca e Sara', 'Luca entra con la sua password', 'Luca apre i suoi Documenti', 'Luca prova ad aprire i Documenti di Sara', 'Luca prova a cancellare un file di Windows', 'Luca vuole installare un programma',
  'Windows chiede la password di un amministratore', 'In Linux: i permessi r, w, x'].map(C);
const steps = LI.codeTrace.record((s, v) => {
  const ROWS = [['Documenti di Luca', '?', '?'], ['Documenti di Sara', '?', '?'], ['File di Windows', '?', '?']];
  const st = (ln, who, rows, hi, t) => { v.who = who; v.rows = rows; v.hi = hi; s(ln, t); };
  st(0, 'nessuno', ROWS, -1, 'Lo stesso computer, due persone. Ognuna ha il suo <b>utente</b>: un nome, una password, i suoi file e le sue impostazioni.');
  st(1, 'Luca', ROWS, -1, 'Luca scrive la sua password. Il sistema operativo ora sa chi sta usando il computer: ogni processo che Luca apre lavora «a nome di Luca».');
  const R1 = [['Documenti di Luca', Y, Y], ROWS[1], ROWS[2]];
  st(2, 'Luca', R1, 0, 'I suoi Documenti: Luca li può leggere e cambiare. Il sistema operativo controlla i <b>permessi</b> a ogni richiesta (<a href="#m1">Missione 1</a>).');
  const R2 = [R1[0], ['Documenti di Sara', N, N], ROWS[2]];
  st(3, 'Luca', R2, 1, 'I Documenti di Sara: vietato. Il sistema operativo risponde «accesso negato». I file di Sara sono al sicuro anche se il computer è lo stesso.');
  const R3 = [R2[0], R2[1], ['File di Windows', Y, N]];
  st(4, 'Luca', R3, 2, 'Un file del sistema operativo: Luca lo può leggere, ma non cambiare né cancellare. Così un errore, o un programma cattivo aperto da Luca, non rompe il computer.');
  st(5, 'Luca', R3, -1, 'Installare un programma per tutti vuol dire scrivere nelle cartelle del sistema: un utente normale non può.');
  st(6, 'amministratore (per un momento)', R3.map(r => [r[0], Y, Y]), -1, 'Serve un <b>amministratore</b>: un utente che può cambiare tutto. Windows chiede la sua password, e solo per questa operazione. In Linux l\'amministratore si chiama <b>root</b>, e un comando si fa da amministratore scrivendo <code>sudo</code> davanti.');
  st(7, 'Luca', R3, -1, 'In Linux ogni file ha tre permessi: <b>r</b> leggere (<i>read</i>), <b>w</b> scrivere (<i>write</i>), <b>x</b> eseguire (<i>execute</i>), cioè avviarlo come programma. Un programma che hai compilato con gcc ha la x: per questo lo puoi avviare (<a href="?progetto=c-base#m4">C-Quest, Missione 4</a>).');
});

const PIC = LI.cardPick([['r', '👁️', 'Leggere (r)'], ['w', '✏️', 'Scrivere (w)'], ['x', '▶️', 'Eseguire (x)'], ['admin', '🔑', 'Amministratore (root)'], ['pwd', '🔒', 'La password'], ['user', '🙂', 'Un utente normale']], 'Utenti e permessi');
const PARTS = { r: { name: 'Leggere' }, w: { name: 'Scrivere' }, x: { name: 'Eseguire' }, admin: { name: 'Amministratore' }, pwd: { name: 'La password' }, user: { name: 'Un utente normale' } };
const WHAT = { r: 'Il permesso di aprire e guardare un file.', w: 'Il permesso di cambiare o cancellare un file.', x: 'Il permesso di avviare un file come programma.', admin: 'Un utente che può cambiare tutto il computer.', pwd: 'La parola segreta di un utente.', user: 'Un utente che può cambiare solo i suoi file.' };
const PERM = 'Questo è un permesso, non una persona.', PERS = 'Questa è una persona, non un permesso.';
const CHECKS = [
 { q: 'Sara vuole correggere il suo tema. <b>Clicca il permesso che le serve.</b>', a: ['w'],
   why: { r: 'Con la lettura il tema si apre, ma non si può cambiare.', x: 'Il tema non è un programma: non si esegue.', admin: PERS, pwd: 'La password serve a entrare, non a cambiare un file.', user: PERS },
   ex: 'Un altro esempio: in biblioteca puoi leggere i libri, ma non scriverci sopra.',
   ok: 'Giusto: scrivere (w). Sul suo tema Sara ce l\'ha.' },
 { q: 'Luca ha compilato un programma con gcc e lo vuole avviare. <b>Clicca il permesso che serve.</b>', a: ['x'],
   why: { r: 'Leggere un programma vuol dire guardarne i byte, non avviarlo.', w: 'Scrivere serve a cambiare il file.', admin: PERS, pwd: 'Non serve nessuna password: il programma è suo.', user: PERS },
   ex: 'Un altro esempio: avere lo spartito non vuol dire che ti lascino suonare in teatro: serve un permesso diverso.',
   ok: 'Giusto: eseguire (x). gcc la mette da solo ai programmi che crea.' },
 { q: '<b>Clicca chi può installare un programma per tutti gli utenti.</b>', a: ['admin'],
   why: { user: 'Un utente normale può cambiare solo i suoi file.', r: PERM, w: PERM, x: PERM, pwd: 'Serve una password, ma di un utente preciso.' },
   ex: 'Un altro esempio: in condominio chiunque può entrare in casa sua, ma solo l\'amministratore apre la cantina comune.',
   ok: 'Giusto: l\'amministratore (in Linux root). Per questo Windows ti chiede la sua password.' },
 { q: 'Ultima: <b>clicca la cosa che dimostra al sistema operativo chi sei.</b>', a: ['pwd'],
   why: { user: 'Questo è chi sei; la domanda è come lo dimostri.', admin: 'Anche l\'amministratore deve dimostrarlo, allo stesso modo.', r: PERM, w: PERM, x: PERM },
   ex: 'Un altro esempio: per ritirare un pacco mostri il documento: il tuo nome da solo non basta.',
   ok: 'Giusto: la password. Per questo non va mai detta a nessuno.' }];

LI.traceMission('sistema-operativo', {
  id: 'm5', num: 5, nav: 'Utenti', title: 'Utenti e permessi',
  desc: 'Ogni utente ha i suoi file; il sistema operativo controlla chi può leggere, scrivere, eseguire. L\'amministratore può tutto.',
  goals: String.raw`
  <li>Cos'è un <b>utente</b>, e perché si entra con la password.</li>
  <li>I <b>permessi</b>: leggere, scrivere, eseguire.</li>
  <li>Cos'è un <b>amministratore</b> (in Linux root), e quando serve.</li>`,
  intro: String.raw`<p>Lo stesso computer può essere usato da più persone. Il sistema operativo deve sapere chi sta lavorando, e cosa gli è permesso.</p>
  <p><b>Gli utenti sono come gli abitanti di un condominio</b>: ognuno ha le chiavi di casa sua; l'amministratore ha anche le chiavi della cantina e del contatore. Segui con «Avanti».</p>`,
  game: { star: 'so5-user', title: 'Le chiavi del condominio', howto: 'Premi «Avanti» fino alla fine. Poi la verifica.' },
  trace: { code: CODE, runs: [{ label: 'Avvio', steps }], mem: board, out: false, memLabel: 'Cosa può fare' },
  check: {
    intro: '<p>Utenti e permessi. Clicca ogni cartellino e leggi cos\'è. Poi la verifica.</p>',
    svg: PIC, parts: PARTS, checks: CHECKS, what: WHAT, bar: false,
    start: '<p style="margin:0">Comincia da leggere.</p>',
    done: '<p><b>Sai come il sistema operativo protegge i file.</b> Sotto trovi la prova sul computer vero. Hai finito il percorso: il prossimo è il <a href="?progetto=ambiente#home">Laboratorio</a>.</p>' },
  prova: {
    intro: String.raw`<p>Sul computer con Windows.</p>`,
    steps: String.raw`<li>Trova con quale utente sei entrato, e se è un amministratore.</li>
    <li>Prendi un tuo file e guarda chi può leggerlo e cambiarlo.</li>`,
    help: String.raw`Impostazioni, Account, Informazioni personali: sotto il nome c'è scritto «Amministratore» o «Account standard». Per i permessi: tasto destro sul file, Proprietà, scheda <b>Sicurezza</b>: in alto gli utenti e i gruppi, in basso cosa può fare ognuno (Lettura, Scrittura…).` },
  deep: String.raw`<h4>Perché non usare sempre l'amministratore</h4>
   <p>Se lavori sempre come amministratore, ogni programma che apri può cambiare tutto il computer, anche un virus. Con un utente normale un errore resta tra i tuoi file. Per questo Linux chiede <code>sudo</code> solo quando serve.</p>
   <h4>I permessi in Linux</h4>
   <p>Ogni file ha i permessi r, w, x per tre gruppi di persone: il proprietario, il suo gruppo, tutti gli altri. Il comando <code>ls -l</code> li mostra così: <code>-rwxr-xr--</code>. Li ritrovi nel Laboratorio.</p>
   <h4>Per chi conosce la logica</h4>
   <p>Un permesso è una relazione tra utenti, file e azioni: (Luca, tema.txt, scrivere) è vero o falso. Il sistema operativo valuta questa relazione a ogni chiamata di sistema, prima di eseguirla. L'amministratore è l'utente per cui la relazione è sempre vera.</p>`,
  remember: String.raw`
   <li>Ogni persona ha il suo <b>utente</b>; la <b>password</b> dimostra chi sei.</li>
   <li>Il sistema operativo controlla i <b>permessi</b>: leggere (r), scrivere (w), eseguire (x).</li>
   <li>L'<b>amministratore</b> (in Linux root, con <code>sudo</code>) può cambiare tutto: usalo solo quando serve.</li>`,
});
})(typeof window !== 'undefined' ? window : globalThis);
