/* Simulatore di vim, quanto basta: aprire un file, modalità inserimento, Esc, :w :q :wq :q!.
   Ogni tasto ha una spiegazione; gli errori tipici (lettere in modalità normale, :q con modifiche) sono spiegati.
   Uso: LI.vim(elemento, { mission, star, file: 'hello.c', lines: [...], row: riga in cui si scrive,
     target: { re: /regex della riga da aggiungere/, text: 'testo da mostrare' }, start: 'prima spiegazione' }) */
(function (root) {
const LI = root.LI;

LI.vim = (el, o) => {
  const esc = LI.esc, F = o.file, q = s => el.querySelector(s);
  LI.regStar(o.star, o.mission);
  el.innerHTML = `<div class="game${LI.hasStar(o.star) ? ' done' : ''}" data-star="${o.star}"><h3><span class="star" aria-hidden="true">★</span>Simulatore di vim</h3>
   <p class="howto">Clicca sullo schermo nero per usare la tastiera. Segui i compiti a destra. Se sbagli, in basso leggi cosa è successo.</p>
   <div class="sim"><div><div class="vim"><div class="body vbody"></div><div class="stl vstl"></div><input aria-label="Tastiera del simulatore vim" autocomplete="off" autocapitalize="off" spellcheck="false"></div>
     <div class="row"><span>Modalità: <span class="vmode">terminale</span></span><button class="btn ghost vesc">Tasto Esc</button><button class="btn ghost vrst">Ricomincia</button></div></div>
    <div class="mem"><h4>Compiti</h4><ul class="tasks"></ul></div></div>
   <div class="note" aria-live="polite"></div></div>`;
  const VT = [['open', `Apri il file: scrivi <code>vim ${esc(F)}</code> e premi Invio.`], ['ins', 'Premi <code>i</code> per entrare in modalità inserimento.'],
    ['typed', `Scrivi la riga che manca: <code>${esc(o.target.text)}</code>`], ['esc', 'Premi <code>Esc</code> per tornare alla modalità normale.'],
    ['wq', 'Scrivi <code>:wq</code> e premi Invio per salvare e uscire.'], ['cat', `Controlla il file salvato: scrivi <code>cat ${esc(F)}</code> e premi Invio.`]];
let V;
function vReset(){V={scr:'sh',mode:'N',buf:o.lines.slice(),saved:o.lines.slice(),row:o.row,cmd:'',msg:'',sh:['$ ls',F],shIn:'',t:{}};vDraw(o.start)}
const hasPf=b=>b.some(l=>o.target.re.test(l));
function vDraw(note){const b=q('.vbody'),s=q('.vstl'),m=q('.vmode');
 if(V.scr==='sh'){b.innerHTML=V.sh.map(esc).join('\n')+(V.sh.length?'\n':'')+'$ '+esc(V.shIn)+'<span class="cu">&nbsp;</span>';s.textContent='';m.textContent='terminale';m.className='vmode'}
 else{const rows=V.buf.map((l,i)=>esc(l)+(i===V.row&&V.mode==='I'?'<span class="cu">&nbsp;</span>':''));while(rows.length<11)rows.push('<span class="tl">~</span>');
  b.innerHTML=rows.join('\n');
  s.innerHTML=V.mode==='I'?'<b>-- INSERT --</b>':V.mode==='C'?esc(V.cmd)+'<span class="cu">&nbsp;</span>':V.msg?esc(V.msg):'"'+F+'" '+V.buf.length+'L';
  m.textContent=V.mode==='I'?'INSERIMENTO: i tasti scrivono':V.mode==='C'?'RIGA DEI COMANDI':'NORMALE: i tasti sono comandi';m.className='vmode '+V.mode}
 if(hasPf(V.buf)&&V.t.ins)V.t.typed=1;
 q('.tasks').innerHTML=VT.map(([k,x])=>`<li class="${V.t[k]?'ok':''}"><span class="ck">${V.t[k]?'✓':''}</span><span class="tx">${x}</span></li>`).join('');
 if(note!==undefined)q('.note').innerHTML=note;
 if(VT.every(([k])=>V.t[k])&&!LI.hasStar(o.star)){LI.give(o.star);q('.note').innerHTML='<b>Ce l\'hai fatta!</b> Hai aperto un file con vim, lo hai modificato, salvato e controllato. Sono esattamente i passi che fai in laboratorio.'}}
function vKey(k){
 if(V.scr==='sh'){
  if(k==='Enter'){const c=V.shIn.trim();V.sh.push('$ '+V.shIn);V.shIn='';
   if((c==='vim '+F||c==='vi '+F)){V.scr='vim';V.mode='N';V.msg='';V.buf=V.saved.slice();V.t.open=1;return vDraw('vim è aperto, in modalità <b>NORMALE</b>. Se premi una lettera, non viene scritta: è un comando. Per scrivere premi <code>i</code>.')}
   if(c==='cat '+F){V.sh.push(...V.saved);if(hasPf(V.saved)&&V.t.wq)V.t.cat=1;return vDraw(hasPf(V.saved)?'Il file salvato contiene la riga che mancava.':'Nel file salvato la riga che mancava non c\'è ancora.')}
   if(c==='ls'){V.sh.push(F);return vDraw()}
   if(c==='clear'){V.sh=[];return vDraw()}
   if(c==='')return vDraw();
   V.sh.push('(in questa prova scrivi: vim '+F+' oppure cat '+F+')');return vDraw()}
  if(k==='Backspace'){V.shIn=V.shIn.slice(0,-1);return vDraw()}
  if(k==='Escape')return;
  V.shIn+=k;return vDraw()}
 if(V.mode==='I'){
  if(k==='Escape'){V.mode='N';V.msg='';if(V.t.ins)V.t.esc=1;return vDraw('Sei tornato in modalità <b>NORMALE</b>. Ora puoi dare un comando: premi <code>:</code> e scrivi <code>wq</code>.')}
  if(k==='Enter'){V.buf.splice(V.row+1,0,'');V.row++;return vDraw()}
  if(k==='Backspace'){V.buf[V.row]=V.buf[V.row].slice(0,-1);return vDraw()}
  V.buf[V.row]+=k;return vDraw()}
 if(V.mode==='C'){
  if(k==='Escape'){V.mode='N';V.cmd='';return vDraw('Comando annullato. Sei in modalità normale.')}
  if(k==='Backspace'){V.cmd=V.cmd.slice(0,-1);if(!V.cmd)V.mode='N';return vDraw()}
  if(k!=='Enter'){V.cmd+=k;return vDraw()}
  const c=V.cmd.trim();V.cmd='';V.mode='N';const dirty=V.buf.join('\n')!==V.saved.join('\n');
  if(c===':w'){V.saved=V.buf.slice();V.msg='"'+F+'" written';return vDraw('<code>:w</code> ha <b>salvato</b> il file. Sei ancora dentro vim. Per uscire: <code>:q</code>.')}
  if(c===':wq'||c===':x'){V.saved=V.buf.slice();V.scr='sh';if(hasPf(V.saved)&&V.t.esc)V.t.wq=1;return vDraw('<code>:wq</code> = <b>w</b>rite + <b>q</b>uit: file salvato e vim chiuso. Sei tornato al terminale.')}
  if(c===':q'){if(dirty){V.msg='E37: No write since last change (add ! to override)';return vDraw('vim non esce: hai fatto modifiche <b>non salvate</b> e ti protegge. Il messaggio in inglese dice: «non hai salvato dall\'ultima modifica (aggiungi ! per forzare)». Scrivi <code>:wq</code> per salvare ed uscire, oppure <code>:q!</code> per uscire buttando via le modifiche.')}V.scr='sh';return vDraw('Sei uscito da vim.')}
  if(c===':q!'){V.buf=V.saved.slice();V.scr='sh';return vDraw('<code>:q!</code>: sei uscito <b>senza salvare</b>. Le modifiche sono state buttate via. Riapri con <code>vim '+F+'</code> e riprova.')}
  V.msg='E492: Not an editor command: '+c.slice(1);return vDraw(`vim non conosce il comando <code>${esc(c)}</code> («not an editor command»). Controlla di aver scritto bene, ad esempio <code>:wq</code>.`)}
 // normale
 if(k===':'){V.mode='C';V.cmd=':';V.msg='';return vDraw('Hai aperto la <b>riga dei comandi</b> in basso. Scrivi il comando e premi Invio.')}
 if(k==='i'){V.mode='I';V.msg='';V.t.ins=1;return vDraw('Sei in modalità <b>INSERIMENTO</b>: in basso c\'è <code>-- INSERT --</code>. Ora quello che scrivi va nel file (nella simulazione, sulla riga vuota).')}
 if(k==='Escape')return vDraw('Sei già in modalità normale. Premere Esc più volte non fa danni.');
 if(k==='Enter'||k==='Backspace')return;
 vDraw(`Hai premuto <code>${esc(k)}</code> in modalità <b>NORMALE</b>: qui i tasti sono comandi e <b>non scrivono</b>. Per scrivere premi prima <code>i</code>.<br><span style="color:var(--soft)">Nel vim vero alcune lettere fanno cose (ad esempio <code>x</code> cancella un carattere). Se succede qualcosa di strano: premi Esc e poi <code>u</code> per annullare.</span>`)}
const vin=q('input');
vin.addEventListener('keydown',e=>{if(['Escape','Enter','Backspace'].includes(e.key)){e.preventDefault();vKey(e.key)}});
vin.addEventListener('input',()=>{const s=vin.value;vin.value='';for(const ch of s)vKey(ch)});
q('.vesc').onclick=()=>{vKey('Escape');vin.focus()};q('.vrst').onclick=()=>{vReset();vin.focus()};
vReset();
};
})((typeof window !== 'undefined' ? window : globalThis));
