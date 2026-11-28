# Learning IT

Percorsi di informatica trasformati in gioco, nel browser. Pensati prima di tutto per studenti
che hanno bisogno di un apprendimento personalizzato: struttura
prevedibile, niente fretta, ogni parola spiegata, ogni errore spiegato.

I progetti, nell'ordine del programma: **computer** (Prima di sedersi: com'è fatto un
computer, i pezzi fuori e dentro il case, cosa fa ognuno, come lavorano insieme, l'accensione), **informazione** (Rappresentare l'informazione: comunicazione e
codici, analogico e digitale, basi e conversioni, immagini, suoni e video; fonte le slide UDA_1 del corso), **sistema-operativo** (Il sistema operativo: cosa fa, processi e
scheduler, memoria e swap, file system, utenti e permessi; fonti generali, non c'è nella dispensa), **ambiente** (Il laboratorio: il computer del corso, cioè la
VM Vagrant + VirtualBox con Ubuntu e i laboratori in `/lab`, il terminale, i comandi, vim; non parla
di C), **c-base** (C-Quest: dal file `.c` al programma), **c-dati** (Dati e operatori: bit e byte,
numeri negativi in complemento a due e somme in binario, tipi interi, cast, `char` e ASCII, costanti e operatori), **c-flusso**
(Decisioni e cicli: condizioni, `if`/`else`, `switch`, `while`, `do-while`, `for`, `break` e `continue`), **c-puntatori**
(Puntatori, vettori e stringhe: indirizzi, `&` e `*`, `NULL`, vettori, aritmetica dei puntatori, stringhe e `\0`,
vettore o puntatore), **c-memoria** (Funzioni e memoria: copie e stack, passaggio per indirizzo, vettori
alle funzioni e `const`, `malloc` e `free`, le zone della memoria e `static`), **c-strutture** (Matrici e strutture: matrici, liste di stringhe,
matrici con `malloc`, `struct`, strutture e funzioni), **c-moduli** (Programmi in più file: `extern`, `static` fuori
dalle funzioni, errori del linker, il debugger GDB e la caccia all'errore), **asm-base** (Assembly: registri, `mov` e la
memoria, i flag, salti e cicli, il primo programma con `syscall`; assembly x86-64 con la sintassi di NASM) e **cpp-base** (Dal C al C++: per chi
passa al C++ o lo studia insieme al C; g++, cout e cin, funzioni e riferimenti, `bool`/`const`/`static_cast`/`nullptr`,
`std::string`, `std::vector`, `new` e `delete`, dalla struct alla classe; fonte lo standard e cppreference.com). Tutto sulla dispensa
[2cornot2c](https://github.com/TheBitPoets/2cornot2c). L'obiettivo è trasformare via via
l'intero programma del corso in gioco, un progetto alla volta.

- Avvio: apri `index.html` (funziona anche da file, senza server). Senza parametri si apre il
  **menu iniziale** con tutto il programma (aree → percorsi → missioni); `?progetto=<id>` apre un
  progetto, e da ogni progetto il link «Menu» riporta al menu.
- Il programma completo sta in `src/catalog.js`: aree in ordine, con i percorsi pronti (id di un
  progetto) e quelli futuri (`{ title, desc }`, mostrati come «In arrivo»).
- Test: `npm test` (usa `node --test`, nessuna dipendenza da installare).

## Ramo `react`: migrazione in corso

Su questo ramo il sito attuale sta in **`legacy/`** (index.html, css, src, tests: tutto quello che il resto di questo file
chiama `index.html`, `src/…`, `tests/…`). La versione nuova, React + TypeScript con Vite, cresce in `src/` alla radice,
fase per fase: vedi `docs/migrazione-react.md`.
- `npm run dev`: la versione nuova in sviluppo. `npm run build`: crea `dist/`, con dentro anche `legacy/`.
- `npm test`: Vitest (versione nuova) e poi i test di `legacy/` con `node --test`. Tutti e due devono essere verdi.
- Le correzioni ai contenuti si fanno ancora in `legacy/` (meglio: su `master`, poi merge), finché la missione non è
  convertita. Dopo una correzione a un progetto o al catalogo si rifà `node scripts/convert-old.ts`, che riscrive
  `content/` (serve Edge installato; con un altro browser: `BROWSER=chrome`).
- Su questo ramo le dipendenze npm sono permesse, ogni dipendenza nuova va motivata: Vite, React, TypeScript, Vitest;
  `zod` per controllare i JSON di `content/`; `playwright-core` (solo sviluppo) per la conversione e le prove nel browser,
  con il browser già installato.
- Fatto finora (fasi 1 e 2): `content/` (catalogo, progetti e le 51 missioni-dati in JSON), `src/model/` (schema e
  validazione), `src/engine/` (progressi, GDB finto, esplora e verifica, con i test), `src/components/` e
  `src/missions/TraceMission.tsx` (le missioni-dati), `src/app/` (menu, progetto, glossario, «I tuoi progressi»).
  Le 20 missioni su misura si aprono ancora nella v1.0, in `legacy/`: stesso indirizzo, quindi stesse stelle.
- `npm run test:browser`: prova nel browser tutte le missioni-dati (stelle, errori spiegati, console, 375 px).

## Struttura

```
index.html                         carica css e <script> nell'ordine giusto; il corpo lo costruisce app.js
css/app.css                        stile (temi chiaro e scuro con light-dark())
src/core/util.js                   LI.esc, $, $$, registro di aree (LI.area), progetti (LI.project) e missioni (LI.mission)
src/core/progress.js               stelle in localStorage (LI.regStar, LI.give, LI.count)
src/core/games.js                  pezzi comuni alle prove: LI.gameBox (cornice e stella), LI.codeLines
src/core/app.js                    interfaccia: menu iniziale; per un progetto intestazione, menu, pagine, glossario, navigazione (#id)
src/catalog.js                     il programma: aree e percorsi in ordine (pronti o «In arrivo»)
src/components/                    componenti riutilizzabili da ogni progetto
  command-anatomy.js               un comando spiegato parola per parola (<div data-anat="chiave">)
  shell.js                         shell finta con file system in memoria (logica pura)
  explorer.js                      esploratore di cartelle: shell + mappa + compiti con stelle
  vim.js                           simulatore di vim
  preprocessor.js                  preprocessore C didattico (logica pura)
  c-to-js.js                       laboratorio delle funzioni: controlla e prova funzioni C semplici
  computer-svg.js                  disegno di un computer, fuori e dentro il case, con i pezzi cliccabili (LI.pcSvg)
  folder-tree.js                   albero di cartelle con «tu sei qui» e i percorsi (LI.folderTree, logica con test)
  check-steps.js                   verifiche a blocchi: quella fatta resta verde, sotto compare la successiva (LI.checkSteps)
  explore-check.js                 disegno da esplorare pezzo per pezzo, poi verifica cliccando il disegno (LI.exploreCheck)
  bit-switches.js                  interruttori (bit) con i pesi, anche con segno; «fai il numero…» (LI.bitSwitches, bits con test)
  code-trace.js                    seguire un programma riga per riga con «Avanti»: riga, memoria, uscita (LI.codeTrace;
                                   record e pic con test). I passi li scrive la missione in JavaScript, non è un interprete
  trace-mission.js                 una missione fatta di dati: programma da seguire + verifica + prova + Approfondimenti +
                                   Ricorda, sempre con la stessa struttura (LI.traceMission; vedi docs/aggiungere.md)
  mem-boxes.js                     la memoria a scatole con indirizzo, valore, nome e la freccia «↑ p» dei puntatori
                                   (LI.memBoxes; targets e of con test). Con LI.codeTrace({ mem }) o come disegno di una verifica
  reg-boxes.js                     i registri della CPU come 8 byte, con le parti (rax, eax, ax, ah, al) e i flag (LI.regBoxes;
                                   part, write, read, bytes e alu, con test: write e alu fanno come la CPU x86-64)
  gdb-sim.js                       un GDB finto: break, run, next, step, print, continue, quit su stati scritti dalla missione
                                   (LI.gdbSim; la logica exec con test). Con LI.traceMission({ gdb }) al posto del programma da seguire
src/projects/<id>/                 un progetto
  project.js                       titolo, storageKey, desc (scheda nel menu), pagina iniziale, piè di pagina, glossario,
                                   uses (progetti di cui mostra anche il glossario), importStars (stelle spostate da un altro progetto)
  commands.js                      comandi spiegati parola per parola (se servono)
  missions/mN-nome.js              una missione per file: html + init() + spiegazioni degli errori
tests/                             node:test (tests/load.js carica src/ come fa index.html)
docs/aggiungere.md                 come si aggiunge una missione, un progetto, un componente
docs/note-dispensa.md              per il docente del corso: dove le pagine semplificano o correggono la dispensa
```

I file in `src/` sono moduli UMD: si caricano con `<script>` nel browser e con `require` in Node,
e mettono tutto in `window.LI` (in Node `globalThis.LI`). Niente bundler, niente build, niente
ES modules (non funzionano da file://).

Logica e interfaccia stanno separate quando la logica è più di qualche riga: `shell.js`,
`preprocessor.js`, `cToJs` e `LI.folderTree.resolve` non toccano la pagina e hanno i loro test.

## Regole pedagogiche (le più importanti)

Sono nate lavorando con un docente su uno studente reale. Valgono per ogni progetto.

1. **Nessuna parola prima della sua spiegazione.** Ogni termine tecnico e ogni comando
   (anche `ls`, anche `-o`) va spiegato prima del punto in cui viene usato, oppure collegato
   alla missione che lo spiega. Se lo usi, aggiungilo al glossario del progetto.
2. **Mai dare per scontato un comando.** Un comando si spiega parola per parola: cosa vuol dire
   ogni parola, perché lo scrivo, cosa ottengo. Usa `data-anat` e `LI.commands`.
3. **Ogni risposta sbagliata ha la sua spiegazione.** In ogni verifica, per ogni pezzo del disegno
   che non è la risposta giusta, una spiegazione (`why`), più un esempio diverso (`ex`) e la frase
   della risposta giusta (`ok`): `LI.exploreCheck` scrive in console un errore se ne manca una.
   Mai «Sbagliato, riprova» e basta:
   la spiegazione dice perché *quella* scelta non va e come ragionare.
4. **Nessuno resta bloccato.** Dopo 2 errori sulla stessa domanda si mostra la risposta giusta,
   con la spiegazione (già in `LI.exploreCheck`). Niente punti tolti, niente tempo limite, niente timer.
5. **Struttura prevedibile.** Ogni missione: «Cosa imparerai», spiegazione con disegni, prove,
   riquadro giallo «Ricorda». I colori hanno sempre lo stesso significato (vedi `css/app.css`:
   le 4 fasi della compilazione, globale/locale, prototipo/definizione/chiamata).
6. **Linguaggio letterale.** Frasi brevi, un concetto per volta, «tu». Le metafore solo se
   dichiarate («È come…») e mai al posto della spiegazione vera.
   I numeri grandi si scrivono con i punti delle migliaia e con la loro lettura a parole:
   «4.294.967.295 (circa 4 miliardi)». Nel codice JavaScript c'è `LI.num(n)` (e `LI.circa(n)`).
7. **Approfondimenti chiusi, non ripetizioni.** Quello che è facoltativo va in un solo
   `<details class="deep"><summary>Approfondimenti</summary>` per missione: il titolo è sempre e solo
   «Approfondimenti», dentro un `<h4>` per argomento. Ci vanno estratti brevi della dispensa che aiutano
   ad approfondire la teoria (`<blockquote>` con `<cite>`, sezione e link; una o due frasi, perché la
   dispensa non ha licenza) e i rimandi alle altre missioni.
   Non ripetere in un approfondimento quello che è già spiegato in una missione: collegalo.
   Nelle missioni di C, dove il C++ è diverso, c'è anche un riquadro chiuso
   `<details class="cpp"><summary>E in C++?</summary>`, prima degli Approfondimenti: solo le differenze,
   in poche righe, con il rimando al percorso «Dal C al C++». Fonte per il C++: lo standard e
   cppreference.com (non c'è una dispensa).
8. **Le simulazioni dicono cosa è successo.** Dopo ogni comando o tasto, una nota in italiano
   spiega l'effetto e, se è un errore, cosa scrivere invece (spazio mancante, maiuscole, Windows...).
9. **Contenuti fedeli alla dispensa.** Si semplifica, non si inventa. La fonte è il repository del docente:
   in caso di dubbio si legge lì (README.md, Vagrantfile, lab/), non si indovina.
10. **Simile, non identico.** Lo studente fa fatica a generalizzare: se la prova è la copia della realtà,
    impara a ripetere una sequenza, non il concetto. Le spiegazioni usano i fatti veri (`/lab`,
    `vagrant`); le simulazioni e gli esercizi usano esempi **simili ma diversi** (altri nomi, altre
    cartelle, altri file), con le stesse regole. Poi c'è sempre un passaggio esplicito alla realtà:
    domande che chiedono di trasferire (cosa cambia, cosa resta uguale) e una prova sulla macchina
    vera **senza** i comandi scritti, con un aiuto chiuso «Se ti blocchi». Esempio: Il laboratorio,
    Missione 2 (esploratore su `/biblioteca`, poi «Dalla simulazione alla macchina vera»).
11. **Prima il disegno, poi poche parole.** Troppo testo confonde. Si spiega con disegni interattivi
    (strati da cliccare, un processo da seguire con «Avanti», oggetti da spostare) e frasi di una riga.
    Una metafora sola per missione, dichiarata («È come…»). Piccoli passi: la parte successiva si apre
    solo quando la precedente è capita (`data-after="stella"` / `data-until="stella"`).
12. **Verifiche dentro il disegno, non domande schematiche.** Si risponde cliccando il disegno.
    Al primo errore: perché quella scelta non va, più **un esempio diverso** da quello della teoria
    (se la teoria usa il simulatore di guida, l'esempio usa il videogioco, il telefono, il quaderno).
    Al secondo errore: si mostra la risposta e lo studente la clicca. **Durante la verifica il disegno
    non dà la risposta**: gli aiuti dell'esplorazione (colori, righe evidenziate, la memoria del simulatore)
    si tolgono (`onCheck` di `LI.exploreCheck`) e si ragiona su quello che resta. Le domande sono blocchi impilati
    (`LI.checkSteps`): la risposta giusta resta verde e ferma, sotto compare la domanda dopo.
    In fondo a ogni missione c'è «Vai avanti» (lo mette `app.js`). Modello: Il laboratorio, Missione 1.

Chi legge: prima lo studente; poi il docente di sostegno, che non conosce l'informatica ma ragiona
bene con matematica e fisica. Per lui, negli Approfondimenti, un `<h4>` breve con l'analogia tecnica
(es. «Per chi conosce la simulazione numerica»), scritto con parole già spiegate. Mai un riquadro
«per il docente»: la pagina è dello studente. Se la pagina semplifica o corregge la dispensa, non lo
dice lì: lo scrivi in `docs/note-dispensa.md`, per il docente del corso.

## Come scrivere codice qui

Prima leggi il codice e segui il flusso vero. Poi sali questa scala e fermati al primo gradino
che risolve il problema:

1. Serve davvero? Se no, non farlo.
2. C'è già nel progetto? Riusalo (`LI.esc`, `LI.exploreCheck`, `LI.checkSteps`, `LI.shell`, `LI.explorer`...).
3. Lo fa JavaScript o il browser? Usalo.
4. Basta una riga? Una riga.
5. Solo allora: il minimo che funziona, scritto come il codice intorno.

Niente dipendenze npm né framework. Un nuovo componente in `src/components/` nasce quando
serve a una missione; si generalizza quando arriva il secondo caso che lo usa.

### Da non sacrificare mai per fare prima

- **Messaggi per gli studenti**: semplici, che dicono cosa fare (vedi le regole pedagogiche).
- **Accessibilità**: Atkinson Hyperlegible, testo ingrandibile, focus visibile, bersagli di
  almeno 44px, contrasto in tema chiaro **e scuro** (prova sempre tutti e due), nessuna
  animazione con `prefers-reduced-motion`, tutto usabile da tastiera.
- **Progressi degli studenti**: `storageKey`, id dei progetti, delle missioni e delle stelle
  non cambiano mai; ogni accesso a `localStorage` sta in un try/catch. Se una prova passa a un
  altro progetto, tiene l'id della stella e il nuovo progetto la elenca in `importStars`.
- **Sicurezza**: il testo scritto dallo studente o letto da un file passa da `LI.esc()` prima
  di finire in `innerHTML`.
- **Limiti**: il codice dello studente gira in un Worker con limite di tempo (`LI.runCFunction`).

## Qualità

- `npm test` deve essere verde prima di considerare finito un cambiamento. Controlla:
  - ogni file `.js` di `src/` è caricato da `index.html`, util.js per primo, app.js per ultimo;
  - ogni progetto e missione ha i campi obbligatori; id unici; link interni e comandi esistenti;
  - glossario senza doppioni e con missioni esistenti;
  - ogni progetto è nel catalogo una volta sola, e ogni id del catalogo esiste;
  - shell, preprocessore e laboratorio delle funzioni.
- Nel browser, `LI.exploreCheck` scrive in console un errore se in una verifica manca la spiegazione
  di un pezzo sbagliato, l'esempio diverso o la frase della risposta giusta: apri la console e
  controlla che sia vuota.
- Correggi un bug della logica scrivendo prima un test in `tests/` che lo riproduce.
- Commenti in italiano, brevi, che spiegano il perché, non il cosa.
- Per vedere un cambiamento apri la pagina e prova davvero la prova che hai toccato,
  sbagliando apposta almeno una volta, in tema chiaro e scuro, e a larghezza da telefono.
