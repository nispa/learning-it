/* Disegni di un computer da scrivania, in SVG, con i colori del tema (chiaro e scuro).
   LI.pcSvg.outside(o) = il computer sulla scrivania (monitor, case, tastiera, mouse, casse).
   LI.pcSvg.inside(o)  = il case aperto (scheda madre, processore, RAM, scheda video, disco, alimentatore).
   Con o.interactive ogni pezzo è un pulsante (tastiera compresa): <g class="part" data-p="id">.
   Il componente disegna e basta: i testi delle spiegazioni li mette la missione. */
(function (root) {
const LI = root.LI;

// Un pezzo: gruppo con nome (per lettori di schermo) e, se interattivo, raggiungibile con Tab.
const part = (o, id, label, body) => o.interactive
  ? `<g class="part" data-p="${id}" tabindex="0" role="button" aria-label="${label}">${body}</g>`
  : `<g class="part" data-p="${id}">${body}</g>`;
const lab = (x, y, t, cls) => `<text x="${x}" y="${y}" class="lbl${cls ? ' ' + cls : ''}" text-anchor="middle">${t}</text>`;
const fan = (cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}" class="fan"/>` +
  [0, 60, 120].map(a => `<line x1="${cx}" y1="${cy - r + 3}" x2="${cx}" y2="${cy + r - 3}" class="blade" transform="rotate(${a} ${cx} ${cy})"/>`).join('');

function keys() { // tasti della tastiera: 4 file di quadratini
  let k = '';
  for (let r = 0; r < 4; r++) for (let c = 0; c < 14; c++) k += `<rect x="${146 + c * 18.5}" y="${272 + r * 11}" width="14" height="8" rx="2" class="key"/>`;
  return k;
}

LI.pcSvg = {
  outside(o = {}) {
    return `<svg class="pcsvg" viewBox="0 0 600 356" role="${o.interactive ? 'group' : 'img'}" aria-label="Un computer da scrivania: monitor, casse, case, tastiera e mouse">
  <path d="M120 190 C 150 230, 400 250, 450 220 M300 225 C 330 240, 420 235, 450 200 M410 290 C 440 280, 445 260, 455 250 M90 200 C 100 250, 300 260, 452 240" class="cable"/>
  ${part(o, 'casse', 'Le casse', `<rect x="40" y="90" width="70" height="110" rx="12" class="body"/><circle cx="75" cy="125" r="13" class="dark"/><circle cx="75" cy="170" r="20" class="dark"/>${lab(75, 222, 'casse')}`)}
  ${part(o, 'monitor', 'Il monitor', `<rect x="140" y="20" width="280" height="175" rx="10" class="body"/><rect x="152" y="32" width="256" height="148" rx="4" class="screen"/>
    <rect x="265" y="195" width="30" height="22" class="body"/><rect x="225" y="215" width="110" height="10" rx="4" class="body"/>${lab(280, 112, 'monitor', 'on-screen')}`)}
  ${part(o, 'case', 'Il case', `<rect x="452" y="40" width="118" height="215" rx="8" class="body"/><circle cx="511" cy="70" r="9" class="dark"/><circle cx="511" cy="70" r="3" class="led"/>
    <rect x="470" y="95" width="82" height="6" rx="3" class="dark"/><rect x="470" y="108" width="82" height="6" rx="3" class="dark"/>
    ${[0, 1, 2, 3, 4].map(i => `<line x1="472" y1="${160 + i * 14}" x2="550" y2="${160 + i * 14}" class="vent"/>`).join('')}${lab(511, 275, 'case')}`)}
  ${part(o, 'tastiera', 'La tastiera', `<rect x="135" y="262" width="270" height="56" rx="8" class="body"/>${keys()}${lab(270, 338, 'tastiera')}`)}
  ${part(o, 'mouse', 'Il mouse', `<rect x="432" y="270" width="40" height="58" rx="20" class="body"/><line x1="452" y1="272" x2="452" y2="292" class="vent"/>${lab(452, 344, 'mouse')}`)}
</svg>`;
  },
  inside(o = {}) {
    const ram = [0, 1, 2, 3].map(i => `<rect x="${318 + i * 16}" y="58" width="10" height="120" rx="2" class="stick"/>` +
      [0, 1, 2, 3].map(j => `<rect x="${319 + i * 16}" y="${66 + j * 27}" width="8" height="16" class="chip"/>`).join('')).join('');
    return `<svg class="pcsvg" viewBox="0 0 600 380" role="${o.interactive ? 'group' : 'img'}" aria-label="Il case aperto: scheda madre, processore, RAM, scheda video, disco, alimentatore">
  <rect x="20" y="12" width="560" height="356" rx="14" class="shell"/>
  ${part(o, 'madre', 'La scheda madre', `<rect x="45" y="35" width="365" height="300" rx="6" class="board"/>
    ${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${70 + i * 8} 300 L${70 + i * 8} 260 L${190 + i * 8} 260" class="trace"/>`).join('')}${lab(120, 322, 'scheda madre')}`)}
  ${part(o, 'cpu', 'Il processore', `<rect x="180" y="55" width="110" height="110" rx="6" class="body"/>${fan(235, 110, 40)}${lab(235, 182, 'processore')}`)}
  ${part(o, 'ram', 'La RAM', `${ram}<rect x="312" y="52" width="72" height="132" rx="4" class="hit"/>${lab(348, 198, 'RAM')}`)}
  ${part(o, 'video', 'La scheda video', `<rect x="70" y="215" width="300" height="42" rx="6" class="body"/>${fan(130, 236, 16)}${fan(190, 236, 16)}<rect x="62" y="210" width="10" height="70" class="dark"/>${lab(290, 241, 'scheda video')}`)}
  ${part(o, 'disco', 'Il disco', `<rect x="440" y="45" width="115" height="70" rx="6" class="body"/><rect x="452" y="57" width="58" height="12" rx="3" class="dark"/>${lab(497, 135, 'disco')}`)}
  ${part(o, 'ali', 'L\'alimentatore', `<rect x="430" y="245" width="130" height="100" rx="6" class="body"/>${fan(495, 290, 30)}${lab(495, 362, 'alimentatore')}`)}
  <path d="M430 270 C 400 270, 400 150, 380 140 M430 300 C 380 310, 300 300, 290 165" class="cable"/>
</svg>`;
  },
  // Collega i pezzi a fn(id): clic, Invio e barra spaziatrice (come un pulsante vero).
  wire(el, fn) {
    el.querySelectorAll('.part[tabindex]').forEach(g => {
      g.addEventListener('click', () => fn(g.dataset.p));
      g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(g.dataset.p); } });
    });
  },
  // Evidenzia un pezzo (sel) e segna quelli già visti (seen).
  mark(el, id, seen) {
    el.querySelectorAll('.part').forEach(g => { g.classList.toggle('sel', g.dataset.p === id); g.classList.toggle('seen', !!(seen && seen[g.dataset.p])); });
  },
};
})(typeof window !== 'undefined' ? window : globalThis);
