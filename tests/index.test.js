'use strict';
/* Tests de l'index en mémoire de l'historique et du cache des programmes compilés. */
const { test } = require('node:test'), ok = require('node:assert/strict'), fs = require('fs'), path = require('path'), vm = require('vm');
const R = path.join(__dirname, '..');
const lire = (f) => fs.readFileSync(path.join(R, f), 'utf8');
const SCRIPTS = [...lire('index.html').matchAll(/<script src="([^"]+)"/g)].map((m) => m[1]).filter((f) => !/^(perso3d|anim3d|aide3d|defile|centre)\.js$/.test(f));

/* Charge app.js et ses dépendances dans un contexte isolé avec un DOM minimal. */
function chargerApp(etatInitial = {}) {
  const store = { 'gym-ready': JSON.stringify(etatInitial) };
  let lastExport = null;
  const timers = [];
  const makeEl = () => ({
    innerHTML: '', textContent: '', value: '', hidden: true, open: false,
    dataset: {}, style: { setProperty() {}, removeProperty() {} },
    classList: { add() {}, remove() {}, toggle() {}, contains: () => false },
    setAttribute() {}, removeAttribute() {}, focus() {}, select() {}, blur() {},
    showModal() { this.open = true; }, close() { this.open = false; },
    scrollIntoView() {}, insertAdjacentHTML() {}, remove() {},
    matches: () => false, closest: () => null,
    querySelector: () => makeEl(), querySelectorAll: () => [],
    addEventListener() {}, getBoundingClientRect: () => ({ bottom: 0 }),
    offsetHeight: 0, clientWidth: 110, clientHeight: 110,
    parentNode: { clientWidth: 110, clientHeight: 110, classList: { toggle() {} } }
  });
  const appEl = makeEl(), modaleEl = makeEl();
  const doc = {
    hidden: false, activeElement: null,
    documentElement: makeEl(),
    fonts: null,
    querySelector: (q) => q === '#app' ? appEl : q === '#modale' ? modaleEl : null,
    querySelectorAll: () => [],
    addEventListener() {}
  };
  const ctx = vm.createContext({
    console, Date, Math, Object, Array, Map, Set, WeakMap, JSON, RegExp, Number, String, Boolean, Error,
    parseInt, parseFloat, isFinite, isNaN, encodeURIComponent, decodeURIComponent,
    performance: { now: () => Date.now() },
    localStorage: {
      getItem: (k) => (k in store ? store[k] : null),
      setItem: (k, v) => { store[k] = String(v); }
    },
    navigator: { languages: ['fr-FR'], userAgent: '' },
    location: { reload() {} },
    document: doc,
    devicePixelRatio: 1, innerHeight: 844, scrollY: 0,
    addEventListener() {},
    matchMedia: () => ({ matches: true, addEventListener() {} }),
    setTimeout: (fn) => { timers.push(fn); return timers.length; },
    clearTimeout() {},
    setInterval: () => 0,
    clearInterval() {},
    scrollTo() {}, scrollBy() {},
    getComputedStyle: () => ({ paddingTop: '0', paddingRight: '0', paddingBottom: '0', paddingLeft: '0' }),
    Image: function () {},
    Direct: { dessiner: () => false, tourne: () => false },
    Aide3D: { proposer() {} },
    Defile: { regler() {}, poser() {}, html: () => '' },
    EncartFin: { montrer: () => Promise.resolve() },
    Glisser: { ico: '', brancher() {} },
    module: undefined
  });
  ctx.window = ctx;
  ctx.self = ctx;
  for (const f of SCRIPTS) {
    if (f === 'glisser.js') continue;
    vm.runInContext(lire(f), ctx, { filename: f });
    if (f === 'iphone.js') {
      vm.runInContext('Pont.exporter = (n, t) => { __lastExport = { n, t }; }; Pont.horsLigne = () => {}; Pont.stop = () => {}; Pont.serie = () => {}; Pont.pause = () => {}; Pont.teinte = () => {}; Pont.eveil = () => {};', ctx);
    }
  }
  ctx.__store = store;
  ctx.__getExport = () => ctx.__lastExport;
  return ctx;
}

function construireProgs() {
  return [
    {
      id: 'p1', n: 'Force',
      seances: [
        {
          id: 's1', n: 'Haut', j: 1,
          places: [
            { k: 'k1', id: 'couche', s: [[8, 12], [8, 12], [8, 12]], r: 90, mode: 'class', note: '', warm: 0, fin: '', ss: '' },
            { k: 'k2', id: 'rowing_barre', s: [[6, 8], [8, 10], [10, 12]], r: 90, mode: 'top', note: '', warm: 0, fin: '', ss: '' },
            { k: 'k3', id: 'squat', s: [[10, 12], [8, 10], [6, 8]], r: 120, mode: 'pyr', note: '', warm: 0, fin: '', ss: 'curl_halt' },
            { k: 'k4', id: 'ohp', s: [[8, 12], [8, 12], [8, 12]], r: 90, mode: 'class', note: '', warm: 0, fin: '', ss: '' }
          ]
        },
        {
          id: 's2', n: 'Bas', j: 4,
          places: [
            { k: 'k5', id: 'deadlift', s: [[5, 5], [5, 5], [5, 5]], r: 150, mode: 'class', note: '', warm: 0, fin: '', ss: '' },
            { k: 'k6', id: 'couche', s: [[8, 12], [8, 12], [8, 12]], r: 90, mode: 'class', note: '', warm: 0, fin: '', ss: '' }
          ]
        }
      ]
    },
    {
      id: 'p2', n: 'Volume',
      seances: [
        {
          id: 's3', n: 'Full', j: 3,
          places: [
            { k: 'k7', id: 'couche', s: [[8, 12], [8, 12], [8, 12]], r: 90, mode: 'class', note: '', warm: 0, fin: '', ss: '' },
            { k: 'k8', id: 'ohp', s: [[8, 12], [8, 12], [8, 12]], r: 90, mode: 'class', note: '', warm: 0, fin: '', ss: '' }
          ]
        }
      ]
    }
  ];
}

/* Référence non-indexée exacte du comportement d'origine pour vérifier l'équivalence. */
function installerReference(ctx) {
  vm.runInContext(`
    function ref_slotDe(k) { for (const s of [...(S.w && S.w.def ? [S.w.def] : []), ...TOUTES]) for (const z of s.slots) if (z.k === k) return z; }
    function ref_places(e) { const z = ref_slotDe(e.k), o = [], x = EX[e.id], v = (q) => vueSerie(x, q); if (z && z.mode === 'class') return e.s.map(v); e.s.forEach((q, j) => { o[q.i == null ? j : q.i] = v(q); }); return o; }
    function ref_comparable(e, z) { const q = premiere(ref_places(e)), x = EX[e.id], u = uPlace(z, e.id); return uSerie(x, q) === u && memeObjectif(e.o, q.reps, plage(z, 0), u === 'm' || u === 'cal' || x.ms === 'cardio'); }
    function ref_progDe(h) { return h.pg || (S.progs.find((p) => p.seances.some((z) => z.id === h.sid)) || {}).id || ''; }
    function ref_progPlace(z) { return (S.progs.find((p) => p.seances.some((s) => s.places.some((q) => q.k === z.k))) || {}).id || S.prog; }
    function ref_sien(z) { const p = ref_progPlace(z); return (e, h) => e.k === z.k || ref_progDe(h) === p; }
    function ref_chercher(ici) {
      let o = null;
      for (let i = S.hist.length - 1; i >= 0; i--) {
        const h = S.hist[i], e = h.ex.find((x) => ici(x, h)); if (!e) continue;
        const z = ref_slotDe(e.k), s = ref_places(e).map((q) => ({ kg: q.kg, reps: q.reps, u: q.u, sec: q.sec, m: q.m, int: q.int, t: h.t }));
        if (!o) { o = { t: h.t, s }; if (!z || z.mode === 'class') return o; } else for (let j = 0; j < s.length; j++) if (!o.s[j] && s[j]) o.s[j] = s[j];
        if (z.s.every((_, j) => o.s[j])) return o;
      }
      return o;
    }
    function ref_dernier(id, ok) { return ref_chercher((e, h) => e.id === id && (!ok || ok(e, h))); }
    function ref_dernierIci(id, z) { const m = ref_sien(z); return ref_dernier(id, (e) => e.k === z.k && ref_comparable(e, z)) || ref_dernier(id, (e, h) => m(e, h) && ref_comparable(e, z)); }
    function ref_ailleurs(id, z) { const m = ref_sien(z), a = ref_dernier(id, (e, h) => !m(e, h)), d = a && ref_dernier(id, m); return a && !(d && d.t >= a.t) ? a : null; }
    function ref_seances(id, n, ok) { const o = []; for (let i = S.hist.length - 1; i >= 0 && o.length < n; i--) { const e = S.hist[i].ex.find((x) => x.id === id && (!ok || ok(x, S.hist[i]))); if (e) o.push({ t: S.hist[i].t, s: e.s.map((q) => vueSerie(EX[id], q)) }); } return o; }
    function ref_passees(id, z) { const m = ref_sien(z); let l = ref_seances(id, 3, (e) => e.k === z.k), a = ''; if (!l.length) l = ref_seances(id, 3, m); if (!l.length) { l = ref_seances(id, 3); a = ', ' + L\`autre programme\`; } const c = EX[id].c; return l.length ? \`<section class="pass"><h2>\${l.length > 1 ? L\`Tes \${l.length} dernières séances\` : L\`Ta dernière séance\`}\${a}</h2>\${l.map((q) => \`<div><span>\${jourC(q.t)}</span><b>\${maj(liste(c, q.s, (x) => setTxt(id, x), ',  '))}</b></div>\`).join('')}</section>\` : ''; }
    function ref_autreProg(id, i, z) { const a = ref_ailleurs(id, z), q = a && (a.s[i] || premiere(a.s)); return a ? \`<p class="aprog">\${L\`Autre programme, \${jourC(q.t)}\`}\${DP}<b>\${faitTxt(id, q)}</b></p>\` : ''; }
    function ref_repere(id, i, z) {
      if (ref_dernierIci(id, z)) return ''; if (!ref_dernier(id, ref_sien(z)) && ref_ailleurs(id, z)) return ref_autreProg(id, i, z);
      const v = ref_dernier(id) ? id : EX[id].p, d = v && (ref_dernier(v, ref_sien(z)) || ref_dernier(v)); if (!d) return ''; const q = d.s[i] || premiere(d.s); return \`<div class="rep"><span>\${L\`Repère, \${nomV(v).toLowerCase()} le \${jourC(q.t)}\`}</span><b>\${faitTxt(v, q)}</b></div>\`;
    }
    function ref_prevuesDe(sid, h) { if (h && h.pv) return h.pv; const p = progs().find((q) => q.seances.some((z) => z.id === sid)); return p ? compiler(p).length || null : null; }
  `, ctx);
}

test('équivalence exacte avec le comportement non indexé (modes class/top/pyr, fusion multi-séances, doublon, autre programme, index 0 sur 1000 séances)', () => {
  const t0 = new Date('2024-01-01T10:00:00Z').getTime();
  const J = 864e5;
  const hist = [];
  /* Index 0 : exercice rare (ohp) vu une seule fois tout au début de 1000 séances */
  hist.push({
    sid: 's1', n: 'Haut', t: t0, dur: 2400, f: 2,
    ex: [{ id: 'ohp', k: 'k4', o: [8, 12], s: [{ kg: 45, reps: 10 }, { kg: 45, reps: 10 }, { kg: 45, reps: 9 }] }]
  });
  /* 990 séances sans ohp, avec alternance et mode top/pyr */
  for (let i = 1; i <= 990; i++) {
    hist.push({
      sid: i % 2 ? 's2' : 's1', n: i % 2 ? 'Bas' : 'Haut', t: t0 + i * J, dur: 2400, f: 2,
      ex: i % 2
        ? [{ id: 'deadlift', k: 'k5', o: [5, 5], s: [{ kg: 100 + (i % 10), reps: 5 }, { kg: 100 + (i % 10), reps: 5 }, { kg: 100 + (i % 10), reps: 5 }] }]
        : [{ id: 'couche', k: 'k1', o: [8, 12], s: [{ kg: 70, reps: 10 }, { kg: 70, reps: 10 }, { kg: 70, reps: 10 }] }]
    });
  }
  /* Mode top : séance complète suivie d'une séance écourtée (série 2 manquante -> fusion multi-séances) */
  hist.push({
    sid: 's1', n: 'Haut', t: t0 + 992 * J, dur: 2400, f: 2,
    ex: [
      { id: 'rowing_barre', k: 'k2', o: [6, 8], s: [{ kg: 80, reps: 8 }, { kg: 70, reps: 10 }, { kg: 60, reps: 12 }] },
      { id: 'squat', k: 'k3', o: [10, 12], s: [{ kg: 80, reps: 12 }, { kg: 90, reps: 10 }, { kg: 100, reps: 8 }] },
      { id: 'curl_halt', k: 'k3', o: [10, 12], s: [{ kg: 14, reps: 12 }, { kg: 16, reps: 10 }, { kg: 18, reps: 8 }] }
    ]
  });
  hist.push({
    sid: 's1', n: 'Haut', t: t0 + 994 * J, dur: 1800, f: 2,
    ex: [
      { id: 'rowing_barre', k: 'k2', o: [6, 8], s: [{ kg: 82.5, reps: 7 }] }, /* séries 1 et 2 reprises de 992 */
      { id: 'squat', k: 'k3', o: [10, 12], s: [{ kg: 82.5, reps: 12 }, { kg: 102.5, reps: 8, i: 2 }] } /* série 1 reprise de 992 */
    ]
  });
  /* Doublon du même exercice dans une même séance (ex. deux places différentes) */
  hist.push({
    sid: 's1', n: 'Haut', t: t0 + 996 * J, dur: 2400, f: 2,
    ex: [
      { id: 'couche', k: 'k1', o: [8, 12], s: [{ kg: 75, reps: 11 }, { kg: 75, reps: 11 }, { kg: 75, reps: 10 }] },
      { id: 'couche', k: 'k6', o: [8, 12], s: [{ kg: 65, reps: 12 }, { kg: 65, reps: 12 }, { kg: 65, reps: 12 }] }
    ]
  });
  /* Autre programme plus récent */
  hist.push({
    sid: 's3', n: 'Full', t: t0 + 998 * J, dur: 2400, f: 2,
    ex: [{ id: 'couche', k: 'k7', o: [8, 12], s: [{ kg: 85, reps: 10 }, { kg: 85, reps: 10 }, { kg: 85, reps: 10 }] }]
  });

  const ctx = chargerApp({ hist, progs: construireProgs(), prog: 'p1' });
  installerReference(ctx);

  const checks = vm.runInContext(`(() => {
    const out = [];
    for (const s of TOUTES) {
      for (const z of s.slots) {
        const ids = [z.alt[0], z.alt[1], z.ss].filter(Boolean);
        for (const id of ids) {
          out.push(['dernierIci', id, z.k, dernierIci(id, z), ref_dernierIci(id, z)]);
          out.push(['dernier', id, z.k, dernier(id), ref_dernier(id)]);
          out.push(['ailleurs', id, z.k, ailleurs(id, z), ref_ailleurs(id, z)]);
          out.push(['passees', id, z.k, passees(id, z), ref_passees(id, z)]);
          out.push(['repere', id, z.k, repere(id, 0, z), ref_repere(id, 0, z)]);
        }
      }
    }
    return out;
  })()`, ctx);

  for (const [fn, id, k, got, exp] of checks) {
    ok.deepEqual(got, exp, `${fn}(${id}, ${k})`);
  }

  /* Vérifier explicitement la fusion multi-séances (top et pyr) et l'exercice à l'index 0 */
  const topMerged = vm.runInContext(`dernierIci('rowing_barre', slotDe('k2'))`, ctx);
  ok.equal(topMerged.s[0].kg, 82.5);
  ok.equal(topMerged.s[1].kg, 70);
  ok.equal(topMerged.s[2].kg, 60);

  const pyrMerged = vm.runInContext(`dernierIci('squat', slotDe('k3'))`, ctx);
  ok.equal(pyrMerged.s[0].kg, 82.5);
  ok.equal(pyrMerged.s[1].kg, 90);
  ok.equal(pyrMerged.s[2].kg, 102.5);

  const rareOhp = vm.runInContext(`dernierIci('ohp', slotDe('k4'))`, ctx);
  ok.equal(rareOhp.s[0].kg, 45);

  /* Vérifier que pVoir, pSet et pPlan s'exécutent sans erreur et donnent des résultats cohérents */
  vm.runInContext(`V = { p: 'voir', v: 's1' };`, ctx);
  const voirHtml = vm.runInContext(`pVoir()`, ctx);
  ok.match(voirHtml, /45\s*kg/);

  vm.runInContext(`demarrer('s1');`, ctx);
  const setHtml = vm.runInContext(`pSet()`, ctx);
  const planHtml = vm.runInContext(`pPlan()`, ctx);
  ok.match(setHtml, /75\s*kg/);
  ok.match(planHtml, /82,5\s*kg/);
  ok.match(planHtml, /45\s*kg/);
});

test('slotDe(k) donne la priorité à S.w.def sur TOUTES pendant une séance active', () => {
  const ctx = chargerApp({ hist: [], progs: construireProgs(), prog: 'p1' });
  vm.runInContext(`
    demarrer('s1');
    /* Modifier le programme dans TOUTES après le démarrage : S.w.def doit garder son mode d'origine */
    S.progs[0].seances[0].places[0].mode = 'top';
    installerProgrammes(S.progs, S.prog);
  `, ctx);
  ok.equal(vm.runInContext(`slotDe('k1').mode`, ctx), 'class');
  ok.equal(vm.runInContext(`CACHE_PROGS.slots.get('k1').mode`, ctx), 'top');
});

test('l’index reste strictement en mémoire et n’apparaît ni dans JSON.stringify(S) ni dans exporter()', () => {
  const t0 = new Date('2026-01-01T10:00:00Z').getTime();
  const hist = [{ sid: 's1', n: 'Haut', t: t0, dur: 1800, f: 2, ex: [{ id: 'couche', k: 'k1', o: [8, 12], s: [{ kg: 60, reps: 10 }] }] }];
  const ctx = chargerApp({ hist, progs: construireProgs(), prog: 'p1' });
  vm.runInContext(`garder(); A.exporter();`, ctx);
  const saved = JSON.parse(ctx.__store['gym-ready']);
  const exported = JSON.parse(ctx.__getExport().t);
  ok.equal('H_EXO' in saved, false);
  ok.equal('H_SLOT' in saved, false);
  ok.equal('CACHE_PROGS' in saved, false);
  ok.equal('H_EXO' in exported, false);
  ok.equal('H_SLOT' in exported, false);
});

test('synchronisation de l’index après terminer() (avec et sans ranger), enregistrerCorrection(), suppr(), recuFichier() et noterProg()', () => {
  const t0 = new Date('2026-01-01T10:00:00Z').getTime();
  const J = 864e5;
  const ctx = chargerApp({ hist: [], progs: construireProgs(), prog: 'p1' });

  /* 1. terminer() incrémental */
  vm.runInContext(`
    demarrer('s1');
    S.w.t = ${t0};
    S.w.slots[0].data[0][0] = { done: true, kg: 60, reps: 10 };
    S.w.slots[0].data[0][1] = { done: true, kg: 60, reps: 10 };
    S.w.slots[0].data[0][2] = { done: true, kg: 60, reps: 10 };
    terminer(false);
  `, ctx);
  ok.equal(vm.runInContext(`dernierIci('couche', slotDe('k1')).s[0].kg`, ctx), 60);

  /* 2. terminer() avec PROGRAMME.ranger qui trie l'historique (séance plus ancienne insérée avant) */
  vm.runInContext(`
    PROGRAMME.ranger = (h) => h.sort((a, b) => a.t - b.t);
    demarrer('s1');
    S.w.t = ${t0 - 2 * J};
    S.w.slots[0].data[0][0] = { done: true, kg: 50, reps: 10 };
    terminer(false);
    delete PROGRAMME.ranger;
  `, ctx);
  /* La séance à t0 (60 kg) doit rester la plus récente malgré l'ajout postérieur de celle à t0 - 2J (50 kg) */
  ok.equal(vm.runInContext(`dernierIci('couche', slotDe('k1')).s[0].kg`, ctx), 60);
  ok.equal(vm.runInContext(`seances('couche', 2, null, 'k1').map((x) => x.s[0].kg).join(',')`, ctx), '60,50');

  /* 3. enregistrerCorrection() sur la séance la plus récente (index 1) */
  vm.runInContext(`
    ouvrirCorrection(1, 0);
    CH.l[0].kg = 65; CH.l[0].reps = 12;
    enregistrerCorrection();
  `, ctx);
  ok.equal(vm.runInContext(`dernierIci('couche', slotDe('k1')).s[0].kg`, ctx), 65);
  ok.equal(vm.runInContext(`dernierIci('couche', slotDe('k1')).s[0].reps`, ctx), 12);

  /* 4. suppr() de la séance la plus récente (index 1) -> retombe sur 50 kg */
  vm.runInContext(`
    A.suppr(1);
    A.mok();
  `, ctx);
  ok.equal(vm.runInContext(`S.hist.length`, ctx), 1);
  ok.equal(vm.runInContext(`dernierIci('couche', slotDe('k1')).s[0].kg`, ctx), 50);

  /* 5. recuFichier() remplace S.hist et resynchronise l'index (exercice unique à l'index 0 sur 1000 séances) */
  const backupHist = [{ sid: 's1', n: 'Haut', t: t0, dur: 1800, f: 2, ex: [{ id: 'ohp', k: 'k4', o: [8, 12], s: [{ kg: 52.5, reps: 9 }] }] }];
  for (let i = 1; i < 1000; i++) {
    backupHist.push({ sid: 's2', n: 'Bas', t: t0 + i * J, dur: 1800, f: 2, ex: [{ id: 'deadlift', k: 'k5', o: [5, 5], s: [{ kg: 120, reps: 5 }] }] });
  }
  const backup = JSON.stringify({ app: 'gym-ready', version: 2, hist: backupHist, reg: {}, exos: {}, progs: construireProgs(), prog: 'p1', alts: {} });
  ctx.__backup = backup;
  vm.runInContext(`
    recuFichier(__backup);
    A.mok();
  `, ctx);
  ok.equal(vm.runInContext(`S.hist.length`, ctx), 1000);
  ok.equal(vm.runInContext(`dernierIci('couche', slotDe('k1'))`, ctx), null);
  ok.equal(vm.runInContext(`dernierIci('ohp', slotDe('k4')).s[0].kg`, ctx), 52.5);
  ok.equal(vm.runInContext(`dernierIci('deadlift', slotDe('k5')).s[0].kg`, ctx), 120);

  /* 6. noterProg() renseigne h.pg et garde l'index cohérent */
  vm.runInContext(`
    delete S.hist[0].pg;
    noterProg();
  `, ctx);
  ok.equal(vm.runInContext(`S.hist[0].pg`, ctx), 'p1');
  ok.equal(vm.runInContext(`dernierIci('ohp', slotDe('k4')).s[0].kg`, ctx), 52.5);
});

test('calculStreak() sans h.pv n’appelle jamais compiler() et donne le résultat exact', () => {
  const t0 = new Date('2024-01-01T10:00:00Z').getTime();
  const J = 864e5;
  const hist = [];
  for (let i = 0; i < 1000; i++) {
    hist.push({ sid: i % 2 ? 's2' : 's1', n: i % 2 ? 'Bas' : 'Haut', t: t0 + i * 2 * J, dur: 2400, f: 2, ex: [{ id: 'couche', k: 'k1', o: [8, 12], s: [{ kg: 70, reps: 10 }] }] });
  }
  const ctx = chargerApp({ hist, progs: construireProgs(), prog: 'p1' });
  installerReference(ctx);

  const now = t0 + 1000 * 2 * J;
  /* Compter les appels à compiler(p) via p.seances.map */
  const { ref, refCalls, res, calls } = vm.runInContext(`(() => {
    let c = 0;
    const origMap = Array.prototype.map;
    for (const p of S.progs) p.seances.map = function (...a) { c++; return origMap.apply(this, a); };

    c = 0;
    const ref = calculStreak(S.hist, { prevues: ref_prevuesDe, duProgramme: (id) => SEANCES.some((z) => z.id === id), objectif: SEANCES.length, now: ${now} });
    const refCalls = c;

    c = 0;
    const res = streak(S.hist, ${now});
    const calls = c;

    for (const p of S.progs) delete p.seances.map;
    return { ref, refCalls, res, calls };
  })()`, ctx);

  ok.equal(refCalls, 1000);
  ok.equal(calls, 0);
  ok.deepEqual(res, ref);
});

test('pPlan(), pSet() et remplir() ne calculent jamais conseilDe(o) deux fois pour la même série', () => {
  const t0 = new Date('2026-01-01T10:00:00Z').getTime();
  const hist = [{
    sid: 's1', n: 'Haut', t: t0, dur: 2400, f: 2,
    ex: [
      { id: 'couche', k: 'k1', o: [8, 12], s: [{ kg: 70, reps: 10 }, { kg: 70, reps: 10 }, { kg: 70, reps: 10 }] },
      { id: 'rowing_barre', k: 'k2', o: [6, 8], s: [{ kg: 80, reps: 8 }, { kg: 70, reps: 10 }, { kg: 60, reps: 12 }] }
    ]
  }];
  const ctx = chargerApp({ hist, progs: construireProgs(), prog: 'p1' });
  vm.runInContext(`demarrer('s1');`, ctx);

  const counts = vm.runInContext(`(() => {
    const orig = conseilDe;
    let c = 0;
    conseilDe = (o) => { c++; return orig(o); };

    c = 0; remplir(); const cRemplir = c;
    c = 0; pPlan(); const cPlan = c;
    c = 0; pSet(); const cSet = c;

    conseilDe = orig;
    const totalSets = W().slots.reduce((a, sl) => a + sl.data.reduce((b, d) => b + d.length, 0), 0);
    const activeSlotSets = W().slots[W().cur.s].data.reduce((b, d) => b + d.length, 0);
    return { cRemplir, cPlan, cSet, totalSets, activeSlotSets };
  })()`, ctx);

  ok.equal(counts.cRemplir, 1);
  ok.equal(counts.cPlan, counts.totalSets);
  /* pSet appelle conseilDe(o) une fois pour la série active + une fois pour chaque autre série du slot */
  ok.equal(counts.cSet, counts.activeSlotSets);
});
