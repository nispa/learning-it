/* Missione 1 di «Prima di sedersi»: com'è fatto un computer, fuori (periferiche) e dentro (i pezzi del case).
   Stesso schema della Missione 1 del laboratorio: si esplora cliccando il disegno, poi una verifica
   cliccando il disegno. Al primo errore: perché no, più un esempio DIVERSO dalla metafora della teoria
   (la cucina). Al secondo: si mostra la risposta e lo studente la clicca. */
(function (root) {
const LI = root.LI;

// Fuori: niente metafora, solo entrata e uscita.
const OUT = {
 monitor:{name:'Il monitor',what:'Lo schermo. Mostra le immagini che il computer prepara.',io:'u'},
 casse:{name:'Le casse',what:'Fanno sentire i suoni del computer.',io:'u'},
 tastiera:{name:'La tastiera',what:'Con la tastiera scrivi lettere, numeri e comandi.',io:'e'},
 mouse:{name:'Il mouse',what:'Muovi la freccia sullo schermo e clicchi.',io:'e'},
 case:{name:'Il case',what:'La scatola grande. <b>Il computer vero è qui dentro.</b> Gli altri pezzi sono collegati al case con dei cavi: si chiamano <b>periferiche</b>, perché stanno intorno.',io:''}};
const IO = { e: '⟶ <b>Entrata</b>: le informazioni vanno da te al computer.', u: '⟵ <b>Uscita</b>: le informazioni vanno dal computer a te.' };
const OUT_CHECKS = [
 {q:'<b>Clicca un pezzo</b> da cui le informazioni <b>entrano</b> nel computer.', a:['tastiera','mouse'],
  why:{monitor:'Dal monitor le informazioni escono: sono immagini per i tuoi occhi.',casse:'Dalle casse le informazioni escono: sono suoni per le tue orecchie.',case:'Il case è il computer stesso, non una periferica.'},
  ex:'Un altro esempio: il telefono. Quando parli, la tua voce <b>entra</b> nel microfono. Quando ascolti, la voce dell\'altro <b>esce</b> dall\'altoparlante.',
  ok:'Giusto: tastiera e mouse sono periferiche di <b>entrata</b>.'},
 {q:'<b>Clicca il pezzo</b> dove sta il computer vero.', a:['case'],
  why:{monitor:'Il monitor mostra soltanto. Se lo spegni, il computer continua a funzionare.',casse:'Le casse sono una periferica: fanno uscire i suoni.',tastiera:'La tastiera è una periferica: serve a dare ordini.',mouse:'Il mouse è una periferica: serve a dare ordini.'},
  ex:'Un altro esempio: una console per videogiochi. Il gioco gira nella scatola vicino alla TV. La TV e il joystick sono collegati alla scatola.',
  ok:'Giusto: il computer vero è dentro il case.'}];

// Dentro: la metafora della cucina di un ristorante, dichiarata una volta.
const IN = {
 madre:{name:'La scheda madre',what:'La scheda grande a cui sono attaccati tutti gli altri pezzi. Le sue piste, le righe verdi, portano i dati da un pezzo all\'altro.',like:'la cucina stessa, con i corridoi tra il cuoco, il piano di lavoro e la dispensa.'},
 cpu:{name:'Il processore (CPU)',what:'Fa i calcoli e segue le istruzioni dei programmi, una dopo l\'altra, miliardi di volte al secondo. Scalda molto: per questo ha una ventola sopra.',like:'il cuoco: fa tutto il lavoro, velocissimo.'},
 ram:{name:'La RAM (memoria)',what:'Tiene quello che stai usando <b>adesso</b>: i programmi aperti, il testo che stai scrivendo. È velocissima. Ma quando spegni il computer <b>si svuota</b>.',like:'il piano di lavoro: ci metti gli ingredienti che usi adesso. A fine giornata si sparecchia.'},
 video:{name:'La scheda video',what:'Prepara le immagini da mandare al monitor. Il cavo del monitor si collega a lei.',like:'chi impiatta: prepara i piatti in modo che siano pronti da mostrare in sala.'},
 disco:{name:'Il disco',what:'Conserva file e programmi <b>anche a computer spento</b>. È molto più grande della RAM, ma più lento.',like:'la dispensa: tiene tutto, anche a cucina chiusa. Ma per prendere le cose bisogna andarci.'},
 ali:{name:'L\'alimentatore',what:'Prende la corrente dalla presa e la dà a tutti gli altri pezzi, nella misura giusta.',like:'il contatore della luce e del gas: senza, in cucina non si accende niente.'}};
const IN_CHECKS = [
 {q:'Stai scrivendo una storia e <b>non l\'hai ancora salvata</b>. <b>Clicca il pezzo</b> dove si trova adesso.', a:['ram'],
  why:{disco:'Nel disco la storia ci va solo quando salvi. Prima di salvare, sta solo nella RAM.',cpu:'Il processore lavora sulla storia, ma non la tiene: la prende dalla RAM.',video:'La scheda video prepara l\'immagine della storia sullo schermo, non la storia.',madre:'La scheda madre collega i pezzi, ma non tiene i dati.',ali:'L\'alimentatore dà solo la corrente.'},
  ex:'Un altro esempio: a scuola, il quaderno aperto sul banco è quello che stai usando adesso. I quaderni nello zaino sono conservati, ma non li stai usando.',
  ok:'Giusto: quello che stai usando adesso sta nella RAM.'},
 {q:'Va via la corrente. <b>Clicca il pezzo</b> dove la foto che hai salvato ieri è ancora al sicuro.', a:['disco'],
  why:{ram:'La RAM si svuota quando manca la corrente.',cpu:'Il processore non conserva niente.',video:'La scheda video prepara le immagini, ma non le conserva.',madre:'La scheda madre collega i pezzi, ma non tiene i dati.',ali:'L\'alimentatore dà solo la corrente, e adesso non ce n\'è.'},
  ex:'Un altro esempio: una foto stampata resta anche al buio. La foto sul telefono, invece, non la vedi più se la batteria si scarica: ma resta salvata dentro il telefono, e la ritrovi quando lo ricarichi. Lì dentro c\'è un disco.',
  ok:'Giusto: il disco conserva i file anche senza corrente.'},
 {q:'<b>Clicca il pezzo</b> che fa i calcoli e segue le istruzioni dei programmi.', a:['cpu'],
  why:{ram:'La RAM tiene i dati, ma non fa calcoli.',video:'Anche la scheda video fa calcoli, ma solo per preparare le immagini. Tutto il resto lo fa un altro pezzo.',disco:'Il disco conserva i dati, ma non fa calcoli.',madre:'La scheda madre collega i pezzi: i calcoli li fa un pezzo attaccato a lei.',ali:'L\'alimentatore dà solo la corrente.'},
  ex:'Un altro esempio: in una calcolatrice, chi conta è un chip nascosto sotto i tasti. I tasti servono a far entrare i numeri, lo schermo a farli uscire.',
  ok:'Giusto: i calcoli li fa il processore.'}];

/* Un disegno da esplorare e poi da usare per la verifica.
   G = contenitore; o = { svg, parts, checks, star, show(id) -> HTML della spiegazione, done }. */
function explore(G, o) {
  const { give, hasStar } = LI, ids = Object.keys(o.parts), seen = {};
  G.innerHTML = `<div class="pcwrap"><div>${o.svg}<div class="seenbar" role="group" aria-label="I pezzi del disegno"></div></div>
    <div><div class="detail pdet" aria-live="polite"></div><div class="row"><button class="btn" hidden>Ho visto tutto: verifica</button></div></div></div>`;
  const det = G.querySelector('.pdet'), go = G.querySelector('.row .btn'), svg = G.querySelector('svg');
  let mode = 'explore', ci = 0, errs = 0;
  // I nomi sotto il disegno sono anche pulsanti grandi: sul telefono i pezzi disegnati sono piccoli.
  G.querySelector('.seenbar').innerHTML = ids.map(i => `<button data-p="${i}"><span class="ck" aria-hidden="true"></span>${o.parts[i].name}</button>`).join('');
  G.querySelectorAll('.seenbar button').forEach(b => { b.onclick = () => pick(b.dataset.p); });
  const bar = () => G.querySelectorAll('.seenbar button').forEach(b => { const ok = !!seen[b.dataset.p]; b.classList.toggle('ok', ok); b.querySelector('.ck').textContent = ok ? '✓ ' : ''; });
  const V = LI.checkSteps(det, { total: o.checks.length, question: i => `<p>${o.checks[i].q}</p>` });
    const ask = () => { det.style.borderLeftColor = 'var(--star)'; V.start(); };
  const see = () => { const r = det.getBoundingClientRect(); if (r.top > innerHeight - 80 || r.bottom < 0) det.scrollIntoView({ block: 'nearest' }); };
  const pick = id => {
    if (mode === 'explore') {
      seen[id] = 1; LI.pcSvg.mark(svg, id, seen); bar();
      det.style.borderLeftColor = 'var(--cc)'; det.innerHTML = o.show(id);
      const all = ids.every(i => seen[i]);
      if (all && go.hidden) { go.hidden = false; det.innerHTML += '<p class="howto">Hai visto tutti i pezzi. Quando vuoi, premi «Ho visto tutto: verifica».</p>'; }
      return see();
    }
    const c = o.checks[ci];
    if (c.a.includes(id)) {
      LI.pcSvg.mark(svg, id, seen); ci++; errs = 0;
      if (ci < o.checks.length) { V.right(c.ok); return see(); }
      mode = 'explore'; give(o.star); go.hidden = false;
      V.right(c.ok); V.done(`${o.done}`); return see();
    }
    errs++; LI.pcSvg.mark(svg, id, seen);
    const name = o.parts[id].name;
    if (errs === 1) V.wrong(`<b>${name}</b>: non ancora. ${c.why[id] || ''}<br>${c.ex}`);
    else { LI.pcSvg.mark(svg, c.a[0], seen); V.wrong(`<b>${name}</b>: no. ${c.why[id] || ''}<br>Nel disegno ora è evidenziata la risposta giusta: <b>${o.parts[c.a[0]].name}</b>. Clicca tu quel pezzo.`); }
    see();
  };
  go.onclick = () => { mode = 'check'; ci = 0; errs = 0; go.hidden = true; LI.pcSvg.mark(svg, null, seen); ask(); svg.querySelector('.part[tabindex]').focus(); };
  LI.pcSvg.wire(G, pick);
  if (hasStar(o.star)) ids.forEach(i => { seen[i] = 1; });
  bar(); LI.pcSvg.mark(svg, null, seen);
  det.innerHTML = o.start;
  go.hidden = !ids.every(i => seen[i]);
}

LI.mission('computer', {
  id: 'm1', num: 1, nav: 'I pezzi', title: 'Com\'è fatto un computer',
  desc: 'Fuori: monitor, tastiera, mouse, casse. Dentro: processore, RAM, disco e gli altri pezzi.',
  html: String.raw`
 <h1>Missione 1 · Com'è fatto un computer</h1>
 <div class="goals"><h3>Cosa imparerai</h3><ul>
  <li>Quali pezzi del computer vedi sulla scrivania, e quale è il computer vero.</li>
  <li>Cosa c'è <b>dentro</b> il computer.</li>
  <li>Cosa fa ogni pezzo, e dove sono i tuoi file mentre lavori e quando spegni.</li></ul></div>

 <h2>Sulla scrivania</h2>
 <p>Questo è un computer da scrivania. Clicca su ogni pezzo.</p>
 <div id="g-fuori"></div>

 <div class="card lock" data-until="pc-fuori"><p style="margin:0">La parte successiva si apre quando finisci <b>Sulla scrivania</b>, qui sopra.</p></div>
 <div data-after="pc-fuori">
  <h2>Dentro il case</h2>
  <p>Abbiamo tolto il fianco del case. Per capire cosa fa ogni pezzo useremo una cucina: il computer è come la <b>cucina di un ristorante</b>. Clicca su ogni pezzo.</p>
  <div id="g-dentro"></div>
 </div>

 <div data-after="pc-dentro">
 <details class="deep"><summary>Approfondimento · per chi ragiona con i numeri</summary><div>
  <p>Ogni pezzo è un compromesso tra <b>quanto contiene</b> e <b>quanto è veloce</b>. Valori tipici di un computer di oggi:</p>
  <div class="scroll"><table style="border-collapse:collapse;margin:8px 0" cellpadding="7">
   <tr><th align="left">Dove</th><th align="left">Quanto contiene</th><th align="left">Tempo per arrivare a un dato</th></tr>
   <tr><td>dentro il processore</td><td>pochi kilobyte</td><td>meno di un miliardesimo di secondo (1 ns)</td></tr>
   <tr><td>RAM</td><td>8–32 GB</td><td>circa 100 ns</td></tr>
   <tr><td>disco SSD</td><td>0,5–2 TB</td><td>circa 0,1 ms: mille volte la RAM</td></tr>
   <tr><td>disco a piatti (HDD)</td><td>1–8 TB</td><td>circa 10 ms: centomila volte la RAM</td></tr></table></div>
  <p>Il processore lavora a 3–5 GHz: miliardi di passi al secondo. Per questo aspettare il disco è così costoso, e i programmi si copiano in RAM prima di partire.</p>
  <p><b>Perché la RAM si svuota.</b> La RAM più comune (DRAM) tiene ogni bit come carica in un condensatore minuscolo. Il condensatore si scarica in pochi centesimi di secondo, quindi il computer lo ricarica di continuo. Senza corrente, niente ricarica: i dati spariscono. Un disco SSD invece intrappola le cariche in modo che restino per anni; un disco a piatti usa la magnetizzazione.</p></div></details>

 <div class="remember"><h3>Ricorda</h3><ul>
  <li>Il computer vero è nel <b>case</b>. Monitor, tastiera, mouse e casse sono <b>periferiche</b>: di entrata (da te al computer) o di uscita (dal computer a te).</li>
  <li>Il <b>processore</b> fa i calcoli. La <b>RAM</b> tiene quello che usi adesso e si svuota quando spegni. Il <b>disco</b> conserva i file anche a computer spento.</li>
  <li>La <b>scheda madre</b> collega i pezzi, la <b>scheda video</b> prepara le immagini, l'<b>alimentatore</b> dà la corrente.</li>
  <li>Un lavoro non salvato è solo nella RAM: <b>salva spesso</b>.</li></ul></div>
 </div>
`,
  init() {
    const { $, gameBox } = LI;
    $('#g-fuori').innerHTML = gameBox('pc-fuori', 'm1', 'Sulla scrivania', 'Clicca ogni pezzo del disegno. Quando li hai visti tutti, fai la verifica.');
    explore($('#g-fuori .gb'), {
      svg: LI.pcSvg.outside({ interactive: true }), parts: OUT, checks: OUT_CHECKS, star: 'pc-fuori',
      start: '<p style="margin:0">Comincia da un pezzo qualsiasi: clicca il disegno.</p>',
      show: id => `<h3 style="margin-top:0">${OUT[id].name}</h3><p>${OUT[id].what}</p>${OUT[id].io ? `<p>${IO[OUT[id].io]}</p>` : ''}`,
      done: '<p><b>Hai capito cosa c\'è sulla scrivania.</b> Sotto si è aperta la parte successiva: dentro il case.</p>' });
    $('#g-dentro').innerHTML = gameBox('pc-dentro', 'm1', 'Dentro il case', 'Clicca ogni pezzo del disegno. Quando li hai visti tutti, fai la verifica.');
    explore($('#g-dentro .gb'), {
      svg: LI.pcSvg.inside({ interactive: true }), parts: IN, checks: IN_CHECKS, star: 'pc-dentro',
      start: '<p style="margin:0">Comincia dal pezzo più grande: la scheda verde.</p>',
      show: id => `<h3 style="margin-top:0">${IN[id].name}</h3><p>${IN[id].what}</p><p><b>Nella cucina:</b> ${IN[id].like}</p>`,
      done: '<p><b>Hai capito cosa c\'è dentro il computer.</b> Sotto trovi il riassunto.</p>' });
  },
});
})(typeof window !== 'undefined' ? window : globalThis);
