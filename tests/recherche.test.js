'use strict';
/* node --test : recherche floue, cache versionné de l'éditeur et debounce de #qe. Aucune dépendance. */
const test = require('node:test'), ok = require('node:assert/strict'), fs = require('fs'), path = require('path'), vm = require('vm');
const R = path.join(__dirname, '..');
const lire = (f) => fs.readFileSync(path.join(R, f), 'utf8');

function chargerEditeur() {
  const listeners = { input: [], change: [] };
  const timers = new Map();
  let nextId = 1, leEl = { innerHTML: '' };
  const ctx = vm.createContext({
    localStorage: { getItem: () => '{"reg":{"langue":"fr"}}' },
    navigator: { languages: ['fr-FR'] },
    window: { addEventListener() {}, visualViewport: null },
    innerHeight: 844,
    setTimeout(fn, ms) { const id = nextId++; timers.set(id, { fn, ms }); return id; },
    clearTimeout(id) { timers.delete(id); },
    console, Date, Math, Object, Array, Set, Map, Int32Array, String, Number, RegExp, JSON, parseInt, isNaN, NaN,
  });
  ctx.document = {
    documentElement: {},
    activeElement: null,
    addEventListener(type, fn) { if (listeners[type]) listeners[type].push(fn); },
    querySelector(sel) { return sel === '#le' ? leEl : null; },
  };
  ctx.$ = (sel) => ctx.document.querySelector(sel);
  ctx.Glisser = { ico: '', brancher() {} };
  ctx.PROF = {};
  ctx.V = { p: 'choix', q: '', g: '', nb: 0, id: 'p1', s: 's1' };
  ctx.S = { hist: [], exos: {}, progs: [{ id: 'p1', n: 'Test', seances: [{ id: 's1', n: 'S1', j: 0, places: [] }] }], prog: 'p1', reg: { langue: 'fr' } };
  ctx.img = () => '';
  ctx.garder = () => {};
  ctx.dessiner = () => {};
  for (const f of ['data.js', 'corps.js', 'catalogue.js', 'langues/en.js', 'langues/pl.js', 'langue.js', 'programmes.js', 'logic.js', 'import.js', 'mots-cles.js', 'recherche.js', 'editeur.js']) {
    vm.runInContext(lire(f), ctx, { filename: f });
  }
  return {
    ctx,
    listeners,
    timers,
    get le() { return leEl; },
    set le(v) { leEl = v; },
    flushTimers() { for (const [id, t] of [...timers.entries()]) { timers.delete(id); t.fn(); } },
  };
}

test('recherche : résultats exacts, préfixes, accents, mots composés et fautes de frappe', () => {
  const { ctx } = chargerEditeur();
  const chercher = (q) => JSON.parse(vm.runInContext(`JSON.stringify(trouver(${JSON.stringify(q)}))`, ctx));

  // Exact
  const squat = chercher('squat');
  ok.equal(squat.proche, false);
  ok.equal(squat.ids[0], 'squat');

  // Prefix
  const dev = chercher('develop');
  ok.equal(dev.proche, false);
  ok.ok(dev.ids.includes('couche'));

  // Accented distinction: « épaulé » vs « épaule »
  const epauleAccent = chercher('épaulé');
  const epauleSans = chercher('épaule');
  ok.equal(epauleAccent.proche, false);
  ok.equal(epauleSans.proche, false);
  ok.notEqual(epauleAccent.ids[0], epauleSans.ids[0]);

  // Compound word (split and joined)
  const pullSplit = chercher('pull up');
  const pullJoined = chercher('pullup');
  ok.equal(pullSplit.proche, false);
  ok.equal(pullJoined.proche, false);
  ok.equal(pullSplit.ids[0], 'tractions');
  ok.equal(pullJoined.ids[0], 'tractions');

  // Single-word typo (length > 6, max=2, prefix matching)
  const typo1 = chercher('devlope');
  ok.equal(typo1.proche, false);
  ok.ok(typo1.ids.includes('couche'));

  // Multi-word fuzzy fallback (proche = true)
  const fallback = chercher('squat bulgrae zz');
  ok.equal(fallback.proche, true);
  ok.ok(fallback.ids.length > 0 && fallback.ids.length <= 20);
  ok.ok(fallback.ids.includes('bulgares'));

  // Unmatched query
  const rien = chercher('zzzzzzzz');
  ok.deepEqual(rien, { ids: [], proche: false });
});

test('trouver : invalidation versionnée après installerExos() et mutations de S.hist', () => {
  const { ctx } = chargerEditeur();

  // Warm cache before custom exercise exists
  ok.equal(vm.runInContext('trouver("Zzyx perso unique").ids.length', ctx), 0);

  // Add custom exercise via S.exos + installerExos() -> index must rebuild
  ctx.S.exos.xtest1 = { n: 'Zzyx perso unique', c: 'machine', mu: 'pec' };
  vm.runInContext('installerExos()', ctx);
  const rPerso = vm.runInContext('trouver("Zzyx perso unique")', ctx);
  ok.equal(rPerso.proche, false);
  ok.equal(rPerso.ids[0], 'xtest1');

  // Rename custom exercise + installerExos() -> index must rebuild again
  ctx.S.exos.xtest1.n = 'Qqxw renomme unique';
  vm.runInContext('installerExos()', ctx);
  ok.equal(vm.runInContext('trouver("Zzyx perso unique").ids.length', ctx), 0);
  ok.equal(vm.runInContext('trouver("Qqxw renomme unique").ids[0]', ctx), 'xtest1');

  // S.hist boost invalidation via invaliderHist() (in-place push / splice)
  const avant = vm.runInContext('trouver("curl")', ctx).ids;
  const cible = avant[3];
  ok.ok(cible);
  ctx.S.hist.push({ sid: 's1', t: Date.now(), ex: [{ id: cible, s: [{ kg: 20, reps: 10 }] }] });
  vm.runInContext('invaliderHist()', ctx);
  const apresPush = vm.runInContext('trouver("curl")', ctx).ids;
  ok.ok(apresPush.indexOf(cible) < avant.indexOf(cible), 'un exercice pratiqué doit monter dans les résultats');

  // In-place splice + invaliderHist()
  ctx.S.hist.splice(0, 1);
  vm.runInContext('invaliderHist()', ctx);
  const apresSplice = vm.runInContext('trouver("curl")', ctx).ids;
  ok.deepEqual(apresSplice, avant);

  // Direct S.hist replacement fallback (without calling invaliderHist)
  ctx.S.hist = [{ sid: 's1', t: Date.now(), ex: [{ id: cible, s: [{ kg: 20, reps: 10 }] }] }];
  const apresRemplace = vm.runInContext('trouver("curl")', ctx).ids;
  ok.ok(apresRemplace.indexOf(cible) < avant.indexOf(cible), 'le remplacement direct de S.hist doit invalider le cache');
});

test('#qe : debounce 100 ms, rendu immédiat si vide, annulation sur #ge, suite() et sortie d’écran', () => {
  const env = chargerEditeur();
  const fireInput = (val) => env.listeners.input.forEach((fn) => fn({ target: { id: 'qe', value: val } }));
  const fireChangeGe = (val) => env.listeners.change.forEach((fn) => fn({ target: { id: 'ge', value: val, dataset: {} } }));

  // Typing non-empty query schedules 100 ms debounce and does not render immediately
  env.le.innerHTML = 'INITIAL';
  env.ctx.V.nb = 120;
  fireInput('squat');
  ok.equal(env.ctx.V.q, 'squat');
  ok.equal(env.ctx.V.nb, 0);
  ok.equal(env.le.innerHTML, 'INITIAL');
  ok.equal(env.timers.size, 1);
  ok.equal([...env.timers.values()][0].ms, 100);

  // Second keystroke replaces pending timer
  fireInput('squat bulgare');
  ok.equal(env.timers.size, 1);
  ok.equal(env.le.innerHTML, 'INITIAL');

  // Firing timer updates #le
  env.flushTimers();
  ok.equal(env.timers.size, 0);
  ok.match(env.le.innerHTML, /Fentes bulgares/);

  // Clearing input renders immediately without scheduling timer
  env.le.innerHTML = 'STALE';
  fireInput('   ');
  ok.equal(env.timers.size, 0);
  ok.notEqual(env.le.innerHTML, 'STALE');

  // Changing #ge cancels pending #qe timer and renders immediately
  fireInput('devlope');
  ok.equal(env.timers.size, 1);
  fireChangeGe('0');
  ok.equal(env.timers.size, 0);
  ok.equal(env.ctx.V.g, '0');

  // Calling suite() cancels pending #qe timer
  fireInput('squat');
  ok.equal(env.timers.size, 1);
  vm.runInContext('ACTIONS_E.suite()', env.ctx);
  ok.equal(env.timers.size, 0);

  // Navigating away (#le removed from DOM) does not throw when pending timer fires
  fireInput('curl');
  ok.equal(env.timers.size, 1);
  env.le = null;
  ok.doesNotThrow(() => env.flushTimers());
});
