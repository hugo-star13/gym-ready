'use strict';
/* « c’est bien ça ? » : fermer l’alerte (Échap, retour, appui à côté) ne doit jamais confirmer la charge.
   app.js ne se charge pas sans navigateur : on exécute ses deux actions et on vérifie ce qui les déclenche. */
const test = require('node:test'),
  ok = require('node:assert/strict'),
  fs = require('fs'),
  path = require('path');
const app = fs.readFileSync(path.join(__dirname, '..', 'app.js'), 'utf8');

test('fermer une alerte lance « non », jamais « oui »', () => {
  const lignes = app.match(
    /mok\(\) \{[^}]*\}, malt\(\) \{[^}]*\}, mno\(\) \{[^}]*\}/
  );
  ok.ok(lignes, 'actions de la fenêtre introuvables');
  let oui = 0,
    non = 0;
  const A = new Function('M', 'fermer', `return ({ ${lignes[0]} });`)(
    { fn: () => oui++, non: () => non++ },
    () => {}
  );
  A.mno();
  ok.deepEqual([oui, non], [0, 1]);
  ok.match(
    app,
    /addEventListener\('cancel', \(e\) => \{ e\.preventDefault\(\); A\.mno\(\); \}\)/,
    'Échap et retour'
  );
  ok.match(
    app,
    /e\.target\.id === 'modale'\) return A\.mno\(\);/,
    'appui à côté'
  );
});

test('toute alerte de charge met « Corriger » en bouton principal', () => {
  const alertes = app.split('\n').filter((l) => l.includes('c’est bien ça ?'));
  ok.equal(alertes.length, 3);
  for (const l of alertes) ok.match(l, /inverse: 1,.*no: L`Corriger`/);
  ok.match(
    app,
    /data-a="\$\{m\.inverse \? 'mno' : 'mok'\}">\$\{m\.inverse \? m\.no : m\.ok\}/
  );
});

test('un double appui ne confirme pas : « oui » attend un instant sur une alerte de charge', () => {
  const src = app.match(/const tropTot = [^\n]*;/);
  ok.ok(src);
  let t = 0;
  const trop = (M) =>
    new Function('M', 'performance', `${src[0]} return tropTot;`)(M, {
      now: () => t
    });
  t = 100;
  ok.equal(trop({ inverse: 1, t0: 0 })('mok'), true);
  ok.equal(trop({ inverse: 1, t0: 0 })('mno'), false);
  ok.equal(trop({ t0: 0 })('mok'), false);
  t = 700;
  ok.equal(trop({ inverse: 1, t0: 0 })('mok'), false);
  ok.match(app, /!tropTot\(b\.dataset\.a\)[^\n]*A\[b\.dataset\.a\]/);
});
