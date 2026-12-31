'use strict';
/* node --test : cache hors ligne (iphone.js) et service worker (sw.js). Aucune dépendance. */
const test = require('node:test'), ok = require('node:assert/strict'), fs = require('fs'), path = require('path'), vm = require('vm');
const R = path.join(__dirname, '..');
const IPHONE_SRC = fs.readFileSync(path.join(R, 'iphone.js'), 'utf8');
const SW_SRC = fs.readFileSync(path.join(R, 'sw.js'), 'utf8');
const LOT = /LOT = '(\w+)'/.exec(IPHONE_SRC)[1];

function creerCaches(init = {}) {
  const stores = new Map();
  for (const [nom, entries] of Object.entries(init)) stores.set(nom, new Map(Object.entries(entries)));
  const stats = { openCalls: [], hasCalls: [], deleteCalls: [], matchCalls: [], putCalls: [] };
  const makeCache = (nom) => ({
    async match(u) {
      stats.matchCalls.push({ nom, u });
      const s = stores.get(nom);
      return s ? s.get(u) : undefined;
    },
    async put(u, r) {
      stats.putCalls.push({ nom, u });
      if (!stores.has(nom)) stores.set(nom, new Map());
      stores.get(nom).set(u, r);
    }
  });
  const caches = {
    async has(nom) { stats.hasCalls.push(nom); return stores.has(nom); },
    async open(nom) {
      stats.openCalls.push(nom);
      if (!stores.has(nom)) stores.set(nom, new Map());
      return makeCache(nom);
    },
    async keys() { return [...stores.keys()]; },
    async delete(nom) { stats.deleteCalls.push(nom); return stores.delete(nom); },
    async match(req) {
      const k = typeof req === 'string' ? req : req.url;
      for (const s of stores.values()) if (s.has(k)) return s.get(k);
      return undefined;
    }
  };
  return { caches, stores, stats };
}

function creerStorage(init = {}) {
  const map = new Map(Object.entries(init));
  return {
    map,
    getItem(k) { return map.has(k) ? map.get(k) : null; },
    setItem(k, v) { map.set(k, String(v)); },
    removeItem(k) { map.delete(k); }
  };
}

function chargerIphone({ caches, localStorage, fetch, EX, SEANCES, setTimeout: customSetTimeout = setTimeout }) {
  const window = {};
  const ctx = vm.createContext({
    window,
    caches,
    localStorage,
    fetch,
    EX,
    SEANCES,
    AbortController,
    setTimeout: customSetTimeout,
    clearTimeout,
    setInterval,
    clearInterval,
    URL,
    Promise,
    Set,
    Map,
    Array,
    Object,
    Date,
    Math,
    console,
    location: { protocol: 'https:', hostname: 'example.com', href: 'https://example.com/app/', origin: 'https://example.com' },
    navigator: { userAgent: 'Mozilla/5.0', platform: 'Linux', maxTouchPoints: 0, serviceWorker: { controller: null, addEventListener() {}, register: () => Promise.resolve({ update: () => Promise.resolve() }) } },
    matchMedia: () => ({ matches: false }),
    document: { hidden: false, addEventListener() {}, querySelector: () => null }
  });
  window.caches = caches;
  vm.runInContext(IPHONE_SRC, ctx, { filename: 'iphone.js' });
  return window.Pont;
}

const PETIT_EX = {
  squat: { a: 1 },
  couche: { a: 1 },
  deadlift: { a: 1 },
  dips: { a: 1 },
  curl: { a: 1 },
  planche: { fixe: 1 },
  perso1: { perso: 1 }
};

test('lancement à chaud : 0 appel c.match une fois (LOT, sexe) marqué complet et caches.has vrai', async () => {
  const { caches, stores, stats } = creerCaches({ 'gym-ready-images-00000000': { x: 1 } });
  const storage = creerStorage();
  const fetched = [];
  const Pont = chargerIphone({
    caches,
    localStorage: storage,
    fetch: async (u) => { fetched.push(u); return { ok: true, url: u }; },
    EX: PETIT_EX,
    SEANCES: [{ slots: [{ alt: ['dips'], ss: 'planche' }] }]
  });

  await Pont.horsLigne('h');
  ok.equal(storage.getItem(`gym-ready-images-ok-${LOT}-h`), '1');
  ok.ok(stats.deleteCalls.includes('gym-ready-images-00000000'), 'ancien cache supprimé');
  ok.ok(stores.has(`gym-ready-images-${LOT}`));

  const matchAvant = stats.matchCalls.length;
  const fetchAvant = fetched.length;
  const openAvant = stats.openCalls.length;

  await Pont.horsLigne('h');
  ok.equal(stats.matchCalls.length - matchAvant, 0, '0 c.match au lancement à chaud');
  ok.equal(fetched.length - fetchAvant, 0, '0 fetch au lancement à chaud');
  ok.equal(stats.openCalls.length - openAvant, 0, '0 caches.open au lancement à chaud');
  ok.ok(stats.hasCalls.includes(`gym-ready-images-${LOT}`));
});

test('éviction du cache : marqueur présent mais caches.has faux relance la synchro et recrée le marqueur', async () => {
  const { caches, stores, stats } = creerCaches();
  const cle = `gym-ready-images-ok-${LOT}-h`;
  const storage = creerStorage({ [cle]: '1' });
  const fetched = [];
  const Pont = chargerIphone({
    caches,
    localStorage: storage,
    fetch: async (u) => { fetched.push(u); return { ok: true, url: u }; },
    EX: PETIT_EX,
    SEANCES: [{ slots: [{ alt: ['dips'] }] }]
  });

  await Pont.horsLigne('h');
  ok.ok(stats.hasCalls.includes(`gym-ready-images-${LOT}`));
  ok.ok(fetched.length > 0, 'synchro relancée après éviction');
  ok.ok(stores.has(`gym-ready-images-${LOT}`));
  ok.equal(storage.getItem(cle), '1', 'marqueur réécrit après succès');
});

test('échec partiel : aucun marqueur écrit et anciens caches conservés', async () => {
  const { caches, stats } = creerCaches({ 'gym-ready-images-old12345': { a: 1 } });
  const storage = creerStorage();
  const Pont = chargerIphone({
    caches,
    localStorage: storage,
    fetch: async (u) => ({ ok: !u.endsWith('formes.js'), url: u }),
    EX: PETIT_EX,
    SEANCES: [],
    setTimeout: (fn) => setTimeout(fn, 1)
  });

  await Pont.horsLigne('h');
  ok.equal(storage.getItem(`gym-ready-images-ok-${LOT}-h`), null, 'pas de marqueur si un fichier échoue');
  ok.equal(stats.deleteCalls.length, 0, 'anciens caches conservés');
});

test('localStorage en erreur : ne casse jamais horsLigne', async () => {
  const { caches } = creerCaches();
  const badStorage = {
    getItem() { throw new Error('SecurityError'); },
    setItem() { throw new Error('QuotaExceededError'); },
    removeItem() { throw new Error('SecurityError'); }
  };
  let count = 0;
  const Pont = chargerIphone({
    caches,
    localStorage: badStorage,
    fetch: async () => { count++; return { ok: true }; },
    EX: PETIT_EX,
    SEANCES: []
  });

  await Pont.horsLigne('h');
  ok.ok(count > 0);
});

test('concurrence : deux appels simultanés pour le même sexe partagent un seul pool de 6 workers', async () => {
  const { caches } = creerCaches();
  const storage = creerStorage();
  let inFlight = 0, maxInFlight = 0, totalFetches = 0;
  const Pont = chargerIphone({
    caches,
    localStorage: storage,
    fetch: async (u) => {
      totalFetches++;
      inFlight++;
      if (inFlight > maxInFlight) maxInFlight = inFlight;
      await new Promise((r) => setTimeout(r, 2));
      inFlight--;
      return { ok: true, url: u };
    },
    EX: PETIT_EX,
    SEANCES: [{ slots: [{ alt: ['dips'] }] }]
  });

  const p1 = Pont.horsLigne('h');
  const p2 = Pont.horsLigne('h');
  ok.equal(p1, p2, 'même promesse réutilisée');
  await Promise.all([p1, p2]);
  ok.ok(maxInFlight <= 6, `maxInFlight=${maxInFlight} doit être <= 6`);
  ok.equal(maxInFlight, 6, 'le pool de 6 workers est bien utilisé');
  /* 35 barres + 6 img + 5 anim + 18 gestes3d = 64 fichiers uniques, jamais doublés */
  ok.equal(totalFetches, 64);
});

test('changement de sexe en cours de synchro : annule la synchro précédente et termine la nouvelle', async () => {
  const { caches } = creerCaches();
  const storage = creerStorage();
  const fetchedF = [];
  let triggerSwitch;
  const startedH = new Promise((r) => { triggerSwitch = r; });
  let hCount = 0;
  const Pont = chargerIphone({
    caches,
    localStorage: storage,
    fetch: async (u, opts) => {
      if (u.includes('_h.webp') || u.includes('/h')) {
        hCount++;
        if (hCount === 1) triggerSwitch();
      }
      await new Promise((resolve, reject) => {
        const t = setTimeout(resolve, 10);
        if (opts && opts.signal) {
          if (opts.signal.aborted) { clearTimeout(t); return reject(Object.assign(new Error('Aborted'), { name: 'AbortError' })); }
          opts.signal.addEventListener('abort', () => { clearTimeout(t); reject(Object.assign(new Error('Aborted'), { name: 'AbortError' })); }, { once: true });
        }
      });
      if (u.includes('_f.webp') || u.includes('/f') || u.includes('corps_f.js')) fetchedF.push(u);
      return { ok: true, url: u };
    },
    EX: PETIT_EX,
    SEANCES: [{ slots: [{ alt: ['dips'] }] }]
  });

  const pH = Pont.horsLigne('h');
  await startedH;
  const pF = Pont.horsLigne('f');
  await Promise.all([pH, pF]);

  ok.equal(storage.getItem(`gym-ready-images-ok-${LOT}-h`), null, 'synchro h annulée ne doit pas écrire son marqueur');
  ok.equal(storage.getItem(`gym-ready-images-ok-${LOT}-f`), '1', 'synchro f terminée écrit son marqueur');
  ok.ok(fetchedF.length > 0);
});

test('ordre de file en 4 niveaux : barres et programme actif (img+anim) avant catalogue restant puis gestes3d', async () => {
  /* Charger le vrai catalogue EX (avec trois.js pour .fixe) pour vérifier la parité complète */
  const g = vm.createContext({ localStorage: { getItem: () => '{"reg":{"langue":"fr"}}' }, Set, Object });
  for (const f of ['data.js', 'corps.js', 'catalogue.js', 'trois.js']) vm.runInContext(fs.readFileSync(path.join(R, f), 'utf8'), g, { filename: f });
  const VRAI_EX = vm.runInContext('EX', g);

  const attendu = new Set();
  for (let p = 1; p < 8; p++) for (let n = 0; n <= p; n++) attendu.add(`barres/cycle-${n}-${p}.webp`);
  for (const [id, e] of Object.entries(VRAI_EX)) {
    if (e.a || e.fixe) attendu.add(`img/${id}_h.webp`);
    if (e.a) attendu.add(`anim/${id}_h.webp`);
  }
  attendu.add('gestes3d/corps_h.js');
  attendu.add('gestes3d/formes.js');
  for (let i = 0; i < 16; i++) attendu.add(`gestes3d/h${i}.js`);

  const { caches } = creerCaches();
  const storage = creerStorage();
  const ordre = [];
  const Pont = chargerIphone({
    caches,
    localStorage: storage,
    fetch: async (u) => { ordre.push(u); return { ok: true, url: u }; },
    EX: VRAI_EX,
    SEANCES: [{ slots: [{ alt: ['dips', 'curl_halt'], ss: 'planche' }] }]
  });

  await Pont.horsLigne('h');

  /* Pas de doublons et parité complète avec tout le catalogue */
  ok.equal(new Set(ordre).size, ordre.length, 'aucun doublon dans la file');
  ok.equal(ordre.length, attendu.size, 'parité complète avec tous les fichiers hors ligne');
  for (const u of attendu) ok.ok(ordre.includes(u), 'fichier manquant : ' + u);

  const prioIds = new Set(['dips', 'curl_halt', 'planche', 'squat', 'couche', 'deadlift']);
  const tierOf = (u) => {
    if (u.startsWith('barres/')) return 1;
    if (u.startsWith('gestes3d/')) return 4;
    const m = /^(img|anim)\/(.+)_h\.webp$/.exec(u);
    ok.ok(m, 'URL inattendue : ' + u);
    if (prioIds.has(m[2])) return 1;
    return m[1] === 'img' ? 2 : 3;
  };

  let maxTierVu = 0;
  for (const u of ordre) {
    const t = tierOf(u);
    ok.ok(t >= maxTierVu, `${u} (niveau ${t}) apparaît après un fichier de niveau ${maxTierVu}`);
    maxTierVu = t;
  }

  const idxDipsImg = ordre.indexOf('img/dips_h.webp');
  const idxDipsAnim = ordre.indexOf('anim/dips_h.webp');
  const idxAutreImg = ordre.findIndex((u) => tierOf(u) === 2);
  const idxAutreAnim = ordre.findIndex((u) => tierOf(u) === 3);
  const idxGeste = ordre.findIndex((u) => tierOf(u) === 4);

  ok.ok(idxDipsImg >= 0 && idxDipsAnim >= 0);
  ok.ok(idxDipsImg < idxAutreImg && idxDipsAnim < idxAutreImg, 'img et anim du programme actif avant le reste du catalogue');
  ok.ok(idxAutreImg < idxAutreAnim, 'img restantes avant anim restantes');
  ok.ok(idxAutreAnim < idxGeste, 'anim restantes avant gestes3d');
  ok.equal(ordre.filter((u) => u.startsWith('gestes3d/')).length, 18);
});

test('sw.js : ouvre chaque cache une seule fois, utilise un Set pour FICHIERS et conserve le repli hors ligne', async () => {
  ok.match(SW_SRC, /new Set\(FICHIERS\)/, 'sw.js doit utiliser un Set pour FICHIERS');
  ok.doesNotMatch(SW_SRC, /FICHIERS\.includes\(/, 'sw.js ne doit plus scanner FICHIERS linéairement');

  const { caches, stats } = creerCaches();
  const listeners = {};
  const networkResponses = new Map();
  let failNetwork = false;

  const ctx = vm.createContext({
    caches,
    URL,
    Set,
    Map,
    Promise,
    Error,
    location: { href: 'https://example.com/gym/sw.js', origin: 'https://example.com' },
    self: {
      addEventListener(type, fn) { listeners[type] = fn; },
      skipWaiting: () => Promise.resolve(),
      clients: { claim: () => Promise.resolve() }
    },
    fetch: async (req) => {
      if (failNetwork) throw new Error('offline');
      const u = typeof req === 'string' ? req : req.url;
      const body = networkResponses.get(u) || `body:${u}`;
      return { ok: true, body, clone() { return { ok: true, body }; } };
    }
  });
  vm.runInContext(SW_SRC, ctx, { filename: 'sw.js' });

  const dispatchFetch = (url) => {
    let respPromise = null;
    listeners.fetch({
      request: { method: 'GET', url },
      respondWith(p) { respPromise = p; }
    });
    return respPromise;
  };

  /* Plusieurs requêtes GET vers APP et IMAGES */
  const r1 = await dispatchFetch('https://example.com/gym/app.js');
  const r2 = await dispatchFetch('https://example.com/gym/style.css');
  const r3 = await dispatchFetch('https://example.com/gym/app.js');
  const r4 = await dispatchFetch('https://example.com/gym/img/squat_h.webp');
  const r5 = await dispatchFetch('https://example.com/gym/anim/squat_h.webp');
  const r6 = await dispatchFetch('https://example.com/gym/img/squat_h.webp');

  ok.equal(r1.body, r3.body);
  ok.equal(r4.body, r6.body);
  ok.ok(r2.ok && r5.ok);

  const appOpens = stats.openCalls.filter((n) => n.startsWith('gym-ready-app-'));
  const imgOpens = stats.openCalls.filter((n) => n.startsWith('gym-ready-images-'));
  ok.equal(appOpens.length, 1, 'caches.open appelé une seule fois pour APP');
  ok.equal(imgOpens.length, 1, 'caches.open appelé une seule fois pour IMAGES');

  /* Repli hors ligne quand fetch échoue sur un fichier absent du cache courant mais présent ailleurs */
  const oldCache = await caches.open('gym-ready-images-ancien');
  await oldCache.put('https://example.com/gym/img/couche_h.webp', { ok: true, body: 'fallback-old-cache' });
  failNetwork = true;
  const rFallback = await dispatchFetch('https://example.com/gym/img/couche_h.webp');
  ok.equal(rFallback.body, 'fallback-old-cache', 'repli caches.match(e.request) préservé');

  /* Si absent partout et réseau coupé : rejette */
  await ok.rejects(() => dispatchFetch('https://example.com/gym/img/inexistant_h.webp'), /offline/);
});
