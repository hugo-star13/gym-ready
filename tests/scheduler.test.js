'use strict';
/* Tests de régression pour l'ordonnanceur rAF à la demande, la mise en pause derrière #modale,
   la garde de redessin du streak et l'absence de readPixels / setInterval permanent. */
const test = require('node:test'), ok = require('node:assert/strict'), fs = require('fs'), path = require('path'), vm = require('vm');
const R = path.join(__dirname, '..');
const lire = (f) => fs.readFileSync(path.join(R, f), 'utf8');
const { cleStreak, lignesVitesse } = require('../streak.js');

test('aucun setInterval permanent de 31 ms dans app.js et aucun readPixels / putImageData dans perso3d.js', () => {
  const app = lire('app.js');
  ok.ok(!/setInterval\s*\([^)]*defiler/.test(app), 'setInterval appelant defiler ne doit pas exister dans app.js');
  ok.ok(!/setInterval\s*\([^)]*,\s*31\s*\)/.test(app), 'setInterval de 31 ms ne doit pas être réintroduit dans app.js');

  const perso = lire('perso3d.js');
  ok.ok(!/\breadPixels\b/.test(perso), 'perso3d.js ne doit pas appeler gl.readPixels');
  ok.ok(!/\bputImageData\b/.test(perso), 'perso3d.js ne doit pas appeler ctx.putImageData');
  ok.ok(/\bdrawImage\b/.test(perso), 'perso3d.js doit copier la toile WebGL via ctx.drawImage');
  ok.ok(/\bclearRect\b/.test(perso), 'perso3d.js doit effacer la cible 2D via ctx.clearRect');
});

/* Extrait le bloc ordonnanceur + animer/bouger/defiler/en3D d'app.js dans un bac à sable léger. */
function creerHarnais({ calme = false } = {}) {
  const app = lire('app.js');
  const deb = app.indexOf('let AN = [];');
  const fin = app.indexOf('const ico = {');
  ok.ok(deb > 0 && fin > deb, 'bloc ordonnanceur introuvable dans app.js');
  const extrait = app.slice(deb, fin);

  let now = 1000, nextId = 1;
  const rafMap = new Map();
  let rafScheduledCount = 0, rafCancelledCount = 0;
  const directDraws = [], streakDraws = [];
  let pret3d = true, tourneSet = new Set(), wakeCb = null;

  const doc = {
    hidden: false,
    documentElement: {
      classList: { contains: () => false },
      style: { setProperty: () => {} },
    },
    fonts: null,
    _appAn: [], _appPs: [], _modAn: [], _modPs: [],
    querySelector(sel) {
      if (sel === '#modale') return {
        querySelectorAll(q) {
          if (q === '.an[data-x]') return doc._modAn;
          if (q === '.perso-s') return doc._modPs;
          return [];
        },
      };
      return null;
    },
    querySelectorAll(q) {
      if (q === '.an[data-x]') return [...doc._appAn, ...doc._modAn];
      if (q === '.perso-s') return [...doc._appPs, ...doc._modPs];
      return [];
    },
  };

  function ImageMock() { this.complete = true; this.naturalWidth = 550; }
  const ctx = {
    M: null,
    calme,
    S: { reg: { sexe: 'h' } },
    EX: { squat: { i: 14, b: 0 }, couche: { i: 14, b: 0 } },
    nbIm: () => 14,
    cadre: () => 0,
    place3D: (_id, t) => (t / 100) % 13,
    devicePixelRatio: 1,
    scrollY: 0,
    innerHeight: 844,
    document: doc,
    window: { addEventListener: () => {} },
    Image: ImageMock,
    getComputedStyle: () => ({ paddingLeft: '0', paddingRight: '0', paddingTop: '0', paddingBottom: '0' }),
    $: (q) => doc.querySelector(q),
    performance: { now: () => now },
    requestAnimationFrame(fn) {
      rafScheduledCount++;
      const id = nextId++;
      rafMap.set(id, fn);
      return id;
    },
    cancelAnimationFrame(id) {
      if (rafMap.delete(id)) rafCancelledCount++;
    },
    cleStreak,
    dessinerStreak(cv, _im, mv, niv, t, direct) {
      streakDraws.push({ cv, mv, niv, t });
      if (direct) direct(0, null);
    },
    Direct: {
      pret: () => pret3d,
      tourne: (c) => tourneSet.has(c),
      reveil: (f) => { wakeCb = f; },
      dessiner(c, id, sexe, x, n, vit) {
        directDraws.push({ c, id, sexe, x, n, vit });
        return pret3d;
      },
    },
  };
  vm.createContext(ctx);
  vm.runInContext(extrait + '\nthis.__api = { animer, defiler, bouger, reveiller, arreterBoucle, besoin, getRaf: () => raf, getAN: () => AN, getPS: () => PS };', ctx);

  const mkAn = (id) => {
    const cv = { getContext: () => ({ clearRect: () => {} }) };
    const classes = new Set();
    return {
      dataset: { x: id },
      firstElementChild: cv,
      style: {},
      clientWidth: 110, clientHeight: 110,
      classList: { contains: (k) => classes.has(k), toggle: (k, v) => (v ? classes.add(k) : classes.delete(k)) },
    };
  };
  const mkPs = (mv, n) => ({
    dataset: { mv, n: String(n) },
    style: {},
    parentNode: { clientWidth: 220, clientHeight: 220 },
    getContext: () => ({ clearRect: () => {} }),
  });
  const stepRaf = (dt) => {
    now += dt;
    const batch = [...rafMap.entries()];
    rafMap.clear();
    for (const [, fn] of batch) fn(now);
  };

  return {
    ctx, doc, api: ctx.__api, mkAn, mkPs, stepRaf,
    setNow: (v) => { now = v; },
    setPret3d: (v) => { pret3d = v; },
    setTourne: (c, v) => { if (v) tourneSet.add(c); else tourneSet.delete(c); },
    wake: (forcer) => wakeCb && wakeCb(forcer),
    get stats() { return { pending: rafMap.size, scheduled: rafScheduledCount, cancelled: rafCancelledCount, directDraws, streakDraws }; },
  };
}

test('ordonnanceur inactif quand AN et PS sont vides (écrans sans 3D)', () => {
  const h = creerHarnais();
  h.api.animer();
  ok.equal(h.api.getRaf(), 0);
  ok.equal(h.stats.pending, 0);
  ok.equal(h.stats.scheduled, 0);
  ok.equal(h.stats.directDraws.length, 0);
});

test('ordonnanceur cadencé à 31 ms, annulé sur écran vide et quand document.hidden passe à true', () => {
  const h = creerHarnais();
  const an = h.mkAn('squat');
  h.doc._appAn = [an];
  h.api.animer();
  ok.equal(h.stats.pending, 1);
  ok.equal(h.stats.directDraws.length, 1);

  /* 16 ms : sous la cadence de 31 ms, ne redessine pas */
  h.stepRaf(16);
  ok.equal(h.stats.directDraws.length, 1);
  ok.equal(h.stats.pending, 1);

  /* +16 ms (32 ms au total) : redessine */
  h.stepRaf(16);
  ok.equal(h.stats.directDraws.length, 2);

  /* Onglet masqué : arreterBoucle annule immédiatement le rAF */
  h.doc.hidden = true;
  h.api.arreterBoucle();
  ok.equal(h.api.getRaf(), 0);
  ok.equal(h.stats.pending, 0);
  ok.ok(h.stats.cancelled >= 1);

  /* Retour visible : reveiller relance le rAF */
  h.doc.hidden = false;
  h.api.reveiller();
  ok.equal(h.stats.pending, 1);

  /* Navigation vers écran sans 3D : annule immédiatement le rAF */
  h.doc._appAn = [];
  h.api.animer();
  ok.equal(h.api.getRaf(), 0);
  ok.equal(h.stats.pending, 0);
});

test('modale ouverte : met en pause le canvas #app derrière #modale et ne dessine que la modale', () => {
  const h = creerHarnais();
  const workoutAn = h.mkAn('squat');
  const modalAn = h.mkAn('couche');
  h.doc._appAn = [workoutAn];
  h.api.animer();
  h.stats.directDraws.length = 0;

  /* Ouvre la fiche technique par-dessus la séance */
  h.ctx.M = { html: 'technique' };
  h.doc._modAn = [modalAn];
  h.api.animer();
  ok.equal(h.api.getAN().length, 1);
  ok.equal(h.api.getAN()[0], modalAn);
  ok.equal(h.stats.directDraws.length, 1);
  ok.equal(h.stats.directDraws[0].id, 'couche');

  /* Tick suivant : seul le canvas de la modale est dessiné */
  h.stats.directDraws.length = 0;
  h.stepRaf(32);
  ok.equal(h.stats.directDraws.length, 1);
  ok.equal(h.stats.directDraws[0].id, 'couche');

  /* Modale texte sans 3D : met tout en pause (0 rAF) */
  h.doc._modAn = [];
  h.api.animer();
  ok.equal(h.api.getRaf(), 0);
  ok.equal(h.stats.pending, 0);

  /* Fermeture de la modale : reprend le canvas de séance */
  h.ctx.M = null;
  h.api.animer();
  ok.equal(h.api.getAN().length, 1);
  ok.equal(h.api.getAN()[0], workoutAn);
  ok.equal(h.stats.pending, 1);
});

test('prefers-reduced-motion : inactif sans rotation, réveillé uniquement pendant la rotation', () => {
  const h = creerHarnais({ calme: true });
  const an = h.mkAn('squat');
  h.doc._appAn = [an];
  h.api.animer();
  ok.equal(h.api.getRaf(), 0);
  ok.equal(h.stats.pending, 0);
  ok.equal(h.stats.directDraws.length, 1);

  /* Rotation au doigt ou via aide3d : réveille l'ordonnanceur */
  h.setTourne(an.firstElementChild, true);
  h.wake();
  ok.equal(h.stats.pending, 1);
  h.stepRaf(32);
  ok.equal(h.stats.directDraws.length, 2);

  /* Fin de rotation : s'arrête tout seul */
  h.setTourne(an.firstElementChild, false);
  h.stepRaf(32);
  ok.equal(h.api.getRaf(), 0);
  ok.equal(h.stats.pending, 0);
});

test('streak .perso-s : saute les images identiques sur les plateaux et redessine dès que la 3D est prête', () => {
  const h = creerHarnais();
  const ps = h.mkPs('squat', 1); /* niveau 1 : plateau [0, 0.3] -> h = 1.0 constant */
  h.doc._appPs = [ps];
  h.setPret3d(false);
  h.setNow(2400); /* u = 0.0 s (début de plateau) */
  h.api.animer();
  ok.equal(h.stats.streakDraws.length, 1);

  /* Deux ticks suivants toujours dans le plateau [0, 0.3] : aucun redessin inutile */
  h.stepRaf(40); /* u = 0.04 s */
  h.stepRaf(40); /* u = 0.08 s */
  ok.equal(h.stats.streakDraws.length, 1);

  /* La 3D finit de charger pendant le plateau : doit redessiner immédiatement en 3D */
  h.setPret3d(true);
  h.wake(true);
  ok.equal(h.stats.streakDraws.length, 2);

  /* Reste sur le plateau avec la 3D prête : saute les redessins identiques */
  h.stepRaf(40); /* u = 0.12 s */
  h.stepRaf(40); /* u = 0.16 s */
  ok.equal(h.stats.streakDraws.length, 2);
});

test('lignesVitesse (repli 2D) : ne lit jamais tout le canvas 110x110 mais uniquement les bandes autour des deux disques', () => {
  const lectures = [], ecritures = [];
  const mockCtx = {
    getImageData(x, y, w, h) {
      lectures.push({ x, y, w, h });
      return { data: new Uint8ClampedArray(w * h * 4) };
    },
    putImageData(_im, x, y) {
      ecritures.push({ x, y });
    },
  };
  lignesVitesse(mockCtx, 'squat', 5, 4.0);
  ok.equal(lectures.length, 2, 'une bande par disque');
  ok.equal(ecritures.length, 2);
  for (const r of lectures) {
    ok.ok(r.w <= 15, `largeur de bande attendue <= 15, reçu ${r.w}`);
    ok.ok(r.w * r.h < 1000, `surface de lecture trop grande : ${r.w}x${r.h}`);
  }
});
