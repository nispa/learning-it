# Learning IT

Percorsi di informatica trasformati in gioco, direttamente nel browser.
Pensati per un apprendimento personalizzato: struttura sempre uguale, nessun tempo limite,
ogni parola tecnica spiegata prima di usarla, ogni errore spiegato con parole semplici.

La demo si trova qua: [learning-it](https://learning-it.nisspa.workers.dev/).

## Progetti

| Progetto | Contenuto | Si apre con |
|---|---|---|
| **prima di sedersi** (`computer`) | Informazioni propedeutiche sul funzionamento del computer | `index.html` |
| **il laboratorio** (`ambiente`) | L'ambiente su cui girerà lo sviluppo. Gli attrezzi (terminale, cartelle, vim), presi dalla dispensa [2cornot2c](https://github.com/TheBitPoets/2cornot2c). | `index.html` |
| **C-Quest** (`c-base`) | Il processo di compilazione, variabili e proprietà, funzioni, gcc con più file, preprocessore. Sulla dispensa [2cornot2c](https://github.com/TheBitPoets/2cornot2c). | `index.html` |

## Caratteristiche

- **Missioni con stelle**: spiegazione con disegni, prove, riquadro «Ricorda». Le stelle restano salvate nel browser.
- **Errori spiegati**: ogni risposta sbagliata dice perché non va; dopo due tentativi la pagina mostra la risposta giusta.
- **Simulazioni che spiegano**: terminale con cartelle da esplorare (e un tesoro da trovare), vim, gcc con più file,
  preprocessore che mostra riga per riga cosa ha fatto, laboratorio per scrivere funzioni C e provarle.
- **Comandi parola per parola**: `gcc -o hello hello.c`, `gcc -E hello.c > hello.i`... ogni parola cliccabile.
- **Glossario** con ricerca.
- **Accessibile**: Atkinson Hyperlegible, testo più grande, tema chiaro e scuro, tutto da tastiera.
- **Niente da installare**: pagina statica, funziona anche aprendo il file.

## Per iniziare

Apri `index.html` nel browser.

## Sviluppo

Requisiti: [Node.js](https://nodejs.org) 20 o successivo, solo per i test. Nessuna dipendenza, nessuna build.

```sh
npm test
```

Le regole del progetto (tecniche e pedagogiche, per persone e agenti) sono in [AGENTS.md](AGENTS.md).
Per aggiungere missioni, progetti o componenti: [docs/aggiungere.md](docs/aggiungere.md).
