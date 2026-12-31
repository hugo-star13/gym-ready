'use strict';
/* aide3d.js : montre une fois, à la première série de la séance, que le personnage 3D se tourne du doigt.
   Un petit doigt pixelisé glisse, le personnage suit comme sous un vrai doigt, puis revient de face.
   Commun aux trois apps, sans dépendance. Demande Direct.poser et Direct.lacher (anim3d.js) et aide3d.css.
   À appeler après chaque affichage :  Aide3D.proposer(an, seance, texte, calme)
     an : le .an du personnage si c'est la première série de la séance, sinon null ; seance : ce qui la distingue (heure de début)
     texte : dit aux lecteurs d'écran ; calme : l'appareil demande moins d'animations, le doigt est montré sans bouger */
const Aide3D = (() => {
  const CLE = 'aide-tourner',
    FOIS = 3; /* la personne n'a jamais tourné le personnage : trois séances au plus */
  const lire = () => {
    try {
      return JSON.parse(localStorage.getItem(CLE)) || {};
    } catch {
      return {};
    }
  };
  let memoire = lire();
  const noter = (m) => {
    memoire = m;
    try {
      localStorage.setItem(CLE, JSON.stringify(m));
    } catch {}
  };

  /* X : contour, o : blanc */
  const DESSIN = [
    '.....XX........',
    '....XooX.......',
    '....XooX.......',
    '....XooX.......',
    '....XooX.......',
    '....XooXXX.....',
    '....XooXooXXX..',
    '.XX.XooXooXooX.',
    'XooXXooXooXooXX',
    'XoooXooooooooXX',
    '.XooXoooooooooX',
    '..XoooooooooooX',
    '..XoooooooooooX',
    '...XooooooooooX',
    '...XoooooooooX.',
    '....XooooooooX.',
    '....XXXXXXXXXX.'
  ];
  const DOUBLE = [
    '...X.........X...',
    '..XoX.......XoX..',
    '.XooXXXXXXXXXooX.',
    'XoooooooooooooooX',
    '.XooXXXXXXXXXooX.',
    '..XoX.......XoX..',
    '...X.........X...'
  ];
  const image = (l, classe) => {
    const c = document.createElement('canvas'),
      x = c.getContext('2d');
    c.width = l[0].length;
    c.height = l.length;
    c.className = classe;
    c.setAttribute('aria-hidden', 'true');
    l.forEach((r, j) => {
      [...r].forEach((p, i) => {
        if (p !== '.') {
          x.fillStyle = p === 'X' ? '#161616' : '#fff';
          x.fillRect(i, j, 1, 1);
        }
      });
    });
    c.style.width = c.width / 1.1 + '%';
    return c;
  };

  let dit = null;
  const dire = (t) => {
    if (!dit) {
      dit = document.createElement('p');
      dit.className = 'aide3d-dit';
      dit.setAttribute('role', 'status');
      document.body.append(dit);
    }
    dit.textContent = t;
  };

  /* trajet du doigt, en secondes et en part de la largeur du personnage : il apparaît, appuie, va à droite, à gauche, revient, lâche */
  const T = [
      [0, 0],
      [0.55, 0],
      [1.25, 0.3],
      [2.35, -0.3],
      [3.05, 0]
    ],
    APPUI = [0.4, 3.15],
    FIN = 3.5;
  const place = (t) => {
    let k = 0;
    while (k < T.length - 2 && t > T[k + 1][0]) k++;
    const [a, x] = T[k],
      [b, y] = T[k + 1],
      u = Math.max(0, Math.min(1, (t - a) / (b - a)));
    return x + (y - x) * u * u * (3 - 2 * u);
  };

  let jeu = null; /* { an, seance, texte, calme, depuis, doigt, joue } */
  function arreter(net) {
    if (!jeu) return;
    const { an, doigt } = jeu,
      c = an.querySelector('canvas.d3');
    jeu.fini = true;
    if (c && jeu.joue) Direct.lacher(c);
    for (const d of doigt) {
      if (net) d.remove();
      else {
        d.style.opacity = 0;
        setTimeout(() => d.remove(), 200);
      }
    }
    jeu = null;
  }
  function battre(j, t) {
    if (j.fini) return;
    requestAnimationFrame((u) => battre(j, u));
    if (!j.an.isConnected) {
      if (t - j.vu > 400) arreter(true);
      return;
    }
    j.vu = t;
    /* on attend que le personnage soit bien en 3D : une image ne se tourne pas */
    if (!j.joue) {
      if (!j.an.classList.contains('en3d') || document.hidden) {
        j.depuis = t;
        return;
      }
      if (t - j.depuis < 900) return;
      j.joue = true;
      j.depuis = t;
      noter({ ...memoire, seance: j.seance, fois: (memoire.fois || 0) + 1 });
      dire(j.texte);
    }
    if (!j.an.classList.contains('en3d') && j.doigt.length)
      return arreter(true); /* repassé en image : plus rien à tourner */
    if (!j.doigt.length) {
      j.doigt = [image(DESSIN, 'doigt3d')];
      if (j.calme) j.doigt.push(image(DOUBLE, 'doigt3d fleche'));
      j.an.append(...j.doigt);
    }
    const s = (t - j.depuis) / 1000,
      d = j.doigt[0];
    if (j.calme) {
      if (s > 4) arreter(true);
      return;
    }
    if (s > FIN) return arreter();
    const L = j.an.clientWidth,
      pas = L / 110,
      dx = Math.round((place(s) * L) / pas) * pas,
      appui = s > APPUI[0] && s < APPUI[1];
    d.style.opacity = Math.min(1, s / 0.2);
    d.style.transform = `translate(${dx}px,${appui ? 0 : -2 * pas}px)`;
    if (appui)
      Direct.poser(
        j.an.querySelector('canvas.d3'),
        -dx / 80
      ); /* même rapport que sous un vrai doigt */
  }
  /* un appui n'importe où, une touche : la personne a la main */
  for (const n of ['pointerdown', 'keydown', 'wheel'])
    document.addEventListener(
      n,
      () => {
        if (jeu) {
          memoire.seance = jeu.seance;
          arreter();
        }
      },
      { capture: true, passive: true }
    );
  /* elle a tourné le personnage elle-même : plus jamais d'aide */
  document.addEventListener('perso-tourne', () => {
    if (!memoire.su) noter({ ...memoire, su: true });
  });

  function proposer(an, seance, texte, calme) {
    if (!an) return arreter(true);
    if (jeu) {
      if (jeu.seance === seance) {
        if (jeu.an !== an) {
          jeu.an = an;
          jeu.doigt = [];
        }
        return;
      }
      arreter(true);
    }
    if (memoire.su || memoire.seance === seance || (memoire.fois || 0) >= FOIS)
      return;
    const t = performance.now();
    jeu = {
      an,
      seance,
      texte,
      calme,
      depuis: t,
      vu: t,
      doigt: [],
      joue: false
    };
    battre(jeu, t);
  }
  return { proposer, arreter, oublier: () => noter({}) };
})();
if (typeof module !== 'undefined') module.exports = Aide3D;
