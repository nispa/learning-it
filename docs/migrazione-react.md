# Piano: migrazione a React + TypeScript, con l'editor delle missioni

Stato al 28/11/2026. Decisioni prese:
- La migrazione si fa adesso. I contenuti fino ad Assembly e C++ sono finiti.
- L'**editor delle missioni** arriva presto: prima di portare le missioni su misura.
- Il risultato è una **cartella `dist/` a più file**, pubblicata su **Cloudflare Pages** e su **GitHub Pages**. Non serve più
  che si apra da `file://`.

## Da dove si parte

- 14 progetti, **71 missioni**, circa 11.700 righe di JavaScript, 600 di CSS, 17 file di test.
- **51 missioni sono già dati** per `LI.traceMission`: programma o situazione da seguire, poi verifica sul disegno, prova,
  Approfondimenti, Ricorda. 2 di queste usano il GDB finto.
- **20 missioni sono su misura**, ognuna con un gioco proprio:
  - `ambiente` M1–M4 (shell, esploratore, vim);
  - `c-base` M0–M5 (laboratorio delle funzioni C in un Worker);
  - `c-dati` M1–M6 (interruttori dei bit);
  - `c-flusso` M1;
  - `computer` M1 (disegno SVG);
  - `cpp-base` M1–M2 (simulatore di g++).
- **Logica pura con test**, che passa a TypeScript quasi uguale: shell, preprocessore, `folderTree`, `cToJs`, `gdbSim`,
  `regBoxes`, `memBoxes`, `codeTrace.record`, progressi.

## Cosa non deve cambiare mai

1. **I progressi.** Gli stessi `storageKey`, gli stessi id di progetti, missioni e stelle, lo stesso formato in
   `localStorage`. C'è però una novità: il `localStorage` è **per indirizzo**. I progressi salvati aprendo `index.html`
   dal disco non si vedono sul sito Cloudflare, e quelli di Cloudflare non si vedono su GitHub Pages. Per questo serve
   **«Esporta / Importa i progressi»**, cioè un file JSON. Si fa nella fase 1.
2. **Le regole pedagogiche di AGENTS.md:** come prima.
3. **Accessibilità:** focus visibile, bersagli di almeno 44 px, tema chiaro e scuro, nessuna animazione con
   `prefers-reduced-motion`, tutto usabile da tastiera.
4. **Gli indirizzi:** `?progetto=<id>#<missione>` continuano a funzionare, perché i link nelle pagine li usano già.
   Va bene un router *hash*, che funziona anche su GitHub Pages senza configurazioni.

## Architettura

```
learning-it/
  content/                         I CONTENUTI, come dati (JSON), modificabili dall'editor
    catalog.json                     aree e percorsi
    projects/<id>/project.json       titolo, storageKey, home, glossario, uses…
    projects/<id>/<missione>.json    una missione
  src/
    model/                         tipi TypeScript + validazione (lo schema dei dati)
    engine/                        logica pura, con test: shell, preprocessore, gdb, registri, record…
    components/                    componenti React: ExploreCheck, CheckSteps, CodeTrace, MemBoxes, RegBoxes, GdbSim…
    views/                         i «disegni» dichiarativi (vedi sotto)
    missions/                      TraceMission (dati) + le missioni su misura (componenti React)
    app/                           menu, progetto, glossario, temi, progressi, esporta/importa
    editor/                        l'editor delle missioni
  tests/                           Vitest (logica) + Playwright (le missioni nel browser)
  scripts/convert-old.ts           converte le missioni vecchie in JSON
  .github/workflows/               test + build + pubblicazione
```

Tecnologie, poche: **Vite**, **React**, **TypeScript**, **Vitest**, **Playwright** (per i test nel browser), **zod** (per
controllare i JSON dell'editor). Niente librerie di componenti: il CSS attuale si riusa.

### Missioni come dati: il problema delle funzioni

Oggi le missioni-dati contengono delle **funzioni**:
- `record(...)`, che calcola i passi;
- `mem(v, hi)`, che disegna la memoria;
- i `check(ev)` dei compiti di GDB;
- in alcune, i `why` calcolati.

Un JSON non può contenere funzioni, quindi:

- **I passi si calcolano una volta, dallo script di conversione**, e si salvano come dati: ogni passo ha
  `{ line, text, vars, out, hi }`. L'editor poi modifica direttamente i passi.
- **I disegni della memoria diventano «viste» dichiarative**, un piccolo insieme fisso:
  - `vars`: scatole con nome e valore;
  - `memBoxes`: indirizzi, frecce e zone;
  - `regBoxes`: registri e flag;
  - `table`: tabelle, per le basi, i processi, il file system;
  - `pixels`: griglia di pixel;
  - `groups`: gruppi di bit, pezzi del computer;
  - `objs`: file oggetto e linker.

  Ogni passo dice quale vista usare e con quali dati. Se in futuro serve un disegno nuovo, si aggiunge una vista, non
  una funzione nella missione.
- **I compiti di GDB diventano condizioni dichiarative**: `{ cmd: 'print', name: 'totale', at: { file, line }, vars: {
  secondi: 35 } }`.
- **I disegni delle verifiche** sono:
  - `code`: righe cliccabili;
  - `cards`: cartellini;
  - `register`: le parti di un registro;
  - `table`: righe o celle cliccabili;
  - più i disegni su misura come componenti (il computer SVG).

### Il formato di una missione-dati (riassunto)

```ts
type TraceMission = {
  id: string; num: number; nav: string; title: string; desc: string;
  goals: string[]; intro: Html; metaphor: Html;          // la metafora dichiarata, sempre presente
  game: { star: StarId; title: string; howto: string };
  trace: { runs: Run[]; view: ViewKind; memLabel?: string; outLabel?: string } | { gdb: GdbProgram; tasks: GdbTask[] };
  check: { intro: Html; drawing: Drawing; parts: Record<PartId, { name: string; what: Html }>;
           checks: { q: Html; a: PartId[]; why: Record<PartId, Html>; ex: Html; ok: Html }[]; hide?: string };
  prova: { intro: Html; steps: Html[]; help: Html }; cpp?: Html; deep: Section[]; remember: Html[];
};
```

La validazione controlla le regole che oggi controlla `checkData` in console. Così diventano errori del build e
dell'editor:
- ogni pezzo sbagliato ha `why`;
- ogni verifica ha `ex` e `ok`;
- ogni parola del glossario rimanda a una missione che esiste;
- i link interni portano a missioni che esistono.

## L'editor

Il sito pubblicato è statico (Cloudflare, GitHub Pages): non può salvare file. L'editor si divide quindi in tre modi:

1. **In locale (`npm run dev`).** È il modo principale. L'editor è una pagina `/#/editor`, che:
   - legge i JSON di `content/`;
   - li modifica in un modulo;
   - mostra **l'anteprima viva** della missione, a fianco;
   - salva i file su disco attraverso un piccolo plugin di Vite, attivo solo in sviluppo.

   Le modifiche vanno poi su git come sempre.
2. **Sul sito pubblicato:** lo stesso editor, ma salva in `localStorage` ed **esporta il JSON** da scaricare. Va bene per
   il docente, che può mandare il file.
3. **Più avanti, se serve:** salvare direttamente su GitHub, con una pull request. Non fa parte di questo piano.

Cosa fa l'editor nella prima versione, solo per le missioni-dati, che sono la maggior parte:
- moduli per «Cosa imparerai», l'intro, la metafora, la prova, gli Approfondimenti, «Ricorda»;
- editor dei **passi**: riga, testo e variabili per ogni passo, con l'anteprima che segue il passo scelto;
- editor della **verifica**: pezzi del disegno, domande, risposte giuste. Per ogni pezzo sbagliato c'è il suo `why`; un
  segnale rosso indica i `why`, `ex` e `ok` che mancano;
- un **controllo delle regole pedagogiche** che si vedono nei dati:
  - frasi troppo lunghe;
  - metafora non dichiarata («È come…»);
  - `ex` uguale all'esempio della teoria (simile, non identico);
  - numeri grandi senza i punti delle migliaia.

  Avvisa e non blocca.
- creare una missione nuova da un modello, o duplicarne una che c'è.

## Le fasi

| Fase | Cosa | Peso | Fatto quando |
|---|---|---|---|
| **0. Avvio** | Ramo `react`; Vite + React + TS; CI su GitHub Actions (test, build, pubblicazione su GitHub Pages); Cloudflare Pages collegato al repo (comando `npm run build`, cartella `dist`); `base: './'` in Vite, così funziona sia alla radice (Cloudflare) sia in `/learning-it/` (GitHub Pages) | piccolo | una pagina «ciao» è online su tutti e due |
| **1. Struttura** | Tipi e validazione; progressi compatibili + esporta/importa; menu, progetto, glossario, temi, testo grande, navigazione; la logica pura in `engine/` con i suoi test portati in Vitest | medio | menu e glossari uguali a oggi; test verdi |
| **2. Missioni-dati** | Componenti comuni (ExploreCheck, CheckSteps, CodeTrace, viste, GdbSim, TraceMission); lo **script di conversione**, che carica il codice vecchio, esegue i `record`, salva i JSON delle 51 missioni; controllo che l'HTML di ogni missione sia uguale al vecchio | medio-grande | le 51 missioni funzionano dai JSON; Playwright prende tutte le stelle |
| **3. Editor** | L'editor descritto sopra, con salvataggio in sviluppo ed esporta/importa in produzione | medio | si crea una missione nuova dall'editor, e passa la validazione |
| **4. Missioni su misura** | Le 20 missioni con i giochi propri, come componenti React: shell ed esploratore, vim, laboratorio delle funzioni (Worker), interruttori dei bit, SVG del computer, simulatore di g++. I testi passano in JSON, il gioco resta codice | **il più grande** | le 71 missioni ci sono tutte |
| **5. Cambio** | Playwright su tutto (stelle, console vuota, 375 px, tema chiaro e scuro, tastiera); AGENTS.md e docs aggiornati; il ramo `react` diventa `master`; la versione vecchia resta in un tag | piccolo | il sito pubblicato è la versione nuova |

Durante le fasi 0–4 `master` resta com'è, e si può ancora correggere. Le correzioni dei testi si riportano nei JSON
rifacendo la conversione, per le missioni-dati, o a mano.

## Pubblicazione, durante la migrazione

- **Fase 0 (fatta):** ramo `react`; sito vecchio in `legacy/`; Vite + React + TS; Vitest; `.github/workflows/ci.yml`
  (test + build a ogni push su `master` e `react`). Il build copia `legacy/` in `dist/legacy`, quindi la versione
  pubblicata ha sempre tutte le missioni.
- **GitHub Pages (fatto):** Settings → Pages → «Deploy from a branch», ramo `master`, cartella `/ (root)`. `master` è il sito
  statico di oggi, la **v1.0** (tag `v1.0`), online senza build su `https://nispa.github.io/learning-it/`. Il README di
  `master` lo linka.
- **Cloudflare Pages (da fare):** Workers & Pages → Create → Pages → collega il repository. Ramo di produzione **`react`**,
  comando `npm run build`, cartella `dist`. Così Cloudflare mostra la versione nuova, la **v2.0** (con `legacy/` dentro), e fa
  un'anteprima per ogni push.
- **Correzioni alla v1.0:** si fanno su `master`, poi si fa il merge di `master` in `react`. Git segue lo spostamento dei
  file in `legacy/`.
- **Al cambio (fase 5):** `react` diventa `master`; GitHub Pages passa a «GitHub Actions» con un passo di pubblicazione di
  `dist/` nel workflow; Cloudflare passa al ramo `master`.

### A che punto siamo (28/11/2026)

1. Collegare Cloudflare Pages (lo fa il proprietario del repository).
2. **Fase 1, fatta** (la logica pura si porta con i componenti che la usano):
   - [x] il README di `react` parla della v2.0;
   - [x] `content/`: catalogo e 13 progetti in JSON, con l'elenco delle missioni e le stelle di ognuna (71 missioni,
     123 stelle). Li scrive `scripts/convert-old.ts`, che apre la v1.0 in Edge con `playwright-core`: le stelle si
     registrano solo quando le missioni partono, nel browser;
   - [x] `src/model/`: schema con `zod` e validazione fra i file (catalogo, glossario, `uses`, link interni, stelle doppie),
     con i test;
   - [x] `src/engine/progress.ts`: stesse chiavi e stesso formato della v1.0, `importStars`, esporta/importa (importare
     aggiunge e non toglie mai), con i test;
   - [x] `src/app/`: menu, pagina del progetto, glossario con ricerca, testo grande, azzera stelle, «I tuoi progressi».
     Gli indirizzi sono quelli di prima (`?progetto=<id>#<vista>`). Una missione si apre nella v1.0 (`legacy/`), sullo
     stesso indirizzo: stesse stelle. Provato con Edge: menu, progetto, glossario, missione e ritorno, esporta e importa,
     375 px in chiaro e in scuro, console vuota;
   - [ ] la logica pura in `engine/`, con i test in Vitest: shell, preprocessore, `folderTree`, `cToJs`, `gdbSim`,
     `regBoxes`, `memBoxes`, `codeTrace.record`. Si porta insieme ai componenti che la usano (fasi 2 e 4);
   - [x] le prove nel browser come script: `npm run test:browser` (`scripts/prova-missioni.ts`, Edge con
     `playwright-core`). Non gira in CI: lì servirebbe scaricare un browser.
3. **Fase 2, fatta:**
   - le 51 missioni-dati sono in `content/projects/<id>/missions/<missione>.json`, scritte da `scripts/convert-old.ts`.
     Al posto delle funzioni ci sono i dati: i passi già calcolati, la memoria di ogni passo come HTML già disegnato
     (`mem`), le spiegazioni dei pezzi (`show`). I compiti del GDB finto sono condizioni (`when`), tradotte a mano in
     `scripts/gdb-tasks.ts`;
   - schema `TraceMission` e i controlli di `checkData` diventati validazione, con i test;
   - `src/engine/`: `gdb.ts` (il GDB finto), `check.ts` (esplora e verifica), `trace.ts`, `next.ts`, con i test;
   - `src/components/` (CodeTrace, ExploreCheck, CheckSteps, GdbSim) e `src/missions/TraceMission.tsx`: stesso
     HTML e stesse classi della v1.0. Le missioni si caricano solo quando le apri;
   - `npm run test:browser` prende le 51 stelle: segue gli avvii, sbaglia apposta, controlla spiegazione ed esempio,
     console vuota, 375 px in chiaro e in scuro. Gli screenshot sono uguali a quelli della v1.0;
   - piccole differenze volute: la ✓ anche sull'ultimo avvio; il «Suggerimento» di GDB resta aperto fino al compito dopo.

   - **i disegni sono componenti React con dati** (`src/views/`, logica in `src/engine/views.ts`): `memBoxes`,
     `memZones`, `regBoxes`, `regParts`, `code`, `cards`, `table`, `groups`, `layers`, `pixels`, `zcol`, `objs`,
     `linker`, più `note` (una frase sotto il disegno), `stack` e `cols` per metterli insieme. Dove il disegno è «una
     disposizione fissa + le variabili», la disposizione sta una volta in `trace.view` e ogni passo ha solo `v`: l'editor
     cambia un valore e il disegno segue. Nessun disegno è rimasto in HTML. Il convertitore salva l'HTML della v1.0 in
     `.convert-check/` (ignorata da git) e `src/views/fedelta.test.tsx` controlla che i componenti diano lo stesso HTML,
     passo per passo, nelle 51 missioni.

4. **Prossimo: fase 3**, l'editor delle missioni.

Nella v1.0 il link «Menu» di una missione porta al menu della v1.0: va bene finché le 20 missioni su misura non sono in
React (fase 4).

## Test e controlli (in CI, a ogni push)

- **Vitest:** la logica, come oggi, più la validazione di tutti i JSON di `content/`.
- **Playwright:** lo stesso harness usato finora a mano, ma automatico. Per ogni missione:
  - segue tutti gli avvii;
  - sbaglia apposta una volta;
  - risponde giusto e controlla la stella;
  - controlla che la console sia vuota e che niente vada oltre i 375 px, in tema chiaro e scuro.
- **Il build fallisce** se un JSON non è valido o se una regola pedagogica controllabile è violata.

## Cosa cambia in AGENTS.md

- «Niente npm, niente build, niente ES modules» → «Vite + React + TS; dipendenze solo se servono, motivate».
- «Avvio: apri `index.html`» → `npm run dev` per lavorare, `npm run build` per `dist/`.
- I contenuti nuovi si scrivono in `content/`, dall'editor o a mano; i giochi su misura in `src/missions/`.
- `checkData` in console → validazione al build.
- Test e commit restano delegati a un modello economico.

## Rischi

- **Progressi su indirizzi diversi:** risolto con esporta/importa. Va detto agli studenti quando si passa al sito.
- **Differenze sottili nelle pagine** (aria-label, focus, testi): confronto dell'HTML missione per missione nella fase 2,
  e Playwright con la tastiera nella fase 5.
- **Tempo:** finché non finisce la fase 4, niente percorsi nuovi. Con l'editor (fase 3) si possono però scrivere
  missioni-dati nuove già nel formato nuovo.

## Da decidere più avanti

- Il nome a dominio su Cloudflare.
- Il salvataggio dall'editor del sito direttamente su GitHub (pull request).
- Se tenere anche un build in un file solo, per le aule senza Internet.
