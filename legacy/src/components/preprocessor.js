/* Un piccolo preprocessore C, solo per imparare: commenti, #include, #define (anche con parametri),
   #undef, #if/#elif/#else/#endif, #ifdef/#ifndef. Restituisce le righe che riceverebbe il compilatore
   e un diario (log) che spiega in italiano cosa ha fatto. Non tocca la pagina: si può testare in Node. */
(function (root) {
const LI = root.LI;
const esc = s => LI.esc(s);
// Contenuto finto dei file .h: chi lo usa può passarne altri a preprocess().
const DEFAULT_HDR={'stdio.h':['/* ... circa 800 righe copiate da stdio.h ... */','extern int printf (const char *format, ...);','extern int scanf (const char *format, ...);','/* ... */'],'operazioni.h':['int somma(int a, int b);','int differenza(int a, int b);']};
function ppEval(expr,M,log){ // piccolo valutatore per #if
 let e=expr.replace(/defined\s*\(\s*(\w+)\s*\)|defined\s+(\w+)/g,(m,a,b)=>M[a||b]?'1':'0');
 e=expandLine(e,M,[]);e=e.replace(/\b[A-Za-z_]\w*\b/g,'0');
 const tk=e.match(/\d+|&&|\|\||==|!=|<=|>=|[()!<>+\-*\/]/g)||[];let p=0;
 const peek=()=>tk[p],next=()=>tk[p++];
 function prim(){const t=next();if(t==='('){const v=or();next();return v}if(t==='!')return prim()?0:1;if(t==='-')return -prim();return parseInt(t||'0',10)}
 function mul(){let v=prim();while(peek()==='*'||peek()==='/'){const o=next(),r=prim();v=o==='*'?v*r:(r?Math.trunc(v/r):0)}return v}
 function add(){let v=mul();while(peek()==='+'||peek()==='-'){const o=next(),r=mul();v=o==='+'?v+r:v-r}return v}
 function cmp(){let v=add();while(['<','>','<=','>=','==','!='].includes(peek())){const o=next(),r=add();v=+({'<':v<r,'>':v>r,'<=':v<=r,'>=':v>=r,'==':v===r,'!=':v!==r})[o]}return v}
 function and(){let v=cmp();while(peek()==='&&'){next();const r=cmp();v=+(v&&r)}return v}
 function or(){let v=and();while(peek()==='||'){next();const r=and();v=+(v||r)}return v}
 return or();
}
function expandLine(line,M,used){
 const parts=line.split(/("(?:\\.|[^"\\])*")/);
 for(let k=0;k<parts.length;k+=2){let s=parts[k];
  for(let pass=0;pass<8;pass++){let changed=false;
   for(const [name,mac] of Object.entries(M)){
    if(mac.params){const re=new RegExp('\\b'+name+'\\s*\\(','g');let mm;
     while((mm=re.exec(s))){let i=mm.index+mm[0].length,d=1,args=[],cur='';
      for(;i<s.length&&d;i++){const ch=s[i];if(ch==='('){d++;cur+=ch}else if(ch===')'){d--;if(d)cur+=ch}else if(ch===','&&d===1){args.push(cur);cur=''}else cur+=ch}
      if(d)break;args.push(cur);args=args.map(x=>x.trim());
      let body=mac.body;mac.params.forEach((pn,pi)=>{body=body.replace(new RegExp('\\b'+pn+'\\b','g'),args[pi]??'')});
      used.push(`<code>${esc(s.slice(mm.index,i))}</code> → <code>${esc(body)}</code>`);
      s=s.slice(0,mm.index)+body+s.slice(i);changed=true;re.lastIndex=mm.index+body.length}}
    else{const re=new RegExp('\\b'+name+'\\b','g');if(re.test(s)){s=s.replace(re,mac.body);used.push(`<code>${esc(name)}</code> → <code>${esc(mac.body)}</code>`);changed=true}}}
   if(!changed)break}
  parts[k]=s}
 return parts.join('');
}
function preprocess(src, HDR){
 HDR=HDR||DEFAULT_HDR;
 const log=[],out=[];const M={};const stack=[];const active=()=>stack.every(s=>s.on);
 src=src.replace(/\/\*[\s\S]*?\*\//g,m=>{log.push('Tolto un commento <code>/* */</code>.');return m.replace(/[^\n]/g,'').replace(/\n/g,'\n')}).replace(/\/\/.*$/gm,()=>{log.push('Tolto un commento <code>//</code>.');return ''});
 const L=src.split('\n');let skipFrom=null;
 L.forEach((raw,idx)=>{const n=idx+1,t=raw.trim();
  const dm=t.match(/^#\s*(\w+)\s*(.*)$/);
  if(dm){const [,dir,rest]=dm;const wasOn=active();
   if(dir==='ifdef'||dir==='ifndef'||dir==='if'){let c;const nm=rest.trim();
    if(dir==='if')c=!!ppEval(nm,M,log);else c=dir==='ifdef'?!!M[nm]:!M[nm];
    stack.push({on:c,taken:c,dir,cond:nm});
    if(wasOn)log.push(`Riga ${n}: <code>#${dir} ${esc(nm)}</code> → ${dir==='if'?'l\'espressione vale '+(c?'vero (≠ 0)':'falso (0)'):dir==='ifdef'?(M[nm]?'la macro è definita':'la macro <b>non</b> è definita'):(M[nm]?'la macro è definita':'la macro non è definita')}: il codice che segue ${c?'<b>resta</b>':'viene <b>eliminato</b>'}.`)}
   else if(dir==='elif'){const top=stack[stack.length-1];if(!top){log.push(`Riga ${n}: #elif senza #if.`);return}const c=!top.taken&&!!ppEval(rest,M,log);top.on=c;if(c)top.taken=true;log.push(`Riga ${n}: <code>#elif</code> → il codice ${c?'resta':'viene eliminato'}.`)}
   else if(dir==='else'){const top=stack[stack.length-1];if(!top){log.push(`Riga ${n}: #else senza #if.`);return}top.on=!top.taken;top.taken=true;if(stack.slice(0,-1).every(s=>s.on))log.push(`Riga ${n}: <code>#else</code> → il codice che segue ${top.on?'<b>resta</b>':'viene <b>eliminato</b>'}.`)}
   else if(dir==='endif'){if(!stack.length){log.push(`Riga ${n}: <b>#endif</b> in più, senza #if.`);return}stack.pop();if(active())log.push(`Riga ${n}: <code>#endif</code> chiude la parte condizionale.`)}
   else if(!wasOn){}
   else if(dir==='define'){const m=rest.match(/^(\w+)(\(([^)]*)\))?\s*(.*)$/);if(!m){log.push(`Riga ${n}: #define scritto male.`);return}
    M[m[1]]={params:m[2]?m[3].split(',').map(s=>s.trim()).filter(Boolean):null,body:m[4]};log.push(`Riga ${n}: <code>#define ${esc(m[1]+(m[2]||''))}</code> → da qui in poi sostituirò <code>${esc(m[1]+(m[2]||''))}</code> con <code>${esc(m[4])||'(niente)'}</code>.`)}
   else if(dir==='undef'){delete M[rest.trim()];log.push(`Riga ${n}: <code>#undef ${esc(rest.trim())}</code> → la macro non è più definita.`)}
   else if(dir==='include'){const im=rest.match(/^[<"]([^>"]+)[>"]/);const f=im?im[1]:rest;const h=HDR[f]||[`/* contenuto di ${f} */`];
    h.forEach(x=>out.push({t:x,k:'inc'}));log.push(`Riga ${n}: <code>#include ${esc(rest)}</code> → copiato il contenuto di <code>${esc(f)}</code> ${rest.startsWith('<')?'(file della libreria, cercato nelle cartelle di sistema)':'(file tuo, cercato nella cartella del progetto)'}.`)}
   else log.push(`Riga ${n}: direttiva <code>#${esc(dir)}</code> (non trattata in questa simulazione).`);
   return}
  if(!active()){if(t)log.push(`Riga ${n}: eliminata <code>${esc(t)}</code>.`);return}
  const used=[];const e=expandLine(raw,M,used);out.push({t:e,k:used.length?'chg':''});
  if(used.length)log.push(`Riga ${n}: ${used.join(', ')}.`);
 });
 if(stack.length)log.push('<b>Attenzione:</b> manca un <code>#endif</code>.');
 return{out,log};
}
LI.preprocess = preprocess;
LI.ppEval = ppEval;
})((typeof window !== 'undefined' ? window : globalThis));
