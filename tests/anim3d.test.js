/* node --test : chargement 3D (128 paquets, formes séparées, cache LRU borné, attente nettoyée). */
const test = require('node:test'), ok = require('node:assert/strict'), fs = require('fs'), path = require('path'), vm = require('vm');
const R = path.join(__dirname, '..'), DIR = path.join(R, 'gestes3d');

function chargerDirect(opts = {}) {
  const chargees = [];
  const win = {};
  const doc = {
    addEventListener() {},
    createElement(tag) {
      ok.equal(tag, 'script');
      return { src: '', remove() {} };
    },
    head: {
      append(el) {
        chargees.push(el.src);
        const fichier = path.join(R, el.src);
        const delai = opts.async ? (fn) => setImmediate(fn) : (fn) => queueMicrotask(fn);
        delai(() => {
          if (!fs.existsSync(fichier)) { el.onerror && el.onerror(); return; }
          const code = fs.readFileSync(fichier, 'utf8');
          vm.runInNewContext(code, { G3D: win.G3D, window: win });
          el.onload && el.onload();
        });
      }
    }
  };
  const prevWin = global.window, prevDoc = global.document;
  global.window = win; global.document = doc;
  delete require.cache[require.resolve('../anim3d.js')];
  const Direct = require('../anim3d.js');
  const nettoyer = () => {
    if (prevWin === undefined) delete global.window; else global.window = prevWin;
    if (prevDoc === undefined) delete global.document; else global.document = prevDoc;
  };
  return { Direct, chargees, nettoyer };
}

test('gestes3d contient 288 fichiers plats et 1105 exercices par sexe', () => {
  const fichiers = fs.readdirSync(DIR).sort();
  ok.equal(fichiers.length, 288);
  ok.ok(fichiers.includes('corps_h.js'));
  ok.ok(fichiers.includes('corps_f.js'));
  ok.ok(!fichiers.includes('formes.js'));
  for (let i = 0; i < 30; i++) ok.ok(fichiers.includes(`forme_${i}.js`), `forme_${i}.js`);
  for (const s of ['h', 'f']) {
    let total = 0;
    for (let i = 0; i < 128; i++) {
      const f = `${s}${i}.js`;
      ok.ok(fichiers.includes(f), f);
      let cap = null;
      vm.runInNewContext(fs.readFileSync(path.join(DIR, f), 'utf8'), { G3D: (n, c) => { cap = { n, c }; } });
      ok.equal(cap.n, `${s}${i}`);
      total += Object.keys(cap.c).length;
    }
    ok.equal(total, 1105);
  }
});

test('Direct.lire : cache LRU borné à 8 paquets et 16 formes, corps épinglés, attente vidée', async () => {
  const { Direct, chargees, nettoyer } = chargerDirect();
  try {
  const { corps, paquets, formes, attente } = Direct.essai;

  /* Collecter des exercices couvrant au moins 20 paquets distincts et au moins 20 formes distinctes */
  const parPaquet = new Map(), parForme = new Map();
  for (let i = 0; i < 128; i++) {
    let cap = null;
    vm.runInNewContext(fs.readFileSync(path.join(DIR, `h${i}.js`), 'utf8'), { G3D: (_, c) => { cap = c; } });
    for (const [k, g] of Object.entries(cap)) {
      if (!parPaquet.has(i)) parPaquet.set(i, k);
      for (const p of g.pieces) if (p[1][0] === 'r' && !parForme.has(p[1][1])) parForme.set(p[1][1], k);
    }
  }
  ok.ok(parPaquet.size >= 20);
  ok.ok(parForme.size >= 20);

  /* Charger les deux corps : doivent rester épinglés */
  await Direct.lire('corps_h');
  await Direct.lire('corps_f');
  ok.equal(corps.size, 2);
  ok.equal(Object.keys(attente).length, 0);

  /* Charger 20 exercices de paquets distincts séquentiellement */
  const exosPaquets = [...parPaquet.values()].slice(0, 20);
  for (const exo of exosPaquets) {
    const g = await Direct.lire(exo);
    ok.ok(g && Array.isArray(g.pieces), exo);
    ok.ok(paquets.size <= 8, `paquets.size=${paquets.size} > 8`);
    ok.ok(formes.size <= 16, `formes.size=${formes.size} > 16`);
    ok.equal(Object.keys(attente).length, 0);
  }
  ok.equal(paquets.size, 8);
  ok.equal(corps.size, 2);

  /* Vérifier la promotion LRU : relire le plus ancien paquet le garde lors de l'éviction suivante */
  const plusAncien = paquets.keys().next().value;
  const exoAncien = parPaquet.get(Number(plusAncien.slice(1)));
  const avantChargees = chargees.length;
  await Direct.lire(exoAncien);
  ok.equal(chargees.length, avantChargees, 'hit cache ne recharge pas le script');
  const exoNouveau = parPaquet.get(25);
  await Direct.lire(exoNouveau);
  ok.ok(paquets.has(plusAncien), 'le paquet promu par lecture LRU reste en cache');
  ok.equal(paquets.size, 8);

  /* Charger 20 exercices utilisant des formes distinctes : vérifie borne formes <= 16 et expansion 'r' -> 'm' */
  const exosFormes = [...new Set([...parForme.values()])].slice(0, 20);
  for (const exo of exosFormes) {
    const g = await Direct.lire(exo);
    ok.ok(g.pieces.every((p) => p[1][0] !== 'r'), `${exo} ne doit plus contenir de référence 'r'`);
    ok.ok(g.pieces.some((p) => p[1][0] === 'm'), `${exo} doit contenir au moins une forme 'm' résolue`);
    ok.ok(paquets.size <= 8, `paquets.size=${paquets.size} > 8`);
    ok.ok(formes.size <= 16, `formes.size=${formes.size} > 16`);
    ok.equal(Object.keys(attente).length, 0);
  }
  ok.equal(formes.size, 16);
  ok.equal(corps.size, 2);

  /* Charger un exercice multi-formes (sumo_kb_h) et vérifier qu'on ne charge pas formes.js */
  const avantSumo = chargees.length;
  const sumo = await Direct.lire('sumo_kb_h');
  ok.ok(sumo.pieces.every((p) => p[1][0] !== 'r'));
  ok.ok(chargees.slice(avantSumo).every((s) => !s.endsWith('formes.js')));
  ok.equal(Object.keys(attente).length, 0);

  /* Chargement concurrent de 20 exercices : aucun rejet malgré évictions, attente vide après règlement */
  const simultanes = [...parPaquet.values()].slice(30, 50);
  const res = await Promise.all(simultanes.map((e) => Direct.lire(e)));
  ok.equal(res.length, 20);
  ok.ok(paquets.size <= 8);
  ok.ok(formes.size <= 16);
  ok.equal(Object.keys(attente).length, 0);

  /* Erreur de chargement : attente nettoyée */
  await ok.rejects(() => Direct.lire('exercice_inexistant_h'));
  ok.equal(Object.keys(attente).length, 0);
  await ok.rejects(() => Direct.lire('corps_inexistant'));
  ok.equal(Object.keys(attente).length, 0);
  } finally {
    nettoyer();
  }
});
