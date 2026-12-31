'use strict';
/* Tests de régression, parité RGBA, annulation des timers et benchmark avant/après pour disques.js. */
const test = require('node:test');
const ok = require('node:assert/strict');
const fs = require('fs');
const path = require('path');

const DISQUES_SRC = fs.readFileSync(path.join(__dirname, '..', 'disques.js'), 'utf8');

/* Référence non optimisée (algorithme d'origine) pour vérifier la parité RGBA exacte et mesurer le gain. */
const REF_SRC = `'use strict';
const barreAnimee = (() => {
  const W = 208, H = 148, CX = 104, CY = 94, GROS = 3, R2 = Math.SQRT2, R = 17, E = 7, B = 32;
  const PETIT = [9, 4], MOYEN = [13, 6];
  const rvb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const ROUGE = ['#761410', '#A81E18', '#D92B20', '#E85448'].map(rvb), ORANGE = ['#8A3A00', '#C65A08', '#F07A1A', '#FFAB63'].map(rvb), JAUNE = ['#8A5A00', '#C98A00', '#F2B90F', '#FFDC5E'].map(rvb), ACIER = ['#6e727b', '#9a9da5', '#c3c6cc', '#e6e8eb'].map(rvb), NOIR = ['#18181B', '#242529', '#323338', '#484A50'].map(rvb), TRAIT = [14, 14, 16];
  const BRAISE = ['#FFDC5E', '#F2B90F', '#F07A1A', '#D92B20', '#761410'].map(rvb);
  const LG = Math.hypot(-.2, .75, .63), L = [-.2 / LG, .75 / LG, .63 / LG];
  const FORCE = [null, { r: 11, ondes: 1, feux: 18, rebond: 0, secousse: 0, ton: 1 }, { r: 19, ondes: 1, feux: 28, rebond: 1, secousse: 0, ton: 2 }, { r: 27, ondes: 2, feux: 40, rebond: 2, secousse: 1, ton: 3 }, { r: 35, ondes: 2, feux: 54, rebond: 3, secousse: 1, ton: 3 }, { r: 44, ondes: 3, feux: 72, rebond: 4, secousse: 2, ton: 3 }];
  const CLAIR = [null, [154, 157, 165], [110, 114, 123], TRAIT], NUIT = [null, [110, 114, 123], [170, 174, 182], [241, 241, 241]];
  const LEVEE = 10, ECART = 26, idx = (x, y) => y * W + x, memoire = new Map();
  const charge = (faites, prevues) => {
    const p = Math.max(1, Math.round(prevues) || 1), f = Math.max(0, Math.min(p, Math.round(faites) || 0)), gros = Math.floor(GROS * f / p), reste = GROS * f % p;
    return [...Array(gros).fill([R, E]), ...(reste ? [2 * reste > p ? MOYEN : PETIT] : [])];
  };
  const nbGros = (D) => D.filter((d) => d[0] === R).length, largeur = (D) => D.reduce((s, d) => s + d[1], 0);
  const pieces = (D, fixes, ecart) => {
    const cle = D.join('/') + '-' + fixes + '-' + ecart; if (memoire.has(cle)) return memoire.get(cle);
    const zb = new Float32Array(W * H).fill(-1e9), id = new Uint8Array(W * H), col = new Uint8Array(W * H * 3), out = new Uint8ClampedArray(W * H * 4), bout = B + GROS * E + 9;
    const point = (x, y, z, nx, ny, nz, pal, k) => {
      const i = Math.round((x - y) / R2 + CX), j = Math.round((x + y) / R2 / 2 - z * .866 + CY); if (i < 0 || i >= W || j < 0 || j >= H) return;
      const d = (x + y) / R2 * .866 + z * .5, q = idx(i, j); if (d <= zb[q]) return;
      const c = pal[Math.max(0, Math.min(3, Math.trunc((nx * L[0] + ny * L[1] + nz * L[2]) * 2.4 + 1.25)))]; zb[q] = d; id[q] = k; col.set(c, q * 3);
    };
    const cylindre = (x0, x1, r, pal, k, z) => {
      const A = r > 9 ? 260 : 90, nu = Math.max(4, Math.ceil((x1 - x0) * 2)), nr = Math.ceil(r * 2) + 1;
      for (let a = 0; a < A; a++) { const c = Math.cos(a / A * 2 * Math.PI), s = Math.sin(a / A * 2 * Math.PI);
        for (let u = 0; u <= nu; u++) point(x0 + (x1 - x0) * u / nu, r * c, z + r * s, 0, c, s, pal, k);
        for (let q = 0; q <= nr; q++) { const v = r * q / nr; point(x0, v * c, z + v * s, -.3, .4, .3, pal, k); point(x1, v * c, z + v * s, .3, .4, .3, pal, k); } }
    };
    cylindre(-bout, bout, 1.75, ACIER, 1, R + .3); cylindre(-B, -B + 3, 3, ACIER, 2, R); cylindre(B - 3, B, 3, ACIER, 3, R);
    let k = 10, pos = B; D.forEach(([r, e], i) => { const x = pos + (i >= fixes ? ecart : 0); pos += e; for (const s of [-1, 1]) { const x0 = s > 0 ? x : -x - e, x1 = x0 + e; cylindre(x0, x1, r, r === R ? ROUGE : r === MOYEN[0] ? ORANGE : JAUNE, k, R); cylindre(x0 - .3, x1 + .3, Math.min(5, r * .45), NOIR, k + 1, R); k += 2; } });
    const pose = (q, c) => { out[q * 4] = c[0]; out[q * 4 + 1] = c[1]; out[q * 4 + 2] = c[2]; out[q * 4 + 3] = 255; }, V = [-1, 1, -W, W], bord = (m, f) => { for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) { const q = idx(x, y); if (!m[q] && V.some((v) => m[q + v])) f(q, x, y); } };
    for (let q = 0; q < W * H; q++) if (id[q]) pose(q, col.subarray(q * 3, q * 3 + 3));
    bord(id, (q) => pose(q, TRAIT));
    for (let y = 0; y < H - 1; y++) for (let x = 0; x < W - 1; x++) { const q = idx(x, y); for (const v of [W, 1]) if (id[q] && id[q + v] && id[q] !== id[q + v]) pose(zb[q] <= zb[q + v] ? q : q + v, TRAIT); }
    const vide = new Uint8Array(W * H);
    for (let i = ecart ? Math.min(fixes, nbGros(D)) : nbGros(D); i < GROS; i++) for (const s of [-1, 1]) for (let a = 0; a < 260; a++) for (let v = 0; v <= 34; v++) for (let u = 0; u <= 14; u++) { const c = a / 260 * 2 * Math.PI, r = R * v / 34, x = s * (B + (i + u / 14) * E), y = r * Math.cos(c); vide[idx(Math.round((x - y) / R2 + CX), Math.round((x + y) / R2 / 2 - (R + r * Math.sin(c)) * .866 + CY))] = 1; }
    const libre = out.slice(); for (let q = 0; q < W * H; q++) if (vide[q] && !libre[q * 4 + 3]) pose(q, [236, 238, 240]);
    bord(vide, (q, x, y) => { if (!libre[q * 4 + 3]) pose(q, (x + y) % 4 < 2 ? [110, 114, 123] : [236, 238, 240]); });
    memoire.set(cle, out); return out;
  };
  const auSol = (x, y) => { const u = (x - CX) * R2, v = (y - CY) * 2 * R2; return [(u + v) / 2, (v - u) / 2]; };
  const dessiner = (cv, D, { h = 0, fixes = D.length, ecart = 0, choc = -1, dy = 0, n = 1 } = {}) => {
    const c = cv.getContext('2d'), im = c.createImageData(W, H), d = im.data, bout = B + GROS * E + 9, X = Math.max(66, bout + 6), Y = 25, large = largeur(D), poses = largeur(ecart ? D.slice(0, fixes) : D), P = pieces(D, fixes, ecart), haut = Math.round(h);
    const f = FORCE[n], racine = document.documentElement.dataset.theme, sombre = racine ? racine === 'dark' : matchMedia('(prefers-color-scheme:dark)').matches;
    const met = (x, y, k) => { y += dy; if (x < 0 || y < 0 || x >= W || y >= H) return; const q = idx(x, y) * 4; d[q] = k[0]; d[q + 1] = k[1]; d[q + 2] = k[2]; d[q + 3] = 255; };
    const dalle = (x, y) => { const [px, py] = auSol(x, y); return Math.abs(px) <= X && Math.abs(py) <= Y; };
    const teinte = (x, y, ton) => (sombre && !dalle(x, y) ? NUIT : CLAIR)[ton], ombre = haut > 4 ? [226, 228, 232] : [205, 207, 212];
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const [px, py] = auSol(x, y);
      if (Math.abs(px) <= X && Math.abs(py) <= Y) { const a = Math.abs(px + 3); met(x, y, (poses && a > B - 1 && a < B + poses + 2 && py < 3 && py > -20) || (Math.abs(py + 7) < 1.6 && Math.abs(px) < bout) ? ombre : [252, 252, 252]); }
      else if ((x >> 1) % 2 === 0 && (dalle(x - 1, y) || dalle(x + 1, y) || dalle(x, y - 1) || dalle(x, y + 1))) met(x, y, TRAIT);
      if (choc >= 0) {
        const dist = Math.hypot(Math.max(Math.abs(px) - B - large, 0), py);
        for (let o = 0; o < f.ondes; o++) { const t = (choc - o * .1) / (.34 + .05 * n); if (t <= 0 || t >= 1) continue; const r = 7 + (f.r - o * 7) * (1 - (1 - t) ** 2), ep = (o ? 1.5 : 1.5 + .45 * n) * (1 - t * .5); if (Math.abs(dist - r) < ep && (t < .55 || (x + y) % 4 < (t < .8 ? 2 : 1))) met(x, y, teinte(x, y, Math.max(1, f.ton - o))); }
      }
    }
    const etincelles = (devant) => { if (choc < 0) return; for (let i = 0; i < f.feux; i++) {
      if ((i % 3 > 0) !== devant) continue; const al = (k) => (i * k % 97) / 97, cote = i % 2 ? 1 : -1, vie = .36 + .32 * al(41), t = choc / vie; if (t >= 1) continue;
      const v = (34 + 15 * n) * (.45 + .55 * al(29)), an = (al(59) - .5) * 2.6 + (devant ? .9 : -.9) * cote, vx = cote * Math.cos(an) * v, vy = (devant ? 1 : -1) * Math.abs(Math.sin(an)) * v, vz = (62 + 13 * n) * (.35 + .65 * al(71)), x0 = cote * (B + al(37) * large), y0 = devant ? 5 : -5;
      const lieu = (s) => { const x = x0 + vx * s, y = y0 + vy * s, z = Math.max(0, vz * s - 150 * s * s); return [Math.round((x - y) / R2 + CX), Math.round((x + y) / R2 / 2 - z * .866 + CY)]; };
      const nuit = sombre ? 0 : 1, gros = t < .75 && i % 4 !== 0;
      for (let q = 6; q >= 0; q--) { const s = choc - q * .01; if (s < 0) continue; const [x, y] = lieu(s), c = BRAISE[Math.min(4, Math.floor(t * 2.6 + q * .34 + .6 * nuit))]; met(x, y, c); if (gros && q < 4) { met(x + 1, y, c); met(x, y + 1, c); if (!q) met(x + 1, y + 1, c); } }
    } };
    etincelles(false);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const q = idx(x, y) * 4; if (P[q + 3]) met(x, y - haut, [P[q], P[q + 1], P[q + 2]]); }
    etincelles(true);
    c.putImageData(im, 0, 0);
  };
  const doux = (x) => x * x * (3 - 2 * x), borne = (x) => Math.max(0, Math.min(1, x)), calme = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
  return (cv) => {
    cv.width = W; cv.height = H; cv.style.imageRendering = 'pixelated'; let boucle = 0, finir = null;
    const arreter = () => { cancelAnimationFrame(boucle); if (finir) { const f = finir; finir = null; f(); } };
    const passage = (n, p) => { const avant = charge(n - 1, p), apres = charge(n, p), pareil = avant.join('/') === apres.join('/'), fixes = pareil ? apres.length : nbGros(avant); return { avant, apres, fixes, sort: !pareil && avant.length > fixes, ajouts: pareil ? 0 : apres.length - fixes }; };
    const ecarts = []; for (let e = ECART; e > 0; e -= 2) ecarts.push(e); let attente = 0;
    const preparer = (n, p) => {
      clearTimeout(attente); if (n > p || calme()) return; const c = passage(n, p), reste = [...(c.sort ? ecarts.map((e) => [c.avant, c.fixes, e]).reverse() : []), [c.apres.slice(0, c.fixes), c.fixes, 0], ...Array.from({ length: c.ajouts }, (_, i) => c.fixes + i + 1).flatMap((m) => [...ecarts, 0].map((e) => [c.apres.slice(0, m), e ? m - 1 : m, e])), [c.apres, c.apres.length, 0]];
      const suite = () => { pieces(...reste.shift()); if (reste.length) attente = setTimeout(suite, 16); }; attente = setTimeout(suite, 60);
    };
    const montrer = (faites, prevues) => { arreter(); dessiner(cv, charge(faites, prevues)); preparer(faites + 1, prevues); };
    const jouer = (faites, prevues) => {
      arreter(); if (faites < 1 || calme()) { montrer(faites, prevues); return Promise.resolve(); }
      const c = passage(faites, prevues), n = Math.max(1, Math.min(5, Math.ceil(5 * faites / prevues))), f = FORCE[n], T0 = c.sort ? .34 : 0, T1 = T0 + .26 + .03 * n, UN = .4, T2 = T1 + (c.ajouts * UN || .16), T3 = T2 + .14, T4 = T3 + .15, FIN = T4 + Math.max(.7, .34 + .05 * n + f.ondes * .1);
      return new Promise((ok) => {
        clearTimeout(attente); finir = () => { dessiner(cv, c.apres); preparer(faites + 1, prevues); ok(); }; let debut = 0;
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
})();`;

function createHarness(code, { idle = false, withCancelIdle = true, reduced = false, theme = '', darkMedia = false } = {}) {
  const timers = new Map();
  let nextId = 1, rafCb = null, rafId = 0, createImageDataCalls = 0, putImageDataCalls = 0;
  let scheduledCount = 0, cancelledCount = 0;
  let lastFrame = null;
  const state = { theme, darkMedia, reduced };

  const document = {
    documentElement: {
      dataset: new Proxy({}, { get: (_, k) => (k === 'theme' ? state.theme : undefined) }),
    },
  };
  const matchMedia = (q) => ({ matches: q.includes('dark') ? state.darkMedia : state.reduced });
  const requestAnimationFrame = (cb) => { rafCb = cb; return ++rafId; };
  const cancelAnimationFrame = () => { rafCb = null; };
  const setTimeoutFn = (cb, ms) => {
    const id = nextId++;
    scheduledCount++;
    timers.set(id, { cb, ms, idle: false });
    return id;
  };
  const clearTimeoutFn = (id) => {
    if (timers.delete(id)) cancelledCount++;
  };
  const requestIdleCallbackFn = idle
    ? (cb) => {
      const id = nextId++;
      scheduledCount++;
      timers.set(id, { cb, ms: 0, idle: true });
      return id;
    }
    : undefined;
  const cancelIdleCallbackFn = idle && withCancelIdle
    ? (id) => {
      if (timers.delete(id)) cancelledCount++;
    }
    : undefined;

  const barreAnimee = new Function(
    'document', 'matchMedia', 'requestAnimationFrame', 'cancelAnimationFrame',
    'setTimeout', 'clearTimeout', 'requestIdleCallback', 'cancelIdleCallback',
    code + '\nreturn barreAnimee;'
  )(
    document, matchMedia, requestAnimationFrame, cancelAnimationFrame,
    setTimeoutFn, clearTimeoutFn, requestIdleCallbackFn, cancelIdleCallbackFn
  );

  const canvas = {
    width: 0,
    height: 0,
    style: {},
    getContext: () => ({
      createImageData: (w, h) => {
        createImageDataCalls++;
        return { width: w, height: h, data: new Uint8ClampedArray(w * h * 4) };
      },
      putImageData: (im) => {
        putImageDataCalls++;
        lastFrame = new Uint8ClampedArray(im.data);
      },
    }),
  };

  return {
    canvas,
    barre: barreAnimee(canvas),
    getFrame: () => lastFrame,
    stepRaf: (ms) => { const cb = rafCb; rafCb = null; if (cb) cb(ms); },
    hasRaf: () => !!rafCb,
    pendingTimers: () => timers.size,
    getScheduledCount: () => scheduledCount,
    getCancelledCount: () => cancelledCount,
    getCreateImageDataCalls: () => createImageDataCalls,
    getPutImageDataCalls: () => putImageDataCalls,
    runNextTimer: () => {
      if (!timers.size) return false;
      const [id, entry] = timers.entries().next().value;
      timers.delete(id);
      entry.cb({ timeRemaining: () => 50, didTimeout: false });
      return true;
    },
    flushTimers: () => {
      let n = 0;
      while (timers.size) {
        const [id, entry] = timers.entries().next().value;
        timers.delete(id);
        entry.cb({ timeRemaining: () => 50, didTimeout: false });
        n++;
      }
      return n;
    },
    setTheme: (nextTheme, nextDarkMedia) => {
      state.theme = nextTheme;
      state.darkMedia = nextDarkMedia;
    },
    setReduced: (nextReduced) => { state.reduced = nextReduced; },
  };
}

function countDiffBytes(a, b) {
  ok.equal(a.length, b.length);
  let diffs = 0;
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) diffs++;
  return diffs;
}

test('parité RGBA exacte : états statiques, animations, secousses et bascule clair/sombre', () => {
  const ref = createHarness(REF_SRC);
  const opt = createHarness(DISQUES_SRC);

  ok.equal(opt.canvas.width, 208);
  ok.equal(opt.canvas.height, 148);
  ok.equal(opt.canvas.style.imageRendering, 'pixelated');

  const staticStates = [
    [0, 3], [1, 3], [2, 3], [3, 3],
    [1, 4], [2, 4], [3, 4], [4, 4],
    [1, 5], [2, 5], [5, 5], [4, 3],
  ];
  for (const [f, p] of staticStates) {
    ref.barre.montrer(f, p); ref.barre.arreter();
    opt.barre.montrer(f, p); opt.barre.arreter();
    ok.equal(countDiffBytes(ref.getFrame(), opt.getFrame()), 0, `montrer(${f}, ${p})`);
  }

  /* Animations complètes (retrait petit disque, levée, pose, chute, rebond, secousse dy, ondes, étincelles) + thèmes */
  const cases = [
    { f: 1, p: 4, theme: 'light', dark: false },
    { f: 2, p: 4, theme: 'dark', dark: true },
    { f: 3, p: 4, theme: '', dark: true },
    { f: 4, p: 4, theme: '', dark: false },
    { f: 5, p: 4, theme: 'dark', dark: false },
  ];
  for (const tc of cases) {
    ref.setTheme(tc.theme, tc.dark);
    opt.setTheme(tc.theme, tc.dark);
    ref.barre.jouer(tc.f, tc.p);
    opt.barre.jouer(tc.f, tc.p);
    for (let ms = 100; ms <= 3000; ms += 41) {
      if (!ref.hasRaf() && !opt.hasRaf()) break;
      ref.stepRaf(ms);
      opt.stepRaf(ms);
      ok.equal(
        countDiffBytes(ref.getFrame(), opt.getFrame()),
        0,
        `jouer(${tc.f}, ${tc.p}) ms=${ms} theme=${tc.theme}/${tc.dark}`
      );
    }
    ref.barre.arreter();
    opt.barre.arreter();
  }

  /* Bascule de thème entre deux rendus sur le même canvas pendant l'onde de choc */
  ref.setTheme('light', false);
  opt.setTheme('light', false);
  ref.barre.jouer(4, 4);
  opt.barre.jouer(4, 4);
  ref.stepRaf(100); opt.stepRaf(100);
  ref.stepRaf(1750); opt.stepRaf(1750);
  const lightImpact = new Uint8ClampedArray(opt.getFrame());
  ok.equal(countDiffBytes(ref.getFrame(), lightImpact), 0, 'impact clair');

  ref.setTheme('dark', false);
  opt.setTheme('dark', false);
  ref.stepRaf(1750); opt.stepRaf(1750);
  const darkImpact = new Uint8ClampedArray(opt.getFrame());
  ok.equal(countDiffBytes(ref.getFrame(), darkImpact), 0, 'impact sombre après bascule');
  ok.ok(countDiffBytes(lightImpact, darkImpact) > 0, 'le thème sombre modifie bien les ondes/étincelles');

  /* Un seul tampon ImageData alloué par canvas sur toute la durée de vie */
  ok.equal(opt.getCreateImageDataCalls(), 1);
  ok.ok(opt.getPutImageDataCalls() > 50);
});

test('arreter annule preparer (setTimeout et requestIdleCallback), finir ne relance pas preparer, et les clés en cache sont sautées', async () => {
  /* 1. Fallback setTimeout */
  const hTimeout = createHarness(DISQUES_SRC, { idle: false });
  hTimeout.barre.montrer(1, 4);
  ok.equal(hTimeout.pendingTimers(), 1, 'montrer planifie preparer');
  hTimeout.barre.arreter();
  ok.equal(hTimeout.pendingTimers(), 0, 'arreter annule le timer setTimeout de preparer');
  ok.equal(hTimeout.getCancelledCount(), 1);

  /* 2. Chemin requestIdleCallback */
  const hIdle = createHarness(DISQUES_SRC, { idle: true });
  hIdle.barre.montrer(1, 4);
  ok.equal(hIdle.pendingTimers(), 1, 'montrer planifie preparer via requestIdleCallback');
  hIdle.barre.arreter();
  ok.equal(hIdle.pendingTimers(), 0, 'arreter annule le callback idle de preparer');

  /* 3. Fin d'animation (naturelle ou via arreter) ne relance pas preparer */
  const p = hIdle.barre.jouer(2, 4);
  hIdle.stepRaf(100);
  hIdle.stepRaf(5000); /* dépasse FIN => déclenche arreter() + finir() */
  await p;
  ok.equal(hIdle.pendingTimers(), 0, 'finir ne planifie plus preparer(faites + 1, prevues)');

  /* 4. Les clés déjà en cache sont ignorées par preparer */
  const hCache = createHarness(DISQUES_SRC, { idle: true });
  hCache.barre.montrer(1, 4);
  const firstSteps = hCache.flushTimers();
  ok.ok(firstSteps > 0);
  const scheduledBefore = hCache.getScheduledCount();
  hCache.barre.montrer(1, 4);
  ok.equal(hCache.pendingTimers(), 0, 'aucun timer planifié quand toutes les clés sont déjà en cache');
  ok.equal(hCache.getScheduledCount(), scheduledBefore);

  /* 5. prefers-reduced-motion : pas de preparer et jouer résout immédiatement */
  const hCalme = createHarness(DISQUES_SRC, { idle: true, reduced: true });
  await hCalme.barre.jouer(2, 4);
  ok.equal(hCalme.pendingTimers(), 0);
  ok.equal(hCalme.hasRaf(), false);
});

test('benchmark avant/après : pieces, preparer et dessiner sous le budget de 16.7 ms', (t) => {
  const ref = createHarness(REF_SRC);
  const opt = createHarness(DISQUES_SRC);

  /* Cold montrer(1, 4) */
  let t0 = performance.now();
  ref.barre.montrer(1, 4);
  const refCold = performance.now() - t0;

  t0 = performance.now();
  opt.barre.montrer(1, 4);
  const optCold = performance.now() - t0;

  /* preparer(2, 4) */
  t0 = performance.now();
  const refSteps = ref.flushTimers();
  const refPrep = performance.now() - t0;

  t0 = performance.now();
  const optSteps = opt.flushTimers();
  const optPrep = performance.now() - t0;
  const optPerStep = optPrep / optSteps;

  /* Warm dessiner pendant l'impact (ondes + étincelles + secousse) */
  ref.barre.jouer(4, 4); opt.barre.jouer(4, 4);
  for (let ms = 100; ms <= 2500; ms += 40) { ref.stepRaf(ms); opt.stepRaf(ms); }
  ref.barre.arreter(); opt.barre.arreter();

  ref.barre.jouer(4, 4); opt.barre.jouer(4, 4);
  ref.stepRaf(100); opt.stepRaf(100);

  t0 = performance.now();
  for (let i = 0; i < 20; i++) ref.stepRaf(100 + 1460 + i * 16);
  const refWarm = (performance.now() - t0) / 20;

  t0 = performance.now();
  for (let i = 0; i < 20; i++) opt.stepRaf(100 + 1460 + i * 16);
  const optWarm = (performance.now() - t0) / 20;

  t.diagnostic(
    `Cold montrer(1,4): ${refCold.toFixed(2)}ms -> ${optCold.toFixed(2)}ms (${(refCold / optCold).toFixed(1)}x) | ` +
    `preparer(2,4): ${refPrep.toFixed(2)}ms (${refSteps} steps) -> ${optPrep.toFixed(2)}ms (${optSteps} steps, ${optPerStep.toFixed(2)}ms/step, ${(refPrep / optPrep).toFixed(1)}x) | ` +
    `Warm dessiner: ${refWarm.toFixed(2)}ms -> ${optWarm.toFixed(2)}ms (${(refWarm / optWarm).toFixed(1)}x)`
  );

  ok.ok(optPrep < refPrep / 3, `preparer attendu >3x plus rapide (${optPrep.toFixed(2)}ms vs ${refPrep.toFixed(2)}ms)`);
  ok.ok(optPerStep < 16.7, `pieces() par étape (${optPerStep.toFixed(2)}ms) doit rester sous 16.7ms`);
  ok.ok(optWarm < 16.7, `dessiner() (${optWarm.toFixed(2)}ms) doit rester sous 16.7ms`);
});
