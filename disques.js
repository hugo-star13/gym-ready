'use strict';
/* Barre du cycle : le petit disque est retiré au sol, la barre se lève, les disques se placent un par un de chaque côté, elle retombe et l'onde de choc grandit avec la charge.
   Un cycle complet = 3 gros disques de chaque côté. Entre deux gros disques, un petit disque jaune ou un moyen orange : on le retire et on en met un plus lourd, comme en salle.
   Un seul fichier, aucune image, aucune dépendance.
   const b = barreAnimee(canvas); b.montrer(3, 4); await b.jouer(4, 4); b.arreter(); */
const barreAnimee = (() => {
  const W = 208, H = 148, CX = 104, CY = 94, GROS = 3, R2 = Math.SQRT2, R = 17, E = 7, B = 32; /* rayon et épaisseur d'un gros disque, demi-écart entre les disques intérieurs */
  const PETIT = [9, 4], MOYEN = [13, 6]; /* disques intermédiaires, rayon et épaisseur : jusqu'à la moitié d'un gros disque, puis au-delà */
  const rvb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const ROUGE = ['#761410', '#A81E18', '#D92B20', '#E85448'].map(rvb), ORANGE = ['#8A3A00', '#C65A08', '#F07A1A', '#FFAB63'].map(rvb), JAUNE = ['#8A5A00', '#C98A00', '#F2B90F', '#FFDC5E'].map(rvb), ACIER = ['#6e727b', '#9a9da5', '#c3c6cc', '#e6e8eb'].map(rvb), NOIR = ['#18181B', '#242529', '#323338', '#484A50'].map(rvb), TRAIT = [14, 14, 16];
  const BRAISE = ['#FFDC5E', '#F2B90F', '#F07A1A', '#D92B20', '#761410'].map(rvb); /* étincelle, de la plus chaude à la plus froide */
  const LG = Math.hypot(-.2, .75, .63), L = [-.2 / LG, .75 / LG, .63 / LG];
  /* force de l'impact, de 1 à 5 selon la part du cycle déjà faite : portée et nombre des ondes, étincelles, rebond et secousse en pixels */
  const FORCE = [null, { r: 11, ondes: 1, feux: 18, rebond: 0, secousse: 0, ton: 1 }, { r: 19, ondes: 1, feux: 28, rebond: 1, secousse: 0, ton: 2 }, { r: 27, ondes: 2, feux: 40, rebond: 2, secousse: 1, ton: 3 }, { r: 35, ondes: 2, feux: 54, rebond: 3, secousse: 1, ton: 3 }, { r: 44, ondes: 3, feux: 72, rebond: 4, secousse: 2, ton: 3 }];
  const CLAIR = [null, [154, 157, 165], [110, 114, 123], TRAIT], NUIT = [null, [110, 114, 123], [170, 174, 182], [241, 241, 241]];
  const LEVEE = 10, ECART = 26, N = W * H, idx = (x, y) => y * W + x, memoire = new Map(), tampons = new WeakMap();
  const BOUT = B + GROS * E + 9, SOL_X = Math.max(66, BOUT + 6), SOL_Y = 25;

  /* tables trigonométriques précalculées pour éviter Math.cos / Math.sin dans les boucles de cylindres */
  const trig = (A) => {
    const cs = new Float64Array(A), sn = new Float64Array(A);
    for (let a = 0; a < A; a++) { const t = a / A * 2 * Math.PI; cs[a] = Math.cos(t); sn[a] = Math.sin(t); }
    return [cs, sn];
  };
  const [COS260, SIN260] = trig(260), [COS90, SIN90] = trig(90);

  /* tampons de travail réutilisés entre appels de pieces() et base statique de la barre nue */
  const zb = new Float32Array(N), id = new Uint8Array(N), col = new Uint8Array(N * 3);
  const teinteN = (nx, ny, nz, pal) => pal[Math.max(0, Math.min(3, Math.trunc((nx * L[0] + ny * L[1] + nz * L[2]) * 2.4 + 1.25)))];
  const point = (x, y, z, r0, g0, b0, k) => {
    const i = Math.round((x - y) / R2 + CX), j = Math.round((x + y) / R2 / 2 - z * .866 + CY); if (i < 0 || i >= W || j < 0 || j >= H) return;
    const d = (x + y) / R2 * .866 + z * .5, q = j * W + i; if (d <= zb[q]) return;
    zb[q] = d; id[q] = k; const q3 = q * 3; col[q3] = r0; col[q3 + 1] = g0; col[q3 + 2] = b0;
  };
  const cylindre = (x0, x1, r, pal, k, z) => {
    const grand = r > 9, A = grand ? 260 : 90, cs = grand ? COS260 : COS90, sn = grand ? SIN260 : SIN90;
    const nu = Math.max(4, Math.ceil((x1 - x0) * 2)), nr = Math.ceil(r * 2) + 1, dx = x1 - x0;
    const cG = teinteN(-.3, .4, .3, pal), cD = teinteN(.3, .4, .3, pal);
    const gR = cG[0], gG = cG[1], gB = cG[2], dR = cD[0], dG = cD[1], dB = cD[2];
    for (let a = 0; a < A; a++) {
      const c = cs[a], s = sn[a], cLat = teinteN(0, c, s, pal), lR = cLat[0], lG = cLat[1], lB = cLat[2], yr = r * c, zr = z + r * s;
      for (let u = 0; u <= nu; u++) point(x0 + dx * u / nu, yr, zr, lR, lG, lB, k);
      for (let q = 0; q <= nr; q++) { const v = r * q / nr, vy = v * c, vz = z + v * s; point(x0, vy, vz, gR, gG, gB, k); point(x1, vy, vz, dR, dG, dB, k); }
    }
  };
  let BARRE_ZB = null, BARRE_ID = null, BARRE_COL = null;
  const initBarre = () => {
    zb.fill(-1e9); id.fill(0); col.fill(0);
    cylindre(-BOUT, BOUT, 1.75, ACIER, 1, R + .3); cylindre(-B, -B + 3, 3, ACIER, 2, R); cylindre(B - 3, B, 3, ACIER, 3, R);
    BARRE_ZB = zb.slice(); BARRE_ID = id.slice(); BARRE_COL = col.slice();
  };

  /* masques statiques des 3 emplacements de gros disques en pointillé (surfaces des cylindres uniquement) */
  const emplacements = Array(GROS).fill(null), masquesVides = Array(GROS).fill(null);
  const emplacement = (i) => {
    if (emplacements[i]) return emplacements[i];
    const m = new Uint8Array(N);
    for (const s of [-1, 1]) {
      const x0 = s * (B + i * E), x1 = s * (B + (i + 1) * E);
      for (let a = 0; a < 260; a++) {
        const ca = COS260[a], sa = SIN260[a], yr = R * ca, zr = (R + R * sa) * .866;
        for (let u = 0; u <= 14; u++) {
          const x = s * (B + (i + u / 14) * E);
          m[idx(Math.round((x - yr) / R2 + CX), Math.round((x + yr) / R2 / 2 - zr + CY))] = 1;
        }
        for (let v = 0; v <= 34; v++) {
          const r = R * v / 34, y = r * ca, z = (R + r * sa) * .866;
          m[idx(Math.round((x0 - y) / R2 + CX), Math.round((x0 + y) / R2 / 2 - z + CY))] = 1;
          m[idx(Math.round((x1 - y) / R2 + CX), Math.round((x1 + y) / R2 / 2 - z + CY))] = 1;
        }
      }
    }
    return (emplacements[i] = m);
  };
  const masqueVide = (debut) => {
    if (debut >= GROS) return null;
    if (masquesVides[debut]) return masquesVides[debut];
    const vide = new Uint8Array(N);
    for (let i = debut; i < GROS; i++) {
      const m = emplacement(i);
      for (let q = 0; q < N; q++) if (m[q]) vide[q] = 1;
    }
    const fill = [], bordF = [], bordC = [];
    for (let q = 0; q < N; q++) if (vide[q]) fill.push(q);
    for (let y = 1; y < H - 1; y++) {
      const row = y * W;
      for (let x = 1; x < W - 1; x++) {
        const q = row + x;
        if (!vide[q] && (vide[q - 1] || vide[q + 1] || vide[q - W] || vide[q + W])) {
          ((x + y) % 4 < 2 ? bordF : bordC).push(q);
        }
      }
    }
    return (masquesVides[debut] = { fill: Int32Array.from(fill), bordF: Int32Array.from(bordF), bordC: Int32Array.from(bordC) });
  };

  /* données statiques du sol : coordonnées, dalle, pixels de base (dalle + contour pointillé) et zones d'ombres */
  const SOL_PX = new Float64Array(N), SOL_PY = new Float64Array(N), SOL_DALLE = new Uint8Array(N), SOL_BASE = new Uint8ClampedArray(N * 4);
  const { OMBRE_BARRE, OMBRE_ZONE_Q, OMBRE_ZONE_A } = (() => {
    const estDalle = (x, y) => { const u = (x - CX) * R2, v = (y - CY) * 2 * R2; return Math.abs((u + v) / 2) <= SOL_X && Math.abs((v - u) / 2) <= SOL_Y; };
    const barre = [], zoneQ = [], zoneA = [];
    for (let y = 0; y < H; y++) {
      const row = y * W, v = (y - CY) * 2 * R2;
      for (let x = 0; x < W; x++) {
        const q = row + x, u = (x - CX) * R2, px = (u + v) / 2, py = (v - u) / 2, q4 = q * 4;
        SOL_PX[q] = px; SOL_PY[q] = py;
        if (Math.abs(px) <= SOL_X && Math.abs(py) <= SOL_Y) {
          SOL_DALLE[q] = 1;
          SOL_BASE[q4] = 252; SOL_BASE[q4 + 1] = 252; SOL_BASE[q4 + 2] = 252; SOL_BASE[q4 + 3] = 255;
          if (Math.abs(py + 7) < 1.6 && Math.abs(px) < BOUT) barre.push(q);
          if (py < 3 && py > -20) { const a = Math.abs(px + 3); if (a > B - 1) { zoneQ.push(q); zoneA.push(a); } }
        } else if ((x >> 1) % 2 === 0 && (estDalle(x - 1, y) || estDalle(x + 1, y) || estDalle(x, y - 1) || estDalle(x, y + 1))) {
          SOL_BASE[q4] = TRAIT[0]; SOL_BASE[q4 + 1] = TRAIT[1]; SOL_BASE[q4 + 2] = TRAIT[2]; SOL_BASE[q4 + 3] = 255;
        }
      }
    }
    return { OMBRE_BARRE: Int32Array.from(barre), OMBRE_ZONE_Q: Int32Array.from(zoneQ), OMBRE_ZONE_A: Float64Array.from(zoneA) };
  })();

  /* disques posés après « faites » séances sur « prevues » : [rayon, épaisseur] du plus près au plus loin du centre */
  const charge = (faites, prevues) => {
    const p = Math.max(1, Math.round(prevues) || 1), f = Math.max(0, Math.min(p, Math.round(faites) || 0)), gros = Math.floor(GROS * f / p), reste = GROS * f % p;
    return [...Array(gros).fill([R, E]), ...(reste ? [2 * reste > p ? MOYEN : PETIT] : [])];
  };
  const nbGros = (D) => D.filter((d) => d[0] === R).length, largeur = (D) => D.reduce((s, d) => s + d[1], 0);
  const clePieces = (D, fixes, ecart) => D.join('/') + '-' + fixes + '-' + ecart;

  /* pièces : barre et disques D de chaque côté, ceux à partir du rang « fixes » décalés de « ecart » ; puis les gros disques à gagner en pointillé */
  const pieces = (D, fixes, ecart) => {
    const cle = clePieces(D, fixes, ecart); if (memoire.has(cle)) return memoire.get(cle);
    if (!BARRE_ZB) initBarre();
    zb.set(BARRE_ZB); id.set(BARRE_ID); col.set(BARRE_COL);
    const out = new Uint8ClampedArray(N * 4);
    let k = 10, pos = B; D.forEach(([r, e], i) => { const x = pos + (i >= fixes ? ecart : 0); pos += e; for (const s of [-1, 1]) { const x0 = s > 0 ? x : -x - e, x1 = x0 + e; cylindre(x0, x1, r, r === R ? ROUGE : r === MOYEN[0] ? ORANGE : JAUNE, k, R); cylindre(x0 - .3, x1 + .3, Math.min(5, r * .45), NOIR, k + 1, R); k += 2; } });
    const pose = (q, c) => { const q4 = q * 4; out[q4] = c[0]; out[q4 + 1] = c[1]; out[q4 + 2] = c[2]; out[q4 + 3] = 255; };
    for (let q = 0; q < N; q++) if (id[q]) { const q3 = q * 3, q4 = q * 4; out[q4] = col[q3]; out[q4 + 1] = col[q3 + 1]; out[q4 + 2] = col[q3 + 2]; out[q4 + 3] = 255; }
    for (let y = 1; y < H - 1; y++) {
      const row = y * W;
      for (let x = 1; x < W - 1; x++) { const q = row + x; if (!id[q] && (id[q - 1] || id[q + 1] || id[q - W] || id[q + W])) pose(q, TRAIT); }
    }
    for (let y = 0; y < H - 1; y++) {
      const row = y * W;
      for (let x = 0; x < W - 1; x++) {
        const q = row + x, idq = id[q]; if (!idq) continue;
        const qd = q + W, qr = q + 1;
        if (id[qd] && idq !== id[qd]) pose(zb[q] <= zb[qd] ? q : qd, TRAIT);
        if (id[qr] && idq !== id[qr]) pose(zb[q] <= zb[qr] ? q : qr, TRAIT);
      }
    }
    const m = masqueVide(ecart ? Math.min(fixes, nbGros(D)) : nbGros(D));
    if (m) {
      const { fill, bordF, bordC } = m;
      for (let i = 0; i < fill.length; i++) { const q4 = fill[i] * 4; if (!out[q4 + 3]) { out[q4] = 236; out[q4 + 1] = 238; out[q4 + 2] = 240; out[q4 + 3] = 255; } }
      for (let i = 0; i < bordF.length; i++) { const q4 = bordF[i] * 4; if (!out[q4 + 3]) { out[q4] = 110; out[q4 + 1] = 114; out[q4 + 2] = 123; out[q4 + 3] = 255; } }
      for (let i = 0; i < bordC.length; i++) { const q4 = bordC[i] * 4; if (!out[q4 + 3]) { out[q4] = 236; out[q4 + 1] = 238; out[q4 + 2] = 240; out[q4 + 3] = 255; } }
    }
    let nbOp = 0; for (let q = 0; q < N; q++) if (out[q * 4 + 3]) nbOp++;
    const opaques = new Int32Array(nbOp);
    for (let q = 0, p = 0; q < N; q++) if (out[q * 4 + 3]) opaques[p++] = q;
    const res = { data: out, idx: opaques };
    memoire.set(cle, res); return res;
  };

  const dessiner = (cv, D, { h = 0, fixes = D.length, ecart = 0, choc = -1, dy = 0, n = 1 } = {}) => {
    const c = cv.getContext('2d');
    let im = tampons.get(cv); if (!im) { im = c.createImageData(W, H); tampons.set(cv, im); }
    const d = im.data, large = largeur(D), poses = largeur(ecart ? D.slice(0, fixes) : D), { data: P, idx: op } = pieces(D, fixes, ecart), haut = Math.round(h);
    const f = FORCE[n], racine = document.documentElement.dataset.theme, sombre = racine ? racine === 'dark' : matchMedia('(prefers-color-scheme:dark)').matches;
    const met = (x, y, k) => { y += dy; if (x < 0 || y < 0 || x >= W || y >= H) return; const q = (y * W + x) * 4; d[q] = k[0]; d[q + 1] = k[1]; d[q + 2] = k[2]; d[q + 3] = 255; };
    const ombre = haut > 4 ? [226, 228, 232] : [205, 207, 212], or = ombre[0], og = ombre[1], ob = ombre[2];
    if (dy === 0) d.set(SOL_BASE);
    else if (dy >= H || dy <= -H) d.fill(0);
    else if (dy > 0) { const cut = dy * W * 4; d.fill(0, 0, cut); d.set(SOL_BASE.subarray(0, N * 4 - cut), cut); }
    else { const cut = -dy * W * 4; d.set(SOL_BASE.subarray(cut), 0); d.fill(0, N * 4 - cut); }
    const dyW = dy * W;
    for (let i = 0; i < OMBRE_BARRE.length; i++) {
      const dst = OMBRE_BARRE[i] + dyW;
      if (dst >= 0 && dst < N) { const d4 = dst * 4; d[d4] = or; d[d4 + 1] = og; d[d4 + 2] = ob; d[d4 + 3] = 255; }
    }
    if (poses) {
      const lim = B + poses + 2;
      for (let i = 0; i < OMBRE_ZONE_Q.length; i++) if (OMBRE_ZONE_A[i] < lim) {
        const dst = OMBRE_ZONE_Q[i] + dyW;
        if (dst >= 0 && dst < N) { const d4 = dst * 4; d[d4] = or; d[d4 + 1] = og; d[d4 + 2] = ob; d[d4 + 3] = 255; }
      }
    }
    if (choc >= 0) { /* anneaux autour de la barre, au sol : pleins, puis en pointillé quand ils faiblissent */
      const ondes = []; let maxR = 0;
      for (let o = 0; o < f.ondes; o++) {
        const t = (choc - o * .1) / (.34 + .05 * n); if (t <= 0 || t >= 1) continue;
        const r = 7 + (f.r - o * 7) * (1 - (1 - t) ** 2), ep = (o ? 1.5 : 1.5 + .45 * n) * (1 - t * .5), ton = Math.max(1, f.ton - o);
        const cClair = CLAIR[ton], cNuit = sombre ? NUIT[ton] : cClair;
        ondes.push({ r, ep, seuil: t < .55 ? 4 : t < .8 ? 2 : 1, cClair, cNuit });
        if (r + ep + 1e-9 > maxR) maxR = r + ep + 1e-9;
      }
      if (ondes.length) {
        const bx = B + large, yMin = Math.max(0, -dy), yMax = Math.min(H, H - dy), nO = ondes.length;
        for (let y = yMin; y < yMax; y++) {
          const row = y * W, dRow = (y + dy) * W;
          for (let x = 0; x < W; x++) {
            const q = row + x, py = SOL_PY[q];
            if (py >= maxR || py <= -maxR) continue;
            const ax = Math.abs(SOL_PX[q]), dx = ax > bx ? ax - bx : 0;
            if (dx >= maxR) continue;
            const dist = Math.hypot(dx, py), mod = (x + y) & 3;
            for (let o = 0; o < nO; o++) {
              const on = ondes[o];
              if (Math.abs(dist - on.r) < on.ep && mod < on.seuil) {
                const k = SOL_DALLE[q] ? on.cClair : on.cNuit, d4 = (dRow + x) * 4;
                d[d4] = k[0]; d[d4 + 1] = k[1]; d[d4 + 2] = k[2]; d[d4 + 3] = 255;
              }
            }
          }
        }
      }
    }
    /* étincelles : elles partent de sous les disques à l'impact, montent, retombent et refroidissent du jaune au rouge */
    const etincelles = (devant) => { if (choc < 0) return; for (let i = 0; i < f.feux; i++) {
      if ((i % 3 > 0) !== devant) continue; const al = (k) => (i * k % 97) / 97, cote = i % 2 ? 1 : -1, vie = .36 + .32 * al(41), t = choc / vie; if (t >= 1) continue;
      const v = (34 + 15 * n) * (.45 + .55 * al(29)), an = (al(59) - .5) * 2.6 + (devant ? .9 : -.9) * cote, vx = cote * Math.cos(an) * v, vy = (devant ? 1 : -1) * Math.abs(Math.sin(an)) * v, vz = (62 + 13 * n) * (.35 + .65 * al(71)), x0 = cote * (B + al(37) * large), y0 = devant ? 5 : -5;
      const nuit = sombre ? 0 : 1, gros = t < .75 && i % 4 !== 0;
      for (let q = 6; q >= 0; q--) { const s = choc - q * .01; if (s < 0) continue; const sx = x0 + vx * s, sy = y0 + vy * s, sz = Math.max(0, vz * s - 150 * s * s), x = Math.round((sx - sy) / R2 + CX), y = Math.round((sx + sy) / R2 / 2 - sz * .866 + CY), c = BRAISE[Math.min(4, Math.floor(t * 2.6 + q * .34 + .6 * nuit))]; met(x, y, c); if (gros && q < 4) { met(x + 1, y, c); met(x, y + 1, c); if (!q) met(x + 1, y + 1, c); } }
    } };
    etincelles(false);
    const dec = (dy - haut) * W;
    for (let i = 0; i < op.length; i++) {
      const q = op[i], dst = q + dec;
      if (dst >= 0 && dst < N) { const q4 = q * 4, d4 = dst * 4; d[d4] = P[q4]; d[d4 + 1] = P[q4 + 1]; d[d4 + 2] = P[q4 + 2]; d[d4 + 3] = 255; }
    }
    etincelles(true);
    c.putImageData(im, 0, 0);
  };

  const doux = (x) => x * x * (3 - 2 * x), borne = (x) => Math.max(0, Math.min(1, x)), calme = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
  return (cv) => {
    cv.width = W; cv.height = H; cv.style.imageRendering = 'pixelated'; let boucle = 0, finir = null, attente = 0, attenteIdle = false, gen = 0;
    const annuler = () => {
      gen++;
      if (!attente) return;
      if (attenteIdle && typeof cancelIdleCallback === 'function') cancelIdleCallback(attente);
      else clearTimeout(attente);
      attente = 0; attenteIdle = false;
    };
    const arreter = () => { cancelAnimationFrame(boucle); annuler(); if (finir) { const f = finir; finir = null; f(); } };
    /* passage d'une charge à la suivante : les gros disques communs restent, le petit est retiré, les nouveaux arrivent */
    const passage = (n, p) => { const avant = charge(n - 1, p), apres = charge(n, p), pareil = avant.join('/') === apres.join('/'), fixes = pareil ? apres.length : nbGros(avant); return { avant, apres, fixes, sort: !pareil && avant.length > fixes, ajouts: pareil ? 0 : apres.length - fixes }; };
    /* calcule d'avance, une image à la fois, les positions du prochain passage : rien ne saccade sur un téléphone lent */
    const ecarts = []; for (let e = ECART; e > 0; e -= 2) ecarts.push(e);
    const planifier = (fn, delai) => {
      if (typeof requestIdleCallback === 'function') { attenteIdle = true; attente = requestIdleCallback(fn); }
      else { attenteIdle = false; attente = setTimeout(fn, delai); }
    };
    const preparer = (n, p) => {
      annuler(); if (n > p || calme()) return;
      const c = passage(n, p), vus = new Set();
      const reste = [...(c.sort ? ecarts.map((e) => [c.avant, c.fixes, e]).reverse() : []), [c.apres.slice(0, c.fixes), c.fixes, 0], ...Array.from({ length: c.ajouts }, (_, i) => c.fixes + i + 1).flatMap((m) => [...ecarts, 0].map((e) => [c.apres.slice(0, m), e ? m - 1 : m, e])), [c.apres, c.apres.length, 0]].filter((a) => {
        const cle = clePieces(...a); if (memoire.has(cle) || vus.has(cle)) return false; vus.add(cle); return true;
      });
      if (!reste.length) return;
      const g = gen;
      const suite = () => {
        attente = 0; attenteIdle = false; if (g !== gen) return;
        while (reste.length && memoire.has(clePieces(...reste[0]))) reste.shift();
        if (!reste.length) return;
        pieces(...reste.shift());
        while (reste.length && memoire.has(clePieces(...reste[0]))) reste.shift();
        if (reste.length && g === gen) planifier(suite, 16);
      };
      planifier(suite, 60);
    };
    const montrer = (faites, prevues) => { arreter(); dessiner(cv, charge(faites, prevues)); preparer(faites + 1, prevues); };
    /* joue l'arrivée de la séance n° « faites » ; au-delà du cycle prévu, la barre pleine se lève et retombe sans nouveau disque */
    const jouer = (faites, prevues) => {
      arreter(); if (faites < 1 || calme()) { montrer(faites, prevues); return Promise.resolve(); }
      const c = passage(faites, prevues), n = Math.max(1, Math.min(5, Math.ceil(5 * faites / prevues))), f = FORCE[n], T0 = c.sort ? .34 : 0, T1 = T0 + .26 + .03 * n, UN = .4, T2 = T1 + (c.ajouts * UN || .16), T3 = T2 + .14, T4 = T3 + .15, FIN = T4 + Math.max(.7, .34 + .05 * n + f.ondes * .1);
      return new Promise((ok) => {
        annuler(); finir = () => { dessiner(cv, c.apres); ok(); }; let debut = 0;
        const pas = (ms) => {
          debut = debut || ms; const t = (ms - debut) / 1000; if (t >= FIN) { arreter(); return; }
          const choc = t - T4, rebond = choc >= 0 && choc < .2 ? f.rebond * Math.sin(choc / .2 * Math.PI) : 0;
          const h = t < T0 ? 0 : t < T1 ? LEVEE * doux((t - T0) / (T1 - T0)) : t < T3 ? LEVEE : t < T4 ? LEVEE * (1 - borne((t - T3) / (T4 - T3)) ** 2) : rebond;
          const pair = (x) => Math.max(2, Math.round(ECART * x / 2) * 2);
          const dy = choc >= 0 && choc < .24 ? Math.round(f.secousse * (1 - choc / .24) * (Math.floor(choc / .04) % 2 ? -1 : 1)) : 0;
          if (t < T0) dessiner(cv, c.avant, { n, fixes: c.fixes, ecart: pair((t / T0) ** 2) });
          else if (t < T1) dessiner(cv, c.apres.slice(0, c.fixes), { h, n });
          else if (c.ajouts && t < T2) { const i = Math.min(c.ajouts - 1, Math.floor((t - T1) / UN)), m = c.fixes + i; dessiner(cv, c.apres.slice(0, m + 1), { h, n, fixes: m, ecart: pair(1 - ((t - T1) / UN - i) ** 2) }); }
          else dessiner(cv, c.apres, { h, choc, dy, n });
          boucle = requestAnimationFrame(pas);
        };
        boucle = requestAnimationFrame(pas);
      });
    };
    return { montrer, jouer, arreter };
  };
})();
