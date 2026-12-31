'use strict';
/* tests/perso3d.test.js : non-régression CPU (composer, miettes, poser, meche, vueDe, creux) et shader COULEUR */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const T = 110, N2 = T * T, SOL = 4, MATERIEL = 20, NOIR = [14, 14, 16], FIL = [62, 64, 70];
const TONS = {
  peau: [[122, 78, 58], [164, 112, 84], [196, 142, 110], [218, 168, 134]],
  haut: [[56, 58, 64], [72, 75, 82], [90, 93, 101], [110, 114, 123]],
  bas: [[24, 24, 27], [33, 33, 37], [43, 44, 49], [58, 59, 65]],
  cheveux: [[44, 28, 20], [66, 43, 30], [88, 60, 43]],
  gris: [[30, 30, 33], [52, 53, 58], [76, 78, 84], [112, 115, 122], [158, 161, 168], [205, 207, 212], [232, 233, 236], [252, 252, 253]],
  fonte: [[24, 24, 27], [36, 37, 41], [50, 51, 56], [72, 74, 80], [104, 107, 114]],
  rouge: [[118, 20, 16], [168, 30, 24], [217, 43, 32], [232, 84, 72]],
};
const SEUILS = {
  sol: [0.0, 0.0, 0.085, 0.085, 0.085, 0.655, 0.885],
  bas: [0.075, 0.075, 1.225],
  peau: [0.075, 0.445, 1.005],
  haut: [0.075, 0.305, 0.965],
  cheveux: [0.075, 0.485],
  coussin: [0.085, 0.415, 1.195, 1.655, 9.0, 9.0, 9.0],
  cadre: [0.085, 0.085, 0.085, 0.375, 1.245, 1.655, 1.655],
  noir: [0.085, 0.085, 1.195, 9.0],
  acier: [0.0, 0.0, 0.0, 0.085, 0.955, 1.025, 1.655],
};
const PAL = [NOIR], BASE = {};
for (const k in TONS) { BASE[k] = PAL.length; PAL.push(...TONS[k]); }
const FAM = [
  null,
  { base: BASE.peau, s: SEUILS.peau },
  { base: BASE.haut, s: SEUILS.haut },
  { base: BASE.bas, s: SEUILS.bas },
  { base: BASE.cheveux, s: SEUILS.cheveux },
  { base: BASE.gris, s: SEUILS.sol },
];

/* Référence exacte de l'implémentation originale de composer + miettes */
function composerReference(a, b, S) {
  const I = new Uint8Array(N2), F = new Uint8Array(N2), E = new Float32Array(N2);
  const D = new Float32Array(N2), Q = new Uint8Array(N2), vu = new Uint8Array(N2), bord = new Uint8Array(N2);
  const data = new Uint8ClampedArray(N2 * 4);
  const t = T, cab = S.cables;
  const autour = (p, f) => {
    const y0 = p / T | 0, x0 = p % T;
    for (let y = Math.max(0, y0 - 1); y < Math.min(T, y0 + 2); y++)
      for (let x = Math.max(0, x0 - 1); x < Math.min(T, x0 + 2); x++) f(y * T + x);
  };
  for (let y = 0; y < t; y++) for (let x = 0; x < t; x++) {
    const p = y * t + x, q = ((t - 1 - y) * t + x) * 4;
    F[p] = b[q]; I[p] = F[p] ? a[q] : 0; E[p] = a[q + 1] / 127.5;
    D[p] = F[p] ? (a[q + 2] + a[q + 3] / 255) / 255 * 8 : 99;
  }
  for (let p = 0; p < N2; p++) {
    if (!F[p]) { Q[p] = 0; continue; }
    const z = F[p] === 6 ? S.regles[I[p]] : FAM[F[p]];
    if (z.fixe !== undefined) { Q[p] = z.base + z.fixe; continue; }
    let k = 0; while (k < z.s.length && E[p] >= z.s[k]) k++;
    Q[p] = z.base + k;
  }
  for (let p = 0; p < N2; p++) vu[p] = I[p] !== SOL && I[p] < MATERIEL ? 1 : 0;
  for (let p = 0; p < N2; p++) if (!vu[p]) {
    const L = [p], i = I[p], q = Q[p], B = new Map(); vu[p] = 1;
    for (let k = 0; k < L.length; k++) autour(L[k], (u) => {
      if (I[u] !== i) return;
      if (Q[u] === q) { if (!vu[u]) { vu[u] = 1; L.push(u); } }
      else B.set(Q[u], (B.get(Q[u]) || 0) + 1);
    });
    if (L.length < 5 && B.size) {
      let m = 0, c = q;
      for (const [k, v] of B) if (v > m) { m = v; c = k; }
      for (const u of L) Q[u] = c;
    }
  }
  bord.fill(0);
  const hum = (k) => k >= 1 && k < MATERIEL && k !== SOL;
  for (let y = 0; y < t; y++) for (let x = 0; x < t; x++) {
    const p = y * t + x, c = cab[I[p]], i = c ? 0 : I[p], d = c ? 99 : D[p];
    for (let v = 0; v < 4; v++) {
      const Y = y + (v === 1) - (v === 3), X = x + (v === 0) - (v === 2);
      if (Y < 0 || X < 0 || Y >= t || X >= t) continue;
      const u = Y * t + X, j = I[u];
      if (!j || cab[j]) continue;
      const pas = d - D[u];
      if (j !== i) {
        if (i === 0 || i === SOL && pas > 0 || (hum(i) || hum(j)) && pas > .022 && !(i <= 2 && j <= 2) || i >= MATERIEL && j >= MATERIEL && pas > .05 || (i === 5 && j === 6 || i === 6 && j === 5) && pas > 0) bord[p] = 1;
      } else if (i !== SOL && pas > .055) bord[p] = 1;
    }
  }
  vu.fill(0);
  for (let p = 0; p < N2; p++) if (bord[p] && !vu[p]) {
    const L = [p]; vu[p] = 1;
    for (let k = 0; k < L.length; k++) autour(L[k], (u) => { if (bord[u] && !vu[u]) { vu[u] = 1; L.push(u); } });
    if (L.length < 5) for (const u of L) bord[u] = 0;
  }
  for (let p = 0; p < N2; p++) {
    const q = p * 4;
    if (bord[p] || F[p]) {
      const c = bord[p] ? NOIR : cab[I[p]] ? FIL : PAL[Q[p]];
      data[q] = c[0]; data[q + 1] = c[1]; data[q + 2] = c[2]; data[q + 3] = 255;
    } else data[q] = data[q + 1] = data[q + 2] = data[q + 3] = 0;
  }
  return { I, F, E, Q, bord, data };
}

function loadG3D(relPath) {
  let out;
  const full = path.join(__dirname, '..', relPath);
  vm.runInNewContext(fs.readFileSync(full, 'utf8'), {
    G3D: (_n, c) => { out = c; },
    window: { G3D: (_n, c) => { out = c; } },
  });
  return out;
}

function createMockEnv(getFrames) {
  let readAtt = 0;
  const captured = { shaders: [], uniforms: {}, subData: [], poseUpload: null };
  const uniformsList = ['vue', 'pose', 'corps', 'creux[0]', 'ombre', 'vueOmbre', 'vueOmbre2', 'cle', 'contre', 'oeil', 'femme'];
  const noop = () => {};
  const obj = () => ({});
  let currentBuffer = null;
  let currentTex = null;
  let texCounter = 0;
  const gl = {
    VERTEX_SHADER: 1, FRAGMENT_SHADER: 2, COMPILE_STATUS: 3, LINK_STATUS: 4, ACTIVE_UNIFORMS: 5,
    TEXTURE_2D: 6, TEXTURE_MIN_FILTER: 7, TEXTURE_MAG_FILTER: 8, NEAREST: 9,
    TEXTURE_WRAP_S: 10, TEXTURE_WRAP_T: 11, CLAMP_TO_EDGE: 12,
    DEPTH_COMPONENT24: 13, DEPTH_COMPONENT: 14, UNSIGNED_INT: 15,
    FRAMEBUFFER: 16, DEPTH_ATTACHMENT: 17, NONE: 18,
    RGBA8: 19, RGBA: 20, UNSIGNED_BYTE: 21, RENDERBUFFER: 22,
    COLOR_ATTACHMENT0: 23, COLOR_ATTACHMENT1: 24, FRAMEBUFFER_COMPLETE: 25,
    RGBA32F: 26, FLOAT: 27, DEPTH_TEST: 28, CULL_FACE: 29, BLEND: 30,
    ARRAY_BUFFER: 31, ELEMENT_ARRAY_BUFFER: 32, STATIC_DRAW: 33, DYNAMIC_DRAW: 34,
    TEXTURE0: 35, TEXTURE1: 36, TRIANGLES: 37, COLOR_BUFFER_BIT: 38, DEPTH_BUFFER_BIT: 39,
    createProgram: obj,
    createShader: (type) => ({ type }),
    shaderSource: (shader, src) => { captured.shaders.push({ type: shader.type, src }); },
    compileShader: noop,
    getShaderParameter: () => true,
    attachShader: noop,
    linkProgram: noop,
    getProgramParameter: (_p, k) => (k === 5 ? uniformsList.length : true),
    getActiveUniform: (_p, i) => ({ name: uniformsList[i] }),
    getUniformLocation: (_p, n) => n,
    createTexture: () => ({ id: ++texCounter }),
    bindTexture: (_t, tex) => { currentTex = tex; },
    texParameteri: noop,
    texImage2D: (_t, _l, _i, w, h, _b, _f, _ty, data) => {
      if (data && w === 2) captured.poseUpload = new Float32Array(data);
    },
    createFramebuffer: obj, bindFramebuffer: noop, framebufferTexture2D: noop, drawBuffers: noop,
    createRenderbuffer: obj, bindRenderbuffer: noop, renderbufferStorage: noop, framebufferRenderbuffer: noop,
    checkFramebufferStatus: () => 25, enable: noop, disable: noop,
    createVertexArray: obj, bindVertexArray: noop,
    createBuffer: () => ({}),
    bindBuffer: (_t, buf) => { currentBuffer = buf; },
    bufferData: noop,
    bufferSubData: (_t, _o, data) => { captured.subData.push({ buf: currentBuffer, data: new Float32Array(data) }); },
    enableVertexAttribArray: noop, vertexAttribPointer: noop,
    deleteVertexArray: noop, deleteBuffer: noop, activeTexture: noop,
    uniform1i: noop,
    uniform3fv: (loc, val) => { captured.uniforms[loc] = new Float32Array(val); },
    uniformMatrix4fv: (loc, _tr, val) => { captured.uniforms[loc] = new Float32Array(val); },
    drawElements: noop, viewport: noop, clear: noop, clearColor: noop, useProgram: noop,
    readBuffer: (att) => { readAtt = att; },
    readPixels: (_x, _y, _w, _h, _f, _t, dst) => {
      const { a, b } = getFrames();
      dst.set(readAtt === 23 ? a : b);
    },
    isContextLost: () => false,
  };
  const canvas = { width: 0, height: 0, getContext: () => gl, addEventListener: noop };
  const document = { createElement: () => canvas };
  class ImageData {
    constructor(w, h) { this.width = w; this.height = h; this.data = new Uint8ClampedArray(w * h * 4); }
  }
  return { document, ImageData, captured };
}

function makeSyntheticFrames(seed) {
  const a = new Uint8Array(N2 * 4);
  const b = new Uint8Array(N2 * 4);
  const setPx = (x, y, id, fam, lum, zHi, zLo = 0) => {
    const q = ((T - 1 - y) * T + x) * 4;
    a[q] = id; a[q + 1] = lum; a[q + 2] = zHi; a[q + 3] = zLo;
    b[q] = fam; b[q + 3] = 255;
  };
  if (seed === 'tie-and-reset') {
    // 1) Large >= 5 pixel region on SOL (id=4, fam=5) touching two tones, followed by a < 5 pixel region
    //    to verify touched buckets are reset even when fin >= 5.
    for (let y = 0; y < 20; y++) for (let x = 0; x < 20; x++) setPx(x, y, SOL, 5, 100, 150); // tone A
    for (let y = 2; y < 8; y++) for (let x = 2; x < 8; x++) setPx(x, y, SOL, 5, 5, 150); // 36px region touching tone A
    for (let y = 2; y < 8; y++) setPx(8, y, SOL, 5, 125, 150); // 6px stripe of tone C
    // Small 1px island surrounded by equal counts of two neighbor tones -> tests Map insertion order tie-breaking
    setPx(12, 12, SOL, 5, 5, 150);
    setPx(11, 11, SOL, 5, 100, 150); setPx(12, 11, SOL, 5, 100, 150); setPx(13, 11, SOL, 5, 100, 150);
    setPx(11, 12, SOL, 5, 100, 150);
    setPx(13, 12, SOL, 5, 125, 150);
    setPx(11, 13, SOL, 5, 125, 150); setPx(12, 13, SOL, 5, 125, 150); setPx(13, 13, SOL, 5, 125, 150);
    // Corner pixels (0,0), (109,0), (0,109), (109,109)
    setPx(0, 0, SOL, 5, 125, 150);
    setPx(109, 109, 20, 6, 200, 120);
    setPx(108, 109, 20, 6, 10, 120);
    // Isolated 2px border island (should be removed) vs 6px human shape (should keep contour)
    setPx(50, 50, 1, 1, 80, 90);
    setPx(51, 50, 1, 1, 80, 90);
    for (let y = 60; y < 70; y++) for (let x = 60; x < 70; x++) setPx(x, y, x < 65 ? 5 : 6, 1, 100, x < 65 ? 80 : 95);
    return { a, b };
  }
  // General mixed scene: floor, human, equipment, cables, speckles
  const s = seed * 17 + 3;
  for (let y = 0; y < T; y++) {
    for (let x = 0; x < T; x++) {
      const dx = x - 55, dy = y - 55, r2 = dx * dx + dy * dy;
      if (y < 26 && x > 6 && x < 104) {
        const lum = ((x * 7 + y * 13 + s) % 19 === 0) ? 5 : ((x * 3 + y * 5 + s) % 11 === 0 ? 125 : 100);
        setPx(x, y, SOL, 5, lum, 160 + (y >> 1), (x * 11) & 255);
      } else if (r2 < 1100) {
        const id = y < 40 ? 3 : y < 56 ? 1 : (x < 55 ? 5 : 6);
        const fam = id === 3 ? 4 : y < 56 ? 2 : 1;
        setPx(x, y, id, fam, (40 + ((x * 5 + y * 3 + s) % 180)) & 255, 85 + (r2 >> 5), (y * 7) & 255);
      } else if (x > 72 && x < 102 && y > 28 && y < 86) {
        const id = 20 + ((y - 28) >> 4);
        const lum = ((x * 11 + y * 17 + s) % 21 === 0) ? 210 : 75;
        setPx(x, y, id, 6, lum, 120 + ((x - 72) >> 1), (x * 3) & 255);
      }
    }
  }
  return { a, b };
}

test('composer et miettes produisent une sortie CPU identique au bit près sur des images synthétiques 110x110', async () => {
  const corpsF = loadG3D('gestes3d/corps_f.js');
  const exF = loadG3D('gestes3d/f0.js')['abd_coquillage_elas_f'];
  let activeFrames = makeSyntheticFrames(0);
  const { document, ImageData } = createMockEnv(() => activeFrames);
  const prevDoc = global.document, prevImg = global.ImageData;
  global.document = document;
  global.ImageData = ImageData;
  try {
    delete require.cache[require.resolve('../perso3d.js')];
    const Perso3D = require('../perso3d.js');
    const p = Perso3D.creer({
      lire: async (nom) => (nom === 'corps_f' ? corpsF : exF),
    });
    await p.charger('abd_coquillage_elas', 'f');
    const S = p.essai.scenes.get('abd_coquillage_elas_f');

    let lastImageData = null;
    const ctx = { putImageData: (im) => { lastImageData = im; } };

    for (const seed of ['tie-and-reset', 0, 1, 2, 3]) {
      activeFrames = makeSyntheticFrames(seed);
      const ok = p.dessiner(ctx, 'abd_coquillage_elas', 'f', typeof seed === 'number' ? seed * 1.25 : 0.5, 0.2);
      assert.equal(ok, true);
      const ref = composerReference(activeFrames.a, activeFrames.b, S);
      assert.deepEqual(p.essai.I, ref.I, `I mismatch on seed=${seed}`);
      assert.deepEqual(p.essai.F, ref.F, `F mismatch on seed=${seed}`);
      assert.deepEqual(p.essai.E, ref.E, `E mismatch on seed=${seed}`);
      assert.deepEqual(p.essai.Q, ref.Q, `Q mismatch on seed=${seed}`);
      assert.deepEqual(p.essai.bord, ref.bord, `bord mismatch on seed=${seed}`);
      assert.deepEqual(lastImageData.data, ref.data, `im.data mismatch on seed=${seed}`);
    }
  } finally {
    global.document = prevDoc;
    global.ImageData = prevImg;
  }
});

test('poser, meche, vueDe et S.creux : précision numérique, réinitialisation creux et zéro allocation Map par image', async () => {
  const corpsF = loadG3D('gestes3d/corps_f.js');
  const exF = loadG3D('gestes3d/f0.js')['abd_coquillage_elas_f'];
  const activeFrames = makeSyntheticFrames(1);
  const { document, ImageData, captured } = createMockEnv(() => activeFrames);
  const prevDoc = global.document, prevImg = global.ImageData;
  global.document = document;
  global.ImageData = ImageData;
  try {
    delete require.cache[require.resolve('../perso3d.js')];
    const Perso3D = require('../perso3d.js');
    const p = Perso3D.creer({
      lire: async (nom) => {
        if (nom === 'corps_f') return corpsF;
        if (nom === 'abd_coquillage_elas_f') return exF;
        if (nom === 'creux_un_f') return { ...exF, creux: [[2, 0.1, Array(exF.n).fill(0.4)]] };
        if (nom === 'creux_deux_f') return { ...exF, creux: [[2, 0.1, Array(exF.n).fill(0.4)], [5, -0.2, Array(exF.n).fill(0.8)]] };
        throw new Error('Unexpected: ' + nom);
      },
    });
    await p.charger('abd_coquillage_elas', 'f');
    await p.charger('creux_un', 'f');
    await p.charger('creux_deux', 'f');
    const ctx = { putImageData: () => {} };

    // Vérifier la réinitialisation de S.creux (0, 1, 2 entrées)
    p.dessiner(ctx, 'creux_deux', 'f', 1.5);
    assert.deepEqual(Array.from(p.essai.scenes.get('creux_deux_f').creux).map((v) => +v.toFixed(4)), [2, 0.1, 0.4, 5, -0.2, 0.8]);

    p.dessiner(ctx, 'creux_un', 'f', 1.5);
    assert.deepEqual(Array.from(p.essai.scenes.get('creux_un_f').creux).map((v) => +v.toFixed(4)), [2, 0.1, 0.4, -1, 0, 0]);

    p.dessiner(ctx, 'abd_coquillage_elas', 'f', 1.5);
    assert.deepEqual(Array.from(p.essai.scenes.get('abd_coquillage_elas_f').creux), [-1, 0, 0, -1, 0, 0]);

    // Vérifier que les tampons de queue de cheval (P et N) et la pose sont bien envoyés et finis
    assert.ok(captured.poseUpload && captured.poseUpload.length === corpsF.os.length * 8);
    assert.ok(captured.poseUpload.every(Number.isFinite));
    assert.ok(captured.subData.length >= 2);
    const lastP = captured.subData[captured.subData.length - 2].data;
    const lastN = captured.subData[captured.subData.length - 1].data;
    assert.equal(lastP.length, 16 * 10 * 3);
    assert.equal(lastN.length, 16 * 10 * 3);
    assert.ok(lastP.every(Number.isFinite));
    assert.ok(lastN.every(Number.isFinite));

    // Vérifier la matrice vueDe contre la formule de référence
    const J = exF, tour = 0.4, haut = Math.PI / 5;
    p.dessiner(ctx, 'abd_coquillage_elas', 'f', 2.3, tour, haut);
    const az = J.az * Math.PI / 180 + tour, ce = Math.cos(haut);
    const d = [Math.sin(az) * ce, -Math.cos(az) * ce, Math.sin(haut)];
    const P = [0, J.sol[2], 0];
    const demi = J.ortho / 2 * (1 + (J.recul || .3) * Math.min(1, Math.max(Math.abs(Math.sin(tour / 2)) * 2.6, Math.abs(haut - Math.PI / 6) * 1.5)));
    const ox = J.centre[0] * (1 + Math.cos(tour)) / 2, oy = J.centre[1] * ce / Math.cos(Math.PI / 6);
    let x = [-d[1], d[0], 0]; const l = Math.hypot(...x) || 1; x = x.map((v) => v / l);
    const y = [d[1] * x[2] - d[2] * x[1], d[2] * x[0] - d[0] * x[2], d[0] * x[1] - d[1] * x[0]];
    const dot = (v) => v[0] * P[0] + v[1] * P[1] + v[2] * P[2];
    const refVue = new Float32Array([x[0] / demi, y[0] / demi, -d[0] / 4, 0, x[1] / demi, y[1] / demi, -d[1] / 4, 0, x[2] / demi, y[2] / demi, -d[2] / 4, 0, -(dot(x) + ox) / demi, -(dot(y) + oy) / demi, dot(d) / 4, 1]);
    for (let i = 0; i < 16; i++) {
      assert.ok(Math.abs(captured.uniforms.vue[i] - refVue[i]) < 1e-6, `vue[${i}] mismatch`);
    }

    // Vérifier zéro allocation de Map pendant dessiner()
    const OrigMap = global.Map;
    let mapCount = 0;
    global.Map = function (...args) { mapCount++; return new OrigMap(...args); };
    try {
      for (let i = 0; i < 10; i++) p.dessiner(ctx, 'abd_coquillage_elas', 'f', i * 0.5, 0.1 * i);
    } finally {
      global.Map = OrigMap;
    }
    assert.equal(mapCount, 0, 'dessiner ne doit allouer aucune Map');

    // Vérifier le shader COULEUR : 12 offsets Vogel précalculés, pas de sqrt/cos/sin dans jour, appels jour filtrés par dot > 0
    const frag = captured.shaders.find((s) => s.type === 2 && s.src.includes('VOGEL'));
    assert.ok(frag, 'shader COULEUR avec table VOGEL attendu');
    assert.match(frag.src, /const vec2 VOGEL\[12\]/);
    const jourBody = frag.src.slice(frag.src.indexOf('float jour('), frag.src.indexOf('void main()'));
    assert.equal(/\b(sqrt|cos|sin)\b/.test(jourBody), false, 'jour() ne doit plus appeler sqrt/cos/sin');
    assert.match(frag.src, /d1 > 0\.\s*\?\s*jour\(/);
    assert.match(frag.src, /d2 > 0\.\s*\?\s*jour\(/);
  } finally {
    global.document = prevDoc;
    global.ImageData = prevImg;
  }
});
