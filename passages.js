'use strict';
/* ---------- Passages d'un écran à l'autre ----------
   L'ancien écran devient un calque inerte ; le nouveau est en place, et utilisable, dès le premier instant. */
const COURBE = 'cubic-bezier(.2,.8,.2,1)',
  ONGLETS = ['acc', 'home', 'hist', 'reg'],
  PROF = {
    acc: 0,
    home: 0,
    hist: 0,
    reg: 0,
    voir: 1,
    set: 2,
    rest: 3,
    plan: 4,
    bilan: 5
  };
let arreter = null;
function genre(a, b) {
  if (a.p === 'plan' && b.p === 'set' && b.carte != null) return 'carte';
  const x = ONGLETS.indexOf(a.p),
    y = ONGLETS.indexOf(b.p);
  if (x >= 0 && y >= 0) return y > x ? 'droite' : 'gauche';
  if (a.p === 'home' && b.sid && b.p !== 'rest') return 'ouvre';
  if (b.p === 'home' && (a.p === 'voir' || a.p === 'set')) return 'ferme';
  if (
    (b.p === 'rest' && a.p !== 'plan') ||
    b.p === 'plan' ||
    (b.p === 'bilan' && b.neuf)
  )
    return 'monte';
  if (a.p === 'rest' || a.p === 'plan' || (a.p === 'bilan' && a.neuf))
    return 'descend';
  return (a.p === b.p ? b.s > a.s : PROF[b.p] > PROF[a.p])
    ? 'avance'
    : 'recule';
}
/* place réelle du dessin dans une image (object-fit: contain) */
function dessin(i) {
  if (!i || !i.naturalWidth) return null;
  const r = i.getBoundingClientRect(),
    s = getComputedStyle(i),
    m = (c) => parseFloat(s['padding' + c]) || 0,
    h = m('Top'),
    g = m('Left'),
    L = r.width - g - m('Right'),
    H = r.height - h - m('Bottom'),
    e = Math.min(L / i.naturalWidth, H / i.naturalHeight);
  return r.bottom < 0 || r.top > innerHeight || !(e > 0)
    ? null
    : {
        x: r.left + g + L / 2,
        y: r.top + h + H / 2,
        l: i.naturalWidth * e,
        h: i.naturalHeight * e,
        src: i.src
      };
}
/* place et taille d'un nom de séance, s'il est à l'écran */
function titre(e) {
  const r = e.getBoundingClientRect(),
    g = document.createRange();
  g.selectNodeContents(e);
  return r.bottom < 0
    ? null
    : {
        x: r.left,
        y: r.top,
        d: g.getBoundingClientRect().top - r.top,
        c: parseFloat(getComputedStyle(e).fontSize),
        t: e.textContent
      };
}
/* à appeler avant de remplacer l'écran ; rend la fonction à appeler après */
/* biome-ignore lint/correctness/noUnusedVariables: shared global used by app.js */
function passage(a, b) {
  if (arreter) arreter();
  if (document.hidden || !document.body.animate) return null;
  const app = document.getElementById('app'),
    g = genre(a, b),
    y = scrollY,
    tuile = (id) => app.querySelector(`.tuile[data-v="${id}"]`);
  const p0 = g === 'carte' && app.querySelectorAll('.pb')[b.carte],
    t0 = p0 || (g === 'ouvre' && tuile(b.sid)),
    r0 = t0 && t0.getBoundingClientRect(),
    n0 = p0
      ? titre(p0.querySelector('.pn b'))
      : t0
        ? titre(t0.querySelector('.tt b'))
        : g === 'ferme' && a.p === 'voir'
          ? titre(app.querySelector('h1'))
          : null,
    b0 = p0
      ? p0.querySelector('.pn').offsetHeight + 11
      : t0
        ? t0.querySelector('.tt').offsetHeight
        : 0,
    d0 = p0
      ? null
      : t0
        ? dessin(t0.querySelector('img'))
        : g === 'ferme'
          ? dessin(app.querySelector('.lg img'))
          : null;
  const f = document.createElement('div');
  f.className = 'fantome';
  f.inert = true;
  f.setAttribute('aria-hidden', 'true');
  f.append(...app.childNodes);
  document.body.append(f);
  f.scrollTop = y;
  return () => {
    const L = [],
      H = innerHeight,
      bouge = (e, k, d, o) => {
        const n = e.animate(
          k,
          Object.assign({ duration: d, easing: COURBE, fill: 'both' }, o)
        );
        L.push(n);
        return n;
      };
    let vol = null,
      but = null,
      nom = null,
      caches = [],
      duree = 280;
    const envol = (de, i) => {
      const vers = dessin(i);
      if (!de || !vers || de.src !== vers.src) return;
      but = i;
      but.style.visibility = 'hidden';
      vol = document.createElement('img');
      vol.src = de.src;
      vol.alt = '';
      vol.className = 'vol';
      vol.style.cssText = `left:${vers.x - vers.l / 2}px;top:${vers.y - vers.h / 2}px;width:${vers.l}px;height:${vers.h}px`;
      document.body.append(vol);
      bouge(
        vol,
        [
          {
            transform: `translate(${de.x - vers.x}px,${de.y - vers.y}px) scale(${de.h / vers.h})`
          },
          { transform: 'none' }
        ],
        duree
      );
    };
    /* le nom de la séance passe d'un bandeau à l'autre en changeant de taille */
    const voler = (de, e, autres) => {
      const vers = titre(e);
      if (!de || !vers || de.t !== vers.t) return;
      caches = [e, ...autres];
      caches.forEach((x) => {
        x.style.visibility = 'hidden';
      });
      nom = document.createElement('div');
      nom.className = 'nom';
      nom.textContent = de.t;
      nom.style.cssText = `left:${vers.x}px;top:${vers.y}px;font-size:${vers.c}px`;
      document.body.append(nom);
      if (e.offsetHeight > vers.c * 1.7)
        Object.assign(nom.style, {
          whiteSpace: 'normal',
          width: e.clientWidth + 'px',
          lineHeight: getComputedStyle(e).lineHeight
        }); /* nom sur deux lignes à l'arrivée */
      const lu = parseFloat(getComputedStyle(nom).fontSize);
      if (lu > 0)
        nom.style.setProperty(
          'font-size',
          (vers.c * vers.c) / lu + 'px'
        ); /* Android agrandit le texte selon le réglage du téléphone : la taille lue l'est déjà, sans cela elle le serait deux fois */
      bouge(
        nom,
        [
          {
            transform: `translate(${de.x - vers.x}px,${de.y + de.d - vers.y - (vers.d * de.c) / vers.c}px) scale(${de.c / vers.c})`
          },
          { transform: 'none' }
        ],
        duree
      );
    };
    /* un écran posé dans la tuile : son bandeau a la hauteur de celui de la tuile, le reste suit */
    const dansTuile = (racine, r, bt, h, sens, op = 0) => {
      const k = (x, y, e, d, o) => bouge(e, sens > 0 ? [x, y] : [y, x], d, o),
        scr = racine.querySelector('.scr'),
        tete = scr.querySelector('header'),
        ec = Math.max(0, tete.offsetHeight - bt);
      k(
        {
          transform: `translateY(${r.top}px)`,
          clipPath: `inset(0px ${innerWidth - r.right}px ${Math.max(0, h - r.height)}px ${r.left}px round 10px)`
        },
        { transform: 'none', clipPath: plein },
        racine,
        duree
      );
      k(
        { clipPath: `inset(0px 0px ${ec}px 0px)` },
        { clipPath: 'inset(0px 0px 0px 0px)' },
        tete,
        duree
      );
      [...tete.children]
        .filter((e) => e.tagName !== 'H1')
        .forEach((e) => {
          k({ opacity: 0 }, { opacity: 1 }, e, 140, {
            delay: sens > 0 ? duree - 140 : 0,
            easing: 'linear'
          });
        });
      [...scr.children].slice(1).forEach((e) => {
        k(
          { transform: `translateY(${-ec}px)`, opacity: op },
          { transform: 'none', opacity: 1 },
          e,
          duree
        );
      });
    };
    const plein = 'inset(0px 0px 0px 0px round 0px)';
    document.documentElement.classList.add('passe');
    app.classList.add(
      g === 'recule' || g === 'descend' || g === 'ferme' ? 'dessous' : 'dessus'
    );
    if (g === 'droite' || g === 'gauche') {
      duree = 230;
      const s = g === 'droite' ? 1 : -1,
        corps = (e) => [...e.querySelectorAll('.scr>:not(nav)')];
      app.classList.remove('dessus');
      f.classList.add('clair');
      corps(f).forEach((e) => {
        bouge(
          e,
          [
            { opacity: 1, transform: 'none' },
            { opacity: 0, transform: `translateX(${-24 * s}px)` }
          ],
          90,
          { easing: 'ease-in' }
        );
      });
      corps(app).forEach((e) => {
        bouge(
          e,
          [
            { opacity: 0, transform: `translateX(${36 * s}px)` },
            { opacity: 1, transform: 'none' }
          ],
          170,
          { delay: 60 }
        );
      });
    } else if (g === 'ouvre' && r0) {
      duree = 340;
      voler(n0, app.querySelector('h1'), [
        f.querySelector(`.tuile[data-v="${b.sid}"] .tt b`)
      ]);
      envol(d0, app.querySelector('.lg img'));
      dansTuile(app, r0, b0, app.offsetHeight, 1);
    } else if (g === 'carte' && r0) {
      /* la carte touchée dans « Voir tout » s'agrandit jusqu'à devenir l'écran de la série */
      duree = 300;
      voler(n0, app.querySelector('h1'), [p0.querySelector('.pn b')]);
      dansTuile(app, r0, b0, app.offsetHeight, 1, 1);
      bouge(app, [{ opacity: 0 }, { opacity: 1 }], 90, { easing: 'linear' });
    } else if (g === 'ferme' && tuile(a.sid)) {
      duree = 300;
      const t = tuile(a.sid),
        h1 = f.querySelector('h1');
      if (y < 40)
        dansTuile(
          f,
          t.getBoundingClientRect(),
          t.querySelector('.tt').offsetHeight,
          H,
          -1
        );
      else bouge(f, [{ opacity: 1 }, { opacity: 0 }], 200);
      voler(n0, t.querySelector('.tt b'), [h1]);
      envol(d0, t.querySelector('img'));
      if (y < 40)
        bouge(f, [{ opacity: 1 }, { opacity: 0 }], 80, {
          delay: 220,
          easing: 'linear'
        });
    } else if (g === 'monte') {
      duree = 320;
      bouge(
        app,
        [{ transform: `translateY(${H}px)` }, { transform: 'none' }],
        duree
      );
      const v = app.querySelector('.faite svg');
      if (v)
        bouge(
          v,
          [
            { transform: 'scale(0)' },
            { transform: 'scale(1.25)', offset: 0.6 },
            { transform: 'none' }
          ],
          300,
          { delay: 200, easing: 'ease-out' }
        );
    } else if (g === 'descend') {
      duree = 260;
      bouge(
        f,
        [{ transform: 'none' }, { transform: `translateY(${H}px)` }],
        duree,
        { easing: 'cubic-bezier(.4,0,.7,.6)' }
      );
    } else if (g === 'avance' || g === 'ouvre') {
      bouge(
        app,
        [{ transform: 'translateX(100%)' }, { transform: 'none' }],
        duree
      );
      bouge(
        f,
        [{ transform: 'none' }, { transform: 'translateX(-25%)' }],
        duree
      );
    } else {
      bouge(
        f,
        [{ transform: 'none' }, { transform: 'translateX(100%)' }],
        duree
      );
      bouge(
        app,
        [{ transform: 'translateX(-25%)' }, { transform: 'none' }],
        duree
      );
    }
    const fin = () => {
      if (arreter !== fin) return;
      arreter = null;
      clearTimeout(m);
      L.forEach((n) => {
        n.cancel();
      });
      f.remove();
      if (vol) vol.remove();
      if (nom) nom.remove();
      caches.forEach((x) => {
        x.style.visibility = '';
      });
      if (but) but.style.visibility = '';
      app.classList.remove('dessus', 'dessous');
      document.documentElement.classList.remove('passe');
      animer();
    };
    const m = setTimeout(fin, duree + (g === 'monte' ? 200 : 20));
    arreter = fin;
  };
}
/* bilan d'une séance qui vient de finir : une fois l'écran monté, les blocs arrivent l'un après l'autre et les temps et nombres de séries montent.
   Un appui ou un défilement termine tout de suite. Rend la fonction qui termine. */
/* biome-ignore lint/correctness/noUnusedVariables: shared global used by app.js */
let finBlocs = null;
/* biome-ignore lint/correctness/noUnusedVariables: shared global used by app.js */
function blocs() {
  const s = document.querySelector('#app .scr');
  if (!s || !s.animate) return null;
  const L = [],
    T = [],
    deb = performance.now() + 320,
    l = [
      ...s.querySelectorAll(
        ':scope>.temps,:scope>.musc,:scope>.tb,:scope>.bls,:scope>.sauv'
      )
    ];
  l.forEach((e, i) => {
    L.push(
      e.animate(
        [
          { opacity: 0, transform: 'translateY(12px)' },
          { opacity: 1, transform: 'none' }
        ],
        {
          duration: 250,
          delay: 320 + i * 80,
          easing: COURBE,
          fill: 'backwards'
        }
      )
    );
  });
  for (const e of s.querySelectorAll('.tl b,.musc li b')) {
    const t = e.textContent,
      m = /^(\d+):(\d\d)$/.exec(t),
      n = m ? +m[1] * 60 + +m[2] : parseInt(t, 10);
    if (n > 0)
      T.push({ e, t, n, dit: (v) => (m ? mmss(v) : t.replace(/^\d+/, v)) });
  }
  let vit = true;
  const ev = ['pointerdown', 'wheel', 'keydown', 'touchmove'];
  const fin = () => {
    if (!vit) return;
    vit = false;
    finBlocs = null;
    L.forEach((a) => {
      a.cancel();
    });
    T.forEach((q) => {
      q.e.textContent = q.t;
    });
    ev.forEach((n) => {
      removeEventListener(n, fin, true);
    });
  };
  const pas = () => {
    if (!vit) return;
    const x = Math.min(1, Math.max(0, (performance.now() - deb) / 600)),
      y = 1 - (1 - x) ** 3;
    T.forEach((q) => {
      q.e.textContent = q.dit(Math.round(q.n * y));
    });
    if (x < 1) requestAnimationFrame(pas);
    else setTimeout(fin, 60);
  };
  ev.forEach((n) => {
    addEventListener(n, fin, { capture: true, passive: true });
  });
  pas();
  return fin;
}
/* une fenêtre qui se ferme redescend au lieu de disparaître */
/* biome-ignore lint/correctness/noUnusedVariables: shared global used by app.js */
function rangerFeuille(d) {
  if (calme || d.hidden || document.hidden || !d.animate) return;
  const c = d.cloneNode(true);
  c.id = '';
  c.className = 'voile';
  c.inert = true;
  c.querySelectorAll('[id]').forEach((e) => {
    e.removeAttribute('id');
  });
  document.body.append(c);
  c.firstElementChild.animate(
    [{ transform: 'none' }, { transform: 'translateY(100%)' }],
    { duration: 190, easing: 'cubic-bezier(.4,0,.7,.6)', fill: 'both' }
  );
  c.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 190, fill: 'both' });
  setTimeout(() => c.remove(), 200);
}
