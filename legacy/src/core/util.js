/* Utilità comuni e registro di progetti e missioni.
   Modulo UMD: nel browser vive in window.LI, in Node in globalThis.LI (per i test). */
(function (root) {
const LI = root.LI = root.LI || {};

// Tutto il testo che finisce in innerHTML e non è scritto da noi passa da qui.
LI.esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
LI.$ = s => document.querySelector(s);
LI.$$ = s => [...document.querySelectorAll(s)];

/* Un progetto è un percorso (es. il corso di C base). Una missione è una sua tappa.
   Gli id e lo storageKey non cambiano mai: i progressi salvati degli studenti li usano. */
LI.projects = LI.projects || {};
LI.project = def => {
  LI.projects[def.id] = Object.assign({ missions: [], glossary: [] }, LI.projects[def.id] || {}, def);
  return LI.projects[def.id];
};
LI.mission = (projectId, def) => {
  const p = LI.projects[projectId] || LI.project({ id: projectId });
  if (p.missions.some(m => m.id === def.id)) throw new Error(`missione duplicata: ${projectId}/${def.id}`);
  p.missions.push(def);
  p.missions.sort((a, b) => a.num - b.num);
  return def;
};

/* Un'area raccoglie i percorsi di una materia (es. «Programmare in C») nell'ordine del programma.
   items: id di un progetto caricato, oppure { title, desc } per un percorso non ancora pronto.
   Il menu iniziale mostra le aree in ordine di num. */
LI.areas = LI.areas || [];
LI.area = def => { LI.areas.push(def); LI.areas.sort((a, b) => a.num - b.num); return def; };

/* I numeri grandi letti a parole, per capirne la grandezza: 4294967295 -> «circa 4 miliardi».
   LI.num(n) = il numero con i punti delle migliaia e il segno meno vero, più la lettura a parole se serve.
   Accetta numeri e BigInt (oltre 2^53 servono i BigInt). Sotto mille non aggiunge niente. */
const SCALE = [[10n ** 18n, 'un miliardo di miliardi', 'miliardi di miliardi'], [10n ** 15n, 'un milione di miliardi', 'milioni di miliardi'],
  [10n ** 12n, 'mille miliardi', 'mila miliardi'], [10n ** 9n, 'un miliardo', 'miliardi'], [10n ** 6n, 'un milione', 'milioni'], [10n ** 3n, 'mille', 'mila']];
LI.circa = n => {
  let v = BigInt(n); const neg = v < 0n; if (neg) v = -v;
  const s = SCALE.find(([u]) => v >= u); if (!s) return '';
  const q = (v * 10n / s[0] + 5n) / 10n; // arrotondato all'unità
  return `circa ${neg ? 'meno ' : ''}${q === 1n ? s[1] : `${q} ${s[2]}`}`;
};
LI.num = n => {
  const v = BigInt(n), c = LI.circa(v);
  const t = (v < 0n ? -v : v).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `${v < 0n ? '−' : ''}${t}${c ? ` <span class="circa">(${c})</span>` : ''}`;
};

// Funzioni da eseguire dopo che l'HTML delle missioni è nella pagina (componenti con data-*).
LI.bootHooks = LI.bootHooks || [];
LI.onBoot = fn => LI.bootHooks.push(fn);

if (typeof module !== 'undefined') module.exports = LI;
})(typeof window !== 'undefined' ? window : globalThis);
