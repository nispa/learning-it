/* Un comando del terminale spiegato parola per parola: sotto ogni parola il suo ruolo,
   cliccandola si legge la spiegazione. I comandi stanno in LI.commands (li definisce ogni progetto):
   LI.commands.chiave = { l: 'riga intera', t: [[parola, ruolo, spiegazioneHTML], ...] }
   Nell'HTML di una missione basta <div data-anat="chiave"></div>. */
(function (root) {
const LI = root.LI;
LI.commands = LI.commands || {};
LI.commandRoles={prog:'programma',opt:'opzione',val:'nome del file da creare',arg:'file da leggere',redir:'ordine per il terminale'};
LI.anatomy = (el, key) => {
  const c = LI.commands[key], KL = LI.commandRoles, esc = LI.esc;
  if (!c) { console.error('comando sconosciuto: ' + key); return; }

 el.innerHTML=`<div class="cmdA"><span class="dl">$</span>${c.t.map((x,i)=>`<button class="tk k-${x[1]}" data-i="${i}"><code>${esc(x[0])}</code><small>${KL[x[1]]}</small></button>`).join('')}</div><div class="anex">Clicca su una parola del comando.</div>`;
 const ex=el.querySelector('.anex');
 el.querySelectorAll('.tk').forEach(b=>b.onclick=()=>{el.querySelectorAll('.tk').forEach(x=>x.classList.toggle('sel',x===b));const x=c.t[+b.dataset.i];ex.innerHTML=`<b><code>${esc(x[0])}</code> · ${KL[x[1]]}</b><br>${x[2]}`})}
LI.onBoot(() => LI.$$('[data-anat]').forEach(el => LI.anatomy(el, el.dataset.anat)));
})((typeof window !== 'undefined' ? window : globalThis));
