/* La prova nel browser delle 51 missioni di dati, in React (docs/migrazione-react.md, fase 2). Per ogni missione, in un
   contesto nuovo (niente stelle): segue ogni avvio fino alla fine (o scrive i comandi di GDB), apre la verifica,
   sbaglia apposta (primo e secondo errore: perché, esempio, risposta evidenziata), risponde giusto, controlla la
   stella in localStorage e le parti che si aprono con la stella; poi a 375 px, in tema chiaro e scuro, niente va oltre
   i bordi. La console deve restare vuota.
   Uso: npm run test:browser          (fa il build e avvia vite preview)
        node scripts/prova-missioni.ts <url>   (usa un sito già avviato, es. npm run dev)
        node scripts/prova-missioni.ts [url] c-moduli/m1 …   (solo alcune missioni)
   Edge è il browser già installato; con BROWSER=chrome se ne usa un altro. */
import { chromium, type Page } from 'playwright-core';
import { execSync, spawn } from 'node:child_process';
import { readdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { cmdsOf } from '../src/engine/gdb-cmds.ts';

const ROOT = resolve(import.meta.dirname, '..');
const args = process.argv.slice(2), given = args.find(a => /^https?:/.test(a)), only = args.filter(a => !/^https?:/.test(a));
const json = (f: string) => JSON.parse(readFileSync(resolve(ROOT, 'content', f), 'utf8'));

type Mission = any; // la forma è quella di TraceMission (src/model/schema.ts); qui basta leggerla
const todo: { pid: string; mid: string; m: Mission; key: string }[] = [];
for (const pid of readdirSync(resolve(ROOT, 'content/projects'))) {
  let files: string[] = [];
  try { files = readdirSync(resolve(ROOT, `content/projects/${pid}/missions`)); } catch { continue; }
  for (const f of files) {
    const mid = f.replace(/\.json$/, '');
    if (!only.length || only.includes(`${pid}/${mid}`)) todo.push({ pid, mid, m: json(`projects/${pid}/missions/${f}`), key: json(`projects/${pid}/project.json`).storageKey });
  }
}

let server: ReturnType<typeof spawn> | undefined;
async function base(): Promise<string> {
  if (given) return given.replace(/\/$/, '');
  execSync('npm run build', { cwd: ROOT, stdio: 'ignore' });
  const port = 4199;
  server = spawn(process.execPath, [resolve(ROOT, 'node_modules/vite/bin/vite.js'), 'preview', '--host', '127.0.0.1', '--port', String(port), '--strictPort', '--bypass-lock'], { cwd: ROOT, stdio: 'ignore' });
  const url = `http://127.0.0.1:${port}`;
  for (let i = 0; i < 50; i++) { try { if ((await fetch(url)).ok) return url; } catch { /* non è ancora partito */ } await new Promise(r => setTimeout(r, 200)); }
  throw new Error('vite preview non parte');
}

const norm = (s: string) => s.replace(/\s+/g, ' ').trim();
const text = (page: Page, html: string) => page.evaluate(h => { const e = document.createElement('div'); e.innerHTML = h; return e.textContent ?? ''; }, html).then(norm);

async function mission({ pid, mid, m, key }: (typeof todo)[number], url: string, browser: Awaited<ReturnType<typeof chromium.launch>>) {
  const ctx = await browser.newContext({ viewport: { width: 1000, height: 900 } }), page = await ctx.newPage();
  page.setDefaultTimeout(5000);
  const bad: string[] = [];
  page.on('console', c => { if (c.type() === 'error' || c.type() === 'warning') bad.push(`console ${c.type()}: ${c.text()}`); });
  page.on('pageerror', e => bad.push(`errore nella pagina: ${e.message}`));
  const step = (s: string) => (e: unknown) => { throw new Error(`${s}: ${String(e instanceof Error ? e.message : e).split('\n')[0]}`); };
  try {
    await page.goto(`${url}/?progetto=${pid}#${mid}`);
    await page.locator('.game').waitFor().catch(step('la missione non si apre'));

    // 1. Segue il programma fino alla fine, in ogni avvio; o scrive i comandi di GDB.
    if (m.gdb) {
      for (const t of m.gdb.tasks) for (const c of cmdsOf(t.hint)) { await page.fill('.gterm input', c); await page.press('.gterm input', 'Enter'); }
      await page.getByText('Hai fatto tutti i compiti').waitFor().catch(step('i compiti di GDB non si completano'));
    } else {
      const n = m.trace.runs.length;
      for (let i = 0; i < n; i++) {
        if (n > 1) await page.locator('.ctruns .btn').nth(i).click();
        const next = page.locator('.ctNext');
        while (await next.isEnabled()) await next.click();
        // l'ultimo passo dell'avvio: la ✓ sul pulsante (con un solo avvio non ci sono pulsanti)
        if (n > 1) await page.locator('.ctruns .btn').nth(i).filter({ hasText: '✓' }).waitFor().catch(step(`manca la ✓ sull'avvio ${i + 1}`));
        if (n > 1 && i < n - 1 && await page.locator('.tgame').isVisible()) throw new Error(`la verifica si apre prima di aver seguito tutti gli avvii (dopo ${i + 1} di ${n})`);
        if (n > 1 && i < n - 1) await page.locator('.tpend', { hasText: `${i + 1} di ${n}` }).waitFor().catch(step('la riga «Avvii seguiti» non è giusta'));
      }
    }

    // 2. «Ora tocca a te» e la verifica.
    await page.locator('.tgame h4', { hasText: 'Ora tocca a te' }).waitFor({ state: 'visible' }).catch(step('«Ora tocca a te» non compare'));
    const ids = Object.keys(m.check.parts), part = (id: string) => page.locator(`.tgame .pcwrap .part[tabindex][data-p="${id}"]`).first();
    const choose = async (id: string) => {
      if (await part(id).count()) { await part(id).focus(); await page.keyboard.press('Enter'); }
      else await page.locator(`.tgame .seenbar button[data-p="${id}"]`).click();
    };
    const go = page.locator('.tgame .pcwrap .row .btn');
    for (const id of ids) { if (await go.isVisible()) break; await choose(id); }
    await go.waitFor({ state: 'visible' }).catch(step('il pulsante della verifica non compare'));
    await go.click();

    // 3. Per ogni verifica: un errore (perché + esempio), un secondo (la risposta si evidenzia), poi la risposta giusta.
    for (const [i, c] of m.check.checks.entries()) {
      const wrong = ids.filter(id => !c.a.includes(id)), now = page.locator('.tgame .cstep.now');
      if (wrong.length) {
        await choose(wrong[0]);
        const ko = await now.locator('.fb.ko').innerText().then(norm).catch(step(`verifica ${i + 1}: nessuna spiegazione dell'errore`));
        for (const [what, html] of [['il perché', c.why[wrong[0]]], ['l\'esempio', c.ex]] as const) {
          if (!ko.includes(await text(page, html))) throw new Error(`verifica ${i + 1}: la spiegazione non contiene ${what}`);
        }
        await choose(wrong[0]);
        const ko2 = await now.locator('.fb.ko').innerText().then(norm);
        if (!/evidenziata la risposta giusta/.test(ko2)) throw new Error(`verifica ${i + 1}: al secondo errore non dice la risposta`);
        if (!await page.locator('.tgame .part.sel').count() && !await page.locator('.tgame .seenbar').count()) throw new Error(`verifica ${i + 1}: la risposta non si evidenzia`);
      }
      await choose(c.a[0]);
      await page.locator('.tgame .cstep.ok .cstep-tag', { hasText: '✓ fatto' }).nth(i).waitFor().catch(step(`verifica ${i + 1}: la risposta giusta non diventa verde`));
    }
    await page.locator('.cstep-end').waitFor().catch(step('manca il testo finale'));

    // 4. La stella e le parti che si aprono con la stella.
    const got = await page.evaluate(([k, s]) => JSON.parse(localStorage.getItem(k) || '{}')[s], [key, m.game.star]);
    if (got !== 1) throw new Error(`la stella «${m.game.star}» non è in localStorage`);
    if (!await page.locator('.game.done').count()) throw new Error('la cornice non diventa «done»');
    if (!await page.locator('.remember').isVisible()) throw new Error('«Ricorda» non si vede dopo la stella');
    if (await page.locator('.lock').isVisible()) throw new Error('il riquadro «La parte successiva si apre» resta dopo la stella');
    if (!await page.locator('.nextnav a').count()) throw new Error('manca «Vai avanti»');
    await page.locator('.tgame .pcwrap .row .btn', { hasText: 'Rifai la verifica' }).waitFor().catch(step('manca «Rifai la verifica»'));

    // 6. A 375 px, in tema chiaro e scuro, niente oltre i bordi.
    await page.setViewportSize({ width: 375, height: 800 });
    for (const t of ['light', 'dark']) {
      await page.evaluate(x => document.documentElement.setAttribute('data-theme', x), t);
      const w = await page.evaluate(() => document.documentElement.scrollWidth);
      if (w > 375) throw new Error(`a 375 px la pagina è larga ${w} px (tema ${t})`);
    }
  } catch (e) { bad.push(e instanceof Error ? e.message : String(e)); }
  await ctx.close();
  return bad;
}

const url = await base();
const browser = await chromium.launch({ channel: process.env.BROWSER || 'msedge' });
let failed = 0, next = 0;
// Quattro missioni alla volta, ognuna in un contesto suo: sono indipendenti.
await Promise.all(Array.from({ length: 4 }, async () => {
  for (let t = todo[next++]; t; t = todo[next++]) {
    const bad = await mission(t, url, browser);
    console.log(`${bad.length ? 'ERRORE' : 'OK    '} ${t.pid}/${t.mid}${bad.length ? '  ' + [...new Set(bad)].join(' | ') : ''}`);
    if (bad.length) failed++;
  }
}));
await browser.close();
server?.kill();
console.log(`${todo.length - failed} di ${todo.length} missioni a posto`);
process.exit(failed ? 1 : 0);
