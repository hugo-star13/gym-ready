'use strict';
/* ---------- Défilement des exercices, encart d'une séance ----------
   Commun aux trois apps. Choix validé le 26/12/2026 : de droite à gauche, sans bouton, à trois endroits seulement :
   la prochaine séance à l'accueil, la grande tuile de l'écran Séances quand le programme n'a qu'une séance,
   et « Autres séances » dans l'app client. Plusieurs encarts à l'écran : ils avancent chacun leur tour, jamais deux à la fois.
   Seul, l'exercice glisse, s'arrête le temps d'être lu, puis le suivant ; son nom passe en noir dans la liste écrite à côté.
   Du doigt : vers la gauche le suivant, vers la droite le précédent. Au clavier : flèches, sur l'encart. Dès ce geste,
   plus rien n'avance seul tant qu'on reste sur l'écran ; cela repart au retour sur l'écran ou dans l'app.
   Rien n'avance seul non plus si l'appareil réduit les animations, si la page est cachée ou l'encart hors de l'écran. */
/* biome-ignore lint/correctness/noUnusedVariables: shared global used by app.js */
const Defile = (() => {
  const COURBE_D = 'cubic-bezier(.2,.8,.2,1)',
    ARRET = 2200,
    DUREE = 700,
    LACHE = 320,
    SEUIL = 8,
    BORD = 30;
  const reduit = matchMedia('(prefers-reduced-motion:reduce)');
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  let minuterie = 0,
    bloque = () => false,
    memo = { rangs: {}, lieu: '', main: false, tour: -1 },
    doigt = null,
    avaler = 0;
  /* le dessin est posé en bas de son image quand la pose est basse : remonté d'après centre.js (fabriqué par centrer.py), sur l'image, pas sur .df-f qui glisse */
  const dy = {};
  if (typeof CENTRE !== 'undefined')
    for (const [n, l] of Object.entries(CENTRE))
      for (const k of l.split(' ')) dy[k] = -n / 110;
  const haut = (u) => {
    const n =
      dy[
        u
          .split('/')
          .pop()
          .replace(/\.\w+([?#].*)?$/, '')
      ];
    return n
      ? ` style="transform:translateY(calc(var(--df,110px)*${n.toFixed(4)}))"`
      : '';
  };
  const face = (x) =>
    `<span class="df-f"><img src="${esc(x.img)}"${haut(x.img)} alt="" draggable="false"></span>`;
  /* exos : [{ img }] dans l'ordre de la séance, seulement ceux qui ont une image. rang : place dans la liste écrite, si elle diffère.
     taille : en points ; 'max' = la plus grande image nette qui tient dans .df-g */
  const html = (exos, { taille = 110 } = {}) =>
    `<span class="defile" aria-hidden="true" data-t="${taille}" data-ex="${esc(JSON.stringify(exos.map(({ img, rang }, i) => ({ img, rang: rang == null ? i : rang }))))}">${face(exos[0])}</span>`;
  const liste = (e) => {
    if (!e._l) e._l = JSON.parse(e.dataset.ex);
    return e._l;
  };
  const encarts = () =>
    [...document.querySelectorAll('.df-enc .defile')].filter(
      (e) => !e.closest('[inert]') && liste(e).length > 1
    ); /* inert : copie de l'ancien écran, gardée par passages.js pendant l'animation */
  const encartDe = (x) => {
    const c = x && x.closest && x.closest('.df-enc'),
      e = c && c.querySelector('.defile');
    return e && liste(e).length > 1 ? e : null;
  };
  /* exercice montré, retenu par séance d'un dessin à l'autre */
  const rang = (e) => memo.rangs[e.dataset.ex] || 0;
  const vu = (e) => {
    const r = e.getBoundingClientRect();
    return r.width > 0 && r.top >= 0 && r.bottom <= innerHeight;
  };
  const actif = () => !memo.main && !reduit.matches && !document.hidden;
  function marquer(e) {
    const l = e.closest('.df-enc').querySelector('.df-l');
    if (!l) return;
    const r = Math.min(
      liste(e)[rang(e)].rang,
      l.children.length - 1
    ); /* au-delà : « et n autres » */
    l.classList.toggle('suit', !reduit.matches || memo.main);
    [...l.children].forEach((x, k) => {
      x.classList.toggle('ici', k === r);
    });
  }
  /* un mouvement en cours se termine tout de suite : il ne reste qu'une image */
  function finir(e) {
    if (e._fin) e._fin();
  }
  /* pose le voisin (s = 1 suivant, -1 précédent) à côté de l'image montrée */
  function voisin(e, s) {
    const l = liste(e),
      b = document.createElement('span');
    b.innerHTML = face(l[(rang(e) + s + l.length) % l.length]);
    const v = { s, vieux: e.querySelector('.df-f'), neuf: b.firstChild };
    e.append(v.neuf);
    placer(v, 0);
    return v;
  }
  const placer = (v, x) => {
    v.vieux.style.transform = `translateX(${x}px)`;
    v.neuf.style.transform = `translateX(calc(${v.s * 100}% + ${x}px))`;
  };
  /* termine le mouvement depuis la position x : jusqu'au voisin (va), ou retour */
  function terminer(e, v, x, va, duree) {
    const l = liste(e),
      o = {
        duration: reduit.matches ? 0 : duree,
        easing: COURBE_D,
        fill: 'both'
      },
      t = (n) => ({ transform: n }),
      px = `translateX(${x}px)`,
      pv = `translateX(calc(${v.s * 100}% + ${x}px))`;
    if (va) {
      memo.rangs[e.dataset.ex] = (rang(e) + v.s + l.length) % l.length;
      marquer(e);
    }
    const a = v.vieux.animate(
        [t(px), t(va ? `translateX(${-v.s * 100}%)` : 'translateX(0)')],
        o
      ),
      n = v.neuf.animate(
        [t(pv), t(va ? 'translateX(0)' : `translateX(${v.s * 100}%)`)],
        o
      );
    e._fin = () => {
      e._fin = null;
      a.onfinish = null;
      a.cancel();
      n.cancel();
      (va ? v.vieux : v.neuf).remove();
      (va ? v.neuf : v.vieux).style.transform = '';
    };
    a.onfinish = () => {
      if (e._fin) e._fin();
    };
  }
  async function battre() {
    clearTimeout(minuterie);
    if (!actif()) return;
    /* le suivant dans l'ordre de l'écran, parmi ceux qu'on voit en entier */
    const tous = encarts(),
      n = tous.length;
    let e = null;
    if (!doigt && !bloque())
      for (let k = 1; k <= n && !e; k++) {
        const j = (memo.tour + k) % n;
        if (vu(tous[j])) {
          e = tous[j];
          memo.tour = j;
        }
      }
    if (e) {
      const i = new Image(),
        l = liste(e);
      i.src = l[(rang(e) + 1) % l.length].img;
      try {
        await i.decode();
      } catch {} /* image prête avant le mouvement */
      if (e.isConnected && actif() && !doigt && !bloque()) {
        finir(e);
        terminer(e, voisin(e, 1), 0, true, DUREE);
      }
    }
    clearTimeout(minuterie);
    if (actif()) minuterie = setTimeout(battre, ARRET + DUREE);
  }
  const relancer = () => {
    clearTimeout(minuterie);
    if (actif()) minuterie = setTimeout(battre, ARRET);
  };
  const main = () => {
    memo.main = true;
    clearTimeout(minuterie);
  };

  /* ---- doigt : sur tout l'encart. Le glissement vertical reste à la page (touch-action: pan-y) */
  document.addEventListener('pointerdown', (ev) => {
    avaler = 0;
    const e = encartDe(ev.target),
      c = e && e.closest('.df-enc');
    if (!e || doigt || !ev.isPrimary || ev.button) return;
    if (
      ev.pointerType === 'touch' &&
      (ev.clientX < BORD || ev.clientX > innerWidth - BORD)
    )
      return; /* bords : gestes de retour du téléphone */
    doigt = {
      id: ev.pointerId,
      x: ev.clientX,
      y: ev.clientY,
      c,
      e,
      v: null,
      pris: false,
      dx: 0,
      l: []
    };
  });
  document.addEventListener('pointermove', (ev) => {
    const d = doigt;
    if (!d || ev.pointerId !== d.id) return;
    if (!d.e.isConnected) {
      doigt = null;
      return;
    }
    const dx = ev.clientX - d.x,
      dy = ev.clientY - d.y;
    if (!d.pris) {
      if (Math.hypot(dx, dy) < SEUIL) return;
      if (Math.abs(dx) <= Math.abs(dy)) {
        doigt = null;
        return;
      }
      d.pris = true;
      d.x = ev.clientX;
      main();
      finir(d.e);
      try {
        d.c.setPointerCapture(d.id);
      } catch {}
      return;
    }
    const L = d.e.clientWidth;
    d.dx = Math.max(-L, Math.min(L, dx));
    d.l.push([ev.timeStamp, dx]);
    if (d.l.length > 5) d.l.shift();
    const s = d.dx < 0 ? 1 : -1;
    if (d.dx && (!d.v || d.v.s !== s)) {
      if (d.v) d.v.neuf.remove();
      d.v = voisin(d.e, s);
    }
    if (d.v) placer(d.v, d.dx);
  });
  const lacher = (ev) => {
    const d = doigt;
    if (!d || ev.pointerId !== d.id) return;
    doigt = null;
    if (!d.pris) return;
    avaler =
      ev.type === 'pointerup'
        ? Date.now()
        : 0; /* ce glissement n'ouvre pas la séance */
    if (!d.v || !d.e.isConnected) return;
    const [a, b] = [d.l[0], d.l[d.l.length - 1]],
      vite =
        b[0] > a[0]
          ? (b[1] - a[1]) / (b[0] - a[0])
          : 0; /* points par milliseconde */
    const va =
      ev.type === 'pointerup' &&
      (Math.abs(d.dx) > d.e.clientWidth * 0.3 ||
        (Math.abs(vite) > 0.3 && Math.sign(vite) === -d.v.s));
    terminer(d.e, d.v, d.dx, va, LACHE);
  };
  document.addEventListener('pointerup', lacher);
  document.addEventListener('pointercancel', lacher);
  document.addEventListener(
    'click',
    (ev) => {
      if (avaler && Date.now() - avaler < 400 && ev.target.closest('.df-enc')) {
        ev.preventDefault();
        ev.stopPropagation();
      }
      avaler = 0;
    },
    true
  );
  document.addEventListener('dragstart', (ev) => {
    if (ev.target.closest && ev.target.closest('.df-enc')) ev.preventDefault();
  });
  /* ---- clavier : flèches quand l'encart a le focus */
  document.addEventListener('keydown', (ev) => {
    const s = ev.key === 'ArrowRight' ? 1 : ev.key === 'ArrowLeft' ? -1 : 0,
      e = s && encartDe(ev.target);
    if (!e || ev.altKey || ev.ctrlKey || ev.metaKey) return;
    ev.preventDefault();
    main();
    finir(e);
    terminer(e, voisin(e, s), 0, true, LACHE);
  });
  /* image en pixels de 110 × 110 : un nombre entier de points d'écran par pixel */
  const caler = () =>
    document.querySelectorAll('.defile').forEach((e) => {
      const d = devicePixelRatio || 1;
      const max = e.dataset.t === 'max',
        n = max
          ? Math.floor(
              (Math.min(e.clientWidth, e.clientHeight) * d) / 110 + 0.01
            )
          : Math.round((e.dataset.t * d) / 110);
      e.style.setProperty('--df', (Math.max(1, n) * 110) / d + 'px');
    });
  /* à appeler après CHAQUE dessin, de TOUS les écrans : un autre écran, avec ou sans encart, relance le défilement au retour.
     La même séance reprend à l'exercice où elle en était ; redessinée sur place, elle reste arrêtée si le doigt l'a arrêtée */
  function poser() {
    doigt = null;
    caler();
    clearTimeout(minuterie);
    const l = encarts(),
      lieu = l.map((e) => e.dataset.t).join();
    if (memo.lieu !== lieu) {
      memo.lieu = lieu;
      memo.main = false;
      memo.tour = -1;
    } /* écran quitté, ou autre écran */
    for (const e of l) {
      e.innerHTML = face(liste(e)[rang(e)]);
      e._fin = null;
      marquer(e);
      const b = e.closest('button');
      if (b) b.setAttribute('aria-keyshortcuts', 'ArrowLeft ArrowRight');
      for (const x of liste(e)) new Image().src = x.img;
    }
    if (l.length) relancer();
  }
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) memo.main = false;
    relancer();
  }); /* app remise au premier plan */
  reduit.addEventListener('change', poser);
  addEventListener('resize', caler);
  return {
    html,
    poser,
    regler: (o) => {
      if (o.bloque) bloque = o.bloque;
    }
  };
})();
