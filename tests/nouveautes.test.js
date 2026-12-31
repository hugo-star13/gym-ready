/* nouveautés : à jour avec la version, le CHANGELOG et la dernière version vue */
const { test } = require('node:test'),
  ok = require('node:assert/strict'),
  fs = require('fs'),
  path = require('path');
global.localStorage = { getItem: () => '{"reg":{"langue":"fr"}}' };
Object.assign(global, require('../data.js'), require('../corps.js'));
Object.assign(global, require('../catalogue.js'));
require('../langues/en.js');
require('../langues/pl.js');
Object.assign(global, require('../langue.js'));
const lire = (f) => fs.readFileSync(path.join(__dirname, '..', f), 'utf8'),
  { NOUVEAUTES, plusRecente, nouveautesDepuis } = require('../nouveautes.js');
test('la version de l’app a ses nouveautés, dans l’app et dans CHANGELOG.md', () => {
  ok.equal(NOUVEAUTES[0].v, /VERSION = '([\d.]+)'/.exec(lire('app.js'))[1]);
  const c = lire('CHANGELOG.md')
    .split(/^## /m)
    .slice(1)
    .map((b) => ({
      v: b.split('\n')[0].trim(),
      l: [...b.matchAll(/^- (.+)$/gm)].map((m) => m[1])
    }));
  ok.deepEqual(c, NOUVEAUTES);
  for (let i = 1; i < NOUVEAUTES.length; i++)
    ok.ok(plusRecente(NOUVEAUTES[i - 1].v, NOUVEAUTES[i].v));
});
test('ce qui est annoncé : tout depuis la dernière version vue, rien à l’installation', () => {
  const l = ['0.2', '0.1.10', '0.1.9', '0.1'].map((v) => ({ v, l: [] })),
    d = (vu) => nouveautesDepuis(vu, l).map((n) => n.v);
  ok.deepEqual(d(''), []);
  ok.deepEqual(d('0.1'), ['0.2', '0.1.10', '0.1.9']);
  ok.deepEqual(d('0.1.9'), ['0.2', '0.1.10']);
  ok.deepEqual(d('0.2'), []);
});
