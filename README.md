# Learning IT

Percorsi di informatica trasformati in gioco, direttamente nel browser.
Pensati per un apprendimento personalizzato: struttura sempre uguale, nessun tempo limite,
ogni parola tecnica spiegata prima di usarla, ogni errore spiegato con parole semplici.

La demo si trova qua: [learning-it](https://learning-it.nisspa.workers.dev/).

## Progetti

Aprendo `index.html` si apre il **menu iniziale** con tutte le aree del programma. Ogni percorso pronto si può aprire anche direttamente:

| Progetto | Contenuto | Si apre con |
|---|---|---|
| **Prima di sedersi** (`computer`) | Com'è fatto un computer, i pezzi fuori e dentro il case e cosa fa ognuno. | `index.html?progetto=computer` |
| **Il laboratorio** (`ambiente`) | Il computer del corso (VM VirtualBox + Vagrant con Ubuntu e `/lab`), il terminale, com'è fatto un comando, vim. Sulla dispensa [2cornot2c](https://github.com/TheBitPoets/2cornot2c). | `index.html?progetto=ambiente` |
| **C-Quest** (`c-base`) | Gli attrezzi del C, le 4 fasi della compilazione, variabili, funzioni e passaggio per valore, gcc con più file, il preprocessore. Sulla dispensa [2cornot2c](https://github.com/TheBitPoets/2cornot2c). | `index.html?progetto=c-base` |
| **Dati e operatori** (`c-dati`) | Bit, byte, esadecimale e celle di memoria; numeri negativi in complemento a due e somme in binario; tipi interi e overflow; cast, estensione e troncamento; `char` e tabella ASCII; costanti `const` e operatori (`=`, `+ - * / %`, `sizeof`, `++ --`). Sulla dispensa [2cornot2c](https://github.com/TheBitPoets/2cornot2c). | `index.html?progetto=c-dati` |
| **Decisioni e cicli** (`c-flusso`) | Condizioni con gli operatori di confronto e logici (`&& || !`); `if`, `else`, `else if`; `switch` con `case`, `break`, `default`; i cicli `while`, `do-while` e `for`; `break` e `continue`. Ogni missione fa seguire un programma riga per riga. Sulla dispensa [2cornot2c](https://github.com/TheBitPoets/2cornot2c). | `index.html?progetto=c-flusso` |
| **Dal C al C++** (`cpp-base`) | Per chi passa dal C al C++: `g++`, `std::cout` e `std::cin`, prototipi obbligatori, overloading e passaggio per riferimento (`int &`). | `index.html?progetto=cpp-base` |

## Caratteristiche

- **Missioni con stelle**: spiegazione con disegni interattivi da esplorare, verifiche a blocchi dentro il disegno (una parte sblocca la successiva), prova sulla macchina vera, «E in C++?», «Approfondimenti» e riquadro giallo «Ricorda». Le stelle restano salvate nel browser.
- **Errori spiegati**: ogni risposta sbagliata dice perché quella scelta non va e propone un esempio diverso; al secondo errore la pagina evidenzia la risposta giusta.
- **Simulazioni che spiegano**: interruttori dei bit (con e senza segno), terminale con cartelle da esplorare, vim, gcc con più file, preprocessore riga per riga, laboratorio per scrivere funzioni C e provarle.
- **Comandi parola per parola**: `gcc -o hello hello.c`, `gcc -E hello.c > hello.i`... ogni parola cliccabile.
- **Glossario** con ricerca (ogni percorso include anche le parole dei percorsi precedenti che usa).
- **Accessibile**: Atkinson Hyperlegible, testo ingrandibile, tema chiaro e scuro, tutto usabile da tastiera.
- **Niente da installare**: pagina statica, funziona anche aprendo `index.html` da file (`file://`).

## Per iniziare

Apri `index.html` nel browser.

## Sviluppo

Requisiti: [Node.js](https://nodejs.org) 20 o successivo, solo per i test. Nessuna dipendenza, nessuna build.

```sh
npm test
```

- Regole del progetto (tecniche e pedagogiche, per persone e agenti): [AGENTS.md](AGENTS.md)
- Come aggiungere missioni, progetti o componenti: [docs/aggiungere.md](docs/aggiungere.md)
- Note sulla dispensa per il docente del corso: [docs/note-dispensa.md](docs/note-dispensa.md)
