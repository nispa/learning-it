/* Conversione dalla v1.0 (legacy/) ai dati della v2.0 (content/). Fase 1: il catalogo e i progetti, con l'elenco delle
   missioni e le stelle di ognuna. Le missioni si convertono nella fase 2 (docs/migrazione-react.md).

   Le stelle si conoscono solo quando le missioni partono, nel browser: per questo lo script apre ogni progetto della
   v1.0 in Edge (playwright-core usa il browser già installato, non ne scarica uno) e legge LI.
   Si rifà ogni volta che su master cambia un progetto: node scripts/convert-old.ts */
import { chromium } from 'playwright-core';
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = resolve(import.meta.dirname, '..');
const PAGE = pathToFileURL(resolve(ROOT, 'legacy/index.html')).href;
const write = (file: string, data: unknown) => {
  const f = resolve(ROOT, 'content', file);
  mkdirSync(resolve(f, '..'), { recursive: true });
  writeFileSync(f, JSON.stringify(data, null, 2) + '\n');
};

const browser = await chromium.launch({ channel: process.env.BROWSER || 'msedge' });
const page = await browser.newPage();
const errors: string[] = [];
page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
page.on('pageerror', e => errors.push(e.message));

await page.goto(PAGE);
const areas = await page.evaluate(`window.LI.areas.map(({ id, num, title, desc, items }) => ({ id, num, title, desc, items }))`) as { items: unknown[] }[];
write('catalog.json', { areas });

const ids = await page.evaluate('Object.keys(window.LI.projects)') as string[];
for (const id of ids) {
  await page.goto(`${PAGE}?progetto=${id}`);
  // Le missioni sono partite: LI.progress.all dice di quale missione è ogni stella, nell'ordine in cui si registrano.
  const p = await page.evaluate(`(() => {
    const LI = window.LI, p = LI.projects[${JSON.stringify(id)}], all = Object.entries(LI.progress.all);
    return {
      id: p.id, title: p.title, storageKey: p.storageKey, desc: p.desc || '', home: p.home || '', footer: p.footer || '',
      uses: p.uses || [], ...(p.importStars ? { importStars: p.importStars } : {}),
      missions: p.missions.map(m => ({ id: m.id, num: m.num, nav: m.nav, title: m.title, desc: m.desc,
        stars: all.filter(([, mid]) => mid === m.id).map(([s]) => s) })),
      glossary: p.glossary.map(([word, html, mission]) => ({ word, html, mission })),
    };
  })()`);
  write(`projects/${id}/project.json`, p);
}
await browser.close();

if (errors.length) { console.error('Errori nella console della v1.0:\n' + errors.join('\n')); process.exit(1); }
console.log(`Convertiti: il catalogo (${areas.length} aree) e ${ids.length} progetti.`);
