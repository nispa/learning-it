/* La fedeltà alla v1.0: ogni disegno di ogni missione, riscritto da React a partire dai dati di content/, è uguale
   all'HTML che scriveva la v1.0. scripts/convert-old.ts salva quell'HTML in .convert-check/ (non è nel repository):
   senza la cartella la prova si salta. Si ignora solo quello che non cambia niente nella pagina: gli spazi tra i tag,
   l'ordine degli attributi, le classi vuote, il tbody che il browser mette da solo nelle tabelle. */
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, test } from 'vitest';
import { stepView } from '../engine/views';
import { missions } from '../model/all-missions';
import type { View as ViewData } from '../model/schema';
import { View } from './View';

const dir = resolve(process.cwd(), '.convert-check');

const ent: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: '\u00a0' };
const dec = (s: string) => s.replace(/&(?:#(\d+)|#x([0-9a-f]+)|(\w+));/gi, (m, d, h, n) => d ? String.fromCodePoint(+d) : h ? String.fromCodePoint(parseInt(h, 16)) : ent[n] ?? m);
const encText = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const encAttr = (s: string) => encText(s).replace(/"/g, '&quot;');

export function norm(html: string): string {
  const out: string[] = [];
  for (const m of html.matchAll(/<(\/?)([a-zA-Z][a-zA-Z0-9]*)((?:[^>"]|"[^"]*")*)>|([^<]+)/g)) {
    if (m[4] !== undefined) { if (m[4].trim()) out.push(encText(dec(m[4]).replace(/\s+/g, ' '))); continue; }
    const [, close, tag, rest] = m;
    if (tag === 'tbody') continue;
    if (close) { out.push(`</${tag}>`); continue; }
    const attrs: string[] = [];
    for (const a of rest.matchAll(/([^\s="\/]+)(?:="([^"]*)")?/g)) {
      let v = dec(a[2] ?? '');
      if (a[1] === 'class') v = v.split(/\s+/).filter(Boolean).sort().join(' ');
      if (a[1] === 'style') v = v.split(';').map(x => x.replace(/\s*:\s*/, ':').trim()).filter(Boolean).sort().join(';');
      if (!v && (a[1] === 'class' || a[1] === 'style')) continue;
      attrs.push(`${a[1]}="${encAttr(v)}"`);
    }
    out.push(`<${tag}${attrs.sort().map(a => ' ' + a).join('')}>`);
  }
  return out.join('');
}

test('il normalizzatore ignora solo quello che non conta', () => {
  expect(norm('<div class="b  a" tabindex="0">\n  <p>x &amp; y</p> </div>')).toBe(norm('<div tabindex="0" class="a b"><p>x & y</p></div>'));
  expect(norm('<table><tr><td>1</td></tr></table>')).toBe(norm('<table><tbody><tr><td>1</td></tr></tbody></table>'));
  expect(norm('<span class="">a</span>')).toBe(norm('<span>a</span>'));
  expect(norm('<span style="margin: 0 ; min-width:9px">a</span>')).toBe(norm('<span style="min-width:9px;margin:0">a</span>'));
  expect(norm('<b>a</b>')).not.toBe(norm('<i>a</i>'));
  expect(norm('<span class="a">a</span>')).not.toBe(norm('<span class="b">a</span>'));
  expect(norm('<p>a b</p>')).not.toBe(norm('<p>ab</p>'));
});

const draw = (v: ViewData) => renderToStaticMarkup(<View view={v} />);

describe.skipIf(!existsSync(dir))('le viste riscrivono l\'HTML della v1.0', () => {
  for (const [key, m] of Object.entries(missions)) {
    test(key, () => {
      const old = JSON.parse(readFileSync(resolve(dir, key + '.json'), 'utf8')) as { mem: string[][] | null; svg: string };
      const diff: string[] = [];
      const same = (what: string, got: string, want: string) => { if (norm(got) !== norm(want)) diff.push(`${what}\n  v1.0:  ${norm(want)}\n  React: ${norm(got)}`); };
      same('verifica', draw(m.check.drawing), old.svg);
      m.trace?.runs.forEach((r, ri) => r.steps.forEach((s, si) => {
        const v = stepView(m.trace!, r, s);
        if (old.mem) same(`avvio ${ri + 1}, passo ${si + 1}`, draw(v!), old.mem[ri][si]);
        else expect(v, `${key}: la traccia con le scatole di vars non ha viste`).toBeUndefined();
      }));
      expect(diff).toEqual([]);
    });
  }
});
