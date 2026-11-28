# Piano di lavoro

Stato al 28/11/2026. Si lavora un task alla volta, nell'ordine. Un task è finito quando:
`npm test` è verde, la pagina è provata nel browser (sbagliando apposta, tema chiaro e scuro,
larghezza da telefono, solo tastiera) e la console è vuota.

Legenda: `[ ]` da fare · `[~]` in corso · `[x]` fatto.

## Regole che valgono per tutti i task

- **Lo standard** è quello di AGENTS.md, regole 10–12. Il modello da copiare è Il laboratorio,
  Missione 1 (`src/projects/ambiente/missions/m1-computer.js`): pochi paragrafi, un disegno
  da usare, «Avanti» per i passi, verifiche cliccando il disegno con `LI.checkSteps`. Al primo
  errore si dice perché quella scelta non va e si dà un esempio diverso. Al secondo errore si mostra la risposta.
- **Le stelle già prese non si perdono.** Quando una prova vecchia (quiz o classify) diventa una
  prova nel disegno, la nuova prova **usa lo stesso id di stella** di quella che sostituisce. Se una
  prova sparisce senza un equivalente, la sua stella non conta più nel menu (vedi T0.2): meglio evitarlo.
- **Simile, non identico**: la teoria usa `hello.c` e i laboratori veri. Prove ed esercizi usano
  altri nomi (`saluto.c`, `meteo.c`...). Ogni missione finisce con «Dalla simulazione alla macchina
  vera»: una prova in `/lab` senza i comandi scritti, con un aiuto chiuso «Se ti blocchi».
- **Fedeli alla dispensa** (README di 2cornot2c). I punti in cui la pagina semplifica o corregge
  la dispensa vanno in `docs/note-dispensa.md`, non nella pagina.
- **Verifiche senza aiuti**: quando parte la verifica, il disegno perde gli aiuti dell'esplorazione
  (colori, righe evidenziate, memoria del simulatore) che darebbero la risposta.
- **Approfondimenti**: uno per missione, titolo «Approfondimenti», dentro un `<h4>` per argomento ed
  estratti brevi della dispensa (citazioni con sezione e link) che aiutano a capire la teoria.

## Fase 0 · Preparazione

- [x] **T0.1 Un componente per «esplora il disegno, poi verifica».** In `computer/m1-pezzi.js` c'è
  `explore()`: si clicca ogni pezzo, poi si apre la verifica a blocchi. In c-base e in computer M2 ci saranno altri casi:
  spostarlo in `src/components/explore-check.js` (`LI.exploreCheck`), con i testi passati come
  opzioni. Va caricato in `index.html` e computer M1 lo deve usare senza cambiare comportamento.
- [x] **T0.2 Le stelle ritirate non devono gonfiare il menu.** `LI.progress.peek` conta tutte le
  chiavi salvate, anche quelle di prove che non esistono più: nel menu potrebbe comparire 30/28.
  Prima un test che riproduce il caso, poi la correzione.
  *Fatto:* `saveTotal` salva l'elenco degli id delle stelle del progetto e `peek` conta solo
  quelli; i totali vecchi salvati come numero funzionano ancora (test in `tests/progress.test.js`).
- [x] **T0.3 Una verifica che si fa cliccando sul codice.** Molte prove di c-base chiedono «clicca la riga / la
  parola giusta». Esiste `LI.codeLines`: controllare se basta. Se non basta, un componente piccolo
  (codice con righe o parole cliccabili + `LI.checkSteps` + errori 1/2), con i test della logica.
  *Esito:* non serve. Righe e parole diventano pezzi cliccabili con `class="part" data-p tabindex="0"`
  e funzionano con `LI.pcSvg.wire/mark` e `LI.exploreCheck`. Se una verifica senza esplorazione
  serve due volte, si separa la parte «verifica» di `exploreCheck`.

- [x] **T0.4 Tolti `LI.quiz` e `LI.classify`** (e `LI.feedback`), non più usati da nessuna missione.
  Il controllo «manca la spiegazione di una risposta sbagliata» ora lo fa `LI.exploreCheck`
  (errore in console se manca `why`, `ex` o `ok`).

## Fase 1 · C-Quest (c-base) al nuovo standard

Una missione per task. Per ogni missione: meno testo, un disegno centrale, parti che si aprono
una alla volta (`data-after` / `data-until`), verifiche nel disegno, approfondimento per il
docente, «Ricorda», passaggio alla macchina vera. `LI.quiz` e `LI.classify` spariscono dalle missioni.

- [x] **T1.0 M0 · Gli attrezzi.** Disegno: un comando gcc come fila di blocchi colorati
  (programma / opzione / valore di `-o` / file da leggere). Si costruisce con «Avanti» una parola alla
  volta; poi le verifiche: «clicca la parola che diventa il nome del programma» su comandi
  diversi (`gcc meteo.c -o previsioni`, ordine scambiato...). Secondo disegno: una cartella con file
  (`.c`, `.h`, `.o`, eseguibile). Si clicca un file per sapere di che tipo è; verifica: «clicca il file che puoi
  avviare». Poi `./`: il terminale finto risponde `command not found` senza `./`.
  Stelle da tenere: `m0-parts`, `m0-build`, `m0-q`, `m0-ext`.
  *Fatto:* 4 parti che si aprono una alla volta. `m0-q` ora è «Dalla simulazione alla macchina vera»
  (cartella vera `/lab/0_intro`, con `gcc -o bin/0_hello 0_hello.c` come nella dispensa). `-c` e `-E`
  tolti da M0: si spiegano in M1. Nell'approfondimento c'è la svista della dispensa (lab 0: «gcc -o 0_hello bin/0_hello»).
  Da verificare a mano: la larghezza da telefono (il ridimensionamento della finestra non ha funzionato).
- [x] **T1.1 M1 · Le 4 fasi.** La catena di montaggio c'è già (`#pipe`): diventa il disegno da
  usare. Il file viaggia con «Avanti», e ogni fase mostra il file che entra e quello che esce. Verifiche dentro la
  catena: «clicca la fase che crea il `.o`», «clicca dove gcc si ferma con `-S`», «arriva un
  warning: clicca la fase che l'ha scritto». Oggetto o eseguibile: due scatole, un file da
  mettere in quella giusta. Al docente va detto che la dispensa nomina `printf.o`, mentre qui si parla di «libreria C».
  Stelle: `m1-order`, `m1-out`, `m1-obj`, `m1-q`, `m1-why`.
  *Fatto:* 5 parti, ognuna con `LI.exploreCheck`: le fasi (`m1-order`), i file in uscita (`m1-out`),
  dove fermarsi (`m1-why`), oggetto/libreria/eseguibile (`m1-obj`), cartella vera `/lab/0_intro` +
  prova senza comandi (`m1-q`). Nuove opzioni del componente: `wide` e `LI.fileCard`. Nell'approfondimento
  per il docente: `printf.o` della dispensa e `-masm=intel`.
- [x] **T1.2 M2 · Le variabili.** Il simulatore del tempo di vita è già il disegno giusto. Si
  aggiungono le verifiche nel codice: «clicca una riga dove `conta` si può usare», «clicca la `}`
  dove la variabile muore». Globale e locale si riconoscono cliccando nel codice, non con una classificazione.
  Stelle: `m2-props`, `m2-hunt`, `m2-vis`, `m2-def`.
  *Fatto:* 4 parti (la riga `int eta = 16;`, dove si vede, il simulatore con verifiche a simulatore
  fermo, due file con definizione ed `extern`), prova sulla macchina vera con `2_variabili.c`.
  Il docente ha scelto di tenere l'ordine M2 Variabili → M3 Funzioni: M2 spiega `raddoppia` in una riga
  e rimanda alla Missione 3.
- [x] **T1.3 M3 · Le funzioni.** Codice a tre colori (prototipo / definizione / chiamata): si
  clicca il pezzo che serve. «Togli il prototipo» mostra il warning nel terminale finto. Il file `.h` e la
  libreria si spiegano con un disegno a due strade (al compilatore va il `.h`, al linker il `.o`). Il laboratorio delle funzioni
  (`cToJs`) resta com'è. Stelle: `m3-cls`, `m3-lib`, `m3-lab-*`.
  **Passaggio dei parametri (per valore)** nella parte principale, non in un approfondimento: oggi c'è
  solo «la funzione riceve copie dei valori», chiuso. Disegno da seguire con «Avanti»: nella chiamata
  ogni valore viene **copiato** nella scatola del parametro, nell'ordine (primo valore → primo parametro);
  il parametro è una variabile locale della funzione; se la funzione la cambia, la variabile di `main`
  resta uguale; `return` riporta indietro un valore solo. Esempio della teoria: `1_funzioni.c` della
  dispensa (`sottrazione(minuendo, sottraendo)`: stessi nomi in `main` e nella funzione, ma scatole
  diverse). Verifiche con un esempio diverso: scambiare l'ordine dei valori, cambiare il parametro
  dentro la funzione. Collegamento con il simulatore del tempo di vita di M2.
  Il passaggio **per indirizzo** non va qui: serve conoscere i puntatori (T3.3, T3.4, come nella dispensa).
  *Fatto:* prototipo/definizione/chiamata cliccando un codice (`m3-cls`); passaggio dei parametri con
  `1_funzioni.c` e «Avanti», poi verifiche su `sconta(sconto, prezzo)` cliccando le scatole (stella
  nuova `m3-par`); compilatore finto del prototipo (senza stella); `.h`/compilatore/libreria/linker
  (`m3-lib`); laboratorio invariato (`m3-lab-*`); prova sulla macchina vera con `1_funzioni.c`.
- [x] **T1.4 M4 · gcc con più file.** Il terminale di prova c'è già. Si aggiunge un disegno dei file
  (`.c` → `.o` → eseguibile) che si aggiorna a ogni comando. L'errore `undefined reference` va
  mostrato nel disegno: il `.o` mancante, tratteggiato. Le domande `m4-q` diventano verifiche sul disegno.
  Esempio diverso dalla teoria (`meteo.c` + `conversioni.c`). Stelle: `m4-t1`…`m4-t7`, `m4-q`.
  *Fatto:* disegno main.c/operazioni.h/operazioni.c → .o → linker → calc con verifiche (`m4-q`:
  il .h non si scrive, cosa ricompilare, cosa manca); terminale con `ciao.c`, `meteo.c`, `conversioni.c`
  (`m4-t1`…`t7`); prova sulla macchina vera con `5_variabili_main.c`; riquadro «E in C++?».
- [x] **T1.5 M5 · Il preprocessore.** La macchina del preprocessore resta. Prima dell'editor libero
  si aggiunge un percorso guidato con «Avanti» (una direttiva per volta), poi le verifiche: «clicca la riga che
  sparisce», «clicca cosa diventa `QUADRATO(1+2)`». Esempio della dispensa (`1+2*1+2`). Si aggiunge
  la protezione degli header (`#ifndef`), che la dispensa spiega. Stella: `m5-q`.
  *Fatto:* un file riga per riga (`m5-q`), la trappola delle parentesi in tre casi (`m5-par`, nuova),
  la macchina del preprocessore (senza stella), la protezione di `conversioni.h` (`m5-guard`, nuova),
  prova sulla macchina vera in `/lab/2_preprocessor` (`macro.c`, `direttiva_ifdef.c`).
- [x] **T1.6 Pagina iniziale di c-base.** Va aggiornata: struttura delle missioni, come funzionano le verifiche,
  stesso tono della pagina iniziale di computer.

- [x] **T1.7 Estratti della dispensa negli Approfondimenti** di Il laboratorio (M1–M4): la
  dispensa ha le sezioni «Installare l'ambiente di sviluppo», «Gestire l'ambiente con la TUI Windows»,
  «Laboratori». c-base M2–M5 li ricevono nei loro task (T1.2–T1.5), che uniscono anche i loro più
  approfondimenti in uno solo.

## Fase C++ · Dal C al C++

Per chi impara il C++ partendo da questo progetto. Fonte: lo standard del C++ e cppreference.com
(non c'è una dispensa del C++). Il compilatore è `g++`, già nella macchina virtuale del corso
(`build-essential` nel Vagrantfile della dispensa).

- [x] **TC.0 Riquadro «E in C++?»** nelle missioni di C-Quest, prima degli Approfondimenti
  (`<details class="cpp">`, regola in AGENTS.md). Fatto per M0–M3; M4 e M5 lo ricevono in T1.4 e T1.5.
- [x] **TC.1 Catalogo**: «Dal C al C++» nell'area «Altri linguaggi», come percorso «In arrivo».
- [x] **TC.2 Il progetto `cpp-base` «Dal C al C++»**: `project.js` (storageKey nuovo e per sempre),
  catalogo, test di storageKey e id, `uses: ['c-base', 'ambiente']` per il glossario. Ogni missione
  parte da quello che C-Quest ha già spiegato e mostra prima cosa resta uguale, poi cosa cambia.
- [x] **TC.3 M1 · g++ e il primo programma**: `.cpp`, `g++`, `#include <iostream>`, `std::cout` e
  `std::cin` al posto di `printf`/`scanf`, `std::` e `using namespace std`. Disegno: lo stesso
  programma in C e in C++ affiancati, righe da cliccare (uguale / diversa).
  *Fatto:* `cpp-base` con M1 «Il primo programma in C++»: programmi affiancati (`cpp1-pair`), cout/cin
  con le frecce (`cpp1-io`), terminale finto con g++ e l'errore del linker con gcc (`cpp1-gpp`),
  prova sulla macchina vera (`anni.cpp`). I riquadri «E in C++?» di C-Quest ora portano al percorso.
- [x] **TC.4 M2 · Le funzioni in C++**: prototipo obbligatorio, `()` = nessun parametro, overloading,
  parametri con valore predefinito, **passaggio per riferimento** (`int &n`): la fotocopia di c-base M3
  diventa «l'originale». Disegno: le scatole di M3, con la freccia del riferimento.
  *Fatto:* tre programmi con le risposte di gcc 13 e g++ 13 (`cpp2-diff`: prototipo mancante = errore
  `not declared in this scope`, `()` = nessun parametro), overloading con `area` (`cpp2-over`), copia
  e riferimento con «Avanti» e verifiche su `azzera(int &a, int b)` (`cpp2-ref`), prova sulla macchina
  vera con `scambia.cpp`. Negli Approfondimenti: la `&` con due significati, valori predefiniti, C23.
- [x] **TC.5 M3 · Tipi e testo**: `bool`, `std::string` rispetto al testo del C, `const`.
  Dopo il percorso C «Dati e operatori».
- [x] **TC.6 M4 · Memoria**: `new`/`delete` rispetto a `malloc`/`free`. Dopo i percorsi sui puntatori.
- [x] **TC.7 M5 · Classi e oggetti**: una `struct` con le sue funzioni. Dopo «Matrici e strutture».

## Fase 2 · Prima di sedersi (computer) più grande

La dispensa non ha un capitolo sull'hardware: qui si prepara il terreno per il laboratorio e per
«Rappresentazione delle informazioni» (bit, byte, celle di memoria), che arriva con il percorso
C «Dati e operatori». Una metafora per missione, dichiarata. M1 usa la cucina: le altre missioni ne usano altre.

- [x] **T2.1 M2 · Il viaggio di un programma.** Cosa succede quando apri un programma: il disco
  manda il programma alla RAM, la CPU lo esegue, la scheda video manda l'immagine al monitor. Si segue con «Avanti» sul disegno
  `LI.pcSvg.inside()`, e le frecce mostrano il percorso dei dati. Verifiche: «clicca dove va il programma
  quando lo apri», «salvi: clicca dove va il file». Il sistema operativo compare come il programma che
  fa partire gli altri, così si collega ad ambiente M1 (Windows, Ubuntu).
- [-] **T2.2 M3 · Bit e byte.** *Spostato*: lo copre «Dati e operatori», Missione 1 (T3.1.1), che segue la dispensa. Un interruttore = un bit. Si accendono 8 interruttori e si vede il
  numero che nasce (solo interi senza segno). La memoria è una fila di celle da un byte, ognuna con il suo
  indirizzo. Verifiche cliccando gli interruttori («fai il numero 5»). Al docente si propone un approfondimento
  sulla base 2. È fedele alla dispensa: «sequenze di bit», «memoria = sequenza di byte (celle)».
- [ ] **T2.3 M4 · Programmi, file e cartelle** (da decidere con il docente: forse lo copre già
  ambiente M2). Si fa solo se non ripete Il laboratorio.
- [ ] **T2.4** Glossario di computer per le parole nuove (bit, byte, cella, indirizzo, sistema
  operativo); controllare che ambiente e c-base rimandino a queste missioni invece di rispiegare.

## Fase 3 · Nuovi percorsi (dopo le fasi 1 e 2)

In ordine di catalogo e di dispensa. Ognuno parte con un task di progetto (id, storageKey,
catalogo, test), poi una missione per task.

- [x] **T3.1 Dati e operatori** (progetto `c-dati`), dalla dispensa «Rappresentazione delle
  informazioni» fino a «Operatori» (escluso «Controllo del flusso»). Laboratori `/lab/3_datatype` e
  `/lab/4_operators`. Una missione per task:
  - [x] **T3.1.0 Progetto** `c-dati` (storageKey `learning-it-c-dati-v1`), catalogo, test.
  - [x] **T3.1.1 M1 · Bit e byte**: il bit, 2^N combinazioni, codifica senza segno (pesi 8 4 2 1),
    esadecimale, la memoria come celle da un byte con un indirizzo. Big/little endian negli Approfondimenti.
  - [x] **T3.1.2 M2 · I numeri negativi**: complemento a due, intervallo dei valori, signed/unsigned.
  - [x] **T3.1.3 M3 · I tipi interi**: `int`, `short`, `long`, `char`, `unsigned`, `sizeof`, stampare con
    `%d %u %ld %x`, overflow.
  - [x] **T3.1.4 M4 · Cambiare tipo**: cast esplicito e implicito, estensione e troncamento.
  - [x] **T3.1.5 M5 · Il tipo `char`**: un carattere è un numero (ASCII), `%c`.
  - [x] **T3.1.6 M6 · Costanti e operatori**: `=`, `+ - * /`, divisione intera, `%`, `++ --`, `sizeof`.
- [x] **T3.2 Decisioni e cicli**: `if`/`else`, condizioni, `for`, `while`, `do-while`, `switch`,
  `break`/`continue`.
- [x] **T3.3 Puntatori, vettori e stringhe.**
- [x] **T3.4 Funzioni e memoria**: passaggio per indirizzo (quello per valore è già in c-base M3), classi di memorizzazione
  (`static`, `extern`, linkage), allocazione dinamica.
- [x] **T3.5 Matrici e strutture.**
- [x] **T3.6 Programmi in più file e debugger (gdb).**
- [x] **T3.7 Assembly** (ASM_PROGRAMMING.md della dispensa).

## Fase 4 · Altro prima del C (fatto)

- [x] **Rappresentare l'informazione** (`informazione`, M1–M7), dalle slide UDA_1 del corso.
- [x] **Il sistema operativo** (`sistema-operativo`, M1–M5).
- [x] **Prima di sedersi** M3: quando accendi il computer.
- [x] **Dal C al C++** fino a M7 (`string`, `vector`, `new`/`delete`, classi).

## Fase 5 · Migrazione a React + TypeScript (ramo `react`)

Il piano, le fasi e a che punto siamo stanno in `docs/migrazione-react.md`. La v1.0 è `master` (tag `v1.0`), la v2.0 è
il ramo `react`.

- [x] **Fase 0** · Vite + React + TS, v1.0 in `legacy/`, CI.
- [~] **Fase 1** · contenuti in JSON, schema e validazione, progressi con esporta/importa, menu, progetto e glossario in
  React. Manca la logica pura in `engine/` (si porta con i componenti che la usano).
- [ ] **Fase 2** · le 51 missioni-dati dai JSON.
- [ ] **Fase 3** · l'editor delle missioni.
- [ ] **Fase 4** · le 20 missioni su misura.
- [ ] **Fase 5** · Playwright su tutto, `react` diventa `master`.

## Domande aperte per il docente

- Il C++: la ragazza che lo impara fa anche il percorso C, o solo il C++? Se solo il C++, il percorso
  «Dal C al C++» non basta: servirebbero le basi (compilazione, variabili, funzioni) dette in C++.
- Il C++ ha un libro o un programma di riferimento da seguire? Per ora la fonte è cppreference.
- Computer M4 (programmi, file e cartelle): serve, o basta Il laboratorio, Missione 2?
- Le sviste e le semplificazioni della dispensa sono in `docs/note-dispensa.md`: alcune vanno decise
  prima di c-base M3 (`int somma();`, header con una definizione) e del percorso «Funzioni e memoria» (`extern`).
