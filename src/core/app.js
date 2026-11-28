/* Interfaccia. Senza ?progetto= nell'indirizzo mostra il menu iniziale con tutto il programma.
   Con ?progetto=<id> costruisce intestazione, menu, pagine delle missioni e glossario di quel progetto,
   avvia le missioni e gestisce la navigazione con #missione nell'indirizzo. */
(function (root) {
const LI = root.LI;
if (typeof document === 'undefined') return; // in Node (test) non c'è interfaccia

const LAST = 'learning-it-ultimo-progetto';
const MENU = '?'; // stesso file, senza progetto: funziona anche da file://

/* Testo grande: vale per tutti i progetti e per il menu.
   L'etichetta dice cosa succede se clicchi (più grande / più piccolo): è più chiaro di un pulsante «premuto». */
function bigText() {
  const { $ } = LI, BIG = 'learning-it-testo-grande';
  let big = false; try { big = localStorage.getItem(BIG) === '1'; } catch (e) { /* niente storage */ }
  const set = () => { document.documentElement.classList.toggle('big', big); $('#bigBtn').textContent = big ? 'Testo più piccolo' : 'Testo più grande'; };
  set();
  $('#bigBtn').onclick = () => { big = !big; set(); try { localStorage.setItem(BIG, big ? '1' : '0'); } catch (e) { /* idem */ } };
}

function bootMenu() {
  const { $, esc } = LI;
  const tot = LI.progress.totals();
  let last = null; try { last = LI.projects[localStorage.getItem(LAST)]; } catch (e) { /* idem */ }
  const got = Object.values(LI.projects).reduce((s, p) => s + LI.progress.peek(p.storageKey, p.id), 0);
  document.title = 'Learning IT';

  $('#top').innerHTML = `<div class="top">
   <a class="brand" href="${MENU}">Learning IT</a>
   <div class="meter" aria-label="Stelle raccolte in tutti i percorsi"><span aria-hidden="true">★</span><b>${got} ${got === 1 ? 'stella raccolta' : 'stelle raccolte'}</b></div>
   <div class="row" style="margin:0"><button class="tool" id="bigBtn">Testo più grande</button></div></div>`;

  const card = (it, n) => {
    const p = typeof it === 'string' && LI.projects[it];
    if (!p) return `<div class="mcard soon"><div class="num">Percorso ${n}</div><h3>${esc(it.title)}</h3><div>${esc(it.desc)}</div><span class="badge">In arrivo</span></div>`;
    const k = LI.progress.peek(p.storageKey, p.id), t = tot[p.id];
    return `<a class="mcard" href="?progetto=${p.id}"><div class="num">Percorso ${n} · ${p.missions.length} missioni</div><h3>${p.title}</h3><div>${p.desc || ''}</div>
      <div class="st">★ ${k}${t ? ' / ' + t : ''}</div>${t && k >= t ? '<span class="badge">Completato</span>' : ''}</a>`;
  };

  $('#main').innerHTML = `<section class="view on">
   <h1 tabindex="-1" id="menuTitle">Il programma</h1>
   <p class="lead">Qui c'è tutto quello che studierai, diviso in <b>aree</b>. Ogni area ha dei <b>percorsi</b>, uno dopo l'altro. Ogni percorso ha delle <b>missioni</b>.</p>
   ${last ? `<div class="card row" id="lastCard" style="border:2px solid var(--star);justify-content:space-between"><p style="margin:0">L'ultima volta eri qui: <a href="?progetto=${last.id}">${last.title}</a>.</p>
    <button class="btn ghost" id="lastHide">Togli questo avviso</button></div>` : ''}
   <div class="card"><h3 style="margin-top:0">Come leggere questa pagina</h3>
    <ul><li>Fai i percorsi in ordine: ogni percorso usa quello che hai imparato nei percorsi prima.</li>
    <li>Clicca su una scheda per aprire il percorso. Da ogni percorso puoi tornare qui con il link «Menu».</li>
    <li>Le schede tratteggiate con scritto <b>In arrivo</b> sono percorsi non ancora pronti. Non si possono aprire.
     Se nel loro nome c'è una parola che non conosci, va bene: la imparerai quando ci arrivi.</li></ul></div>
   ${LI.areas.map(a => `<section class="area" aria-labelledby="area-${a.id}">
     <h2 id="area-${a.id}"><span class="n" aria-hidden="true">${a.num}</span>Area ${a.num} · ${a.title}</h2>
     <p>${a.desc}</p><div class="missions">${a.items.map((it, i) => card(it, i + 1)).join('')}</div></section>`).join('')}
  </section>`;
  $('#foot').innerHTML = 'Contenuti tratti e semplificati dalla dispensa <a href="https://github.com/TheBitPoets/2cornot2c">2cornot2c</a>.';
  // L'avviso torna la prossima volta che apri un percorso: ricorda sempre l'ultimo aperto.
  if (last) $('#lastHide').onclick = () => { try { localStorage.removeItem(LAST); } catch (e) { /* idem */ } $('#lastCard').remove(); $('#menuTitle').focus(); };
  bigText();
}

function bootProject(P) {
  const { $, $$ } = LI;
  LI.current = P;
  LI.progress.load(P.storageKey);
  try { localStorage.setItem(LAST, P.id); } catch (e) { /* idem */ }
  document.title = P.title;

  $('#top').innerHTML = `<div class="top">
   <a class="brand" href="#home">${P.title}</a>
   <div class="meter" aria-label="Stelle raccolte"><span aria-hidden="true">★</span><div class="bar"><i id="bar"></i></div><b id="count">0 / 0</b></div>
   <div class="row" style="margin:0"><button class="tool" id="bigBtn">Testo più grande</button><button class="tool" id="resetBtn">Azzera stelle</button></div></div>
  <nav class="tabs" aria-label="Missioni"><a href="${MENU}"><span aria-hidden="true">←</span> Menu</a><a href="#home" data-v="home">Inizio</a>${P.missions.map(m => `<a href="#${m.id}" data-v="${m.id}"><span class="n">${m.num}</span>${m.nav}</a>`).join('')}${P.glossary.length ? '<a href="#glossario" data-v="glossario">Glossario</a>' : ''}</nav>`;

  // Come funziona una missione: una riga sola, uguale in tutti i percorsi (regola 5), al posto dei riquadri ripetuti.
  const HOWIT = '<p class="howit"><b>Come funziona.</b> In ogni missione: segui con «Avanti» o usa il disegno → verifica, cliccando → prova sul computer vero → «Ricorda». Nessun tempo limite: se sbagli, leggi perché; al secondo errore la risposta si illumina. Ogni prova completa vale una stella <span aria-hidden="true" style="color:#c99a00">★</span>.</p>';
  $('#main').innerHTML =
    `<section class="view" id="v-home">${P.home || ''}${HOWIT}<div class="missions" id="mlist"></div></section>` +
    P.missions.map(m => `<section class="view" id="v-${m.id}">${m.html}<nav class="nextnav" data-m="${m.id}" aria-label="Avanti"></nav></section>`).join('') +
    (P.glossary.length ? `<section class="view" id="v-glossario"><h1>Glossario</h1>
      <p class="lead">Tutte le parole tecniche usate nelle missioni, spiegate in modo semplice. Scrivi una parola per cercarla.</p>
      <input class="gsearch" id="gq" type="search" placeholder="Cerca una parola…" aria-label="Cerca nel glossario"><dl class="gl" id="glist"></dl></section>` : '');
  $('#foot').innerHTML = P.footer || '';

  LI.bootHooks.forEach(fn => fn());
  // Una missione che si rompe non deve bloccare le altre.
  for (const m of P.missions) { try { if (m.init) m.init(); } catch (e) { console.error(`missione ${m.id}:`, e); } }

  /* Glossario: le parole del progetto più quelle dei progetti che usa (uses), con il link
     alla missione che le spiega, anche se sta in un altro progetto. */
  if (P.glossary.length) {
    const words = [P.id, ...(P.uses || [])].flatMap(id => (LI.projects[id] ? LI.projects[id].glossary : []).map(g => [...g, id]));
    const link = (mid, pid) => {
      const Q = LI.projects[pid], m = Q.missions.find(x => x.id === mid);
      if (!m) return '';
      return pid === P.id ? `<a href="#${mid}">Missione ${m.num}</a>` : `<a href="?progetto=${pid}#${mid}">${Q.title}, missione ${m.num}</a>`;
    };
    const draw = () => {
      const q = $('#gq').value.trim().toLowerCase();
      const L = words.slice().sort((x, y) => x[0].localeCompare(y[0], 'it', { sensitivity: 'base' }))
        .filter(g => !q || (g[0] + ' ' + g[1]).toLowerCase().includes(q));
      $('#glist').innerHTML = L.length ? L.map(g => `<dt>${g[0]}</dt><dd>${g[1]} ${link(g[2], g[3])}</dd>`).join('')
        : '<dd>Nessuna parola trovata. Prova a scrivere solo l\'inizio della parola.</dd>';
    };
    $('#gq').addEventListener('input', draw); draw();
  }

  // Stelle e schede delle missioni nella pagina iniziale
  LI.refresh = () => {
    const c = LI.count();
    LI.progress.saveTotal(P.id, Object.keys(LI.progress.all)); // per il menu iniziale
    // Si passa avanti dopo aver capito: data-after="stella" si apre con la stella, data-until="stella" si chiude.
    $$('[data-after]').forEach(e => { e.hidden = !LI.hasStar(e.dataset.after); });
    $$('[data-until]').forEach(e => { e.hidden = LI.hasStar(e.dataset.until); });
    $('#count').textContent = c.got + ' / ' + c.total;
    $('#bar').style.width = (c.total ? c.got / c.total * 100 : 0) + '%';
    $('#mlist').innerHTML = P.missions.map(m => {
      const k = LI.count(m.id);
      return `<a class="mcard" href="#${m.id}"><div class="num">Missione ${m.num}</div><h3>${m.title}</h3><div>${m.desc}</div><div class="st">★ ${k.got} / ${k.total}</div>${k.total && k.got === k.total ? '<span class="badge">Completata</span>' : ''}</a>`;
    }).join('');
    // In fondo a ogni missione: avanti alla missione dopo (o al percorso dopo, se è l'ultima).
    // Evidente quando la missione è completata; discreto prima, per chi vuole passare oltre.
    $$('.nextnav').forEach(nav => {
      const i = P.missions.findIndex(m => m.id === nav.dataset.m), k = LI.count(nav.dataset.m);
      const full = k.total > 0 && k.got === k.total, nx = next(i);
      if (!nx) { nav.innerHTML = ''; return; }
      nav.innerHTML = full
        ? `<p class="done-msg">Missione completata!</p><a class="btn next" href="${nx.href}">Vai avanti: ${nx.label} →</a>`
        : `<a class="next-soft" href="${nx.href}">Passa ${nx.to} →</a>`;
    });
  };
  // Dove porta «avanti» dopo la missione i: la missione seguente, o il primo percorso seguente nel programma.
  const next = i => {
    const m = P.missions[i + 1];
    if (m) return { href: '#' + m.id, label: `Missione ${m.num} · ${m.title}`, to: `alla Missione ${m.num} · ${m.title}` };
    const order = LI.areas.flatMap(a => a.items.filter(x => typeof x === 'string' && LI.projects[x]));
    const q = LI.projects[order[order.indexOf(P.id) + 1]];
    return q ? { href: '?progetto=' + q.id, label: 'percorso ' + q.title, to: 'al percorso ' + q.title } : { href: MENU, label: 'menu del programma', to: 'al menu del programma' };
  };

  // Navigazione: #id-missione nell'indirizzo
  const route = () => {
    let v = (location.hash || '#home').slice(1);
    if (!$('#v-' + v)) v = 'home';
    $$('.view').forEach(s => s.classList.toggle('on', s.id === 'v-' + v));
    $$('nav.tabs a').forEach(a => { if (a.dataset.v === v) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    window.scrollTo(0, 0);
  };
  addEventListener('hashchange', route); route();

  bigText();
  let armed = false;
  $('#resetBtn').onclick = () => {
    if (!armed) { armed = true; $('#resetBtn').textContent = 'Sicuro? Clicca ancora'; setTimeout(() => { armed = false; $('#resetBtn').textContent = 'Azzera stelle'; }, 4000); return; }
    LI.progress.clear(); location.reload();
  };
  LI.refresh();
}

function boot() {
  const want = new URLSearchParams(location.search).get('progetto');
  if (!Object.keys(LI.projects).length) { document.body.textContent = 'Nessun progetto caricato.'; return; }
  LI.progress.migrate(Object.values(LI.projects));
  if (want && LI.projects[want]) bootProject(LI.projects[want]); else bootMenu();
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})(typeof window !== 'undefined' ? window : globalThis);
