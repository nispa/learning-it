# Learning IT

Percorsi di informatica trasformati in gioco, nel browser. Pensati prima di tutto per studenti
che hanno bisogno di un apprendimento personalizzato: struttura
prevedibile, niente fretta, ogni parola spiegata, ogni errore spiegato.

I progetti, nell'ordine del programma: **computer** (Prima di sedersi: com'è fatto un
computer, i pezzi fuori e dentro il case, cosa fa ognuno), **ambiente** (Il laboratorio: il computer del corso, cioè la
VM Vagrant + VirtualBox con Ubuntu e i laboratori in `/lab`, il terminale, i comandi, vim; non parla
di C) e **c-base** (C-Quest: dal file `.c` al programma). Tutto sulla dispensa
[2cornot2c](https://github.com/TheBitPoets/2cornot2c). L'obiettivo è trasformare via via
l'intero programma del corso in gioco, un progetto alla volta.

- Avvio: apri `index.html` (funziona anche da file, senza server). Senza parametri si apre il
  **menu iniziale** con tutto il programma (aree → percorsi → missioni); `?progetto=<id>` apre un
  progetto, e da ogni progetto il link «Menu» riporta al menu.
- Il programma completo sta in `src/catalog.js`: aree in ordine, con i percorsi pronti (id di un
  progetto) e quelli futuri (`{ title, desc }`, mostrati come «In arrivo»).
- Test: `npm test` (usa `node --test`, nessuna dipendenza da installare).

## Struttura

```
index.html                         carica css e <script> nell'ordine giusto; il corpo lo costruisce app.js
css/app.css                        stile (temi chiaro e scuro con light-dark())
src/core/util.js                   LI.esc, $, $$, registro di aree (LI.area), progetti (LI.project) e missioni (LI.mission)
src/core/progress.js               stelle in localStorage (LI.regStar, LI.give, LI.count)
src/core/games.js                  prove riutilizzabili: LI.quiz, LI.classify, LI.codeLines, LI.feedback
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
src/projects/<id>/                 un progetto
  project.js                       titolo, storageKey, desc (scheda nel menu), pagina iniziale, piè di pagina, glossario,
                                   uses (progetti di cui mostra anche il glossario), importStars (stelle spostate da un altro progetto)
  commands.js                      comandi spiegati parola per parola (se servono)
  missions/mN-nome.js              una missione per file: html + init() + spiegazioni degli errori
tests/                             node:test (tests/load.js carica src/ come fa index.html)
docs/aggiungere.md                 come si aggiunge una missione, un progetto, un componente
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
3. **Ogni risposta sbagliata ha la sua spiegazione.** Nei quiz, per ogni opzione sbagliata
   (`LI.feedback.q` o `x` nella domanda); nelle classificazioni, cosa vuol dire ogni categoria
   e un indizio per ogni elemento (`LI.feedback.c`). Mai «Sbagliato, riprova» e basta:
   la spiegazione dice perché *quella* scelta non va e come ragionare.
4. **Nessuno resta bloccato.** Dopo 2 errori sulla stessa domanda si mostra la risposta giusta,
   con la spiegazione (già in `games.js`). Niente punti tolti, niente tempo limite, niente timer.
5. **Struttura prevedibile.** Ogni missione: «Cosa imparerai», spiegazione con disegni, prove,
   riquadro giallo «Ricorda». I colori hanno sempre lo stesso significato (vedi `css/app.css`:
   le 4 fasi della compilazione, globale/locale, prototipo/definizione/chiamata).
6. **Linguaggio letterale.** Frasi brevi, un concetto per volta, «tu». Le metafore solo se
   dichiarate («È come…») e mai al posto della spiegazione vera.
7. **Approfondimenti chiusi, non ripetizioni.** Quello che è facoltativo va in
   `<details class="deep">`, con i rimandi alla dispensa e alle altre missioni.
   Non ripetere in un approfondimento quello che è già spiegato in una missione: collegalo.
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
    Al secondo errore: si mostra la risposta e lo studente la clicca. Le domande sono blocchi impilati
    (`LI.checkSteps`): la risposta giusta resta verde e ferma, sotto compare la domanda dopo.
    In fondo a ogni missione c'è «Vai avanti» (lo mette `app.js`). Modello: Il laboratorio, Missione 1.

Chi legge: prima lo studente; poi il docente di sostegno, che non conosce l'informatica ma ragiona
bene con matematica e fisica. Per lui un `<details class="deep">` breve con l'analogia tecnica
(es. «per chi conosce la simulazione numerica»). Se la pagina corregge la
   dispensa (es. ordine delle fasi), dillo al docente.

## Come scrivere codice qui

Prima leggi il codice e segui il flusso vero. Poi sali questa scala e fermati al primo gradino
che risolve il problema:

1. Serve davvero? Se no, non farlo.
2. C'è già nel progetto? Riusalo (`LI.esc`, `LI.quiz`, `LI.classify`, `LI.shell`, `LI.explorer`...).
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
- Nel browser, `games.js` scrive in console un errore se a una domanda manca la spiegazione
  di un'opzione sbagliata: apri la console e controlla che sia vuota.
- Correggi un bug della logica scrivendo prima un test in `tests/` che lo riproduce.
- Commenti in italiano, brevi, che spiegano il perché, non il cosa.
- Per vedere un cambiamento apri la pagina e prova davvero la prova che hai toccato,
  sbagliando apposta almeno una volta, in tema chiaro e scuro, e a larghezza da telefono.
