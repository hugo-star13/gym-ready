'use strict';
/* Parcours réels : ouvre l'app (donc app.js) dans un navigateur, avec des appuis sur les boutons.
   Demande Playwright et un Chrome ou Chromium (variable CHROME pour en désigner un). Sans eux, ces essais sont sautés. */
const test = require('node:test'), ok = require('node:assert/strict'), fs = require('fs'), path = require('path'), http = require('http');
const R = path.join(__dirname, '..');
let pw = null; try { pw = require('playwright'); } catch (e) {}
const lance = async () => { for (const o of [{ executablePath: process.env.CHROME }, {}, { executablePath: '/usr/bin/google-chrome' }, { channel: 'chrome' }]) { if ('executablePath' in o && !o.executablePath) continue; try { return await pw.chromium.launch(o); } catch (e) {} } return null; };
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml' };
const servir = () => new Promise((fini) => { const s = http.createServer((q, r) => { const f = path.join(R, path.normalize(decodeURIComponent(q.url.split('?')[0])).replace(/\/$/, '/index.html')); fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); r.end(b); }); }).listen(0, '127.0.0.1', () => fini(s)); });
const PROGRAMME = JSON.stringify({ format: 'programme-muscu', version: 1, nom: 'Essai', seances: [{ nom: 'Haut', jour: 'lundi', exercices: [{ nom: 'Développé couché barre', unite: 'reps', series: [{ min: 8, max: 12 }, { min: 8, max: 12 }, { min: 8, max: 12 }], pause: 60, charge: 'meme' }] }], remarques: [] });

let serveur, nav, saute = 'Playwright ou Chrome absent';
test.before(async () => { if (!pw) return; nav = await lance(); if (!nav) return; serveur = await servir(); saute = false; });
test.after(async () => { if (nav) await nav.close(); if (serveur) serveur.close(); });

async function ouvrirApp() {
  const c = await nav.newContext({ viewport: { width: 390, height: 844 }, locale: 'fr-FR', reducedMotion: 'reduce', serviceWorkers: 'block' }), g = await c.newPage(), erreurs = [];
  g.on('pageerror', (e) => erreurs.push(e.message));
  await g.clock.install({ time: new Date('2026-12-21T10:00:00Z') });
  await g.goto(`http://127.0.0.1:${serveur.address().port}/index.html`);
  const appui = async (s) => { await g.locator(s).first().click(); await g.clock.runFor(1000); };
  const lire = () => g.evaluate(() => JSON.parse(localStorage.getItem('gym-ready')));
  await appui('[data-a=importprog]'); await g.fill('#rep', PROGRAMME); await appui('[data-a=verifier]'); await appui('[data-a=ajouterI]');
  const demarrer = async () => { for (let i = 0; i < 3 && !await g.locator('[data-a=nav]').count(); i++) await appui('.ret'); await appui('[data-a=nav][data-v=acc]'); await appui('[data-a=demarrer], [data-a=voir]'); if (!await g.locator('[data-a=commencer]').count()) await appui('[data-a=demarrer]'); };
  const serie = async (kg) => { if (await g.locator('[data-a=finpause]').count()) await appui('[data-a=finpause]'); else await appui('[data-a=commencer]'); await g.fill('#kg', String(kg)); await g.clock.fastForward(40000); await appui('[data-a=valider]'); };
  return { c, g, appui, lire, demarrer, serie, erreurs };
}

test('importer un programme, faire trois séries, terminer, corriger, rouvrir l’historique', async (t) => {
  if (saute) return t.skip(saute);
  const { c, g, appui, lire, demarrer, serie, erreurs } = await ouvrirApp();
  await demarrer(); await serie(40); await serie(40); await serie(40);
  if (await g.locator('.encart-fin[open]').count()) await appui('.encart-fin button >> nth=-1');
  let S = await lire();
  ok.equal(S.w, null); ok.deepEqual(S.hist[0].ex[0].s.map((s) => s.kg), [40, 40, 40]);
  await appui('[data-a=hcorr]'); await g.fill('#hkg', '42,5'); await appui('[data-a=henr]');
  await appui('[data-a=nav][data-v=acc]'); await appui('[data-a=nav][data-v=hist]'); await appui('[data-a=bilan]');
  S = await lire(); ok.deepEqual(S.hist[0].ex[0].s.map((s) => s.kg), [42.5, 40, 40]);
  ok.match(await g.locator('.bl').first().innerText(), /42,5/);
  ok.deepEqual(erreurs, []); await c.close();
});

test('séance oubliée 48 h : reprendre ou terminer, l’absence ne compte nulle part', async (t) => {
  if (saute) return t.skip(saute);
  for (const choix of ['reprise', 'oubfin', 'echap']) {
    const { c, g, appui, lire, demarrer, serie, erreurs } = await ouvrirApp();
    await demarrer(); await serie(40); await g.clock.fastForward(48 * 36e5); await g.clock.runFor(6000);
    ok.match(await g.locator('#modale h2').innerText(), /Séance commencée le/);
    if (choix === 'echap') { await g.keyboard.press('Escape'); await g.clock.runFor(1000); } else await appui(`#modale [data-a=${choix}]`);
    let S = await lire();
    if (choix !== 'oubfin') {
      const ecoule = (await g.evaluate(() => Date.now()) - S.w.t - S.w.absent) / 1000; ok.ok(ecoule < 300, choix + ' : chrono ' + ecoule);
      ok.equal(S.w.rest, null); await serie(40); await appui('[data-a=finpause]'); await appui('[data-a=finir]'); await appui('#modale [data-a=mok]'); S = await lire();
    }
    const h = S.hist[0];
    ok.ok(h.dur > 0 && h.dur < 600, choix + ' : durée ' + h.dur); ok.ok(h.tp < 600 && h.tw < 600, choix + ' : pause ' + h.tp + ', travail ' + h.tw);
    ok.equal(h.ex[0].s.length, choix === 'oubfin' ? 1 : 2);
    ok.deepEqual(erreurs, []); await c.close();
  }
});

test('absence de 3 h : pas de question ; « Terminer » arrête la durée à la dernière série, une série de plus la compte', async (t) => {
  if (saute) return t.skip(saute);
  for (const reprend of [false, true]) {
    const { c, g, appui, lire, demarrer, serie, erreurs } = await ouvrirApp();
    await demarrer(); await serie(40); await g.clock.fastForward(3 * 36e5); await g.clock.runFor(6000);
    ok.equal(await g.locator('#modale[open]').count(), 0);
    if (reprend) await serie(40);
    await appui('[data-a=finpause]'); await appui('[data-a=finir]'); await appui('#modale [data-a=mok]');
    const h = (await lire()).hist[0];
    ok.ok(reprend ? h.dur > 3 * 3600 : h.dur < 600, 'durée ' + h.dur);
    ok.deepEqual(erreurs, []); await c.close();
  }
});

test('3 h d’arrêt, « Fin de pause », terminer : la pause d’après la dernière série ne compte pas', async (t) => {
  if (saute) return t.skip(saute);
  const { c, g, appui, lire, demarrer, serie, erreurs } = await ouvrirApp();
  await demarrer(); await serie(40); await serie(40); await g.clock.fastForward(3 * 36e5); await appui('[data-a=finpause]');
  await appui('[data-a=finir]'); await appui('#modale [data-a=mok]');
  const h = (await lire()).hist[0]; ok.ok(h.tp + h.tw <= h.dur, `pause ${h.tp} + travail ${h.tw} > durée ${h.dur}`); ok.ok(h.tp < 60, 'pause ' + h.tp);
  ok.deepEqual(erreurs, []); await c.close();
});

test('alerte de charge restée ouverte 48 h : « Oui » ne valide pas, la question de l’absence passe d’abord', async (t) => {
  if (saute) return t.skip(saute);
  for (const attendre of [true, false]) {
    const { c, g, appui, lire, demarrer, serie, erreurs } = await ouvrirApp();
    await demarrer(); await serie(40); await serie(600); ok.match(await g.locator('#modale h2').innerText(), /600 kg/);
    if (attendre) { await g.clock.fastForward(48 * 36e5); await g.clock.runFor(6000); } else await g.clock.setSystemTime(await g.evaluate(() => Date.now()) + 48 * 36e5); /* sans laisser passer la veille des 5 s */
    if (!attendre && await g.locator('#modale [data-a=mok]').count()) await appui('#modale [data-a=mok]');
    ok.match(await g.locator('#modale h2').innerText(), /Séance commencée le/);
    await appui('#modale [data-a=reprise]'); await appui('[data-a=finir]'); await appui('#modale [data-a=mok]');
    const h = (await lire()).hist[0]; ok.equal(h.ex[0].s.length, 1); ok.ok(h.dur < 600, 'durée ' + h.dur);
    ok.deepEqual(erreurs, []); await c.close();
  }
});

test('types de série W/D/F, 3 drops sur la 1re série et correction historique', async (t) => {
  if (saute) return t.skip(saute);
  const { c, g, appui, lire, demarrer, erreurs } = await ouvrirApp();
  const val = async (kg) => {
    if (await g.locator('[data-a=finpause]').count()) await appui('[data-a=finpause]');
    else if (await g.locator('[data-a=commencer]').count()) await appui('[data-a=commencer]');
    await g.fill('#kg', String(kg)); await g.clock.fastForward(40000); await appui('[data-a=valider]');
  };
  await demarrer();
  await appui('[data-a=commencer]');
  await appui('.panneau [data-a=typeset]'); /* N -> W */
  await val(20);
  await val(40);
  for (const kg of [30, 25, 20]) {
    if (await g.locator('[data-a=finpause]').count()) await appui('[data-a=finpause]');
    await appui('[data-a=ajdrop]');
    await val(kg);
  }
  if (await g.locator('[data-a=finpause]').count()) await appui('[data-a=finpause]');
  await appui('.panneau [data-a=typeset]'); await appui('.panneau [data-a=typeset]'); await appui('.panneau [data-a=typeset]'); /* N -> W -> D -> F */
  await val(40);
  if (await g.locator('.encart-fin[open]').count()) await appui('.encart-fin button >> nth=-1');
  else { await appui('[data-a=finir]'); await appui('#modale [data-a=mok]'); }
  let h = (await lire()).hist[0];
  ok.deepEqual(h.ex[0].s.map((s) => s.t || 'n'), ['w', 'n', 'd', 'd', 'd', 'f']);
  await appui('[data-a=hcorr]'); await appui('[data-a=htype]'); await appui('[data-a=htype]'); await appui('[data-a=henr]');
  h = (await lire()).hist[0];
  ok.equal(h.ex[0].s[0].t, 'f');
  ok.deepEqual(erreurs, []); await c.close();
});

test('circuit de 3 exercices mixtes dans l’éditeur puis en séance', async (t) => {
  if (saute) return t.skip(saute);
  const { c, g, appui, lire, erreurs } = await ouvrirApp();
  await appui('[data-a=nav][data-v=prog]');
  await appui('[data-a=creerprog]');
  await appui('[data-a=prendreE][data-v=couche]');
  await g.locator('input').first().fill('Planche avant-bras'); await g.clock.runFor(200);
  await appui('[data-a=prendreE][data-v=planche]');
  await g.locator('input').first().fill('Rowing barre'); await g.clock.runFor(200);
  await appui('[data-a=prendreE]');
  await appui('[data-a=ajsel]');
  await appui('[data-a=placeE]'); await appui('[data-a=lier]'); await appui('[data-a=lier]'); await appui('[data-a=remonter]');
  await appui('[data-a=finiS]');
  if (await g.locator('[data-a=utiliser]').count()) await appui('[data-a=utiliser]');
  await appui('[data-a=nav][data-v=acc]');
  await appui('[data-a=demarrer], [data-a=voir]');
  if (await g.locator('[data-a=demarrer]').count()) await appui('[data-a=demarrer]');
  if (await g.locator('[data-a=passerech]').count()) await appui('[data-a=passerech]');
  if (await g.locator('[data-a=commencer]').count()) await appui('[data-a=commencer]');
  for (let i = 0; i < 3; i++) {
    if (await g.locator('#kg').count()) await g.fill('#kg', '20');
    await g.clock.fastForward(40000); await appui('[data-a=valider]');
    if (i < 2) ok.equal(await g.locator('[data-a=finpause]').count(), 0);
    else ok.equal(await g.locator('[data-a=finpause]').count(), 1);
  }
  await appui('[data-a=finpause]');
  await appui('[data-a=finir]'); await appui('#modale [data-a=mok]');
  const h = (await lire()).hist[0];
  ok.equal(h.ex.length, 3);
  ok.deepEqual(erreurs, []); await c.close();
});
