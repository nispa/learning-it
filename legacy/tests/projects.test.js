/* Controlli su ogni progetto e su ogni missione: campi obbligatori, id unici, collegamenti e comandi esistenti.
   Gli id e lo storageKey sono le chiavi dei progressi salvati: un test li fissa. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const LI = require('./load.js').load();

test('c\'è almeno un progetto', () => assert.ok(Object.keys(LI.projects).length > 0));

test('c-base: storageKey e id delle missioni non sono cambiati', () => {
  const p = LI.projects['c-base'];
  assert.equal(p.storageKey, 'cquest-v1');
  assert.deepEqual(p.missions.map(m => m.id), ['m0', 'm1', 'm2', 'm3', 'm4', 'm5']);
});

test('ambiente: storageKey, id delle missioni e stelle importate non sono cambiati', () => {
  const p = LI.projects['ambiente'];
  assert.equal(p.storageKey, 'learning-it-ambiente-v1');
  assert.deepEqual(p.missions.map(m => m.id), ['m1', 'm2', 'm3', 'm4']);
  assert.deepEqual(p.importStars, { from: 'cquest-v1', ids: ['m0-nav', 'm0-make', 'm0-vim'] });
});

test('computer: storageKey e id delle missioni non sono cambiati', () => {
  const p = LI.projects['computer'];
  assert.equal(p.storageKey, 'learning-it-computer-v1');
  assert.deepEqual(p.missions.map(m => m.id), ['m1', 'm2', 'm3']);
});

test('c-dati: storageKey e id delle missioni non sono cambiati', () => {
  const p = LI.projects['c-dati'];
  assert.equal(p.storageKey, 'learning-it-c-dati-v1');
  assert.deepEqual(p.missions.map(m => m.id), ['m1', 'm2', 'm3', 'm4', 'm5', 'm6']);
});

test('c-flusso: storageKey e id delle missioni non sono cambiati', () => {
  const p = LI.projects['c-flusso'];
  assert.equal(p.storageKey, 'learning-it-c-flusso-v1');
  assert.deepEqual(p.missions.map(m => m.id), ['m1', 'm2', 'm3', 'm4', 'm5', 'm6']);
});

test('c-puntatori: storageKey e id delle missioni non sono cambiati', () => {
  const p = LI.projects['c-puntatori'];
  assert.equal(p.storageKey, 'learning-it-c-puntatori-v1');
  assert.deepEqual(p.missions.map(m => m.id), ['m1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7']);
});

test('c-memoria: storageKey e id delle missioni non sono cambiati', () => {
  const p = LI.projects['c-memoria'];
  assert.equal(p.storageKey, 'learning-it-c-memoria-v1');
  assert.deepEqual(p.missions.map(m => m.id), ['m1', 'm2', 'm3', 'm4', 'm5']);
});

test('c-strutture: storageKey e id delle missioni non sono cambiati', () => {
  const p = LI.projects['c-strutture'];
  assert.equal(p.storageKey, 'learning-it-c-strutture-v1');
  assert.deepEqual(p.missions.map(m => m.id), ['m1', 'm2', 'm3', 'm4', 'm5']);
});

test('c-moduli: storageKey e id delle missioni non sono cambiati', () => {
  const p = LI.projects['c-moduli'];
  assert.equal(p.storageKey, 'learning-it-c-moduli-v1');
  assert.deepEqual(p.missions.map(m => m.id), ['m1', 'm2', 'm3', 'm4', 'm5']);
});

test('asm-base: storageKey e id delle missioni non sono cambiati', () => {
  const p = LI.projects['asm-base'];
  assert.equal(p.storageKey, 'learning-it-asm-base-v1');
  assert.deepEqual(p.missions.map(m => m.id), ['m1', 'm2', 'm3', 'm4', 'm5']);
});

test('informazione: storageKey e id delle missioni non sono cambiati', () => {
  const p = LI.projects['informazione'];
  assert.equal(p.storageKey, 'learning-it-informazione-v1');
  assert.deepEqual(p.missions.map(m => m.id), ['m1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7']);
});

test('sistema-operativo: storageKey e id delle missioni non sono cambiati', () => {
  const p = LI.projects['sistema-operativo'];
  assert.equal(p.storageKey, 'learning-it-sistema-operativo-v1');
  assert.deepEqual(p.missions.map(m => m.id), ['m1', 'm2', 'm3', 'm4', 'm5']);
});

test('cpp-base: storageKey e id delle missioni non sono cambiati', () => {
  const p = LI.projects['cpp-base'];
  assert.equal(p.storageKey, 'learning-it-cpp-base-v1');
  assert.deepEqual(p.missions.map(m => m.id), ['m1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7']);
});

// Un link a un altro progetto si scrive ?progetto=<id>#<missione> (oppure #home, #glossario).
const linkOk = (href, p) => {
  const m = href.match(/^\?progetto=([a-z0-9-]+)#(.+)$/) || href.match(/^#(.*)$/) && [null, p.id, href.slice(1)];
  if (!m) return true; // link esterni
  const q = LI.projects[m[1]];
  return !!q && (m[2] === 'home' || m[2] === 'glossario' || q.missions.some(x => x.id === m[2]));
};

const keys = new Set();
for (const p of Object.values(LI.projects)) {
  test(`${p.id}: campi del progetto`, () => {
    for (const k of ['id', 'title', 'storageKey']) assert.equal(typeof p[k], 'string', `manca ${k}`);
    assert.ok(!keys.has(p.storageKey), 'storageKey usato da due progetti'); keys.add(p.storageKey);
    assert.ok(p.missions.length > 0, 'nessuna missione');
  });

  const ids = p.missions.map(m => m.id);
  test(`${p.id}: id e numeri delle missioni unici`, () => {
    assert.equal(new Set(ids).size, ids.length);
    assert.equal(new Set(p.missions.map(m => m.num)).size, ids.length);
    for (const id of ids) assert.match(id, /^[a-z0-9-]+$/, `id «${id}»: solo lettere minuscole, cifre e trattini (va nell'indirizzo)`);
  });

  for (const m of p.missions) {
    test(`${p.id}/${m.id}: campi e collegamenti`, () => {
      for (const k of ['nav', 'title', 'desc', 'html']) assert.equal(typeof m[k], 'string', `manca ${k}`);
      assert.equal(typeof m.init, 'function', 'manca init()');
      // Ogni link interno porta a una missione, all'inizio o al glossario (anche di un altro progetto).
      for (const [, h] of m.html.matchAll(/href="([?#][^"]*)"/g)) assert.ok(linkOk(h, p), `link a ${h} che non esiste`);
      // Ogni comando spiegato parola per parola esiste.
      for (const [, k] of m.html.matchAll(/data-anat="([^"]+)"/g)) assert.ok(LI.commands[k], `comando «${k}» non definito in LI.commands`);
      // Gli id degli elementi sono unici in tutta la pagina.
      const own = [...m.html.matchAll(/\sid="([^"]+)"/g)].map(x => x[1]);
      assert.equal(new Set(own).size, own.length, 'id ripetuti nella missione');
    });
  }

  test(`${p.id}: id HTML unici tra le missioni`, () => {
    const all = p.missions.flatMap(m => [...m.html.matchAll(/\sid="([^"]+)"/g)].map(x => x[1]));
    const dup = all.filter((x, i) => all.indexOf(x) !== i);
    assert.deepEqual(dup, [], 'id usati in più missioni: ' + dup.join(', '));
  });

  test(`${p.id}: glossario`, () => {
    for (const u of p.uses || []) assert.ok(LI.projects[u], `uses: il progetto «${u}» non esiste`);
    // Il glossario mostra anche le parole dei progetti in uses: niente doppioni neanche tra loro.
    const words = [p, ...(p.uses || []).map(u => LI.projects[u])].flatMap(q => q.glossary.map(g => g[0].toLowerCase()));
    assert.equal(new Set(words).size, words.length, 'parole ripetute nel glossario: ' + words.filter((w, i) => words.indexOf(w) !== i).join(', '));
    if (p.home) for (const [, h] of p.home.matchAll(/href="([?#][^"]*)"/g)) assert.ok(linkOk(h, p), `pagina iniziale: link a ${h} che non esiste`);
    for (const g of p.glossary) {
      assert.equal(g.length, 3, `voce «${g[0]}»: servono [parola, spiegazione, missione]`);
      assert.ok(ids.includes(g[2]), `voce «${g[0]}»: la missione ${g[2]} non esiste`);
    }
  });
}

test('ogni missione: init(), show(), onCheck() e verifiche di exploreCheck senza errori', () => {
  const errs = [];
  const origErr = console.error;
  console.error = (...a) => errs.push(a.join(' '));
  const stubEl = () => {
    const el = {
      innerHTML: '', outerHTML: '', textContent: '', value: '', hidden: false, disabled: false,
      style: {}, dataset: { p: 'a', i: '0' },
      classList: { add() {}, remove() {}, toggle() {}, contains: () => false },
      setAttribute() {}, getAttribute: () => '', addEventListener() {}, appendChild() {}, focus() {}, scrollIntoView() {},
      getBoundingClientRect: () => ({ top: 0, bottom: 0 }),
      insertAdjacentHTML() {},
      querySelector: () => stubEl(),
      querySelectorAll: () => [stubEl(), stubEl()],
    };
    el.parentElement = { parentElement: el, classList: el.classList };
    el.lastElementChild = el;
    return el;
  };
  global.document = { querySelector: () => stubEl(), querySelectorAll: () => [], createElement: () => stubEl() };
  global.innerHeight = 800;
  const origEC = LI.exploreCheck;
  LI.exploreCheck = (G, o) => {
    const r = origEC(G, o);
    for (const k of Object.keys(o.parts)) o.show(k);
    if (o.onCheck) o.onCheck();
    return r;
  };
  try {
    for (const p of Object.values(LI.projects)) for (const m of p.missions) m.init();
  } finally {
    console.error = origErr;
    LI.exploreCheck = origEC;
  }
  assert.deepEqual(errs, []);
});
