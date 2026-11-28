/* Il catalogo (src/catalog.js) è il programma completo mostrato nel menu iniziale.
   Ogni progetto caricato deve comparire una volta sola, e ogni id nel catalogo deve esistere. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const LI = require('./load.js').load();

test('c\'è almeno un\'area', () => assert.ok(LI.areas.length > 0));

test('aree: campi obbligatori, id e numeri unici', () => {
  for (const a of LI.areas) {
    for (const k of ['id', 'title', 'desc']) assert.equal(typeof a[k], 'string', `area ${a.id}: manca ${k}`);
    assert.ok(Array.isArray(a.items) && a.items.length > 0, `area ${a.id}: nessun percorso`);
  }
  assert.equal(new Set(LI.areas.map(a => a.id)).size, LI.areas.length);
  assert.equal(new Set(LI.areas.map(a => a.num)).size, LI.areas.length);
});

test('percorsi: ogni id esiste, quelli in arrivo hanno titolo e descrizione', () => {
  for (const a of LI.areas) for (const it of a.items) {
    if (typeof it === 'string') assert.ok(LI.projects[it], `area ${a.id}: il progetto «${it}» non è caricato`);
    else for (const k of ['title', 'desc']) assert.equal(typeof it[k], 'string', `area ${a.id}: percorso in arrivo senza ${k}`);
  }
});

test('ogni progetto caricato è nel catalogo una volta sola, con una descrizione', () => {
  const ids = LI.areas.flatMap(a => a.items.filter(it => typeof it === 'string'));
  assert.equal(new Set(ids).size, ids.length, 'progetto ripetuto nel catalogo');
  for (const p of Object.values(LI.projects)) {
    assert.ok(ids.includes(p.id), `il progetto «${p.id}» non è in src/catalog.js: non comparirebbe nel menu`);
    assert.equal(typeof p.desc, 'string', `${p.id}: manca desc (la riga della scheda nel menu)`);
  }
});
