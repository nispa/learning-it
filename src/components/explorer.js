/* Esploratore di cartelle: terminale (LI.shell) + mappa che si scopre esplorando + compiti con stelle.
   Uso: LI.explorer(elemento, {
     mission: 'm0',
     make: () => ({ root, home, writable }),   // albero nuovo a ogni «Rimetti tutto come all'inizio»
     start: 'testo della prima spiegazione',
     groups: [{ star: 'id-stella', title: 'titolo', tasks: [{ text, hint, check(ev, sh) }] }]
   })
   check riceve l'evento dell'ultimo comando e la shell; un compito fatto resta fatto.
   Disposizione pensata per non far scorrere la pagina: dall'alto in basso
   il compito di adesso (uno solo), il terminale, la spiegazione di cosa è successo. A destra la mappa.
   L'elenco completo dei compiti è chiuso in «Tutti i compiti». */
(function (root) {
const LI = root.LI;

LI.explorer = (el, o) => {
  const esc = LI.esc;
  o.groups.forEach(g => LI.regStar(g.star, o.mission));
  el.innerHTML = `<div class="cstep now xcur" aria-live="polite"></div>
   <div class="sim"><div>
     <div class="term xterm" style="min-height:260px"><div class="out"></div><div class="inl"><span class="info xpr"></span><input aria-label="Comando" autocomplete="off" autocapitalize="off" spellcheck="false"></div></div>
     <div class="note" aria-live="polite">${o.start || ''}</div></div>
    <div class="mem"><h4>Mappa</h4><div class="tree"></div></div></div>
   <details class="xall"><summary>Tutti i compiti</summary>
    <div class="grid2" style="margin-top:10px">${o.groups.map(g => `<div class="game${LI.hasStar(g.star) ? ' done' : ''}" data-star="${g.star}" style="margin:0"><h3><span class="star" aria-hidden="true">★</span>${g.title}</h3><ul class="tasks"></ul></div>`).join('')}</div></details>
   <div class="row"><button class="btn ghost xreset">Rimetti tutto come all'inizio</button></div>`;
  const term = el.querySelector('.xterm'), outEl = term.querySelector('.out'), inp = term.querySelector('input');
  const noteEl = el.querySelector('.note'), treeEl = el.querySelector('.tree'), lists = el.querySelectorAll('.tasks'), cur = el.querySelector('.xcur');
  let sh, done, hist = [], hp = 0, justDone = null;

  const print = ls => { for (const l of ls) { const d = document.createElement('div'); d.className = l.cls; d.innerHTML = l.html; outEl.appendChild(d); } term.scrollTop = term.scrollHeight; };

  const drawTree = () => {
    const S = sh.state, cw = sh.PS(S.cwd);
    const rec = (n, a) => `<ul>${Object.keys(n.c).sort((x, y) => (n.c[y].t === 'd') - (n.c[x].t === 'd') || x.localeCompare(y)).map(k => {
      const c = n.c[k], ar = [...a, k], P = sh.PS(ar);
      if (c.t !== 'd') return `<li class="f">${esc(k)}</li>`;
      const open = sh.pre(ar, S.cwd) || S.open.has(P), here = P === cw;
      return `<li><span class="d${here ? ' here' : ''}">${esc(k)}/</span>${here ? ' <span class="x">← sei qui</span>' : ''}${open ? (Object.keys(c.c).length ? rec(c, ar) : '<ul><li class="x">(vuota)</li></ul>') : ' <span class="x">…</span>'}</li>`;
    }).join('')}</ul>`;
    treeEl.innerHTML = `<ul><li><span class="d${cw === '/' ? ' here' : ''}">/</span> <span class="x">(radice)</span>${cw === '/' ? ' <span class="x">← sei qui</span>' : ''}${rec(S.root, [])}</li></ul>`;
  };

  const isDone = (gi, ti) => done.has(gi + '.' + ti) || LI.hasStar(o.groups[gi].star);

  // Il compito di adesso: il primo non fatto. Sopra, il compito appena fatto (così si capisce che si va avanti).
  const drawCurrent = () => {
    let gi = -1, ti = -1;
    o.groups.some((g, a) => g.tasks.some((t, b) => { if (!isDone(a, b)) { gi = a; ti = b; return true; } return false; }));
    const prev = justDone ? `<div class="fb show ok" style="margin:0 0 8px">✓ Fatto: ${justDone}</div>` : '';
    if (gi < 0) {
      cur.className = 'cstep ok xcur';
      cur.innerHTML = prev + '<p class="cstep-h"><span>Tutti i compiti</span><b class="cstep-tag">✓ fatto</b></p><p style="margin:0"><b>Hai fatto tutti i compiti.</b> Puoi continuare a provare i comandi, se vuoi.</p>';
      return;
    }
    const g = o.groups[gi], t = g.tasks[ti];
    const dots = g.tasks.map((x, b) => `<span class="${isDone(gi, b) ? 'ok' : b === ti ? 'now' : ''}" aria-hidden="true"></span>`).join('');
    cur.className = 'cstep now xcur';
    cur.innerHTML = prev + `<p class="cstep-h"><span>${g.title} · compito ${ti + 1} di ${g.tasks.length}</span><b class="cstep-tag">adesso tocca a te</b></p>
      <p class="xtxt">${t.text}</p><div class="xdots">${dots}</div>
      <details><summary>Suggerimento</summary><code>${esc(t.hint)}</code></details>`;
  };

  const drawTasks = () => {
    // I suggerimenti aperti restano aperti quando la lista si ridisegna.
    const keep = new Set([...el.querySelectorAll('.tasks details[open]')].map(d => d.dataset.k));
    o.groups.forEach((g, gi) => {
      lists[gi].innerHTML = g.tasks.map((t, ti) => { const k = gi + '.' + ti, ok = isDone(gi, ti);
        return `<li class="${ok ? 'ok' : ''}"><span class="ck">${ok ? '✓' : ''}</span><span class="tx">${t.text}</span><details data-k="${k}"${keep.has(k) ? ' open' : ''}><summary>Suggerimento</summary><code>${esc(t.hint)}</code></details></li>`; }).join('');
    });
    drawCurrent();
  };

  const check = ev => {
    justDone = null;
    o.groups.forEach((g, gi) => {
      g.tasks.forEach((t, ti) => { const k = gi + '.' + ti; if (!done.has(k) && t.check(ev, sh, k => done.has(gi + '.' + k))) { done.add(k); justDone = t.text; } });
      if (g.tasks.every((t, ti) => done.has(gi + '.' + ti))) LI.give(g.star);
    });
  };

  const reset = () => { sh = LI.shell(o.make()); done = new Set(); justDone = null; outEl.innerHTML = ''; term.querySelector('.xpr').textContent = sh.prompt(); drawTree(); drawTasks(); };

  inp.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      const v = inp.value; if (v.trim()) hist.push(v); hp = hist.length; inp.value = '';
      const r = sh.run(v);
      if (r.ev.clear) outEl.innerHTML = ''; else print(r.lines);
      noteEl.innerHTML = r.note || '&nbsp;';
      term.querySelector('.xpr').textContent = sh.prompt();
      check(r.ev); drawTree(); drawTasks();
    } else if (e.key === 'Tab') { e.preventDefault(); const r = sh.tab(inp.value); inp.value = r.value; print(r.lines); }
    else if (e.key === 'ArrowUp') { if (hp > 0) { hp--; inp.value = hist[hp]; } e.preventDefault(); }
    else if (e.key === 'ArrowDown') { if (hp < hist.length) { hp++; inp.value = hist[hp] || ''; } e.preventDefault(); }
  });
  term.addEventListener('click', () => inp.focus());
  el.querySelector('.xreset').onclick = () => { reset(); noteEl.innerHTML = 'Tutto è tornato come all\'inizio. Le stelle che hai già preso restano.'; };
  reset();
};
})(typeof window !== 'undefined' ? window : globalThis);
