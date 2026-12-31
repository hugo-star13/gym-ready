'use strict';
/* Tests de Pont.horsLigne : périmètre actif, réseau, concurrence, annulation et nettoyage des anciens caches. */
const test = require('node:test'), ok = require('node:assert/strict'), fs = require('fs'), path = require('path'), vm = require('vm');
const R = path.join(__dirname, '..');

global.localStorage = { getItem: () => '{"reg":{"langue":"fr"}}' };
Object.assign(global, require('../data.js'), require('../corps.js'));
Object.assign(global, require('../catalogue.js'));
vm.runInThisContext(fs.readFileSync(path.join(R, 'trois.js'), 'utf8'));
require('../langues/en.js');
require('../langues/pl.js');
Object.assign(global, require('../langue.js'));
const P = require('../programmes.js');

const iphoneSrc = fs.readFileSync(path.join(R, 'iphone.js'), 'utf8');
const editeurSrc = fs.readFileSync(path.join(R, 'editeur.js'), 'utf8');
const importSrc = fs.readFileSync(path.join(R, 'import.js'), 'utf8');
const LOT = /LOT = '(\w+)'/.exec(iphoneSrc)[1];
const paquetDe = (id, sexe) => { let t = 0; for (let i = 0; i < id.length; i++) t += id.charCodeAt(i); return `gestes3d/${sexe}${t % 16}.js`; };

function creerEnv({ seances = [], active = null, connection = undefined, fetchImpl = null, oldCaches = [] } = {}) {
  const stores = new Map();
  for (const name of oldCaches) stores.set(name, new Map());
  const deleted = [];
  const caches = {
    async open(name) {
      if (!stores.has(name)) stores.set(name, new Map());
      const m = stores.get(name);
      return {
        async match(u) { return m.get(u) || undefined; },
        async put(u, r) { m.set(u, r); }
      };
    },
    async keys() { return [...stores.keys()]; },
    async delete(name) { deleted.push(name); return stores.delete(name); }
  };

  const fetched = [];
  let inFlight = 0, maxInFlight = 0;
  const fetchFn = async (url, opt) => {
    fetched.push({ url, signal: opt && opt.signal });
    inFlight++;
    if (inFlight > maxInFlight) maxInFlight = inFlight;
    try {
      if (fetchImpl) return await fetchImpl(url, opt);
      return { ok: true, url };
    } finally {
      inFlight--;
    }
  };

  const navigator = {
    userAgent: 'Mozilla/5.0',
    platform: 'Linux',
    maxTouchPoints: 0,
    serviceWorker: {
      controller: null,
      addEventListener() {},
      register: () => Promise.resolve({ update: () => Promise.resolve() })
    }
  };
  if (connection !== undefined) navigator.connection = connection;

  const ctx = {
    window: null,
    navigator,
    location: { protocol: 'https:', hostname: 'example.com' },
    document: { addEventListener() {}, hidden: false, querySelector: () => null },
    matchMedia: () => ({ matches: false }),
    caches,
    fetch: fetchFn,
    AbortController,
    setTimeout,
    clearTimeout,
    setInterval,
    clearInterval,
    Date,
    Promise,
    Set,
    Array,
    Object,
    Math,
    EX,
    SEANCES: seances,
    S: { w: active, reg: { sexe: 'h' } },
    MOUVEMENTS: ['squat', 'couche', 'deadlift']
  };
  ctx.window = ctx;
  vm.createContext(ctx);
  vm.runInContext(iphoneSrc, ctx);
  return {
    Pont: ctx.Pont,
    ctx,
    fetched,
    stores,
    deleted,
    get maxInFlight() { return maxInFlight; }
  };
}

test('premier lancement sans programme : met en cache uniquement les essentiels de l’accueil (jamais tout EX)', async () => {
  const env = creerEnv({ seances: [], active: null });
  await env.Pont.horsLigne('h');
  const urls = env.fetched.map((f) => f.url);
  ok.ok(urls.length < 20, `trop de fichiers mis en cache : ${urls.length}`);
  ok.ok(urls.every((u) => !u.startsWith('barres/')), 'aucune barre attendue quand SEANCES est vide');
  const attendus = [
    'img/squat_h.webp', 'anim/squat_h.webp',
    'img/couche_h.webp', 'anim/couche_h.webp',
    'img/deadlift_h.webp', 'anim/deadlift_h.webp',
    'gestes3d/corps_h.js', 'gestes3d/formes.js',
    ...new Set(['squat', 'couche', 'deadlift'].map((id) => paquetDe(id, 'h')))
  ];
  ok.deepEqual(new Set(urls), new Set(attendus));
  for (const u of urls) ok.ok(fs.existsSync(path.join(R, u)), `fichier inexistant : ${u}`);
});

test('programme actif : inclut uniquement les exercices du programme, variantes alt, supersets, barres de SEANCES.length et paquets 3D correspondants', async () => {
  const prog = {
    id: 'p1', n: 'Split', seances: [
      { id: 's1', n: 'Haut', j: 1, places: [
        { k: 'k1', id: 'dips', s: [[8, 12]], r: 90, mode: 'class', note: '', ss: 'tractions' },
        { k: 'k2', id: 'course', s: [[600, 600]], r: 60, mode: 'class', note: '', u: 's' } /* exercice 3D fixe sans anim */
      ] },
      { id: 's2', n: 'Bas', j: 3, places: [
        { k: 'k3', id: 'rdl', s: [[8, 12]], r: 90, mode: 'class', note: '' }
      ] }
    ]
  };
  P.installerProgrammes([prog], 'p1');
  const seances = P.SEANCES.slice();
  P.installerProgrammes([], '');

  /* Ajouter un exercice personnalisé sans image dans une séance */
  EX.xperso1 = { n: 'Perso', c: 'machine', m: 'Pecs', mu: 'pec', alt: [], f: ['pec'], perso: 1 };
  seances[0].slots.push({ k: 'k4', alt: ['xperso1'] });

  try {
    const env = creerEnv({ seances, active: null });
    await env.Pont.horsLigne('f');
    const urls = new Set(env.fetched.map((f) => f.url));

    /* Barres : uniquement p = 2 (0-2, 1-2, 2-2) */
    const barres = [...urls].filter((u) => u.startsWith('barres/')).sort();
    ok.deepEqual(barres, ['barres/cycle-0-2.webp', 'barres/cycle-1-2.webp', 'barres/cycle-2-2.webp']);

    /* Exercices attendus : streak + slots (alt + ss) */
    const ids = new Set(['squat', 'couche', 'deadlift']);
    for (const z of seances) for (const q of z.slots) { for (const a of q.alt) ids.add(a); if (q.ss) ids.add(q.ss); }
    for (const id of ids) {
      const e = EX[id];
      if (e.a || e.fixe) ok.ok(urls.has(`img/${id}_f.webp`), `img manquant pour ${id}`);
      if (e.a) ok.ok(urls.has(`anim/${id}_f.webp`), `anim manquant pour ${id}`);
      if (!e.a) ok.ok(!urls.has(`anim/${id}_f.webp`), `anim inattendu pour ${id}`);
      if (e.a || e.d3) ok.ok(urls.has(paquetDe(id, 'f')), `paquet 3D manquant pour ${id}`);
    }

    /* Exercice personnalisé : aucun fichier demandé */
    ok.ok(!urls.has('img/xperso1_f.webp'));
    ok.ok(!urls.has('anim/xperso1_f.webp'));

    /* Exercice hors programme : non mis en cache */
    ok.ok(!ids.has('hip_thrust'));
    ok.ok(!urls.has('img/hip_thrust_f.webp'));
    ok.ok(!urls.has('anim/hip_thrust_f.webp'));

    /* Paquets 3D : pas les 16 paquets aveuglément */
    const paquets = [...urls].filter((u) => /^gestes3d\/f\d+\.js$/.test(u));
    const paquetsAttendus = new Set([...ids].filter((id) => EX[id].a || EX[id].d3).map((id) => paquetDe(id, 'f')));
    ok.deepEqual(new Set(paquets), paquetsAttendus);
    ok.ok(urls.has('gestes3d/corps_f.js'));
    ok.ok(urls.has('gestes3d/formes.js'));
  } finally {
    delete EX.xperso1;
  }
});

test('séance en cours dans S.w : ses exercices sont inclus même si SEANCES est vide', async () => {
  const active = {
    def: { slots: [{ k: 'kw1', alt: ['hip_thrust', 'hip_thrust_kb'], ss: 'legcurl' }] },
    slots: [{ k: 'kw1', alt: 'hip_thrust' }]
  };
  const env = creerEnv({ seances: [], active });
  await env.Pont.horsLigne('h');
  const urls = new Set(env.fetched.map((f) => f.url));
  ok.ok(urls.has('img/hip_thrust_h.webp'));
  ok.ok(urls.has('anim/hip_thrust_h.webp'));
  ok.ok(urls.has('img/hip_thrust_kb_h.webp'));
  ok.ok(urls.has('img/legcurl_h.webp'));
  ok.ok(urls.has(paquetDe('hip_thrust', 'h')));
  ok.ok(urls.has(paquetDe('legcurl', 'h')));
});

test('filtrage réseau : saveData, 2g et slow-2g font zéro requête ; 4g et iOS (sans connection) téléchargent', async () => {
  for (const connection of [
    { saveData: true, effectiveType: '4g' },
    { saveData: false, effectiveType: '2g' },
    { saveData: false, effectiveType: 'slow-2g' }
  ]) {
    const env = creerEnv({ connection });
    await env.Pont.horsLigne('h');
    ok.equal(env.fetched.length, 0, `devrait ignorer ${JSON.stringify(connection)}`);
  }
  for (const connection of [undefined, { saveData: false, effectiveType: '4g' }]) {
    const env = creerEnv({ connection });
    await env.Pont.horsLigne('h');
    ok.ok(env.fetched.length > 0, `devrait télécharger pour ${JSON.stringify(connection)}`);
  }
});

test('concurrence limitée à 2 téléchargements simultanés au plus', async () => {
  const env = creerEnv({
    fetchImpl: () => new Promise((ok_) => setTimeout(() => ok_({ ok: true }), 5))
  });
  await env.Pont.horsLigne('h');
  ok.ok(env.fetched.length >= 8);
  ok.ok(env.maxInFlight <= 2, `concurrence trop élevée : ${env.maxInFlight}`);
  ok.equal(env.maxInFlight, 2);
});

test('réentrance et annulation : changer de personnage annule la course précédente et ne met en cache que la nouvelle', async () => {
  let debloquerH;
  const bloqueH = new Promise((r) => { debloquerH = r; });
  const aborts = [];
  const env = creerEnv({
    fetchImpl: (url, opt) => new Promise((resolve, reject) => {
      if (url.includes('_h.') || /gestes3d\/(corps_h|h\d+)/.test(url)) {
        if (opt && opt.signal) opt.signal.addEventListener('abort', () => { aborts.push(url); reject(new Error('AbortError')); });
        bloqueH.then(() => resolve({ ok: true, url }));
      } else {
        setTimeout(() => resolve({ ok: true, url }), 2);
      }
    })
  });

  const p1 = env.Pont.horsLigne('h');
  await new Promise((r) => setTimeout(r, 10));
  const p2 = env.Pont.horsLigne('f');
  await p2;
  debloquerH();
  await p1;

  ok.ok(aborts.length > 0, 'les requêtes en cours de l’ancienne course doivent être annulées');
  const cache = env.stores.get('gym-ready-images-' + LOT);
  ok.ok(cache, 'cache d’images créé');
  for (const k of cache.keys()) ok.ok(!/_h\.webp$|\/(corps_h|h\d+)\.js$/.test(k), `fichier obsolète écrit dans le cache : ${k}`);
  ok.ok(cache.has('img/squat_f.webp'));
  ok.ok(cache.has('gestes3d/corps_f.js'));
});

test('nettoyage des anciens caches gym-ready-images-* après réussite uniquement', async () => {
  const envOk = creerEnv({ oldCaches: ['gym-ready-images-ancien01', 'gym-ready-app-0.1.9', 'autre-app-1'] });
  await envOk.Pont.horsLigne('h');
  ok.deepEqual(envOk.deleted, ['gym-ready-images-ancien01']);
  ok.ok(envOk.stores.has('gym-ready-app-0.1.9'));
  ok.ok(envOk.stores.has('autre-app-1'));

  /* En cas d'échec réseau, l'ancien cache est conservé (avec retry accéléré en test) */
  const envFail = creerEnv({
    oldCaches: ['gym-ready-images-ancien02'],
    fetchImpl: (url) => Promise.resolve({ ok: url !== 'img/squat_h.webp' })
  });
  const origSetTimeout = envFail.ctx.setTimeout;
  envFail.ctx.setTimeout = (fn) => origSetTimeout(fn, 0);
  await envFail.Pont.horsLigne('h');
  ok.deepEqual(envFail.deleted, []);
  ok.ok(envFail.stores.has('gym-ready-images-ancien02'));
});

test('déclencheurs : modification et import de programme passent par maj2() qui lance Pont.horsLigne', () => {
  ok.match(editeurSrc, /function maj2\(\) \{[^\n]*Pont\.horsLigne\(S\.reg\.sexe\)/);
  ok.match(importSrc, /ajouterI\(\) \{[^\n]*maj2\(\)/);
});
