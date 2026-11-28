# Come si aggiunge…

## …una missione a un progetto

1. Crea `src/projects/<progetto>/missions/mN-nome.js` partendo da una missione esistente.
2. Aggiungi `<script src="...">` in `index.html`, dopo le altre missioni del progetto
   (`npm test` ti avvisa se te ne dimentichi).
3. Compila i campi:

```js
(function (root) {
const LI = root.LI;

// I pezzi del disegno e le verifiche. Per ogni pezzo sbagliato una spiegazione (why),
// un esempio diverso dalla teoria (ex), la frase della risposta giusta (ok): vedi AGENTS.md, regole 3 e 12.
const PARTS = { a: { name: 'pezzo A' }, b: { name: 'pezzo B' } };
const CHECKS = [
  { q: '<b>Clicca il pezzo</b> che…', a: ['a'],
    why: { b: 'perché il pezzo B non va' },
    ex: 'Un altro esempio: …', ok: 'Giusto: …' },
];

LI.mission('c-base', {
  id: 'm6',                 // va nell'indirizzo (#m6) e nelle chiavi delle stelle: non cambiarlo mai
  num: 6,                   // ordine e numero mostrato
  nav: 'Puntatori',         // etichetta nel menu
  title: 'I puntatori',
  desc: 'Una riga per la scheda della pagina iniziale.',
  html: String.raw`
 <h1>Missione 6 · I puntatori</h1>
 <div class="goals"><h3>Cosa imparerai</h3><ul><li>...</li></ul></div>
 <p>Una frase, poi il disegno.</p>
 <div id="g-m6a"></div>
 <div class="card lock" data-until="m6-a"><p style="margin:0">La parte successiva si apre quando finisci…</p></div>
 <div data-after="m6-a">
  ...prova sulla macchina vera, «E in C++?», Approfondimenti...
  <div class="remember"><h3>Ricorda</h3><ul><li>...</li></ul></div>
 </div>
`,
  init() {
    const { $, gameBox } = LI;
    $('#g-m6a').innerHTML = gameBox('m6-a', 'm6', 'Titolo della prova', 'Clicca ogni pezzo. Poi fai la verifica.');
    LI.exploreCheck($('#g-m6a .gb'), {
      svg: '<div>…disegno con <button class="part" data-p="a" tabindex="0">…</button>…</div>',
      parts: PARTS, checks: CHECKS, star: 'm6-a',
      start: '<p>Comincia da…</p>',
      show: id => `<p>${PARTS[id].name}: cosa fa</p>`,
      done: '<p>Fatto. Sotto si è aperta la parte successiva.</p>' });
  },
});
})(typeof window !== 'undefined' ? window : globalThis);
```


4. Gli `id` degli elementi HTML devono essere unici in tutto il progetto (c'è un test).
   Prefissali con l'id della missione se serve.
5. Parole nuove → glossario in `project.js`: `['parola', 'spiegazione', 'm6']`.

### Una missione con un programma da seguire: `LI.traceMission`

Quasi tutte le missioni dei percorsi C hanno la stessa forma: un programma da seguire con «Avanti», poi la verifica su
un programma diverso, poi (chiusi finché non hai la stella) la prova sulla macchina vera, «E in C++?», gli
Approfondimenti e «Ricorda». Per queste non scrivere l'HTML né `init()`: scrivi solo i contenuti, e
`LI.traceMission` costruisce la pagina, sempre uguale. Esempi: `c-memoria`, `c-puntatori`, `c-flusso` M2–M6, `c-moduli`.

```js
LI.traceMission('c-memoria', {
  id: 'm6', num: 6, nav: 'Etichetta', title: 'Titolo', desc: 'Una riga per la scheda.',
  goals: String.raw`<li>…</li><li>…</li>`,                     // Cosa imparerai
  intro: String.raw`<p>Una frase, con la metafora dichiarata («È come…»).</p>`,
  game: { star: 'g6-x', title: 'Nome della prova', howto: 'Premi «Avanti» fino alla fine. Poi la verifica…' },
  trace: { code: CODE, runs: RUNS, mem, wide: true },           // opzioni di LI.codeTrace (senza onEnd)
  check: {                                                      // opzioni di LI.exploreCheck (senza star)
    intro: '<p>Un altro programma… Clicca le righe con il bordo. Poi la verifica.</p>',
    svg: LI.codeTrace.pic(PROG, 'Il programma della verifica'), parts: PARTS, checks: CHECKS, what: WHAT,
    hide: 'noarrow',                                            // facoltativo: toglie gli aiuti durante la verifica
    start: '<p style="margin:0">Comincia dalla riga 2.</p>', done: '<p><b>…</b> Sotto trovi la prova sulla macchina vera.</p>' },
  after: String.raw`<div class="card">…</div>`,                 // facoltativo: parti in più prima della prova
  prova: { intro: String.raw`<p>In laboratorio…</p>`, steps: String.raw`<li>…</li>`, help: String.raw`…` },
  cpp: String.raw`<p>…</p>`,                                    // facoltativo: solo dove il C++ è diverso
  deep: String.raw`<h4>Dalla dispensa</h4><blockquote>…</blockquote>…`,
  remember: String.raw`<li>…</li>`,
});
```

Al posto di `trace` puoi passare `gdb: { prog, tasks, start }`: un GDB finto (`LI.gdbSim`) con i compiti uno alla volta
(esempi: `c-moduli` M4 e M5). Un programma in più file si scrive con `{ file: 'nome.c' }` tra le righe: in
`LI.codeTrace` e in `LI.codeTrace.pic` i numeri delle righe ripartono da 1 a ogni file.

La verifica si apre da sola quando lo studente ha seguito tutti gli avvii, o ha fatto i compiti di GDB (o ha già la stella). `what` dà la
spiegazione di ogni pezzo; se ti serve un'altra forma, passa `show` come in `LI.exploreCheck`.

### Le prove disponibili

| Prova | Come | Stella quando |
|---|---|---|
| Comando parola per parola | `<div data-anat="chiave">` + `LI.commands.chiave` | — (spiegazione) |
| Esploratore di cartelle | `LI.explorer(el, { mission, make, start, groups })` | tutti i compiti di un gruppo |
| Simulatore di vim | `LI.vim(el, { mission, star, file, lines, row, target, start })` | tutti i compiti |
| Disegno da esplorare, poi verifica | `LI.exploreCheck(el, { svg, parts, checks, star, start, show, done, onCheck })` (pezzi: `class="part" data-p tabindex="0"`) | tutte le verifiche giuste |
| Programma da seguire con «Avanti» | `LI.codeTrace(el, { code, runs: [{ label, steps, code }], vars, onEnd })`; i passi con `LI.codeTrace.record((s, v, print) => …)`; righe cliccabili per la verifica con `LI.codeTrace.pic(righe, etichetta)` | — (spiegazione; `onEnd` apre la verifica) |
| La memoria a scatole, con gli indirizzi e i puntatori | `LI.memBoxes(celle, etichetta)` con celle `{ a, n, v, id, ptr, ro, out }`; divisa in zone (main, la funzione, l'heap) con `LI.memBoxes.zones([{ t, cells }], etichetta)`; dentro un programma da seguire: `LI.codeTrace(el, { …, mem: (v, hi) => LI.memBoxes(LI.memBoxes.of(layout, v, hi)) })` | le scatole con `id` sono pezzi di `LI.exploreCheck`; in verifica `noarrow` e `noaddr` sul contenitore tolgono frecce e indirizzi |
| I registri della CPU | `LI.regBoxes([[nome, valore]], { hi, flags, fhi })`; i valori sono BigInt; `LI.regBoxes.write(vecchio, 'al', x)` scrive una parte come la CPU, `LI.regBoxes.alu('add', a, b, flag, bit)` calcola con i flag; dentro un programma da seguire: `mem: (v, hi) => LI.regBoxes(…)` | — (spiegazione) |
| GDB finto | `LI.gdbSim(el, { prog, tasks: [{ text, hint, check(ev, S) }], start, onEnd })`; il programma è `{ name, build, files, funcs, globals, states }`, gli stati con `LI.gdbSim.record((at, v, print) => …)`: `at(file, riga, dove, profondità)` prima di ogni riga | — (`onEnd` quando i compiti sono fatti) |
| Prova su misura | `LI.gameBox(...)` per la cornice, poi `LI.give(idStella)` | quando decidi tu |

## …un progetto

1. Crea `src/projects/<id>/project.js`:

```js
LI.project({
  id: 'python-base',
  title: 'Py-Quest · primi passi in Python',
  storageKey: 'learning-it-python-base-v1',   // unico e per sempre
  desc: 'Una riga per la scheda nel menu iniziale.',
  home: String.raw`<h1>...</h1><p class="lead">...</p>`,
  footer: String.raw`Contenuti tratti da ...`,
  glossary: [ ['parola', 'spiegazione', 'm0'] ],
});
```

2. Aggiungi le missioni come sopra, con `LI.mission('python-base', {...})`.
3. Aggiungi i `<script>` in `index.html`. Si apre con `index.html?progetto=python-base`.
4. Mettilo nel programma, in `src/catalog.js`: se era un percorso «In arrivo», sostituisci
   `{ title, desc }` con `'python-base'`; altrimenti aggiungi l'id all'area giusta, al suo posto
   nell'ordine. Senza questo passo non compare nel menu (`npm test` te lo dice).
5. Aggiorna il test in `tests/projects.test.js` che fissa storageKey e id del progetto.

### Una parte alla volta

Una parte della missione che si apre solo dopo una prova: `<div data-after="id-stella">…</div>`.
Al suo posto, finché manca la stella: `<div class="card lock" data-until="id-stella">…</div>`.
Lo fa `LI.refresh` in `app.js`, ogni volta che cambia una stella.

### Link e parole di un altro progetto

- Link a una missione di un altro progetto: `<a href="?progetto=ambiente#m3">`. `npm test` controlla che esista.
- Se il progetto usa le parole di un altro (es. C-Quest usa terminale e comandi del laboratorio),
  scrivi `uses: ['ambiente']`: il glossario le mostra con il link alla missione giusta.
  Una parola sta in **un solo** glossario.

### Spostare una prova in un altro progetto

Le stelle sono salvate sotto lo `storageKey` del progetto. Se sposti una prova, **tieni l'id della
stella** e nel nuovo progetto scrivi `importStars: { from: 'vecchio storageKey', ids: ['id-stella', ...] }`.
All'avvio le stelle già prese passano al nuovo progetto (vedi `tests/progress.test.js`).

## …un'area o un percorso futuro

Tutto in `src/catalog.js`. Un'area: `LI.area({ id, num, title, desc, items: [...] })`.
Un percorso non ancora pronto: `{ title, desc }` dentro `items`. Nel menu appare tratteggiato,
con «In arrivo», e non si apre. Scrivi titoli e descrizioni semplici: lo studente li legge
prima di conoscere le parole.

## …un componente

Va in `src/components/` quando serve a più missioni o a più progetti. Se ha logica non banale,
separala dall'interfaccia (come `shell.js` ed `explorer.js`) e scrivi i test in `tests/`.
Un componente non contiene testi di una missione specifica: li riceve come opzioni.
