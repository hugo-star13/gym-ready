'use strict';
/* Barre du cycle : le petit disque est retiré au sol, la barre se lève, les disques se placent un par un de chaque côté, elle retombe et l'onde de choc grandit avec la charge.
   Un cycle complet = 3 gros disques de chaque côté. Entre deux gros disques, un petit disque jaune ou un moyen orange : on le retire et on en met un plus lourd, comme en salle.
   Un seul fichier, aucune image, aucune dépendance.
   const b = barreAnimee(canvas); b.montrer(3, 4); await b.jouer(4, 4); b.arreter(); */
const barreAnimee = (() => {
  const W = 208, H = 148, WH = W * H, CX = 104, CY = 94, GROS = 3, R2 = Math.SQRT2, R = 17, E = 7, B = 32; /* rayon et épaisseur d'un gros disque, demi-écart entre les disques intérieurs */
  const PETIT = [9, 4], MOYEN = [13, 6], BOUT = B + GROS * E + 9, X_SOL = Math.max(66, BOUT + 6), Y_SOL = 25;
  const INV_R2 = 1 / R2, HALF_INV_R2 = INV_R2 * .5, D_SCALE = INV_R2 * .866;
  const LE = new Uint8Array(new Uint32Array([1]).buffer)[0] === 1;
  const pack = (r, g, b, a = 255) => (LE ? (a << 24) | (b << 16) | (g << 8) | r : (r << 24) | (g << 16) | (b << 8) | a) >>> 0;
  const rvb32 = (h) => pack(parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16));
  const ROUGE = ['#761410', '#A81E18', '#D92B20', '#E85448'].map(rvb32), ORANGE = ['#8A3A00', '#C65A08', '#F07A1A', '#FFAB63'].map(rvb32), JAUNE = ['#8A5A00', '#C98A00', '#F2B90F', '#FFDC5E'].map(rvb32), ACIER = ['#6e727b', '#9a9da5', '#c3c6cc', '#e6e8eb'].map(rvb32), NOIR = ['#18181B', '#242529', '#323338', '#484A50'].map(rvb32);
  const TRAIT = pack(14, 14, 16), SOL_CLAIR = pack(252, 252, 252), PH_FOND = pack(236, 238, 240), PH_BORD = pack(110, 114, 123), OMBRE_H = pack(226, 228, 232), OMBRE_B = pack(205, 207, 212);
  const BRAISE = ['#FFDC5E', '#F2B90F', '#F07A1A', '#D92B20', '#761410'].map(rvb32); /* étincelle, de la plus chaude à la plus froide */
  const LG = Math.hypot(-.2, .75, .63), LX = -.2 / LG, LY = .75 / LG, LZ = .63 / LG;
  const SH_CAP1 = Math.max(0, Math.min(3, Math.trunc((.3 * LX + .4 * LY + .3 * LZ) * 2.4 + 1.25)));
  /* force de l'impact, de 1 à 5 selon la part du cycle déjà faite : portée et nombre des ondes, étincelles, rebond et secousse en pixels */
  const FORCE = [null, { r: 11, ondes: 1, feux: 18, rebond: 0, secousse: 0, ton: 1 }, { r: 19, ondes: 1, feux: 28, rebond: 1, secousse: 0, ton: 2 }, { r: 27, ondes: 2, feux: 40, rebond: 2, secousse: 1, ton: 3 }, { r: 35, ondes: 2, feux: 54, rebond: 3, secousse: 1, ton: 3 }, { r: 44, ondes: 3, feux: 72, rebond: 4, secousse: 2, ton: 3 }];
  const CLAIR = [0, pack(154, 157, 165), pack(110, 114, 123), TRAIT], NUIT = [0, pack(110, 114, 123), pack(170, 174, 182), pack(241, 241, 241)];
  const LEVEE = 10, ECART = 26, MAX_MEM = 128, memoire = new Map();

  /* disques posés après « faites » séances sur « prevues » : [rayon, épaisseur] du plus près au plus loin du centre */
  const charge = (faites, prevues) => {
    const p = Math.max(1, Math.round(prevues) || 1), f = Math.max(0, Math.min(p, Math.round(faites) || 0)), gros = Math.floor(GROS * f / p), reste = GROS * f % p;
    return [...Array(gros).fill([R, E]), ...(reste ? [2 * reste > p ? MOYEN : PETIT] : [])];
  };
  const nbGros = (D) => D.filter((d) => d[0] === R).length, largeur = (D) => D.reduce((s, d) => s + d[1], 0);

  /* tables trigonométriques précalculées une fois par session */
  const cos260 = new Float64Array(260), sin260 = new Float64Array(260);
  for (let a = 0, st = 2 * Math.PI / 260; a < 260; a++) { cos260[a] = Math.cos(a * st); sin260[a] = Math.sin(a * st); }
  const cos90 = new Float64Array(90), sin90 = new Float64Array(90);
  for (let a = 0, st = 2 * Math.PI / 90; a < 90; a++) { cos90[a] = Math.cos(a * st); sin90[a] = Math.sin(a * st); }

  /* tampons de travail réutilisés pour la composition des poses */
  const zBuf = new Float32Array(WH).fill(-1e9), idBuf = new Uint8Array(WH), colBuf = new Uint32Array(WH), outBuf = new Uint32Array(WH);
  let dirtyX0 = 0, dirtyY0 = 0, dirtyX1 = -1, dirtyY1 = -1;

  /* rasterisation locale d'un assemblage de cylindres via les tables trigonométriques (face visible + calotte avant) */
  const rasterSprite = (cyls) => {
    if (dirtyX1 >= dirtyX0) {
      for (let y = dirtyY0; y <= dirtyY1; y++) {
        const row = y * W;
        zBuf.fill(-1e9, row + dirtyX0, row + dirtyX1 + 1);
        idBuf.fill(0, row + dirtyX0, row + dirtyX1 + 1);
      }
    }
    let x0 = W, y0 = H, x1 = -1, y1 = -1, count = 0;
    for (let ci = 0; ci < cyls.length; ci++) {
      const [ax0, ax1, r, pal, k, z] = cyls[ci];
      const big = r > 9, A = big ? 260 : 90, C = big ? cos260 : cos90, S = big ? sin260 : sin90;
      const nu = Math.max(4, Math.ceil((ax1 - ax0) * 2)), nr = Math.ceil(r * 2) + 1;
      const dx = (ax1 - ax0) / nu, dr = r / nr, cCap = pal[SH_CAP1];
      for (let a = 0; a < A; a++) {
        const c = C[a], s = S[a];
        if (c * D_SCALE + s * .5 < -.08) continue;
        const rc = r * c, zrs = z + r * s, zt = zrs * .866, zd = zrs * .5;
        let sh = Math.trunc((c * LY + s * LZ) * 2.4 + 1.25);
        if (sh < 0) sh = 0; else if (sh > 3) sh = 3;
        const cLat = pal[sh];
        for (let u = 0; u <= nu; u++) {
          const x = ax0 + dx * u;
          const i = Math.round((x - rc) * INV_R2 + CX), j = Math.round((x + rc) * HALF_INV_R2 - zt + CY);
          if (i < 0 || i >= W || j < 0 || j >= H) continue;
          const d = (x + rc) * D_SCALE + zd, q = j * W + i;
          if (d <= zBuf[q]) continue;
          if (!idBuf[q]) { count++; if (i < x0) x0 = i; if (i > x1) x1 = i; if (j < y0) y0 = j; if (j > y1) y1 = j; }
          zBuf[q] = d; idBuf[q] = k; colBuf[q] = cLat;
        }
      }
      for (let qr = 0; qr <= nr; qr++) {
        const v = dr * qr, step = qr === 0 ? A : Math.max(1, Math.floor(A / Math.max(12, Math.ceil(v * 10))));
        for (let a = 0; a < A; a += step) {
          const vc = v * C[a], zvs = z + v * S[a];
          const i = Math.round((ax1 - vc) * INV_R2 + CX), j = Math.round((ax1 + vc) * HALF_INV_R2 - zvs * .866 + CY);
          if (i < 0 || i >= W || j < 0 || j >= H) continue;
          const d = (ax1 + vc) * D_SCALE + zvs * .5, q = j * W + i;
          if (d <= zBuf[q]) continue;
          if (!idBuf[q]) { count++; if (i < x0) x0 = i; if (i > x1) x1 = i; if (j < y0) y0 = j; if (j > y1) y1 = j; }
          zBuf[q] = d; idBuf[q] = k; colBuf[q] = cCap;
        }
      }
    }
    dirtyX0 = x0; dirtyY0 = y0; dirtyX1 = x1; dirtyY1 = y1;
    const sx = new Int16Array(count), sy = new Int16Array(count), sz = new Float32Array(count), sid = new Uint8Array(count), scol = new Uint32Array(count);
    let n = 0;
    for (let y = y0; y <= y1; y++) {
      const row = y * W;
      for (let x = x0; x <= x1; x++) {
        const q = row + x;
        if (!idBuf[q]) continue;
        sx[n] = x; sy[n] = y; sz[n] = zBuf[q]; sid[n] = idBuf[q]; scol[n] = colBuf[q]; n++;
      }
    }
    return { n, x: sx, y: sy, z: sz, id: sid, col: scol, x0, y0, x1, y1 };
  };

  /* sprites locaux précalculés une fois : barre + colliers, et les 3 gabarits de disques (rouge, orange, jaune) avec moyeu noir */
  const BASE = rasterSprite([[-BOUT, BOUT, 1.75, ACIER, 1, R + .3], [-B, -B + 3, 3, ACIER, 2, R], [B - 3, B, 3, ACIER, 3, R]]);
  const ARCH = {
    [R]: rasterSprite([[0, E, R, ROUGE, 1, R], [-.3, E + .3, Math.min(5, R * .45), NOIR, 2, R]]),
    [MOYEN[0]]: rasterSprite([[0, MOYEN[1], MOYEN[0], ORANGE, 1, R], [-.3, MOYEN[1] + .3, Math.min(5, MOYEN[0] * .45), NOIR, 2, R]]),
    [PETIT[0]]: rasterSprite([[0, PETIT[1], PETIT[0], JAUNE, 1, R], [-.3, PETIT[1] + .3, Math.min(5, PETIT[0] * .45), NOIR, 2, R]]),
  };

  /* 6 emplacements de gros disques manquants : silhouettes statiques précalculées par balayage de lignes */
  const PH = (() => {
    const phMask = new Uint8Array(WH), phOut = Array(GROS);
    const minRow = new Int16Array(H), maxRow = new Int16Array(H);
    let sx0 = W, sy0 = H, sx1 = -1, sy1 = -1;
    for (let start = GROS - 1; start >= 0; start--) {
      for (let side = 0; side < 2; side++) {
        const s = side ? 1 : -1;
        minRow.fill(W); maxRow.fill(-1);
        for (let ui = 0; ui < 4; ui++) {
          const x = s * (B + (start + ui / 3) * E);
          for (let a = 0; a < 260; a++) {
            const y = R * cos260[a], z = R + R * sin260[a];
            const px = Math.round((x - y) * INV_R2 + CX), py = Math.round((x + y) * HALF_INV_R2 - z * .866 + CY);
            if (py >= 0 && py < H) {
              if (px < minRow[py]) minRow[py] = px;
              if (px > maxRow[py]) maxRow[py] = px;
            }
          }
        }
        for (let y = 0; y < H; y++) {
          const lo = minRow[y] < 0 ? 0 : minRow[y], hi = maxRow[y] >= W ? W - 1 : maxRow[y];
          if (lo > hi) continue;
          if (lo < sx0) sx0 = lo; if (hi > sx1) sx1 = hi; if (y < sy0) sy0 = y; if (y > sy1) sy1 = y;
          phMask.fill(1, y * W + lo, y * W + hi + 1);
        }
      }
      const inList = [], bdList = [], bdCol = [];
      const scanX0 = Math.max(0, sx0 - 1), scanY0 = Math.max(0, sy0 - 1), scanX1 = Math.min(W - 1, sx1 + 1), scanY1 = Math.min(H - 1, sy1 + 1);
      let x0 = W, y0 = H, x1 = -1, y1 = -1;
      for (let y = scanY0; y <= scanY1; y++) {
        const row = y * W, inY = y > 0 && y < H - 1;
        for (let x = scanX0; x <= scanX1; x++) {
          const q = row + x;
          if (phMask[q]) {
            inList.push(q);
            if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
          } else if (inY && x > 0 && x < W - 1 && (phMask[q - 1] || phMask[q + 1] || phMask[q - W] || phMask[q + W])) {
            bdList.push(q);
            bdCol.push(((x + y) & 3) < 2 ? PH_BORD : PH_FOND);
            if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
          }
        }
      }
      phOut[start] = { inn: new Int32Array(inList), bd: new Int32Array(bdList), bdCol: new Uint32Array(bdCol), x0, y0, x1, y1 };
    }
    return phOut;
  })();

  /* sol isométrique statique 208x148, contour pointillé, masque dalle et listes d'ombres précalculés à l'initialisation */
  const SOL_BASE = new Uint32Array(WH), DALLE = new Uint8Array(WH);
  const { SOL_BAR_SH, SH_IDX, SH_A } = (() => {
    const barSh = [], shIdx = [], shA = [];
    const ry = Math.ceil((X_SOL + Y_SOL) * HALF_INV_R2) + 2;
    const yMin = Math.max(0, CY - ry), yMax = Math.min(H - 1, CY + ry);
    const xLoRow = new Int16Array(H).fill(W), xHiRow = new Int16Array(H).fill(-1);
    for (let y = yMin; y <= yMax; y++) {
      const vv = (y - CY) * 2 * R2;
      const uMin = Math.max(-2 * X_SOL - vv, vv - 2 * Y_SOL);
      const uMax = Math.min(2 * X_SOL - vv, vv + 2 * Y_SOL);
      if (uMin > uMax) continue;
      let xLo = Math.ceil(uMin * INV_R2 + CX), xHi = Math.floor(uMax * INV_R2 + CX);
      if (xLo < 0) xLo = 0; if (xHi >= W) xHi = W - 1;
      if (xLo > xHi) continue;
      const row = y * W;
      xLoRow[y] = xLo; xHiRow[y] = xHi;
      DALLE.fill(1, row + xLo, row + xHi + 1);
      SOL_BASE.fill(SOL_CLAIR, row + xLo, row + xHi + 1);
      for (let x = xLo; x <= xHi; x++) {
        const uu = (x - CX) * R2, px = (uu + vv) * .5, py = (vv - uu) * .5;
        if (Math.abs(py + 7) < 1.6 && Math.abs(px) < BOUT) barSh.push(row + x);
        else { const a = Math.abs(px + 3); if (a > B - 1 && py < 3 && py > -20) { shIdx.push(row + x); shA.push(a); } }
      }
    }
    const bY0 = Math.max(0, yMin - 1), bY1 = Math.min(H - 1, yMax + 1);
    const markBorder = (y, lo, hi) => {
      if (lo < 0) lo = 0; if (hi >= W) hi = W - 1;
      const row = y * W;
      for (let x = lo; x <= hi; x++) {
        const q = row + x;
        if (DALLE[q] || ((x >> 1) & 1) !== 0) continue;
        if ((x > 0 && DALLE[q - 1]) || (x < W - 1 && DALLE[q + 1]) || (y > 0 && DALLE[q - W]) || (y < H - 1 && DALLE[q + W])) SOL_BASE[q] = TRAIT;
      }
    };
    for (let y = bY0; y <= bY1; y++) {
      if (xLoRow[y] <= xHiRow[y]) {
        markBorder(y, xLoRow[y] - 3, xLoRow[y] - 1);
        markBorder(y, xHiRow[y] + 1, xHiRow[y] + 3);
      } else {
        const ny = y > 0 && xLoRow[y - 1] <= xHiRow[y - 1] ? y - 1 : y + 1 < H && xLoRow[y + 1] <= xHiRow[y + 1] ? y + 1 : -1;
        if (ny >= 0) markBorder(y, xLoRow[ny] - 1, xHiRow[ny] + 1);
      }
    }
    return { SOL_BAR_SH: new Int32Array(barSh), SH_IDX: new Int32Array(shIdx), SH_A: new Float32Array(shA) };
  })();

  /* pièces : barre et disques D de chaque côté, ceux à partir du rang « fixes » décalés de « ecart » ; puis les gros disques à gagner en pointillé */
  const pieces = (D, fixes, ecart) => {
    const cle = D.join('/') + '-' + fixes + '-' + ecart;
    if (memoire.has(cle)) return memoire.get(cle);
    if (dirtyX1 >= dirtyX0) {
      for (let y = dirtyY0; y <= dirtyY1; y++) {
        const row = y * W;
        zBuf.fill(-1e9, row + dirtyX0, row + dirtyX1 + 1);
        idBuf.fill(0, row + dirtyX0, row + dirtyX1 + 1);
        outBuf.fill(0, row + dirtyX0, row + dirtyX1 + 1);
      }
    }
    let minX = BASE.x0, minY = BASE.y0, maxX = BASE.x1, maxY = BASE.y1;
    const bx = BASE.x, by = BASE.y, bz = BASE.z, bid = BASE.id, bcol = BASE.col;
    for (let p = 0, bn = BASE.n; p < bn; p++) {
      const q = by[p] * W + bx[p];
      zBuf[q] = bz[p]; idBuf[q] = bid[p]; colBuf[q] = bcol[p];
    }
    let k = 10, pos = B;
    for (let i = 0; i < D.length; i++) {
      const r = D[i][0], e = D[i][1], x = pos + (i >= fixes ? ecart : 0), sp = ARCH[r];
      pos += e;
      const sx = sp.x, sy = sp.y, sz = sp.z, sid = sp.id, scol = sp.col, sn = sp.n;
      for (let side = 0; side < 2; side++) {
        const x0w = side ? x : -x - e;
        const ox = Math.round(x0w * INV_R2), oy = Math.round(x0w * HALF_INV_R2), od = x0w * D_SCALE;
        if (sp.x0 + ox < minX) minX = sp.x0 + ox;
        if (sp.x1 + ox > maxX) maxX = sp.x1 + ox;
        if (sp.y0 + oy < minY) minY = sp.y0 + oy;
        if (sp.y1 + oy > maxY) maxY = sp.y1 + oy;
        for (let p = 0; p < sn; p++) {
          const px = sx[p] + ox, py = sy[p] + oy;
          if (px < 0 || px >= W || py < 0 || py >= H) continue;
          const q = py * W + px, d = sz[p] + od;
          if (d > zBuf[q]) { zBuf[q] = d; idBuf[q] = k + sid[p] - 1; colBuf[q] = scol[p]; }
        }
        k += 2;
      }
    }
    if (minX < 0) minX = 0; if (minY < 0) minY = 0; if (maxX >= W) maxX = W - 1; if (maxY >= H) maxY = H - 1;
    for (let y = minY; y <= maxY; y++) {
      const row = y * W;
      for (let x = minX; x <= maxX; x++) { const q = row + x; if (idBuf[q]) outBuf[q] = colBuf[q]; }
    }
    const ox0 = Math.max(1, minX - 1), oy0 = Math.max(1, minY - 1), ox1 = Math.min(W - 2, maxX + 1), oy1 = Math.min(H - 2, maxY + 1);
    for (let y = oy0; y <= oy1; y++) {
      const row = y * W;
      for (let x = ox0; x <= ox1; x++) {
        const q = row + x;
        if (!idBuf[q] && (idBuf[q - 1] || idBuf[q + 1] || idBuf[q - W] || idBuf[q + W])) outBuf[q] = TRAIT;
      }
    }
    const sx1 = Math.min(W - 2, maxX), sy1 = Math.min(H - 2, maxY);
    for (let y = minY; y <= sy1; y++) {
      const row = y * W;
      for (let x = minX; x <= sx1; x++) {
        const q = row + x, idq = idBuf[q];
        if (!idq) continue;
        const idD = idBuf[q + W]; if (idD && idq !== idD) outBuf[zBuf[q] <= zBuf[q + W] ? q : q + W] = TRAIT;
        const idR = idBuf[q + 1]; if (idR && idq !== idR) outBuf[zBuf[q] <= zBuf[q + 1] ? q : q + 1] = TRAIT;
      }
    }
    let px0 = ox0, py0 = oy0, px1 = ox1, py1 = oy1;
    if (minX < px0) px0 = minX; if (minY < py0) py0 = minY; if (maxX > px1) px1 = maxX; if (maxY > py1) py1 = maxY;
    const start = ecart ? Math.min(fixes, nbGros(D)) : nbGros(D);
    if (start < GROS) {
      const ph = PH[start], inn = ph.inn, bd = ph.bd, bdCol = ph.bdCol;
      for (let i = 0; i < inn.length; i++) { const q = inn[i]; if (!outBuf[q]) outBuf[q] = PH_FOND; }
      for (let i = 0; i < bd.length; i++) { const q = bd[i]; if (!outBuf[q]) outBuf[q] = bdCol[i]; }
      if (ph.x0 < px0) px0 = ph.x0; if (ph.y0 < py0) py0 = ph.y0; if (ph.x1 > px1) px1 = ph.x1; if (ph.y1 > py1) py1 = ph.y1;
    }
    dirtyX0 = px0; dirtyY0 = py0; dirtyX1 = px1; dirtyY1 = py1;
    const w = px1 - px0 + 1, h = py1 - py0 + 1, px = new Uint32Array(w * h);
    for (let y = 0; y < h; y++) {
      const src = (py0 + y) * W + px0;
      px.set(outBuf.subarray(src, src + w), y * w);
    }
    const pose = { x0: px0, y0: py0, w, h, px };
    if (memoire.size >= MAX_MEM) memoire.delete(memoire.keys().next().value);
    memoire.set(cle, pose);
    return pose;
  };

  const estSombre = () => { const r = document.documentElement.dataset.theme; return r ? r === 'dark' : matchMedia('(prefers-color-scheme:dark)').matches; };

  /* compositing d'une image dans un ImageData réutilisé : sol précalculé, ombres, ondes bornées, barre, étincelles */
  const dessiner = (ctx, im, u32, D, { h = 0, fixes = D.length, ecart = 0, choc = -1, dy = 0, n = 1, sombre = estSombre() } = {}) => {
    const large = largeur(D), poses = largeur(ecart ? D.slice(0, fixes) : D), P = pieces(D, fixes, ecart), haut = Math.round(h);
    const f = FORCE[n], ombre = haut > 4 ? OMBRE_H : OMBRE_B, dyW = dy * W;

    /* sol isométrique + contour pointillé */
    if (dy === 0) u32.set(SOL_BASE);
    else if (dy > 0) { u32.fill(0, 0, dyW); u32.set(SOL_BASE.subarray(0, WH - dyW), dyW); }
    else { u32.set(SOL_BASE.subarray(-dyW), 0); u32.fill(0, WH + dyW); }

    /* ombres de la barre et des disques posés */
    for (let i = 0; i < SOL_BAR_SH.length; i++) { const dq = SOL_BAR_SH[i] + dyW; if (dq >= 0 && dq < WH) u32[dq] = ombre; }
    if (poses) {
      const lim = B + poses + 2;
      for (let i = 0; i < SH_IDX.length; i++) if (SH_A[i] < lim) { const dq = SH_IDX[i] + dyW; if (dq >= 0 && dq < WH) u32[dq] = ombre; }
    }

    /* anneaux autour de la barre, au sol : pleins, puis en pointillé quand ils faiblissent */
    if (choc >= 0) {
      const denom = .34 + .05 * n, ondes = [];
      let maxR = 0;
      for (let o = 0; o < f.ondes; o++) {
        const t = (choc - o * .1) / denom;
        if (t <= 0 || t >= 1) continue;
        const r = 7 + (f.r - o * 7) * (1 - (1 - t) * (1 - t)), ep = (o ? 1.5 : 1.5 + .45 * n) * (1 - t * .5);
        const rMin = r > ep ? r - ep : 0, rMax = r + ep, ton = Math.max(1, f.ton - o);
        if (rMax > maxR) maxR = rMax;
        ondes.push(rMin * rMin, rMax * rMax, t < .55 ? 4 : t < .8 ? 2 : 1, CLAIR[ton], sombre ? NUIT[ton] : CLAIR[ton]);
      }
      if (ondes.length) {
        const halfLen = B + large, maxR2 = maxR * maxR, nw = ondes.length;
        const rx = Math.ceil((halfLen + 2 * maxR) * INV_R2) + 1, ry = Math.ceil((halfLen + 2 * maxR) * HALF_INV_R2) + 1;
        const bx0 = Math.max(0, CX - rx), bx1 = Math.min(W - 1, CX + rx);
        const by0 = Math.max(0, Math.max(-dy, CY - ry)), by1 = Math.min(H - 1, Math.min(H - 1 - dy, CY + ry));
        for (let y = by0; y <= by1; y++) {
          const vv = (y - CY) * 2 * R2, row = y * W, dstRow = row + dyW;
          for (let x = bx0; x <= bx1; x++) {
            const uu = (x - CX) * R2, px = (uu + vv) * .5, py = (vv - uu) * .5;
            const ax = (px < 0 ? -px : px) - halfLen, dx = ax > 0 ? ax : 0, d2 = dx * dx + py * py;
            if (d2 >= maxR2) continue;
            const q = row + x, mod = (x + y) & 3, inDalle = DALLE[q];
            for (let wi = 0; wi < nw; wi += 5) {
              if (d2 > ondes[wi] && d2 < ondes[wi + 1] && mod < ondes[wi + 2]) u32[dstRow + x] = inDalle ? ondes[wi + 3] : ondes[wi + 4];
            }
          }
        }
      }
    }

    /* étincelles : elles partent de sous les disques à l'impact, montent, retombent et refroidissent du jaune au rouge */
    const etincelles = (devant) => {
      if (choc < 0) return;
      const nuit = sombre ? 0 : 1, feux = f.feux;
      for (let i = 0; i < feux; i++) {
        if ((i % 3 > 0) !== devant) continue;
        const al41 = (i * 41 % 97) / 97, vie = .36 + .32 * al41, t = choc / vie;
        if (t >= 1) continue;
        const cote = i & 1 ? 1 : -1;
        const v = (34 + 15 * n) * (.45 + .55 * ((i * 29 % 97) / 97));
        const an = ((i * 59 % 97) / 97 - .5) * 2.6 + (devant ? .9 : -.9) * cote;
        const vx = cote * Math.cos(an) * v, vy = (devant ? 1 : -1) * Math.abs(Math.sin(an)) * v;
        const vz = (62 + 13 * n) * (.35 + .65 * ((i * 71 % 97) / 97));
        const x0 = cote * (B + ((i * 37 % 97) / 97) * large), y0 = devant ? 5 : -5;
        const gros = t < .75 && (i & 3) !== 0, baseCol = t * 2.6 + .6 * nuit;
        for (let q = 6; q >= 0; q--) {
          const s = choc - q * .01;
          if (s < 0) continue;
          const sx = x0 + vx * s, sy = y0 + vy * s, sz = vz * s - 150 * s * s, z = sz > 0 ? sz : 0;
          const px = Math.round((sx - sy) * INV_R2 + CX), py = Math.round((sx + sy) * HALF_INV_R2 - z * .866 + CY) + dy;
          let ci = Math.floor(baseCol + q * .34); if (ci > 4) ci = 4;
          const col = BRAISE[ci];
          if (px >= 0 && px < W && py >= 0 && py < H) u32[py * W + px] = col;
          if (gros && q < 4) {
            if (px + 1 >= 0 && px + 1 < W && py >= 0 && py < H) u32[py * W + px + 1] = col;
            if (px >= 0 && px < W && py + 1 >= 0 && py + 1 < H) u32[(py + 1) * W + px] = col;
            if (!q && px + 1 >= 0 && px + 1 < W && py + 1 >= 0 && py + 1 < H) u32[(py + 1) * W + px + 1] = col;
          }
        }
      }
    };

    etincelles(false);
    /* copie de la barre dans sa boîte englobante serrée */
    const pw = P.w, ph = P.h, px0 = P.x0, py0 = P.y0 - haut + dy, ppx = P.px;
    const sy0 = py0 < 0 ? -py0 : 0, sy1 = py0 + ph > H ? H - py0 : ph;
    for (let y = sy0; y < sy1; y++) {
      const srcRow = y * pw, dstRow = (py0 + y) * W + px0;
      for (let x = 0; x < pw; x++) { const c = ppx[srcRow + x]; if (c) u32[dstRow + x] = c; }
    }
    etincelles(true);
    ctx.putImageData(im, 0, 0);
  };

  const doux = (x) => x * x * (3 - 2 * x), borne = (x) => Math.max(0, Math.min(1, x)), calme = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
  return (cv) => {
    cv.width = W; cv.height = H; cv.style.imageRendering = 'pixelated';
    const ctx = cv.getContext('2d'), im = ctx.createImageData(W, H), u32 = new Uint32Array(im.data.buffer);
    let boucle = 0, finir = null;
    const arreter = () => { cancelAnimationFrame(boucle); if (finir) { const f = finir; finir = null; f(); } };
    /* passage d'une charge à la suivante : les gros disques communs restent, le petit est retiré, les nouveaux arrivent */
    const passage = (n, p) => { const avant = charge(n - 1, p), apres = charge(n, p), pareil = avant.join('/') === apres.join('/'), fixes = pareil ? apres.length : nbGros(avant); return { avant, apres, fixes, sort: !pareil && avant.length > fixes, ajouts: pareil ? 0 : apres.length - fixes }; };
    const montrer = (faites, prevues) => { arreter(); dessiner(ctx, im, u32, charge(faites, prevues), { sombre: estSombre() }); };
    /* joue l'arrivée de la séance n° « faites » ; au-delà du cycle prévu, la barre pleine se lève et retombe sans nouveau disque */
    const jouer = (faites, prevues) => {
      arreter(); if (faites < 1 || calme()) { montrer(faites, prevues); return Promise.resolve(); }
      const c = passage(faites, prevues), n = Math.max(1, Math.min(5, Math.ceil(5 * faites / prevues))), f = FORCE[n], sombre = estSombre();
      const T0 = c.sort ? .34 : 0, T1 = T0 + .26 + .03 * n, UN = .4, T2 = T1 + (c.ajouts * UN || .16), T3 = T2 + .14, T4 = T3 + .15, FIN = T4 + Math.max(.7, .34 + .05 * n + f.ondes * .1);
      return new Promise((ok) => {
        finir = () => { dessiner(ctx, im, u32, c.apres, { sombre }); ok(); }; let debut = 0;
        const pas = (ms) => {
          debut = debut || ms; const t = (ms - debut) / 1000; if (t >= FIN) { arreter(); return; }
          const choc = t - T4, rebond = choc >= 0 && choc < .2 ? f.rebond * Math.sin(choc / .2 * Math.PI) : 0;
          const h = t < T0 ? 0 : t < T1 ? LEVEE * doux((t - T0) / (T1 - T0)) : t < T3 ? LEVEE : t < T4 ? LEVEE * (1 - borne((t - T3) / (T4 - T3)) ** 2) : rebond;
          const pair = (x) => Math.max(2, Math.round(ECART * x / 2) * 2);
          const dy = choc >= 0 && choc < .24 ? Math.round(f.secousse * (1 - choc / .24) * (Math.floor(choc / .04) % 2 ? -1 : 1)) : 0;
          if (t < T0) dessiner(ctx, im, u32, c.avant, { n, fixes: c.fixes, ecart: pair((t / T0) ** 2), sombre });
          else if (t < T1) dessiner(ctx, im, u32, c.apres.slice(0, c.fixes), { h, n, sombre });
          else if (c.ajouts && t < T2) { const i = Math.min(c.ajouts - 1, Math.floor((t - T1) / UN)), m = c.fixes + i; dessiner(ctx, im, u32, c.apres.slice(0, m + 1), { h, n, fixes: m, ecart: pair(1 - ((t - T1) / UN - i) ** 2), sombre }); }
          else dessiner(ctx, im, u32, c.apres, { h, choc, dy, n, sombre });
          boucle = requestAnimationFrame(pas);
        };
        boucle = requestAnimationFrame(pas);
      });
    };
    return { montrer, jouer, arreter };
  };
})();
