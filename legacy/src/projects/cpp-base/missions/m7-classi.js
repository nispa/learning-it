/* Missione 7 di «Dal C al C++»: dalla struct alla classe. Funzioni dentro (metodi), public e private, il costruttore.
   Le pagine del C rimandano qui (c-strutture M4 e M5). Lo stesso esempio del conto di Matrici e strutture, Missione 5.
   Fonte: cppreference.com.
   Metafora dichiarata, una sola: una classe è come un distributore automatico: da fuori usi solo i pulsanti (public);
   dentro c'è il magazzino, che non tocchi (private).
   1. Un programma da seguire con «Avanti»; poi la verifica su una classe Termometro, cliccando le righe -> stella cpp7-cls */
(function (root) {
const LI = root.LI;
const C = s => LI.esc(s);

const CODE = ['#include <iostream>', 'class Conto {', 'public:', '    Conto(int iniziale) { saldo = iniziale; }', '    void versa(int euro) { saldo = saldo + euro; }', '    int quanto() { return saldo; }', 'private:', '    int saldo;', '};',
  'int main() {', '    Conto mio(50);', '    mio.versa(20);', '    std::cout << mio.quanto() << "\\n";', '}'].map(C);
const steps = LI.codeTrace.record((s, v, print) => {
  s(1, '<code>class Conto</code> definisce un tipo nuovo, come <code>struct conto</code> (<a href="?progetto=c-strutture#m4">Matrici e strutture, Missione 4</a>). Ma dentro ci sono anche delle <b>funzioni</b>: si chiamano <b>metodi</b>.');
  s(2, '<code>public:</code> quello che viene sotto si può usare da fuori, per esempio da main: i pulsanti del distributore.');
  s(6, '<code>private:</code> quello che viene sotto si usa solo dentro la classe. Il campo <code>saldo</code> è qui: main non lo può toccare.');
  s(10, '<code>Conto mio(50);</code> crea un <b>oggetto</b> della classe Conto, di nome mio. Quando nasce, parte da solo il <b>costruttore</b>, il metodo con lo stesso nome della classe, con 50.');
  v.iniziale = 50; s(3, 'Il costruttore riceve <code>iniziale</code> = 50.', 'iniziale');
  v['mio.saldo'] = 50; s(3, '<code>saldo = iniziale;</code> il saldo di mio vale 50. Un oggetto nasce sempre già pronto: niente campi con valori sporchi.', 'mio.saldo');
  v.iniziale = undefined; s(11, '<code>mio.versa(20);</code> chiama il metodo versa <b>di mio</b>, con il punto, come per i campi. In C era <code>versa(&amp;mio, 20)</code> (<a href="?progetto=c-strutture#m5">Matrici e strutture, Missione 5</a>): qui l\'oggetto lo passa il punto.');
  v.euro = 20; v['mio.saldo'] = 70; s(4, '<code>saldo = saldo + euro;</code> dentro un metodo, <code>saldo</code> è il saldo dell\'oggetto che l\'ha chiamato, mio: 70.', ['euro', 'mio.saldo']);
  v.euro = undefined; print('70\n'); s(12, '<code>mio.quanto()</code> restituisce il saldo: main lo può leggere, ma solo attraverso il metodo. Stampa 70.');
});

const PROG = [['c1', 'class Termometro {'], 'public:', ['c3', '    Termometro() { gradi = 20; }'], ['c4', '    void scalda(int quanto) { gradi = gradi + quanto; }'], ['c5', '    int leggi() { return gradi; }'], ['c6', 'private:'], '    int gradi;', '};',
  'int main() {', ['c10', '    Termometro t;'], ['c11', '    t.scalda(3);'], ['c12', '    t.gradi = 100;'], ['c13', '    int g = t.leggi();'], '}'];
const PARTS = { c1: { name: 'riga 1' }, c3: { name: 'riga 3' }, c4: { name: 'riga 4' }, c5: { name: 'riga 5' }, c6: { name: 'riga 6' }, c10: { name: 'riga 10' }, c11: { name: 'riga 11' }, c12: { name: 'riga 12' }, c13: { name: 'riga 13' } };
const WHAT = {
 c1: 'Comincia la classe Termometro.', c3: 'Il costruttore: senza parametri, mette gradi a 20.', c4: 'Il metodo scalda: aggiunge quanto a gradi.', c5: 'Il metodo leggi: restituisce gradi.',
 c6: 'Da qui in giù, solo per la classe.', c10: 'Crea l\'oggetto t.', c11: 'Chiama scalda di t, con 3.', c12: 'Scrive 100 in t.gradi.', c13: 'Chiama leggi di t.' };
const CHECKS = [
 { q: 'g++ rifiuta una riga di main: <code>error: \'int Termometro::gradi\' is private</code>. <b>Clicca quella riga.</b>', a: ['c12'],
   why: { c10: 'Creare un oggetto è permesso: il costruttore è public.', c11: 'scalda è public: main la può chiamare.', c13: 'leggi è public.', c1: 'Questa è dentro la classe, non in main.', c3: 'Questa è dentro la classe.', c4: 'Questa è dentro la classe: lì gradi si può usare.', c5: 'Questa è dentro la classe.', c6: 'Questa dice cosa è privato, non lo usa.' },
   ex: 'Un altro esempio: al distributore premi i pulsanti; se apri lo sportello del magazzino, scatta l\'allarme.',
   ok: 'Giusto: <code>t.gradi = 100;</code>. gradi è private: da main si cambia solo con scalda.' },
 { q: '<b>Clicca la riga che dà il primo valore a gradi.</b>', a: ['c3'],
   why: { c4: 'scalda cambia gradi, ma solo quando qualcuno la chiama, dopo.', c5: 'leggi legge soltanto.', c10: 'Qui nasce l\'oggetto e parte il costruttore: ma il valore lo scrive il costruttore.', c11: 'Qui gradi ha già un valore.', c12: 'Questa riga non si compila.', c13: 'Questa legge.', c1: 'Qui comincia la classe.', c6: 'Qui comincia la parte privata.' },
   ex: 'Un altro esempio: un telefono nuovo esce dalla fabbrica già con la data e l\'ora: non lo accendi vuoto.',
   ok: 'Giusto: il costruttore <code>Termometro() { gradi = 20; }</code>: ogni termometro nasce a 20.' },
 { q: '<b>Clicca la riga dove nasce l\'oggetto, e parte da solo il costruttore.</b>', a: ['c10'],
   why: { c1: 'Qui si definisce il tipo, ma nessun oggetto esiste ancora.', c3: 'Questo è il costruttore: parte quando un oggetto nasce, in un\'altra riga.', c11: 'Qui l\'oggetto c\'è già.', c13: 'Qui l\'oggetto c\'è già.', c12: 'Qui l\'oggetto c\'è già.', c4: 'Questo è un metodo.', c5: 'Questo è un metodo.', c6: 'Qui comincia la parte privata.' },
   ex: 'Un altro esempio: il disegno di una sedia non è una sedia; la sedia nasce quando il falegname la costruisce.',
   ok: 'Giusto: <code>Termometro t;</code>. Qui nasce t, e il costruttore mette gradi a 20.' },
 { q: '<b>Clicca il metodo che fa sapere i gradi a main senza fargli toccare gradi.</b>', a: ['c5'],
   why: { c3: 'Il costruttore parte una volta, quando l\'oggetto nasce.', c4: 'scalda cambia i gradi.', c13: 'Questa è la chiamata, in main: il metodo è dentro la classe.', c12: 'Questa prova a toccare gradi.', c1: 'Qui comincia la classe.', c6: 'Qui comincia la parte privata.', c10: 'Qui nasce t.', c11: 'Questa chiama scalda.' },
   ex: 'Un altro esempio: il display del distributore ti dice quanto credito hai; la cassa resta chiusa.',
   ok: 'Giusto: <code>int leggi() { return gradi; }</code>. È public, e restituisce una copia del valore.' }];

LI.traceMission('cpp-base', {
  id: 'm7', num: 7, nav: 'Classi', title: 'Dalla struct alla classe',
  desc: 'Una classe è una struct con le funzioni dentro (metodi), una parte public e una private, e un costruttore che la prepara.',
  goals: String.raw`
  <li>Cos'è una <b>classe</b>: dati e funzioni insieme. Le funzioni si chiamano <b>metodi</b>.</li>
  <li><code>public</code> e <code>private</code>: cosa si può usare da fuori.</li>
  <li>Il <b>costruttore</b>, che prepara un oggetto quando nasce.</li>`,
  intro: String.raw`<div class="card" style="border:2px solid var(--star)"><p style="margin:0"><b>Uguale al C:</b> una struttura con i suoi campi, e il punto per usarli (<a href="?progetto=c-strutture#m4">Matrici e strutture, Missione 4</a>). In C++ dopo <code>struct punto { … };</code> il tipo si chiama già <code>punto</code>, senza scrivere struct.</p></div>
  <p>Una <b>classe</b> mette insieme i dati e le funzioni che li usano. Un <b>oggetto</b> è una variabile di quella classe. <b>È come un distributore automatico</b>: da fuori usi solo i pulsanti (la parte <code>public</code>); il magazzino dentro (la parte <code>private</code>) non lo tocchi. Il programma è il conto di Matrici e strutture, Missione 5, scritto come classe. Segui con «Avanti».</p>`,
  game: { star: 'cpp7-cls', title: 'Il distributore automatico', howto: 'Premi «Avanti» fino alla fine. Poi la verifica su un\'altra classe.' },
  trace: { code: CODE, runs: [{ label: 'Avvio', steps }], vars: ['mio.saldo', 'iniziale', 'euro'] },
  check: {
    intro: '<p>Un\'altra classe: un termometro. Clicca le righe con il bordo e leggi cosa fanno. Poi la verifica.</p>',
    svg: LI.codeTrace.pic(PROG, 'Il programma della verifica'), parts: PARTS, checks: CHECKS, what: WHAT,
    start: '<p style="margin:0">Comincia dalla riga 1.</p>',
    done: '<p><b>Sai leggere e scrivere una classe.</b> Sotto trovi la prova sulla macchina vera. Hai finito il percorso.</p>' },
  prova: {
    intro: String.raw`<p>In laboratorio, nella tua cartella, un file <code>contatore.cpp</code>.</p>`,
    steps: String.raw`<li>Scrivi una classe Contatore: un campo privato con il conteggio, un costruttore che lo mette a 0, un metodo per aumentarlo di 1 e uno per leggerlo.</li>
    <li>In main crea due contatori, aumenta il primo tre volte e il secondo una, e stampali tutti e due.</li>
    <li>In main prova a scrivere direttamente nel campo privato: cosa dice g++?</li>`,
    help: String.raw`<code>class Contatore { public: Contatore() { n = 0; } void conta() { n = n + 1; } int quanti() { return n; } private: int n; };</code> — ricordati il punto e virgola dopo la graffa finale. In main: <code>Contatore a, b; a.conta();</code> … e <code>std::cout &lt;&lt; a.quanti()</code>. Ogni oggetto ha il suo n: stampa 3 e 1. Scrivere <code>a.n = 5;</code> dà <code>error: 'int Contatore::n' is private within this context</code>.` },
  deep: String.raw`<h4>struct e class</h4>
   <p>In C++ sono quasi la stessa cosa: anche una struct può avere metodi, public e private. L'unica differenza: in una struct, se non scrivi niente, tutto è public; in una class tutto è private. Per abitudine, struct per i dati semplici, class quando ci sono metodi e parti nascoste.</p>
   <h4>Dopo questa missione</h4>
   <p>Le classi hanno molto altro: il <b>distruttore</b> (<code>~Conto()</code>, parte quando l'oggetto finisce: è così che std::vector restituisce la memoria da solo), l'ereditarietà, i metodi <code>const</code>. std::string e std::vector, che hai usato, sono classi.</p>
   <h4>Per chi conosce la fisica dei sistemi</h4>
   <p>Un oggetto è come un sistema con uno stato interno (i campi privati) e delle interazioni permesse (i metodi pubblici). Da fuori non imposti lo stato direttamente: agisci sul sistema, e lui cambia il suo stato secondo le sue regole. Il costruttore fissa le condizioni iniziali.</p>
   <h4>Per saperne di più</h4>
   <p>Su cppreference.com, in inglese: <a href="https://en.cppreference.com/w/cpp/language/classes">le classi</a> · <a href="https://en.cppreference.com/w/cpp/language/constructor">i costruttori</a> · <a href="https://en.cppreference.com/w/cpp/language/access">public e private</a>.</p>`,
  remember: String.raw`
   <li>Una <b>classe</b> ha dati (campi) e funzioni (<b>metodi</b>); un <b>oggetto</b> è una variabile della classe.</li>
   <li><code>public:</code> si usa da fuori; <code>private:</code> solo dentro la classe.</li>
   <li>Il <b>costruttore</b> ha il nome della classe e parte da solo quando l'oggetto nasce.</li>
   <li>Un metodo si chiama con il punto: <code>mio.versa(20);</code>. Dopo la graffa della classe ci vuole <code>;</code>.</li>`,
});
})(typeof window !== 'undefined' ? window : globalThis);
