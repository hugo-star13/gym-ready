'use strict';
/* ---------- Ce que le téléphone fait pour l'app, version page web ----------
   Alarme de fin de pause, écran allumé, fichiers, copie hors ligne. app.js l'appelle par window.Pont.
   Écran verrouillé, une page web est mise en sommeil : l'alarme ne peut pas sonner. */
const LOT = '13149f7a'; /* le même que dans sw.js */
const Pont = window.Pont = (() => {
  const iOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
  const installee = () => !!navigator.standalone || matchMedia('(display-mode:standalone)').matches;
  let son = null, minuteur = 0, boucle = 0, wake = null, veut = false, course = 0, controle = null;
  const peutHorsLigne = () => {
    const r = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    return !(r && (r.saveData || r.effectiveType === 'slow-2g' || r.effectiveType === '2g'));
  };
  const paquet3d = (id, sexe) => { let t = 0; for (let i = 0; i < id.length; i++) t += id.charCodeAt(i); return `gestes3d/${sexe}${t % 16}.js`; };
  const fichiersHorsLigne = (sexe) => {
    const seances = typeof SEANCES !== 'undefined' && Array.isArray(SEANCES) ? SEANCES : [];
    const active = typeof S !== 'undefined' && S && S.w ? S.w : null;
    const ids = new Set(typeof MOUVEMENTS !== 'undefined' ? MOUVEMENTS : ['squat', 'couche', 'deadlift']);
    const ajouter = (slots) => {
      if (!Array.isArray(slots)) return;
      for (const q of slots) {
        if (!q) continue;
        if (Array.isArray(q.alt)) for (const a of q.alt) if (a) ids.add(a);
        else if (typeof q.alt === 'string' && q.alt) ids.add(q.alt);
        if (q.ss) ids.add(q.ss);
      }
    };
    for (const z of seances) ajouter(z && z.slots);
    if (active) { ajouter(active.def && active.def.slots); ajouter(active.slots); }
    const liste = [], p = Math.min(7, seances.length), paquets = new Set();
    if (p > 0) for (let n = 0; n <= p; n++) liste.push(`barres/cycle-${n}-${p}.webp`);
    for (const id of ids) {
      const e = EX[id]; if (!e) continue;
      if (e.a || e.fixe) liste.push(`img/${id}_${sexe}.webp`);
      if (e.a) liste.push(`anim/${id}_${sexe}.webp`);
      if (e.a || e.d3) paquets.add(paquet3d(id, sexe));
    }
    liste.push(`gestes3d/corps_${sexe}.js`, 'gestes3d/formes.js', ...paquets);
    return liste;
  };
  const pauseAnnulable = (ms, sig) => new Promise((ok) => {
    if (sig && sig.aborted) return ok();
    const fin = () => { clearTimeout(id); ok(); };
    const id = setTimeout(() => { if (sig) sig.removeEventListener('abort', fin); ok(); }, ms);
    if (sig) sig.addEventListener('abort', fin, { once: true });
  });
  /* mélange avec la musique ; « fort » passe outre le mode silencieux mais peut la couper le temps de l'alarme */
  const genre = (t) => { try { if (navigator.audioSession) navigator.audioSession.type = t; } catch (e) {} };
  const reveiller = () => { try { son = son || new (window.AudioContext || window.webkitAudioContext)(); if (son.state !== 'running') son.resume().catch(() => {}); } catch (e) {} };
  function bip() {
    try { navigator.vibrate && navigator.vibrate([400, 150, 400]); } catch (e) {}
    if (!son) return; if (son.state !== 'running') son.resume().catch(() => {});
    try { for (let i = 0; i < 3; i++) { const o = son.createOscillator(), g = son.createGain(), d = son.currentTime + .02 + i * .22; o.type = 'square'; o.frequency.value = 880; g.gain.setValueAtTime(.0001, d); g.gain.exponentialRampToValueAtTime(.35, d + .015); g.gain.exponentialRampToValueAtTime(.0001, d + .17); o.connect(g).connect(son.destination); o.start(d); o.stop(d + .18); } } catch (e) {}
  }
  function taire() { clearTimeout(minuteur); minuteur = 0; if (boucle) { clearInterval(boucle); boucle = 0; genre('ambient'); try { navigator.vibrate && navigator.vibrate(0); } catch (e) {} } }
  function sonner(fort) { taire(); genre(fort ? 'playback' : 'transient'); let n = 0; bip(); boucle = setInterval(() => { if (++n >= 20) taire(); else bip(); }, 1500); }
  async function veille() { if (!veut || wake || document.hidden || !navigator.wakeLock) return; try { const w = await navigator.wakeLock.request('screen'); wake = w; w.addEventListener('release', () => { if (wake === w) wake = null; }); if (!veut) w.release().catch(() => {}); } catch (e) {} }
  genre('ambient');
  document.addEventListener('touchstart', () => {}, { passive: true }); /* sans écouteur, Safari n'applique pas :active */
  /* un geste arrête l'alarme ; il donne aussi le droit de jouer un son plus tard */
  document.addEventListener('pointerdown', () => { if (boucle) taire(); }, true);
  for (const e of ['pointerup', 'touchend', 'click']) document.addEventListener(e, () => { reveiller(); veille(); }, true);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) veille(); });
  return {
    iOS, installee, get sonne() { return !!boucle; },
    pause(p) { taire(); if (!p.son || p.signale) return; minuteur = setTimeout(() => { minuteur = 0; if (Date.now() - p.fin < 20000) sonner(p.fort); }, Math.max(0, p.fin - Date.now())); },
    serie: taire, stop: taire, essai: sonner,
    eveil(v) { veut = v; if (v) veille(); else if (wake) { wake.release().catch(() => {}); wake = null; } },
    teinte(c) { const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = c; },
    async exporter(n, t) {
      const f = new File([t], n, { type: 'application/json' });
      /* feuille de partage de l'iPhone : « Enregistrer dans Fichiers », iCloud, message */
      if (iOS && navigator.canShare && navigator.canShare({ files: [f] })) { try { await navigator.share({ files: [f] }); return exportFini(true); } catch (e) { if (e.name !== 'AbortError') exportFini(false); return; } }
      const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = n; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1e4); exportFini(true);
    },
    importer() { const f = document.createElement('input'); f.type = 'file'; f.accept = '.json,.txt,application/json,text/plain'; f.hidden = true; document.body.append(f); f.onchange = () => { if (f.files[0]) f.files[0].text().then(recuFichier); f.remove(); }; f.addEventListener('cancel', () => f.remove()); f.click(); },
    /* garde les images et la 3D du programme suivi, de la séance en cours et du streak ; respecte l'économie de données */
    async horsLigne(sexe) {
      const tour = ++course;
      if (controle) { controle.abort(); controle = null; }
      if (!window.caches || !('serviceWorker' in navigator) || !/^http/.test(location.protocol) || !peutHorsLigne()) return;
      const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null, sig = ctrl ? ctrl.signal : undefined, opt = sig ? { signal: sig } : undefined;
      controle = ctrl;
      try {
        const nom = 'gym-ready-images-' + LOT, c = await caches.open(nom);
        if (tour !== course) return;
        let tout = true;
        const liste = fichiersHorsLigne(sexe);
        const charger = async (u) => { try { return await fetch(u, opt); } catch (e) { return null; } };
        const workers = Math.min(2, liste.length);
        await Promise.all(Array.from({ length: workers }, async () => {
          for (let u; tour === course && (u = liste.shift());) {
            if (await c.match(u)) continue;
            if (tour !== course) return;
            let r = await charger(u);
            if (tour !== course) return;
            if (!r || !r.ok) {
              await pauseAnnulable(2000, sig);
              if (tour !== course) return;
              r = await charger(u);
              if (tour !== course) return;
            }
            if (!r || !r.ok) tout = false;
            else if (!await c.match(u)) {
              if (tour !== course) return;
              await c.put(u, r);
            }
          }
        }));
        if (tout && tour === course) for (const n of await caches.keys()) if (/^gym-ready-images-/.test(n) && n !== nom) await caches.delete(n);
      } catch (e) {} finally { if (controle === ctrl) controle = null; }
    }
  };
})();
if ('serviceWorker' in navigator && location.protocol === 'https:' || location.hostname === '127.0.0.1') (() => {
  /* une mise à jour trouvée s'applique tout de suite si la personne est sur l'accueil, sans séance ni fenêtre ouverte ; sinon au prochain lancement */
  const s = navigator.serviceWorker, avant = !!s.controller; let vu = Date.now();
  s.addEventListener('controllerchange', () => { if (avant && V.p === DEPART && !M && !W()) location.reload(); });
  /* cherchée aussi à chaque ouverture : avec le personnage 3D qui tourne à l'accueil, un appareil lent repousse indéfiniment la recherche du navigateur */
  s.register('sw.js').then((r) => { const chercher = () => { vu = Date.now(); r.update().catch(() => {}); }; if (avant) chercher(); document.addEventListener('visibilitychange', () => { if (!document.hidden && Date.now() - vu > 36e5) chercher(); }); }).catch(() => {});
})();
