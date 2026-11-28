/* Un disegno da esplorare e poi da usare per la verifica (regole 11 e 12 di AGENTS.md).
   Prima si clicca ogni pezzo e si legge cosa fa; quando li hai visti tutti si apre «verifica»:
   domande a blocchi (LI.checkSteps) a cui si risponde cliccando il disegno.
   Al primo errore: perché no, più un esempio diverso. Al secondo: si evidenzia la risposta.

   I pezzi del disegno sono elementi con class="part" data-p="id" tabindex="0" (SVG o HTML):
   li collegano LI.pcSvg.wire e LI.pcSvg.mark, che funzionano con qualunque disegno così.
   G = contenitore; o = {
     svg     HTML del disegno,
     parts   { id: { name } },
     checks  [{ q, a: [id giusti], why: { id: 'perché no' }, ex: 'esempio diverso', ok: 'perché sì' }],
     star    id della stella, data quando tutte le verifiche sono giuste,
     start   HTML iniziale della spiegazione,
     show    id -> HTML della spiegazione del pezzo,
     done    HTML finale, dopo l'ultima verifica,
     bar     false se i pezzi sono già pulsanti grandi (es. file in una cartella HTML): niente fila di nomi sotto,
     wide    true se il disegno è largo (es. la catena delle 4 fasi): la spiegazione va sotto, non a fianco,
     onCheck funzione chiamata quando parte la verifica: toglie dal disegno gli aiuti dell'esplorazione
             (colori, evidenziazioni) che darebbero la risposta,
     need    quanti pezzi bisogna aver visto prima della verifica (di solito tutti) }.
   LI.fileCard(id, icona, nome) = un file o una cartella come pezzo cliccabile, da mettere in <div class="fpic">.
   LI.cardPick([[id, icona, testo]], etichetta) = una fila di cartellini cliccabili con un testo qualsiasi. */
(function (root) {
const LI = root.LI;

/* Cartellini da cliccare con icona e testo (non nomi di file): items = [[id, icona, testo]]. */
LI.cardPick = (items, label) => `<div class="fpic" role="group" aria-label="${label}">${items.map(([id, ic, tx]) => `<button class="fcard part" data-p="${id}" tabindex="0">${ic ? `<span class="ic" aria-hidden="true">${ic}</span>` : ''}<span class="nm tx">${tx}</span></button>`).join('')}</div>`;
LI.fileCard = (id, ic, label) => `<button class="fcard part" data-p="${id}" tabindex="0" aria-label="${label}"><span class="ic" aria-hidden="true">${ic}</span><span class="nm">${id}</span></button>`;

/* Controllo per chi scrive le missioni (regola 3 di AGENTS.md): ogni pezzo che è una risposta sbagliata
   ha la sua spiegazione, e ogni verifica ha l'esempio diverso e la frase della risposta giusta.
   Un errore in console qui è un bug della missione, non dello studente. */
const checkData = (o, ids) => o.checks.forEach((c, i) => {
  const err = m => console.error(`[${o.star}] verifica ${i + 1}: ${m}`);
  c.a.forEach(a => { if (!ids.includes(a)) err(`la risposta «${a}» non è un pezzo del disegno`); });
  ids.filter(id => !c.a.includes(id)).forEach(id => { if (!c.why[id]) err(`manca la spiegazione per «${id}»`); });
  if (!c.ex) err('manca l\'esempio diverso (ex)');
  if (!c.ok) err('manca la frase della risposta giusta (ok)');
});

LI.exploreCheck = (G, o) => {
  const { give, hasStar } = LI, ids = Object.keys(o.parts), seen = {}, name = id => o.parts[id].name;
  checkData(o, ids);
  G.innerHTML = `<div class="pcwrap${o.wide ? ' wide' : ''}"><div>${o.svg}${o.bar === false ? '' : '<div class="seenbar" role="group" aria-label="I pezzi del disegno"></div>'}</div>
    <div><div class="detail pdet" aria-live="polite"></div><div class="row"><button class="btn" hidden>Ho visto tutto: verifica</button></div></div></div>`;
  const det = G.querySelector('.pdet'), go = G.querySelector('.row .btn'), pic = G.querySelector('.pcwrap > div');
  let mode = 'explore', ci = 0, errs = 0;
  // I nomi sotto il disegno sono anche pulsanti grandi: sul telefono i pezzi disegnati sono piccoli.
  if (o.bar !== false) G.querySelector('.seenbar').innerHTML = ids.map(i => `<button data-p="${i}"><span class="ck" aria-hidden="true"></span>${name(i)}</button>`).join('');
  G.querySelectorAll('.seenbar button').forEach(b => { b.onclick = () => pick(b.dataset.p); });
  const bar = () => G.querySelectorAll('.seenbar button').forEach(b => { const ok = !!seen[b.dataset.p]; b.classList.toggle('ok', ok); b.querySelector('.ck').textContent = ok ? '✓ ' : ''; });
  const mark = id => LI.pcSvg.mark(pic, id, seen);
  const V = LI.checkSteps(det, { total: o.checks.length, question: i => `<p>${o.checks[i].q}</p>` });
  // Sul telefono la spiegazione sta sotto il disegno: se non si vede, ci si porta lì.
  const see = () => { const r = det.getBoundingClientRect(); if (r.top > innerHeight - 80 || r.bottom < 0) det.scrollIntoView({ block: 'nearest' }); };
  const pick = id => {
    if (mode === 'explore') {
      seen[id] = 1; mark(id); bar();
      det.style.borderLeftColor = 'var(--cc)'; det.innerHTML = o.show(id);
      if (enough() && go.hidden && !hasStar(o.star)) { go.hidden = false; det.innerHTML += `<p class="howto">${o.need ? 'Quando vuoi' : 'Hai visto tutti i pezzi. Quando vuoi'}, premi «${go.textContent}».</p>`; }
      return see();
    }
    const c = o.checks[ci];
    mark(id);
    if (c.a.includes(id)) {
      ci++; errs = 0;
      if (ci < o.checks.length) { V.right(c.ok); return see(); }
      mode = 'explore'; give(o.star); label(); go.hidden = false;
      V.right(c.ok); V.done(o.done); return see();
    }
    errs++;
    if (errs === 1) V.wrong(`<b>${name(id)}</b>: non ancora. ${c.why[id] || ''}<br>${c.ex}`);
    else { mark(c.a[0]); V.wrong(`<b>${name(id)}</b>: no. ${c.why[id] || ''}<br>Nel disegno ora è evidenziata la risposta giusta: <b>${name(c.a[0])}</b>. Clicca tu quel pezzo.`); }
    see();
  };
  go.onclick = () => {
    mode = 'check'; ci = 0; errs = 0; go.hidden = true; mark(null);
    if (o.onCheck) o.onCheck();
    det.style.borderLeftColor = 'var(--star)'; V.start();
    pic.querySelector('.part[tabindex]').focus();
  };
  // Con la stella la prova è finita: il pulsante serve solo a rifarla, e lo dice.
  const label = () => { go.textContent = hasStar(o.star) ? 'Rifai la verifica' : o.need ? 'Ho capito: verifica' : 'Ho visto tutto: verifica'; };
  // Con tanti pezzi (o.need) basta averne visti alcuni per passare alla verifica.
  const enough = () => ids.filter(i => seen[i]).length >= (o.need || ids.length);
  LI.pcSvg.wire(pic, pick);
  label();
  if (hasStar(o.star)) ids.forEach(i => { seen[i] = 1; }); // chi ha già la stella può rifare la verifica subito
  bar(); mark(null);
  det.innerHTML = o.start;
  go.hidden = !enough();
};
})(typeof window !== 'undefined' ? window : globalThis);
