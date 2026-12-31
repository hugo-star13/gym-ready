'use strict';
/* Barre du cycle : le petit disque est retiré au sol, la barre se lève, les disques se placent un par un de chaque côté, elle retombe et l'onde de choc grandit avec la charge.
   Un cycle complet = 3 gros disques de chaque côté. Entre deux gros disques, un petit disque jaune ou un moyen orange : on le retire et on en met un plus lourd, comme en salle.
   Un seul fichier, aucune image, aucune dépendance.
   const b = barreAnimee(canvas); b.montrer(3, 4); await b.jouer(4, 4); b.arreter(); */
/* biome-ignore lint/correctness/noUnusedVariables: shared global used by fin.js */
const barreAnimee = (() => {
  const W = 208,
    H = 148,
    CX = 104,
    CY = 94,
    GROS = 3,
    R2 = Math.SQRT2,
    R = 17,
    E = 7,
    B = 32; /* rayon et épaisseur d'un gros disque, demi-écart entre les disques intérieurs */
  const PETIT = [9, 4],
    MOYEN = [
      13, 6
    ]; /* disques intermédiaires, rayon et épaisseur : jusqu'à la moitié d'un gros disque, puis au-delà */
  const rvb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const ROUGE = ['#761410', '#A81E18', '#D92B20', '#E85448'].map(rvb),
    ORANGE = ['#8A3A00', '#C65A08', '#F07A1A', '#FFAB63'].map(rvb),
    JAUNE = ['#8A5A00', '#C98A00', '#F2B90F', '#FFDC5E'].map(rvb),
    ACIER = ['#6e727b', '#9a9da5', '#c3c6cc', '#e6e8eb'].map(rvb),
    NOIR = ['#18181B', '#242529', '#323338', '#484A50'].map(rvb),
    TRAIT = [14, 14, 16];
  const BRAISE = ['#FFDC5E', '#F2B90F', '#F07A1A', '#D92B20', '#761410'].map(
    rvb
  ); /* étincelle, de la plus chaude à la plus froide */
  const LG = Math.hypot(-0.2, 0.75, 0.63),
    L = [-0.2 / LG, 0.75 / LG, 0.63 / LG];
  /* force de l'impact, de 1 à 5 selon la part du cycle déjà faite : portée et nombre des ondes, étincelles, rebond et secousse en pixels */
  const FORCE = [
    null,
    { r: 11, ondes: 1, feux: 18, rebond: 0, secousse: 0, ton: 1 },
    { r: 19, ondes: 1, feux: 28, rebond: 1, secousse: 0, ton: 2 },
    { r: 27, ondes: 2, feux: 40, rebond: 2, secousse: 1, ton: 3 },
    { r: 35, ondes: 2, feux: 54, rebond: 3, secousse: 1, ton: 3 },
    { r: 44, ondes: 3, feux: 72, rebond: 4, secousse: 2, ton: 3 }
  ];
  const CLAIR = [null, [154, 157, 165], [110, 114, 123], TRAIT],
    NUIT = [null, [110, 114, 123], [170, 174, 182], [241, 241, 241]];
  const LEVEE = 10,
    ECART = 26,
    idx = (x, y) => y * W + x,
    memoire = new Map();

  /* disques posés après « faites » séances sur « prevues » : [rayon, épaisseur] du plus près au plus loin du centre */
  const charge = (faites, prevues) => {
    const p = Math.max(1, Math.round(prevues) || 1),
      f = Math.max(0, Math.min(p, Math.round(faites) || 0)),
      gros = Math.floor((GROS * f) / p),
      reste = (GROS * f) % p;
    return [
      ...Array(gros).fill([R, E]),
      ...(reste ? [2 * reste > p ? MOYEN : PETIT] : [])
    ];
  };
  const nbGros = (D) => D.filter((d) => d[0] === R).length,
    largeur = (D) => D.reduce((s, d) => s + d[1], 0);

  /* pièces : barre et disques D de chaque côté, ceux à partir du rang « fixes » décalés de « ecart » ; puis les gros disques à gagner en pointillé */
  const pieces = (D, fixes, ecart) => {
    const cle = D.join('/') + '-' + fixes + '-' + ecart;
    if (memoire.has(cle)) return memoire.get(cle);
    const zb = new Float32Array(W * H).fill(-1e9),
      id = new Uint8Array(W * H),
      col = new Uint8Array(W * H * 3),
      out = new Uint8ClampedArray(W * H * 4),
      bout = B + GROS * E + 9;
    const point = (x, y, z, nx, ny, nz, pal, k) => {
      const i = Math.round((x - y) / R2 + CX),
        j = Math.round((x + y) / R2 / 2 - z * 0.866 + CY);
      if (i < 0 || i >= W || j < 0 || j >= H) return;
      const d = ((x + y) / R2) * 0.866 + z * 0.5,
        q = idx(i, j);
      if (d <= zb[q]) return;
      const c =
        pal[
          Math.max(
            0,
            Math.min(
              3,
              Math.trunc((nx * L[0] + ny * L[1] + nz * L[2]) * 2.4 + 1.25)
            )
          )
        ];
      zb[q] = d;
      id[q] = k;
      col.set(c, q * 3);
    };
    const cylindre = (x0, x1, r, pal, k, z) => {
      const A = r > 9 ? 260 : 90,
        nu = Math.max(4, Math.ceil((x1 - x0) * 2)),
        nr = Math.ceil(r * 2) + 1;
      for (let a = 0; a < A; a++) {
        const c = Math.cos((a / A) * 2 * Math.PI),
          s = Math.sin((a / A) * 2 * Math.PI);
        for (let u = 0; u <= nu; u++)
          point(x0 + ((x1 - x0) * u) / nu, r * c, z + r * s, 0, c, s, pal, k);
        for (let q = 0; q <= nr; q++) {
          const v = (r * q) / nr;
          point(x0, v * c, z + v * s, -0.3, 0.4, 0.3, pal, k);
          point(x1, v * c, z + v * s, 0.3, 0.4, 0.3, pal, k);
        }
      }
    };
    cylindre(-bout, bout, 1.75, ACIER, 1, R + 0.3);
    cylindre(-B, -B + 3, 3, ACIER, 2, R);
    cylindre(B - 3, B, 3, ACIER, 3, R);
    let k = 10,
      pos = B;
    D.forEach(([r, e], i) => {
      const x = pos + (i >= fixes ? ecart : 0);
      pos += e;
      for (const s of [-1, 1]) {
        const x0 = s > 0 ? x : -x - e,
          x1 = x0 + e;
        cylindre(
          x0,
          x1,
          r,
          r === R ? ROUGE : r === MOYEN[0] ? ORANGE : JAUNE,
          k,
          R
        );
        cylindre(x0 - 0.3, x1 + 0.3, Math.min(5, r * 0.45), NOIR, k + 1, R);
        k += 2;
      }
    });
    const pose = (q, c) => {
        out[q * 4] = c[0];
        out[q * 4 + 1] = c[1];
        out[q * 4 + 2] = c[2];
        out[q * 4 + 3] = 255;
      },
      V = [-1, 1, -W, W],
      bord = (m, f) => {
        for (let y = 1; y < H - 1; y++)
          for (let x = 1; x < W - 1; x++) {
            const q = idx(x, y);
            if (!m[q] && V.some((v) => m[q + v])) f(q, x, y);
          }
      };
    for (let q = 0; q < W * H; q++)
      if (id[q]) pose(q, col.subarray(q * 3, q * 3 + 3));
    bord(id, (q) => pose(q, TRAIT));
    for (let y = 0; y < H - 1; y++)
      for (let x = 0; x < W - 1; x++) {
        const q = idx(x, y);
        for (const v of [W, 1])
          if (id[q] && id[q + v] && id[q] !== id[q + v])
            pose(zb[q] <= zb[q + v] ? q : q + v, TRAIT);
      }
    const vide = new Uint8Array(W * H);
    for (let i = ecart ? Math.min(fixes, nbGros(D)) : nbGros(D); i < GROS; i++)
      for (const s of [-1, 1])
        for (let a = 0; a < 260; a++)
          for (let v = 0; v <= 34; v++)
            for (let u = 0; u <= 14; u++) {
              const c = (a / 260) * 2 * Math.PI,
                r = (R * v) / 34,
                x = s * (B + (i + u / 14) * E),
                y = r * Math.cos(c);
              vide[
                idx(
                  Math.round((x - y) / R2 + CX),
                  Math.round(
                    (x + y) / R2 / 2 - (R + r * Math.sin(c)) * 0.866 + CY
                  )
                )
              ] = 1;
            }
    const libre = out.slice();
    for (let q = 0; q < W * H; q++)
      if (vide[q] && !libre[q * 4 + 3]) pose(q, [236, 238, 240]);
    bord(vide, (q, x, y) => {
      if (!libre[q * 4 + 3])
        pose(q, (x + y) % 4 < 2 ? [110, 114, 123] : [236, 238, 240]);
    });
    memoire.set(cle, out);
    return out;
  };

  /* sol : 0 rien, 1 dalle, 2 contour en pointillé ; et coordonnées au sol de chaque pixel */
  const auSol = (x, y) => {
    const u = (x - CX) * R2,
      v = (y - CY) * 2 * R2;
    return [(u + v) / 2, (v - u) / 2];
  };
  const dessiner = (
    cv,
    D,
    { h = 0, fixes = D.length, ecart = 0, choc = -1, dy = 0, n = 1 } = {}
  ) => {
    const c = cv.getContext('2d'),
      im = c.createImageData(W, H),
      d = im.data,
      bout = B + GROS * E + 9,
      X = Math.max(66, bout + 6),
      Y = 25,
      large = largeur(D),
      poses = largeur(ecart ? D.slice(0, fixes) : D),
      P = pieces(D, fixes, ecart),
      haut = Math.round(h);
    const f = FORCE[n],
      racine = document.documentElement.dataset.theme,
      sombre = racine
        ? racine === 'dark'
        : matchMedia('(prefers-color-scheme:dark)').matches;
    const met = (x, y, k) => {
      y += dy;
      if (x < 0 || y < 0 || x >= W || y >= H) return;
      const q = idx(x, y) * 4;
      d[q] = k[0];
      d[q + 1] = k[1];
      d[q + 2] = k[2];
      d[q + 3] = 255;
    };
    const dalle = (x, y) => {
      const [px, py] = auSol(x, y);
      return Math.abs(px) <= X && Math.abs(py) <= Y;
    };
    const teinte = (x, y, ton) => (sombre && !dalle(x, y) ? NUIT : CLAIR)[ton],
      ombre = haut > 4 ? [226, 228, 232] : [205, 207, 212];
    for (let y = 0; y < H; y++)
      for (let x = 0; x < W; x++) {
        const [px, py] = auSol(x, y);
        if (Math.abs(px) <= X && Math.abs(py) <= Y) {
          const a = Math.abs(px + 3);
          met(
            x,
            y,
            (poses && a > B - 1 && a < B + poses + 2 && py < 3 && py > -20) ||
              (Math.abs(py + 7) < 1.6 && Math.abs(px) < bout)
              ? ombre
              : [252, 252, 252]
          );
        } else if (
          (x >> 1) % 2 === 0 &&
          (dalle(x - 1, y) ||
            dalle(x + 1, y) ||
            dalle(x, y - 1) ||
            dalle(x, y + 1))
        )
          met(x, y, TRAIT);
        if (choc >= 0) {
          /* anneaux autour de la barre, au sol : pleins, puis en pointillé quand ils faiblissent */
          const dist = Math.hypot(Math.max(Math.abs(px) - B - large, 0), py);
          for (let o = 0; o < f.ondes; o++) {
            const t = (choc - o * 0.1) / (0.34 + 0.05 * n);
            if (t <= 0 || t >= 1) continue;
            const r = 7 + (f.r - o * 7) * (1 - (1 - t) ** 2),
              ep = (o ? 1.5 : 1.5 + 0.45 * n) * (1 - t * 0.5);
            if (
              Math.abs(dist - r) < ep &&
              (t < 0.55 || (x + y) % 4 < (t < 0.8 ? 2 : 1))
            )
              met(x, y, teinte(x, y, Math.max(1, f.ton - o)));
          }
        }
      }
    /* étincelles : elles partent de sous les disques à l'impact, montent, retombent et refroidissent du jaune au rouge */
    const etincelles = (devant) => {
      if (choc < 0) return;
      for (let i = 0; i < f.feux; i++) {
        if (i % 3 > 0 !== devant) continue;
        const al = (k) => ((i * k) % 97) / 97,
          cote = i % 2 ? 1 : -1,
          vie = 0.36 + 0.32 * al(41),
          t = choc / vie;
        if (t >= 1) continue;
        const v = (34 + 15 * n) * (0.45 + 0.55 * al(29)),
          an = (al(59) - 0.5) * 2.6 + (devant ? 0.9 : -0.9) * cote,
          vx = cote * Math.cos(an) * v,
          vy = (devant ? 1 : -1) * Math.abs(Math.sin(an)) * v,
          vz = (62 + 13 * n) * (0.35 + 0.65 * al(71)),
          x0 = cote * (B + al(37) * large),
          y0 = devant ? 5 : -5;
        const lieu = (s) => {
          const x = x0 + vx * s,
            y = y0 + vy * s,
            z = Math.max(0, vz * s - 150 * s * s);
          return [
            Math.round((x - y) / R2 + CX),
            Math.round((x + y) / R2 / 2 - z * 0.866 + CY)
          ];
        };
        const nuit = sombre ? 0 : 1,
          gros = t < 0.75 && i % 4 !== 0;
        for (let q = 6; q >= 0; q--) {
          const s = choc - q * 0.01;
          if (s < 0) continue;
          const [x, y] = lieu(s),
            c =
              BRAISE[Math.min(4, Math.floor(t * 2.6 + q * 0.34 + 0.6 * nuit))];
          met(x, y, c);
          if (gros && q < 4) {
            met(x + 1, y, c);
            met(x, y + 1, c);
            if (!q) met(x + 1, y + 1, c);
          }
        }
      }
    };
    etincelles(false);
    for (let y = 0; y < H; y++)
      for (let x = 0; x < W; x++) {
        const q = idx(x, y) * 4;
        if (P[q + 3]) met(x, y - haut, [P[q], P[q + 1], P[q + 2]]);
      }
    etincelles(true);
    c.putImageData(im, 0, 0);
  };

  const doux = (x) => x * x * (3 - 2 * x),
    borne = (x) => Math.max(0, Math.min(1, x)),
    calme = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
  return (cv) => {
    cv.width = W;
    cv.height = H;
    cv.style.imageRendering = 'pixelated';
    let boucle = 0,
      finir = null;
    const arreter = () => {
      cancelAnimationFrame(boucle);
      if (finir) {
        const f = finir;
        finir = null;
        f();
      }
    };
    /* passage d'une charge à la suivante : les gros disques communs restent, le petit est retiré, les nouveaux arrivent */
    const passage = (n, p) => {
      const avant = charge(n - 1, p),
        apres = charge(n, p),
        pareil = avant.join('/') === apres.join('/'),
        fixes = pareil ? apres.length : nbGros(avant);
      return {
        avant,
        apres,
        fixes,
        sort: !pareil && avant.length > fixes,
        ajouts: pareil ? 0 : apres.length - fixes
      };
    };
    /* calcule d'avance, une image à la fois, les positions du prochain passage : rien ne saccade sur un téléphone lent */
    const ecarts = [];
    for (let e = ECART; e > 0; e -= 2) ecarts.push(e);
    let attente = 0;
    const preparer = (n, p) => {
      clearTimeout(attente);
      if (n > p || calme()) return;
      const c = passage(n, p),
        reste = [
          ...(c.sort ? ecarts.map((e) => [c.avant, c.fixes, e]).reverse() : []),
          [c.apres.slice(0, c.fixes), c.fixes, 0],
          ...Array.from(
            { length: c.ajouts },
            (_, i) => c.fixes + i + 1
          ).flatMap((m) =>
            [...ecarts, 0].map((e) => [c.apres.slice(0, m), e ? m - 1 : m, e])
          ),
          [c.apres, c.apres.length, 0]
        ];
      const suite = () => {
        pieces(...reste.shift());
        if (reste.length) attente = setTimeout(suite, 16);
      };
      attente = setTimeout(suite, 60);
    };
    const montrer = (faites, prevues) => {
      arreter();
      dessiner(cv, charge(faites, prevues));
      preparer(faites + 1, prevues);
    };
    /* joue l'arrivée de la séance n° « faites » ; au-delà du cycle prévu, la barre pleine se lève et retombe sans nouveau disque */
    const jouer = (faites, prevues) => {
      arreter();
      if (faites < 1 || calme()) {
        montrer(faites, prevues);
        return Promise.resolve();
      }
      const c = passage(faites, prevues),
        n = Math.max(1, Math.min(5, Math.ceil((5 * faites) / prevues))),
        f = FORCE[n],
        T0 = c.sort ? 0.34 : 0,
        T1 = T0 + 0.26 + 0.03 * n,
        UN = 0.4,
        T2 = T1 + (c.ajouts * UN || 0.16),
        T3 = T2 + 0.14,
        T4 = T3 + 0.15,
        FIN = T4 + Math.max(0.7, 0.34 + 0.05 * n + f.ondes * 0.1);
      return new Promise((ok) => {
        clearTimeout(attente);
        finir = () => {
          dessiner(cv, c.apres);
          preparer(faites + 1, prevues);
          ok();
        };
        let debut = 0;
        const pas = (ms) => {
          debut = debut || ms;
          const t = (ms - debut) / 1000;
          if (t >= FIN) {
            arreter();
            return;
          }
          const choc = t - T4,
            rebond =
              choc >= 0 && choc < 0.2
                ? f.rebond * Math.sin((choc / 0.2) * Math.PI)
                : 0;
          const h =
            t < T0
              ? 0
              : t < T1
                ? LEVEE * doux((t - T0) / (T1 - T0))
                : t < T3
                  ? LEVEE
                  : t < T4
                    ? LEVEE * (1 - borne((t - T3) / (T4 - T3)) ** 2)
                    : rebond;
          const pair = (x) => Math.max(2, Math.round((ECART * x) / 2) * 2);
          const dy =
            choc >= 0 && choc < 0.24
              ? Math.round(
                  f.secousse *
                    (1 - choc / 0.24) *
                    (Math.floor(choc / 0.04) % 2 ? -1 : 1)
                )
              : 0;
          if (t < T0)
            dessiner(cv, c.avant, {
              n,
              fixes: c.fixes,
              ecart: pair((t / T0) ** 2)
            });
          else if (t < T1) dessiner(cv, c.apres.slice(0, c.fixes), { h, n });
          else if (c.ajouts && t < T2) {
            const i = Math.min(c.ajouts - 1, Math.floor((t - T1) / UN)),
              m = c.fixes + i;
            dessiner(cv, c.apres.slice(0, m + 1), {
              h,
              n,
              fixes: m,
              ecart: pair(1 - ((t - T1) / UN - i) ** 2)
            });
          } else dessiner(cv, c.apres, { h, choc, dy, n });
          boucle = requestAnimationFrame(pas);
        };
        boucle = requestAnimationFrame(pas);
      });
    };
    return { montrer, jouer, arreter };
  };
})();
