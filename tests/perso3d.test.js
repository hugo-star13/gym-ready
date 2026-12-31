'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { performance } = require('node:perf_hooks');

const Perso3D = require('../perso3d.js');
const { octets, reels, normales } = Perso3D.essai;

const ROOT = path.join(__dirname, '..');

function loadG3D(relPath) {
  let payload;
  const code = fs.readFileSync(path.join(ROOT, relPath), 'utf8');
  vm.runInNewContext(code, { G3D: (_name, content) => { payload = content; } });
  return payload;
}

const legacyOctets = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0)).buffer;
const legacyReels = (s, e) => {
  const a = new Int16Array(legacyOctets(s));
  const f = new Float32Array(a.length);
  for (let i = 0; i < a.length; i++) f[i] = a[i] / 32767 * e;
  return f;
};
const legacyNormales = (s) => Float32Array.from(new Int8Array(legacyOctets(s)), (v) => v / 127);

function assertBufferEqual(actualBuf, expectedBuf, label) {
  assert.equal(actualBuf.byteLength, expectedBuf.byteLength, `${label}: byteLength mismatch`);
  assert.equal(Buffer.compare(Buffer.from(actualBuf), Buffer.from(expectedBuf)), 0, `${label}: bytes mismatch`);
}

function assertTypedArrayBitsEqual(actual, expected, label) {
  assert.equal(actual.length, expected.length, `${label}: length mismatch`);
  assert.equal(
    Buffer.compare(
      Buffer.from(actual.buffer, actual.byteOffset, actual.byteLength),
      Buffer.from(expected.buffer, expected.byteOffset, expected.byteLength),
    ),
    0,
    `${label}: bit pattern mismatch`,
  );
}

function decodeBodyWith(J, fnOctets, fnReels, fnNormales) {
  const out = [];
  for (const n in J.peaux) {
    const m = J.peaux[n];
    out.push({
      name: n,
      P: fnReels(m.P, J.echelle),
      R: fnReels(m.R, J.echelle),
      N: fnNormales(m.N),
      I: new Uint16Array(fnOctets(m.I)),
      O: new Uint8Array(fnOctets(m.B)),
      W: new Uint8Array(fnOctets(m.W)),
      lab: new Uint8Array(fnOctets(m.lab)),
    });
  }
  return out;
}

function withFromBase64(impl, fn) {
  const hadOwn = Object.prototype.hasOwnProperty.call(Uint8Array, 'fromBase64');
  const prev = Uint8Array.fromBase64;
  if (impl === undefined) {
    delete Uint8Array.fromBase64;
  } else {
    Uint8Array.fromBase64 = impl;
  }
  try {
    return fn();
  } finally {
    if (hadOwn) Uint8Array.fromBase64 = prev;
    else delete Uint8Array.fromBase64;
  }
}

test('empty base64 inputs and invalid base64 error behavior', () => {
  // Fallback atob path
  withFromBase64(undefined, () => {
    const buf = octets('');
    assert.ok(buf instanceof ArrayBuffer);
    assert.equal(buf.byteLength, 0);

    const n = normales('');
    assert.ok(n instanceof Float32Array);
    assert.equal(n.length, 0);

    const r = reels('', 1);
    assert.ok(r instanceof Float32Array);
    assert.equal(r.length, 0);

    assert.throws(() => octets('!!!not-base64!!!'));
    assert.throws(() => normales('!!!not-base64!!!'));
  });

  // Native Uint8Array.fromBase64 path (tight buffer and non-zero byteOffset subarray)
  const nativeStub = (s) => {
    const buf = Buffer.from(s, 'base64');
    return new Uint8Array(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength));
  };
  withFromBase64(nativeStub, () => {
    const buf = octets('');
    assert.ok(buf instanceof ArrayBuffer);
    assert.equal(buf.byteLength, 0);

    const n = normales('');
    assert.ok(n instanceof Float32Array);
    assert.equal(n.length, 0);
  });

  // Subarray with non-zero byteOffset must still return a tight ArrayBuffer
  const subarrayStub = (s) => {
    const decoded = Buffer.from(s, 'base64');
    const padded = new Uint8Array(decoded.length + 8);
    padded.set(decoded, 4);
    return padded.subarray(4, 4 + decoded.length);
  };
  withFromBase64(subarrayStub, () => {
    const sample = Buffer.from([10, 20, 30, 40]).toString('base64');
    const buf = octets(sample);
    assert.equal(buf.byteLength, 4);
    assert.deepEqual([...new Uint8Array(buf)], [10, 20, 30, 40]);
  });
});

test('normales matches Float32Array.from across all Int8 values (-128 to 127)', () => {
  const allInt8 = new Int8Array(256);
  for (let i = 0; i < 256; i++) allInt8[i] = i - 128;
  const b64 = Buffer.from(allInt8.buffer).toString('base64');

  const expected = legacyNormales(b64);

  // Fallback atob path
  withFromBase64(undefined, () => {
    const actual = normales(b64);
    assertTypedArrayBitsEqual(actual, expected, 'Int8 extremes (atob fallback)');
    assert.equal(actual[0], Math.fround(-128 / 127));
    assert.equal(actual[128], 0);
    assert.equal(actual[255], 1);
  });

  // Uint8Array.fromBase64 path
  let called = 0;
  const stub = (s) => {
    called++;
    const buf = Buffer.from(s, 'base64');
    return new Uint8Array(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength));
  };
  withFromBase64(stub, () => {
    const actual = normales(b64);
    assert.equal(called, 1);
    assertTypedArrayBitsEqual(actual, expected, 'Int8 extremes (fromBase64)');
  });
});

test('byte-for-byte equivalence on corps_h.js, corps_f.js, formes.js, and couche_chaines_h', () => {
  const corpsH = loadG3D('gestes3d/corps_h.js');
  const corpsF = loadG3D('gestes3d/corps_f.js');
  const formes = loadG3D('gestes3d/formes.js');
  const h1 = loadG3D('gestes3d/h1.js');
  const coucheChaines = h1.couche_chaines_h;
  assert.ok(coucheChaines, 'couche_chaines_h should exist in gestes3d/h1.js');

  const verifyAll = (modeLabel) => {
    for (const [bodyName, body] of [['corps_h', corpsH], ['corps_f', corpsF]]) {
      const actualSkins = decodeBodyWith(body, octets, reels, normales);
      const expectedSkins = decodeBodyWith(body, legacyOctets, legacyReels, legacyNormales);
      assert.equal(actualSkins.length, expectedSkins.length);
      for (let i = 0; i < actualSkins.length; i++) {
        const a = actualSkins[i], e = expectedSkins[i];
        for (const key of ['P', 'R', 'N', 'I', 'O', 'W', 'lab']) {
          assertTypedArrayBitsEqual(a[key], e[key], `${modeLabel}:${bodyName}.${a.name}.${key}`);
        }
      }
    }

    for (let i = 0; i < formes.length; i++) {
      const f = formes[i];
      assertTypedArrayBitsEqual(reels(f[2], f[1]), legacyReels(f[2], f[1]), `${modeLabel}:formes[${i}].P`);
      assertTypedArrayBitsEqual(normales(f[3]), legacyNormales(f[3]), `${modeLabel}:formes[${i}].N`);
      assertBufferEqual(octets(f[4]), legacyOctets(f[4]), `${modeLabel}:formes[${i}].I`);
    }

    // Verify couche_chaines_h custom meshes and expanded formes references
    for (let k = 0; k < coucheChaines.pieces.length; k++) {
      let f = coucheChaines.pieces[k][1];
      if (f[0] === 'r') f = ['m', f[2], ...formes[f[1]].slice(2)];
      if (f[0] !== 'b' && f[0] !== 'c') {
        assertTypedArrayBitsEqual(reels(f[2], f[1]), legacyReels(f[2], f[1]), `${modeLabel}:couche_chaines_h[${k}].P`);
        assertTypedArrayBitsEqual(normales(f[3]), legacyNormales(f[3]), `${modeLabel}:couche_chaines_h[${k}].N`);
        assertBufferEqual(octets(f[4]), legacyOctets(f[4]), `${modeLabel}:couche_chaines_h[${k}].I`);
      }
    }
  };

  // 1. Test atob indexed loop fallback
  withFromBase64(undefined, () => verifyAll('atob'));

  // 2. Test Uint8Array.fromBase64 fast path
  let fromBase64Calls = 0;
  const stub = (s) => {
    fromBase64Calls++;
    const buf = Buffer.from(s, 'base64');
    return new Uint8Array(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength));
  };
  withFromBase64(stub, () => verifyAll('fromBase64'));
  assert.ok(fromBase64Calls > 0, 'fromBase64 branch should have been invoked');
});

test('Perso3D.creer + charger runs preparerCorps and preparerScene end-to-end', async () => {
  const corpsH = loadG3D('gestes3d/corps_h.js');
  const formes = loadG3D('gestes3d/formes.js');
  const coucheChaines = loadG3D('gestes3d/h1.js').couche_chaines_h;
  const expandedScene = {
    ...coucheChaines,
    pieces: coucheChaines.pieces.map((p) => (p[1][0] === 'r' ? [p[0], ['m', p[1][2], ...formes[p[1][1]].slice(2)], ...p.slice(2)] : p)),
  };

  const uploadedBuffers = [];
  const glMock = {
    VERTEX_SHADER: 1, FRAGMENT_SHADER: 2, COMPILE_STATUS: 3, LINK_STATUS: 4, ACTIVE_UNIFORMS: 5,
    TEXTURE_2D: 6, TEXTURE_MIN_FILTER: 7, TEXTURE_MAG_FILTER: 8, NEAREST: 9,
    TEXTURE_WRAP_S: 10, TEXTURE_WRAP_T: 11, CLAMP_TO_EDGE: 12,
    DEPTH_COMPONENT24: 13, DEPTH_COMPONENT: 14, UNSIGNED_INT: 15,
    FRAMEBUFFER: 16, DEPTH_ATTACHMENT: 17, NONE: 18,
    RGBA8: 19, RGBA: 20, UNSIGNED_BYTE: 21, RENDERBUFFER: 22,
    COLOR_ATTACHMENT0: 23, COLOR_ATTACHMENT1: 24, FRAMEBUFFER_COMPLETE: 25,
    RGBA32F: 26, FLOAT: 27, DEPTH_TEST: 28, CULL_FACE: 29, BLEND: 30,
    ARRAY_BUFFER: 31, ELEMENT_ARRAY_BUFFER: 32, STATIC_DRAW: 33, DYNAMIC_DRAW: 34,
    createProgram: () => ({}),
    createShader: () => ({}),
    shaderSource: () => {},
    compileShader: () => {},
    getShaderParameter: () => true,
    attachShader: () => {},
    linkProgram: () => {},
    getProgramParameter: (_p, pname) => (pname === 5 ? 0 : true),
    getActiveUniform: () => ({ name: '' }),
    getUniformLocation: () => 0,
    createTexture: () => ({}),
    bindTexture: () => {},
    texParameteri: () => {},
    texImage2D: () => {},
    createFramebuffer: () => ({}),
    bindFramebuffer: () => {},
    framebufferTexture2D: () => {},
    drawBuffers: () => {},
    createRenderbuffer: () => ({}),
    bindRenderbuffer: () => {},
    renderbufferStorage: () => {},
    framebufferRenderbuffer: () => {},
    checkFramebufferStatus: () => 25,
    enable: () => {},
    disable: () => {},
    createVertexArray: () => ({}),
    bindVertexArray: () => {},
    createBuffer: () => ({}),
    bindBuffer: () => {},
    bufferData: (_target, data) => { uploadedBuffers.push(data); },
    enableVertexAttribArray: () => {},
    vertexAttribPointer: () => {},
    deleteVertexArray: () => {},
    deleteBuffer: () => {},
  };

  const prevDoc = global.document;
  const prevImageData = global.ImageData;
  global.document = {
    createElement: () => ({
      width: 0,
      height: 0,
      getContext: () => glMock,
      addEventListener: () => {},
    }),
  };
  global.ImageData = class { constructor(w, h) { this.width = w; this.height = h; this.data = new Uint8ClampedArray(w * h * 4); } };

  try {
    const p = Perso3D.creer({
      lire: async (name) => {
        if (name === 'corps_h') return corpsH;
        if (name === 'couche_chaines_h') return expandedScene;
        throw new Error(`unexpected asset ${name}`);
      },
    });
    assert.ok(p);
    await p.charger('couche_chaines', 'h');
    assert.equal(p.pret('couche_chaines', 'h'), true);
    assert.ok(uploadedBuffers.length > 0);
  } finally {
    if (prevDoc === undefined) delete global.document;
    else global.document = prevDoc;
    if (prevImageData === undefined) delete global.ImageData;
    else global.ImageData = prevImageData;
  }
});

test('benchmark regression: corps_h.js decoding is significantly faster than legacy callbacks', () => {
  const corpsH = loadG3D('gestes3d/corps_h.js');

  const measureMedian = (fn, runs = 5) => {
    // Warmup
    fn();
    const times = [];
    for (let i = 0; i < runs; i++) {
      const t0 = performance.now();
      fn();
      times.push(performance.now() - t0);
    }
    times.sort((a, b) => a - b);
    return times[Math.floor(times.length / 2)];
  };

  const legacyMs = measureMedian(() => decodeBodyWith(corpsH, legacyOctets, legacyReels, legacyNormales));
  const optimizedMs = measureMedian(() => decodeBodyWith(corpsH, octets, reels, normales));
  const speedup = legacyMs / optimizedMs;

  assert.ok(
    speedup >= 3,
    `Expected at least 3x speedup on corps_h.js, got ${speedup.toFixed(2)}x (legacy: ${legacyMs.toFixed(2)} ms, optimized: ${optimizedMs.toFixed(2)} ms)`,
  );
});
