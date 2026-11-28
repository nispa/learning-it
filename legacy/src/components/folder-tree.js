/* Albero di cartelle disegnato, con «tu sei qui» e le cartelle cliccabili (spiegare percorsi e cartelle).
   LI.folderTree.resolve(qui, percorso, casa) -> array di nomi (logica pura, ha i suoi test):
     le stesse regole del terminale: / = dalla radice, ~ = casa, . = qui, .. = sopra.
   LI.folderTree.render(el, { tree, here, sel, pick(arr) }) disegna l'albero:
     tree = { home: { vagrant: {} }, lab: {...} } solo cartelle; here e sel sono array di nomi.
   LI.folderTree.str(arr) -> '/lab/0_intro'. */
(function (root) {
const LI = root.LI;
const str = a => '/' + a.join('/');
const same = (a, b) => !!a && !!b && a.length === b.length && a.every((x, i) => x === b[i]);

function resolve(here, p, home) {
  if (p === undefined || p === '') return here.slice();
  let b;
  if (p.startsWith('/')) b = [];
  else if (p === '~' || p.startsWith('~/')) { b = home.slice(); p = p.slice(1); }
  else b = here.slice();
  for (const s of p.split('/')) { if (!s || s === '.') continue; if (s === '..') { b.pop(); continue; } b.push(s); }
  return b;
}
// Esiste davvero quella cartella nell'albero?
function exists(tree, a) { let n = tree; for (const s of a) { if (!n || !n[s]) return false; n = n[s]; } return true; }

function render(el, o) {
  const esc = LI.esc;
  const node = (name, kids, path) => {
    const isHere = same(path, o.here), isSel = same(path, o.sel);
    const label = path.length ? esc(name) + '/' : '/';
    const tip = path.length ? '' : ' <small>radice</small>';
    return `<li><button class="fnode${isHere ? ' here' : ''}${isSel ? ' sel' : ''}" data-path="${esc(str(path))}"${o.pick ? '' : ' tabindex="-1"'}>
      ${label}${tip}${isHere ? ' <span class="badge">tu sei qui</span>' : ''}</button>
      ${Object.keys(kids).length ? `<ul>${Object.entries(kids).map(([k, v]) => node(k, v, path.concat(k))).join('')}</ul>` : ''}</li>`;
  };
  el.innerHTML = `<div class="ftree"><ul>${node('', o.tree, [])}</ul></div>`;
  if (o.pick) el.querySelectorAll('.fnode').forEach(b => { b.onclick = () => o.pick(b.dataset.path === '/' ? [] : b.dataset.path.slice(1).split('/')); });
}

LI.folderTree = { resolve, exists, render, str, same };
})(typeof window !== 'undefined' ? window : globalThis);
