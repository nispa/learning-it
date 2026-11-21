# Come si aggiunge…

## …una missione a un progetto

1. Crea `src/projects/<progetto>/missions/mN-nome.js` partendo da una missione esistente.
2. Aggiungi `<script src="...">` in `index.html`, dopo le altre missioni del progetto
   (`npm test` ti avvisa se te ne dimentichi).
3. Compila i campi:

```js
(function (root) {
const LI = root.LI;

// Spiegazioni delle risposte sbagliate (obbligatorie, vedi AGENTS.md)
LI.feedback.q['m6-q'] = [ { 0: 'perché l\'opzione 0 della domanda 1 non va', 2: '...' }, /* domanda 2 */ ];
LI.feedback.c['m6-cls'] = { d: ['cosa vuol dire la categoria 1', '...'], h: ['indizio elemento 1', '...'] };

LI.mission('c-base', {
  id: 'm6',                 // va nell'indirizzo (#m6) e nelle chiavi delle stelle: non cambiarlo mai
  num: 6,                   // ordine e numero mostrato
  nav: 'Puntatori',         // etichetta nel menu
  title: 'I puntatori',
  desc: 'Una riga per la scheda della pagina iniziale.',
  html: String.raw`
 <h1>Missione 6 · I puntatori</h1>
 <div class="goals"><h3>Cosa imparerai</h3><ul><li>...</li></ul></div>
 ...
 <div id="g-m6"></div>
 <div class="remember"><h3>Ricorda</h3><ul><li>...</li></ul></div>
`,
  init() {
    const { $, quiz, classify } = LI;
    quiz($('#g-m6'), 'm6-q', 'm6', 'Titolo della prova', [
      { q: 'Domanda?', o: ['opzione 0', 'opzione 1', 'opzione 2'], a: 1, w: 'Perché la 1 è giusta.' },
    ]);
  },
});
})(typeof window !== 'undefined' ? window : globalThis);
```

4. Gli `id` degli elementi HTML devono essere unici in tutto il progetto (c'è un test).
   Prefissali con l'id della missione se serve.
5. Parole nuove → glossario in `project.js`: `['parola', 'spiegazione', 'm6']`.

### Le prove disponibili

| Prova | Come | Stella quando |
|---|---|---|
| Domande a scelta | `LI.quiz(host, idStella, idMissione, titolo, domande)` | tutte risolte |
| Classificazione | `LI.classify(host, idStella, idMissione, titolo, istruzioni, categorie, elementi)` | tutti gli elementi a posto |
| Comando parola per parola | `<div data-anat="chiave">` + `LI.commands.chiave` | — (spiegazione) |
| Esploratore di cartelle | `LI.explorer(el, { mission, make, start, groups })` | tutti i compiti di un gruppo |
| Simulatore di vim | `LI.vim(el, { mission, star, file, lines, row, target, start })` | tutti i compiti |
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
