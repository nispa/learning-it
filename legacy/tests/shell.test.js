const { test } = require('node:test');
const assert = require('node:assert/strict');
const LI = require('./load.js').load();
const F = s => ({ t: 'f', s }), D = c => ({ t: 'd', c: c || {} });
const mk = () => LI.shell({ home: ['home', 'u'], writable: [['tmp']], root: D({
  home: D({ u: D({ 'a.txt': F('ciao\n'), lab: D({ '0_intro': D({ 'h.c': F('int main(void){}\n') }) }) }) }),
  tmp: D(), usr: D({ bin: D({ ls: { t: 'f', s: '', bin: 1 } }) }) }) });
const text = r => r.lines.slice(1).map(l => l.html).join('\n');

test('pwd e prompt partono da casa', () => {
  const sh = mk();
  assert.equal(text(sh.run('pwd')), '/home/u');
  assert.equal(sh.prompt(), '~ $');
});
test('cd: relativo, più livelli, .., da solo, assoluto', () => {
  const sh = mk();
  assert.ok(sh.run('cd lab/0_intro').ev.ok); assert.equal(sh.cwd(), '/home/u/lab/0_intro');
  assert.equal(sh.prompt(), '~/lab/0_intro $');
  sh.run('cd ..'); assert.equal(sh.cwd(), '/home/u/lab');
  const r = sh.run('cd'); assert.equal(sh.cwd(), '/home/u'); assert.equal(r.ev.from, '/home/u/lab');
  sh.run('cd /usr/bin'); assert.equal(sh.prompt(), '/usr/bin $');
});
test('cd: errori spiegati', () => {
  const sh = mk();
  assert.match(sh.run('cd nulla').note, /non c'è nessuna cartella/);
  assert.match(sh.run('cd a.txt').note, /è un <b>file<\/b>/);
  assert.match(sh.run('cd..').note, /spazio/);
  assert.match(sh.run('CD lab').note, /minuscolo/);
  assert.match(sh.run('dir').note, /Windows/);
  assert.equal(sh.cwd(), '/home/u');
});
test('ls: elenco ordinato, cartelle evidenziate, ls -l', () => {
  const sh = mk();
  assert.equal(text(sh.run('ls')), 'a.txt   <span class="dir">lab</span>');
  assert.match(text(sh.run('ls -l')), /^total 8\n-rw-r--r-- 1 vagrant vagrant     5 /);
  assert.match(sh.run('ls nulla').lines[1].html, /No such file/);
});
test('cat: file, cartella, programma', () => {
  const sh = mk();
  assert.equal(text(sh.run('cat a.txt')), 'ciao');
  assert.match(sh.run('cat lab').note, /è una <b>cartella<\/b>/);
  assert.match(sh.run('cat /usr/bin/ls').note, /programma/);
});
test('mkdir, touch, cp, mv, rm, rmdir', () => {
  const sh = mk();
  assert.ok(sh.run('mkdir es').ev.ok); assert.ok(sh.isDir('es'));
  assert.match(sh.run('mkdir es').note, /Esiste già/);
  sh.run('cd es'); sh.run('touch p.c'); assert.ok(sh.exists('p.c'));
  sh.run('cp ~/a.txt .'); assert.ok(sh.exists('a.txt')); assert.ok(sh.exists('~/a.txt'));
  const m = sh.run('mv p.c v.c'); assert.equal(m.ev.src, '/home/u/es/p.c'); assert.equal(m.ev.dst, '/home/u/es/v.c');
  assert.ok(!sh.exists('p.c'));
  sh.run('rm v.c'); assert.ok(!sh.exists('v.c'));
  sh.run('cd ..');
  assert.match(sh.run('rmdir es').note, /vuote/);
  sh.run('rm es/a.txt'); assert.ok(sh.run('rmdir es').ev.ok); assert.ok(!sh.exists('es'));
});
test('fuori da casa non si scrive (tranne /tmp)', () => {
  const sh = mk();
  assert.match(sh.run('rm /usr/bin/ls').note, /permesso/);
  assert.match(sh.run('mkdir /usr/x').note, /permesso/);
  assert.ok(sh.run('touch /tmp/x').ev.ok);
  assert.match(sh.run('rmdir ~').note, /non si può cancellare/);
});
test('Tab completa nomi e comandi', () => {
  const sh = mk();
  assert.equal(sh.tab('cd la').value, 'cd lab/');
  assert.equal(sh.tab('cd lab/0').value, 'cd lab/0_intro/');
  assert.equal(sh.tab('mkd').value, 'mkdir ');
  assert.equal(sh.tab('c').lines.length, 1); // più scelte: le mostra
});
