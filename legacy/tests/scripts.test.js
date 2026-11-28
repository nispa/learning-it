/* index.html deve caricare ogni file .js di src/, una volta sola, con util.js per primo e app.js per ultimo. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { ROOT, scripts } = require('./load.js');

const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : e.name.endsWith('.js') ? [path.join(d, e.name)] : []);

test('ogni file di src/ è caricato da index.html', () => {
  const loaded = scripts();
  for (const f of walk(path.join(ROOT, 'src'))) {
    const rel = path.relative(ROOT, f).split(path.sep).join('/');
    assert.ok(loaded.includes(rel), `manca <script src="${rel}"> in index.html`);
  }
});
test('nessun file caricato due volte, e ogni file esiste', () => {
  const loaded = scripts();
  assert.equal(new Set(loaded).size, loaded.length);
  for (const s of loaded) assert.ok(fs.existsSync(path.join(ROOT, s)), `${s} non esiste`);
});
test('util.js per primo, app.js per ultimo', () => {
  const loaded = scripts();
  assert.equal(loaded[0], 'src/core/util.js');
  assert.equal(loaded[loaded.length - 1], 'src/core/app.js');
});
// app.js non gira in Node (serve la pagina): almeno controlliamo che ogni file si possa leggere senza errori di sintassi.
test('nessun errore di sintassi nei file di src/', () => {
  const vm = require('node:vm');
  for (const f of walk(path.join(ROOT, 'src'))) assert.doesNotThrow(() => new vm.Script(fs.readFileSync(f, 'utf8'), { filename: f }), f);
});
