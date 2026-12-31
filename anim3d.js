'use strict';
/* anim3d.js : place le personnage en 3D par-dessus l'image déjà affichée, à l'accueil et pendant la séance.
   L'image reste dessous : elle se voit pendant le chargement, et pour de bon si l'appareil ne sait pas faire la 3D.
   Les listes ne passent pas par ici, elles gardent leurs images. */
const Direct = (() => {
  /* Les gestes sont rangés par paquets : gestes3d/h0.js à h127.js, f0.js à f127.js, forme_0.js à forme_29.js, plus corps_h.js et corps_f.js.
     Ce sont des scripts et non du JSON : ils se chargent aussi depuis un APK (file://), où fetch est refusé. */
  const DOSSIER = 'gestes3d/', corps = new Map(), paquets = new Map(), formes = new Map(), attente = {}, enCours = {};
  const MAX_PAQUETS = 8, MAX_FORMES = 16;
  const cacheDe = (f) => /^corps_/.test(f) ? [corps, 0] : /^forme_/.test(f) ? [formes, MAX_FORMES] : [paquets, MAX_PAQUETS];
  const lireCache = (f) => { const [m] = cacheDe(f); if (!m.has(f)) return undefined; const v = m.get(f); m.delete(f); m.set(f, v); return v; };
  const poserCache = (f, v) => { const [m, max] = cacheDe(f); m.delete(f); m.set(f, v); if (max) while (m.size > max) m.delete(m.keys().next().value); };
  window.G3D = (nom, contenu) => { poserCache(nom, contenu); if (nom in enCours) enCours[nom] = contenu; };
  const fichier = (f) => {
    const v = lireCache(f); if (v !== undefined) return Promise.resolve(v);
    return attente[f] || (attente[f] = new Promise((ok, non) => {
      enCours[f] = undefined;
      const e = document.createElement('script'); e.src = DOSSIER + f + '.js';
      e.onload = () => { e.remove(); const c = enCours[f]; delete enCours[f]; delete attente[f]; c !== undefined ? ok(c) : non(new Error(f)); };
      e.onerror = () => { e.remove(); delete enCours[f]; delete attente[f]; non(new Error(f)); };
      document.head.append(e);
    }));
  };
  const paquet = (n) => { const s = n.slice(-1), id = n.slice(0, -2); let t = 0; for (let i = 0; i < id.length; i++) t += id.charCodeAt(i); return s + t % 128; };
  async function lire(n) { if (/^corps_/.test(n)) return fichier(n); const g = (await fichier(paquet(n)))[n]; if (!g) throw new Error(n);
    /* chaque forme partagée est rangée dans son propre fichier forme_<n>.js (kettlebell, anneau, ballon) */
    const refs = [...new Set(g.pieces.filter((p) => p[1][0] === 'r').map((p) => p[1][1]))];
    if (!refs.length) return g;
    const charges = await Promise.all(refs.map((i) => fichier('forme_' + i)));
    const F = new Map(refs.map((i, k) => [i, charges[k]]));
    return { ...g, pieces: g.pieces.map((p) => p[1][0] === 'r' ? [p[0], ['m', p[1][2], ...F.get(p[1][1]).slice(2)], ...p.slice(2)] : p) }; }
  let p = null, refus = false, relances = 0, temps = 0, vues = 0; const absents = new Set();
  /* carte graphique reprise par le téléphone (app en arrière-plan) : on relance, cinq fois au plus */
  const moteur = () => { if (p && !p.vivant && relances++ < 5) p = null; if (!p && !refus) { p = typeof Perso3D !== 'undefined' && Perso3D.creer({ lire }); refus = !p; } return p && p.vivant ? p : null; };
  /* x : position dans le geste ; n : nombre d'images de l'app pour ce geste, si différent de celui du geste 3D.
     Vrai si le personnage a été dessiné en 3D ; sinon le chargement est lancé et l'appelant garde l'image */
  function dessiner(c, id, sexe, x, n) {
    const m = moteur(), k = id + '_' + sexe; if (!m || absents.has(k)) return false;
    if (!m.pret(id, sexe)) { m.charger(id, sexe).catch(() => absents.add(k)); return false; }
    const i = m.info(id, sexe); if (n && n !== i.images) x = i.boucle ? x / n * i.images : x / (n - 1) * (i.images - 1);
    const t = performance.now(), ok = m.dessiner(c.getContext('2d'), id, sexe, x, ...tourDe(c, id));
    /* appareil trop lent : plus de 60 ms par dessin en moyenne, on garde les images */
    temps += performance.now() - t; if (++vues === 40) { if (temps > 2400) { refus = true; p = { vivant: false }; relances = 9; } temps = vues = 0; }
    return ok;
  }
  /* on tourne le personnage du doigt ; relâché, il reste exactement à cet angle, par exercice, jusqu'à la fermeture de l'app.
     Dans la fiche technique (.grand3), le doigt l'incline aussi vers le haut ou le bas ; ailleurs, le mouvement vertical fait défiler la page */
  const OU = '.vis .an,.grand3', FACE = { a: 0, h: Math.PI / 6 }, BAS = 8 * Math.PI / 180, HAUT = 60 * Math.PI / 180;
  const angles = new Map(), aides = new WeakMap(), ids = new WeakMap(), vus = new WeakMap(); /* angle laissé, tour ajouté par l'aide, exercice de chaque dessin, dernier angle dessiné */
  const angleDe = (c) => c.closest(OU) && angles.get(ids.get(c)) || FACE;
  const tourDe = (c, id) => { ids.set(c, id); const g = angleDe(c), t = aides.get(c); vus.set(c, g); if (t && !t.tenu) { t.a *= .86; if (Math.abs(t.a) < .02) aides.delete(c); } return [g.a + (aides.has(c) ? t.a : 0), g.h]; };
  let prise = null, glisse = 0;
  document.addEventListener('pointerdown', (e) => { const c = e.target.closest && e.target.closest(OU), d = c && c.querySelector('canvas'), g = d && ids.has(d) && angleDe(d); prise = g ? { d, x: e.clientX, y: e.clientY, id: e.pointerId, g, incline: c.matches('.grand3') } : null; }, true);
  document.addEventListener('pointermove', (e) => { if (!prise || e.pointerId !== prise.id) return; const dx = e.clientX - prise.x, dy = prise.incline ? e.clientY - prise.y : 0;
    if (!prise.dit && Math.max(Math.abs(dx), Math.abs(dy)) > 8) { prise.dit = true; aides.delete(prise.d); document.dispatchEvent(new Event('perso-tourne')); }
    if (prise.dit) { glisse = Date.now(); angles.set(ids.get(prise.d), { a: prise.g.a - dx / 80, h: Math.max(BAS, Math.min(HAUT, prise.g.h + dy / 120)) }); } });
  for (const n of ['pointerup', 'pointercancel']) document.addEventListener(n, (e) => { if (prise && e.pointerId === prise.id) { if (prise.dit) glisse = Date.now(); prise = null; } });
  document.addEventListener('click', (e) => { if (Date.now() - glisse < 300) { e.stopPropagation(); e.preventDefault(); } }, true); /* tourner n'ouvre pas la technique */
  return { lire, dessiner, tourne: (c) => aides.has(c) || vus.get(c) !== angleDe(c), /* à redessiner même si le geste n'a pas avancé */
    /* pour l'aide de aide3d.js : tourner sans doigt, puis laisser revenir */
    poser: (c, a) => aides.set(c, { a, tenu: true }), lacher: (c) => { const t = aides.get(c); if (t) t.tenu = false; },
    essai: { corps, paquets, formes, attente } };
})();
if (typeof module !== 'undefined') module.exports = Direct;
