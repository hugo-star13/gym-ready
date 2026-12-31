'use strict';
const test = require('node:test'), ok = require('node:assert/strict'), fs = require('fs'), path = require('path'), vm = require('vm');
const R = path.join(__dirname, '..');

function chargerGeste(nom) {
  const rec = {};
  const ctx = { G3D: (k, v) => { rec[k] = v; } };
  const f = /^corps_/.test(nom) ? nom : (() => { const s = nom.slice(-1), id = nom.slice(0, -2); let t = 0; for (let i = 0; i < id.length; i++) t += id.charCodeAt(i); return s + (t % 16); })();
  vm.runInNewContext(fs.readFileSync(path.join(R, 'gestes3d', f + '.js'), 'utf8'), ctx);
  return /^corps_/.test(nom) ? rec[f] : rec[f][nom];
}

function creerMockWebGL2() {
  const counts = { readPixels: 0, texImage2D: 0, texSubImage2D: 0, drawElements: 0, drawArrays: 0 };
  const gl = {
    VERTEX_SHADER: 35633, FRAGMENT_SHADER: 35632, COMPILE_STATUS: 35713, LINK_STATUS: 35714,
    ACTIVE_UNIFORMS: 35718, TEXTURE_2D: 3553, TEXTURE_MIN_FILTER: 10241, TEXTURE_MAG_FILTER: 10240,
    TEXTURE_WRAP_S: 10242, TEXTURE_WRAP_T: 10243, TEXTURE_COMPARE_MODE: 34892, TEXTURE_COMPARE_FUNC: 34893,
    COMPARE_REF_TO_TEXTURE: 34894, LEQUAL: 515, NEAREST: 9728, LINEAR: 9729, CLAMP_TO_EDGE: 33071,
    DEPTH_COMPONENT24: 33190, DEPTH_COMPONENT: 6402, UNSIGNED_INT: 5125, FRAMEBUFFER: 36160,
    DEPTH_ATTACHMENT: 36096, NONE: 0, RGBA8: 32856, RGBA: 6408, UNSIGNED_BYTE: 5121,
    RENDERBUFFER: 36161, COLOR_ATTACHMENT0: 36064, COLOR_ATTACHMENT1: 36065,
    FRAMEBUFFER_COMPLETE: 36053, RGBA32F: 34836, FLOAT: 5126, DEPTH_TEST: 2929, CULL_FACE: 2884,
    BLEND: 3042, ARRAY_BUFFER: 34962, ELEMENT_ARRAY_BUFFER: 34963, STATIC_DRAW: 35044, DYNAMIC_DRAW: 35048,
    TEXTURE0: 33984, TEXTURE1: 33985, TEXTURE2: 33986, TEXTURE3: 33987, TRIANGLES: 4,
    DEPTH_BUFFER_BIT: 256, COLOR_BUFFER_BIT: 16384,
    createProgram: () => ({}), createShader: () => ({}), shaderSource() {}, compileShader() {},
    getShaderParameter: () => true, getShaderInfoLog: () => '', attachShader() {}, linkProgram() {},
    getProgramParameter: (_, p) => p === 35718 ? 0 : true, getProgramInfoLog: () => '',
    getActiveUniform: () => ({ name: '' }), getUniformLocation: () => ({}),
    createTexture: () => ({}), bindTexture() {}, texParameteri() {},
    texImage2D() { counts.texImage2D++; },
    texSubImage2D() { counts.texSubImage2D++; },
    createFramebuffer: () => ({}), bindFramebuffer() {}, framebufferTexture2D() {},
    drawBuffers() {}, createRenderbuffer: () => ({}), bindRenderbuffer() {}, renderbufferStorage() {},
    framebufferRenderbuffer() {}, checkFramebufferStatus: () => 36053,
    enable() {}, disable() {}, createVertexArray: () => ({}), bindVertexArray() {}, deleteVertexArray() {},
    createBuffer: () => ({}), bindBuffer() {}, bufferData() {}, bufferSubData() {}, deleteBuffer() {},
    enableVertexAttribArray() {}, vertexAttribPointer() {},
    activeTexture() {}, uniform1i() {}, uniform3fv() {}, uniformMatrix4fv() {},
    viewport() {}, clearColor() {}, clear() {}, useProgram() {},
    drawElements() { counts.drawElements++; },
    drawArrays() { counts.drawArrays++; },
    readBuffer() {},
    readPixels() { counts.readPixels++; },
    isContextLost: () => false,
  };
  return { gl, counts };
}

test('dessiner() issues zero gl.readPixels and zero steady-state gl.texImage2D calls and runs < 1.5 ms/frame on CPU', async () => {
  const { gl, counts } = creerMockWebGL2();
  const prevDoc = global.document;
  const fakeCanvas = {
    width: 0, height: 0,
    getContext: (type) => type === 'webgl2' ? gl : null,
    addEventListener() {},
  };
  global.document = { createElement: () => fakeCanvas };
  try {
    const Perso3D = require('../perso3d.js');
    const p = Perso3D.creer({ lire: async (nom) => chargerGeste(nom) });
    ok.ok(p, 'Perso3D.creer should succeed with WebGL2 context');

    const ctx2dCounts = { clearRect: 0, drawImage: 0 };
    const ctx2d = {
      clearRect() { ctx2dCounts.clearRect++; },
      drawImage(img) { ok.equal(img, fakeCanvas); ctx2dCounts.drawImage++; },
    };

    for (const sexe of ['f', 'h']) {
      await p.charger('squat', sexe);
      // Warm up initial texture allocation & scene rule upload
      for (let i = 0; i < 3; i++) ok.equal(p.dessiner(ctx2d, 'squat', sexe, i, 0), true);

      for (const k in counts) counts[k] = 0;
      ctx2dCounts.clearRect = ctx2dCounts.drawImage = 0;

      const t0 = performance.now();
      for (let i = 0; i < 300; i++) {
        ok.equal(p.dessiner(ctx2d, 'squat', sexe, (i * 0.25) % 14, 0), true);
      }
      const msPerFrame = (performance.now() - t0) / 300;

      ok.equal(counts.readPixels, 0, `squat_${sexe}: expected 0 gl.readPixels calls`);
      ok.equal(counts.texImage2D, 0, `squat_${sexe}: expected 0 steady-state gl.texImage2D calls`);
      ok.equal(counts.texSubImage2D, 600, `squat_${sexe}: expected 2 gl.texSubImage2D calls per frame`);
      ok.equal(counts.drawArrays, 600, `squat_${sexe}: expected 2 fullscreen post passes per frame`);
      ok.equal(ctx2dCounts.clearRect, 300, `squat_${sexe}: expected 1 clearRect per frame`);
      ok.equal(ctx2dCounts.drawImage, 300, `squat_${sexe}: expected 1 drawImage per frame`);
      ok.ok(msPerFrame < 1.5, `squat_${sexe}: expected < 1.5 ms/frame on CPU, got ${msPerFrame.toFixed(3)} ms`);
    }
  } finally {
    global.document = prevDoc;
  }
});

test('perso3d.js uses <= 16 shadow PCF lookups per fragment and app.js uses requestAnimationFrame instead of 31ms setInterval', () => {
  const persoSrc = fs.readFileSync(path.join(R, 'perso3d.js'), 'utf8');
  const jourMatch = persoSrc.match(/float jour\([\s\S]*?\n\}/);
  ok.ok(jourMatch, 'jour() shader function should exist');
  const loopMatch = jourMatch[0].match(/for\s*\(\s*int\s+\w+\s*=\s*0;\s*\w+\s*<\s*(\d+)/);
  ok.ok(loopMatch, 'jour() should have a bounded PCF loop');
  const tapsPerLight = Number(loopMatch[1]);
  ok.ok(tapsPerLight * 2 <= 16, `expected <= 16 shadow lookups per fragment, got ${tapsPerLight * 2}`);
  ok.match(persoSrc, /sampler2DShadow/, 'should use hardware sampler2DShadow');

  const appSrc = fs.readFileSync(path.join(R, 'app.js'), 'utf8');
  ok.doesNotMatch(appSrc, /setInterval\([^)]*defiler/, 'app.js must not drive defiler() via setInterval');
  ok.match(appSrc, /requestAnimationFrame\(pasAnim\)/, 'app.js should schedule animations with requestAnimationFrame');
  ok.match(appSrc, /cancelAnimationFrame\(raf\)/, 'app.js should cancel pending rAF when paused');
});
