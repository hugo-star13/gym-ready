'use strict';
/* perso3d.js : le personnage en 3D, dessiné en direct dans le style pixelisé de l'app. Aucune dépendance (WebGL 2).
   La 3D est calculée en 110 x 110 : numéro de pièce, éclairage, distance. Les tons et les contours noirs sont ensuite
   posés pixel par pixel, avec les mêmes règles que les images calculées (style.py).

   const p = Perso3D.creer({ lire: async (nom) => objet JSON });      null si l'appareil ne sait pas faire : garder les images
   await p.charger('squat', 'h');                                     à refaire à chaque changement d'exercice ou de personnage
   p.dessiner(ctx, 'squat', 'h', x, tour);                            ctx : canvas 2D de 110 x 110, à agrandir sans lissage
     x : position dans le geste, de 0 à p.images('squat', 'h') - 1 (boucle : de 0 à images) ; tour : rotation en radians, 0 = vue des images ; haut : hauteur de l'œil en radians, 30 degrés au départ
   Fichiers lus : corps_h, corps_f (une fois), puis « exercice_sexe » (environ 2 Ko chacun une fois compressés). */
const Perso3D = (() => {
  const T = 110,
    SOL = 4,
    MATERIEL = 20,
    NOIR = [14, 14, 16],
    FIL = [62, 64, 70];
  const TONS = {
    peau: [
      [122, 78, 58],
      [164, 112, 84],
      [196, 142, 110],
      [218, 168, 134]
    ],
    haut: [
      [56, 58, 64],
      [72, 75, 82],
      [90, 93, 101],
      [110, 114, 123]
    ],
    bas: [
      [24, 24, 27],
      [33, 33, 37],
      [43, 44, 49],
      [58, 59, 65]
    ],
    cheveux: [
      [44, 28, 20],
      [66, 43, 30],
      [88, 60, 43]
    ],
    gris: [
      [30, 30, 33],
      [52, 53, 58],
      [76, 78, 84],
      [112, 115, 122],
      [158, 161, 168],
      [205, 207, 212],
      [232, 233, 236],
      [252, 252, 253]
    ],
    fonte: [
      [24, 24, 27],
      [36, 37, 41],
      [50, 51, 56],
      [72, 74, 80],
      [104, 107, 114]
    ],
    rouge: [
      [118, 20, 16],
      [168, 30, 24],
      [217, 43, 32],
      [232, 84, 72]
    ]
  };
  /* éclairage à partir duquel on passe au ton suivant, réglé sur les images calculées (calib3d.py) */
  const SEUILS = /*SEUILS*/ {
    'sol': [0.0, 0.0, 0.085, 0.085, 0.085, 0.655, 0.885],
    'bas': [0.075, 0.075, 1.225],
    'peau': [0.075, 0.445, 1.005],
    'haut': [0.075, 0.305, 0.965],
    'cheveux': [0.075, 0.485],
    'coussin': [0.085, 0.415, 1.195, 1.655, 9.0, 9.0, 9.0],
    'cadre': [0.085, 0.085, 0.085, 0.375, 1.245, 1.655, 1.655],
    'noir': [0.085, 0.085, 1.195, 9.0],
    'acier': [0.0, 0.0, 0.0, 0.085, 0.955, 1.025, 1.655]
  } /*FIN*/;
  const PAL = [NOIR],
    BASE = {};
  for (const k in TONS) {
    BASE[k] = PAL.length;
    PAL.push(...TONS[k]);
  }
  const FAM = [
    null,
    { base: BASE.peau, s: SEUILS.peau },
    { base: BASE.haut, s: SEUILS.haut },
    { base: BASE.bas, s: SEUILS.bas },
    { base: BASE.cheveux, s: SEUILS.cheveux },
    { base: BASE.gris, s: SEUILS.sol }
  ];
  const octets = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0)).buffer;
  const reels = (s, e) => {
    const a = new Int16Array(octets(s)),
      f = new Float32Array(a.length);
    for (let i = 0; i < a.length; i++) f[i] = (a[i] / 32767) * e;
    return f;
  };

  const SOMMET = `#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
layout(location=0) in vec3 position; layout(location=1) in vec3 normale; layout(location=2) in vec3 repos;
layout(location=3) in vec4 os; layout(location=4) in vec4 poids; layout(location=5) in vec2 piece;
uniform mat4 vue; uniform sampler2D pose; uniform int corps; uniform vec3 creux[2];
out vec3 vN; out vec3 vP; out vec3 vR; flat out vec2 vL;
vec3 tourner(vec4 q, vec3 v) { return v + 2. * cross(q.xyz, cross(q.xyz, v) + q.w * v); }
void main() {
  vR = repos; vL = piece;
  if (corps == 1) {
    // quaternions doubles : les articulations gardent leur volume
    vec4 r = vec4(0), d = vec4(0), q0 = texelFetch(pose, ivec2(0, int(os.x)), 0);
    for (int i = 0; i < 4; i++) {
      if (poids[i] == 0.) continue;
      vec4 a = texelFetch(pose, ivec2(0, int(os[i])), 0), b = texelFetch(pose, ivec2(1, int(os[i])), 0);
      float w = poids[i] * (dot(a, q0) < 0. ? -1. : 1.); r += a * w; d += b * w;
    }
    float l = length(r); r /= l; d /= l;
    vec3 pos = position; for (int i = 0; i < 4; i++) for (int k = 0; k < 2; k++) if (os[i] == creux[k].x) pos.y -= poids[i] * creux[k].z * (position.y - creux[k].y); // ventre rentré
    vP = tourner(r, pos) + 2. * (r.w * d.xyz - d.w * r.xyz + cross(r.xyz, d.xyz)); vN = tourner(r, normale);
  } else {
    int k = int(os.x); vec4 a = texelFetch(pose, ivec2(0, k), 0), b = texelFetch(pose, ivec2(1, k), 0), c = texelFetch(pose, ivec2(2, k), 0), p = vec4(position, 1.);
    vP = vec3(dot(a, p), dot(b, p), dot(c, p)); vN = vec3(dot(cross(b.xyz, c.xyz), normale), dot(cross(c.xyz, a.xyz), normale), dot(cross(a.xyz, b.xyz), normale));
  }
  gl_Position = vue * vec4(vP, 1.);
}`;
  const VIDE = `#version 300 es
precision mediump float; void main() {}`;
  /* familles : 1 peau, 2 haut, 3 bas, 4 cheveux, 5 sol, 6 matériel ; piece.y : 0 peau, 1 débardeur, 2 chaussure */
  const COULEUR = `#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
in vec3 vN; in vec3 vP; in vec3 vR; flat in vec2 vL;
uniform int corps; uniform int femme; uniform vec3 cle; uniform vec3 contre; uniform vec3 oeil; uniform mat4 vueOmbre; uniform mat4 vueOmbre2; uniform sampler2D ombre;
layout(location=0) out vec4 sortie; layout(location=1) out vec4 famille;
bool maillot(float m) {
  float ax = abs(vR.x) / (femme == 1 ? .86 : 1.), haut = 1.422 - m + clamp((vR.y + .03) * 16., 0., 1.) * .030 + ax * ax * 11., emm = .138 - m + clamp((1.415 - vR.z) * 7.5, 0., 1.) * .110;
  return vR.z > 1. + m && vR.z < haut && ax < emm;
}
bool tissu() {
  float ax = abs(vR.x), z = vR.z; if (maillot(.012)) return true;
  if (femme == 0) return z > .80 && z + vR.y * .02 < 1.05 && ax < .30;
  return z > .74 && z - vR.y * .10 < 1.075 && ax < .30 || z > 1.155 && ax < .155 && (z < 1.362 + ax * ax * .6 || ax > .075 && ax < .105 && z < 1.62);
}
/* part de lumière reçue, de 0 (à l'ombre) à 1 ; les deux lampes partagent une texture, une moitié chacune */
float jour(mat4 v, vec3 n, float moitie) {
  vec3 c = (v * vec4(vP + n * .02, 1.)).xyz * .5 + .5; float s = 0.;
  for (int i = 0; i < 24; i++) { float a = float(i) * 2.399963, r = sqrt((float(i) + .5) / 24.) * .022; vec2 q = c.xy + r * vec2(cos(a), sin(a)); s += step(c.z - .006, texture(ombre, vec2(q.x * .5 + moitie, q.y)).r); }
  return s / 24.;
}
void main() {
  vec3 n = normalize(vN); if (dot(n, oeil) < 0.) n = -n;
  float id = vL.x, fam = 6.;
  if (corps == 1) {
    if (vL.y == 1.) { if (!maillot(0.)) discard; fam = vR.z < 1.05 ? 3. : 2.; if (id == 9.) id = 1.; }
    else if (id == 3.) fam = 4.;
    else fam = vL.y == 2. || tissu() ? 3. : 1.;
  } else if (id == 4.) fam = 5.;
  float s = jour(vueOmbre, n, 0.), s2 = jour(vueOmbre2, n, .5);
  float e = .34 * (.72 + .28 * n.z) + .987 * max(0., dot(n, cle)) * s + .477 * max(0., dot(n, contre)) * s2, z = gl_FragCoord.z * 255.;
  sortie = vec4(id / 255., clamp(e / 2., 0., 1.), floor(z) / 255., fract(z)); famille = vec4(fam / 255., 0., 0., 1.);
}`;

  /* formes simples du matériel : [positions, normales, indices], faces plates et arêtes adoucies */
  function pave([, a, b, c, r]) {
    const P = [],
      N = [],
      I = [],
      h = [a, b, c];
    r =
      Math.min(r, a * 0.9, b * 0.9, c * 0.9) *
      0.5; /* un pan coupé à mi-chemin de l'arrondi */
    const face = (pts, n) => {
      const k = P.length / 3;
      for (const p of pts) {
        P.push(...p);
        N.push(...n);
      }
      for (let i = 2; i < pts.length; i++) I.push(k, k + i - 1, k + i);
    };
    for (let x = 0; x < 3; x++)
      for (const s of [-1, 1]) {
        const y = (x + 1) % 3,
          z = (x + 2) % 3,
          pt = (u, v, w) => {
            const p = [0, 0, 0];
            p[x] = u;
            p[y] = v;
            p[z] = w;
            return p;
          },
          n = pt(s, 0, 0);
        face(
          [
            [-1, -1],
            [1, -1],
            [1, 1],
            [-1, 1]
          ].map(([u, v]) => pt(s * h[x], u * (h[y] - r), v * (h[z] - r))),
          n
        );
        if (r > 0)
          for (const t of [-1, 1]) {
            const q = Math.SQRT1_2;
            face(
              [
                [0, -1],
                [0, 1],
                [1, 1],
                [1, -1]
              ].map(([k, w]) =>
                pt(
                  s * (h[x] - (k ? r : 0)),
                  t * (h[y] - (k ? 0 : r)),
                  w * (h[z] - r)
                )
              ),
              pt(s * q, t * q, 0)
            );
          }
      }
    if (r > 0)
      for (const s of [-1, 1])
        for (const t of [-1, 1])
          for (const u of [-1, 1])
            face(
              [
                [s * a, t * (b - r), u * (c - r)],
                [s * (a - r), t * b, u * (c - r)],
                [s * (a - r), t * (b - r), u * c]
              ],
              [s * 0.577, t * 0.577, u * 0.577]
            );
    return [P, N, I];
  }
  function cylindre([, R, h, r]) {
    r = Math.min(r, R * 0.45, h * 0.9) * 0.5;
    const P = [],
      N = [],
      I = [],
      n = R > 0.1 ? 40 : R > 0.04 ? 24 : 12;
    const anneaux = [
      [R - r, -h, 0, -1],
      ...(r > 0
        ? [
            [R - r, -h, 0.7, -0.7],
            [R, -h + r, 0.7, -0.7]
          ]
        : []),
      [R, -h + r, 1, 0],
      [R, h - r, 1, 0],
      ...(r > 0
        ? [
            [R, h - r, 0.7, 0.7],
            [R - r, h, 0.7, 0.7]
          ]
        : []),
      [R - r, h, 0, 1]
    ];
    for (const [q, z, u, v] of anneaux)
      for (let i = 0; i < n; i++) {
        const a = (2 * Math.PI * i) / n,
          c = Math.cos(a),
          s = Math.sin(a);
        P.push(q * c, q * s, z);
        N.push(u * c, u * s, v);
      }
    for (let k = 1; k + 2 < anneaux.length; k += 2)
      for (let i = 0; i < n; i++) {
        const a = k * n + i,
          b = k * n + ((i + 1) % n);
        I.push(a, b, b + n, a, b + n, a + n);
      }
    for (const k of [0, anneaux.length - 1])
      for (let i = 2; i < n; i++) I.push(k * n, k * n + i - 1, k * n + i);
    return [P, N, I];
  }
  function sol([mx, my]) {
    return pave(['b', mx, my, 0.03, 0.022]);
  }

  /* vue droite, sans perspective : d = du sujet vers l'oeil */
  function vueDe(P, d, demi, ox, oy) {
    let x = [-d[1], d[0], 0];
    const l = Math.hypot(...x) || 1;
    x = x.map((v) => v / l);
    const y = [
        d[1] * x[2] - d[2] * x[1],
        d[2] * x[0] - d[0] * x[2],
        d[0] * x[1] - d[1] * x[0]
      ],
      p = (v) => v[0] * P[0] + v[1] * P[1] + v[2] * P[2];
    return new Float32Array([
      x[0] / demi,
      y[0] / demi,
      -d[0] / 4,
      0,
      x[1] / demi,
      y[1] / demi,
      -d[1] / 4,
      0,
      x[2] / demi,
      y[2] / demi,
      -d[2] / 4,
      0,
      -(p(x) + ox) / demi,
      -(p(y) + oy) / demi,
      p(d) / 4,
      1
    ]);
  }

  function creer({ lire }) {
    const toile = document.createElement('canvas');
    toile.width = toile.height = T;
    const g = toile.getContext('webgl2', {
      antialias: false,
      alpha: true,
      powerPreference: 'low-power'
    });
    if (!g) return null;
    let vivant = true;
    toile.addEventListener('webglcontextlost', () => {
      vivant = false;
    });
    const programme = (v, f) => {
      const p = g.createProgram();
      for (const [t, s] of [
        [g.VERTEX_SHADER, v],
        [g.FRAGMENT_SHADER, f]
      ]) {
        const o = g.createShader(t);
        g.shaderSource(o, s);
        g.compileShader(o);
        if (!g.getShaderParameter(o, g.COMPILE_STATUS))
          throw new Error(g.getShaderInfoLog(o));
        g.attachShader(p, o);
      }
      g.linkProgram(p);
      if (!g.getProgramParameter(p, g.LINK_STATUS))
        throw new Error(g.getProgramInfoLog(p));
      const u = {};
      for (let i = 0; i < g.getProgramParameter(p, g.ACTIVE_UNIFORMS); i++) {
        const n = g.getActiveUniform(p, i).name;
        u[n] = g.getUniformLocation(p, n);
      }
      return { p, u };
    };
    const texture = (w, h, interne, format, type) => {
      const t = g.createTexture();
      g.bindTexture(g.TEXTURE_2D, t);
      for (const k of [g.TEXTURE_MIN_FILTER, g.TEXTURE_MAG_FILTER])
        g.texParameteri(g.TEXTURE_2D, k, g.NEAREST);
      for (const k of [g.TEXTURE_WRAP_S, g.TEXTURE_WRAP_T])
        g.texParameteri(g.TEXTURE_2D, k, g.CLAMP_TO_EDGE);
      g.texImage2D(g.TEXTURE_2D, 0, interne, w, h, 0, format, type, null);
      return t;
    };
    let ombrage, dessin, cOmbre, tOmbre, cible, tPose;
    try {
      ombrage = programme(SOMMET, VIDE);
      dessin = programme(SOMMET, COULEUR);
      tOmbre = texture(
        1024,
        512,
        g.DEPTH_COMPONENT24,
        g.DEPTH_COMPONENT,
        g.UNSIGNED_INT
      );
      cOmbre = g.createFramebuffer();
      g.bindFramebuffer(g.FRAMEBUFFER, cOmbre);
      g.framebufferTexture2D(
        g.FRAMEBUFFER,
        g.DEPTH_ATTACHMENT,
        g.TEXTURE_2D,
        tOmbre,
        0
      );
      g.drawBuffers([g.NONE]);
      const a = texture(T, T, g.RGBA8, g.RGBA, g.UNSIGNED_BYTE),
        b = texture(T, T, g.RGBA8, g.RGBA, g.UNSIGNED_BYTE),
        z = g.createRenderbuffer();
      g.bindRenderbuffer(g.RENDERBUFFER, z);
      g.renderbufferStorage(g.RENDERBUFFER, g.DEPTH_COMPONENT24, T, T);
      cible = g.createFramebuffer();
      g.bindFramebuffer(g.FRAMEBUFFER, cible);
      g.framebufferTexture2D(
        g.FRAMEBUFFER,
        g.COLOR_ATTACHMENT0,
        g.TEXTURE_2D,
        a,
        0
      );
      g.framebufferTexture2D(
        g.FRAMEBUFFER,
        g.COLOR_ATTACHMENT1,
        g.TEXTURE_2D,
        b,
        0
      );
      g.framebufferRenderbuffer(
        g.FRAMEBUFFER,
        g.DEPTH_ATTACHMENT,
        g.RENDERBUFFER,
        z
      );
      g.drawBuffers([g.COLOR_ATTACHMENT0, g.COLOR_ATTACHMENT1]);
      if (g.checkFramebufferStatus(g.FRAMEBUFFER) !== g.FRAMEBUFFER_COMPLETE)
        return null;
      tPose = texture(1, 1, g.RGBA32F, g.RGBA, g.FLOAT);
    } catch {
      return null;
    }
    g.enable(g.DEPTH_TEST);
    g.disable(g.CULL_FACE);
    g.disable(g.BLEND);

    /* un seul maillage par corps et un seul par décor : deux dessins par passe */
    function maillage(L, dyn) {
      const nv = L.reduce((s, m) => s + m.P.length / 3, 0),
        P = new Float32Array(nv * 3),
        N = new Float32Array(nv * 3),
        R = new Float32Array(nv * 3),
        O = new Uint8Array(nv * 4),
        W = new Uint8Array(nv * 4),
        K = new Uint8Array(nv * 4),
        I = [];
      let v = 0;
      for (const m of L) {
        const n = m.P.length / 3;
        P.set(m.P, v * 3);
        N.set(m.N, v * 3);
        R.set(m.R || m.P, v * 3);
        if (m.O) O.set(m.O, v * 4);
        else for (let i = 0; i < n; i++) O[(v + i) * 4] = m.os;
        if (m.W) W.set(m.W, v * 4);
        else for (let i = 0; i < n; i++) W[(v + i) * 4] = 255;
        for (let i = 0; i < n; i++) {
          K[(v + i) * 4] = m.lab ? m.lab[i] : m.num;
          K[(v + i) * 4 + 1] = m.genre || 0;
        }
        for (const i of m.I) I.push(v + i);
        v += n;
      }
      const vao = g.createVertexArray(),
        B = [];
      g.bindVertexArray(vao);
      [
        [P, 3, g.FLOAT, 0],
        [N, 3, g.FLOAT, 0],
        [R, 3, g.FLOAT, 0],
        [O, 4, g.UNSIGNED_BYTE, 0],
        [W, 4, g.UNSIGNED_BYTE, 1],
        [K, 2, g.UNSIGNED_BYTE, 0, 4]
      ].forEach(([a, n, t, norme, pas], i) => {
        const b = g.createBuffer();
        B.push(b);
        g.bindBuffer(g.ARRAY_BUFFER, b);
        g.bufferData(g.ARRAY_BUFFER, a, dyn ? g.DYNAMIC_DRAW : g.STATIC_DRAW);
        g.enableVertexAttribArray(i);
        g.vertexAttribPointer(i, n, t, !!norme, pas || 0, 0);
      });
      const e = g.createBuffer();
      B.push(e);
      g.bindBuffer(g.ELEMENT_ARRAY_BUFFER, e);
      g.bufferData(g.ELEMENT_ARRAY_BUFFER, new Uint32Array(I), g.STATIC_DRAW);
      g.bindVertexArray(null);
      return {
        vao,
        B,
        n: I.length,
        liberer() {
          g.deleteVertexArray(vao);
          B.forEach((b) => {
            g.deleteBuffer(b);
          });
        }
      };
    }
    const corps = {},
      scenes = new Map(),
      attente = {};
    const COTES = 10,
      TOURS = 16;
    function preparerCorps(J) {
      const L = [];
      for (const n in J.peaux) {
        const m = J.peaux[n],
          b = new Int8Array(octets(m.N));
        L.push({
          P: reels(m.P, J.echelle),
          R: reels(m.R, J.echelle),
          N: Float32Array.from(b, (v) => v / 127),
          I: new Uint16Array(octets(m.I)),
          O: new Uint8Array(octets(m.B)),
          W: new Uint8Array(octets(m.W)),
          lab: new Uint8Array(octets(m.lab)),
          genre: n === 'maillot' ? 1 : n === 'chauss' ? 2 : 0
        });
      }
      const n = J.os.length,
        C = {
          m: maillage(L),
          n,
          par: J.par,
          H: J.H,
          pose: new Float32Array(n * 8),
          D: Array.from({ length: n }, () => [0, 0, 0, 1]),
          h: Array.from({ length: n }, () => [0, 0, 0]),
          tete: J.os.indexOf('head')
        };
      const I = [];
      for (let k = 0; k < TOURS - 1; k++)
        for (let i = 0; i < COTES; i++) {
          const a = k * COTES + i,
            b = k * COTES + ((i + 1) % COTES);
          I.push(a, b, b + COTES, a, b + COTES, a + COTES);
        }
      const z = new Float32Array(TOURS * COTES * 3);
      C.queue = maillage([{ P: z, N: z, I, os: C.tete, num: 3 }], true);
      return C;
    }
    const versM = (m, p) => [
      m[0] * p[0] + m[1] * p[1] + m[2] * p[2] + m[3],
      m[4] * p[0] + m[5] * p[1] + m[6] * p[2] + m[7],
      m[8] * p[0] + m[9] * p[1] + m[10] * p[2] + m[11]
    ];
    function preparerScene(J) {
      const L = [],
        S = { J, regles: {}, cables: {}, n: J.n, nt: J.trajets.length + 1 };
      const [mx, my, cy] = J.sol,
        s = sol([mx, my]);
      for (let i = 0; i < s[0].length; i += 3) {
        s[0][i + 1] += cy;
        s[0][i + 2] -= 0.03;
      }
      L.push({ P: s[0], N: s[1], I: s[2], os: 0, num: SOL });
      J.pieces.forEach(([mat, f, M, tr], k) => {
        const num = MATERIEL + k;
        let P, N, I;
        if (f[0] === 'b') [P, N, I] = pave(f);
        else if (f[0] === 'c') [P, N, I] = cylindre(f);
        else {
          P = reels(f[2], f[1]);
          N = Float32Array.from(new Int8Array(octets(f[3])), (v) => v / 127);
          I = new Uint16Array(octets(f[4]));
        }
        if (tr < 0 || !J.trajets[tr][0]) {
          /* position de départ appliquée une fois pour toutes ; normales par la matrice des cofacteurs */
          const a = M.slice(0, 3),
            b = M.slice(4, 7),
            c = M.slice(8, 11),
            x = (u, v) => [
              u[1] * v[2] - u[2] * v[1],
              u[2] * v[0] - u[0] * v[2],
              u[0] * v[1] - u[1] * v[0]
            ],
            A = x(b, c),
            B = x(c, a),
            C = x(a, b),
            P2 = [],
            N2 = [];
          for (let i = 0; i < P.length; i += 3) {
            P2.push(...versM(M, [P[i], P[i + 1], P[i + 2]]));
            const n = [N[i], N[i + 1], N[i + 2]],
              q = [A, B, C].map((r) => r[0] * n[0] + r[1] * n[1] + r[2] * n[2]),
              l = Math.hypot(...q) || 1;
            N2.push(q[0] / l, q[1] / l, q[2] / l);
          }
          P = P2;
          N = N2;
        }
        L.push({ P, N, I, os: tr + 1, num });
        if (mat === 'cable') S.cables[num] = 1;
        const rouge = mat === 'rouge' || mat === 'vert',
          noir = mat === 'noir',
          t = J.tons ? J.tons[k] : null;
        S.regles[num] = {
          base: BASE[rouge ? 'rouge' : noir ? 'fonte' : 'gris'],
          fixe: rouge ? 2 : t == null ? undefined : t,
          s: SEUILS[mat] || SEUILS.cadre
        };
      });
      S.m = maillage(L);
      S.t = J.trajets.map(([, e, b]) => reels(b, e));
      S.piste = new Float32Array(S.nt * 12);
      S.piste.set([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0]);
      S.qf = reels(J.qf, 1);
      S.qm = reels(J.qm, 1);
      S.p = reels(J.p, 4);
      S.fixes = [];
      if (J.queue) S.queue = reels(J.queue, 2);
      return S;
    }
    const cle = (exo, sexe) => exo + '_' + sexe;
    function charger(exo, sexe) {
      const k = cle(exo, sexe),
        une = (n, f) => {
          if (!attente[n])
            attente[n] = lire(n)
              .then(f)
              .catch((e) => {
                delete attente[n];
                throw e;
              });
          return attente[n];
        };
      return Promise.all([
        une('corps_' + sexe, (J) => {
          corps[sexe] = preparerCorps(J);
        }),
        scenes.has(k)
          ? 0
          : une(k, (J) => {
              delete attente[k];
              const S = preparerScene(J);
              scenes.set(k, S);
              if (scenes.size > 8) {
                const [v, s] = scenes.entries().next().value;
                s.m.liberer();
                scenes.delete(v);
              }
            })
      ]).then(() => true);
    }
    const qmul = (a, b) => [
      a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1],
      a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0],
      a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3],
      a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]
    ];
    const tourner = (q, v) => {
      const [x, y, z, w] = q,
        a = y * v[2] - z * v[1] + w * v[0],
        b = z * v[0] - x * v[2] + w * v[1],
        c = x * v[1] - y * v[0] + w * v[2];
      return [
        v[0] + 2 * (y * c - z * b),
        v[1] + 2 * (z * a - x * c),
        v[2] + 2 * (x * b - y * a)
      ];
    };
    function poser(S, C, x) {
      const J = S.J,
        n = S.n;
      let i, j, f;
      if (J.boucle) {
        x = ((x % n) + n) % n;
        i = Math.floor(x);
        j = (i + 1) % n;
        f = x - i;
      } else {
        x = Math.min(Math.max(x, 0), n - 1);
        i = Math.min(n - 2, Math.floor(x));
        j = i + 1;
        f = x - i;
      }
      const nm = J.mob.length,
        np = J.pos.length;
      let a = 0,
        b = 0,
        c = 0;
      for (let k = 0; k < C.n; k++) {
        let q;
        if (J.mob[a] === k) {
          const u = (i * nm + a) * 4,
            v = (j * nm + a) * 4;
          a++;
          let s = 0;
          for (let e = 0; e < 4; e++) s += S.qm[u + e] * S.qm[v + e];
          s = s < 0 ? -1 : 1;
          q = [0, 1, 2, 3].map(
            (e) => S.qm[u + e] * (1 - f) + s * S.qm[v + e] * f
          );
        } else {
          q = [0, 1, 2, 3].map((e) => S.qf[b * 4 + e]);
          b++;
        }
        const l = Math.hypot(...q);
        q = q.map((v) => v / l);
        const p = C.par[k],
          D = p < 0 ? q : qmul(C.D[p], q);
        C.D[k] = D;
        const H = C.H[k];
        let h;
        if (J.pos[c] === k) {
          const u = (i * np + c) * 3,
            v = (j * np + c) * 3;
          c++;
          h = [0, 1, 2].map((e) => S.p[u + e] * (1 - f) + S.p[v + e] * f);
        } else {
          const r = tourner(C.D[p], [
              H[0] - C.H[p][0],
              H[1] - C.H[p][1],
              H[2] - C.H[p][2]
            ]),
            o = C.h[p];
          h = [r[0] + o[0], r[1] + o[1], r[2] + o[2]];
        }
        C.h[k] = h;
        const r = tourner(D, H),
          t = [h[0] - r[0], h[1] - r[1], h[2] - r[2]],
          [X, Y, Z, W] = D,
          o = k * 8,
          P = C.pose;
        P[o] = X;
        P[o + 1] = Y;
        P[o + 2] = Z;
        P[o + 3] = W;
        P[o + 4] = 0.5 * (t[0] * W + t[1] * Z - t[2] * Y);
        P[o + 5] = 0.5 * (-t[0] * Z + t[1] * W + t[2] * X);
        P[o + 6] = 0.5 * (t[0] * Y - t[1] * X + t[2] * W);
        P[o + 7] = -0.5 * (t[0] * X + t[1] * Y + t[2] * Z);
      }
      S.t.forEach((t, k) => {
        for (let e = 0; e < 12; e++)
          S.piste[(k + 1) * 12 + e] =
            t[i * 12 + e] * (1 - f) + t[j * 12 + e] * f;
      });
      /* pièces qui repartent au début (barreaux, marches) : elles continuent sur leur lancée jusqu'à l'image suivante, sans revenir en arrière à l'écran ; troisième nombre à 1 : grande rotation, la pièce passe d'un coup à l'image la plus proche */
      for (const [k, im, net] of J.sauts || [])
        if (im === i) {
          const t = S.t[k];
          if (net) {
            for (let e = 0; e < 12; e++)
              S.piste[(k + 1) * 12 + e] = t[(f < 0.5 ? i : j) * 12 + e];
            continue;
          } /* vitesse prise sur le pas d'avant, ou sur le pas d'après si celui d'avant est lui-même un retour */
          const av = J.boucle ? (i + n - 1) % n : Math.max(0, i - 1),
            casse = J.sauts.some(([a, b]) => a === k && b === av),
            u = casse ? j : av,
            w = casse ? (J.boucle ? (j + 1) % n : Math.min(n - 1, j + 1)) : i;
          for (let e = 0; e < 12; e++)
            S.piste[(k + 1) * 12 + e] =
              t[i * 12 + e] + (t[w * 12 + e] - t[u * 12 + e]) * f;
        }
      if (S.queue) meche(S, C, i, j, f);
      S.creux = new Float32Array([-1, 0, 0, -1, 0, 0]);
      (J.creux || []).slice(0, 2).forEach(([k, y, v], e) => {
        S.creux.set([k, y, v[i] * (1 - f) + v[j] * f], e * 3);
      });
    }
    /* queue de cheval : 13 points posés à l'avance, tube reconstruit autour */
    const RAYON = [
        [0, 0.013],
        [0.07, 0.0165],
        [0.22, 0.0235],
        [0.45, 0.0245],
        [0.75, 0.0185],
        [0.93, 0.0095],
        [1, 0.002]
      ],
      rayon = (q) => {
        for (let i = 1; i < RAYON.length; i++)
          if (q <= RAYON[i][0]) {
            const [a, u] = RAYON[i - 1],
              [b, v] = RAYON[i];
            return u + ((v - u) * (q - a)) / (b - a);
          }
        return 0.002;
      };
    function meche(S, C, i, j, f) {
      const n = 13,
        pt = (k) =>
          [0, 1, 2].map(
            (e) =>
              S.queue[(i * n + k) * 3 + e] * (1 - f) +
              S.queue[(j * n + k) * 3 + e] * f
          ),
        A = Array.from({ length: n }, (_, k) => pt(k)),
        Ce = [],
        P = new Float32Array(TOURS * COTES * 3),
        N = new Float32Array(P.length);
      for (let k = 0; k < TOURS; k++) {
        const u = (k / (TOURS - 1)) * (n - 1),
          q = Math.min(n - 2, Math.floor(u)),
          r = u - q;
        Ce.push([0, 1, 2].map((e) => A[q][e] * (1 - r) + A[q + 1][e] * r));
      }
      let x = [1, 0, 0];
      for (let k = 0; k < TOURS; k++) {
        const a = Ce[Math.max(0, k - 1)],
          b = Ce[Math.min(TOURS - 1, k + 1)];
        let t = [b[0] - a[0], b[1] - a[1], b[2] - a[2]],
          l = Math.hypot(...t) || 1;
        t = t.map((v) => v / l);
        const d = x[0] * t[0] + x[1] * t[1] + x[2] * t[2];
        x = x.map((v, e) => v - t[e] * d);
        l = Math.hypot(...x) || 1;
        x = x.map((v) => v / l);
        const y = [
            t[1] * x[2] - t[2] * x[1],
            t[2] * x[0] - t[0] * x[2],
            t[0] * x[1] - t[1] * x[0]
          ],
          r = rayon(k / (TOURS - 1));
        for (let c = 0; c < COTES; c++) {
          const h = (2 * Math.PI * c) / COTES,
            u = Math.cos(h),
            v = Math.sin(h),
            o = (k * COTES + c) * 3;
          for (let e = 0; e < 3; e++) {
            N[o + e] = u * x[e] + v * y[e];
            P[o + e] = Ce[k][e] + r * (u * 1.06 * x[e] + v * 0.9 * y[e]);
          }
        }
      }
      g.bindBuffer(g.ARRAY_BUFFER, C.queue.B[0]);
      g.bufferSubData(g.ARRAY_BUFFER, 0, P);
      g.bindBuffer(g.ARRAY_BUFFER, C.queue.B[1]);
      g.bufferSubData(g.ARRAY_BUFFER, 0, N);
    }
    const tPiste = texture(1, 1, g.RGBA32F, g.RGBA, g.FLOAT),
      N2 = T * T,
      a = new Uint8Array(N2 * 4),
      b = new Uint8Array(N2 * 4),
      I = new Uint8Array(N2),
      F = new Uint8Array(N2),
      E = new Float32Array(N2),
      D = new Float32Array(N2),
      Q = new Uint8Array(N2),
      vu = new Uint8Array(N2),
      bord = new Uint8Array(N2),
      im = new ImageData(T, T);
    function passe(pr, S, C) {
      g.activeTexture(g.TEXTURE0);
      g.uniform1i(pr.u.pose, 0);
      g.uniform1i(pr.u.corps, 0);
      g.bindTexture(g.TEXTURE_2D, tPiste);
      g.bindVertexArray(S.m.vao);
      g.drawElements(g.TRIANGLES, S.m.n, g.UNSIGNED_INT, 0);
      g.uniform1i(pr.u.corps, 1);
      g.uniform3fv(pr.u['creux[0]'], S.creux);
      g.bindTexture(g.TEXTURE_2D, tPose);
      g.bindVertexArray(C.m.vao);
      g.drawElements(g.TRIANGLES, C.m.n, g.UNSIGNED_INT, 0);
      if (S.queue) {
        g.bindVertexArray(C.queue.vao);
        g.drawElements(g.TRIANGLES, C.queue.n, g.UNSIGNED_INT, 0);
      }
      g.bindVertexArray(null);
    }
    function dessiner(ctx, exo, sexe, x, tour = 0, haut = Math.PI / 6) {
      const S = scenes.get(cle(exo, sexe)),
        C = corps[sexe];
      if (!vivant || !S || !C) return false;
      poser(S, C, x);
      g.activeTexture(g.TEXTURE0);
      g.bindTexture(g.TEXTURE_2D, tPose);
      g.texImage2D(
        g.TEXTURE_2D,
        0,
        g.RGBA32F,
        2,
        C.n,
        0,
        g.RGBA,
        g.FLOAT,
        C.pose
      );
      g.bindTexture(g.TEXTURE_2D, tPiste);
      g.texImage2D(
        g.TEXTURE_2D,
        0,
        g.RGBA32F,
        3,
        S.nt,
        0,
        g.RGBA,
        g.FLOAT,
        S.piste
      );
      const J = S.J,
        az = (J.az * Math.PI) / 180 + tour,
        ce = Math.cos(haut),
        d = [Math.sin(az) * ce, -Math.cos(az) * ce, Math.sin(haut)],
        P = [0, J.sol[2], 0],
        lum = (inc, t) => {
          inc *= Math.PI / 180;
          t = (t * Math.PI) / 180 + az - Math.PI / 4;
          return [
            Math.sin(inc) * Math.sin(t),
            -Math.sin(inc) * Math.cos(t),
            Math.cos(inc)
          ];
        },
        l1 = lum(48, -28),
        l2 = lum(60, 150);
      const vue = vueDe(
          P,
          d,
          (J.ortho / 2) *
            (1 +
              (J.recul || 0.3) *
                Math.min(
                  1,
                  Math.max(
                    Math.abs(Math.sin(tour / 2)) * 2.6,
                    Math.abs(haut - Math.PI / 6) * 1.5
                  )
                )),
          (J.centre[0] * (1 + Math.cos(tour))) / 2,
          (J.centre[1] * ce) / Math.cos(Math.PI / 6)
        ),
        vO = vueDe(P, l1, 2.2, 0, 0.5),
        vO2 = vueDe(P, l2, 2.2, 0, 0.5);
      g.bindFramebuffer(g.FRAMEBUFFER, cOmbre);
      g.viewport(0, 0, 512, 512);
      g.activeTexture(g.TEXTURE1);
      g.bindTexture(g.TEXTURE_2D, null);
      g.clear(g.DEPTH_BUFFER_BIT);
      g.useProgram(ombrage.p);
      g.uniformMatrix4fv(ombrage.u.vue, false, vO);
      passe(ombrage, S, C);
      g.viewport(512, 0, 512, 512);
      g.uniformMatrix4fv(ombrage.u.vue, false, vO2);
      passe(ombrage, S, C);
      g.bindFramebuffer(g.FRAMEBUFFER, cible);
      g.viewport(0, 0, T, T);
      g.clearColor(0, 0, 0, 0);
      g.clear(g.COLOR_BUFFER_BIT | g.DEPTH_BUFFER_BIT);
      g.useProgram(dessin.p);
      const u = dessin.u;
      g.activeTexture(g.TEXTURE1);
      g.bindTexture(g.TEXTURE_2D, tOmbre);
      g.uniform1i(u.ombre, 1);
      g.uniformMatrix4fv(u.vue, false, vue);
      g.uniformMatrix4fv(u.vueOmbre, false, vO);
      g.uniformMatrix4fv(u.vueOmbre2, false, vO2);
      g.uniform3fv(u.cle, l1);
      g.uniform3fv(u.contre, l2);
      g.uniform3fv(u.oeil, d);
      g.uniform1i(u.femme, sexe === 'f' ? 1 : 0);
      passe(dessin, S, C);
      g.readBuffer(g.COLOR_ATTACHMENT0);
      g.readPixels(0, 0, T, T, g.RGBA, g.UNSIGNED_BYTE, a);
      g.readBuffer(g.COLOR_ATTACHMENT1);
      g.readPixels(0, 0, T, T, g.RGBA, g.UNSIGNED_BYTE, b);
      if (g.isContextLost()) {
        vivant = false;
        return false;
      }
      composer(S);
      ctx.putImageData(im, 0, 0);
      return true;
    }
    function composer(S) {
      const t = T,
        cab = S.cables;
      for (let y = 0; y < t; y++)
        for (let x = 0; x < t; x++) {
          const p = y * t + x,
            q = ((t - 1 - y) * t + x) * 4;
          F[p] = b[q];
          I[p] = F[p] ? a[q] : 0;
          E[p] = a[q + 1] / 127.5;
          D[p] = F[p] ? ((a[q + 2] + a[q + 3] / 255) / 255) * 8 : 99;
        }
      for (let p = 0; p < N2; p++) {
        if (!F[p]) {
          Q[p] = 0;
          continue;
        }
        const z = F[p] === 6 ? S.regles[I[p]] : FAM[F[p]];
        if (z.fixe !== undefined) {
          Q[p] = z.base + z.fixe;
          continue;
        }
        let k = 0;
        while (k < z.s.length && E[p] >= z.s[k]) k++;
        Q[p] = z.base + k;
      }
      miettes();
      /* contours : le pixel situé derrière devient noir */
      bord.fill(0);
      const hum = (k) => k >= 1 && k < MATERIEL && k !== SOL;
      for (let y = 0; y < t; y++)
        for (let x = 0; x < t; x++) {
          const p = y * t + x,
            c = cab[I[p]],
            i = c ? 0 : I[p],
            d = c ? 99 : D[p];
          for (let v = 0; v < 4; v++) {
            const Y = y + (v === 1) - (v === 3),
              X = x + (v === 0) - (v === 2);
            if (Y < 0 || X < 0 || Y >= t || X >= t) continue;
            const u = Y * t + X,
              j = I[u];
            if (!j || cab[j]) continue;
            const pas = d - D[u];
            if (j !== i) {
              if (
                i === 0 ||
                (i === SOL && pas > 0) ||
                ((hum(i) || hum(j)) && pas > 0.022 && !(i <= 2 && j <= 2)) ||
                (i >= MATERIEL && j >= MATERIEL && pas > 0.05) ||
                (((i === 5 && j === 6) || (i === 6 && j === 5)) && pas > 0)
              )
                bord[p] = 1;
            } else if (i !== SOL && pas > 0.055) bord[p] = 1;
          }
        }
      vu.fill(0);
      for (let p = 0; p < N2; p++)
        if (bord[p] && !vu[p]) {
          const L = [p];
          vu[p] = 1;
          for (let k = 0; k < L.length; k++)
            autour(L[k], (u) => {
              if (bord[u] && !vu[u]) {
                vu[u] = 1;
                L.push(u);
              }
            });
          if (L.length < 5) for (const u of L) bord[u] = 0;
        }
      const o = im.data;
      for (let p = 0; p < N2; p++) {
        const q = p * 4;
        if (bord[p] || F[p]) {
          const c = bord[p] ? NOIR : cab[I[p]] ? FIL : PAL[Q[p]];
          o[q] = c[0];
          o[q + 1] = c[1];
          o[q + 2] = c[2];
          o[q + 3] = 255;
        } else o[q] = o[q + 1] = o[q + 2] = o[q + 3] = 0;
      }
    }
    const autour = (p, f) => {
      const y0 = (p / T) | 0,
        x0 = p % T;
      for (let y = Math.max(0, y0 - 1); y < Math.min(T, y0 + 2); y++)
        for (let x = Math.max(0, x0 - 1); x < Math.min(T, x0 + 2); x++)
          f(y * T + x);
    };
    /* points isolés d'un autre ton sur le sol et le matériel : repris au ton voisin */
    function miettes() {
      for (let p = 0; p < N2; p++)
        vu[p] = I[p] !== SOL && I[p] < MATERIEL ? 1 : 0;
      for (let p = 0; p < N2; p++)
        if (!vu[p]) {
          const L = [p],
            i = I[p],
            q = Q[p],
            B = new Map();
          vu[p] = 1;
          for (let k = 0; k < L.length; k++)
            autour(L[k], (u) => {
              if (I[u] !== i) return;
              if (Q[u] === q) {
                if (!vu[u]) {
                  vu[u] = 1;
                  L.push(u);
                }
              } else B.set(Q[u], (B.get(Q[u]) || 0) + 1);
            });
          if (L.length < 5 && B.size) {
            let m = 0,
              c = q;
            for (const [k, v] of B)
              if (v > m) {
                m = v;
                c = k;
              }
            for (const u of L) Q[u] = c;
          }
        }
    }
    const info = (exo, sexe) => {
      const S = scenes.get(cle(exo, sexe));
      return S
        ? {
            images: S.n,
            boucle: !!S.J.boucle,
            duree: S.J.duree,
            tire: !!S.J.tire,
            nom: S.J.nom
          }
        : null;
    };
    return {
      charger,
      dessiner,
      info,
      pret: (exo, sexe) =>
        vivant && scenes.has(cle(exo, sexe)) && !!corps[sexe],
      get vivant() {
        return vivant;
      },
      essai: { I, F, E, bord, scenes }
    };
  }
  return { creer, TAILLE: T };
})();
if (typeof module !== 'undefined') module.exports = Perso3D;
