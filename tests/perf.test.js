'use strict';
/* Régression performances : ordre lecture-puis-écriture du layout, déduplication des préchargements
   du carrousel, préservation du <canvas class="d3"> lors des mises à jour sur place, et garde visibilitychange. */
const test = require('node:test'), ok = require('node:assert/strict'), fs = require('fs'), path = require('path'), vm = require('vm');
const R = path.join(__dirname, '..');
const lire = (f) => fs.readFileSync(path.join(R, f), 'utf8');
const appSrc = lire('app.js'), edSrc = lire('editeur.js'), defSrc = lire('defile.js'), pasSrc = lire('passages.js');

function extraireBloc(src, debut, fin) {
  const a = src.indexOf(debut); ok.ok(a >= 0, `bloc introuvable : ${debut}`);
  const b = src.indexOf(fin, a); ok.ok(b > a, `fin introuvable : ${fin}`);
  return src.slice(a, b);
}

test('caler() et Defile : toutes les lectures de layout précèdent les écritures, --v/--w suivent DPR et _pad évite le reset', () => {
  const log = [];
  const makeStyle = (tag) => {
    const props = {};
    return {
      _w: '', _h: '', _p: '',
      get width() { return this._w; },
      set width(v) { log.push(`W:${tag}.width`); this._w = v; },
      get height() { return this._h; },
      set height(v) { log.push(`W:${tag}.height`); this._h = v; },
      get padding() { return this._p; },
      set padding(v) { log.push(`W:${tag}.padding=${v}`); this._p = v; },
      setProperty(k, v) { log.push(`W:${tag}.setProperty(${k})`); props[k] = v; },
      getPropertyValue(k) { return props[k] || ''; }
    };
  };
  const rootStyle = makeStyle('root');
  const oClasses = new Set();
  const o = { classList: { contains: (c) => oClasses.has(c), add: (c) => { log.push(`W:o.add(${c})`); oClasses.add(c); }, remove: (c) => { log.push(`W:o.remove(${c})`); oClasses.delete(c); } } };
  const btn = { getBoundingClientRect() { log.push('R:rect'); return { bottom: 900 }; } };
  const nav = { get offsetHeight() { log.push('R:offsetHeight'); return 70; } };
  const psParent = { get clientWidth() { log.push('R:ps.clientWidth'); return 240; }, get clientHeight() { log.push('R:ps.clientHeight'); return 240; } };
  const ps = { parentNode: psParent, style: makeStyle('ps'), closest: () => null };
  const an = { get clientWidth() { log.push('R:an.clientWidth'); return 158; }, get clientHeight() { log.push('R:an.clientHeight'); return 158; }, style: makeStyle('an'), closest: () => null };
  const df = { dataset: { t: 'max' }, get clientWidth() { log.push('R:df.clientWidth'); return 220; }, get clientHeight() { log.push('R:df.clientHeight'); return 220; }, style: makeStyle('df'), closest: () => null };

  let gcsCalls = 0;
  const ctx = {
    devicePixelRatio: 2,
    scrollY: 0,
    innerHeight: 800,
    calme: false,
    AN: [an],
    PS: [ps],
    bouger: () => {},
    defiler: () => {},
    getComputedStyle() { gcsCalls++; log.push('R:getComputedStyle'); return { paddingTop: '4px', paddingRight: '4px', paddingBottom: '4px', paddingLeft: '4px' }; },
    document: {
      documentElement: { style: rootStyle },
      querySelector(q) {
        if (q === '#app .pro1 .df-l') return o;
        if (q === '#app .pro1 .gros') return btn;
        if (q === '#app .acc nav') return nav;
        return null;
      },
      querySelectorAll(q) {
        if (q === '.sema img') return [];
        if (q.includes('.an[data-x]')) return [an];
        if (q === '.defile') return [df];
        return [];
      },
      addEventListener() {}
    },
    window: { addEventListener() {} },
    addEventListener() {},
    matchMedia: () => ({ matches: false, addEventListener() {} }),
    clearTimeout() {}, setTimeout() {},
    Defile: null
  };
  vm.createContext(ctx);
  vm.runInContext(defSrc + '; this.Defile = Defile;', ctx);
  const blocCaler = extraireBloc(appSrc, 'const actifs = ', "window.addEventListener('resize', caler);");
  vm.runInContext(blocCaler + '; this.caler = caler;', ctx);

  // Premier passage (DPR = 2) : --v/--w écrits avant les lectures, puis toutes les lectures avant toutes les écritures
  ctx.caler();
  const firstRead = log.findIndex((e) => e.startsWith('R:'));
  const lastRead = log.map((e) => e.startsWith('R:')).lastIndexOf(true);
  const writesBetweenReads = log.slice(firstRead, lastRead + 1).filter((e) => e.startsWith('W:'));
  ok.deepEqual(writesBetweenReads, [], `écritures intercalées pendant la phase de lecture : ${writesBetweenReads}`);
  ok.equal(gcsCalls, 1);
  ok.ok(log.some((e) => e === 'W:root.setProperty(--v)'), '--v posé au premier passage');
  ok.ok(an._pad, 'marges de base mises en cache sur e._pad');

  // Second passage au même DPR : --v/--w ne sont plus réécrits, getComputedStyle n'est plus appelé, pas de padding=""
  log.length = 0;
  oClasses.clear();
  ctx.caler();
  ok.ok(!log.some((e) => e.startsWith('W:root.setProperty')), '--v/--w ignorés quand DPR ne change pas');
  ok.equal(gcsCalls, 1, 'getComputedStyle non rappelé grâce au cache e._pad');
  ok.ok(!log.some((e) => e === 'W:an.padding='), 'style.padding jamais réinitialisé à vide');
  const r1 = log.findIndex((e) => e.startsWith('R:')), r2 = log.map((e) => e.startsWith('R:')).lastIndexOf(true);
  ok.deepEqual(log.slice(r1, r2 + 1).filter((e) => e.startsWith('W:')), [], 'aucune écriture intercalée au second passage');
});

test('Defile.poser() déduplique new Image() et ne réécrit pas innerHTML quand le bon élément est affiché', () => {
  const srcs = [];
  let innerWrites = 0;
  const imgNode = { getAttribute: (a) => a === 'src' ? 'img/dc_h.webp' : null };
  const makeEl = () => ({
    dataset: { t: '110', ex: JSON.stringify([{ img: 'img/dc_h.webp', rang: 0 }, { img: 'img/sq_h.webp', rang: 1 }]) },
    children: [{}],
    style: { setProperty() {}, getPropertyValue: () => '' },
    closest: (q) => q === '.df-enc' ? { querySelector: () => null } : null,
    querySelector: (q) => q === '.df-f > img' ? imgNode : null,
    set innerHTML(_) { innerWrites++; }
  });
  const el = makeEl();
  const ctx = {
    devicePixelRatio: 1,
    document: {
      hidden: false,
      querySelectorAll: (q) => q.includes('.defile') ? [el] : [],
      addEventListener() {}
    },
    addEventListener() {},
    matchMedia: () => ({ matches: false, addEventListener() {} }),
    clearTimeout() {}, setTimeout() { return 1; },
    Image: function () { return { set src(v) { srcs.push(v); } }; }
  };
  vm.createContext(ctx);
  vm.runInContext(defSrc + '; this.Defile = Defile;', ctx);

  ctx.Defile.poser(true);
  ctx.Defile.poser(true);
  ctx.Defile.poser(true);
  ok.deepEqual(srcs, ['img/dc_h.webp', 'img/sq_h.webp'], 'chaque image préchargée une seule fois par session');
  ok.equal(innerWrites, 0, 'innerHTML non réécrit quand rang(e) est déjà affiché');
});

test('mises à jour sur place (majPlaceE, majRest, majSet, majReg) préservent <canvas class="d3"> sans rappeler dessiner()', () => {
  const canvas = { tagName: 'CANVAS', className: 'd3' };
  let dessinerCalls = 0;

  // 1. majPlaceE : seul ce qui suit .vis est remplacé, .vis et son canvas restent intacts
  const sibling = { removed: false, remove() { this.removed = true; vis.nextSibling = null; } };
  const vis = { canvas, nextSibling: sibling, inserted: '', insertAdjacentHTML(pos, html) { ok.equal(pos, 'afterend'); this.inserted = html; } };
  const fnPlaceE = extraireBloc(edSrc, 'function majPlaceE()', '/* choix d\'un exercice');
  const ctxE = {
    V: { p: 'placeE' },
    $: (q) => q === '#app .edit .vis' ? vis : null,
    garderFocus: (fn) => fn(),
    corpsPlaceE: () => '<div class="opt">maj</div>',
    placeE: () => ({ id: 'dc' }),
    dessiner: () => { dessinerCalls++; }
  };
  vm.createContext(ctxE);
  vm.runInContext(fnPlaceE + '; majPlaceE();', ctxE);
  ok.equal(dessinerCalls, 0);
  ok.equal(sibling.removed, true);
  ok.equal(vis.canvas, canvas, 'canvas.d3 intact dans pPlaceE');
  ok.match(vis.inserted, /maj/);

  // 2. majRest : seule la section .faite/.corr est remplacée, .panneau.suite et son canvas restent intacts
  const restBloc = { outerHTML: '' };
  const fnRest = extraireBloc(appSrc, 'function majRest()', 'function pPlan()');
  const ctxR = {
    V: { p: 'rest' },
    W: () => ({ rest: { ref: { s: 0, x: 0, i: 0 } } }),
    $: (q) => q === '#app .repos .corr, #app .repos .faite' ? restBloc : null,
    garderFocus: (fn) => fn(),
    blocRest: () => '<section class="corr">ok</section>',
    dessiner: () => { dessinerCalls++; }
  };
  vm.createContext(ctxR);
  vm.runInContext(fnRest + '; majRest();', ctxR);
  ok.equal(dessinerCalls, 0);
  ok.equal(restBloc.outerHTML, '<section class="corr">ok</section>');

  // 3. majSet : .rangs et .panneau.fixe sont mis à jour sur place sans toucher .vis
  const rg = { outerHTML: '' }, fx = { outerHTML: '' }, bm = { disabled: false };
  const scr = {
    dataset: { s: '0', ex: 'dc', g: '', m: 'set' },
    querySelector: (q) => q === '.rangs' ? rg : q === '.panneau.fixe' ? fx : q === '.bas2 [data-a="moins"]' ? bm : null
  };
  const fnSet = extraireBloc(appSrc, 'function majSet()', 'function msgRepos(');
  let aideCalls = 0, battreCalls = 0;
  const ctxS = {
    V: { p: 'set' },
    W: () => ({ cur: { s: 0, x: 0, i: 0 }, fin: false, slots: [{ data: [[{ done: false }, { done: false }]] }] }),
    slotW: () => ({ alt: ['dc'] }),
    exId: () => 'dc',
    EX: { dc: { n: 'DC' } },
    echauffe: () => null,
    vueCote: () => '',
    $: (q) => q === '#app .scr.sol' ? scr : null,
    desarmer: () => {},
    garderFocus: (fn) => fn(),
    blocsSet: () => ({ rangs: '<div class="rangs">maj</div>', fixe: '<section class="panneau fixe">maj</section>', nb: 1 }),
    proposerAide3D: () => { aideCalls++; },
    battre: () => { battreCalls++; },
    dessiner: () => { dessinerCalls++; }
  };
  vm.createContext(ctxS);
  vm.runInContext(fnSet + '; majSet();', ctxS);
  ok.equal(dessinerCalls, 0);
  ok.equal(rg.outerHTML, '<div class="rangs">maj</div>');
  ok.equal(fx.outerHTML, '<section class="panneau fixe">maj</section>');
  ok.equal(bm.disabled, true);
  ok.equal(aideCalls, 1);
  ok.equal(battreCalls, 1);

  // 4. Garde visibilitychange et garde post-transition dans passages.js
  ok.match(appSrc, /sigVis\(\) !== SIG_VIS\) dessiner\(false\)/, 'visibilitychange vérifie sigVis()');
  ok.match(pasSrc, /if \(typeof animePret !== 'function' \|\| !animePret\(\)\) animer\(\);/, 'passages.js saute animer() si déjà prêt');
});
