/* Dall'HTML dei disegni della v1.0 ai dati delle viste (src/model/schema.ts, View). Gira nel browser, dentro la pagina
   della v1.0 (convert-old.ts la passa a page.evaluate): per questo è una funzione sola, senza niente fuori di sé.
   Non indovina: ogni struttura che non conosce è un errore, così un disegno nuovo non si perde in silenzio. */
export function parseViews(htmls: string[]): unknown[] {
  const fail = (m: string, e?: Node): never => { throw new Error(m + (e ? ' <- ' + ((e as Element).outerHTML ?? e.textContent ?? '').slice(0, 200) : '')); };
  const txt = (e: Element | null) => e ? (e.textContent ?? '') : '';
  const has = (e: Element, c: string) => e.classList.contains(c);
  const q = (e: Element, s: string) => e.querySelector(s);
  const Y = (b: boolean, k: string) => b ? { [k]: true } : {};
  const label = (e: Element, dflt?: string) => { const l = e.getAttribute('aria-label'); return l && l !== dflt ? { label: l } : {}; };
  // La cifra dopo i due punti di uno stile: 'min-width:96px' -> 96.
  const style = (e: Element) => e.getAttribute('style') ?? '';

  const cell = (e: Element) => {
    const mv = q(e, '.mv')!, v = txt(mv);
    const ok = ['mb', 'ptr', 'ro', 'out', 'hi', 'to'];
    for (const c of e.classList) if (!ok.includes(c)) fail('classe di scatola sconosciuta ' + c, e);
    return { a: txt(q(e, '.ma')), n: txt(q(e, '.mn')), ...(v === '—' ? {} : { v }), ...(mv.tagName === 'BUTTON' ? { id: mv.getAttribute('data-p')! } : {}),
      ...Y(has(e, 'ptr'), 'ptr'), ...Y(has(e, 'ro'), 'ro'), ...Y(has(e, 'out'), 'out'), ...Y(has(e, 'hi'), 'hi') };
  };

  const regs = (e: Element) => {
    if (has(e, 'rcheck')) {
      const row = q(e, '.rrow')!, bs = [...row.querySelectorAll('.rb')].map(x => txt(x));
      return { kind: 'regParts', label: e.getAttribute('aria-label')!, reg: txt(q(row, '.rn')).toLowerCase(), v: String(BigInt('0x' + bs.join(''))),
        parts: [...row.querySelectorAll('.rpart')].map(b => ({ id: b.getAttribute('data-p')!, row: +/grid-row:\s*(\d+)/.exec(style(b))![1] })) };
    }
    if (q(e, ':scope > .rrow')) {
      const tag = q(e, '.rtag'), fl = q(e, '.rflags');
      const flags = fl ? Object.fromEntries([...fl.querySelectorAll('.rf')].map(f => [txt(q(f, 'b')), +txt(f).replace(txt(q(f, 'b')), '').trim()])) : null;
      const fhi = fl ? [...fl.querySelectorAll('.rf.hi')].map(f => txt(q(f, 'b'))) : [];
      return { kind: 'regBoxes', ...label(e, 'I registri'), regs: [...e.querySelectorAll(':scope > .rrow')].map(r => {
        const bs = [...r.querySelectorAll('.rb')].map(x => txt(x));
        return { n: txt(q(r, '.rn')).toLowerCase(), ...(bs[0] === '??' ? {} : { v: String(BigInt('0x' + bs.join(''))) }) };
      }), ...(tag ? { hi: txt(tag).toLowerCase() } : {}), ...(flags ? { flags } : {}), ...(fhi.length ? { fhi } : {}) };
    }
    // Gli strati del sistema operativo: un .igroups per strato dentro un contenitore .regs.
    return { kind: 'layers', label: e.getAttribute('aria-label')!, items: [...e.children].map(g => {
      const s = q(g, 'span')!, b = q(s, 'b')!;
      return { ic: txt(s).slice(0, txt(s).length - txt(b).length).trim(), t: b.innerHTML, ...Y(has(s, 'hi'), 'hi') };
    }) };
  };

  const code = (e: Element) => ({ kind: 'code', ...label(e), lines: [...e.children].map(l => {
    if (has(l, 'fname')) return { file: txt(l) };
    const tx = q(l, '.tx')!, nodes = [...tx.childNodes];
    if (nodes.every(n => n.nodeType === 3)) return txt(tx);
    const bt = (n: Node) => n.nodeType === 1 && (n as Element).tagName === 'BUTTON';
    const sp = nodes.length === 2 && nodes[0].nodeType === 3 && /^ *$/.test(txt(nodes[0] as Element)) && bt(nodes[1]);
    const one = nodes.length === 1 && bt(nodes[0]);
    const plain = (b: Element) => [...b.classList].join(' ') === 'lnbtn part';
    if ((sp || one) && plain(nodes[nodes.length - 1] as Element)) {
      const b = nodes[nodes.length - 1] as Element;
      return { t: (sp ? txt(nodes[0] as Element) : '') + txt(b), id: b.getAttribute('data-p')! };
    }
    return { segs: nodes.map(n => {
      if (n.nodeType === 3) return { t: n.textContent! };
      const b = n as Element;
      if (!bt(b) || ![...b.classList].slice(0, 2).join(' ').startsWith('lnbtn part')) fail('pezzo di riga sconosciuto', b);
      const cls = [...b.classList].slice(2).join(' ');
      return { t: txt(b), id: b.getAttribute('data-p')!, ...(cls ? { cls } : {}) };
    }) };
  }) });

  const table = (e: Element) => {
    const rows = [...(e as HTMLTableElement).rows];
    return { kind: 'table', ...label(e), head: [...rows[0].cells].map(c => c.innerHTML), rows: rows.slice(1).map(r => ({
      cells: [...r.cells].map(c => {
        const b = c.children.length === 1 && c.firstElementChild!.tagName === 'BUTTON' && c.childNodes.length === 1 ? c.firstElementChild! : null;
        if (b) return { t: b.innerHTML, id: b.getAttribute('data-p')!, ...Y(has(c, 'mono'), 'mono') };
        return has(c, 'mono') ? { t: c.innerHTML, mono: true } : c.innerHTML;
      }), ...Y(has(r, 'hi'), 'hi') })) };
  };

  const note = (e: Element) => {
    const s = style(e), m = /^margin:\s*([^;]+);?$/.exec(s);
    if (s && !m) fail('stile di paragrafo sconosciuto', e);
    return { kind: 'note', html: e.innerHTML, ...(e.className ? { cls: e.className } : {}), ...(m ? { m: m[1].trim() } : {}) };
  };

  const one = (e: Element): unknown => {
    const t = e.tagName;
    if (t === 'P') return note(e);
    if (t === 'TABLE' && has(e, 'itab')) return table(e);
    if (t !== 'DIV') return fail('elemento sconosciuto', e);
    if (has(e, 'mrow')) return { kind: 'memBoxes', ...label(e, 'La memoria'), cells: [...e.children].map(cell) };
    if (has(e, 'mzones')) {
      const zones: { t: string; cells: unknown[] }[] = [];
      for (const c of e.children) {
        if (has(c, 'mzone')) zones.push({ t: c.innerHTML, cells: [] });
        else if (has(c, 'mrow')) zones[zones.length - 1].cells = [...c.children].map(cell);
        else fail('dentro mzones', c);
      }
      return { kind: 'memZones', ...label(e, 'La memoria'), zones };
    }
    if (has(e, 'regs')) return regs(e);
    if (has(e, 'code')) return code(e);
    if (has(e, 'igroups')) return { kind: 'groups', ...label(e), items: [...e.children].map(s => {
      const w = /^min-width:\s*(\d+)px;?$/.exec(style(s));
      if (style(s) && !w) fail('stile di casella sconosciuto', s);
      return { t: s.innerHTML, ...Y(has(s, 'hi'), 'hi'), ...(w ? { w: +w[1] } : {}) };
    }) };
    if (has(e, 'fpic')) return { kind: 'cards', ...label(e), items: [...e.children].map(b => {
      const nm = q(b, '.nm')!, ic = q(b, '.ic'), id = b.getAttribute('data-p')!;
      if (has(nm, 'tx')) return { id, ...(ic ? { ic: txt(ic) } : {}), t: nm.innerHTML };
      return { id, ic: txt(ic), aria: b.getAttribute('aria-label')! };
    }) };
    if (has(e, 'igrid')) {
      const cols = +/repeat\((\d+),26px\)/.exec(style(e))![1], cs = [...e.children].map(s => has(s, 'no') ? '.' : has(s, 'on') ? '1' : '0');
      const rows: string[] = [];
      for (let i = 0; i < cs.length; i += cols) rows.push(cs.slice(i, i + cols).join(''));
      return { kind: 'pixels', label: e.getAttribute('aria-label')!, cols, rows };
    }
    if (has(e, 'zcol')) return { kind: 'zcol', label: e.getAttribute('aria-label')!, items: [...e.children].map(c =>
      has(c, 'zgap') ? { gap: txt(c) } : { id: c.getAttribute('data-p')!, t: txt(c) }) };
    if (has(e, 'objs')) return { kind: 'objs', objs: [...e.children].map(o => {
      const [ha, cerca] = [...o.querySelectorAll('p')].map(p => [...p.querySelectorAll('.sym')].map(s => txt(s)));
      return { n: txt(q(o, 'b')), ha, cerca };
    }) };
    if (has(e, 'lk')) return { kind: 'linker', rows: [...e.querySelectorAll('p')].map(p => {
      const n = txt(q(p, '.sym')), rest = txt(p).slice(n.length).trim();
      const ok = has(q(p, 'span:not(.sym)')!, 'y'), m = ok ? /^✓ in (.+)$/.exec(rest) : /^✗ in (.+): due volte$/.exec(rest);
      if (!m && rest !== '✗ nessuno ce l\'ha') fail('riga del linker sconosciuta', p);
      return { n, da: m ? m[1] : '', ok };
    }) };
    if (has(e, 'fortwo')) return { kind: 'cols', cols: [...e.children].map(c => ({ t: txt(q(c, '.zt')), view: many([...c.children].filter(x => !has(x, 'zt'))) })) };
    return fail('disegno sconosciuto', e);
  };
  const many = (els: Element[]): unknown => els.length === 1 ? one(els[0]) : { kind: 'stack', views: els.map(one) };

  return htmls.map(h => {
    const box = document.createElement('div');
    box.innerHTML = h;
    for (const n of box.childNodes) if (n.nodeType === 3 && n.textContent!.trim()) fail('testo fuori da un disegno', n);
    return many([...box.children]);
  });
}
