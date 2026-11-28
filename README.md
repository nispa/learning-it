# Learning IT

Percorsi di informatica trasformati in gioco, direttamente nel browser.
Pensati per un apprendimento personalizzato: struttura sempre uguale, nessun tempo limite,
ogni parola tecnica spiegata prima di usarla, ogni errore spiegato con parole semplici.

## Provalo online

Questo è il ramo `react`: la **v2.0**, in costruzione. È la stessa cosa riscritta con React e TypeScript, con un editor delle
missioni. Il piano e a che punto siamo: [docs/migrazione-react.md](docs/migrazione-react.md).

- **v1.0** (ramo `master`, tag `v1.0`): [nispa.github.io/learning-it](https://nispa.github.io/learning-it/), su GitHub Pages.
  Anche su Cloudflare: [learning-it.nisspa.workers.dev](https://learning-it.nisspa.workers.dev/).
- **v2.0** (questo ramo): menu, pagine dei percorsi, glossario, «I tuoi progressi» e 51 missioni su 71 sono già nuovi.
  Le altre 20 (quelle con un gioco su misura) si aprono ancora nella v1.0, che il build copia in `dist/legacy/`.

I progressi (le stelle) sono salvati nel browser, separati per ogni indirizzo: quelli di un sito non si vedono su un altro, né aprendo
la v1.0 dal disco. Per portarli da un indirizzo all'altro, nel menu della v2.0 c'è **«I tuoi progressi»**:
«Esporta i progressi» salva un file, «Importa i progressi» lo legge sull'altro indirizzo e aggiunge le stelle.

## Progetti

Il sito si apre sul **menu iniziale**, con tutte le aree del programma. Ogni percorso pronto si può aprire anche direttamente:

| Progetto | Contenuto | Si apre con |
|---|---|---|
| **Prima di sedersi** (`computer`) | Come lavorano insieme i pezzi e cosa succede quando accendi; com'è fatto un computer, i pezzi fuori e dentro il case e cosa fa ognuno. | `?progetto=computer` |
| **Rappresentare l'informazione** (`informazione`) | Comunicazione e codici; analogico, digitale e binario; i sistemi posizionali; da base 10 a un'altra base con le divisioni ripetute (anche con la virgola); binario, ottale ed esadecimale a gruppi; immagini (pixel, RGB, peso, compressione, vettoriale); suoni e video. Sulle slide dell'Unità di apprendimento 1 del corso. | `?progetto=informazione` |
| **Il sistema operativo** (`sistema-operativo`) | Cosa fa il sistema operativo (strati, chiamate di sistema, kernel, driver); programmi e processi, multitasking e scheduler; la memoria dei processi, protezione e swap; file system, estensione, percorso, Cestino; utenti, permessi r/w/x, amministratore. | `?progetto=sistema-operativo` |
| **Il laboratorio** (`ambiente`) | Il computer del corso (VM VirtualBox + Vagrant con Ubuntu e `/lab`), il terminale, com'è fatto un comando, vim. Sulla dispensa [2cornot2c](https://github.com/TheBitPoets/2cornot2c). | `?progetto=ambiente` |
| **C-Quest** (`c-base`) | Gli attrezzi del C, le 4 fasi della compilazione, variabili, funzioni e passaggio per valore, gcc con più file, il preprocessore. Sulla dispensa [2cornot2c](https://github.com/TheBitPoets/2cornot2c). | `?progetto=c-base` |
| **Dati e operatori** (`c-dati`) | Bit, byte, esadecimale e celle di memoria; numeri negativi in complemento a due e somme in binario; tipi interi e overflow; cast, estensione e troncamento; `char` e tabella ASCII; costanti `const` e operatori (`=`, `+ - * / %`, `sizeof`, `++ --`). Sulla dispensa [2cornot2c](https://github.com/TheBitPoets/2cornot2c). | `?progetto=c-dati` |
| **Decisioni e cicli** (`c-flusso`) | Condizioni con gli operatori di confronto e logici (`&& || !`); `if`, `else`, `else if`; `switch` con `case`, `break`, `default`; i cicli `while`, `do-while` e `for`; `break` e `continue`. Ogni missione fa seguire un programma riga per riga. Sulla dispensa [2cornot2c](https://github.com/TheBitPoets/2cornot2c). | `?progetto=c-flusso` |
| **Puntatori, vettori e stringhe** (`c-puntatori`) | L'indirizzo di una variabile e il puntatore (`&`, `*`, `%p`); i puntatori senza valore e `NULL`; i vettori e gli indici; l'aritmetica dei puntatori (`p + 1`, `t[i]` = `*(t + i)`); le stringhe e `\0`, `%s`, `strlen`; vettore o puntatore, letterali e `const char *`. La memoria è disegnata a scatole, con gli indirizzi. Sulla dispensa [2cornot2c](https://github.com/TheBitPoets/2cornot2c). | `?progetto=c-puntatori` |
| **Funzioni e memoria** (`c-memoria`) | Dove sta la copia di un parametro (lo stack); il passaggio per indirizzo (`f(&x)`, `int *p`); i vettori passati alle funzioni e `const`; `malloc`, il controllo di `NULL` e `free`; le zone della memoria (text, data, BSS, heap, stack) e le variabili `static`. Sulla dispensa [2cornot2c](https://github.com/TheBitPoets/2cornot2c). | `?progetto=c-memoria` |
| **Matrici e strutture** (`c-strutture`) | Le matrici (righe, colonne, e come stanno in memoria); le liste di stringhe con un vettore di puntatori o una matrice di `char`; le matrici chieste con `malloc` e restituite con `free`; le strutture (`struct`, `.` e `->`); passare una struttura a una funzione. Sulla dispensa [2cornot2c](https://github.com/TheBitPoets/2cornot2c). | `?progetto=c-strutture` |
| **Programmi in più file** (`c-moduli`) | Una globale usata da due file con `extern`; `static` fuori dalle funzioni (solo nel suo file); errori del compilatore ed errori del linker (*undefined reference*, *multiple definition*) e cosa va nel `.h`; il debugger GDB (`break`, `run`, `next`, `print`, `continue`) e la caccia a un errore in due file, con un GDB finto. Sulla dispensa [2cornot2c](https://github.com/TheBitPoets/2cornot2c). | `?progetto=c-moduli` |
| **Assembly** (`asm-base`) | Assembly x86-64 con la sintassi di NASM, sulla parte Assembly della dispensa: i registri e le loro parti (`rax`, `eax`, `ax`, `al`); `mov` con la memoria, le etichette, le parentesi quadre e il little endian; i flag ZF, SF, CF, OF; `cmp` e i salti per cicli e if; il primo programma con `.data`, `_start` e le `syscall` write ed exit. | `?progetto=asm-base` |
| **Dal C al C++** (`cpp-base`) | Per chi passa dal C al C++: `g++`, `std::cout` e `std::cin`, prototipi obbligatori, overloading e passaggio per riferimento (`int &`); `bool`, `const`, `static_cast`, `nullptr` e le graffe; `std::string`; `std::vector` e il for su tutti gli elementi; `new` e `delete`; dalla struct alla classe (metodi, `public`/`private`, costruttore). | `?progetto=cpp-base` |

## Caratteristiche

- **Missioni con stelle**: spiegazione con disegni interattivi da esplorare, verifiche a blocchi dentro il disegno (una parte sblocca la successiva), prova sulla macchina vera, «E in C++?», «Approfondimenti» e riquadro giallo «Ricorda». Le stelle restano salvate nel browser.
- **Errori spiegati**: ogni risposta sbagliata dice perché quella scelta non va e propone un esempio diverso; al secondo errore la pagina evidenzia la risposta giusta.
- **Simulazioni che spiegano**: interruttori dei bit (con e senza segno), terminale con cartelle da esplorare, vim, gcc con più file, preprocessore riga per riga, laboratorio per scrivere funzioni C e provarle.
- **Comandi parola per parola**: `gcc -o hello hello.c`, `gcc -E hello.c > hello.i`... ogni parola cliccabile.
- **Glossario** con ricerca (ogni percorso include anche le parole dei percorsi precedenti che usa).
- **Accessibile**: Atkinson Hyperlegible, testo ingrandibile, tema chiaro e scuro, tutto usabile da tastiera.
- **Niente da installare** per chi studia: è un sito statico (la cartella `dist/`).

## Sviluppo

Requisiti: [Node.js](https://nodejs.org) 22 o successivo.

```sh
npm install
npm run dev     # la v2.0 in sviluppo
npm test        # Vitest (v2.0) e i test della v1.0 in legacy/
npm run build   # crea dist/, da pubblicare (con dentro legacy/)
npm run test:browser   # prova le missioni nel browser (serve Edge, o BROWSER=chrome)
node scripts/convert-old.ts   # rifà content/ dalla v1.0 (serve Edge, o BROWSER=chrome)
```

- Regole del progetto (tecniche e pedagogiche, per persone e agenti): [AGENTS.md](AGENTS.md)
- Come aggiungere missioni, progetti o componenti: [docs/aggiungere.md](docs/aggiungere.md)
- Note sulla dispensa per il docente del corso: [docs/note-dispensa.md](docs/note-dispensa.md)
