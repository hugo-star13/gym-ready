'use strict';
/* ---------- Ce que le téléphone fait pour l'app, version page web ----------
   Alarme de fin de pause, écran allumé, fichiers, copie hors ligne. app.js l'appelle par window.Pont.
   Écran verrouillé, une page web est mise en sommeil : l'alarme ne peut pas sonner. */
const LOT = '13149f7a'; /* le même que dans sw.js */
const Pont = window.Pont = (() => {
  const iOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
  const installee = () => !!navigator.standalone || matchMedia('(display-mode:standalone)').matches;
  let son = null, minuteur = 0, boucle = 0, wake = null, veut = false, sync = null, syncSexe = '', syncId = 0, syncAbort = null;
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
    /* garde toutes les images et la 3D du personnage choisi, environ 7 Mo à télécharger : les images du programme utilisé d'abord */
    horsLigne(sexe) {
      if (!window.caches || !('serviceWorker' in navigator) || !/^http/.test(location.protocol)) return Promise.resolve();
      if (sync && syncSexe === sexe) return sync;
      if (syncAbort) { try { syncAbort.abort(); } catch (e) {} }
      const id = ++syncId, ac = typeof AbortController === 'function' ? new AbortController() : null, signal = ac ? ac.signal : undefined;
      let fini = false;
      syncSexe = sexe; syncAbort = ac;
      const p = (async () => {
        try {
          const nom = 'gym-ready-images-' + LOT, cle = 'gym-ready-images-ok-' + LOT + '-' + sexe;
          let fait = false;
          try { fait = localStorage.getItem(cle) === '1'; } catch (e) {}
          if (fait) {
            if (await caches.has(nom)) return;
            try { localStorage.removeItem(cle); } catch (e) {}
          }
          if (id !== syncId) return;
          const c = await caches.open(nom);
          if (id !== syncId) return;
          let tout = true;
          const prog = [...new Set(SEANCES.flatMap((z) => z.slots.flatMap((q) => [...q.alt, ...(q.ss ? [q.ss] : [])])))];
          const prio = new Set([...prog, 'squat', 'couche', 'deadlift']);
          const reste = Object.keys(EX).filter((k) => !prio.has(k));
          const liste = [];
          for (let p = 1; p < 8; p++) for (let n = 0; n <= p; n++) liste.push(`barres/cycle-${n}-${p}.webp`);
          for (const k of prio) if (EX[k]) { if (EX[k].a || EX[k].fixe) liste.push(`img/${k}_${sexe}.webp`); if (EX[k].a) liste.push(`anim/${k}_${sexe}.webp`); }
          for (const k of reste) if (EX[k].a || EX[k].fixe) liste.push(`img/${k}_${sexe}.webp`);
          for (const k of reste) if (EX[k].a) liste.push(`anim/${k}_${sexe}.webp`);
          liste.push(`gestes3d/corps_${sexe}.js`, 'gestes3d/formes.js', ...Array.from({ length: 16 }, (_, i) => `gestes3d/${sexe}${i}.js`));
          /* six à la fois : le personnage 3D de l'accueil ralentit un téléchargement fait fichier par fichier */
          await Promise.all(Array.from({ length: 6 }, async () => {
            for (let u; id === syncId && (u = liste.shift());) {
              if (!await c.match(u)) {
                if (id !== syncId) return;
                let r = await fetch(u, signal ? { signal } : undefined);
                if (!r.ok) {
                  await new Promise((ok) => {
                    const t = setTimeout(ok, 2000);
                    if (signal) signal.addEventListener('abort', () => { clearTimeout(t); ok(); }, { once: true });
                  });
                  if (id !== syncId) return;
                  r = await fetch(u, signal ? { signal } : undefined);
                }
                if (id !== syncId) return;
                if (!r.ok) tout = false;
                else if (!await c.match(u)) await c.put(u, r);
              }
            }
          }));
          if (tout && id === syncId) {
            for (const n of await caches.keys()) if (/^gym-ready-images-/.test(n) && n !== nom) await caches.delete(n);
            if (id === syncId) { try { localStorage.setItem(cle, '1'); } catch (e) {} }
          }
        } catch (e) {} finally {
          fini = true;
          if (syncId === id) { sync = null; syncSexe = ''; syncAbort = null; }
        }
      })();
      if (!fini && syncId === id) sync = p;
      return p;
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
