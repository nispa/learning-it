/* Una missione fatta di dati (regole 5, 7, 10, 11 e 12 di AGENTS.md): «Cosa imparerai», la spiegazione,
   un programma da seguire con «Avanti» (LI.codeTrace) o da fermare con GDB (LI.gdbSim), poi la verifica su un programma diverso
   (LI.exploreCheck), che si apre quando hai seguito tutti gli avvii. Sotto, chiusi finché non hai la stella:
   le parti in più, la prova sulla macchina vera con «Se ti blocchi», «E in C++?», gli Approfondimenti, «Ricorda».
   La struttura è sempre la stessa: la missione scrive solo i contenuti.

   LI.traceMission(progetto, d). d = {
     id, num, nav, title, desc     come in LI.mission,
     goals    gli <li> di «Cosa imparerai»,           intro   HTML tra «Cosa imparerai» e il gioco,
     game     { star, title, howto }: la cornice con la stella (LI.gameBox),
     trace    le opzioni di LI.codeTrace (code, runs, vars o mem, wide); onEnd lo mette questo componente,
     gdb      al posto di trace: le opzioni di LI.gdbSim (prog, tasks, start); la verifica si apre a compiti fatti,
     check    le opzioni di LI.exploreCheck (svg, parts, checks, start, done…), più:
                intro  HTML sotto «Ora tocca a te», prima del disegno della verifica,
                what   { pezzo: HTML }: la spiegazione di ogni pezzo (se non c'è show),
                hide   una classe da mettere sul disegno durante la verifica, per togliere gli aiuti
                       (es. noarrow, noaddr, nocolor); si toglie quando si torna a esplorare,
     after    HTML delle parti in più, prima della prova (facoltativo),
     prova    { intro, steps: gli <li>, more: HTML dopo l'elenco (facoltativo), help: «Se ti blocchi» },
     cpp      HTML di «E in C++?» (facoltativo: solo dove il C++ è diverso),
     deep     HTML degli Approfondimenti (<h4> per argomento),
     remember gli <li> di «Ricorda» }. */
(function (root) {
const LI = root.LI;
const H = (t, b) => `<h3 style="margin-top:0">${t}</h3>${b}`;

LI.traceMission = (project, d) => {
  const { star } = d.game, box = 'g-' + star, p = d.prova;
  const html = `
 <h1>Missione ${d.num} · ${d.title}</h1>
 <div class="goals"><h3>Cosa imparerai</h3><ul>${d.goals}</ul></div>
 ${d.intro}
 <div id="${box}"></div>
 <div class="card lock" data-until="${star}"><p style="margin:0">La parte successiva si apre quando finisci <b>${d.game.title}</b>, qui sopra.</p></div>
 <div data-after="${star}">
  ${d.after || ''}
  <div class="card"><h3 style="margin-top:0">Prova sulla macchina vera</h3>${p.intro}<ol>${p.steps}</ol>${p.more || ''}
   <details><summary>Se ti blocchi</summary><p>${p.help}</p></details></div>
  ${d.cpp ? `<details class="cpp"><summary>E in C++?</summary><div>${d.cpp}</div></details>` : ''}
  <details class="deep"><summary>Approfondimenti</summary><div>${d.deep}</div></details>
  <div class="remember"><h3>Ricorda</h3><ul>${d.remember}</ul></div>
 </div>`;
  return LI.mission(project, {
    id: d.id, num: d.num, nav: d.nav, title: d.title, desc: d.desc, html,
    init() {
      const { $, gameBox } = LI, c = d.check;
      $('#' + box).innerHTML = gameBox(star, d.id, d.game.title, d.game.howto);
      const G = $(`#${box} .gb`);
      G.innerHTML = `<div class="trace"></div><p class="howto tpend" aria-live="polite"></p><div class="tgame" hidden><h4>Ora tocca a te</h4>${c.intro}<div class="tg"></div></div>`;
      const pend = G.querySelector('.tpend');
      const show = () => { G.querySelector('.tgame').hidden = false; pend.hidden = true; };
      if (d.gdb) LI.gdbSim(G.querySelector('.trace'), { ...d.gdb, onEnd: show });
      else {
        // La verifica si apre quando hai seguito il programma fino alla fine, in tutti gli avvii.
        const runs = d.trace.runs, ended = new Set();
        // Con più avvii la verifica si apre solo alla fine di tutti: una riga dice quanti ne mancano, e i pulsanti
        // degli avvii già seguiti prendono una ✓. Così non sembra che la verifica non ci sia.
        const tell = () => {
          G.querySelectorAll('.ctruns .btn').forEach((b, i) => { if (runs[i]) b.textContent = (ended.has(i) ? '✓ ' : '') + runs[i].label; });
          const miss = runs.filter((r, i) => !ended.has(i)).map(r => `«${r.label}»`);
          pend.innerHTML = runs.length > 1 ? `Avvii seguiti fino alla fine: <b>${ended.size} di ${runs.length}</b>. La verifica si apre quando li hai seguiti tutti: ${miss.length > 1 ? 'mancano' : 'manca'} ${miss.join(', ')}.` : 'La verifica si apre quando arrivi all\'ultimo passo.';
        };
        LI.codeTrace(G.querySelector('.trace'), { code: runs[0].code, ...d.trace, onEnd: ri => { ended.add(ri); if (ended.size === runs.length) show(); else tell(); } });
        tell();
      }
      if (LI.hasStar(star)) show();
      const tg = G.querySelector('.tg'), { intro, what, hide, ...opts } = c;
      LI.exploreCheck(tg, {
        bar: false, wide: true,
        show: k => H(c.parts[k].name, `<p style="margin:0">${what[k]}</p>`),
        ...opts, star,
        ...(hide ? { onCheck: () => tg.classList.add(hide), show: k => { tg.classList.remove(hide); return (opts.show || (j => H(c.parts[j].name, `<p style="margin:0">${what[j]}</p>`)))(k); } } : {}) });
    },
  });
};
})(typeof window !== 'undefined' ? window : globalThis);
