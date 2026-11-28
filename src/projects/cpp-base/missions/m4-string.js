/* Missione 4 di «Dal C al C++»: std::string. Le pagine del C rimandano qui (c-puntatori M6 e M7).
   Fonte: cppreference.com.
   Metafora dichiarata, una sola: una stringa del C è come una fila di sedie già contate; std::string è come una
   panca che si allunga da sola quando arriva qualcuno.
   1. Un programma da seguire con «Avanti»; poi la verifica su un programma con un vettore di char e una std::string,
      cliccando le righe -> stella cpp4-str */
(function (root) {
const LI = root.LI;
const C = s => LI.esc(s);
const q = s => s === undefined ? undefined : `"${s}"`;

const CODE = ['#include <iostream>', '#include <string>', 'int main() {', '    std::string nome = "Ada";', '    std::string saluto = "Ciao, " + nome;', '    saluto += "!";', '    int n = saluto.size();', '    if (nome == "Ada")', '        std::cout << saluto << " " << n << "\\n";', '}'].map(C);
const steps = LI.codeTrace.record((s, v, print) => {
  s(1, '<code>#include &lt;string&gt;</code>: l\'header di <code>std::string</code>, il tipo del C++ per le stringhe.');
  v.nome = q('Ada'); s(3, '<code>std::string nome = "Ada";</code> Una stringa. Non devi dire quanto è lunga, e non devi pensare al <code>\\0</code> (<a href="?progetto=c-puntatori#m6">Puntatori, Missione 6</a>).', 'nome');
  v.saluto = q('Ciao, Ada'); s(4, 'Con <code>+</code> le stringhe si attaccano. In C servivano un vettore abbastanza grande e <code>strcat</code>.', 'saluto');
  v.saluto = q('Ciao, Ada!'); s(5, '<code>saluto += "!";</code> allunga la stringa. Lo spazio lo trova lei.', 'saluto');
  v.n = 10; s(6, '<code>saluto.size()</code> dice quanti caratteri ci sono: 10. È come <code>strlen</code>, ma la stringa lo sa già: non deve contare fino al <code>\\0</code>.', 'n');
  s(7, '<code>nome == "Ada"</code> confronta il <b>testo</b>. In C, con due stringhe, <code>==</code> confronta gli indirizzi: serviva <code>strcmp</code>. È vero.');
  print('Ciao, Ada! 10\n'); s(8, 'Stampa <code>Ciao, Ada! 10</code>.');
});

const PROG = ['#include <cstring>', '#include <string>', 'int main() {', ['c4', '    char a[6] = "pane";'], ['c5', '    std::string b = "pane";'], ['c6', '    strcat(a, "lino");'], ['c7', '    b += "lino";'],
  ['c8', '    bool u1 = strcmp(a, "pane") == 0;'], ['c9', '    bool u2 = b == "panelino";'], ['c10', '    int n = b.size();'], '}'];
const PARTS = { c4: { name: 'riga 4' }, c5: { name: 'riga 5' }, c6: { name: 'riga 6' }, c7: { name: 'riga 7' }, c8: { name: 'riga 8' }, c9: { name: 'riga 9' }, c10: { name: 'riga 10' } };
const WHAT = {
 c4: 'Un vettore di 6 char, con "pane" e il <code>\\0</code>.', c5: 'Una std::string con "pane".', c6: 'Attacca "lino" in fondo ad a, con <code>strcat</code> del C.',
 c7: 'Attacca "lino" in fondo a b.', c8: 'Confronta a con "pane", con <code>strcmp</code> del C.', c9: 'Confronta b con "panelino".', c10: 'Quanti caratteri ha b.' };
const CHECKS = [
 { q: 'Una riga scrive fuori dal vettore, oltre la fine. <b>Clicca quella riga.</b>', a: ['c6'],
   why: { c4: '"pane" sono 5 byte con il <code>\\0</code>: in 6 ci stanno.', c5: 'Una std::string prende lo spazio che le serve.', c7: 'b è una std::string: si allunga da sola.', c8: 'strcmp legge soltanto.', c9: 'Qui si confronta soltanto.', c10: 'Qui si conta soltanto.' },
   ex: 'Un altro esempio: una scatola da 6 uova, e ce ne metti 9: le altre 3 cadono sul tavolo del vicino.',
   ok: 'Giusto: "panelino" con il <code>\\0</code> sono 9 byte, e a ne ha 6. strcat scrive comunque: comportamento indefinito (<a href="?progetto=c-puntatori#m6">Puntatori, Missione 6</a>).' },
 { q: '<b>Clicca la riga che allunga una stringa senza pensare allo spazio.</b>', a: ['c7'],
   why: { c6: 'Questa è proprio quella che deve pensare allo spazio, e non ce l\'ha.', c4: 'Questa crea un vettore di grandezza fissa.', c5: 'Questa crea la stringa.', c8: 'Questa confronta.', c9: 'Questa confronta.', c10: 'Questa conta.' },
   ex: 'Un altro esempio: la panca del parco è lunga com\'è; un divano letto si allunga quando serve.',
   ok: 'Giusto: <code>b += "lino";</code>. La std::string si fa più grande da sola.' },
 { q: '<b>Clicca il confronto scritto alla maniera del C++.</b>', a: ['c9'],
   why: { c8: 'strcmp è il modo del C: funziona anche in C++, con i vettori di char.', c4: 'Qui non si confronta.', c5: 'Qui non si confronta.', c6: 'Qui non si confronta.', c7: 'Qui non si confronta.', c10: 'Qui non si confronta.' },
   ex: 'Un altro esempio: per sapere se due parole sono uguali le leggi, non guardi se sono scritte sullo stesso foglio.',
   ok: 'Giusto: <code>b == "panelino"</code>. Con una std::string, <code>==</code> confronta il testo.' },
 { q: '<b>Clicca la riga che sa la lunghezza senza contare fino al <code>\\0</code>.</b>', a: ['c10'],
   why: { c4: 'Qui la lunghezza la scrivi tu, ed è lo spazio, non il testo.', c5: 'Qui la stringa nasce.', c6: 'strcat deve trovare il <code>\\0</code> di a per sapere dove attaccare.', c7: 'Qui si allunga.', c8: 'strcmp legge un carattere alla volta fino al <code>\\0</code>.', c9: 'Qui si confronta.' },
   ex: 'Un altro esempio: il contapassi sa già quanti passi hai fatto; non li ricontai dall\'inizio.',
   ok: 'Giusto: <code>b.size()</code> vale 8. La stringa tiene il conto mentre cambia.' }];

LI.traceMission('cpp-base', {
  id: 'm4', num: 4, nav: 'string', title: 'Le stringhe: std::string',
  desc: 'Una stringa che sa quanto è lunga, cresce da sola, si attacca con + e si confronta con ==.',
  goals: String.raw`
  <li>Creare una <code>std::string</code>, attaccare con <code>+</code> e <code>+=</code>.</li>
  <li>Sapere la lunghezza con <code>.size()</code>, confrontare con <code>==</code>.</li>
  <li>Perché con std::string non si scrive fuori dal vettore.</li>`,
  intro: String.raw`<div class="card" style="border:2px solid var(--star)"><p style="margin:0"><b>Uguale al C:</b> le stringhe del C, con il <code>\0</code>, funzionano anche in C++ (<a href="?progetto=c-puntatori#m6">Puntatori, Missione 6</a>).</p></div>
  <p>In C una stringa è un vettore di char: lo spazio lo decidi prima, e se è poco scrivi fuori. In C++ c'è <code>std::string</code>. <b>Una stringa del C è come una fila di sedie già contate; std::string è come una panca che si allunga da sola</b> quando arriva qualcuno. Segui il programma con «Avanti».</p>`,
  game: { star: 'cpp4-str', title: 'La panca che si allunga', howto: 'Premi «Avanti» fino alla fine. Poi la verifica su un altro programma.' },
  trace: { code: CODE, runs: [{ label: 'Avvio', steps }], vars: ['nome', 'saluto', 'n'] },
  check: {
    intro: '<p>Un altro programma: la stessa parola, una volta come vettore del C e una volta come std::string. Clicca le righe con il bordo e leggi cosa fanno. Poi la verifica.</p>',
    svg: LI.codeTrace.pic(PROG, 'Il programma della verifica'), parts: PARTS, checks: CHECKS, what: WHAT,
    start: '<p style="margin:0">Comincia dalla riga 4.</p>',
    done: '<p><b>Sai usare std::string.</b> Sotto trovi la prova sulla macchina vera.</p>' },
  prova: {
    intro: String.raw`<p>In laboratorio, nella tua cartella, un file <code>nomi.cpp</code>.</p>`,
    steps: String.raw`<li>Leggi con <code>std::cin</code> il tuo nome in una std::string (<a href="#m1">Missione 1</a>).</li>
    <li>Costruisci una frase con il nome, stampala, e stampa quanti caratteri ha.</li>
    <li>Scrivi un nome lunghissimo: si rompe qualcosa? Prova poi con un nome che ha uno spazio in mezzo: cosa succede?</li>`,
    help: String.raw`<code>std::string nome; std::cin &gt;&gt; nome;</code>, poi <code>std::string frase = "Ciao " + nome;</code> e <code>frase.size()</code>. Con un nome lungo non si rompe niente. <code>cin &gt;&gt;</code> si ferma al primo spazio: per leggere tutta la riga si usa <code>std::getline(std::cin, nome);</code>.` },
  deep: String.raw`<h4>Da std::string al C</h4>
   <p>Se una funzione del C vuole un <code>const char *</code>, <code>s.c_str()</code> te lo dà: dentro, una std::string tiene anche il <code>\0</code>, proprio per questo.</p>
   <h4>Un carattere alla volta</h4>
   <p><code>s[0]</code> è il primo carattere, come in C. <code>s.at(0)</code> fa lo stesso, ma controlla l'indice: se è fuori, il programma si ferma con un errore invece di leggere memoria a caso.</p>
   <h4>Per chi conosce gli insiemi</h4>
   <p>Una std::string è una sequenza finita con la sua lunghezza: le operazioni (+, ==, size) sono definite sulla sequenza, non sullo spazio di memoria. In C invece la lunghezza è implicita: la trovi solo cercando il terminatore.</p>
   <h4>Per saperne di più</h4>
   <p>Su cppreference.com, in inglese: <a href="https://en.cppreference.com/w/cpp/string/basic_string">std::string</a>.</p>`,
  remember: String.raw`
   <li><code>std::string</code> (con <code>#include &lt;string&gt;</code>): niente spazio da decidere, niente <code>\0</code> a cui pensare.</li>
   <li>Attacca con <code>+</code> e <code>+=</code>; la lunghezza è <code>.size()</code>; confronta con <code>==</code>.</li>
   <li>Le stringhe del C funzionano ancora, ma con i loro pericoli.</li>`,
});
})(typeof window !== 'undefined' ? window : globalThis);
