'use strict';
/* Tests unitaires de la rotation 3D programmée (anim3d.js) et de l’aide (aide3d.js). Aucune dépendance. */
const test = require('node:test'), ok = require('node:assert/strict'), fs = require('fs'), path = require('path'), vm = require('vm');
const R = path.join(__dirname, '..');

function chargerDirect() {
  const ecoutes = {};
  const stock = {};
  const events = [];
  const doc = {
    addEventListener(type, fn) { (ecoutes[type] = ecoutes[type] || []).push(fn); },
    dispatchEvent(e) { events.push(e.type); for (const fn of ecoutes[e.type] || []) fn(e); },
    head: { append() {} },
    body: { append() {} }
  };
  const draws = [];
  const Perso3D = {
    creer() {
      return {
        vivant: true,
        pret: () => true,
        info: () => ({ images: 14, boucle: false }),
        dessiner(_ctx, id, _sexe, _x, a, h) { draws.push({ id, a, h }); return true; }
      };
    }
  };
  const ctx = vm.createContext({
    window: {},
    document: doc,
    Event: class Event { constructor(type) { this.type = type; } },
    Perso3D,
    performance: { now: () => 0 },
    localStorage: { getItem: (k) => stock[k] || null, setItem: (k, v) => { stock[k] = String(v); } },
    console
  });
  vm.runInContext(fs.readFileSync(path.join(R, 'anim3d.js'), 'utf8'), ctx, { filename: 'anim3d.js' });
  vm.runInContext(fs.readFileSync(path.join(R, 'aide3d.js'), 'utf8'), ctx, { filename: 'aide3d.js' });
  const Direct = vm.runInContext('Direct', ctx);
  const Aide3D = vm.runInContext('Aide3D', ctx);
  const fauxCanvas = (sel = '.grand3') => ({
    tagName: 'CANVAS',
    getContext: () => ({}),
    closest: (q) => q.split(',').some((s) => s.trim() === sel) ? {} : null
  });
  return { Direct, Aide3D, fauxCanvas, draws, events, stock };
}

test('Direct : tourner, incliner, remettre et redessiner en mouvement réduit', () => {
  const { Direct, fauxCanvas, draws, events, stock } = chargerDirect();
  const c = fauxCanvas('.grand3');
  ok.equal(Direct.dessiner(c, 'squat', 'h', 0, 14), true);
  ok.equal(Direct.tourne(c), false);

  /* rotation à gauche puis à droite */
  const g1 = Direct.tourner(c, -1);
  ok.ok(Math.abs(g1.a - Math.PI / 6) < 1e-6);
  ok.equal(Direct.tourne(c), true);
  ok.equal(events[events.length - 1], 'perso-tourne');
  ok.equal(JSON.parse(stock['aide-tourner']).su, true);

  /* le redessin consomme le changement d’angle */
  Direct.dessiner(c, 'squat', 'h', 0, 14);
  ok.equal(Direct.tourne(c), false);
  ok.ok(Math.abs(draws[draws.length - 1].a - Math.PI / 6) < 1e-6);

  /* rotation à droite revient à 0 */
  const g2 = Direct.tourner(c, 1);
  ok.ok(Math.abs(g2.a) < 1e-6);
  ok.equal(Direct.tourne(c), true);

  /* inclinaison bornée entre BAS et HAUT */
  let g;
  for (let i = 0; i < 10; i++) g = Direct.incliner(c, 1);
  ok.equal(g.h, Direct.HAUT);
  for (let i = 0; i < 15; i++) g = Direct.incliner(c, -1);
  ok.equal(g.h, Direct.BAS);

  /* remise de face */
  Direct.dessiner(c, 'squat', 'h', 0, 14);
  ok.equal(Direct.tourne(c), false);
  const g0 = Direct.remettre(c);
  ok.deepEqual(g0, Direct.FACE);
  ok.equal(Direct.tourne(c), true);
});

test('Direct : les méthodes acceptent un conteneur .an et ignorent un canvas non initialisé', () => {
  const { Direct, fauxCanvas } = chargerDirect();
  const c = fauxCanvas('.vis .an');
  const conteneur = { tagName: 'DIV', querySelector: () => c };
  ok.equal(Direct.tourner(conteneur, 1), null);
  Direct.dessiner(c, 'couche', 'h', 0, 14);
  const g = Direct.tourner(conteneur, 1);
  ok.ok(Math.abs(g.a + Math.PI / 6) < 1e-6);
  ok.deepEqual(Direct.angle(conteneur), g);
});
