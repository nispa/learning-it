/* Missione 3 di «Prima di sedersi»: cosa succede quando accendi il computer: alimentatore, firmware (UEFI/BIOS) e
   controllo dei pezzi, ricerca del disco di avvio, il sistema operativo dal disco alla RAM, l'accesso, il desktop.
   Non c'è nella dispensa: fonti generali, vedi docs/note-dispensa.md.
   Metafora dichiarata, una sola: accendere il computer è come aprire un negozio la mattina: il custode accende le luci
   e controlla che tutto funzioni, poi arriva il direttore e il negozio apre ai clienti.
   1. Un procedimento da seguire con «Avanti»; poi la verifica sui passi dell'accensione, cliccando i cartellini -> stella pc-avvio */
(function (root) {
const LI = root.LI;
const C = s => LI.esc(s);

const PIECES = [['ali', '🔌', 'Alimentatore'], ['fw', '🔧', 'Firmware'], ['ram', '🗒️', 'RAM'], ['disk', '💽', 'Disco'], ['os', '🪟', 'Sistema operativo'], ['out', '🖥️', 'Monitor']];
const board = v => `<p style="margin:4px 0">Chi comanda: <b>${v.boss}</b> · In RAM: <b>${v.ram || 'niente'}</b></p><div class="igroups" role="group" aria-label="I pezzi dell'accensione">${PIECES.map(([id, ic, nm]) => `<span class="${[].concat(v.on).includes(id) ? 'hi' : ''}" style="min-width:96px"><b>${ic}</b>${nm}</span>`).join('')}</div>`;
const CODE = ['Premi il pulsante di accensione', 'L\'alimentatore dà corrente a tutti i pezzi', 'Parte il firmware della scheda madre', 'Il firmware controlla i pezzi', 'Il firmware cerca il disco da cui partire',
  'Il sistema operativo passa dal disco alla RAM', 'Il sistema operativo prende il comando', 'Ti chiede chi sei: utente e password', 'Il desktop: ora puoi aprire i programmi'].map(C);
const steps = LI.codeTrace.record((s, v) => {
  const st = (ln, on, t) => { v.on = on; s(ln, t); };
  v.boss = 'nessuno'; v.ram = ''; v.on = [];
  st(0, [], 'Il computer è spento: la RAM è vuota, perché senza corrente si svuota (<a href="#m2">Missione 2</a>). Sul disco ci sono il sistema operativo, i programmi e i tuoi file. Premi il pulsante.');
  st(1, ['ali'], 'L\'<b>alimentatore</b> prende la corrente dalla presa e la dà alla scheda madre, alla CPU, alla RAM, al disco.');
  v.boss = 'il firmware'; st(2, ['fw'], 'La CPU comincia da un piccolo programma che sta in un chip della scheda madre, non sul disco: il <b>firmware</b>. Oggi si chiama <b>UEFI</b>; nei computer vecchi si chiamava BIOS. È il primo programma che parte, sempre.');
  st(3, ['fw', 'ram', 'disk'], 'Il firmware controlla che i pezzi ci siano e rispondano: la RAM, la tastiera, i dischi. Se qualcosa non va, si ferma e lo segnala con un messaggio o con dei bip.');
  st(4, ['fw', 'disk'], 'Poi cerca il disco da cui partire, quello con il sistema operativo. Se non lo trova, scrive un messaggio come «nessun dispositivo di avvio».');
  v.ram = 'il sistema operativo'; st(5, ['disk', 'ram'], 'Il <b>sistema operativo</b> (Windows, Linux, macOS) viene copiato dal disco alla RAM, come ogni programma.');
  v.boss = 'il sistema operativo'; st(6, ['os'], 'Ora comanda il sistema operativo: è il programma che gestisce tutti gli altri, la memoria, i file e le periferiche. Il firmware ha finito il suo lavoro. Tutta questa parte si chiama <b>avvio</b> (in inglese <i>boot</i>).');
  st(7, ['os', 'out'], 'Il sistema operativo chiede chi sei: ogni persona ha il suo <b>utente</b>, con i suoi file e le sue impostazioni. Qui per la prima volta il computer aspetta te.');
  st(8, ['os', 'out'], 'Il desktop. Da qui ogni programma che apri passa dal disco alla RAM, sotto il controllo del sistema operativo.');
});

const PIC = LI.cardPick([['ali', '🔌', 'Alimentatore'], ['fw', '🔧', 'Firmware (UEFI)'], ['os', '🪟', 'Sistema operativo'], ['ram', '🗒️', 'RAM'], ['disk', '💽', 'Disco'], ['login', '🔑', 'Schermata di accesso']], 'I pezzi e i passi dell\'accensione');
const PARTS = { ali: { name: 'Alimentatore' }, fw: { name: 'Firmware' }, os: { name: 'Sistema operativo' }, ram: { name: 'RAM' }, disk: { name: 'Disco' }, login: { name: 'Schermata di accesso' } };
const WHAT = { ali: 'Dà la corrente a tutti i pezzi.', fw: 'Il programma nel chip della scheda madre.', os: 'Il programma che gestisce tutti gli altri.', ram: 'La memoria veloce, che senza corrente si svuota.', disk: 'La memoria che tiene i file anche a computer spento.', login: 'Dove scegli l\'utente e scrivi la password.' };
const CHECKS = [
 { q: '<b>Clicca il primo programma che parte</b>, prima di tutti gli altri.', a: ['fw'],
   why: { os: 'Il sistema operativo parte dopo: qualcuno deve prima trovarlo sul disco e caricarlo.', ali: 'L\'alimentatore è un pezzo, non un programma.', ram: 'La RAM è una memoria, ed è vuota all\'accensione.', disk: 'Il disco è una memoria, non un programma.', login: 'Questa arriva quasi alla fine.' },
   ex: 'Un altro esempio: in un teatro, prima dello spettacolo, il tecnico accende le luci e controlla il palco; poi entrano gli attori.',
   ok: 'Giusto: il firmware, nel chip della scheda madre. Non sta sul disco: per questo può partire per primo.' },
 { q: '<b>Clicca dove sta il sistema operativo a computer spento.</b>', a: ['disk'],
   why: { ram: 'La RAM a computer spento è vuota.', fw: 'Nel chip del firmware c\'è solo il firmware: piccolo.', os: 'Questo è il programma; la domanda è dove sta.', ali: 'L\'alimentatore non tiene programmi.', login: 'Questa è una schermata del sistema operativo.' },
   ex: 'Un altro esempio: le ricette sono nel ricettario sullo scaffale; sul tavolo della cucina le apri solo quando cucini.',
   ok: 'Giusto: sul disco. All\'accensione viene copiato in RAM.' },
 { q: 'Il computer è acceso e lavori. <b>Clicca dove sta la copia del sistema operativo che sta lavorando.</b>', a: ['ram'],
   why: { disk: 'Sul disco c\'è l\'originale; la CPU però lavora su una copia in un altro pezzo.', fw: 'Il firmware ha finito il suo lavoro all\'avvio.', os: 'Questo è il programma; la domanda è dove sta.', ali: 'L\'alimentatore non tiene programmi.', login: 'Questa è una schermata.' },
   ex: 'Un altro esempio: lo spartito originale resta in biblioteca; il musicista suona dalla fotocopia sul leggio.',
   ok: 'Giusto: nella RAM, come ogni programma che sta lavorando.' },
 { q: 'Ultima: <b>clicca il passo in cui il computer smette di fare tutto da solo e aspetta te.</b>', a: ['login'],
   why: { ali: 'Qui il computer non aspetta: dà la corrente e basta.', fw: 'Il firmware lavora da solo.', os: 'Il sistema operativo si carica da solo; poi ti chiede una cosa.', ram: 'La RAM è una memoria, non un passo.', disk: 'Il disco è una memoria, non un passo.' },
   ex: 'Un altro esempio: il negozio apre da solo le serrande alle 9, ma per comprare qualcosa aspetta che entri un cliente.',
   ok: 'Giusto: la schermata di accesso. Il sistema operativo vuole sapere chi sei, per darti i tuoi file.' }];

LI.traceMission('computer', {
  id: 'm3', num: 3, nav: 'Accensione', title: 'Quando accendi il computer',
  desc: 'Dal pulsante al desktop: alimentatore, firmware, il sistema operativo che passa dal disco alla RAM, l\'accesso.',
  goals: String.raw`
  <li>Cosa succede, in ordine, quando accendi il computer.</li>
  <li>Cos'è il <b>firmware</b> (UEFI, una volta BIOS), e perché parte per primo.</li>
  <li>Dove sta il <b>sistema operativo</b>, e quando prende il comando.</li>`,
  intro: String.raw`<p>Quando premi il pulsante, il computer ha la RAM vuota e non sa ancora niente. Deve trovare il <b>sistema operativo</b> e caricarlo: è il programma che poi gestisce tutti gli altri.</p>
  <p><b>È come aprire un negozio la mattina</b>: il custode accende le luci e controlla che tutto funzioni; poi arriva il direttore, e il negozio apre ai clienti. Segui con «Avanti».</p>`,
  game: { star: 'pc-avvio', title: 'Il negozio che apre', howto: 'Premi «Avanti» fino alla fine. Poi la verifica.' },
  trace: { code: CODE, runs: [{ label: 'Avvio', steps }], mem: board, out: false, wide: true, memLabel: 'L\'accensione' },
  check: {
    intro: '<p>I pezzi e i passi dell\'accensione. Clicca ogni cartellino e leggi cos\'è. Poi la verifica.</p>',
    svg: PIC, parts: PARTS, checks: CHECKS, what: WHAT, bar: false,
    start: '<p style="margin:0">Comincia dall\'alimentatore.</p>',
    done: '<p><b>Sai cosa succede quando accendi il computer.</b> Sotto trovi la prova sul computer vero.</p>' },
  prova: {
    intro: String.raw`<p>Sul computer, quando lo accendi (o lo riavvii).</p>`,
    steps: String.raw`<li>Guarda lo schermo appena premi il pulsante: chi scrive per primo? Il marchio di chi ha fatto il computer, o quello del sistema operativo?</li>
    <li>Conta quanti secondi passano fino alla schermata di accesso.</li>
    <li>Riesci a capire quando finisce il lavoro del firmware e comincia quello del sistema operativo?</li>`,
    help: String.raw`Per primo compare il marchio del produttore del computer (o della scheda madre): è il firmware. Poi compare il logo di Windows (o di Linux): il sistema operativo si sta caricando. Spesso il firmware dice anche quale tasto premere per entrare nelle sue impostazioni (F2, Canc, F12): non cambiare niente lì senza il docente.` },
  deep: String.raw`<h4>Il bootloader</h4>
   <p>Tra il firmware e il sistema operativo c'è un piccolo programma, il <b>bootloader</b> (per Linux di solito GRUB): sa dove sta il sistema operativo sul disco e lo carica. Se sul computer ci sono due sistemi operativi, è lui che ti fa scegliere.</p>
   <h4>Avvio e macchina virtuale</h4>
   <p>La macchina virtuale del corso fa lo stesso percorso, ma tutto simulato: un firmware finto, un disco finto (un file), e poi Ubuntu. La vedi nel <a href="?progetto=ambiente#m1">Laboratorio, Missione 1</a>.</p>
   <h4>Per chi conosce i sistemi a stati</h4>
   <p>L'avvio è una catena di passaggi di consegne: ogni programma è abbastanza piccolo da essere caricato da quello prima, e carica quello dopo, più grande (firmware → bootloader → sistema operativo). In inglese si dice <i>bootstrapping</i>: tirarsi su da soli per i lacci degli stivali.</p>`,
  remember: String.raw`
   <li>All'accensione la RAM è vuota: parte il <b>firmware</b> (UEFI), che sta in un chip della scheda madre.</li>
   <li>Il firmware controlla i pezzi e cerca il disco con il <b>sistema operativo</b>.</li>
   <li>Il sistema operativo passa dal disco alla RAM e prende il comando; poi ti chiede chi sei.</li>`,
});
})(typeof window !== 'undefined' ? window : globalThis);
