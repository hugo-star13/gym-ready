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

async function espionnerSauvegarde(g) {
  await g.evaluate(() => {
    window.__writes = 0;
    const orig = Storage.prototype.setItem;
    if (!window.__origSetItem) {
      window.__origSetItem = orig;
      Storage.prototype.setItem = function (k, v) {
        if (k === 'gym-ready') window.__writes++;
        return orig.call(this, k, v);
      };
    }
  });
  return {
    raz: () => g.evaluate(() => { window.__writes = 0; }),
    nb: () => g.evaluate(() => window.__writes)
  };
}

test('saisies et boutons rapides : 5 actions en rafale ne font qu’une écriture après 400 ms', async (t) => {
  if (saute) return t.skip(saute);
  const { c, g, appui, lire, demarrer, serie, erreurs } = await ouvrirApp();
  const esp = await espionnerSauvegarde(g);
  await g.clock.pauseAt(new Date('2026-12-21T10:01:00Z'));
  const rafale = async (fn, msg) => {
    await esp.raz();
    await fn();
    ok.equal(await esp.nb(), 0, `${msg} ne doit pas écrire avant 400 ms`);
    await g.clock.runFor(400);
    ok.equal(await esp.nb(), 1, `${msg} doit regrouper en 1 écriture`);
  };

  /* Paramètres : #poids, pas, bascule, sexe */
  for (let i = 0; i < 3 && !await g.locator('[data-a=nav]').count(); i++) await appui('.ret');
  await appui('[data-a=nav][data-v=reg]');
  await rafale(async () => {
    for (const val of ['7', '72', '72,', '72,5', '73']) {
      await g.locator('#poids').fill(val);
      await g.clock.runFor(50);
    }
  }, '#poids');
  ok.equal((await lire()).reg.poids, 73);

  await rafale(async () => {
    for (let i = 0; i < 5; i++) {
      await g.locator('[data-a=pas][data-k=barre][data-v="1"]').click();
      await g.clock.runFor(50);
    }
  }, 'pas');
  ok.equal((await lire()).reg.barre, 5);

  await rafale(async () => {
    for (let i = 0; i < 5; i++) {
      await g.locator('[data-a=bascule][data-v=ech]').click();
      await g.clock.runFor(50);
    }
  }, 'bascule');
  ok.equal((await lire()).reg.ech, false);

  await rafale(async () => {
    for (const s of ['f', 'h', 'f', 'h', 'f']) {
      await g.locator(`[data-a=sexe][data-v=${s}]`).click();
      await g.clock.runFor(50);
    }
  }, 'sexe');
  ok.equal((await lire()).reg.sexe, 'f');

  /* Éditeur de programme : reposE, serieE, optE */
  await appui('[data-a=nav][data-v=home]');
  await appui('[data-a=progs]');
  await appui('[data-a=prog]');
  await appui('[data-a=seanceE]');
  await appui('[data-a=placeE]');

  await rafale(async () => {
    for (let i = 0; i < 5; i++) {
      await g.locator('[data-a=reposE][data-v="15"]').click();
      await g.clock.runFor(50);
    }
  }, 'reposE');
  ok.equal((await lire()).progs[0].seances[0].places[0].r, 135);

  await rafale(async () => {
    for (let i = 0; i < 5; i++) {
      await g.locator('[data-a=serieE][data-v="1"]').click();
      await g.clock.runFor(50);
    }
  }, 'serieE');
  ok.equal((await lire()).progs[0].seances[0].places[0].s.length, 8);

  await rafale(async () => {
    for (let i = 0; i < 5; i++) {
      await g.locator('[data-a=optE][data-v=warm]').click();
      await g.clock.runFor(50);
    }
  }, 'optE');

  /* Pause : ±15s (sec) et corrections (ckilos, creps, #ckg) */
  await appui('.ret');
  await demarrer();
  await serie(40);
  const finAvant = (await lire()).w.rest.end;

  await rafale(async () => {
    for (let i = 0; i < 5; i++) {
      await g.locator('[data-a=sec][data-v="15"]').click();
      await g.clock.runFor(50);
    }
  }, 'sec');
  ok.equal((await lire()).w.rest.end, finAvant + 75000);

  await appui('[data-a=corr]');
  await rafale(async () => {
    for (let i = 0; i < 5; i++) {
      await g.locator('[data-a=ckilos][data-v="1"]').click();
      await g.clock.runFor(50);
    }
  }, 'ckilos');
  ok.equal((await lire()).w.slots[0].data[0][0].kg, 65);

  await rafale(async () => {
    for (let i = 0; i < 5; i++) {
      await g.locator('[data-a=creps][data-v="1"]').click();
      await g.clock.runFor(50);
    }
  }, 'creps');
  ok.equal((await lire()).w.slots[0].data[0][0].reps, 13);

  await rafale(async () => {
    for (const val of ['6', '61', '62', '63', '64']) {
      await g.locator('#ckg').fill(val);
      await g.clock.runFor(50);
    }
  }, '#ckg');
  ok.equal((await lire()).w.slots[0].data[0][0].kg, 64);

  ok.deepEqual(erreurs, []); await c.close();
});

test('utiliser(), recuFichier(), pagehide et visibilitychange écrivent une seule fois et vident le délai', async (t) => {
  if (saute) return t.skip(saute);
  const { c, g, appui, lire, demarrer, serie, erreurs } = await ouvrirApp();
  const esp = await espionnerSauvegarde(g);
  await g.clock.pauseAt(new Date('2026-12-21T10:01:00Z'));

  /* utiliser() : 1 seule écriture synchrone */
  await appui('[data-a=copierprog]');
  await esp.raz();
  await g.locator('[data-a=utiliser]').click();
  ok.equal(await esp.nb(), 1, 'utiliser() doit écrire exactement une fois');
  await g.clock.runFor(500);
  ok.equal(await esp.nb(), 1, 'utiliser() ne doit pas laisser de timer en attente');

  /* recuFichier() : 1 seule écriture synchrone et noterProg() marque h.pg */
  const etat = await lire();
  const sid = etat.progs[0].seances[0].id, pl = etat.progs[0].seances[0].places[0];
  const sauvegarde = JSON.stringify({
    app: 'gym-ready',
    version: 2,
    hist: [{ sid, n: 'Haut', t: Date.parse('2026-12-20T10:00:00Z'), dur: 1800, tw: 600, tp: 600, ex: [{ id: pl.id, k: pl.k, o: [8, 12], s: [{ kg: 50, reps: 10 }] }], f: 2 }],
    reg: etat.reg,
    exos: etat.exos,
    progs: etat.progs,
    prog: etat.prog,
    alts: etat.alts
  });
  await g.evaluate((txt) => window.recuFichier(txt), sauvegarde);
  await esp.raz();
  await g.locator('#modale [data-a=mok]').click();
  ok.equal(await esp.nb(), 1, 'recuFichier() doit écrire exactement une fois');
  await g.clock.runFor(500);
  ok.equal(await esp.nb(), 1, 'recuFichier() ne doit pas laisser de timer en attente');
  ok.equal((await lire()).hist[0].pg, etat.progs[0].id, 'noterProg() doit noter h.pg après recuFichier()');

  /* pagehide vide immédiatement une écriture en attente */
  await appui('[data-a=nav][data-v=reg]');
  await esp.raz();
  await g.locator('#poids').fill('81');
  ok.equal(await esp.nb(), 0);
  await g.evaluate(() => window.dispatchEvent(new Event('pagehide')));
  ok.equal(await esp.nb(), 1, 'pagehide doit enregistrer immédiatement');
  ok.equal((await lire()).reg.poids, 81);
  await g.clock.runFor(500);
  ok.equal(await esp.nb(), 1, 'aucune seconde écriture après pagehide');

  /* visibilitychange (hidden) vide immédiatement et pagehide ensuite ne réécrit pas */
  await esp.raz();
  await g.locator('#poids').fill('82');
  ok.equal(await esp.nb(), 0);
  await g.evaluate(() => {
    Object.defineProperty(document, 'hidden', { configurable: true, get: () => true });
    document.dispatchEvent(new Event('visibilitychange'));
  });
  ok.equal(await esp.nb(), 1, 'visibilitychange doit enregistrer immédiatement');
  ok.equal((await lire()).reg.poids, 82);
  await g.evaluate(() => window.dispatchEvent(new Event('pagehide')));
  ok.equal(await esp.nb(), 1, 'pagehide après visibilitychange ne doit pas réécrire');
  await g.evaluate(() => {
    Object.defineProperty(document, 'hidden', { configurable: true, get: () => false });
    document.dispatchEvent(new Event('visibilitychange'));
  });

  /* Action jalon (finPause) annule le délai en attente et écrit une fois */
  await demarrer();
  await serie(40);
  await esp.raz();
  await g.locator('[data-a=sec][data-v="15"]').click();
  ok.equal(await esp.nb(), 0);
  await g.locator('[data-a=finpause]').click();
  ok.equal(await esp.nb(), 1, 'finPause doit annuler le délai et écrire une fois');
  await g.clock.runFor(500);
  ok.equal(await esp.nb(), 1);

  ok.deepEqual(erreurs, []); await c.close();
});

