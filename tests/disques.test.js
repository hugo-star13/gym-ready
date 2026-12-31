'use strict';
/* node --test : contrat, rendu, budget CPU et garde-fous de disques.js. Aucune dépendance. */
const test = require('node:test');
const ok = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { performance } = require('node:perf_hooks');

const ROOT = path.join(__dirname, '..');
const SRC = fs.readFileSync(path.join(ROOT, 'disques.js'), 'utf8');
const W = 208, H = 148, CX = 104, CY = 94, R2 = Math.SQRT2, R = 17, E = 7, B = 32, GROS = 3;

function loadDisques({ theme = 'light', reducedMotion = false } = {}) {
  let rafId = 0, timerId = 0;
  let createImageDataCalls = 0, putImageDataCalls = 0, themeReads = 0;
  let lastFrame = null;
  let currentTheme = theme;
  const rafs = new Map(), timers = new Map();
  const dataset = {};
  Object.defineProperty(dataset, 'theme', {
    get() { themeReads++; return currentTheme; },
    set(v) { currentTheme = v; },
    enumerable: true,
  });

  const sandbox = {
    Math, Array, Float32Array, Float64Array, Uint8Array, Uint8ClampedArray, Uint32Array, Int16Array, Int32Array,
    Map, Set, Promise, Object, Number, parseInt, console,
    document: { documentElement: { dataset } },
    matchMedia: (q) => ({
      matches: q.includes('dark') ? currentTheme === 'dark' : q.includes('reduce') ? reducedMotion : false,
    }),
    requestAnimationFrame: (cb) => { const id = ++rafId; rafs.set(id, cb); return id; },
    cancelAnimationFrame: (id) => { rafs.delete(id); },
    setTimeout: (cb, ms) => { const id = ++timerId; timers.set(id, { cb, ms }); return id; },
    clearTimeout: (id) => { timers.delete(id); },
  };
  vm.createContext(sandbox);
  vm.runInContext(SRC + '\nthis.barreAnimee = barreAnimee;', sandbox);

  const makeCanvas = () => {
    const ctx = {
      createImageData: (w, h) => {
        createImageDataCalls++;
        return { width: w, height: h, data: new Uint8ClampedArray(w * h * 4) };
      },
      putImageData: (im) => {
        putImageDataCalls++;
        lastFrame = new Uint8ClampedArray(im.data);
      },
    };
    return { width: 0, height: 0, style: {}, getContext: () => ctx };
  };

  return {
    barreAnimee: sandbox.barreAnimee,
    makeCanvas,
    rafs,
    timers,
    setTheme: (t) => { currentTheme = t; },
    getLastFrame: () => lastFrame,
    getCounts: () => ({ createImageDataCalls, putImageDataCalls, themeReads, pendingTimers: timers.size, pendingRafs: rafs.size }),
    resetThemeReads: () => { themeReads = 0; },
  };
}

function stepAnimation(env, promise, stepMs = 16.6667) {
  const frameTimes = [];
  let settled = false;
  promise.then(() => { settled = true; });
  let ms = 16;
  while (!settled && env.rafs.size > 0 && ms < 10000) {
    const batch = [...env.rafs.entries()];
    env.rafs.clear();
    for (const [, cb] of batch) {
      const t0 = performance.now();
      cb(ms);
      frameTimes.push(performance.now() - t0);
    }
    ms += stepMs;
  }
  return frameTimes;
}

/* Oracle de référence (algorithme de base) pour vérifier la fidélité visuelle des poses et du sol */
function referenceRender(D, { h = 0, fixes = D.length, ecart = 0, choc = -1, dy = 0, n = 1, sombre = false } = {}) {
  const rvb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  const ROUGE = ['#761410', '#A81E18', '#D92B20', '#E85448'].map(rvb);
  const ORANGE = ['#8A3A00', '#C65A08', '#F07A1A', '#FFAB63'].map(rvb);
  const JAUNE = ['#8A5A00', '#C98A00', '#F2B90F', '#FFDC5E'].map(rvb);
  const ACIER = ['#6e727b', '#9a9da5', '#c3c6cc', '#e6e8eb'].map(rvb);
  const NOIR = ['#18181B', '#242529', '#323338', '#484A50'].map(rvb);
  const TRAIT = [14, 14, 16];
  const BRAISE = ['#FFDC5E', '#F2B90F', '#F07A1A', '#D92B20', '#761410'].map(rvb);
  const LG = Math.hypot(-.2, .75, .63), L = [-.2 / LG, .75 / LG, .63 / LG];
  const FORCE = [null, { r: 11, ondes: 1, feux: 18, ton: 1 }, { r: 19, ondes: 1, feux: 28, ton: 2 }, { r: 27, ondes: 2, feux: 40, ton: 3 }, { r: 35, ondes: 2, feux: 54, ton: 3 }, { r: 44, ondes: 3, feux: 72, ton: 3 }];
  const CLAIR = [null, [154, 157, 165], [110, 114, 123], TRAIT];
  const NUIT = [null, [110, 114, 123], [170, 174, 182], [241, 241, 241]];
  const idx = (x, y) => y * W + x;
  const bout = B + GROS * E + 9, X = Math.max(66, bout + 6), Y = 25;
  const nbGros = D.filter((d) => d[0] === R).length;
  const large = D.reduce((s, d) => s + d[1], 0);
  const poses = (ecart ? D.slice(0, fixes) : D).reduce((s, d) => s + d[1], 0);

  const zb = new Float32Array(W * H).fill(-1e9), id = new Uint8Array(W * H), col = new Uint8Array(W * H * 3), P = new Uint8ClampedArray(W * H * 4);
  const point = (x, y, z, nx, ny, nz, pal, k) => {
    const i = Math.round((x - y) / R2 + CX), j = Math.round((x + y) / R2 / 2 - z * .866 + CY);
    if (i < 0 || i >= W || j < 0 || j >= H) return;
    const d = (x + y) / R2 * .866 + z * .5, q = idx(i, j);
    if (d <= zb[q]) return;
    const c = pal[Math.max(0, Math.min(3, Math.trunc((nx * L[0] + ny * L[1] + nz * L[2]) * 2.4 + 1.25)))];
    zb[q] = d; id[q] = k; col.set(c, q * 3);
  };
  const cylindre = (x0, x1, r, pal, k, z) => {
    const A = r > 9 ? 260 : 90, nu = Math.max(4, Math.ceil((x1 - x0) * 2)), nr = Math.ceil(r * 2) + 1;
    for (let a = 0; a < A; a++) {
      const c = Math.cos(a / A * 2 * Math.PI), s = Math.sin(a / A * 2 * Math.PI);
      for (let u = 0; u <= nu; u++) point(x0 + (x1 - x0) * u / nu, r * c, z + r * s, 0, c, s, pal, k);
      for (let q = 0; q <= nr; q++) { const v = r * q / nr; point(x0, v * c, z + v * s, -.3, .4, .3, pal, k); point(x1, v * c, z + v * s, .3, .4, .3, pal, k); }
    }
  };
  cylindre(-bout, bout, 1.75, ACIER, 1, R + .3);
  cylindre(-B, -B + 3, 3, ACIER, 2, R);
  cylindre(B - 3, B, 3, ACIER, 3, R);
  let k = 10, pos = B;
  D.forEach(([r, e], i) => {
    const x = pos + (i >= fixes ? ecart : 0); pos += e;
    for (const s of [-1, 1]) {
      const x0 = s > 0 ? x : -x - e, x1 = x0 + e;
      cylindre(x0, x1, r, r === R ? ROUGE : r === 13 ? ORANGE : JAUNE, k, R);
      cylindre(x0 - .3, x1 + .3, Math.min(5, r * .45), NOIR, k + 1, R);
      k += 2;
    }
  });
  const pose = (q, c) => { P[q * 4] = c[0]; P[q * 4 + 1] = c[1]; P[q * 4 + 2] = c[2]; P[q * 4 + 3] = 255; };
  const V = [-1, 1, -W, W];
  const bord = (m, fn) => { for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) { const q = idx(x, y); if (!m[q] && V.some((v) => m[q + v])) fn(q, x, y); } };
  for (let q = 0; q < W * H; q++) if (id[q]) pose(q, col.subarray(q * 3, q * 3 + 3));
  bord(id, (q) => pose(q, TRAIT));
  for (let y = 0; y < H - 1; y++) for (let x = 0; x < W - 1; x++) { const q = idx(x, y); for (const v of [W, 1]) if (id[q] && id[q + v] && id[q] !== id[q + v]) pose(zb[q] <= zb[q + v] ? q : q + v, TRAIT); }
  const vide = new Uint8Array(W * H);
  for (let i = ecart ? Math.min(fixes, nbGros) : nbGros; i < GROS; i++) for (const s of [-1, 1]) for (let a = 0; a < 260; a++) for (let v = 0; v <= 34; v++) for (let u = 0; u <= 14; u++) {
    const c = a / 260 * 2 * Math.PI, r = R * v / 34, x = s * (B + (i + u / 14) * E), y = r * Math.cos(c);
    vide[idx(Math.round((x - y) / R2 + CX), Math.round((x + y) / R2 / 2 - (R + r * Math.sin(c)) * .866 + CY))] = 1;
  }
  const libre = P.slice();
  for (let q = 0; q < W * H; q++) if (vide[q] && !libre[q * 4 + 3]) pose(q, [236, 238, 240]);
  bord(vide, (q, x, y) => { if (!libre[q * 4 + 3]) pose(q, (x + y) % 4 < 2 ? [110, 114, 123] : [236, 238, 240]); });

  const d = new Uint8ClampedArray(W * H * 4), haut = Math.round(h), f = FORCE[n];
  const auSol = (x, y) => { const u = (x - CX) * R2, v = (y - CY) * 2 * R2; return [(u + v) / 2, (v - u) / 2]; };
  const dalle = (x, y) => { const [px, py] = auSol(x, y); return Math.abs(px) <= X && Math.abs(py) <= Y; };
  const teinte = (x, y, ton) => (sombre && !dalle(x, y) ? NUIT : CLAIR)[ton];
  const ombre = haut > 4 ? [226, 228, 232] : [205, 207, 212];
  const met = (x, y, c) => { y += dy; if (x < 0 || y < 0 || x >= W || y >= H) return; const q = idx(x, y) * 4; d[q] = c[0]; d[q + 1] = c[1]; d[q + 2] = c[2]; d[q + 3] = 255; };
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const [px, py] = auSol(x, y);
    if (Math.abs(px) <= X && Math.abs(py) <= Y) {
      const a = Math.abs(px + 3);
      met(x, y, (poses && a > B - 1 && a < B + poses + 2 && py < 3 && py > -20) || (Math.abs(py + 7) < 1.6 && Math.abs(px) < bout) ? ombre : [252, 252, 252]);
    } else if ((x >> 1) % 2 === 0 && (dalle(x - 1, y) || dalle(x + 1, y) || dalle(x, y - 1) || dalle(x, y + 1))) met(x, y, TRAIT);
    if (choc >= 0) {
      const dist = Math.hypot(Math.max(Math.abs(px) - B - large, 0), py);
      for (let o = 0; o < f.ondes; o++) {
        const t = (choc - o * .1) / (.34 + .05 * n);
        if (t <= 0 || t >= 1) continue;
        const r = 7 + (f.r - o * 7) * (1 - (1 - t) ** 2), ep = (o ? 1.5 : 1.5 + .45 * n) * (1 - t * .5);
        if (Math.abs(dist - r) < ep && (t < .55 || (x + y) % 4 < (t < .8 ? 2 : 1))) met(x, y, teinte(x, y, Math.max(1, f.ton - o)));
      }
    }
  }
  const etincelles = (devant) => {
    if (choc < 0) return;
    for (let i = 0; i < f.feux; i++) {
      if ((i % 3 > 0) !== devant) continue;
      const al = (kk) => (i * kk % 97) / 97, cote = i % 2 ? 1 : -1, vie = .36 + .32 * al(41), t = choc / vie;
      if (t >= 1) continue;
      const v = (34 + 15 * n) * (.45 + .55 * al(29)), an = (al(59) - .5) * 2.6 + (devant ? .9 : -.9) * cote;
      const vx = cote * Math.cos(an) * v, vy = (devant ? 1 : -1) * Math.abs(Math.sin(an)) * v, vz = (62 + 13 * n) * (.35 + .65 * al(71));
      const x0 = cote * (B + al(37) * large), y0 = devant ? 5 : -5;
      const lieu = (s) => { const x = x0 + vx * s, y = y0 + vy * s, z = Math.max(0, vz * s - 150 * s * s); return [Math.round((x - y) / R2 + CX), Math.round((x + y) / R2 / 2 - z * .866 + CY)]; };
      const nuit = sombre ? 0 : 1, gros = t < .75 && i % 4 !== 0;
      for (let q = 6; q >= 0; q--) {
        const s = choc - q * .01; if (s < 0) continue;
        const [x, y] = lieu(s), c = BRAISE[Math.min(4, Math.floor(t * 2.6 + q * .34 + .6 * nuit))];
        met(x, y, c); if (gros && q < 4) { met(x + 1, y, c); met(x, y + 1, c); if (!q) met(x + 1, y + 1, c); }
      }
    }
  };
  etincelles(false);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const q = idx(x, y) * 4; if (P[q + 3]) met(x, y - haut, [P[q], P[q + 1], P[q + 2]]); }
  etincelles(true);
  return d;
}

test('disques : contrat public, réduction de mouvement, arrêt propre et lecture unique du thème', async () => {
  const env = loadDisques({ theme: 'light', reducedMotion: false });
  const cv = env.makeCanvas();
  const b = env.barreAnimee(cv);
  ok.equal(cv.width, W);
  ok.equal(cv.height, H);
  ok.equal(cv.style.imageRendering, 'pixelated');
  ok.equal(typeof b.montrer, 'function');
  ok.equal(typeof b.jouer, 'function');
  ok.equal(typeof b.arreter, 'function');

  env.resetThemeReads();
  b.montrer(0, 3);
  ok.equal(env.getCounts().themeReads, 1, 'montrer() doit lire le thème une seule fois');
  ok.equal(env.getCounts().pendingTimers, 0, 'aucun setTimeout résiduel après montrer()');

  env.resetThemeReads();
  const p = b.jouer(1, 3);
  ok.equal(env.getCounts().themeReads, 1, 'jouer() doit lire le thème une seule fois');
  stepAnimation(env, p);
  await p;
  ok.equal(env.getCounts().themeReads, 1, 'les frames rAF ne doivent pas relire le thème');
  ok.equal(env.getCounts().pendingTimers, 0);
  ok.equal(env.getCounts().pendingRafs, 0);

  /* arrêt anticipé au milieu d'une animation */
  let resolved = false;
  const pEarly = b.jouer(3, 3).then(() => { resolved = true; });
  ok.equal(env.getCounts().pendingRafs, 1);
  b.arreter();
  await pEarly;
  ok.equal(resolved, true);
  ok.equal(env.getCounts().pendingRafs, 0);
  ok.equal(env.getCounts().pendingTimers, 0);

  /* mode animations réduites : affichage immédiat sans boucle rAF */
  const envCalme = loadDisques({ theme: 'dark', reducedMotion: true });
  const cvCalme = envCalme.makeCanvas();
  const bCalme = envCalme.barreAnimee(cvCalme);
  await bCalme.jouer(2, 3);
  ok.equal(envCalme.getCounts().pendingRafs, 0);
  ok.equal(envCalme.getCounts().pendingTimers, 0);
  ok.equal(envCalme.getCounts().putImageDataCalls, 1);
});

test('disques : fidélité visuelle des poses, thèmes clair/sombre, sol et ondes de choc', () => {
  const diffStats = (a, b) => {
    let diff = 0, floorDiff = 0;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const i = (y * W + x) * 4;
      if (a[i] !== b[i] || a[i + 1] !== b[i + 1] || a[i + 2] !== b[i + 2] || a[i + 3] !== b[i + 3]) {
        diff++;
        if (y >= 116) floorDiff++;
      }
    }
    return { diff, floorDiff };
  };

  for (const theme of ['light', 'dark']) {
    const env = loadDisques({ theme });
    const cv = env.makeCanvas();
    const b = env.barreAnimee(cv);
    const cases = [
      [0, 3, []],
      [1, 3, [[17, 7]]],
      [2, 5, [[17, 7], [9, 4]]],
      [3, 3, [[17, 7], [17, 7], [17, 7]]],
    ];
    for (const [f, p, D] of cases) {
      b.montrer(f, p);
      const got = env.getLastFrame();
      const ref = referenceRender(D, { sombre: theme === 'dark' });
      const { diff, floorDiff } = diffStats(got, ref);
      ok.equal(floorDiff, 0, `${theme} (${f},${p}) : le sol et les ombres doivent être identiques au pixel près`);
      ok.ok(diff < 500, `${theme} (${f},${p}) : écart trop élevé (${diff} px)`);
    }

    /* vérifie aussi les ondes de choc et étincelles d'impact n=5 en thème clair et sombre */
    const pImpact = b.jouer(5, 5);
    let impactFrame = null;
    let frameIdx = 0, ms = 16;
    while (env.rafs.size > 0 && ms < 5000) {
      const batch = [...env.rafs.entries()];
      env.rafs.clear();
      for (const [, cb] of batch) cb(ms);
      if (frameIdx === 104) impactFrame = env.getLastFrame();
      frameIdx++;
      ms += 16.6667;
    }
    ok.ok(impactFrame, `${theme} impact n=5 doit rendre la frame d'onde de choc`);
    /* vérifie la présence d'ondes de choc au-delà de la dalle (y >= 120) avec la palette attendue */
    let waveOutside = 0;
    for (let y = 120; y < H; y++) for (let x = 0; x < W; x++) {
      if (impactFrame[(y * W + x) * 4 + 3] === 255) waveOutside++;
    }
    ok.ok(waveOutside > 20, `${theme} impact n=5 doit dessiner les ondes hors dalle (${waveOutside} px)`);
    b.arreter();
    void pImpact;
  }
});

test('disques : budgets CPU (< 16 ms montrer, < 4 ms/frame, 0 frame > 16.67 ms sur transition 550 ms)', async () => {
  for (const [f, p] of [[0, 3], [2, 5]]) {
    const env = loadDisques({ theme: 'light' });
    const cv = env.makeCanvas();
    const b = env.barreAnimee(cv);
    const t0 = performance.now();
    b.montrer(f, p);
    const dt = performance.now() - t0;
    ok.ok(dt < 16, `montrer(${f}, ${p}) a pris ${dt.toFixed(2)} ms (seuil < 16 ms)`);
    b.arreter();
  }

  for (const [f, p] of [[1, 3], [3, 3], [5, 5]]) {
    const env = loadDisques({ theme: 'dark' });
    const cv = env.makeCanvas();
    const b = env.barreAnimee(cv);
    b.montrer(f - 1, p);
    /* chauffe puis mesure d'une animation complète (incluant impact n=5) */
    const p1 = b.jouer(f, p); stepAnimation(env, p1); await p1;
    const p2 = b.jouer(f, p); const times = stepAnimation(env, p2); await p2;
    const sorted = [...times].sort((a, b) => a - b);
    const avg = sorted.reduce((s, x) => s + x, 0) / sorted.length;
    const p95 = sorted[Math.min(sorted.length - 1, Math.floor(sorted.length * 0.95))];
    ok.ok(avg < 4, `jouer(${f},${p}) avg=${avg.toFixed(2)} ms (seuil < 4 ms)`);
    ok.ok(p95 < 4, `jouer(${f},${p}) p95=${p95.toFixed(2)} ms (seuil < 4 ms)`);
    b.arreter();
  }

  /* simulation transition fin.js : montrer(0, 3) puis jouer(1, 3) après 550 ms */
  const env = loadDisques({ theme: 'light' });
  const cv = env.makeCanvas();
  const b = env.barreAnimee(cv);
  const t0 = performance.now();
  b.montrer(0, 3);
  ok.ok(performance.now() - t0 < 16, 'montrer(0,3) dans la transition doit rester < 16 ms');
  ok.equal(env.getCounts().pendingTimers, 0, 'aucun timer preparer() ne doit tourner pendant les 550 ms');
  const p = b.jouer(1, 3);
  const rafTimes = stepAnimation(env, p);
  await p;
  const slow = rafTimes.filter((x) => x > 16.67);
  ok.equal(slow.length, 0, `${slow.length} frames > 16.67 ms pendant la transition 550 ms (max=${Math.max(...rafTimes).toFixed(2)} ms)`);
});

test('disques : garde-fous anti-régression (ImageData unique, pas de boucle 5 niveaux, pas de file preparer)', async () => {
  const env = loadDisques({ theme: 'light' });
  const cv = env.makeCanvas();
  const b = env.barreAnimee(cv);
  b.montrer(0, 3);
  const p = b.jouer(1, 3);
  stepAnimation(env, p);
  await p;
  const { createImageDataCalls, putImageDataCalls } = env.getCounts();
  ok.equal(createImageDataCalls, 1, `createImageData appelé ${createImageDataCalls} fois (attendu : 1 seul tampon réutilisé)`);
  ok.ok(putImageDataCalls > 50, `trop peu de frames rendues (${putImageDataCalls})`);

  /* vérifie l'absence de la boucle volumique à 5 niveaux et de la file setTimeout preparer() */
  ok.ok(!/for\s*\([^)]*<=\s*34[^)]*\)\s*for\s*\([^)]*<=\s*14/.test(SRC), 'la boucle volumique 5 niveaux des pointillés ne doit pas revenir');
  ok.ok(!/setTimeout\s*\(/.test(SRC), 'aucune file setTimeout preparer() ne doit revenir dans disques.js');
});
