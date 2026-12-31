/* L'app s'ouvre sans réseau. LOT change seulement quand une image change (tests/ donne la valeur) : une mise à jour ne les recharge pas pour rien. À chaque version : changer VERSION ici et dans app.js, et écrire les nouveautés (tests/ le vérifie). */
const VERSION = '0.1.9',
  LOT = '13149f7a',
  APP = 'gym-ready-app-' + VERSION,
  IMAGES = 'gym-ready-images-' + LOT;
const FICHIERS = [
  './',
  'index.html',
  'police.css',
  'style.css',
  'disque.css',
  'iphone.css',
  'accueil.css',
  'anim3d.css',
  'aide3d.css',
  'fin.css',
  'defile.css',
  'perso3d.js',
  'anim3d.js',
  'aide3d.js',
  'data.js',
  'programmes.js',
  'corps.js',
  'catalogue.js',
  'trois.js',
  'langue.js',
  'langues/en.js',
  'langues/pl.js',
  'logic.js',
  'nouveautes.js',
  'streak.js',
  'disques.js',
  'fin.js',
  'passages.js',
  'iphone.js',
  'app.js',
  'import.js',
  'mots-cles.js',
  'recherche.js',
  'glisser.js',
  'editeur.js',
  'centre.js',
  'defile.js',
  'manifest.webmanifest',
  'icons/icone-180.png',
  'icons/icone-192.png',
  'icons/icone-512.png'
];
self.addEventListener('install', (e) =>
  e.waitUntil(
    (async () => {
      const c = await caches.open(APP);
      await Promise.all(
        FICHIERS.map(async (f) => {
          const r = await fetch(f, { cache: 'reload' });
          if (!r.ok) throw Error(f);
          await c.put(f, r);
        })
      );
      await self.skipWaiting();
    })()
  )
);
/* ne toucher qu'à ses propres copies : d'autres apps partagent la même adresse. Les anciennes images restent jusqu'à ce que les nouvelles soient toutes là (horsLigne, iphone.js) */
self.addEventListener('activate', (e) =>
  e.waitUntil(
    (async () => {
      for (const n of await caches.keys())
        if (/^gym-ready-app-/.test(n) && n !== APP) await caches.delete(n);
      await self.clients.claim();
    })()
  )
);
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url),
    base = new URL('./', location.href).pathname;
  if (
    e.request.method !== 'GET' ||
    u.origin !== location.origin ||
    !u.pathname.startsWith(base)
  )
    return;
  const f = u.pathname.slice(base.length) || './',
    nom = /^(img|anim|barres|gestes3d)\//.test(f)
      ? IMAGES
      : FICHIERS.includes(f)
        ? APP
        : null;
  if (!nom) return;
  e.respondWith(
    (async () => {
      const c = await caches.open(nom),
        g = await c.match(f);
      if (g) return g;
      let r;
      try {
        r = await fetch(e.request);
      } catch (x) {
        const v = await caches.match(e.request);
        if (v) return v;
        throw x;
      }
      if (r.ok) c.put(f, r.clone()).catch(() => {});
      return r;
    })()
  );
});
