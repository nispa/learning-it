/* Una shell finta con un file system in memoria, per imparare i comandi di base.
   Logica pura: non tocca la pagina, si può testare in Node.
   run(riga) restituisce { lines: [{ html, cls }], note: HTML che spiega cosa è successo, ev: evento }.
   L'evento ({ cmd, args, ok, path, from, to, src, dst }) serve alle missioni per controllare i compiti.
   Albero: cartella = { t: 'd', c: { nome: nodo } }, file = { t: 'f', s: 'testo', d: 'data', bin?: true }. */
(function (root) {
const LI = root.LI;
const esc = s => LI.esc(s);
const eq = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);
const pre = (a, b) => a.length <= b.length && a.every((x, i) => x === b[i]); // a è un antenato di b (o b stesso)
const PS = a => '/' + a.join('/');

LI.shell = ({ root: tree, home, writable }) => {
  const S = { root: tree, home: home.slice(), cwd: home.slice(), open: new Set() };
  // Si può scrivere solo sotto casa (e nelle cartelle indicate, ad esempio /tmp).
  const W = a => pre(S.home, a) || (writable || []).some(w => pre(w, a));
  // Prompt: ~ al posto di /home/<utente>
  const PR = a => pre(S.home, a) ? '~' + (a.length > S.home.length ? '/' + a.slice(S.home.length).join('/') : '') : PS(a);
  const res = p => {
    if (p === undefined || p === '') return S.cwd.slice();
    let b;
    if (p.startsWith('/')) b = [];
    else if (p === '~' || p.startsWith('~/')) { b = S.home.slice(); p = p.slice(1); }
    else b = S.cwd.slice();
    for (const s of p.split('/')) { if (!s || s === '.') continue; if (s === '..') { b.pop(); continue; } b.push(s); }
    return b;
  };
  const nodeAt = a => { let n = S.root; for (const s of a) { if (!n || n.t !== 'd') return null; n = n.c[s]; } return n || null; };
  for (let i = 1; i <= S.home.length; i++) S.open.add(PS(S.home.slice(0, i)));

  let lines, note, ev;
  const out = (html, cls) => lines.push({ html, cls: cls || '' });
  const N = s => { note = s; };
  const D = (n, s) => n && n.t === 'd' ? `<span class="dir">${esc(s)}</span>` : esc(s);
  const fail = (msg, why) => { out(msg, 'err'); N(why); };

  const C = {
    pwd() {
      out(PS(S.cwd)); ev.ok = true;
      N(`Sei nella cartella <code>${PS(S.cwd)}</code>. Leggila da sinistra: dentro la radice <code>/</code> ${S.cwd.map((x, i) => i ? `, poi dentro <code>${esc(x)}</code>` : `c'è <code>${esc(x)}</code>`).join('') || '. Sei proprio nella radice'}.` +
        (pre(S.home, S.cwd) ? ` Nel prompt la stessa cartella è scritta più corta con <code>~</code>, che vuol dire <code>${PS(S.home)}</code>.` : ''));
    },
    ls(a) {
      let long = false;
      const args = a.filter(x => { if (x === '-l') { long = true; return false; } return true; });
      const bad = args.find(x => x.startsWith('-'));
      if (bad) return fail(`ls: opzione ${esc(bad)} non usata in questa simulazione`, 'Qui funziona solo l\'opzione <code>-l</code> (elle minuscola).');
      const tg = args[0], arr = res(tg), n = nodeAt(arr);
      if (!n) return fail(`ls: cannot access '${esc(tg)}': No such file or directory`, `Non esiste niente che si chiami <code>${esc(tg)}</code> in <code>${PR(S.cwd)}</code>. Controlla le maiuscole e usa il tasto Tab per completare i nomi.`);
      ev.ok = true; ev.path = PS(arr); ev.long = long;
      if (n.t === 'f') { out(esc(tg)); return N(`<code>${esc(tg)}</code> è un file, quindi <code>ls</code> scrive solo il suo nome. Per leggerlo usa <code>cat ${esc(tg)}</code>.`); }
      S.open.add(PS(arr));
      const ks = Object.keys(n.c).sort();
      if (!ks.length) { out(''); return N(`La cartella <code>${PR(arr)}</code> è <b>vuota</b>: ls non scrive niente.`); }
      if (long) {
        out(`total ${ks.length * 4}\n` + ks.map(k => { const x = n.c[k];
          return `${x.t === 'd' ? 'drwxr-xr-x' : x.bin ? '-rwxr-xr-x' : '-rw-r--r--'} 1 ${W(arr) ? 'vagrant vagrant' : 'root    root   '} ${String(x.t === 'd' ? 4096 : x.bin ? 98304 : x.s.length).padStart(5)} ${x.d || 'nov 21 10:15'} ${D(x, k)}`; }).join('\n'), 'nw');
        N('Una riga per ogni elemento. Guarda la <b>prima lettera</b>: <code>d</code> = cartella (<i>directory</i>), <code>-</code> = file. Poi guarda il <b>numero</b> prima della data: è la dimensione in byte. Alla fine c\'è il nome.');
      } else {
        out(ks.map(k => D(n.c[k], k)).join('   '));
        const nd = ks.filter(k => n.c[k].t === 'd').length;
        N(`${tg ? `Questo è il contenuto di <code>${esc(tg)}</code>. Non ti sei spostato: sei sempre in <code>${PR(S.cwd)}</code>.` : `Questo è il contenuto della cartella in cui sei (<code>${PR(S.cwd)}</code>).`} In <span style="color:var(--cc);font-weight:700">blu</span> le cartelle (${nd}), in bianco i file (${ks.length - nd}). Anche nella mappa sono comparsi.`);
      }
    },
    cd(a) {
      const tg = a[0];
      if (a.length > 1) return fail('bash: cd: too many arguments', '<code>cd</code> vuole <b>una sola</b> cartella.');
      const arr = (!tg || tg === '~') ? S.home.slice() : res(tg), n = nodeAt(arr), from = S.cwd.slice();
      if (!n) return fail(`bash: cd: ${esc(tg)}: No such file or directory`, `In <code>${PR(S.cwd)}</code> non c'è nessuna cartella <code>${esc(tg)}</code>. Scrivi <code>ls</code> per vedere i nomi esatti (maiuscole e minuscole contano) o usa Tab.`);
      if (n.t !== 'd') return fail(`bash: cd: ${esc(tg)}: Not a directory`, `<code>${esc(tg)}</code> è un <b>file</b>, non una cartella: dentro un file non si può entrare. Per leggerlo usa <code>cat ${esc(tg)}</code>.`);
      S.cwd = arr; S.open.add(PS(arr));
      Object.assign(ev, { ok: true, from: PS(from), to: PS(arr), path: PS(arr) });
      if (!tg || tg === '~') return N(`<code>cd</code> ${tg ? 'con <code>~</code>' : 'da solo'} ti riporta sempre a <b>casa</b>: <code>${PS(S.home)}</code>. Da qualunque cartella tu sia.`);
      if (tg === '..' || tg === '../') return N(`<code>cd ..</code>: sei salito di una cartella. Prima eri in <code>${PR(from)}</code>, ora sei in <code>${PR(arr)}</code>. Guarda la mappa: il segno «sei qui» è salito.`);
      N(`Ora sei in <code>${PS(arr)}</code>. Guarda il prompt: è cambiato in <code>${PR(arr)} $</code>. Nella mappa il segno «sei qui» si è spostato.` +
        (tg.startsWith('/') ? ' Hai usato un percorso <b>assoluto</b> (inizia con <code>/</code>).' : tg.includes('/') ? ' Hai attraversato più cartelle in un colpo solo, separandole con <code>/</code>.' : ''));
    },
    cat(a) {
      if (!a.length) { out('(cat aspetta il nome di un file: premi Invio di nuovo)', 'info'); return N('Dopo <code>cat</code> devi scrivere il nome del file da leggere, ad esempio <code>cat 0_hello.c</code>.'); }
      const tg = a[0], arr = res(tg), n = nodeAt(arr);
      if (!n) return fail(`cat: ${esc(tg)}: No such file or directory`, `Il file <code>${esc(tg)}</code> non c'è in <code>${PR(S.cwd)}</code>. Usa <code>ls</code> per vedere i nomi, oppure Tab.`);
      if (n.t === 'd') return fail(`cat: ${esc(tg)}: Is a directory`, `<code>${esc(tg)}</code> è una <b>cartella</b>: non ha un testo da leggere. Per vedere cosa c'è dentro usa <code>ls ${esc(tg)}</code>, per entrarci <code>cd ${esc(tg)}</code>.`);
      ev.ok = true; ev.path = PS(arr);
      if (n.bin) { out('(file binario: è codice macchina, sul vero terminale vedresti simboli strani)', 'info'); return N(`<code>${esc(arr[arr.length - 1])}</code> è un <b>programma</b> (un eseguibile), non un file di testo. Per questo <code>cat</code> non serve a leggerlo.`); }
      out(esc(n.s.replace(/\n$/, '')));
      N(`<code>cat</code> ha mostrato il contenuto di <code>${esc(tg)}</code>. Il file non è cambiato: lo hai solo letto.` + (n.note || ''));
    },
    mkdir(a) {
      if (!a.length) return fail('mkdir: missing operand', 'Dopo <code>mkdir</code> scrivi il nome della cartella da creare, ad esempio <code>mkdir esercizi</code>.');
      const tg = a[0], arr = res(tg), par = nodeAt(arr.slice(0, -1)), nm = arr[arr.length - 1];
      if (!par || par.t !== 'd') return fail(`mkdir: cannot create directory '${esc(tg)}': No such file or directory`, 'La cartella in cui vuoi crearla non esiste.');
      if (!W(arr)) return fail(`mkdir: cannot create directory '${esc(tg)}': Permission denied`, 'Qui non hai il permesso di scrivere: è una cartella di sistema. Le tue cose vanno dentro <code>~</code>.');
      if (par.c[nm]) return fail(`mkdir: cannot create directory '${esc(tg)}': File exists`, `Esiste già qualcosa che si chiama <code>${esc(nm)}</code> qui. Due elementi nella stessa cartella non possono avere lo stesso nome.`);
      par.c[nm] = { t: 'd', c: {} }; S.open.add(PS(arr)); ev.ok = true; ev.path = PS(arr);
      N(`Hai creato la cartella <code>${esc(nm)}</code> dentro <code>${PR(arr.slice(0, -1))}</code>. È vuota. Guardala nella mappa. Attenzione: <code>mkdir</code> crea la cartella ma <b>non ti ci porta dentro</b>: per entrare usa <code>cd ${esc(nm)}</code>.`);
    },
    touch(a) {
      if (!a.length) return fail('touch: missing file operand', 'Dopo <code>touch</code> scrivi il nome del file da creare.');
      const tg = a[0], arr = res(tg), par = nodeAt(arr.slice(0, -1)), nm = arr[arr.length - 1];
      if (!par || par.t !== 'd') return fail(`touch: cannot touch '${esc(tg)}': No such file or directory`, 'La cartella in cui vuoi crearlo non esiste.');
      if (!W(arr)) return fail(`touch: cannot touch '${esc(tg)}': Permission denied`, 'Qui non hai il permesso di scrivere. Lavora dentro <code>~</code>.');
      ev.ok = true; ev.path = PS(arr);
      if (par.c[nm]) { par.c[nm].d = 'nov 21 12:00'; return N(`<code>${esc(nm)}</code> esiste già: <code>touch</code> ha solo aggiornato la data dell'ultima modifica. Il contenuto non è cambiato.`); }
      par.c[nm] = { t: 'f', s: '', d: 'nov 21 12:00' };
      N(`Hai creato il file <b>vuoto</b> <code>${esc(nm)}</code>. Con <code>ls -l</code> vedresti che la sua dimensione è 0 byte. Per scriverci dentro useresti vim.`);
    },
    cp(a) { mvcp(a, false); },
    mv(a) { mvcp(a, true); },
    rm(a) {
      if (!a.length) return fail('rm: missing operand', 'Dopo <code>rm</code> scrivi il nome del file da cancellare.');
      if (a[0].startsWith('-')) return fail(`rm: opzione ${esc(a[0])} non usata in questa simulazione`, 'Le opzioni di <code>rm</code> (come <code>-r</code>) cancellano intere cartelle in un colpo: sono pericolose. Qui non le usiamo.');
      const tg = a[0], arr = res(tg), par = nodeAt(arr.slice(0, -1)), nm = arr[arr.length - 1], n = nodeAt(arr);
      if (!n) return fail(`rm: cannot remove '${esc(tg)}': No such file or directory`, 'Questo file non esiste qui. Controlla con <code>ls</code>.');
      if (n.t === 'd') return fail(`rm: cannot remove '${esc(tg)}': Is a directory`, `<code>${esc(tg)}</code> è una cartella. <code>rm</code> cancella solo file; per una cartella vuota si usa <code>rmdir</code>.`);
      if (!W(arr)) return fail(`rm: cannot remove '${esc(tg)}': Permission denied`, 'È un file di sistema: non hai il permesso di cancellarlo. Per fortuna!');
      delete par.c[nm]; ev.ok = true; ev.path = PS(arr);
      N(`Hai cancellato <code>${esc(nm)}</code>. Sul terminale vero <b>non c'è il cestino</b>: il file è perso per sempre. Prima di usare <code>rm</code>, controlla sempre il nome.` +
        (n.s && n.s.length > 30 ? ' <b>Attenzione:</b> questo file non era vuoto! Se ti serve, rimetti tutto come all\'inizio.' : ''));
    },
    rmdir(a) {
      if (!a.length) return fail('rmdir: missing operand', 'Dopo <code>rmdir</code> scrivi il nome della cartella vuota da cancellare.');
      const tg = a[0], arr = res(tg), par = nodeAt(arr.slice(0, -1)), nm = arr[arr.length - 1], n = nodeAt(arr);
      if (!n) return fail(`rmdir: failed to remove '${esc(tg)}': No such file or directory`, 'Questa cartella non esiste qui.');
      if (n.t !== 'd') return fail(`rmdir: failed to remove '${esc(tg)}': Not a directory`, 'È un file: per i file si usa <code>rm</code>.');
      if (!W(arr) || pre(arr, S.home)) return fail(`rmdir: failed to remove '${esc(tg)}': Permission denied`, 'Questa cartella non si può cancellare.');
      if (Object.keys(n.c).length) return fail(`rmdir: failed to remove '${esc(tg)}': Directory not empty`, `<code>rmdir</code> cancella solo cartelle <b>vuote</b>, e <code>${esc(tg)}</code> contiene ancora qualcosa. È una protezione: così non cancelli file per sbaglio.`);
      if (pre(arr, S.cwd)) return fail(`rmdir: failed to remove '${esc(tg)}': Device or resource busy`, 'Sei dentro questa cartella: prima esci con <code>cd ..</code>.');
      delete par.c[nm]; ev.ok = true; ev.path = PS(arr);
      N(`Hai cancellato la cartella vuota <code>${esc(nm)}</code>.`);
    },
    clear() { ev.ok = true; ev.clear = true; N('Schermo pulito. Sei sempre nella stessa cartella e i file non sono cambiati.'); },
    help() { ev.ok = true; out('Comandi: pwd  ls  ls -l  cd  cat  mkdir  touch  cp  mv  rm  rmdir  clear', 'info'); N('La tabella sopra spiega ogni comando.'); },
  };

  function mvcp(a, mv) {
    const nm0 = mv ? 'mv' : 'cp';
    if (a.length < 2) return fail(`${nm0}: missing destination file operand`, `<code>${nm0}</code> vuole <b>due</b> nomi: prima il file da ${mv ? 'spostare' : 'copiare'}, poi dove metterlo. Esempio: <code>${nm0} prova.c ${mv ? 'vuoto.c' : 'copia.c'}</code>.`);
    const sa = res(a[0]), sn = nodeAt(sa);
    if (!sn) return fail(`${nm0}: cannot stat '${esc(a[0])}': No such file or directory`, `Il file da ${mv ? 'spostare' : 'copiare'}, <code>${esc(a[0])}</code>, non esiste. Il primo nome deve essere un file che c'è già.`);
    if (sn.t === 'd' && !mv) return fail(`cp: -r not specified; omitting directory '${esc(a[0])}'`, 'Qui copiamo solo file, non cartelle intere.');
    if (mv && !W(sa)) return fail(`mv: cannot move '${esc(a[0])}': Permission denied`, 'È un file di sistema: non puoi spostarlo.');
    let da = res(a[1]); const dn = nodeAt(da); let into = false;
    if (dn && dn.t === 'd') { da = [...da, sa[sa.length - 1]]; into = true; }
    const dp = nodeAt(da.slice(0, -1)), dnm = da[da.length - 1];
    if (!dp || dp.t !== 'd') return fail(`${nm0}: cannot create '${esc(a[1])}': No such file or directory`, 'La cartella di destinazione non esiste.');
    if (!W(da)) return fail(`${nm0}: cannot create '${esc(a[1])}': Permission denied`, 'Non puoi scrivere in una cartella di sistema. Lavora dentro <code>~</code>.');
    if (mv && pre(sa, da)) return fail(`mv: cannot move '${esc(a[0])}' to a subdirectory of itself`, 'Non puoi mettere una cartella dentro se stessa.');
    if (eq(sa, da)) return N('Origine e destinazione sono lo stesso file: non c\'è niente da fare.');
    dp.c[dnm] = mv ? sn : Object.assign({}, sn, { d: 'nov 21 12:00' });
    if (mv) delete nodeAt(sa.slice(0, -1)).c[sa[sa.length - 1]];
    Object.assign(ev, { ok: true, src: PS(sa), dst: PS(da) });
    const same = eq(sa.slice(0, -1), da.slice(0, -1));
    N(mv ? (same ? `Hai <b>rinominato</b> <code>${esc(sa[sa.length - 1])}</code> in <code>${esc(dnm)}</code>: stessa cartella, nome nuovo.`
                 : `Hai <b>spostato</b> <code>${esc(sa[sa.length - 1])}</code> in <code>${PR(da.slice(0, -1))}</code>. Nella cartella di prima non c'è più.`)
      : `Hai <b>copiato</b> il file: ora c'è anche <code>${PR(da)}</code>. L'originale è ancora al suo posto.` +
        (into ? ' Il secondo nome era una cartella, quindi la copia è finita lì dentro con lo stesso nome.' : '') +
        (a[1] === '.' ? ' Il punto <code>.</code> vuol dire «qui», la cartella in cui sei.' : ''));
  }

  // Errori di battitura tipici: la spiegazione dice cosa scrivere.
  function unknown(c) {
    out(`bash: ${esc(c)}: command not found`, 'err');
    const low = c.toLowerCase();
    N(/^cd\.\.?$/.test(c) ? 'Manca lo <b>spazio</b>: si scrive <code>cd ..</code>, con uno spazio tra il comando e i due punti.'
      : /^ls-/.test(c) ? 'Manca lo spazio: si scrive <code>ls -l</code>.'
      : C[low] ? `Il terminale distingue maiuscole e minuscole: scrivi <code>${esc(low)}</code> tutto in minuscolo.`
      : c === 'dir' ? '<code>dir</code> è il comando di Windows. Qui si usa <code>ls</code>.'
      : c === 'cls' ? '<code>cls</code> è il comando di Windows. Qui si usa <code>clear</code>.'
      : (c.startsWith('./') || nodeAt(res(c))) ? 'Qui ci sono solo file di testo e cartelle, nessun programma da avviare.'
      : `<code>${esc(c)}</code> non è un comando che il terminale conosce (<i>command not found</i>). Qui funzionano: pwd, ls, cd, cat, mkdir, touch, cp, mv, rm, rmdir, clear.`);
  }

  return {
    state: S, res, nodeAt, PS, PR, eq, pre,
    prompt: () => PR(S.cwd) + ' $',
    cwd: () => PS(S.cwd),
    exists: p => !!nodeAt(res(p)),
    isDir: p => { const n = nodeAt(res(p)); return !!n && n.t === 'd'; },
    run(line) {
      lines = []; note = ''; ev = { cmd: '', args: [], ok: false };
      out(`<span class="info">${esc(PR(S.cwd))} $</span> ${esc(line)}`, 'cmd');
      const a = line.trim().split(/\s+/).filter(Boolean);
      if (a.length) { ev.cmd = a[0]; ev.args = a.slice(1); if (C[a[0]]) C[a[0]](a.slice(1)); else unknown(a[0]); }
      return { lines, note, ev };
    },
    // Completamento con Tab: restituisce il nuovo testo e, se ci sono più scelte, le righe da mostrare.
    tab(v) {
      lines = [];
      const sp = v.lastIndexOf(' '), head = v.slice(0, sp + 1), last = v.slice(sp + 1);
      if (!head.trim()) {
        const m = Object.keys(C).filter(k => k.startsWith(last));
        if (m.length === 1) return { value: m[0] + ' ', lines };
        if (m.length > 1) out(m.join('   '), 'info');
        return { value: v, lines };
      }
      const sl = last.lastIndexOf('/'), dp = last.slice(0, sl + 1), pf = last.slice(sl + 1), dn = nodeAt(res(dp || '.'));
      if (!dn || dn.t !== 'd') return { value: v, lines };
      const m = Object.keys(dn.c).filter(k => k.startsWith(pf)).sort();
      if (m.length === 1) { const k = m[0]; return { value: head + dp + k + (dn.c[k].t === 'd' ? '/' : ' '), lines }; }
      if (m.length > 1) {
        let cpf = m[0]; for (const k of m) while (!k.startsWith(cpf)) cpf = cpf.slice(0, -1);
        out(m.map(k => D(dn.c[k], k)).join('   '));
        return { value: head + dp + cpf, lines };
      }
      return { value: v, lines };
    },
  };
};
})(typeof window !== 'undefined' ? window : globalThis);
