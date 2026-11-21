/* Prove riutilizzabili: domande a scelta (quiz), classificazione (classify), righe di codice numerate.
   Regole pedagogiche (vedi AGENTS.md): ogni risposta sbagliata ha una spiegazione specifica;
   dopo REVEAL errori sulla stessa domanda mostriamo la risposta giusta, così nessuno resta bloccato. */
(function (root) {
const LI = root.LI;
const REVEAL = 2;

/* Spiegazioni per le risposte sbagliate, registrate dalle missioni:
   q[idStella][indiceDomanda] = { indiceOpzione: 'perché non va' }
   c[idStella] = { d: [cosa vuol dire ogni categoria], h: [indizio per ogni elemento] } */
LI.feedback = LI.feedback || { q: {}, c: {} };

LI.gameBox = (id, missionId, title, howto) => {
  LI.regStar(id, missionId);
  return `<div class="game${LI.hasStar(id) ? ' done' : ''}" data-star="${id}"><h3><span class="star" aria-hidden="true">★</span>${title}</h3>${howto ? `<p class="howto">${howto}</p>` : ''}<div class="gb"></div></div>`;
};

// Controlli sui dati, per chi scrive missioni: un errore qui è un bug della missione, non dello studente.
const check = (id, ok, msg) => { if (!ok) console.error(`[${id}] ${msg}`); };

// Domande a scelta: la stella arriva quando tutte le domande sono risolte.
LI.quiz = (host, id, missionId, title, qs) => {
  host.insertAdjacentHTML('beforeend', LI.gameBox(id, missionId, title, 'Scegli una risposta. Se sbagli, leggi la spiegazione e riprova.'));
  const box = host.lastElementChild.querySelector('.gb');
  const ok = new Array(qs.length).fill(false);
  qs.forEach((q, qi) => {
    check(id, q.a >= 0 && q.a < q.o.length, `domanda ${qi + 1}: risposta giusta fuori dalle opzioni`);
    const xs = Object.assign({}, (LI.feedback.q[id] || [])[qi] || {}, q.x || {});
    q.o.forEach((o, i) => check(id, i === q.a || xs[i], `domanda ${qi + 1}, opzione ${i + 1}: manca la spiegazione dell'errore`));
    const d = document.createElement('div'); d.className = 'q'; let errs = 0;
    d.innerHTML = `<p style="margin:0 0 6px"><b>${qi + 1}.</b> ${q.q}</p><div class="opts">${q.o.map((o, i) => `<button class="opt" data-i="${i}">${o}</button>`).join('')}</div><div class="fb"></div>`;
    const fb = d.querySelector('.fb'), bs = d.querySelectorAll('.opt');
    const solve = () => { bs.forEach(x => x.disabled = true); bs[q.a].classList.add('right'); ok[qi] = true; if (ok.every(Boolean)) LI.give(id); };
    bs.forEach(b => b.onclick = () => {
      const i = +b.dataset.i;
      if (i === q.a) { fb.className = 'fb show ok'; fb.innerHTML = '<b>Giusto.</b> ' + q.w; solve(); return; }
      errs++; b.classList.add('wrong'); b.disabled = true;
      const why = xs[i] || 'Questa risposta non descrive quello che chiede la domanda.';
      fb.className = 'fb show ko';
      if (errs >= REVEAL) { fb.innerHTML = `<b>«${b.innerHTML}» non va bene.</b> ${why}<br><br><b>Ti mostro la risposta giusta:</b> ${q.o[q.a]}<br>${q.w}`; solve(); }
      else fb.innerHTML = `<b>«${b.innerHTML}» non va bene.</b> ${why}<br>Prova un'altra risposta.`;
    });
    if (LI.hasStar(id)) { bs[q.a].classList.add('right'); bs.forEach(x => x.disabled = true); ok[qi] = true; }
    box.appendChild(d);
  });
};

// Classificazione: ogni elemento va in una categoria.
LI.classify = (host, id, missionId, title, howto, cats, items) => {
  host.insertAdjacentHTML('beforeend', LI.gameBox(id, missionId, title, howto));
  const box = host.lastElementChild.querySelector('.gb');
  const ok = new Array(items.length).fill(false);
  const X = LI.feedback.c[id] || {};
  check(id, X.d && X.d.length === cats.length, 'manca la descrizione di ogni categoria (feedback.c.d)');
  check(id, X.h && X.h.length === items.length, 'manca un indizio per ogni elemento (feedback.c.h)');
  items.forEach((it, ii) => {
    check(id, it.c >= 0 && it.c < cats.length, `elemento ${ii + 1}: categoria giusta fuori dall'elenco`);
    const d = document.createElement('div'); d.className = 'citem'; let errs = 0;
    d.innerHTML = `<div>${it.t}</div><div class="opts">${cats.map((c, i) => `<button class="opt" data-i="${i}">${c}</button>`).join('')}</div><div class="fb"></div>`;
    const fb = d.querySelector('.fb'), bs = d.querySelectorAll('.opt');
    const solve = () => { bs.forEach(x => x.disabled = true); bs[it.c].classList.add('right'); ok[ii] = true; if (ok.every(Boolean)) LI.give(id); };
    bs.forEach(b => b.onclick = () => {
      const i = +b.dataset.i;
      if (i === it.c) { fb.className = 'fb show ok'; fb.innerHTML = '<b>Giusto.</b> ' + (it.w || ''); solve(); return; }
      errs++; b.classList.add('wrong'); b.disabled = true;
      const dsc = X.d && X.d[i] ? `«${cats[i]}» vuol dire: ${X.d[i]}. ` : '';
      const hint = (X.h && X.h[ii]) || it.x || '';
      fb.className = 'fb show ko';
      if (errs >= REVEAL) { fb.innerHTML = `<b>Non è «${cats[i]}».</b> ${dsc}<br><br><b>Ti mostro la risposta giusta: «${cats[it.c]}».</b> ${it.w || ''}`; solve(); }
      else fb.innerHTML = `<b>Non è «${cats[i]}».</b> ${dsc}<br><b>Indizio:</b> ${hint} Prova un'altra risposta.`;
    });
    if (LI.hasStar(id)) { bs[it.c].classList.add('right'); bs.forEach(x => x.disabled = true); ok[ii] = true; }
    box.appendChild(d);
  });
};

// Righe di codice numerate; le righe arrivano già come HTML (chi chiama fa esc dove serve).
LI.codeLines = (el, lines, start = 1) => {
  el.innerHTML = lines.map((l, i) => `<div class="ln" data-n="${i + start}"><span class="no">${i + start}</span><span class="tx">${l}</span></div>`).join('');
};
})(typeof window !== 'undefined' ? window : globalThis);
