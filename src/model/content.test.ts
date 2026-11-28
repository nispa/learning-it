/* Tutti i contenuti di content/ passano la validazione, e la validazione trova davvero gli errori. */
import { expect, test } from 'vitest';
import catalog from '../../content/catalog.json';
import { missions, missionData } from './all-missions';
import { order, projects } from './content';
import { validate } from './validate';

const files = Object.fromEntries(Object.values(projects).map(p => [`${p.id}/project.json`, p]));

const mfiles = missionData;

test('i contenuti di content/ sono validi', () => {
  expect(validate(catalog, files, mfiles)).toEqual([]);
});

test('ci sono le 51 missioni di dati della v1.0, ognuna con la sua stella', () => {
  const keys = Object.keys(missions);
  expect(keys.length).toBe(51);
  for (const k of keys) {
    const [pid, mid] = k.split('/'), meta = projects[pid].missions.find(m => m.id === mid)!;
    expect(meta.stars, k).toContain(missions[k].game.star);
  }
  expect(Object.values(missions).filter(m => m.gdb).length).toBe(2);
});

test('una missione ha trace oppure gdb, uno solo', () => {
  const m = structuredClone(missions['c-moduli/m1']);
  delete m.trace;
  expect(validate(catalog, files, { ...mfiles, 'c-moduli/m1': m })[0]).toMatch(/c-moduli\/m1\.json.*uno solo/);
});

test('la validazione delle missioni trova gli errori', () => {
  const bad = (key: string, edit: (m: any) => void) => {
    const m = structuredClone(missions[key]); edit(m);
    return validate(catalog, files, { ...mfiles, [key]: m });
  };
  const k = 'c-moduli/m1';
  const ids = Object.keys(missions[k].check.parts), c0 = missions[k].check.checks[0];
  const wrong = ids.find(i => !c0.a.includes(i))!;
  expect(bad(k, m => { delete m.check.checks[0].why[wrong]; })).toEqual([expect.stringMatching(new RegExp(`${k}\.json, verifica 1: manca la spiegazione per «${wrong}»`))]);
  expect(bad(k, m => { m.check.checks[0].a.push('nonePezzo'); })).toEqual([expect.stringMatching(/«nonePezzo» non è un pezzo/)]);
  expect(bad(k, m => { m.check.checks[0].ex = ''; m.check.checks[0].ok = ''; })).toEqual([expect.stringMatching(/esempio diverso/), expect.stringMatching(/frase della risposta giusta/)]);
  expect(bad(k, m => { m.trace.runs[0].steps[0].ln = 999; })).toEqual([expect.stringMatching(/ln 999 è fuori dal codice/)]);
  expect(bad(k, m => { m.trace.runs[0].steps[0].ln = -1; })).toEqual([]);
  expect(bad(k, m => { m.remember += '<a href="#m42">x</a><a href="?progetto=nessuno">y</a>'; }))
    .toEqual([expect.stringMatching(/progetto «nessuno»/), expect.stringMatching(/link a «#m42»/)]);
  expect(bad(k, m => { m.game.star = 'stella-inventata'; })).toEqual([expect.stringMatching(/stella «stella-inventata»/)]);
  expect(bad(k, m => { m.id = 'm9'; })).toEqual([expect.stringMatching(/l'id «m9»/)]);
  expect(bad(k, m => { const id = Object.keys(m.check.parts)[0]; delete m.check.what?.[id]; delete m.check.show?.[id]; })).toEqual([expect.stringMatching(/né what né show/)]);
  expect(validate(catalog, files, { 'nessuno/m1': missions[k] })).toEqual([expect.stringMatching(/progetto «nessuno» non esiste/)]);
});

test('la validazione trova gli errori nei disegni', () => {
  const bad = (key: string, edit: (m: any) => void) => {
    const m = structuredClone(missions[key]); edit(m);
    return validate(catalog, files, { ...mfiles, [key]: m });
  };
  // Un pezzo cliccabile senza la sua spiegazione, e una spiegazione senza pezzo.
  const cards = (m: any) => m.check.drawing.items ?? m.check.drawing.views.find((v: any) => v.kind === 'cards').items;
  expect(bad('computer/m2', m => { cards(m)[0].id = 'inventato'; })).toEqual(expect.arrayContaining([
    expect.stringMatching(/il pezzo «inventato» del disegno non è in check.parts/), expect.stringMatching(/«tast» è in check.parts ma non nel disegno/)]));
  expect(bad('computer/m2', m => { cards(m)[1].id = cards(m)[0].id; })).toEqual(expect.arrayContaining([expect.stringMatching(/pezzo del disegno doppio: tast/)]));
  // I pezzi dentro i registri, nelle zone e nelle tabelle contano come quelli dei cartellini.
  expect(bad('asm-base/m1', m => { m.check.drawing.parts[0].id = 'rxx'; })).toEqual(expect.arrayContaining([expect.stringMatching(/«rxx» non è la parte di un registro/)]));
  expect(bad('c-memoria/m1', m => { delete m.check.drawing.zones[0].cells[0].id; })).toEqual([expect.stringMatching(/«punti» è in check.parts ma non nel disegno/)]);
  expect(bad('informazione/m4', m => { delete m.check.drawing.views[0].rows[0].cells[2].id; })).toEqual([expect.stringMatching(/«r0» è in check.parts ma non nel disegno/)]);
  // Registri e pixel.
  expect(bad('asm-base/m1', m => { m.trace.view.regs[0].n = 'rzz'; })).toEqual(expect.arrayContaining([expect.stringMatching(/«rzz» non è un registro/)]));
  expect(bad('informazione/m6', m => { m.trace.runs[0].steps[0].view.cols = 3; m.check.drawing.views[0].rows[0] += '1x'; }).join(' ')).toMatch(/riga di pixel/);
  // Ogni passo ha un disegno: uno suo, quello dell'avvio o della traccia, oppure le scatole di vars.
  expect(bad('c-puntatori/m1', m => { delete m.trace.view; })).toEqual(expect.arrayContaining([expect.stringMatching(/avvio «Avvia», passo 1: nessun disegno/)]));
  expect(bad('c-puntatori/m1', m => { m.trace.view.kind = 'forse'; })[0]).toContain('c-puntatori/m1.json, trace.view');
});

test('ci sono tutti i progetti e tutte le missioni della v1.0', () => {
  expect(order.length).toBe(13);
  expect(Object.values(projects).reduce((s, p) => s + p.missions.length, 0)).toBe(71);
});

test('gli storageKey non cambiano mai', () => {
  expect(projects['c-base'].storageKey).toBe('cquest-v1');
  expect(projects['c-moduli'].storageKey).toBe('learning-it-c-moduli-v1');
});

test('la validazione trova gli errori', () => {
  const p = structuredClone(projects['c-moduli']);
  p.glossary[0].mission = 'm99';
  p.uses.push('nessuno');
  p.home += '<a href="?progetto=c-base#m42">x</a><a href="#boh">y</a>';
  p.missions[1].stars.push(p.missions[0].stars[0]);
  const err = validate(catalog, { ...files, 'c-moduli/project.json': p });
  expect(err).toEqual(expect.arrayContaining([
    expect.stringMatching(/rimanda alla missione «m99»/),
    expect.stringMatching(/uses rimanda a «nessuno»/),
    expect.stringMatching(/c-base#m42/),
    expect.stringMatching(/#boh/),
    expect.stringMatching(/stella doppio/),
  ]));
  expect(validate({ areas: [] }, files)[0]).toMatch(/catalog\.json/);
});
