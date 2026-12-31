'use strict';
/* node --test : recherche d'exercices (classement, fautes, accents, performances) et cache/debounce du sélecteur dans editeur.js. */
const test = require('node:test'), ok = require('node:assert/strict'), fs = require('fs'), path = require('path'), vm = require('vm');
const R = path.join(__dirname, '..');

global.localStorage = { getItem: () => '{"reg":{"langue":"fr"}}' };
Object.assign(global, require('../data.js'), require('../corps.js'));
Object.assign(global, require('../catalogue.js'));
require('../langues/en.js');
require('../langues/pl.js');
Object.assign(global, require('../langue.js'));
const { MOTS, CLES } = require('../mots-cles.js');
global.MOTS_CLES = MOTS;
global.CLES_EXOS = CLES;
const { chercheur, plier } = require('../recherche.js');

const fiches = () => Object.entries(EX).map(([id, e]) => ({ id, n: e.n, en: e.en, m: [e.m, e.o].filter(Boolean), r: [e.r, e.fr].filter(Boolean) }));

test('recherche : correspondances exactes, préfixes, composés et grands mouvements de base', () => {
  const rech = chercheur(fiches());
  ok.deepEqual(rech(''), { ids: [], proche: false });
  ok.deepEqual(rech('   '), { ids: [], proche: false });

  const sq = rech('squat');
  ok.equal(sq.proche, false);
  ok.equal(sq.ids[0], 'squat');

  const dc = rech('developpe couche');
  ok.equal(dc.proche, false);
  ok.equal(dc.ids[0], 'couche');

  const dl = rech('deadlift');
  ok.equal(dl.proche, false);
  ok.equal(dl.ids[0], 'deadlift');

  const pref = rech('sq');
  ok.equal(pref.proche, false);
  ok.ok(pref.ids.includes('squat'));

  const s1 = rech('s');
  ok.equal(s1.proche, false);
  ok.ok(s1.ids.length > 500);

  const lsit = rech('l-sit');
  ok.equal(lsit.proche, false);
  ok.equal(lsit.ids[0], 'lsit');

  const pu = rech('pushups');
  ok.equal(pu.proche, false);
  ok.equal(pu.ids[0], 'pompe');
});

test('recherche : fautes de frappe (flou), accents et repli « proche »', () => {
  const rech = chercheur(fiches());

  const typo1 = rech('sqaut');
  ok.equal(typo1.proche, false);
  ok.ok(typo1.ids.slice(0, 10).includes('squat'));

  const typo2 = rech('devlope');
  ok.equal(typo2.proche, false);
  ok.ok(typo2.ids.length > 0);

  const ep = rech('épaulé');
  const ep2 = rech('épaule');
  ok.equal(ep.proche, false);
  ok.equal(ep2.proche, false);
  ok.notEqual(ep.ids[0], ep2.ids[0]);

  const aucun = rech('zzzzz');
  ok.deepEqual(aucun, { ids: [], proche: false });

  const aucun2 = rech('zzzzz yyyyy');
  ok.deepEqual(aucun2, { ids: [], proche: false });

  const partiel = rech('squat zzzzz');
  ok.equal(partiel.proche, true);
  ok.ok(partiel.ids.length > 0 && partiel.ids.length <= 20);
  ok.ok(partiel.ids.includes('squat'));
});

test('recherche : filtre garde, bonus plus, et règle tirage / rowing', () => {
  const rech = chercheur(fiches());

  const pecOnly = rech('developpe', { garde: (id) => EX[id].f.includes('pec') });
  ok.ok(pecOnly.ids.length > 0);
  ok.ok(pecOnly.ids.every((id) => EX[id].f.includes('pec')));

  const sansPlus = rech('squat');
  const avecPlus = rech('squat', { plus: (id) => id === 'goblet' ? 50 : 0 });
  ok.equal(avecPlus.ids[0], 'goblet');
  ok.notEqual(sansPlus.ids[0], 'goblet');

  const td = rech('tirage dos');
  ok.equal(td.proche, false);
  ok.ok(td.ids.length > 0);
  const th = rech('tirage haltere');
  ok.equal(th.proche, false);
  ok.ok(th.ids.length > 0);
});

test('recherche : latence par frappe largement sous 100 ms', () => {
  const rech = chercheur(fiches());
  for (const q of ['s', 'sq', 'squat', 'sqaut', 'developpe couche', 'zzzzz yyyyy']) {
    const t0 = performance.now();
    rech(q);
    const dt = performance.now() - t0;
    ok.ok(dt < 100, `Requête "${q}" trop lente : ${dt.toFixed(2)} ms`);
  }
});

test('editeur : debounce #qe, flush sur effacement/Entrée, annulation sur #ge et navigation, invalidation des caches', () => {
  const listeners = {};
  const le = { innerHTML: '' };
  const timers = new Map();
  let nextTimer = 1, idleCb = null;
  let chercheurCalls = 0;

  const exCopy = {};
  for (const [k, v] of Object.entries(EX)) exCopy[k] = { ...v };
  const travailCopy = {};
  for (const [k, v] of Object.entries(TRAVAIL)) travailCopy[k] = { ...v };

  const ctx = {
    Math, Object, Array, Set, Map, String, Number, JSON, Date, RegExp, Error, parseInt, isNaN,
    Float64Array, Uint16Array, Uint32Array, Int32Array,
    EX: exCopy, TRAVAIL: travailCopy, MUSCLES, LANGUE: 'fr', DP: ' : ',
    L: global.L, plur: global.plur, JOURS: global.JOURS_TOUS.fr,
    LIM: { seances: 7, places: 15, series: 20 },
    BORNES: { reps: 999, s: 7200, m: 99999, cal: 9999 },
    KG0: { elastique: 5, hauteur: 150 },
    ALLURE: [90, 1800],
    MODES: { class: ['Classique'] },
    PLUS: [],
    PROGRAMME: { id: 'p1' },
    PROF: {},
    ACTIONS_I: {},
    pImport: () => '', pApercu: () => '',
    Glisser: { ico: '', brancher: () => {} },
    ico: { ret: '', sui: '' },
    img: () => '', anim: () => '',
    propre: (s) => String(s || ''),
    neufId: (p) => p + '1',
    uniteDe: () => 'reps',
    cibles: () => ['reps'],
    memeCompte: () => true,
    plageDe: () => [8, 12],
    objectifDefaut: () => [8, 12],
    resume: () => '', texteRepos: () => '', precisTxt: () => [],
    enKm: () => false, fmtKg: (v) => String(v), mmss: (v) => String(v),
    valTxt: () => '', sansKg: () => false, monte: () => false, jambe: () => false, unCoteTxt: () => '',
    niveauTxt: () => '', lireDuree: () => 0,
    installerProgrammes: () => null, copierProgramme: (o) => o, compiler: () => [1],
    garder: () => {}, dessiner: () => {}, ouvrir: () => {}, fermer: () => {},
    cibleI: () => ({ nom: '', id: '' }), uniteI: () => 'reps', ficheDe: () => ({}),
    placerI: () => {}, retourI: () => {}, Pont: { horsLigne: () => {} },
    plier,
    chercheur: (...args) => { chercheurCalls++; return chercheur(...args); },
    S: { progs: [{ id: 'p1', n: 'P1', seances: [{ id: 's1', n: 'S1', j: 0, places: [] }] }], prog: 'p1', exos: {}, hist: [] },
    V: { p: 'choix', id: 'p1', s: 's1', sel: [], q: '', g: '' },
    $: (sel) => sel === '#le' ? le : null,
    innerHeight: 800,
    document: {
      activeElement: null,
      addEventListener: (ev, fn) => { (listeners[ev] ||= []).push(fn); },
    },
    window: { addEventListener: () => {}, visualViewport: null },
    setTimeout: (fn, ms) => { const id = nextTimer++; timers.set(id, { fn, ms }); return id; },
    clearTimeout: (id) => { timers.delete(id); },
    requestIdleCallback: (fn) => { idleCb = fn; return 999; },
  };

  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(R, 'editeur.js'), 'utf8'), ctx);

  // 1. pChoix() pre-warms CHERCHE via requestIdleCallback
  ctx.pChoix();
  ok.equal(chercheurCalls, 0);
  ok.equal(typeof idleCb, 'function');
  idleCb();
  ok.equal(chercheurCalls, 1);

  // 2. Typing into #qe debounces by 100ms
  le.innerHTML = 'OLD';
  for (const fn of listeners.input) fn({ target: { id: 'qe', value: 'squat' } });
  ok.equal(le.innerHTML, 'OLD');
  ok.equal(timers.size, 1);
  const [tid, entry] = [...timers.entries()][0];
  ok.equal(entry.ms, 100);
  timers.delete(tid);
  entry.fn();
  ok.match(le.innerHTML, /squat/i);

  // 3. Clearing #qe flushes immediately without waiting for timer
  for (const fn of listeners.input) fn({ target: { id: 'qe', value: 'squat' } });
  ok.equal(timers.size, 1);
  le.innerHTML = 'BEFORE_CLEAR';
  for (const fn of listeners.input) fn({ target: { id: 'qe', value: '' } });
  ok.equal(timers.size, 0);
  ok.notEqual(le.innerHTML, 'BEFORE_CLEAR');

  // 4. Pressing Enter within 100ms debounce window flushes immediately
  le.innerHTML = 'BEFORE_ENTER';
  for (const fn of listeners.input) fn({ target: { id: 'qe', value: 'deadlift' } });
  ok.equal(timers.size, 1);
  let blurred = false, prevented = false;
  for (const fn of listeners.keydown) fn({
    key: 'Enter',
    target: { id: 'qe', matches: () => true, blur: () => { blurred = true; } },
    preventDefault: () => { prevented = true; },
  });
  ok.equal(timers.size, 0);
  ok.equal(blurred, true);
  ok.equal(prevented, true);
  ok.match(le.innerHTML, /deadlift/i);

  // 5. Changing #ge within 100ms debounce window cancels timer and updates immediately
  le.innerHTML = 'BEFORE_GE';
  for (const fn of listeners.input) fn({ target: { id: 'qe', value: 'developpe' } });
  ok.equal(timers.size, 1);
  for (const fn of listeners.change) fn({ target: { id: 'ge', value: '0', dataset: {} } });
  ok.equal(timers.size, 0);
  ok.notEqual(le.innerHTML, 'BEFORE_GE');

  // 6. Navigating away cancels pending timer and never overwrites #le
  le.innerHTML = 'STABLE';
  for (const fn of listeners.input) fn({ target: { id: 'qe', value: 'curl' } });
  ok.equal(timers.size, 1);
  vm.runInContext('ACTIONS_E.remonter()', ctx);
  ok.equal(timers.size, 0);
  ok.equal(le.innerHTML, 'STABLE');

  // 7. installerExos() invalidates CHERCHE and ORDRE
  ctx.V = { p: 'choix', id: 'p1', s: 's1', sel: [], q: '', g: '' };
  ctx.S.exos.xperso1 = { n: 'Mon exo test', c: 'haltere', mu: 'pec' };
  ctx.installerExos();
  const rPerso = ctx.trouver('Mon exo test', () => true);
  ok.equal(chercheurCalls, 2);
  ok.equal(rPerso.ids[0], 'xperso1');
  const htmlVide = ctx.resultats();
  ok.match(htmlVide, /Mon exo test/);

  // 8. Switching LANGUE invalidates CHERCHE and ORDRE
  ctx.LANGUE = 'en';
  ctx.trouver('squat', () => true);
  ok.equal(chercheurCalls, 3);

  // 9. S.hist mutations (push, splice, replace) invalidate FAITS cache
  ctx.S.hist.push({ ex: [{ id: 'goblet' }] });
  const faits1 = ctx.getFaits();
  ok.equal(faits1.has('goblet'), true);
  ok.equal(ctx.getFaits(), faits1); // cached when unchanged

  ctx.S.hist.splice(0, 1); // session deletion
  const faits2 = ctx.getFaits();
  ok.equal(faits2.has('goblet'), false);

  ctx.S.hist = [{ ex: [{ id: 'bulgares' }] }]; // backup restore
  const faits3 = ctx.getFaits();
  ok.equal(faits3.has('bulgares'), true);
});
