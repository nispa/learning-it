/* Verifiche una dopo l'altra, come blocchi impilati.
   Ogni domanda è un blocco. Risposta giusta: il blocco diventa verde e resta fermo («✓ fatto»),
   e sotto compare il blocco della domanda dopo. Risposta sbagliata: la spiegazione compare
   dentro il blocco di adesso, al posto di quella di prima.
   Uso: const v = LI.checkSteps(el, { total, question: i => 'HTML della domanda i' });
        v.start(); v.right('Giusto…') -> true quando era l'ultima; v.wrong('perché no…'); v.done('HTML finale'). */
(function (root) {
const LI = root.LI;

LI.checkSteps = (el, o) => {
  let i = 0;
  const cur = () => el.querySelector('.cstep.now');
  const add = () => {
    el.insertAdjacentHTML('beforeend', `<div class="cstep now" aria-live="polite"><p class="cstep-h"><span>Verifica ${i + 1} di ${o.total}</span><b class="cstep-tag">adesso tocca a te</b></p>
      <div class="cstep-q">${o.question(i)}</div><div class="cstep-fb"></div></div>`);
    const b = cur(), r = b.getBoundingClientRect();
    if (r.top > innerHeight - 60 || r.bottom < 0) b.scrollIntoView({ block: 'nearest' });
  };
  return {
    get i() { return i; },
    start() { i = 0; el.innerHTML = ''; add(); },
    right(html) {
      const b = cur(); b.classList.remove('now'); b.classList.add('ok');
      b.querySelector('.cstep-tag').textContent = '✓ fatto';
      b.querySelector('.cstep-fb').innerHTML = `<div class="fb show ok">${html}</div>`;
      i++;
      if (i < o.total) { add(); return false; }
      return true;
    },
    wrong(html) { const b = cur(); if (b) b.querySelector('.cstep-fb').innerHTML = `<div class="fb show ko">${html}</div>`; },
    done(html) { el.insertAdjacentHTML('beforeend', `<div class="cstep-end">${html}</div>`); el.lastElementChild.scrollIntoView({ block: 'nearest' }); },
  };
};
})(typeof window !== 'undefined' ? window : globalThis);
