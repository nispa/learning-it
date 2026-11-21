/* Laboratorio delle funzioni: controlla la forma di una funzione C semplice (intestazione, parametri,
   return, punti e virgola) e la traduce in JavaScript per provarla con dei valori.
   Non è un compilatore: copre solo funzioni con int/long/double/float, operazioni e cicli semplici.
   cToJs è logica pura (testabile in Node); runCFunction usa un Web Worker con un limite di tempo,
   così un ciclo infinito non blocca la pagina. */
(function (root) {
const LI = root.LI;
const esc = s => LI.esc(s);
function cToJs(src,c){
 src=src.replace(/\/\*[\s\S]*?\*\//g,'').replace(/\/\/.*$/gm,'');
 const m=src.match(/\b(int|long|double|float|void)\s+(\w+)\s*\(([^)]*)\)\s*\{/);
 if(!m)return{err:'Non trovo l\'intestazione della funzione. Deve essere così: <code>tipo nome(parametri){</code>. Ad esempio <code>int '+c.id+'(...){</code>'};
 if(m[2]!==c.id)return{err:`La funzione si chiama <code>${esc(m[2])}</code>, ma la sfida chiede <code>${c.id}</code>.`};
 if(m[1]==='void')return{err:'Il tipo di ritorno è <code>void</code>: così la funzione non restituisce niente. Deve restituire un <code>int</code>.'};
 const ps=m[3].trim()===''||m[3].trim()==='void'?[]:m[3].split(',').map(s=>s.trim());
 if(ps.length!==c.p)return{err:`La funzione deve ricevere ${c.p} parametr${c.p===1?'o':'i'}, ma ne hai scritt${ps.length===1?'o':'i'} ${ps.length}.`};
 const names=[];for(const p of ps){const pm=p.match(/^(int|long|double|float)\s+(\w+)$/);if(!pm)return{err:`Il parametro <code>${esc(p)}</code> non è scritto bene. Serve tipo e nome, ad esempio <code>int a</code>.`};names.push(pm[2])}
 let i=m.index+m[0].length,d=1,j=i;for(;j<src.length&&d;j++){if(src[j]==='{')d++;else if(src[j]==='}')d--}
 if(d)return{err:'Manca una parentesi graffa di chiusura <code>}</code>.'};
 let body=src.slice(i,j-1);
 if(/printf|scanf/.test(body))return{err:'Non serve <code>printf</code> o <code>scanf</code>: la funzione riceve i valori nei parametri e restituisce il risultato con <code>return</code>.'};
 if(!/\breturn\b/.test(body))return{err:'Manca <code>return</code>: senza, la funzione non restituisce il risultato.'};
 const lines=body.split('\n');for(const l of lines){const t=l.trim();if(t&&!/[;{}]$/.test(t)&&!/^(for|if|while|else)\b/.test(t))return{err:`Controlla questa riga, forse manca il punto e virgola <code>;</code>: <code>${esc(t)}</code>`}}
 body=body.replace(/\b(unsigned\s+)?(int|long|double|float|char)\s+(?=\w)/g,'let ');
 return{names,body};
}
LI.cToJs = cToJs;

// Esegue la funzione tradotta nei test [arg1, ..., atteso]; cb(errore | null, risultati)
LI.runCFunction = (r, tests, cb, ms = 1500) => {
  const src = `onmessage=e=>{const {names,body,tests}=e.data;try{const f=new Function(...names,body);postMessage({ok:1,out:tests.map(t=>{let v=f(...t.slice(0,-1));if(typeof v==='number')v=Math.trunc(v);return v})})}catch(err){postMessage({ok:0,e:String(err)})}}`;
  let w;
  try { w = new Worker(URL.createObjectURL(new Blob([src], { type: 'text/javascript' }))); }
  catch (e) { cb({ kind: 'noworker' }); return; }
  const to = setTimeout(() => { w.terminate(); cb({ kind: 'timeout' }); }, ms);
  w.onmessage = e => { clearTimeout(to); w.terminate(); const d = e.data;
    if (!d.ok) cb({ kind: /EvalError|unsafe-eval|Content Security/i.test(d.e) ? 'noeval' : 'error', msg: d.e }); else cb(null, d.out); };
  w.postMessage({ names: r.names, body: r.body, tests });
};
})((typeof window !== 'undefined' ? window : globalThis));
