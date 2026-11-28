/* Stelle guadagnate dallo studente, salvate in localStorage con lo storageKey del progetto. */
(function (root) {
const LI = root.LI;
const P = LI.progress = { key: null, stars: {}, all: {} };

P.load = key => {
  P.key = key;
  try { Object.assign(P.stars, JSON.parse(localStorage.getItem(key) || '{}')); } catch (e) { /* storage assente: si gioca lo stesso */ }
};
P.save = () => { try { localStorage.setItem(P.key, JSON.stringify(P.stars)); } catch (e) { /* idem */ } };
P.clear = () => { for (const k of Object.keys(P.stars)) delete P.stars[k]; P.save(); };

/* Per il menu iniziale: stelle prese in un progetto senza caricarlo.
   Il totale si conosce solo dopo che le missioni sono partite, quindi lo ricordiamo
   l'ultima volta che il progetto è stato aperto: l'elenco degli id delle stelle, così le stelle di prove
   tolte (che restano salvate) non si contano. Le versioni vecchie salvavano solo il numero. */
const TOT = 'learning-it-totali';
const saved = () => { try { return JSON.parse(localStorage.getItem(TOT) || '{}'); } catch (e) { return {}; } };
P.totals = () => Object.fromEntries(Object.entries(saved()).map(([p, v]) => [p, Array.isArray(v) ? v.length : v]));
P.peek = (key, projectId) => {
  try {
    const got = Object.keys(JSON.parse(localStorage.getItem(key) || '{}')), ids = saved()[projectId];
    return Array.isArray(ids) ? got.filter(i => ids.includes(i)).length : got.length;
  } catch (e) { return 0; }
};
P.saveTotal = (projectId, ids) => {
  const t = saved(); if (JSON.stringify(t[projectId]) === JSON.stringify(ids)) return;
  t[projectId] = ids; try { localStorage.setItem(TOT, JSON.stringify(t)); } catch (e) { /* idem */ }
};

/* Quando una missione passa da un progetto a un altro, le sue stelle restano salvate sotto il vecchio
   storageKey. Un progetto può dichiarare importStars: { from: 'vecchio storageKey', ids: [...] }:
   le stelle vengono copiate nel nuovo progetto e poi tolte dal vecchio (così non si contano due volte). */
P.migrate = projects => {
  for (const p of projects) {
    const m = p.importStars; if (!m) continue;
    try {
      const old = JSON.parse(localStorage.getItem(m.from) || '{}');
      const ids = m.ids.filter(i => old[i]); if (!ids.length) continue;
      const cur = JSON.parse(localStorage.getItem(p.storageKey) || '{}');
      for (const i of ids) cur[i] = old[i];
      localStorage.setItem(p.storageKey, JSON.stringify(cur)); // prima scrivo il nuovo, poi tolgo dal vecchio
      for (const i of ids) delete old[i];
      localStorage.setItem(m.from, JSON.stringify(old));
    } catch (e) { /* storage assente o rotto: si gioca lo stesso */ }
  }
};

// Ogni prova registra la sua stella: id della stella -> id della missione.
LI.regStar = (id, missionId) => { P.all[id] = missionId; };
LI.hasStar = id => !!P.stars[id];
LI.give = id => {
  if (!P.stars[id]) { P.stars[id] = 1; P.save(); }
  const g = typeof document !== 'undefined' && document.querySelector(`[data-star="${id}"]`);
  if (g) g.classList.add('done');
  if (LI.refresh) LI.refresh();
};
// Stelle totali e prese, per tutto il progetto o per una missione.
LI.count = missionId => {
  const ids = Object.keys(P.all).filter(i => !missionId || P.all[i] === missionId);
  return { got: ids.filter(i => P.stars[i]).length, total: ids.length };
};
})(typeof window !== 'undefined' ? window : globalThis);
