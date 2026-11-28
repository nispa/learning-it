# Note sulla dispensa

Per il docente del corso. Sono i punti in cui le pagine di Learning IT semplificano o correggono la
dispensa [2cornot2c](https://github.com/TheBitPoets/2cornot2c) (README.md). Le pagine per lo studente non ne
parlano: negli «Approfondimenti» ci sono solo estratti della dispensa che aiutano a capire.

Le sezioni hanno lo stesso nome dei titoli della dispensa. Controllato il 27/11/2026.

## Laboratori · laboratorio 0

- **Comando con i nomi scambiati.** Un esercizio scrive «Compila il sorgente con: `gcc -o 0_hello bin/0_hello`».
  Il comando giusto è `gcc -o bin/0_hello 0_hello.c`, come nel resto della dispensa e nel commento di
  `0_hello.c`. Con il comando sbagliato gcc prova a leggere `bin/0_hello` come file da compilare.
  Dove: c-base, Missione 0 (si usa la forma giusta).

## Il processo di compilazione

- **«File oggetto» per l'eseguibile.** La dispensa scrive che `-o` «specifica il nome del file oggetto (il
  file binario eseguibile)» e che il linker crea «un unico file oggetto (il file eseguibile)».
  Le pagine tengono separati i due nomi: **file oggetto** = `.o`, non si avvia; **eseguibile** = il programma.
  Per lo studente sono due cose diverse, e la Missione 1 ha una prova proprio su questa differenza.
- **`printf.o`.** La dispensa dice che il linker unisce `hello.o` e «il file oggetto relativo al codice della
  funzione printf(): printf.o». Il codice di `printf` sta nella libreria C (una raccolta di file oggetto),
  non in un file `printf.o`. Le pagine dicono «la libreria C».
- **`-masm=intel`.** La dispensa usa `gcc -S -masm=intel hello.c`. Le pagine usano `gcc -S hello.c`:
  `-masm=intel` cambia solo il modo di scrivere l'assembly, e sarebbe una parola in più da spiegare.

## Mapping signed - unsigned

Le pagine (Dati e operatori, Missione 2) usano i valori giusti. Nella dispensa:
- nella tabella, per W = 4 la codifica senza segno ha intervallo `[0, 16]`: è `[0, 15]` (`[0, 2^W - 1]`).
- «Per ottenere il valore della stessa sequenza nella codifica in complemento basta **sommare** a 14 il
  valore 16»: va **sottratto** (14 − 16 = −2), come mostra la formula subito dopo.
- «`1110 = -2 + 14`»: è `-2 + 16` = 14.

## Altri tipi interi, Stampare altri tipi di interi, Overflow int

Le pagine (Dati e operatori, Missione 3) usano i valori della macchina del corso. Nella dispensa:
- la tabella delle dimensioni dice che a 64 bit `long` è di 32 bit. Su Linux a 64 bit (la VM del corso,
  Ubuntu 24.04, sia x86-64 sia arm64) `long` è di **64 bit**, come `long long`. È Windows a 64 bit che
  tiene `long` a 32 bit.
- nella tabella dei segnaposto, `%ux`, `%uo`, `%hux`, `%huo`, `%lux`, `%luo` non esistono: `%x` e `%o`
  leggono già il numero senza segno (`%x`, `%hx`, `%lx`). E per `short` il segnaposto è `%hd`, non `%h`.
- l'overflow dei numeri **con segno** è mostrato come il giro del contachilometri. In C è «comportamento non
  definito»: di solito si vede il giro, ma non è garantito (con le ottimizzazioni il compilatore può
  comportarsi diversamente). Per i numeri senza segno invece il giro è garantito. Le pagine lo dicono
  negli Approfondimenti.

## Cast (conversione per assegnamento)

- Nell'esempio di 259 in un `unsigned char`, la dispensa scrive l'`int` come
  `00000000 00000000 0000001 00000011`: il terzo byte ha 7 bit. È `00000000 00000000 00000001 00000011`.

## char, Stampare un char, Costanti

- **`char` con o senza segno.** La dispensa dice che in `char` «il carattere viene memorizzato come un intero
  senza segno». In C `char` senza `signed` o `unsigned` ha segno deciso dall'architettura: su Linux x86-64 è
  **con segno** (−128 … 127), su Linux arm64 è **senza segno** (0 … 255). Per i codici ASCII (0 … 127) il
  valore è lo stesso in entrambi i casi.
- **Esponente in `0X41`.** Nella sezione «Stampare un `char`» c'è `0X41 = 0100 0001 = 1*2 + 1*2^0 = 64 + 1 = 65`:
  manca l'esponente 6 su `1*2^6`.
- **Sezione «Costanti».** Nella dispensa il paragrafo «Costanti» contiene solo `TODO`. La Missione 6 riprende
  la definizione di `const` data nell'«Introduzione» della dispensa e l'esempio `op_assegnamento.c` (`const int tre = 3;`).

## Da usare nelle prossime missioni

- **Funzioni · `int somma();`.** Nell'esempio `2_variabili.c` la dispensa chiama prototipo `int somma();`.
  In C le parentesi vuote non dicono niente sui parametri: il compilatore non può controllare le chiamate.
  Il prototipo completo è `int somma(int, int);`. c-base, Missione 3 insegna solo la forma completa
  (come `1_funzioni.c`: `int sottrazione(int, int);`) e non mostra `int somma();`. Attenzione: lo
  studente apre `2_variabili.c` nella prova sulla macchina vera di c-base M2 e lì vede `int somma();`.
  Se chiede, la risposta è: funziona, ma senza i tipi dei parametri il compilatore non controlla le chiamate.
- **Variabili globali con External Linkage · `extern int esterna = 2;`.** La dispensa la segna come
  «DICHIARAZIONE ERRORE». In C è una **definizione** valida (gcc dà solo un warning): diventa un errore
  del linker se `esterna` è definita anche in un altro file, come nell'esempio. Da decidere per il
  percorso «Funzioni e memoria».
- **Header con una definizione.** La dispensa dice: «Nei file header .h devono essere inserite solo le
  definizioni dei tipi e i prototipi». Ma `4_variabili.h` e `5_variabili.h` contengono
  `const int NUM_ITERATIONS = 2;`, che è una definizione. Se l'header fosse incluso da due file `.c`
  dello stesso programma, il linker darebbe errore. Da decidere per c-base, Missione 3/4.

## Controllo del flusso

- **`switch.c` · variabili senza valore iniziale.** `int a, b, c, other;` non sono inizializzate, e il
  programma le stampa e le incrementa: è un comportamento non definito, e l'output della dispensa
  scrive `<indefinito>`. Decisioni e cicli, Missione 3 lo usa come domanda nella prova sulla macchina
  vera e suggerisce `int a = 0, b = 0, c = 0, other = 0;`.
- **`logical_relational_operators.c` · i 30 anni.** Con `eta` uguale a 30 nessuna condizione è vera
  (`eta < 30` e `eta > 30` sono false) e il programma stampa «Hai esperienza». Decisioni e cicli,
  Missione 2 lo usa come domanda nella prova sulla macchina vera («Ora prova con 30 anni: perché?»).
- **«Lo switch è assolutamente equivalente a un if-else».** Ogni switch si scrive con if-else, ma non il
  contrario: `case` vuole valori interi costanti, quindi non può esprimere `eta < 18`. Le pagine lo dicono
  negli Approfondimenti di Missione 3.
- **`for(int j=0; ; j++)`.** In `break_continue.c` manca solo la condizione: le pagine lo dicono così e
  spiegano `for (;;)` a parte.

## Puntatori, vettori e stringhe

- **`4_pointers.c` · big endian o little endian.** La dispensa dice che l'output (`ptr_byte1 = 4` … `ptr_byte4 = 1`)
  mostra la configurazione **big endian**. È il contrario: il byte all'indirizzo più basso vale 4, cioè il byte meno
  significativo di `0x01020304`. È **little endian**, come tutti i PC x86. Le pagine (Puntatori, vettori e stringhe,
  Missione 5, e Dati e operatori, Missione 1) dicono little endian.
- **`33_pointers.c` · `ptr_a + 1` su variabili separate.** La dispensa mostra `a = 1, b = 2, a = 3` usando
  `*(ptr_a + 1)` e `*(ptr_a + 2)` su tre variabili distinte. È un comportamento non definito: solo gli elementi
  di un vettore sono di sicuro uno dopo l'altro (l'output del laboratorio scrive infatti `<fuori-oggetto>`).
  Anche la terza riga stampa «a =» invece di «c =». Le pagine fanno l'aritmetica solo dentro un vettore e lo
  dicono negli Approfondimenti di Missione 5. Vale anche per l'ultima parte di `8_pointers.c` (`&d - &b`).
- **«Un puntatore è un intero positivo (unsigned int)».** È una semplificazione: un puntatore è un tipo a sé,
  e sulle macchine del laboratorio occupa 8 byte (un `unsigned int` ne occupa 4). Le pagine dicono «contiene un
  indirizzo, occupa 8 byte».
- **`#define NULL 0`.** Nelle intestazioni di glibc `NULL` è `((void *)0)`. Le pagine dicono solo che vale 0 e
  vuol dire «non punta a niente».
- **`int vettore[5] = {0};` per «tutti gli elementi allo stesso valore».** Funziona solo con 0: con `{7}` il primo
  vale 7 e gli altri 0. Missione 4 lo fa scoprire nella prova sulla macchina vera (`2_array.c` con `{7}`).
- **Il nome del vettore come «puntatore costante».** La dispensa stessa lo chiama una «bugia didattica» e spiega
  la conversione array-puntatore. Le pagine dicono subito che il nome, in un calcolo, diventa l'indirizzo del primo
  elemento, e che un vettore non è un puntatore (Missione 7). Il commento di `6_pointers.c` dice ancora che
  `p = &a;` è un errore: gcc dà solo un avviso (tipi diversi, `int (*)[300]`); Missione 7 lo dice in «Se ti blocchi».
- **`char *ciao = "ciao";` senza `const`** (`1_strings.c`, `4_strings.c`). È permesso in C, ma la dispensa poi
  consiglia `const char *`. Le pagine usano `const char *` e spiegano il caso senza const negli Approfondimenti
  di Missione 7.
- **`0_pointers.c` · etichetta.** L'ultima `printf` scrive «p =» ma stampa q. Missione 1 lo dice in «Se ti blocchi».
- **Non usati qui.** `5_pointers.c` (`const` nei parametri), `9`-`12_pointers.c` (vettori di puntatori, matrici,
  `malloc`) e `7_array.c` (matrici) sono per i percorsi «Funzioni e memoria» e «Matrici e strutture».

## Funzioni e memoria

- **«Ogni funzione ritorna uno e un solo valore».** Una funzione `void` non ne ritorna nessuno (la dispensa lo
  dice poco dopo, in «Uso di void»). Le pagine dicono «al massimo un valore, con return».
- **`0_malloc.c` · nessun controllo di NULL.** La dispensa consiglia di controllare il puntatore di `malloc`, ma il
  laboratorio non lo fa. Funzioni e memoria, Missione 4 lo fa aggiungere nella prova sulla macchina vera.
- **«data segment (che si divide in tre zone: data, BSS e heap)».** Di solito l'heap si descrive come una zona a
  parte, non dentro il data segment. Le pagine elencano cinque zone: text, data, BSS, heap, stack.
- **BSS · «le variabili non inizializzate (es: int vet[100])».** Vale solo per le variabili globali e `static`: un
  `int vet[100];` dentro una funzione sta nello stack e ha valori sporchi. Le pagine dicono «globali e static senza
  valore».
- **`1_static_local.c` · «variabile automatica statica».** Il commento chiama `count` «variabile automatica
  statica»: è una variabile locale `static`, non automatica (automatica vuol dire nello stack). Le pagine dicono
  «static dentro una funzione».

## Matrici e strutture

- **«il nome della matrice è un puntatore doppio».** Non lo è: `int mat[6][7]`, in un calcolo, diventa un puntatore
  alla prima riga, di tipo `int (*)[7]`, non `int **`. `*mat` è la riga 0 (un `int[7]`), che diventa l'indirizzo
  di `mat[0][0]`: per questo `*(*mat + k)` funziona. Le pagine (Matrici e strutture, Missione 1) dicono solo che una
  riga è un vettore e che la matrice in memoria è una fila sola; il `char **` lo usano solo per la matrice con malloc.
- **`11_pointers.c` · letterali e `free`.** Il commento dice che i letterali sono nel «DATA segment che è a sola
  lettura» e che `free()` «proverà a scrivere» lì. Più preciso: i letterali stanno in una parte in sola lettura
  (di solito `.rodata`), e `free` di un indirizzo che non viene da `malloc` è un comportamento non definito (glibc di
  solito ferma il programma con «free(): invalid pointer»). In più le righe chieste con malloc vanno perse. Missione 3
  lo spiega in «Se ti blocchi».
- **`9_pointers.c`, `10_pointers.c` · nessun controllo sul mese.** Con 13 o con 0 l'indice è fuori dal vettore.
  Missione 2 lo fa provare nella prova sulla macchina vera.
- **`1_structs.c` nel README · `i->media / 10;te`.** Nel README c'è un «te» in più dopo il punto e virgola: così non
  si compila. Il file del laboratorio è giusto. Nella funzione c'è anche `float media = 0.0;`, che non si usa: il
  calcolo usa il campo `i->media`, e funziona solo perché main lo mette a 0 prima.
- **«passate per riferimento».** La dispensa dice che le struct si passano «per riferimento, cioè passando […] un
  puntatore». In C non ci sono riferimenti: è il passaggio per indirizzo (il riferimento è del C++, `conto &c`). Le
  pagine dicono «per indirizzo» e mettono il riferimento in «E in C++?».

## Programmi in più file

- **«extern int esterna = 2; // DICHIARAZIONE ERRORE».** Più preciso: con il valore, `extern` non è più una
  dichiarazione ma una definizione (gcc scrive il warning «initialized and declared 'extern'»). L'errore vero arriva dal
  linker, *multiple definition*, se `esterna` è definita anche in un altro file. Missione 1 lo dice negli Approfondimenti.
- **«spostando i prototipi delle funzioni e la DEFINIZIONE delle variabili globali in un file header».** Contraddice la
  regola che la dispensa dà poco dopo («Nei file header .h devono essere inserite solo le definizioni dei tipi e i
  prototipi»), che è quella giusta. `4_variabili.h` e `5_variabili.h` definiscono `const int NUM_ITERATIONS = 2;`:
  funziona solo perché l'header lo include un solo file `.c`. Se lo includessero due file, in C il linker scriverebbe
  *multiple definition* (in C una `const` globale ha external linkage; in C++ no). Il testo dice anche che la variabile
  è «DICHIARATA nel .h», ma lì è definita. Missione 3 usa proprio questo caso nella prova sulla macchina vera; le
  pagine mettono nel `.h` solo prototipi ed `extern`.
- **gcc nella macchina del corso.** Con Ubuntu 24.04 c'è gcc 13, che di default ha `-fno-common`: due `int x;` senza
  valore in due file danno *multiple definition*. Con gcc fino al 9 il linker li univa senza errore. Le pagine (Missioni
  2 e 3) seguono il gcc della macchina. Con gcc 13 la chiamata di una funzione senza prototipo è un warning (*implicit
  declaration*); da gcc 14 è un errore.
- **GDB.** La dispensa usa `break`, `run`, `next`, `print`, `continue`, `quit` e `x`. Le pagine aggiungono solo
  `break file.c:riga` e `break nome_funzione` in un altro file (Missione 5), e citano `step` negli Approfondimenti. Il
  GDB delle pagine è una simulazione: i messaggi sono quelli veri, accorciati (niente indirizzi delle librerie, niente
  domande «y or n»).

## Prima di sedersi (M2, M3) e Il sistema operativo

- **Fonti.** Né la dispensa né le slide UDA_1 parlano di come lavorano insieme i pezzi, dell'avvio (firmware UEFI/BIOS,
  bootloader) o del sistema operativo (processi, scheduler, memoria virtuale e swap, file system, utenti e permessi).
  Queste pagine usano conoscenze generali e semplificano molto: per esempio la memoria è disegnata a «blocchi» (le pagine
  vere sono di 4 KiB), lo scheduler come un giro di turni uguali (round robin), il file system come un registro nome →
  blocchi. Se il corso ha un suo programma su questi argomenti, le pagine vanno allineate a quello.
- **Prove sul computer vero.** Vengono prima del Laboratorio, quindi usano Windows (Gestione attività, Gestione dispositivi,
  Esplora file, Proprietà → Sicurezza), non il terminale.

## Rappresentare l'informazione (slide UDA_1)

Fonte: le 8 presentazioni in `lab/lessons/UDA_1`. Cose da correggere o aggiornare nelle slide:

- **Unicode «16 bit (2 byte) con 2^16 possibili codici, 65.536»** (UA1_LEZ02, slide 31). Era vero per le prime
  versioni; oggi Unicode ha più di un milione di posti (fino a U+10FFFF), e su Internet si usa quasi sempre UTF-8, da 1 a
  4 byte per carattere. La Missione 2 lo dice negli Approfondimenti.
- **MP3 «riduce di 12 volte l'ingombro dei file audio senza alterarne la qualità»** (UA1_LEZ07, slide 18). L'MP3 è una
  compressione con perdita: la qualità cambia, anche se l'orecchio quasi non se ne accorge. Le pagine dicono «toglie i
  suoni che l'orecchio non sente».
- **Prefissi del byte** (UA1_LEZ02, slide 32): le slide calcolano i multipli come potenze di 2. Oggi kB = 1.000 byte e
  KiB = 1.024 byte (prefissi binari IEC); molti programmi scrivono KB per tutti e due. La Missione 2 lo spiega.
- **Refusi:** «LSM» al posto di LSB (UA1_LEZ02, slide 27); nelle conversioni da ottale ed esadecimale il titolo dice
  «Convertiamo il numero binario» (UA1_LEZ03, slide 16–20); nella parte sull'esadecimale «Il sistema ottale viene usato…»
  e «separiamo i bit a gruppi di 3» (UA1_LEZ05, slide 20 e 22, dove i gruppi sono di 4); «di\gitale» (UA1_LEZ06, slide 5);
  una frase tagliata, «il file in RGB è più piccolo del 2…» (UA1_LEZ06, slide 18).
- **Sistema operativo.** Né la dispensa né le slide UDA_1 parlano del sistema operativo prima del C: il percorso sul
  sistema operativo usa fonti generali.

## Assembly

- **NASM e SASM non sono nella macchina del corso.** `packer/provision/toolchain.sh` e il `Vagrantfile` installano gcc,
  gdb, make, git, vim; NASM e SASM no, mentre la dispensa (ASM_PROGRAMMING.md) li usa da subito. Le prove sulla macchina
  vera del percorso Assembly usano quindi `gcc -S -masm=intel` e GDB (`info registers`, `print $al`, `display $eflags`);
  solo la Missione 5 chiede NASM, e dice di controllare con `nasm -v` e di chiederlo al docente
  (`sudo apt install nasm`).
- **CPU ARM.** `toolchain.sh` prevede anche `aarch64`: su un computer con CPU ARM (per esempio un Mac recente) la VM è
  ARM, e l'assembly x86-64 non gira. La Missione 1 fa controllare `uname -m`.
- **`mov [RunningSum],0` e `add [RunningSum],3`** (Salti condizionati): così NASM dà l'errore «operation size not
  specified», perché non sa quanti byte scrivere. La versione subito dopo, con `word`, è giusta. Le pagine spiegano
  `byte`/`word`/`dword`/`qword` nella Missione 2.
- **`nasm -f elf64 -g -F stabs`.** Con elf64 il formato di debug di default è DWARF, quello che GDB legge meglio;
  `-F stabs` è un formato vecchio. Le pagine scrivono solo `nasm -f elf64 -g`.
- **INC e DEC.** La dispensa elenca i flag cambiati da DEC e INC; vale la pena dire esplicitamente che non toccano CF
  (al contrario di ADD e SUB). La Missione 3 lo mostra con `dec` sotto lo zero e `inc` da 127.
- **Scrivere un registro a 32 bit.** In x86-64 `mov eax,…` azzera i 32 bit alti di RAX, mentre `mov ax,…` e `mov al,…`
  no. La dispensa non lo dice nella parte sui registri; la Missione 1 lo fa vedere.

## Licenza

Il repository della dispensa non ha un file di licenza. Per questo gli estratti nelle pagine sono brevi
(una o due frasi), tra virgolette, con la sezione e il link: sono citazioni, non copie.
