/* Pezzi comuni a tutte le prove: la cornice di una prova con la sua stella, le righe di codice numerate.
   Le prove vere stanno nei componenti: LI.exploreCheck (disegno da esplorare, poi verifica),
   LI.checkSteps (verifiche a blocchi), LI.explorer, LI.vim. */
(function (root) {
const LI = root.LI;

// La cornice di una prova: titolo, istruzioni, stella. Registra la stella nella missione.
LI.gameBox = (id, missionId, title, howto) => {
  LI.regStar(id, missionId);
  return `<div class="game${LI.hasStar(id) ? ' done' : ''}" data-star="${id}"><h3><span class="star" aria-hidden="true">★</span>${title}</h3>${howto ? `<p class="howto">${howto}</p>` : ''}<div class="gb"></div></div>`;
};

// Righe di codice numerate; le righe arrivano già come HTML (chi chiama fa esc dove serve).
LI.codeLines = (el, lines, start = 1) => {
  el.innerHTML = lines.map((l, i) => `<div class="ln" data-n="${i + start}"><span class="no">${i + start}</span><span class="tx">${l}</span></div>`).join('');
};
})(typeof window !== 'undefined' ? window : globalThis);
