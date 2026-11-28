/* La memoria disegnata a scatole (percorso «Puntatori, vettori e stringhe»): ogni scatola è una variabile
   o un elemento di un vettore, con l'indirizzo sopra e il nome sotto. Una scatola che contiene un indirizzo
   (un puntatore) ha il colore degli indirizzi (--addr). Sotto la scatola a cui punta c'è «↑ nome»: è la
   freccia della dispensa, scritta come testo così va a capo bene anche sul telefono.

   LI.memBoxes(cells, label) -> HTML. cells = [{ a, n, v, id, ptr, ro, out, hi }]:
     a    indirizzo (testo, es. '0x1000'),     n  nome (es. 'voto', 'gol[0]'),
     v    valore (testo; undefined = la variabile non c'è ancora),
     id   la scatola è un pezzo cliccabile di LI.exploreCheck (data-p),
     ptr  contiene un indirizzo,   ro  fa parte di un letterale stringa (sola lettura),
     out  è fuori dal vettore,     hi  appena cambiata (come in LI.codeTrace).
   In verifica le frecce e gli indirizzi possono dare la risposta: si tolgono con le classi noarrow e noaddr
   sul contenitore (vedi css/app.css), senza ridisegnare, così i pezzi restano collegati.
   LI.memBoxes.targets(cells) -> { indice della scatola puntata: [nomi dei puntatori] }   (logica, con test)
   LI.memBoxes.of(layout, v, hi) -> cells: mette in ogni scatola di layout il valore v[nome] (per LI.codeTrace). */
(function (root) {
const LI = root.LI;

const targets = cells => {
  const t = {};
  cells.forEach(c => {
    if (!c.ptr || c.v === undefined) return;
    const i = cells.findIndex(d => d.a === c.v);
    if (i >= 0) (t[i] = t[i] || []).push(c.n);
  });
  return t;
};

LI.memBoxes = (cells, label) => {
  const t = targets(cells), esc = LI.esc;
  return `<div class="mrow" role="group" aria-label="${esc(label || 'La memoria')}">${cells.map((c, i) => {
    const v = c.v === undefined ? '—' : c.v, to = t[i];
    const cls = ['mb', c.ptr && 'ptr', c.ro && 'ro', c.out && 'out', c.hi && 'hi', to && 'to'].filter(Boolean).join(' ');
    const box = c.id ? `<button class="mv part" data-p="${esc(c.id)}" tabindex="0" aria-label="${esc(`${c.n}, valore ${v}`)}">${esc(v)}</button>` : `<div class="mv">${esc(v)}</div>`;
    return `<div class="${cls}"><span class="ma mono">${esc(c.a)}</span>${box}<span class="mn">${esc(c.n)}</span><span class="mto">${to ? '↑ ' + esc(to.join(', ')) : ''}</span></div>`;
  }).join('')}</div>`;
};
LI.memBoxes.targets = targets;
LI.memBoxes.of = (layout, v, hi) => layout.map(c => ({ ...c, v: v[c.n] === undefined ? undefined : String(v[c.n]), hi: [].concat(hi).includes(c.n) }));
})(typeof window !== 'undefined' ? window : globalThis);
