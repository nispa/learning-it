/* Carica in Node tutti i file in src/ nell'ordine di index.html (tranne app.js, che serve solo nel browser).
   Restituisce l'oggetto LI. Ogni file di test gira in un processo suo, quindi lo stato non si mescola. */
const fs = require('node:fs');
const path = require('node:path');
const ROOT = path.join(__dirname, '..');
const scripts = () => [...fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8').matchAll(/<script src="([^"]+)"/g)].map(m => m[1]);
function load() {
  for (const s of scripts()) if (!s.endsWith('core/app.js')) require(path.join(ROOT, s));
  return globalThis.LI;
}
module.exports = { ROOT, scripts, load };
