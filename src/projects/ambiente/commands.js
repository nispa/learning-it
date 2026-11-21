/* Comandi del terminale spiegati parola per parola (componente command-anatomy).
   Sono di tutti i progetti: LI.commands è unico. Qui quelli che non riguardano un linguaggio. */
(function (root) {
const LI = root.LI;
LI.commands = LI.commands || {};
Object.assign(LI.commands, {
 ls:{l:'ls',t:[['ls','prog','<b>ls</b> è il programma da avviare. Viene da <i>list</i> (elenca): mostra i nomi dei file nella cartella in cui ti trovi. Non serve aggiungere altro.']]},
 lsl:{l:'ls -l /lab',t:[['ls','prog','<b>ls</b> è il programma da avviare: elenca i file di una cartella.'],['-l','opt','<b>-l</b> è un\'<b>opzione</b>: lo capisci dal trattino <code>-</code> all\'inizio. La lettera <b>l</b> sta per <i>long</i> (lungo): oltre ai nomi, <code>ls</code> mostra anche dimensione e data di ogni file. È una <b>L minuscola</b>, non il numero 1.'],['/lab','arg','È un <b>argomento</b>: la cartella da elencare. Senza questa parola, <code>ls</code> elenca la cartella in cui sei adesso. Con questa parola elenca <code>/lab</code>, da qualunque cartella tu sia.']]},
 cd:{l:'cd /lab/0_intro',t:[['cd','prog','<b>cd</b> è il programma da avviare. Viene da <i>change directory</i> (cambia cartella).'],['/lab/0_intro','arg','È un <b>argomento</b>: la cartella in cui vuoi andare. Comincia con <code>/</code>, quindi è un percorso assoluto: funziona da qualunque cartella tu sia.']]},
 cat:{l:'cat appunti.txt',t:[['cat','prog','<b>cat</b> è il programma che <b>mostra</b> sullo schermo il contenuto di un file di testo. Serve per leggere un file senza aprirlo in un editor.'],['appunti.txt','arg','Il file da mostrare. Deve esistere nella cartella in cui sei.']]},
 cp:{l:'cp appunti.txt copia.txt',t:[['cp','prog','<b>cp</b> è il programma che copia un file. Viene da <i>copy</i>.'],['appunti.txt','arg','Il <b>primo</b> argomento: il file da copiare. Deve esistere già.'],['copia.txt','arg','Il <b>secondo</b> argomento: il nome della copia. <code>cp</code> la crea. L\'ordine conta: prima il file che c\'è, poi quello nuovo.']]},
 mkdir:{l:'mkdir esercizi',t:[['mkdir','prog','<b>mkdir</b> è il programma che crea una cartella. Viene da <i>make directory</i>.'],['esercizi','arg','Il nome della cartella da creare. La crea dentro la cartella in cui sei.']]},
 vim:{l:'vim note.txt',t:[['vim','prog','<b>vim</b> è un <b>editor di testo</b>: il programma con cui scrivi e modifichi i file dentro il terminale.'],['note.txt','arg','Il file da aprire. Se non esiste ancora, vim lo crea quando salvi.']]},
});
})(typeof window !== 'undefined' ? window : globalThis);
