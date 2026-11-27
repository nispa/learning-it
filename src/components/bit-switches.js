/* Una fila di interruttori, cioè di bit, con il loro peso sopra (8 4 2 1). Si prova liberamente,
   poi la verifica: «fai il numero…» e «Controlla». Al primo errore: cosa hai fatto, perché non va, un esempio
   diverso; al secondo si illuminano gli interruttori giusti e lo studente li accende da solo.
   Durante la verifica la riga sotto gli interruttori mostra solo i bit, non la somma (darebbe la risposta).
   G = contenitore; o = {
     star, n (quanti bit), hex (mostra anche l'esadecimale), signed (il primo bit vale −2^(n−1): complemento a due),
     tasks: [{ t: numero da fare, q: HTML della domanda, ok: frase in più se giusto }],
     tip: HTML del consiglio al primo errore (oppure t -> HTML), ex: t -> HTML dell'esempio diverso, done: HTML finale,
     both: con signed, fuori dalla verifica mostra anche la lettura senza segno degli stessi bit }.
   LI.bitSwitches.bits(t, n) = i bit di t su n bit (anche negativi, in complemento a due): logica pura, con test. */
(function (root) {
const LI = root.LI;
const hex = v => v.toString(16).toUpperCase();
const num = w => (w < 0 ? `−${-w}` : `${w}`); // il segno meno tipografico si legge meglio del trattino

const bits = (t, n) => { const u = ((t % 2 ** n) + 2 ** n) % 2 ** n; return [...Array(n)].map((_, i) => (u >> (n - 1 - i)) & 1); };

LI.bitSwitches = (G, o) => {
  const { give, hasStar } = LI, n = o.n;
  const W = [...Array(n)].map((_, i) => (o.signed && i === 0 ? -1 : 1) * 2 ** (n - 1 - i));
  let on = W.map(() => 0), ti = 0, errs = 0, checking = false;
  G.innerHTML = `<div class="bitrow${n > 4 ? ' many' : ''}" role="group" aria-label="${n} interruttori, cioè ${n} bit">${W.map((w, i) =>
    `<div class="bitcol"><span class="w${w < 0 ? ' neg' : ''}" aria-hidden="true">${num(w)}</span><button class="bitsw" data-i="${i}" aria-pressed="false" aria-label="Interruttore che vale ${num(w)}">0</button></div>`).join('')}</div>
    <p class="bitval" aria-live="polite"></p>
    <div class="row"><button class="btn bgo">Ho provato: verifica</button><button class="btn bchk" hidden>Controlla</button></div>
    <div class="detail bdet" aria-live="polite"></div>`;
  const det = G.querySelector('.bdet'), go = G.querySelector('.bgo'), chk = G.querySelector('.bchk');
  const val = () => on.reduce((s, b, i) => s + b * W[i], 0);
  const sum = () => { const p = W.filter((w, i) => on[i]).map(num); return p.length ? p.join(' + ') : 'niente acceso'; };
  const draw = () => {
    G.querySelectorAll('.bitsw').forEach((b, i) => { b.textContent = on[i]; b.classList.toggle('on', !!on[i]); b.setAttribute('aria-pressed', on[i] ? 'true' : 'false'); });
    const v = val();
    // Durante la verifica la somma non si vede: il conto lo fa lo studente con i pesi scritti sopra.
    G.querySelector('.bitval').innerHTML = checking
      ? `<span class="mono">${on.join('')}</span> = <b>?</b> <span class="howto">Fai il conto con i pesi scritti sopra. Il risultato lo vedi quando premi «Controlla».</span>`
      : `<span class="mono">${on.join('')}</span> = ${sum()} = <b>${num(v)}</b>` + (o.hex ? ` · in esadecimale: <b class="mono">${hex(v)}</b>` : '')
        + (o.both ? `<br><span class="howto">Gli stessi bit letti senza segno: <b>${on.reduce((s, b, i) => s + b * Math.abs(W[i]), 0)}</b></span>` : '');
  };
  const V = LI.checkSteps(det, { total: o.tasks.length, question: i => `<p>${o.tasks[i].q}</p>` });
  G.querySelectorAll('.bitsw').forEach(b => { b.onclick = () => { const i = +b.dataset.i; on[i] = 1 - on[i]; b.classList.remove('hint'); draw(); }; });
  go.onclick = () => {
    ti = 0; errs = 0; checking = true; on = on.map(() => 0); draw(); go.hidden = true; chk.hidden = false;
    det.style.borderLeftColor = 'var(--star)'; V.start(); G.querySelector('.bitsw').focus();
  };
  chk.onclick = () => {
    const t = o.tasks[ti], v = val();
    if (v === t.t) {
      G.querySelectorAll('.bitsw').forEach(b => b.classList.remove('hint'));
      ti++; errs = 0;
      const last = V.right(`Giusto: ${sum()} = ${num(v)}. ${t.ok || ''}`);
      on = on.map(() => 0); draw();
      if (!last) return;
      checking = false; draw(); chk.hidden = true; go.hidden = false; go.textContent = 'Rifai la verifica';
      give(o.star); V.done(o.done); return;
    }
    errs++;
    const name = o.hex ? `<b class="mono">${hex(v)}</b> (cioè ${v})` : `<b>${num(v)}</b>`;
    const why = v > t.t ? 'È troppo.' : 'È troppo poco.';
    if (errs === 1) return V.wrong(`Hai fatto ${name}. ${why} ${typeof o.tip === 'function' ? o.tip(t.t) : o.tip}<br>${o.ex(t.t)}`);
    // Al secondo errore si illuminano gli interruttori giusti: lo studente li accende da solo.
    const b = bits(t.t, n);
    G.querySelectorAll('.bitsw').forEach((x, i) => x.classList.toggle('hint', !!b[i]));
    V.wrong(`Hai fatto ${name}. ${why} Gli interruttori da accendere ora sono evidenziati: ${W.filter((w, i) => b[i]).map(num).join(' + ')} = ${num(t.t)}. Accendili tu, poi premi «Controlla».`);
  };
  if (hasStar(o.star)) go.textContent = 'Rifai la verifica';
  draw();
  det.innerHTML = '<p style="margin:0">Accendi e spegni gli interruttori. Guarda il numero che cambia. Quando hai capito, premi «Ho provato: verifica».</p>';
};
LI.bitSwitches.bits = bits;
})(typeof window !== 'undefined' ? window : globalThis);
