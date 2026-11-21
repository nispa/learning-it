/* Il programma completo: le aree e i loro percorsi, nell'ordine in cui si studiano.
   Un percorso pronto si scrive con il suo id di progetto ('c-base').
   Uno non ancora pronto si scrive { title, desc }: nel menu appare come «In arrivo».
   Quando un percorso diventa pronto, si sostituisce l'oggetto con l'id del nuovo progetto.
   L'ordine dell'area C segue i capitoli della dispensa 2cornot2c. */
(function (root) {
const LI = root.LI;

LI.area({
  id: 'sedersi', num: 1,
  title: 'Prima di sedersi',
  desc: 'Com\'è fatto un computer e come funziona, prima ancora di usarlo.',
  items: ['computer'],
});

LI.area({
  id: 'laboratorio', num: 2,
  title: 'Prima di programmare',
  desc: 'Il computer del corso e il terminale: gli attrezzi che userai in tutti i percorsi.',
  items: ['ambiente'],
});

LI.area({
  id: 'c', num: 3,
  title: 'Programmare in C',
  desc: 'Il linguaggio C, dalla prima riga di codice alla memoria del computer.',
  items: [
    'c-base',
    { title: 'Dati e operatori', desc: 'Come il computer conserva i numeri e le lettere. Tipi di dato, costanti, operazioni.' },
    { title: 'Decisioni e cicli', desc: 'Far scegliere al programma cosa fare, e fargli ripetere delle istruzioni.' },
    { title: 'Puntatori, vettori e stringhe', desc: 'Lavorare con gli indirizzi della memoria, con le liste di valori e con il testo.' },
    { title: 'Funzioni e memoria', desc: 'Passare dati alle funzioni e chiedere memoria mentre il programma gira.' },
    { title: 'Matrici e strutture', desc: 'Tabelle di valori e dati composti da più parti.' },
    { title: 'Programmi in più file', desc: 'Dividere un programma in moduli e cercare gli errori con un debugger.' },
    { title: 'Assembly', desc: 'Il linguaggio più vicino alla CPU.' },
  ],
});

LI.area({
  id: 'linux', num: 4,
  title: 'Programmare con Linux',
  desc: 'Usare il sistema operativo dai programmi che scrivi.',
  items: [
    { title: 'Linux per chi programma', desc: 'Dalla dispensa: i programmi in C che lavorano con il sistema operativo.' },
  ],
});

LI.area({
  id: 'altri', num: 5,
  title: 'Altri linguaggi',
  desc: 'Dopo il C, un altro linguaggio. Quello che hai imparato in C ti servirà anche qui.',
  items: [
    { title: 'Un nuovo linguaggio', desc: 'Il linguaggio si sceglie con il docente.' },
  ],
});
})(typeof window !== 'undefined' ? window : globalThis);
