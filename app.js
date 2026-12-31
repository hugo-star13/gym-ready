'use strict';
/* Même app que la version Android ; ce qui dépend du téléphone est dans iphone.js, les programmes dans programmes.js et editeur.js. */
const VERSION = '0.1.9',
  CLE = 'gym-ready';
/* enregistrement illisible : l'app repart de zéro, mais le texte d'origine est mis de côté et proposé à la personne */
let abime = '';
function charger() {
  let t = null;
  try {
    t = localStorage.getItem(CLE);
  } catch {}
  try {
    return JSON.parse(t) || {};
  } catch {
    abime = t;
    try {
      localStorage.setItem(CLE + '-abime', t);
    } catch {}
    return {};
  }
}
/* pendant la saisie on attend la fin de la frappe : chaque écriture réécrit tout l'historique */
let attente = 0;
const garderBientot = () => {
  clearTimeout(attente);
  attente = setTimeout(garder, 400);
};
function garder() {
  clearTimeout(attente);
  attente = 0;
  noterProg();
  const t = JSON.stringify(S);
  try {
    localStorage.setItem(CLE, t);
    plein = false;
  } catch {
    if (!plein) {
      plein = true;
      ouvrir({
        t: L`Enregistrement impossible`,
        p: L`Le téléphone refuse d’enregistrer. Ne ferme pas l’app, et exporte ton historique depuis les paramètres.`,
        ok: L`Compris`,
        no: L`Fermer`
      });
    }
  }
}
let plein = false;

const S0 = charger();
const S = {
  hist: ranger(S0.hist || []),
  reg: Object.assign({}, REGLAGES, S0.reg),
  alts: S0.alts || {},
  w: S0.w || null,
  exp: S0.exp || 0,
  exos: S0.exos || {},
  progs: S0.progs || [],
  prog: S0.prog || '',
  pose: S0.pose || 0,
  averti: S0.averti || 0,
  vu: S0.vu || '',
  mod: S0.mod || 0,
  plus: S0.plus || 0,
  imp: S0.imp || {},
  ou: S0.ou || 0
};
installerExos();
retires();
migrer(S.hist, EX);
installerProgrammes(S.progs, S.prog);
reglerProfondeur();
/* un exercice absent de cette version garde sa place et son historique, sans image ni technique */
function retires() {
  const w = S.w && S.w.def ? S.w : null,
    l = [
      ...S.hist.flatMap((h) => h.ex.map((e) => e.id)),
      ...S.progs.flatMap((p) =>
        p.seances.flatMap((z) => z.places.flatMap((q) => [q.id, q.ss]))
      ),
      ...(w
        ? [
            ...w.def.slots.flatMap((q) => [...q.alt, q.ss]),
            ...w.slots.map((q) => q.alt)
          ]
        : [])
    ];
  for (const id of l)
    if (id && !EX[id]) {
      EX[id] = {
        n: L`Exercice retiré`,
        c: 'machine',
        m: '',
        alt: [],
        f: [],
        v1: 3,
        retire: 1
      };
      TRAVAIL[id] = { p: [], s: [] };
    }
}
/* fin de la dernière série : max = nombre de reprises, garde = même charge, avec = exercice enchaîné */
const FINS = Object.assign(
  {
    drop: {
      titre: (n) => L`Dégressive, baisse ${n}`,
      msg: L`Baisse la charge et repars sans repos, jusqu’à l’échec.`,
      valider: L`Valider la baisse`,
      max: 2
    }
  },
  PROGRAMME.fins
);
const DEPART =
  'acc'; /* écran à l'ouverture ; « home » est l'écran des séances */
let V = { p: DEPART },
  M = null,
  FX = null; /* vue, fenêtre, exercice choisi dans l'historique */

/* ---------- Outils ---------- */
const $ = (q) => document.querySelector(q);
const sea = (id) =>
  S.w && S.w.def && S.w.sid === id
    ? S.w.def
    : SEANCES.find((s) => s.id === id) || TOUTES.find((s) => s.id === id);
/* une séance de l'historique peut venir d'un programme changé ou supprimé depuis */
const nomH = (h) => (sea(h.sid) || {}).n || h.n || L`Séance importée`,
  LIBRE = {
    k: '',
    alt: [],
    s: [
      [8, 12],
      [8, 12],
      [8, 12]
    ],
    r: 90,
    mode: 'class'
  };
const slotDe = (k) => {
  for (const s of [...(S.w && S.w.def ? [S.w.def] : []), ...TOUTES])
    for (const z of s.slots) if (z.k === k) return z;
};
const jourC = (t) =>
  new Date(t).toLocaleDateString(LOCALE, { day: 'numeric', month: 'short' });
const jourL = (t) =>
  new Date(t).toLocaleDateString(LOCALE, {
    weekday: 'long',
    day: 'numeric',
    month: 'long'
  });
const maj = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const mmss = (s) => {
  s = Math.max(0, Math.ceil(s));
  return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
};
const duree = (s) => {
  const m = Math.max(1, Math.round(s / 60));
  return m < 60
    ? m + ' min'
    : Math.floor(m / 60) + ' h ' + String(m % 60).padStart(2, '0');
};
const texteRepos = (r) =>
  r < 60
    ? r + '\u00a0s'
    : Math.floor(r / 60) + '\u00a0min' + (r % 60 ? '\u00a0' + (r % 60) : '');
const SANS =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='-17 -20 60 60' fill='none' stroke='%23808080' stroke-width='2.4' stroke-linecap='round'%3E%3Cpath d='M1.500 10h23M6 4v12M20 4v12M9.500 1.500v17M16.500 1.500v17'/%3E%3C/svg%3E";
/* le prénom des paramètres, nettoyé à la saisie et à la restauration ; sans lui, le titre de l'écran reste */
const enTete = (sinon) =>
  S.reg.nom
    ? `<h1 class="salut">${L`Bonjour ${S.reg.nom}`}</h1>`
    : `<h1>${sinon}</h1>`;
const img = (id) =>
  !EX[id].a && !EX[id].fixe ? SANS : `img/${id}_${S.reg.sexe}.webp`;
/* animation : la 3D dans le canvas ; dessous, pour le chargement et les téléphones sans 3D, la planche (14 ou 28 images carrées, 5 par ligne), l'image fixe, ou le symbole */
function anim(id, cl = '', vue = '') {
  if (vue && EX[vue] && !EX[vue].retire) return anim(vue, cl);
  const e = EX[id],
    rien = `<img src="${SANS}" alt="">`;
  if (!e.a && !e.d3) return `<div class="an vide ${cl}">${rien}</div>`;
  const fond = e.a
    ? `background-image:url(anim/${id}_${S.reg.sexe}.webp)${e.i ? `;background-size:500% ${Math.ceil(e.i / 5) * 100}%` : ''}`
    : e.fixe
      ? `background-image:url(${img(id)});background-size:100% 100%`
      : '';
  return `<div class="an ${fond ? '' : 'vide '}${cl}" role="img" aria-label="${e.n}" data-x="${id}"${vue ? ` data-g="${vue}"` : ''} style="${fond}"><canvas class="d3" width="110" height="110"></canvas>${fond ? '' : rien}</div>`;
}
/* nombre d'images de la planche : 14, ou 28 pour les gestes les plus vifs */
const nbIm = (id) => EX[id].i || 14,
  calme =
    window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;
/* image à montrer au temps t : effort vif, retour contrôlé, courte tenue aux deux bouts */
function cadre(id, t) {
  const tour = (EX[id].b || 0) * 1000;
  if (tour)
    return Math.floor(
      ((t % tour) / tour) * nbIm(id)
    ); /* marche, corde : toujours vers l'avant */
  const n = nbIm(id) - 1,
    k = 13 / n,
    a = k * (TIRE.has(id) ? 62 : 92),
    b = k * (TIRE.has(id) ? 92 : 62),
    h0 = 480,
    h1 = 320;
  t %= h0 + n * a + h1 + n * b;
  if (t < h0) return 0;
  t -= h0;
  if (t < n * a) return 1 + Math.floor(t / a);
  t -= n * a;
  if (t < h1) return n;
  return Math.max(0, n - 1 - Math.floor((t - h1) / b));
}
/* même rythme en continu, pour la 3D : position de 0 à la dernière image */
function place3D(id, t) {
  const tour = (EX[id].b || 0) * 1000;
  if (tour) return ((t % tour) / tour) * nbIm(id);
  const n = nbIm(id) - 1,
    a = 13 * (TIRE.has(id) ? 62 : 92),
    b = 13 * (TIRE.has(id) ? 92 : 62),
    h0 = 480,
    h1 = 320;
  t %= h0 + a + h1 + b;
  if (t < h0) return 0;
  t -= h0;
  if (t < a) return (t / a) * n;
  t -= a;
  return t < h1 ? n : n * (1 - (t - h1) / b);
}
let AN = []; /* animations à l'écran */
/* personnage du streak : immobile, barre en haut, si le téléphone demande moins d'animations */
let PS = [];
const FEUILLES = {};
function bouger(c) {
  const k = `anim/${c.dataset.mv}_${S.reg.sexe}.webp`;
  let i = FEUILLES[k];
  if (!i) {
    i = FEUILLES[k] = new Image();
    i.onload = () => PS.forEach(bouger);
    i.src = k;
  }
  const direct = (x) =>
    Direct.dessiner(
      c,
      c.dataset.mv,
      S.reg.sexe,
      x,
      14
    ); /* 3D si possible, sinon la planche d'images */
  if (i.complete && i.naturalWidth)
    dessinerStreak(
      c,
      i,
      c.dataset.mv,
      +c.dataset.n,
      calme ? 0 : performance.now() / 1000,
      direct
    );
}
const animer = () => {
  AN = [...document.querySelectorAll('.an[data-x]')];
  PS = [...document.querySelectorAll('.perso-s')];
  if (calme) PS.forEach(bouger);
  caler();
  defiler();
};
/* images en pixels de 110 × 110 : agrandies d'un nombre entier de points de l'écran, sinon les pixels sont inégaux. La marge intérieure absorbe le reste */
const COTE = 110,
  entierPx = (n, arr = (x) => Math.floor(x + 0.01)) =>
    (Math.max(1, arr((n * devicePixelRatio) / COTE)) * COTE) / devicePixelRatio;
/* écran trop court pour la liste : seul le nom montré reste, pour que « Commencer » reste visible */
function tenir() {
  const o = document.querySelector('#app .pro1 .df-l'),
    b = o && document.querySelector('#app .pro1 .gros'),
    n = b && document.querySelector('#app .acc nav');
  if (!n) return;
  o.classList.remove('serre');
  if (b.getBoundingClientRect().bottom + scrollY > innerHeight - n.offsetHeight)
    o.classList.add('serre');
}
function caler() {
  tenir();
  document.documentElement.style.setProperty(
    '--v',
    entierPx(76) + 'px'
  ); /* vignettes des listes */
  document.documentElement.style.setProperty(
    '--w',
    entierPx(88, Math.round) + 'px'
  );
  for (const i of document.querySelectorAll('.sema img')) {
    if (i.complete && i.naturalWidth)
      i.style.width =
        (i.naturalWidth * Math.max(1, Math.round(devicePixelRatio))) /
          devicePixelRatio +
        'px';
    else i.onload = caler;
  }
  for (const c of PS)
    c.style.width = c.style.height =
      entierPx(
        Math.min(c.parentNode.clientWidth, c.parentNode.clientHeight, 330)
      ) + 'px';
  const l = [
    ...document.querySelectorAll(
      '.an[data-x],.tuile:not(.ecrite) img,.perso img,.rienh img'
    )
  ];
  l.forEach((e) => {
    e.style.padding = '';
  });
  l.map((e) => {
    const s = getComputedStyle(e),
      n = (c) => parseFloat(s['padding' + c]),
      w = e.clientWidth - n('Left') - n('Right'),
      h = e.clientHeight - n('Top') - n('Bottom'),
      c = entierPx(Math.min(w, h)),
      x = (w - c) / 2,
      y = (h - c) / 2;
    return x >= 0 && y >= 0
      ? `${n('Top') + y}px ${n('Right') + x}px ${n('Bottom') + y}px ${n('Left') + x}px`
      : '';
  }).forEach((p, i) => {
    l[i].style.padding = p;
  });
}
window.addEventListener('resize', caler);
if (document.fonts && document.fonts.ready)
  document.fonts.ready.then(
    caler
  ); /* la police change la hauteur des textes, donc la place du personnage */
function defiler() {
  if (!calme) PS.forEach(bouger);
  AN.forEach((e) => {
    if (en3D(e)) return;
    const x = e.dataset.x,
      n = nbIm(x),
      i = !calme ? cadre(x, performance.now()) : EX[x].b ? n >> 1 : n - 1;
    if (e._i === i) return;
    e._i = i;
    e.style.backgroundPosition =
      (i % 5) * 25 +
      '% ' +
      (Math.floor(i / 5) * 100) / (Math.ceil(n / 5) - 1) +
      '%';
  });
}
function en3D(e) {
  const x = e.dataset.x,
    c = e.firstElementChild,
    n = nbIm(x),
    i = !calme ? place3D(x, performance.now()) : EX[x].b ? n >> 1 : n - 1;
  if (!c) return false;
  if (e._j === i && !Direct.tourne(c)) return true;
  const ok = Direct.dessiner(c, e.dataset.g || x, S.reg.sexe, i, n);
  if (ok) e._j = i;
  if (ok !== e.classList.contains('en3d')) {
    e.classList.toggle('en3d', ok);
    if (!ok) c.getContext('2d').clearRect(0, 0, 110, 110);
    e._i = null;
  }
  return ok;
}
setInterval(() => {
  if (!document.hidden) defiler();
}, 31);
const ico = {
  ok: '<svg class="i26" viewBox="0 0 26 26" aria-hidden="true"><circle cx="13" cy="13" r="13" fill="var(--texte)"/><path d="M7.5 13.500l4 4 7.500-8.500" fill="none" stroke="var(--fond)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  up: (n) =>
    `<svg style="width:${n}px;height:${n}px;flex:none" viewBox="0 0 22 22" aria-hidden="true"><circle cx="11" cy="11" r="11" fill="var(--ca)"/><path d="M11 16V6.500M6.500 10.500L11 6l4.500 4.500" fill="none" stroke="var(--fond)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  ret: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 4l-8 8 8 8"/></svg>',
  sui: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 4l8 8-8 8"/></svg>'
};
const zero = (c) =>
  !c || c === 'lest' || c === 'aide'; /* 0 kg autorisé, ou rien à charger */
/* la charge en toutes lettres ; vide quand il n'y a rien à charger. Élastique : son niveau ; hauteur : en centimètres */
const kgTxt = (c, kg) =>
  !c
    ? ''
    : c === 'elastique'
      ? niveauTxt(kg)
        ? L`Élastique ${niveauTxt(kg).toLowerCase()}`
        : ''
      : c === 'hauteur'
        ? kg
          ? fmtKg(kg) + ' cm'
          : ''
        : c === 'disques_cote'
          ? L`${fmtKg(kg)} kg par côté`
          : c === 'lest'
            ? kg
              ? '+' + fmtKg(kg) + ' kg'
              : L`Sans lest`
            : c === 'aide'
              ? kg
                ? L`${fmtKg(kg)} kg d’aide`
                : L`Sans aide`
              : fmtKg(kg) + ' kg';
const kgCourt = (c, kg) =>
  !c
    ? ''
    : c === 'elastique'
      ? niveauTxt(kg)
      : c === 'hauteur'
        ? kg
          ? fmtKg(kg) + ' cm'
          : ''
        : (kg && c === 'lest' ? '+' : '') + fmtKg(kg);
const min1 = (s) => s.charAt(0).toLowerCase() + s.slice(1),
  deA = ([a, b]) => (a === b ? String(a) : L`${a} à ${b}`);
const liste = (c, l, f, j) =>
  (c === 'aide' ? L`aide` + ' ' : '') + l.map(f).join(j || ', ');
/* reps, ou secondes pour les exercices tenus */
const UN = (id) => (EX[id].d ? 's' : L`reps`);
/* ce que compte cet exercice à cette place */
const uPlace = (z, id) => uniteDe(EX[id], z && z.u);
/* ce qui a été fait, sans la charge : « 12 », « 40 s », « 2 000 m en 8 min 10 », « 30 min, 5,1 km, 5:53 /km » */
function corpsTxt(id, q, allure = true) {
  const e = EX[id],
    u = uSerie(e, q);
  let x = valTxt(id, e, u, q.reps);
  if (u === 'm' && q.sec) x = L`${x} en ${dureeTxt(q.sec)}`;
  else {
    if (q.m) x += ', ' + distTxt(q.m, enKm(e, id));
    if (q.sec) x += ', ' + dureeTxt(q.sec);
  }
  const a = allure && e.al && allureFaite(q, u);
  return a ? x + ', ' + allureTxt(a) : x;
}
/* « 80 kg × 8 », « 50 cm × 5 » ; court : sans « kg », pour les tableaux et les listes */
const faitTxt = (id, q, court, allure) => {
  const c = (court ? kgCourt : kgTxt)(EX[id].c, q.kg);
  return c
    ? c + '\u00a0×\u00a0' + corpsTxt(id, q, allure)
    : corpsTxt(id, q, allure);
};
const setTxt = (id, s) => faitTxt(id, s, true);
/* l'objectif d'une série : « 8 à 12 reps », « 10 à 12 min », « 24 kg » n'en fait pas partie ; avec l'allure visée pour la course */
function butTxt(z, id, i) {
  const e = EX[id],
    u = uPlace(z, id),
    [lo, hi] = plage(z, i);
  let x;
  if (u === 'reps') x = deA([lo, hi]) + ' ' + L`reps`;
  else {
    const a = valTxt(id, e, u, lo),
      b = valTxt(id, e, u, hi),
      m = a.split('\u00a0'),
      n = b.split('\u00a0');
    x =
      lo === hi
        ? a
        : L`${m.length === 2 && n.length === 2 && m[1] === n[1] ? m[0] : a} à ${b}`;
  }
  return z.al && e.al ? x + ' ' + L`à ${allureTxt(z.al)}` : x;
}
/* la consigne du mode de charge n'a pas de sens sans charge à faire monter ; une note écrite reste */
const noteDe = (z, id) =>
  !monte(EX[id], uPlace(z, id)) &&
  Object.values(MODES).some((m) => m[1] === z.note)
    ? ''
    : z.note || '';
/* « 3 × 8-12 reps », « 1 × 10 à 12 min », « 1 × 30 min à 6:00 /km » : l'objectif d'une place, en une ligne */
/* biome-ignore lint/correctness/noUnusedVariables: shared global used by editeur.js and import.js */
function resume(id, s, u, al) {
  if (u === 'reps') return plages(s) + ' ' + L`reps`;
  return (
    s.length +
    ' × ' +
    s
      .map((x) => butTxt({ s: [x], u, al }, id, 0))
      .filter((x, i, a) => a.indexOf(x) === i)
      .join(', ')
  );
}
/* de quel côté, et comment : seulement pour les exercices dont les côtés se règlent */
const JAMBES = [
    'quadris',
    'ischios',
    'adducteurs',
    'flechisseurs_hanche',
    'fessiers',
    'moyen_fessier',
    'mollets',
    'tibial'
  ],
  jambe = (id) => JAMBES.includes((EX[id].f || [])[0]);
const unCoteTxt = (id) =>
  jambe(id) ? L`Une jambe, puis l’autre` : L`Un bras, puis l’autre`;
const coteTxt = (z, id) =>
  !EX[id].ct
    ? ''
    : z.cote === 'alterne'
      ? L`En alternant à chaque rep`
      : z.cote === 'un_cote'
        ? unCoteTxt(id)
        : '';
const consigne = (z, id) =>
  [
    coteTxt(z, id),
    z.pb && uPlace(z, id) === 'reps' ? L`Pause de ${z.pb} s en bas` : ''
  ].filter(Boolean);
/* tout ce qu'une place précise en plus de ses séries : ce que montre l'aperçu avant d'ajouter un programme */
/* biome-ignore lint/correctness/noUnusedVariables: shared global used by editeur.js and import.js */
const precisTxt = (p, id) => {
  const c = EX[id].c;
  return [
    p.int != null ? L`Intensité visée : ${p.int}/10` : '',
    p.kg0 ? (c === 'hauteur' ? L`Caisse de ${p.kg0} cm` : kgTxt(c, p.kg0)) : '',
    ...consigne(p, id)
  ].filter(Boolean);
};
/* un seul côté ou en alternant : la même animation, faite de ce côté-là */
const vueCote = (z, id) =>
  (z && z.cote && EX[id].ct && (ANIM_COTE[id] || {})[z.cote]) || '';
const unite = (e) =>
  (e.c === 'elastique'
    ? L`Même niveau pour un même élastique`
    : e.c === 'hauteur'
      ? L`Hauteur de la caisse`
      : !e.c
        ? ''
        : e.sens ||
          {
            kb: L`Poids d’une kettlebell`,
            total: L`Poids total, barre comprise`,
            barre: L`Barre de 20 kg comprise`,
            haltere: L`Poids d’un seul haltère`,
            disques: L`Total des disques`,
            aide: L`Aide affichée sur la machine`,
            lest: L`0 si tu n’ajoutes pas de poids`
          }[e.c] ||
          maj(e.u || L`affiché sur la machine`)) +
  (e.cote && e.c
    ? e.d
      ? L`, durée de chaque côté`
      : L`, reps de chaque côté`
    : '');
/* Séries rangées à leur place. y.i n'existe que si la variante a changé en cours d'exercice. */
const places = (e) => {
  const z = slotDe(e.k),
    o = [],
    x = EX[e.id],
    v = (q) => vueSerie(x, q);
  if (z && z.mode === 'class') return e.s.map(v);
  e.s.forEach((q, j) => {
    o[q.i == null ? j : q.i] = v(q);
  });
  return o;
};
const premiere = (l) => l.find((q) => q);
/* dernière fois où l'exercice a été fait. Séries indépendantes : si la dernière séance a été écourtée,
   chaque série manquante reprend la séance précédente qui la contient.
   z : place du programme. Son propre historique d'abord, puis les autres places, si l'objectif de reps était le même ou proche :
   un squat lourd ne donne pas la charge du squat léger, même quand on change l'objectif d'une place. */
/* dernière fois utile à une place : la même place d'abord, si l'objectif de reps était le même ou proche (un jour lourd ne règle pas un jour de volume),
   puis les autres places du même programme. e.o garde l'objectif du jour, donc changer celui d'une place ne reprend pas l'ancienne charge.
   Chaque programme ne suit que ses propres séances : la charge faite dans un autre est seulement montrée, voir ailleurs(). */
function dernier(id, ok) {
  return chercher((e, h) => e.id === id && (!ok || ok(e, h)));
}
/* la même unité et le même objectif, ou un objectif proche */
const comparable = (e, z) => {
  const q = premiere(places(e)),
    x = EX[e.id],
    u = uPlace(z, e.id);
  return (
    uSerie(x, q) === u &&
    memeObjectif(
      e.o,
      q.reps,
      plage(z, 0),
      u === 'm' || u === 'cal' || x.ms === 'cardio'
    )
  );
};
function progDe(h) {
  return (
    h.pg ||
    (S.progs.find((p) => p.seances.some((z) => z.id === h.sid)) || {}).id ||
    ''
  );
}
const progPlace = (z) =>
  (
    S.progs.find((p) =>
      p.seances.some((s) => s.places.some((q) => q.k === z.k))
    ) || {}
  ).id || S.prog;
const sien = (z) => {
  const p = progPlace(z);
  return (e, h) => e.k === z.k || progDe(h) === p;
};
function dernierIci(id, z) {
  const m = sien(z);
  return (
    dernier(id, (e) => e.k === z.k && comparable(e, z)) ||
    dernier(id, (e, h) => m(e, h) && comparable(e, z))
  );
}
/* dernière fois dans un autre programme, si elle est plus récente qu'ici : une information, jamais la charge proposée */
function ailleurs(id, z) {
  const m = sien(z),
    a = dernier(id, (e, h) => !m(e, h)),
    d = a && dernier(id, m);
  return a && !(d && d.t >= a.t) ? a : null;
}
/* chaque séance garde le programme où elle a été faite, même si la séance en est retirée plus tard */
function noterProg() {
  for (const h of S.hist)
    if (!h.pg) {
      const p = progDe(h);
      if (p) h.pg = p;
    }
}
function chercher(ici) {
  let o = null;
  for (let i = S.hist.length - 1; i >= 0; i--) {
    const h = S.hist[i],
      e = h.ex.find((x) => ici(x, h));
    if (!e) continue;
    const z = slotDe(e.k),
      s = places(e).map((q) => ({
        kg: q.kg,
        reps: q.reps,
        u: q.u,
        sec: q.sec,
        m: q.m,
        int: q.int,
        t: h.t
      }));
    if (!o) {
      o = { t: h.t, s };
      if (!z || z.mode === 'class') return o;
    } else
      for (let j = 0; j < s.length; j++) if (!o.s[j] && s[j]) o.s[j] = s[j];
    if (z.s.every((_, j) => o.s[j])) return o;
  }
  return o;
}

const seances = (id, n, ok) => {
  const o = [];
  for (let i = S.hist.length - 1; i >= 0 && o.length < n; i--) {
    const e = S.hist[i].ex.find(
      (x) => x.id === id && (!ok || ok(x, S.hist[i]))
    );
    if (e) o.push({ t: S.hist[i].t, s: e.s.map((q) => vueSerie(EX[id], q)) });
  }
  return o;
};
const dernTxt = (id) => {
  const d = seances(id, 1)[0];
  return d ? L`${faitTxt(id, d.s[0])}, le ${jourC(d.t)}` : L`Jamais fait`;
};
function passees(id, z) {
  const m = sien(z);
  let l = seances(id, 3, (e) => e.k === z.k),
    a = '';
  if (!l.length) l = seances(id, 3, m);
  if (!l.length) {
    l = seances(id, 3);
    a = ', ' + L`autre programme`;
  }
  const c = EX[id].c;
  return l.length
    ? `<section class="pass"><h2>${l.length > 1 ? L`Tes ${l.length} dernières séances` : L`Ta dernière séance`}${a}</h2>${l.map((q) => `<div><span>${jourC(q.t)}</span><b>${maj(liste(c, q.s, (x) => setTxt(id, x), ',  '))}</b></div>`).join('')}</section>`
    : '';
}
/* première fois à cette place : dernière charge du même exercice ailleurs, sinon de la variante comparable, à la même série si possible */
function repere(id, i, z) {
  if (dernierIci(id, z)) return '';
  if (!dernier(id, sien(z)) && ailleurs(id, z)) return autreProg(id, i, z);
  const v = dernier(id) ? id : EX[id].p,
    d = v && (dernier(v, sien(z)) || dernier(v));
  if (!d) return '';
  const q = d.s[i] || premiere(d.s);
  return `<div class="rep"><span>${L`Repère, ${nomV(v).toLowerCase()} le ${jourC(q.t)}`}</span><b>${faitTxt(v, q)}</b></div>`;
}
function autreProg(id, i, z) {
  const a = ailleurs(id, z),
    q = a && (a.s[i] || premiere(a.s));
  return a
    ? `<p class="aprog">${L`Autre programme, ${jourC(q.t)}`}${DP}<b>${faitTxt(id, q)}</b></p>`
    : '';
}
function choisir(k, on, act, deja) {
  const z = slotDe(k);
  ouvrir({
    html: `<h2>${L`Choisis ta variante`}</h2><p class="aide">${deja ? L`Tes séries déjà faites restent en « ${deja} ». Les suivantes passent à la nouvelle variante.` : L`Chacune garde son propre historique.`}</p><div class="vars">${z.alt.map((id) => `<button data-a="${act}" data-k="${k}" data-v="${id}" aria-pressed="${id === on}"><img src="${img(id)}" alt="" loading="lazy"><div><b>${EX[id].n}</b><span>${dernTxt(id)}</span></div>${id === on ? ico.ok : ''}</button>`).join('')}</div><button class="gris" data-a="mno">${L`Fermer`}</button>`
  });
}
const nomV = (id) => EX[id].v || EX[id].n;
const btnVar = (k, on, act) =>
  `<button class="var outil" data-a="${act}" data-v="${k}" data-on="${on}">${L`Changer, ${slotDe(k).alt.length} variantes`}</button>`;

/* saisie refusée : la raison s'écrit sous la case, et s'efface à la frappe suivante */
function refuser(i, m) {
  const c = i.closest('.champ'),
    b = i.closest('.deux,.saisie,.charge') || c;
  accepter(i);
  c.classList.add('faux');
  i.setAttribute('aria-invalid', 'true');
  i.setAttribute('aria-describedby', 'refus');
  b.insertAdjacentHTML(
    'afterend',
    `<p class="faute" id="refus" role="alert">${m}</p>`
  );
}
function accepter(i) {
  i.closest('.champ').classList.remove('faux');
  i.removeAttribute('aria-invalid');
  i.removeAttribute('aria-describedby');
  const p = $('#refus');
  if (p) p.remove();
}

/* ---------- Séance en cours ---------- */
const W = () => S.w;
const slotW = (s) => W().def.slots[s];
/* une série validée garde la variante avec laquelle elle a été faite */
const exId = (s, x, i) => {
  if (x) return slotW(s).ss;
  const sl = W().slots[s],
    q = i == null ? null : sl.data[0][i];
  return (q && q.done && q.v) || sl.alt;
};
const serie = (o) => W().slots[o.s].data[o.x][o.i];
function vide(z) {
  return (z.ss ? [0, 1] : [0]).map(() => z.s.map(() => ({ done: false })));
}
function demarrer(sid) {
  const z = sea(sid);
  S.w = {
    sid,
    f: 2,
    def: JSON.parse(JSON.stringify(z)),
    t: Date.now(),
    slots: z.slots.map((q) => ({
      k: q.k,
      alt: q.alt.includes(S.alts[q.k]) ? S.alts[q.k] : q.alt[0],
      data: vide(q),
      warm: null
    })),
    cur: { s: 0, x: 0, i: 0 },
    fin: false,
    rest: null
  };
  remplir();
  V = { p: 'set' };
  garder();
  dessiner();
}
function conseilDe(o) {
  const id = exId(o.s, o.x, o.i),
    z = slotW(o.s),
    d = dernierIci(id, z);
  return conseil(
    z,
    EX[id].c,
    d && d.s,
    o.i,
    S.reg,
    !monte(EX[id], uPlace(z, id))
  );
}
function proposition(o) {
  const z = slotW(o.s),
    id = exId(o.s, o.x, o.i),
    c = EX[id].c,
    q = conseilDe(o),
    sl = W().slots[o.s];
  const pr =
    o.i > 0 && sl.data[o.x][o.i - 1].done && exId(o.s, o.x, o.i - 1) === id
      ? sl.data[o.x][o.i - 1].kg
      : null;
  if (!c) return 0;
  if (z.mode === 'class' && pr != null) return pr;
  if (sansKg(c))
    return (
      (q && q.kg) || pr || z.kg0 || (c === 'elastique' ? 3 : 40)
    ); /* le niveau ou la hauteur de la dernière fois, sinon celui du programme */
  if (q) return q.kg;
  if (pr != null) return depart(z, c, pr, S.reg);
  if (o.i === 0 && sl.warm && sl.warm.cible) return sl.warm.cible;
  return c === 'lest' && o.i === 0 ? 0 : null;
}
/* champ de saisie pré-rempli pour l'étape active */
function remplir() {
  const w = W(),
    o = w.cur,
    z = slotW(o.s),
    a = serie(o),
    h = echauffe(o.s);
  if (h && h.list) {
    const m = h.list.find((q) => !q.done);
    w.buf = { kg: fmtKg(m.kg), reps: m.reps };
    return;
  }
  if (h) {
    w.buf = { kg: '', reps: 0 };
    return;
  }
  const id = exId(o.s, o.x, o.i),
    e = EX[id],
    c = e.c,
    u = uPlace(z, id),
    [lo] = plage(z, o.i);
  if (w.fin) {
    const d = a.d || [],
      ref = d.length ? d[d.length - 1].kg : a.kg;
    w.buf = FINS[z.fin].garde
      ? { kg: fmtKg(a.kg), reps: 6 }
      : { kg: fmtKg(baisse(ref, c, S.reg)), reps: 6 };
    return;
  }
  if (a.done) {
    w.buf = {
      kg: fmtKg(a.kg),
      reps: a.reps,
      sec: a.sec,
      m: a.m,
      int: a.int,
      plus: a.sec || a.m ? true : undefined
    };
    return;
  }
  const k = proposition(o),
    q = conseilDe(o),
    d = q && q.last;
  w.buf = {
    kg: k == null ? '' : fmtKg(k),
    reps: q && !q.up && d ? d.reps : lo
  };
  if (e.ms === 'cardio') w.buf.int = z.int == null ? null : z.int;
  /* course avec une allure visée : le temps ou la distance qui y répond est proposé */
  if (e.al && u === 's')
    w.buf.m = (d && d.m) || (z.al ? Math.round((lo / z.al) * 10) * 100 : null);
  if (u === 'm' && e.ms === 'cardio')
    w.buf.sec =
      (d && d.sec) || (z.al && e.al ? Math.round((lo / 1000) * z.al) : null);
}
/* échauffement à montrer pour cet exercice ? */
function echauffe(s) {
  const z = slotW(s),
    sl = W().slots[s];
  if (
    !z.warm ||
    EX[sl.alt].d ||
    uPlace(z, sl.alt) !== 'reps' ||
    !EX[sl.alt].c ||
    sansKg(EX[sl.alt].c) ||
    !S.reg.ech ||
    (sl.warm && sl.warm.fini) ||
    sl.data.some((d) => d.some((q) => q.done))
  )
    return null;
  if (!sl.warm) {
    const q = conseilDe({ s, x: 0, i: 0 });
    sl.warm = { cible: q ? q.kg : null, list: null, fini: false };
    if (q) preparer(sl);
  }
  return sl.warm.fini ? null : sl.warm;
}
function preparer(sl) {
  sl.warm.list = montees(sl.warm.cible, EX[sl.alt].c).map((q) => ({
    kg: q.kg,
    reps: q.reps,
    done: false
  }));
  if (!sl.warm.list.length) sl.warm.fini = true;
}
function aller(o) {
  const w = W();
  delete w.retour;
  w.cur = { s: o.s, x: o.x, i: o.i };
  w.fin = false;
  remplir();
}
const pareille = (a, b) => a.s === b.s && a.x === b.x && a.i === b.i;
/* Ouvrir une autre série ne change rien : on garde d'où l'on vient, avec la saisie commencée, pour pouvoir annuler.
   Une saisie jamais touchée (auto) est recalculée au retour, car la correction peut changer la charge proposée. */
function ouvrirSerie(o) {
  const w = W();
  let r = w.retour;
  if (!r) {
    const buf = w.buf;
    remplir();
    r = {
      cur: w.cur,
      buf,
      fin: w.fin,
      id: exId(w.cur.s, w.cur.x, w.cur.i),
      auto: JSON.stringify(buf) === JSON.stringify(w.buf)
    };
  }
  aller(o);
  w.retour = r;
}
function revenir() {
  const w = W(),
    r = w.retour;
  if (!r) return;
  const o = r.cur,
    la = !!w.slots[o.s].data[o.x][o.i];
  aller(la ? o : suivante(w.slots, w.cur.s, w.cur.x, w.cur.i) || w.cur);
  if (!la) return;
  w.fin = r.fin;
  if (r.auto || exId(o.s, o.x, o.i) !== r.id) remplir();
  else w.buf = r.buf;
}
/* Deux appuis sur la même ligne pour ouvrir une série : le premier prévient seulement. */
let arme = null,
  secousse = 0;
function desarmer() {
  if (!arme) return;
  clearTimeout(arme.fin);
  arme.s.textContent = arme.avant;
  arme.el.classList.remove('arme');
  arme = null;
}
const secouer = () => {
  secousse = Date.now();
  desarmer();
};
function armer(el) {
  desarmer();
  const s = el.querySelector('span'),
    m = el.classList.contains('fait')
      ? L`Touche encore pour corriger`
      : L`Touche encore pour l’ouvrir`;
  arme = {
    el,
    s,
    avant: s.textContent,
    le: Date.now(),
    fin: setTimeout(desarmer, 4000)
  };
  s.textContent = m;
  el.classList.add('arme');
  $('#dit').textContent = '';
  setTimeout(() => {
    const d = $('#dit');
    if (d) d.textContent = m;
  }, 50);
}
/* Le temps se mesure en deux morceaux : pause (de la validation au geste de fin) et travail (de ce geste à la validation). */
function repos(sec, ref) {
  const w = W(),
    t = Date.now();
  w.deb = null;
  w.rest = { deb: t, end: t + sec * 1000, total: sec, ref };
  V = { p: 'rest' };
  alarme();
}
/* durées en secondes, bornées : un téléphone oublié ne doit pas compter des heures */
const PAUSE_MAX = 600,
  borne = (ms, max) => Math.min(max, Math.max(0, ms / 1000));
function finPause(t) {
  const w = W();
  if (!w || !w.rest) return;
  const p = borne(t - w.rest.deb, PAUSE_MAX);
  w.tp = (w.tp || 0) + p;
  w.ap = (w.ap || 0) + p;
  w.pp = Math.round(p);
  w.rest = null;
  w.deb = t;
  Pont.serie();
  V = { p: 'set' };
  garder();
  dessiner();
}
function travail() {
  const w = W();
  if (!w.deb) return null;
  const s = borne(Date.now() - w.deb, 3600);
  w.tw = (w.tw || 0) + s;
  w.deb = null;
  return Math.round(s);
}
function alarme() {
  const w = W();
  if (w && w.rest)
    Pont.pause({
      fin: w.rest.end,
      son: S.reg.son,
      fort: S.reg.fort,
      signale: w.rest.end <= Date.now()
    });
}
function prochain() {
  const w = W(),
    o = w.cur,
    h = echauffe(o.s),
    id = exId(o.s, o.x, o.i),
    n = EX[id].n;
  if (h && h.list) {
    const j = h.list.findIndex((q) => !q.done);
    return [
      L`Montée ${j + 1}`,
      fmtKg(h.list[j].kg) + ' kg × ' + h.list[j].reps,
      n
    ];
  }
  const c = EX[id].c,
    k = c ? lireKg(w.buf.kg) : null,
    but = butTxt(slotW(o.s), id, o.i),
    ch = !c ? '' : k == null ? L`charge à choisir` : kgTxt(c, k);
  return [
    L`Série ${o.i + 1}`,
    ch ? ch + ', ' + but : but,
    n,
    c ? but : '',
    !c ? '' : k == null ? L`À choisir` : kgTxt(c, k)
  ];
}
/* validation : tout est noté à l'instant de l'appui ; seul l'écran suivant attend 0,3 s, le temps d'une coche dans le bouton */
let FIGE = null;
function avecCoche() {
  const b = $('.fixe [data-a=valider]');
  if (FIGE || calme || !b || document.hidden) return valider();
  FIGE = {};
  valider();
  const f = FIGE;
  if (!f.ok || !f.suite) return poser();
  b.style.height = b.offsetHeight + 'px';
  b.classList.add('valide');
  b.setAttribute('aria-label', L`Série validée`);
  b.innerHTML =
    '<svg viewBox="0 0 26 26" aria-hidden="true"><path d="M5.5 13.5l5 5 10-11"/></svg>';
  f.fin = setTimeout(poser, 300);
}
function poser() {
  const f = FIGE;
  FIGE = null;
  if (f) {
    clearTimeout(f.fin);
    if (f.suite) dessiner(...f.suite);
  }
}
const validee = () => {
  if (FIGE) FIGE.ok = 1;
};
/* note sur la série ce que compte l'exercice ; rien d'autre ne reste d'une saisie précédente */
function noterSerie(a, b, e, u) {
  a.reps = b.reps;
  delete a.u;
  delete a.sec;
  delete a.m;
  delete a.int;
  if (u !== uniteSimple(e)) a.u = u;
  for (const k of ['sec', 'm']) if (b[k] > 0) a[k] = b[k];
  if (e.ms === 'cardio' && b.int != null) a.int = b.int;
}
/* « 2,5 » mètres n'est pas « trop petit » : la case dit ce qu'elle attend (même message qu'à la création) */
const refusValeur = (f, id) =>
  /^[0:.,]*$/.test(f.value.trim())
    ? L`Entre une valeur au-dessus de 0.`
    : REFUS[sorte(f.dataset.u || 'reps', EX[id], id)];
function valider(sur) {
  const w = W(),
    o = w.cur,
    sl = w.slots[o.s],
    z = slotW(o.s),
    id = exId(o.s, o.x, o.i),
    e = EX[id],
    c = e.c,
    u = uPlace(z, id),
    kg = c ? lireKg(w.buf.kg) : 0,
    h = echauffe(o.s);
  if (kg == null || (kg <= 0 && !zero(c))) {
    const f = $('#kg');
    if (f) {
      refuser(
        f,
        zero(c)
          ? L`Entre une charge, ou 0.`
          : L`Entre une charge au-dessus de 0 kg.`
      );
      f.focus();
      visible();
    }
    return;
  }
  if (!h && !(w.buf.reps > 0)) {
    const f = $('#v-reps');
    if (f) {
      refuser(f, refusValeur(f, id));
      f.focus();
      visible();
    }
    return;
  }
  if (h && !h.list) {
    h.cible = kg;
    preparer(sl);
    remplir();
    garder();
    return dessiner();
  }
  if (h) {
    const m = h.list.find((q) => !q.done);
    m.kg = kg;
    m.reps = w.buf.reps;
    m.done = true;
    validee();
    w.vu = Date.now();
    w.ap = 0;
    const j = h.list.indexOf(m),
      der = j === h.list.length - 1;
    if (der) h.fini = true;
    travail();
    remplir();
    repos(der ? 120 : 45, { warm: j + 1, n: h.list.length });
    garder();
    return dessiner();
  }
  const a = serie(o),
    d = dernierIci(id, z),
    ref = a.done
      ? a.kg
      : d
        ? conseil(
            z,
            c,
            d.s,
            o.i,
            { barre: 0, haltere: 0, machine: 0, aide: 0 },
            !monte(e, u)
          ).kg
        : 0;
  /* biome-ignore format: single-line layout asserted by tests/alerte.test.js */
  if (!sur && !w.fin && suspect(kg, ref, c)) return ouvrir({ inverse: 1, t: L`${fmtKg(kg)} kg, c’est bien ça ?`, p: ref ? L`La dernière fois, tu étais à ${fmtKg(ref)} kg.` : L`C’est une charge inhabituelle pour cet exercice.`, ok: L`Oui, ${fmtKg(kg)} kg`, no: L`Corriger`, fn: () => valider(true), non: () => { const f = $('#kg'); if (f) f.focus(); } });
  validee();
  if (w.fin || !a.done) {
    w.vu = Date.now();
    w.ap = 0;
  }
  if (w.fin) {
    a.d = (a.d || []).concat({ kg, reps: w.buf.reps });
    if (a.d.length >= FINS[z.fin].max) return apres();
    remplir();
    garder();
    return dessiner();
  }
  const edition = a.done;
  a.kg = kg;
  noterSerie(a, w.buf, e, u);
  a.done = true;
  if (edition) {
    revenir();
    if (serie(w.cur).done && !w.fin) {
      const n = suivante(w.slots, w.cur.s, w.cur.x, w.cur.i);
      if (!n) return terminer();
      aller(n);
    }
    if (w.rest) V = { p: 'rest' };
    garder();
    return dessiner();
  }
  if (z.fin && o.i === sl.data[o.x].length - 1) {
    w.fin = true;
    remplir();
    garder();
    return dessiner();
  }
  apres();
}
function apres() {
  const w = W(),
    o = w.cur,
    n = suivante(w.slots, o.s, o.x, o.i),
    r = slotW(o.s).r;
  const a = serie(o),
    t = travail();
  if (t != null) a.w = t;
  if (w.pp != null) a.p = w.pp;
  w.pp = null;
  w.fin = false;
  if (!n) return terminer();
  const av = w.retour && w.retour.cur;
  if (av && pareille(n, av)) revenir();
  else aller(n);
  /* superset : le deuxième exercice s'enchaîne, la pause vient après lui */
  if (n.s === o.s && n.i === o.i && n.x > o.x && !w.rest) {
    w.deb = Date.now();
    V = { p: 'set' };
    garder();
    return dessiner();
  }
  repos(r, { s: o.s, x: o.x, i: o.i });
  garder();
  dessiner();
}
/* séance oubliée, règle commune aux apps : rien de validé depuis quatre heures. L'absence ne compte ni au chrono, ni dans la durée,
   le travail ou la pause. Une séance commencée avant la 0.1.7 n'a pas l'heure de sa dernière série : elle est estimée. */
const OUBLI = 4 * 36e5,
  activite = (w) =>
    Math.max(
      w.t,
      w.repris || 0,
      w.vu || w.t + ((w.tw || 0) + (w.tp || 0)) * 1000
    ),
  ecoule = (w, a = Date.now()) => a - w.t - (w.absent || 0);
function oubliee() {
  const w = W();
  if (!w || FIGE || (M && M.absence) || Date.now() - activite(w) < OUBLI)
    return false;
  if (M) fermer(); /* une alerte restée ouverte ne doit plus rien valider */
  const n = w.slots.reduce(
    (t, sl) =>
      t + sl.data.reduce((u, d) => u + d.filter((q) => q.done).length, 0),
    0
  );
  ouvrir({
    absence: 1,
    html: `<h2>${L`Séance commencée le ${jourC(w.t)}`}</h2><p>${w.def.n}. ${L`Séries validées : ${n}.`} ${L`Ton absence ne compte pas dans la durée.`}</p><button class="gros" data-a="reprise">${L`Reprendre la séance`}</button><button class="gris" data-a="oubfin">${n ? L`Terminer et enregistrer` : L`Arrêter, rien n’est noté`}</button>`,
    non: repartir
  }); /* fermer la fenêtre = reprendre : l'absence n'est jamais comptée par défaut */
  return true;
}
function repartir() {
  const w = W();
  if (!w) return;
  const m = Date.now();
  w.absent = (w.absent || 0) + m - activite(w);
  w.repris = m;
  w.rest = null;
  w.deb = null;
  w.pp = null;
  Pont.stop();
  V = { p: 'set' };
  garder();
  dessiner();
}
/* fete : faux quand une autre séance démarre aussitôt, pas d'encart entre les deux */
function terminer(fete = true) {
  const w = W();
  Pont.stop();
  const der = activite(w),
    oubli =
      Date.now() - der >=
      36e5; /* restée ouverte plus d'une heure sans série : la durée s'arrête à la dernière */
  if (oubli) w.tp = Math.max(0, (w.tp || 0) - (w.ap || 0));
  else if (w.rest)
    w.tp = (w.tp || 0) + borne(Date.now() - w.rest.deb, PAUSE_MAX);
  else travail();
  const ex = [];
  w.slots.forEach((sl, s) => {
    sl.data.forEach((d, x) => {
      const par = {};
      d.forEach((q, i) => {
        if (!q.done) return;
        const id = exId(s, x, i);
        if (!par[id]) par[id] = [];
        const l = par[id],
          note = (m) =>
            sansKg(EX[id].c)
              ? { kg: 0, lv: m.kg, reps: m.reps }
              : { kg: m.kg, reps: m.reps },
          y = note(q);
        for (const k of ['u', 'sec', 'm', 'int']) if (q[k] != null) y[k] = q[k];
        if (l.length !== i) y.i = i;
        if (q.d && q.d.length) y.d = q.d.map(note);
        if (q.w != null) y.w = q.w;
        if (q.p != null) y.p = q.p;
        l.push(y);
      });
      Object.keys(par).forEach((id) => {
        ex.push({ id, k: sl.k, o: plage(w.def.slots[s], 0), s: par[id] });
      });
    });
  });
  const nom = w.def.n;
  S.w = null;
  if (!ex.length) {
    V = { p: DEPART };
    garder();
    return dessiner();
  }
  const h = {
    sid: w.sid,
    n: nom,
    t: w.t,
    dur: Math.round(ecoule(w, oubli ? der : Date.now()) / 1000),
    tw: Math.round(w.tw || 0),
    tp: Math.round(w.tp || 0),
    pv: prevuesDe(w.sid) || undefined,
    ex,
    f: 2
  };
  S.hist.push(h);
  ranger(S.hist);
  garder();
  /* le streak à l'heure de début : une séance finie après minuit le dimanche compte dans sa semaine */
  V = {
    p: 'bilan',
    i: S.hist.indexOf(h),
    neuf: true,
    fete: fete && {
      avant: streak(
        S.hist.filter((x) => x !== h),
        w.t
      ),
      apres: streak(S.hist, w.t)
    }
  };
  dessiner();
}
const reste = () => {
  let n = 0;
  W().slots.forEach((sl) => {
    sl.data.forEach((d) => {
      d.forEach((q) => {
        if (!q.done) n++;
      });
    });
  });
  return n;
};

/* ---------- Écrans ---------- */
const champ = (id, v, unite) =>
  `<label class="champ"><input id="${id}" type="text" inputmode="decimal" enterkeyhint="done" autocomplete="off" maxlength="6" aria-label="${L`Poids en kilos`}" value="${v}"><span>${unite || 'kg'}</span></label>`;
const compte = (a, v, d) =>
  `<div class="compte"><button data-a="${a}" data-v="${d ? -5 : -1}" aria-label="${d ? L`5 secondes de moins` : L`Une rep de moins`}">−</button><div><b id="${a}v"${v > 99 ? ' class="cent"' : ''}>${v}</b><small>${d ? L`sec` : L`reps`}</small></div><button data-a="${a}" data-v="${d ? 5 : 1}" aria-label="${d ? L`5 secondes de plus` : L`Une rep de plus`}">+</button></div>`;
/* durée, distance ou calories : la valeur entre − et +, et le clavier en touchant le chiffre */
const enCase = (id, u, v) =>
  v == null || v === '' || !v
    ? ''
    : u === 's'
      ? mmss(v)
      : u === 'm' && enKm(EX[id], id)
        ? fmtKg(v / 1000)
        : String(v);
const valeur = (id, u, v, p, k) =>
  `<div class="charge val"><button data-a="${p}val" data-k="${k}" data-v="-1" aria-label="${L`Moins`}">−</button><label class="champ"><input id="${p}v-${k}" data-k="${k}" data-p="${p}" data-u="${u}" type="text" inputmode="decimal" enterkeyhint="done" autocomplete="off" maxlength="8" aria-label="${u === 's' ? L`Durée` : u === 'cal' ? L`Calories` : L`Distance`}" value="${enCase(id, u, v)}"><span>${u === 's' ? 'min' : u === 'cal' ? 'kcal' : enKm(EX[id], id) ? 'km' : 'm'}</span></label><button data-a="${p}val" data-k="${k}" data-v="1" aria-label="${L`Plus`}">+</button></div>`;
/* élastique (cinq niveaux) et hauteur de caisse (cm) : seulement les boutons */
const barres = (n) =>
  [1, 2, 3, 4, 5].map((i) => `<i${i <= n ? ' class="on"' : ''}></i>`).join('');
const crans = (p, c, n) =>
  `<div class="compte crans"><button data-a="${p}val" data-k="kg" data-v="-1" aria-label="${c === 'elastique' ? L`Élastique moins fort` : L`5 centimètres de moins`}">−</button><div><b id="${p}b-kg">${c === 'elastique' ? niveauTxt(n) : n}</b><small id="${p}s-kg">${c === 'elastique' ? `<span class="niv" aria-hidden="true">${barres(n)}</span> ${L`${n} sur 5`}` : 'cm'}</small></div><button data-a="${p}val" data-k="kg" data-v="1" aria-label="${c === 'elastique' ? L`Élastique plus fort` : L`5 centimètres de plus`}">+</button></div>`;
const intTxt = (z) =>
  z && z.int != null
    ? L`intensité, visée ${z.int}/10`
    : L`intensité, facultative`;
/* ce qu'on peut noter en plus de l'objectif : la distance d'un cardio, ou sa durée */
const autreDe = (e, u) =>
  e.ms === 'cardio'
    ? u === 's'
      ? 'm'
      : 'sec'
    : e.ms === 'reps_distance'
      ? 'm'
      : null;
const allureLigne = (id, u, q) => {
  const a = allureFaite(q, u);
  return `<span>${L`Allure réalisée`}</span><b>${a ? allureTxt(a) : '–'}</b>`;
};
/* les cases d'une série selon ce que compte l'exercice. p : '' série en cours, 'c' correction pendant le repos, 'h' correction d'une séance.
   q porte les valeurs : la saisie en cours (charge en texte), ou la série corrigée */
function saisie(id, u, z, q, p) {
  const e = EX[id],
    c = e.c,
    autre = autreDe(e, u),
    montre = !!autre && (q.plus != null ? q.plus : u === 'm' || !!e.al),
    l = [];
  if (sansKg(c)) l.push(crans(p, c, p ? q.kg : lireKg(q.kg)));
  else if (c)
    l.push(
      charge(
        p ? (q.kg == null ? '' : fmtKg(q.kg)) : q.kg,
        id,
        p + 'kilos',
        p + 'kg'
      )
    );
  l.push(
    u === 'reps' || (u === 's' && e.ms !== 'cardio')
      ? compte(p + 'reps', q.reps, u === 's')
      : valeur(id, u, q.reps, p, 'reps')
  );
  if (montre)
    l.push(valeur(id, autre === 'sec' ? 's' : 'm', q[autre], p, autre));
  if (e.ms === 'cardio' && ((z && z.int != null) || !montre))
    l.push(
      `<div class="compte"><button data-a="${p}val" data-k="int" data-v="-1" aria-label="${L`Intensité : moins`}">−</button><div><b id="${p}b-int">${q.int == null ? '–' : q.int}</b><small>${intTxt(z)}</small></div><button data-a="${p}val" data-k="int" data-v="1" aria-label="${L`Intensité : plus`}">+</button></div>`
    );
  if (e.al)
    l.push(
      `<div class="allure" id="${p}allure">${allureLigne(id, u, q)}</div>`
    );
  else if (autre)
    l.push(
      `<button class="lien noter" data-a="${p}noter">${autre === 'm' ? (montre ? L`Ne pas noter la distance` : L`Noter aussi la distance`) : montre ? L`Ne pas noter la durée` : L`Noter aussi la durée`}</button>`
    );
  return `<div class="saisie" id="${p}sai">${l.join('')}</div>`;
}
/* la série que les cases sont en train de modifier */
function visee(p) {
  if (p === 'h') {
    const id = CH.id,
      q = CH.l[CH.j];
    return { id, q, u: uSerie(EX[id], q), z: CH.z };
  }
  const o = p === 'c' ? W().rest.ref : W().cur,
    id = exId(o.s, o.x, o.i),
    z = slotW(o.s),
    q = p === 'c' ? serie(o) : W().buf;
  return { id, q, z, u: p === 'c' ? uSerie(EX[id], q) : uPlace(z, id) };
}
const suivre = (p) => {
  if (p === 'h') majLigne();
  else if (p === 'c') corrige();
  else {
    rec();
    garderBientot();
  }
};
const majAllure = (p, x) => {
  const a = $('#' + p + 'allure');
  if (a) a.innerHTML = allureLigne(x.id, x.u, x.q);
};
/* − et + d'une valeur autre que les kilos et les reps */
function valPas(p, b) {
  secouer();
  const x = visee(p),
    e = EX[x.id],
    k = b.dataset.k,
    s = +b.dataset.v,
    q = x.q;
  if (k === 'kg') {
    const c = e.c,
      n0 = p ? q.kg : lireKg(q.kg),
      n =
        c === 'elastique'
          ? Math.min(5, Math.max(1, (n0 || 3) + s))
          : Math.min(200, Math.max(5, (n0 || 0) + 5 * s));
    q.kg = p ? n : String(n);
    $('#' + p + 'b-kg').textContent = c === 'elastique' ? niveauTxt(n) : n;
    if (c === 'elastique')
      $('#' + p + 's-kg').innerHTML =
        `<span class="niv" aria-hidden="true">${barres(n)}</span> ${L`${n} sur 5`}`;
    return suivre(p);
  }
  if (k === 'int') {
    const v =
      q.int == null
        ? s > 0
          ? x.z && x.z.int != null
            ? x.z.int
            : 5
          : null
        : q.int + s < 0
          ? null
          : Math.min(10, q.int + s);
    q.int = v;
    $('#' + p + 'b-int').textContent = v == null ? '–' : v;
    return suivre(p);
  }
  const u = k === 'sec' ? 's' : k === 'm' ? 'm' : x.u,
    v0 = q[k] || 0,
    pas1 = pasValeur(e, x.id, u, s > 0 ? v0 : v0 - 1),
    n =
      s > 0
        ? (Math.floor(v0 / pas1) + 1) * pas1
        : (Math.ceil(v0 / pas1) - 1) * pas1;
  if (n <= 0) return;
  q[k] = Math.min(BORNES[u], n);
  const i = $('#' + p + 'v-' + k);
  if (i) {
    accepter(i);
    i.value = enCase(x.id, u, q[k]);
  }
  majAllure(p, x);
  suivre(p);
}
/* « Noter aussi la distance » et l'inverse */
function noterAussi(p) {
  const x = visee(p),
    autre = autreDe(EX[x.id], x.u),
    montre = x.q.plus != null ? x.q.plus : x.u === 'm' || !!EX[x.id].al;
  x.q.plus = !montre;
  if (montre) delete x.q[autre];
  $('#' + p + 'sai').outerHTML = saisie(x.id, x.u, x.z, x.q, p);
  const b = $(`[data-a="${p}noter"]`);
  if (b) b.focus({ preventScroll: true });
  suivre(p);
}
/* la charge entre deux boutons, d'un cran du matériel (Paramètres) ; toucher le chiffre ouvre toujours le clavier */
const charge = (v, id, act = 'kilos', nom = 'kg') => {
  const p = fmtKg(pas(EX[id].c, S.reg));
  return `<div class="charge"><button data-a="${act}" data-v="-1" aria-label="${L`${p} kg de moins`}">−</button>${champ(nom, v)}<button data-a="${act}" data-v="1" aria-label="${L`${p} kg de plus`}">+</button></div>`;
};
const nav = (on) =>
  `<nav>${[
    ['acc', L`Accueil`, '<path d="M3 9.500L13 2l10 7.500V18h-7v-6h-6v6H3z"/>'],
    [
      'home',
      L`Séances`,
      '<path d="M1.500 10h23M6 4v12M20 4v12M9.500 1.500v17M16.500 1.500v17"/>'
    ],
    ['hist', L`Historique`, '<path d="M3 17l6-6 4 3 9-11M16 3h6v6"/>'],
    [
      'reg',
      L`Paramètres`,
      '<path d="M2 5h9M17 5h7M2 15h4M12 15h12"/><circle cx="14" cy="5" r="3"/><circle cx="9" cy="15" r="3"/>'
    ]
  ]
    .map(
      (q) =>
        `<button data-a="nav" data-v="${q[0]}" ${q[0] === on ? 'aria-current="page"' : ''}><svg width="26" height="20" viewBox="0 0 26 20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${q[2]}</svg>${q[1]}</button>`
    )
    .join('')}</nav>`;

function prochaineSeance() {
  const now = new Date(),
    j = ((now.getDay() + 6) % 7) + 1,
    d = S.hist[S.hist.length - 1];
  const id =
    apresSeance(S.hist) ||
    SEANCES.slice().sort(
      (a, b) => (a.j ? (a.j - j + 7) % 7 : 9) - (b.j ? (b.j - j + 7) % 7 : 9)
    )[0].id;
  const s = sea(id),
    faitAuj = d && new Date(d.t).toDateString() === now.toDateString();
  let e = s.j ? (s.j - j + 7) % 7 : 9;
  if (e === 0 && faitAuj) e = 7;
  const q =
    e === 0
      ? ', ' + L`aujourd’hui`
      : e === 1
        ? ', ' + L`demain`
        : e < 5
          ? ', ' + (LANGUE === 'en' ? s.jour : s.jour.toLowerCase())
          : '';
  return { s, q };
}
const choisie = (k) => (k.alt.includes(S.alts[k.k]) ? S.alts[k.k] : k.alt[0]);
/* les exercices d'une séance dans l'ordre, variante choisie, superset = deux à la suite ; pendant la séance, ceux qu'on y fait */
const exosDe = (z) => {
  const w = W(),
    ici = w && w.sid === z.id;
  return (ici ? w.def : z).slots
    .flatMap((k, i) => [ici ? w.slots[i].alt : choisie(k), k.ss])
    .filter(Boolean);
};
const derniereFois = (sid) => {
  for (let i = S.hist.length - 1; i >= 0; i--)
    if (S.hist[i].sid === sid) return S.hist[i];
};
/* séances par semaine : celles prévues le jour où la séance a été faite, sinon celles du programme aujourd'hui. Modifier un programme ne change donc pas les semaines passées */
const prevuesDe = (sid, h) => {
  if (h && h.pv) return h.pv;
  const p = progs().find((q) => q.seances.some((z) => z.id === sid));
  return p ? compiler(p).length || null : null;
};
const streak = (hist = S.hist, now = Date.now()) =>
  calculStreak(hist, {
    prevues: prevuesDe,
    duProgramme: (id) => SEANCES.some((z) => z.id === id),
    objectif: SEANCES.length,
    now
  });
/* accueil : le streak, la semaine et la prochaine séance */
function pAccueil() {
  const e = streak(),
    w = W(),
    niv = niveauDe(e.pct),
    reste = e.prevues - e.faites,
    max = Math.min(e.prevues, 7);
  const sous = e.debut
    ? L`Ta première séance le lance`
    : e.protegee
      ? L`Semaine passée en pause, streak gardé`
      : !e.semaines
        ? L`Une semaine complète le lance`
        : e.pct == null
          ? L`Première semaine`
          : L`${e.pct} % des séances faites`;
  let suite = '';
  const restaurer =
    !w && !S.hist.length && !S.progs.length && (Pont.installee() || !Pont.iOS)
      ? `<button class="autre" data-a="importer">${L`Restaurer une sauvegarde`}</button>`
      : '';
  if (w || SEANCES.length) {
    const { s, q } = w ? { s: w.def } : prochaineSeance(),
      n = w
        ? w.slots.reduce(
            (t, sl) =>
              t +
              sl.data.reduce((u, d) => u + d.filter((x) => x.done).length, 0),
            0
          )
        : 0;
    /* la liste écrite tient six lignes (accueil.css cache la suite) ; l'image défile à travers tous les exercices qui en ont une */
    const ids = exosDe(s),
      long = ids.length > 6,
      images = ids
        .map((id, rang) => ({ img: img(id), rang }))
        .filter((x) => x.img !== SANS);
    suite = `<section class="pro1"><div class="df-enc"><button class="h" data-a="${w ? 'reprendre' : 'voir'}" data-v="${s.id}"><span><small>${w ? L`Séance en cours` : L`Prochaine séance` + q}</small><strong>${s.n}</strong>${w ? `<small>${plur(n, 'série faite', 'séries faites')}</small>` : ''}<ol class="df-l${long ? ' long' : ''}">${ids.map((id) => `<li>${EX[id].n}</li>`).join('')}${long ? `<li class="plus">${L`et ${ids.length - 5} autres`}</li>` : ''}</ol></span>${images.length ? Defile.html(images) : `<img src="${SANS}" alt="">`}</button></div>
    <button class="gros" data-a="${w ? 'reprendre' : 'demarrer'}" data-v="${s.id}">${w ? L`Reprendre` : L`Commencer`}</button><button class="autre" data-a="nav" data-v="home">${w ? L`Voir les séances` : L`Choisir une autre séance`}</button></section>`;
  } else if (S.progs.length)
    suite = `<section class="pro1"><p class="rien1">${L`Ton programme n’a pas encore d’exercice.`}</p><button class="gros" data-a="progs">${L`Voir les programmes`}</button></section>`;
  else
    suite = `<section class="pro1"><p class="rien1">${L`Aucun programme pour l’instant. Importe le tien ou crée-le.`}</p><button class="gros" data-a="importprog">${L`Importer avec un outil d’IA`}</button><button class="autre" data-a="creerprog">${L`Créer un programme`}</button>${restaurer}</section>`;
  const avis =
    !Pont.installee() && Pont.iOS && !S.pose
      ? `<div class="poser"><p><b>${L`Installe l’app avant ta première séance.`}</b> ${L`Dans Safari, touche Partager, puis « Sur l’écran d’accueil ».`}</p><button data-a="pose">${L`Fermer`}</button></div>`
      : !w && rappel()
        ? `<div class="poser rap"><p><b>${L`Pense à sauvegarder`}</b> ${etatSauv()}</p><button data-a="plustard">${L`Plus tard`}</button><button data-a="exporter">${L`Sauvegarder`}</button></div>`
        : '';
  return `<div class="scr acc"><header class="tete">${enTete(L`Accueil`)}<p>${jourL(Date.now())}</p></header>
  ${avis}<section class="reg1"><div><h2>${L`Ton streak`}</h2><strong>${e.semaines}</strong><b>${plur(e.semaines, 'semaine de suite', 'semaines de suite').replace(/^\d+ /, '')}</b><small>${sous}</small></div><div class="cadre"><canvas class="perso-s" width="110" height="110" data-mv="${e.mouvement}" data-n="${niv}" role="img" aria-label="${[L`Personnage en difficulté`, L`Personnage régulier`, L`Personnage à l’aise`][niv]}"></canvas></div></section>
  ${SEANCES.length ? `<section class="sema"><div><h2>${L`Cette semaine`}</h2><strong>${L`${Math.min(e.faites, e.prevues)} sur ${e.prevues}`}</strong><small>${reste > 0 ? L`Encore ${plur(reste, 'séance')}` : reste < 0 ? L`${plur(-reste, 'séance')} en plus` : L`Semaine complète`}</small></div><img src="barres/cycle-${Math.min(e.faites, max)}-${max}.webp" alt=""></section>` : ''}
  ${suite}${nav('acc')}</div>`;
}
/* une tuile par séance, à place fixe */
function pHome() {
  /* séance commencée avec un autre programme : elle n'a pas de tuile, mais se reprend d'ici */
  const suite =
    W() && !SEANCES.some((z) => z.id === W().sid)
      ? `<button class="prog" data-a="reprendre"><b>${L`${W().def.n} en cours`}</b><span>${L`Reprendre`}</span></button>`
      : '';
  if (!SEANCES.length)
    return `<div class="scr">${suite}<div class="page"><h1>${L`Mes séances`}</h1><div class="rienh"><img src="${img('squat')}" alt=""><b>${L`Aucune séance pour l’instant`}</b><p>${S.progs.length ? L`Ton programme n’a pas encore d’exercice.` : L`Aucun programme pour l’instant. Importe le tien ou crée-le.`}</p></div><button class="gros" data-a="progs">${S.progs.length ? L`Voir les programmes` : L`Ajouter un programme`}</button></div>${nav('home')}</div>`;
  const { s, q } = prochaineSeance(),
    e = streak(),
    w = W(),
    auj = new Date().setHours(0, 0, 0, 0);
  const quand = (z) => {
    const h = derniereFois(z.id);
    return !h
      ? L`Jamais faite`
      : h.t >= auj
        ? L`Faite aujourd’hui`
        : h.t >= auj - 864e5
          ? L`Faite hier`
          : L`Faite le ${jourC(h.t)}`;
  };
  const tuile = (z) => {
    const enc = w && w.sid === z.id,
      pro = !w && z === s;
    const ids = exosDe(z),
      images = ids
        .map((id, rang) => ({ img: img(id), rang }))
        .filter((x) => x.img !== SANS),
      seule =
        SEANCES.length === 1 &&
        images.length >
          0; /* une seule séance : grande tuile, les exercices y défilent */
    return `<button class="tuile ecrite${seule ? ' seule df-enc' : ''}${enc || pro ? ' pro' : ''}" data-a="voir" data-v="${z.id}"><div class="tt"><b>${z.n}</b><span>${enc ? L`Reprendre` : pro && q ? maj(q.slice(2)) : quand(z)}</span></div>${enc || pro ? `<i>${enc ? L`En cours` : L`Prochaine`}</i>` : ''}${seule ? `<div class="df-g">${Defile.html(images, { taille: 'max' })}</div>` : `<img src="${img(ids[0])}" alt="">`}<ol class="noms${seule ? ' df-l' : ''}">${ids.map((id) => `<li>${EX[id].n}</li>`).join('')}</ol></button>`;
  };
  return `<div class="scr${SEANCES.length < 5 ? ' plein' : ''}"><header class="tete"><h1>${L`Mes séances`}</h1><p>${jourC(Date.now())}</p><p>${L`${Math.min(e.faites, e.prevues)} sur ${e.prevues} cette semaine`}</p></header>
  ${suite}<button class="prog" data-a="progs"><b>${PROGRAMME.n}</b><span>${L`Programmes`}</span></button><div class="tuiles nb${SEANCES.length}">${SEANCES.map(tuile).join('')}</div>${nav('home')}</div>`;
}
function pVoir() {
  const z = sea(V.v),
    h = derniereFois(z.id);
  const ligne = (e, k, choix) => {
    const di = dernier(e, sien(k)),
      d = dernierIci(e, k) || di || dernier(e),
      u = uPlace(k, e),
      r =
        (u === 'reps'
          ? k.s.map((x) => (x[0] === x[1] ? x[0] : x[0] + '-' + x[1]))
          : k.s.map((_, i) => butTxt(k, e, i))
        )
          .filter((x, i, a) => a.indexOf(x) === i)
          .join(', ') + (u === 'reps' ? ' ' + L`reps` : '');
    return `<div class="lg"><button class="ligne" data-a="tech" data-v="${e}"><img src="${img(e)}" alt=""><div><b>${EX[e].n}</b><span>${r}${k.ss === e ? ', ' + L`en superset` : ''}</span>${d ? `<span>${L`${maj(faitTxt(e, premiere(d.s)))} le ${jourC(d.t)}`}${di ? '' : ', ' + L`autre programme`}</span>` : ''}</div></button>${choix ? `<button class="lien" data-a="ouvriralt" data-v="${k.k}" data-on="${e}" aria-label="${L`Changer de variante, ${EX[e].n}`}">${L`Changer`}</button>` : ''}</div>`;
  };
  return `<div class="scr"><header class="bande seance"><div class="hl"><button class="ret" data-a="nav" data-v="${V.de || 'home'}" aria-label="${V.de ? L`Retour à l’accueil` : L`Retour aux séances`}">${ico.ret}</button></div><h1>${z.n}</h1><p>${z.jour ? z.jour + ', ' : ''}${plur(z.slots.length, 'exercice')}${h && h.dur >= 600 ? L`, environ ${duree(h.dur)}` : ''}</p></header>
  <div class="liste">${z.slots.map((k) => `<div${k.ss ? ' class="grp"' : ''}>${ligne(choisie(k), k, k.alt.length > 1)}${k.ss ? ligne(k.ss, k) : ''}</div>`).join('')}</div>
  <div class="bas colle"><button class="gros" data-a="demarrer" data-v="${z.id}">${L`Commencer la séance`}</button></div></div>`;
}
const cote = (e, kg) => {
  const d =
    e.c === 'barre'
      ? disques(kg)
      : e.c === 'disques'
        ? disques(kg, 0)
        : e.c === 'disques_cote'
          ? disques(kg * 2, 0)
          : null;
  return d && d.length && d.length < 8 ? d : null;
};
const pilule = () => {
  const x = (W().rest.end - Date.now()) / 1000;
  return L`Pause ${x > 0 ? mmss(x) : '+' + mmss(Math.floor(-x))}`;
};
/* bouton principal : pendant une pause il la termine ; sans chrono lancé il démarre la série */
const bouton = (txt) =>
  W().rest
    ? `<button class="gros" data-a="finpause">${L`Fin de pause, je commence`}</button>`
    : !W().deb
      ? `<button class="gros" data-a="commencer">${L`Commencer`}</button>`
      : `<p class="encours">${L`En cours depuis`} <b id="trv">${mmss(Math.floor((Date.now() - W().deb) / 1000))}</b></p><button class="gros" data-a="valider">${txt}</button>`;
function entete(titre, sous) {
  const w = W();
  return `<header class="bande seance"><div class="hl"><button class="ret" data-a="nav" data-v="home" aria-label="${L`Retour aux séances`}">${ico.ret}</button>${w.rest ? `<button class="pill" data-a="versrepos" id="pill">${pilule()}</button>` : `<span>${L`Exercice ${w.cur.s + 1}/${w.slots.length}`}, <span id="chr">${mmss(Math.floor(ecoule(w) / 1000))}</span></span>`}<button class="tout" data-a="plan">${L`Voir tout`}</button></div><h1>${titre}</h1><p>${sous}</p></header>`;
}
const visuel = (id, a, b, choix, vue) =>
  `<div class="vis"><button class="nu" data-a="tech" data-v="${id}" aria-label="${L`Voir la technique, ${EX[id].n}`}">${anim(id, '', vue)}</button><div><b>${a}</b><span>${b}</span><button class="outil" data-a="tech" data-v="${id}">${L`Technique`}</button>${choix || ''}</div></div>`;
/* le bouton dit exactement ce qui sera enregistré */
function etiq() {
  const o = W().cur,
    id = exId(o.s, o.x, o.i),
    b = W().buf,
    c = EX[id].c,
    k = c ? lireKg(b.kg) : 0;
  return k == null || !(b.reps > 0)
    ? L`Valider la série`
    : L`Valider ${min1(faitTxt(id, { kg: k, reps: b.reps, u: uPlace(slotW(o.s), id), sec: b.sec, m: b.m }, false, false))}`;
}
const rec = () => {
  const e = $('#rec');
  if (e) e.textContent = etiq();
};
function pSet() {
  const w = W(),
    o = w.cur,
    z = slotW(o.s),
    sl = w.slots[o.s],
    id = exId(o.s, o.x, o.i),
    e = EX[id],
    h = echauffe(o.s);
  const sv = w.slots[o.s + 1],
    suite = sv
      ? `<button class="ens" data-a="slot" data-v="${o.s + 1}"><span>${L`Ensuite`}${DP}<b>${EX[sv.alt].n}</b></span>${ico.sui}</button>`
      : '';
  const fini = `<button class="lien fin" data-a="finir">${L`Terminer la séance`}</button>`;
  const chips =
    z.alt.length > 1 && !w.fin && sl.data[0].some((q) => !q.done)
      ? btnVar(z.k, sl.alt, 'ouvrirw')
      : '';
  if (h && !h.list)
    return `<div class="scr sol">${entete(e.n, L`Échauffement`)}${visuel(id, L`Première fois`, L`Donne la charge que tu vises. L’app calcule tes montées.`, chips)}<div class="rangs"></div><div class="bas"><button class="gris" data-a="passerech">${L`Passer l’échauffement`}</button></div>${fini}<section class="panneau fixe"><div class="pt"><b>${L`Charge visée`}</b><span>${L`Série ${1}`}, ${deA(plage(z, 0))} ${L`reps`}</span></div>${repere(id, 0, z)}${charge(w.buf.kg, id)}<button class="gros" data-a="valider">${L`Préparer l’échauffement`}</button></section></div>`;
  if (h) {
    const j = h.list.findIndex((q) => !q.done);
    const rg = (q, i) =>
      `<div class="rang">${q.done ? ico.ok : '<i class="rond"></i>'}<div><b>${L`Montée ${i + 1}`}</b></div><strong>${fmtKg(q.kg)} kg × ${q.reps}</strong></div>`;
    return `<div class="scr sol">${entete(e.n, L`Échauffement avant ta série 1 à ${fmtKg(h.cible)} kg`)}${visuel(id, L`Monte en charge`, L`Reps explosives, sans forcer. Ces séries ne comptent pas dans tes progrès.`, chips)}<div class="rangs">${h.list.slice(0, j).map(rg).join('')}<div class="rang ici"><i class="rond"></i><div><b>${L`Montée ${j + 1}`}</b></div><em>${L`En cours`}</em></div>${h.list
      .slice(j + 1)
      .map((q, i) => rg(q, i + j + 1))
      .join(
        ''
      )}</div><div class="bas"><button class="gris" data-a="passerech">${L`Passer à la série 1`}</button></div>${fini}<section class="panneau fixe"><div class="pt"><b>${L`Montée ${j + 1} sur ${h.list.length}`}</b><span>${unite(e)}</span></div><div class="saisie">${charge(w.buf.kg, id)}${compte('reps', w.buf.reps)}</div>${bouton(L`Valider l’échauffement ${j + 1}`)}</section></div>`;
  }
  const a = serie(o),
    [lo, hi] = plage(z, o.i),
    q = conseilDe(o),
    nb = sl.data[o.x].length;
  const nomS = (y) =>
    z.ss ? `${EX[exId(o.s, y.x, y.i)].n} ${y.i + 1}` : L`Série ${y.i + 1}`;
  const rang = (y) => {
    const b = serie({ s: o.s, x: y.x, i: y.i }),
      idy = exId(o.s, y.x, y.i),
      c = EX[idy].c,
      g = conseilDe({ s: o.s, x: y.x, i: y.i }),
      pv = b.done ? null : proposition({ s: o.s, x: y.x, i: y.i });
    return `<button class="rang${b.done ? ' fait' : ''}" data-a="serie" data-x="${y.x}" data-v="${y.i}"><div><b>${nomS(y)}</b><span>${b.done ? (b.d ? '+ ' + b.d.map((m) => setTxt(idy, m)).join(', + ') : b.v && b.v !== sl.alt ? nomV(b.v) : L`Faite, touche 2 fois pour corriger`) : g && g.last ? L`Dernière fois : ${faitTxt(idy, g.last)}` : butTxt(z, idy, y.i)}</span></div><div class="rd"><strong>${b.done ? ico.ok + faitTxt(idy, b, false, false) : (g && g.up && pv === g.kg ? ico.up(18) : '') + (pv == null ? '' : kgTxt(c, pv))}</strong>${b.done || !(g && g.last) ? '' : `<span>${butTxt(z, idy, y.i)}</span>`}</div></button>`;
  };
  const l = ordre(sl),
    p = l.findIndex((y) => y.x === o.x && y.i === o.i);
  const fs = FINS[z.fin];
  let msg;
  const suit =
    o.i > 0 &&
    exId(o.s, o.x, o.i - 1) ===
      id; /* la série précédente utilise la même variante */
  if (w.fin) msg = `<p class="msg">${fs.msg}</p>`;
  else if (a.done)
    msg = w.retour
      ? ''
      : `<p class="msg">${L`Déjà faite. Rien ne change sans enregistrer.`}</p>`;
  else if (q && q.last)
    msg = `<div class="avant"><div><span>${L`Dernière séance ${jourC(q.last.t)}`}</span><b>${faitTxt(id, q.last)}</b></div>${!monte(e, uPlace(z, id)) ? '' : q.up ? `<div class="up">${ico.up(28)}<div><span>${L`Objectif atteint`}</span><b>${e.c === 'aide' && !q.last.kg ? L`Quitte la machine` : e.c === 'aide' ? L`Baisse à ${fmtKg(q.kg) + '\u00a0kg'}` : L`Passe à ${kgTxt(e.c, q.kg)}`}</b></div></div>` : `<div><span>${L`Pour monter`}</span><b>${z.mode === 'class' ? L`${seuil(z, o.i) + ' ' + UN(id)} partout` : hi + ' ' + UN(id)}</b></div>`}</div>`;
  else if (!monte(e, uPlace(z, id))) msg = ''; /* pas de charge à conseiller */
  else
    msg = `<p class="msg">${!suit && q ? L`Jamais fait à cet objectif avec cette variante : ajuste la charge.` : suit && z.mode === 'top' ? (e.c === 'aide' ? L`Un peu plus d’aide, pour tirer environ 10 % de moins.` : L`Environ 10 % de moins que la série précédente.`) : suit && z.mode === 'pyr' && !q ? L`Monte un peu la charge par rapport à la série précédente.` : suit ? L`Garde la même charge.` : !dernier(id, sien(z)) && dernier(id) ? (e.d ? L`Première fois dans ce programme : choisis une charge que tu peux tenir ${lo} secondes.` : e.c === 'aide' ? L`Première fois dans ce programme : choisis une aide qui te laisse 1 ou 2 reps en réserve.` : L`Première fois dans ce programme : choisis une charge qui te laisse 1 ou 2 reps en réserve.`) : e.d ? L`Première fois : choisis une charge que tu peux tenir ${lo} secondes.` : e.c === 'aide' ? L`Première fois : choisis une aide qui te laisse 1 ou 2 reps en réserve.` : L`Première fois : choisis une charge qui te laisse 1 ou 2 reps en réserve.`}</p>`;
  if (!w.fin && !a.done && !suit)
    msg = q ? msg + autreProg(id, o.i, z) : repere(id, o.i, z) + msg;
  if (w.retour)
    msg =
      `<div class="ann"><p class="msg">${a.done ? L`Déjà faite. Rien ne change sans enregistrer.` : L`Tu fais cette série avant les autres.`}</p><button class="lien" data-a="annulserie">${L`Annuler`}</button></div>` +
      msg;
  const titre = w.fin ? fs.titre((a.d || []).length + 1) : nomS(o);
  return `<div class="scr sol">${entete(e.n, [noteDe(z, id), ...consigne(z, id)].filter(Boolean).join('. '))}${w.fin && fs.avec ? visuel(fs.avec, EX[fs.avec].m, unite(e)) : visuel(id, e.m, unite(e), chips, vueCote(z, id))}<p id="dit" class="vh" role="status"></p><div class="rangs">${l.slice(0, p).map(rang).join('')}<div class="rang ici"><div><b>${titre}</b></div><em>${a.done && !w.fin ? L`En correction` : w.retour ? L`En avance` : L`En cours`}</em></div>${l
    .slice(p + 1)
    .map(rang)
    .join(
      ''
    )}</div>${w.fin ? '' : `${passees(id, z)}<div class="deux bas2"><button class="gris" data-a="plus">${L`Ajouter une série`}</button><button class="gris" data-a="moins" ${nb < 2 ? 'disabled' : ''}>${L`Retirer une série`}</button></div>`}${suite}${fini}<section class="panneau fixe"><div class="pt"><b>${titre}</b><span>${w.fin ? L`Max de reps` : L`Objectif : ${butTxt(z, id, o.i)}`}</span></div>${msg}${w.fin ? `<div class="saisie">${charge(w.buf.kg, id)}${compte('reps', w.buf.reps)}</div>` : saisie(id, uPlace(z, id), z, w.buf, '')}${a.done && !w.fin ? `<button class="gros" data-a="valider">${L`Enregistrer la correction`}</button>` : bouton(w.fin ? fs.valider : `<span id="rec">${etiq()}</span>`)}${w.fin ? `<button class="gris" data-a="stopfin">${L`Finir sans continuer`}</button>` : ''}</section></div>`;
}
function msgRepos(r) {
  const z = slotW(r.s),
    a = serie(r),
    id = exId(r.s, r.x, r.i),
    c = EX[id].c,
    [, hi] = plage(z, r.i),
    sets = W().slots[r.s].data[r.x].filter(
      (q, i) => q.done && exId(r.s, r.x, i) === id
    );
  if (!monte(EX[id], uPlace(z, id))) return '';
  const n =
    z.mode === 'class'
      ? conseil(z, c, sets, 0, S.reg)
      : conseil(z, c, W().slots[r.s].data[r.x].slice(0, r.i + 1), r.i, S.reg);
  if (n.up && c === 'aide' && !a.kg)
    return `<p class="msg fort">${ico.up(22)}${L`Tu n’as plus besoin d’aide : passe aux tractions sans machine`}</p>`;
  if (n.up)
    return `<p class="msg fort">${ico.up(22)}${L`Objectif atteint, ${kgTxt(c, n.kg)} la prochaine fois`}</p>`;
  if (z.mode === 'class')
    return `<p class="msg">${sets.length < z.s.length ? L`${seuil(z, r.i) + ' ' + UN(id)} ou plus à chaque série, et la charge monte` : L`Même charge la prochaine fois, vise ${seuil(z, r.i) + ' ' + UN(id)} partout`}</p>`;
  return `<p class="msg">${L`Même charge la prochaine fois, vise ${hi + ' ' + UN(id)}`}</p>`;
}
/* après une correction, la charge de la série suivante peut changer */
function corrige() {
  $('#cm').innerHTML = msgRepos(W().rest.ref);
  remplir();
  const [, d, , , kg] = prochain(),
    e = $('#sk');
  if (e) {
    e.innerHTML = enGrand(kg || d);
    e.className = /long( tres)?/.exec(taille(kg || d))?.[0] || '';
  }
  garder();
}
const TOUR = 1068.2;
/* « 40 kg par côté » en grand déborderait : « par côté » passe dessous, en petit */
const enGrand = (t) => t.replace(/^([\d.,]+ kg) (.+)$/, '$1 <small>$2</small>');
/* la taille suit la partie écrite en grand : « 102,5 kg » est plus long que « 40 kg » */
const taille = (t) => {
  const g = (/^[\d.,]+ kg(?= )/.exec(t) || [t])[0].length;
  return g > 14 ? ' class="long tres"' : g > 7 ? ' class="long"' : '';
};
function pRest() {
  revenir();
  const w = W(),
    r = w.rest,
    f = r.ref,
    [t, d, n, reps, kg] = prochain(),
    z = f.s == null ? null : slotW(f.s),
    lib = f.s == null;
  if (S.reg.son && !S.averti) {
    S.averti = 1;
    r.avert = 1;
    garder();
  }
  return `<div class="scr repos${r.avert && S.reg.son ? ' avec-avis' : ''}"><header><button class="ret" data-a="voirseance" aria-label="${L`Voir la séance`}">${ico.ret}</button><div><h1 id="pt">${L`Pause`}</h1><p>${L`Depuis`} <b id="dps"></b></p></div><button class="tout" data-a="plan">${L`Voir tout`}</button></header>
  <div class="cad"><svg viewBox="0 0 360 360" aria-hidden="true"><circle class="fond" cx="180" cy="180" r="154"/><circle cx="180" cy="180" r="170" class="piste"/><circle id="arc" cx="180" cy="180" r="170" stroke-dasharray="${TOUR}" transform="rotate(-90 180 180)"/></svg><b id="tps" role="timer"></b></div><div class="cadr"><button class="gris" data-a="sec" data-v="-15" aria-label="${L`15 secondes de moins`}">− 15 s</button><button class="gris" data-a="sec" data-v="15" aria-label="${L`15 secondes de plus`}">+ 15 s</button></div>
  ${lib ? '' : V.corr ? `<section class="corr"><div class="pt"><b>${z.ss ? L`Corriger ${EX[exId(f.s, f.x, f.i)].n.toLowerCase() + ' ' + (f.i + 1)}` : L`Corriger la série ${f.i + 1}`}</b><span>${butTxt(z, exId(f.s, f.x, f.i), f.i)}</span></div>${saisie(exId(f.s, f.x, f.i), uSerie(EX[exId(f.s, f.x, f.i)], serie(f)), z, serie(f), 'c')}<div id="cm">${msgRepos(f)}</div><div class="cactions"><button class="gris" data-a="annulercorr">${L`Annuler`}</button><button class="gris" data-a="corr">${L`Enregistrer la correction`}</button></div></section>` : f.warm ? '' : `<section class="faite">${ico.ok}<div><b>${z.ss ? EX[exId(f.s, f.x, f.i)].n + ' ' + (f.i + 1) : exId(f.s, f.x, f.i) !== exId(w.cur.s, w.cur.x, w.cur.i) ? EX[exId(f.s, f.x, f.i)].n + ', ' + L`Série ${f.i + 1}`.toLowerCase() : L`Série ${f.i + 1}`}${DP}${faitTxt(exId(f.s, f.x, f.i), serie(f))}</b><div id="cm">${msgRepos(f)}</div></div><button class="lien" data-a="corr">${L`Corriger`}</button></section>`}
  <section class="panneau suite"><div class="pt"><span>${!lib && f.s !== w.cur.s ? `<b class="neuf">${L`Nouvel exercice`}</b>` : L`Ensuite, ${t.toLowerCase()}`}</span>${reps ? `<b>${reps}</b>` : ''}</div><h2>${n}</h2><div class="sv"><strong id="sk"${taille(kg || d)}>${enGrand(kg || d)}</strong>${anim(exId(w.cur.s, w.cur.x, w.cur.i), '', vueCote(slotW(w.cur.s), exId(w.cur.s, w.cur.x, w.cur.i)))}</div></section>
  <div class="bas colle">${r.avert && S.reg.son ? `<p class="avert">${L`Garde l’écran allumé : téléphone verrouillé, l’alarme ne sonne pas.`}</p>` : ''}<button class="gros" data-a="finpause">${L`Fin de pause, je commence`}</button></div></div>`;
}
function pPlan() {
  const w = W(),
    z = sea(w.sid),
    tot = w.slots.reduce(
      (a, sl) => a + sl.data.reduce((b, d) => b + d.length, 0),
      0
    ),
    h = echauffe(w.cur.s);
  const bloc = (sl, s) =>
    `<div${sl.data.length > 1 ? ' class="grp"' : ''}>` +
    sl.data
      .map((d, x) => {
        const id = exId(s, x),
          c = EX[id].c,
          q = slotW(s);
        return `<button class="pb" data-a="slot" data-v="${s}"><div class="pn"><b>${EX[id].n}</b><span>${q.ss ? L`superset, repos ${texteRepos(q.r)}` : L`repos ${texteRepos(q.r)}`}</span></div><div class="pc">${d
          .map((y, i) => {
            const o = { s, x, i },
              on =
                !h &&
                w.cur.s === s &&
                w.cur.x === x &&
                w.cur.i === i &&
                !y.done,
              k = y.done ? y.kg : proposition(o),
              g = !y.done && conseilDe(o),
              l = plage(q, i);
            return `<i class="${y.done ? 'f' : on ? 'on' : ''}"><b>${y.done ? setTxt(exId(s, x, i), y) : k == null ? L`À choisir` : (g && g.up && g.kg === k ? '↑ ' : '') + (c === 'aide' && k ? L`Aide ${fmtKg(k)}` : !c ? valTxt(id, EX[id], uPlace(q, id), l[0]) : sansKg(c) ? kgCourt(c, k) : kgCourt(c, k) + ' kg')}</b><small>${y.done ? ico.ok + (y.d ? '+ ' + y.d.map((m) => m.reps).join(' + ') + ' ' + L`reps` : y.v && y.v !== sl.alt ? nomV(y.v).split(' ')[0].toLowerCase() : c === 'aide' && y.kg ? L`d’aide, fait` : L`fait`) : !c && l[0] === l[1] && !q.al ? '' : butTxt(q, id, i)}</small></i>`;
          })
          .join('')}</div></button>`;
      })
      .join('') +
    '</div>';
  return `<div class="scr"><header class="bande"><div class="hl"><button class="ret" data-a="quitplan" aria-label="${L`Retour`}">${ico.ret}</button>${w.rest ? `<button class="pill" data-a="versrepos" id="pill">${pilule()}</button>` : `<span id="chr">${mmss(Math.floor(ecoule(w) / 1000))}</span>`}</div><h1>${z.n}</h1><p>${L`${plur(tot - reste(), 'série')} sur ${tot}`}${h && h.list ? ', ' + L`échauffement en cours` : ''}</p></header>
  <div class="plan">${w.slots.map(bloc).join('')}</div><p class="note">${L`Touche un exercice pour y aller.`}</p><button class="lien fin" data-a="finir">${L`Terminer la séance`}</button><div class="bas colle"><button class="gros" data-a="quitplan">${w.rest ? L`Retour à la pause` : L`Retour à ma série`}</button></div></div>`;
}
const MOTS = ['Aucune', 'Une', 'Deux', 'Trois', 'Quatre', 'Cinq', 'Six'];
/* 6 séances sans export : on le propose dans le bilan */
/* rappel : dernière sauvegarde vieille de plus d'une semaine (ou aucune, une semaine après le début) et du nouveau depuis ; « Plus tard » le repousse d'un jour */
const rappel = () => {
  const n = Date.now(),
    debut = S.exp || (S.hist.length ? S.hist[0].t : S.mod),
    neuf =
      S.hist.some((h) => h.t + (h.dur || 0) * 1000 > S.exp) ||
      (S.mod > S.exp && S.progs.length > 0);
  return neuf && n - debut > 7 * JOUR && n - S.plus > JOUR;
};
const etatSauv = () =>
  S.exp
    ? L`Ta dernière sauvegarde date du ${new Date(S.exp).toLocaleDateString(LOCALE, { day: 'numeric', month: 'long' })}.`
    : L`Rien n’est encore sauvegardé.`;
/* carte des muscles de la séance, de face et de dos */
function corps2(h) {
  const m = parMuscle(h.ex, TRAVAIL),
    cl = (k) => (m[k] ? (m[k].d ? 'mp' : 'ms') : 'm0');
  const vue = (v, n) =>
    `<figure><svg viewBox="0 0 292.4 408" aria-hidden="true"><clipPath id="cl${v}"><path d="${CORPS[v].c}"/></clipPath><path class="fd" d="${CORPS[v].c}"/><g clip-path="url(#cl${v})">${Object.keys(
      CORPS[v]
    )
      .filter((k) => k !== 'c')
      .map(
        (k) =>
          `<g class="${cl(k)}"><path transform="translate(146.2)" d="${CORPS[v][k]}"/><path transform="translate(146.2) scale(-1 1)" d="${CORPS[v][k]}"/></g>`
      )
      .join(
        ''
      )}</g><path class="ct" d="${CORPS[v].c}"/></svg><figcaption>${n}</figcaption></figure>`;
  const l = Object.keys(m).sort((a, b) => m[b].d - m[a].d || m[b].i - m[a].i),
    li = (k, q) =>
      `<li><i class="${q ? 'mp' : 'ms'}"></i><span>${MUSCLES[k]}</span><b>${plur(q ? m[k].d : m[k].i, 'série')}</b></li>`;
  const p = l.filter((k) => m[k].d),
    s = l.filter((k) => !m[k].d);
  if (!l.length) return '';
  return `<section class="musc"><h2>${L`Muscles travaillés`}</h2><div class="corps2">${vue('face', L`Face`)}${vue('dos', L`Dos`)}</div><h3>${L`Principaux`}</h3><ul>${p.map((k) => li(k, 1)).join('')}</ul>${s.length ? `<h3>${L`Secondaires`}</h3><ul>${s.map((k) => li(k, 0)).join('')}</ul>` : ''}</section>`;
}
function pBilan() {
  const h = S.hist[V.i];
  const LI = () =>
    h.ex.map((e, ie) => {
      const k = slotDe(e.k) || LIBRE,
        c = EX[e.id].c,
        pl = places(e),
        autre = e.o && slotDe(e.k) && !comparable(e, k),
        sur = monte(EX[e.id], uSerie(EX[e.id], premiere(pl))),
        u = Array.from(pl, (q, i) =>
          q && !autre ? conseil(k, c, pl, i, S.reg, !sur) : { up: false }
        ),
        up = u
          .map((q, i) => (q.up && i < k.s.length ? i : -1))
          .filter((i) => i >= 0);
      return {
        up: up.length,
        h: `<div class="bl"><button class="lien corrh" data-a="hcorr" data-v="${ie}" aria-label="${L`Corriger`}, ${EX[e.id].n}">${L`Corriger`}</button><b>${EX[e.id].n}</b><span>${maj(
          liste(
            c,
            e.s.map((q) => vueSerie(EX[e.id], q)),
            (q) =>
              setTxt(e.id, q) +
              (q.d ? ' + ' + q.d.map((m) => m.reps).join(' + ') : ''),
            ',  '
          )
        )}</span>${e.s.some((q) => q.int != null) ? `<span class="mo">${L`Intensité ressentie : ${e.s.map((q) => (q.int == null ? '–' : q.int)).join(', ')} sur 10`}</span>` : ''}${moy(e)}${up.length ? `<strong>${ico.up(20)}${k.mode === 'class' ? L`Toutes les séries : ${kgTxt(c, u[0].kg)}` : up.map((i) => L`Série ${i + 1}` + DP + kgTxt(c, u[i].kg)).join(', ')}</strong>` : autre || !sur ? '' : `<em>${EX[e.id].d ? L`Même charge, tiens plus longtemps` : L`Mêmes charges, vise plus de reps`}</em>`}</div>`
      };
    });
  let li, n;
  const ns = h.ex.reduce((a, e) => a + e.s.length, 0),
    mes = h.tw > 0 || h.tp > 0,
    aut = Math.max(0, h.dur - h.tw - h.tp);
  const tps = mes
    ? `<section class="temps"><div class="barre"><i class="t" style="flex:${h.tw}"></i><i class="p" style="flex:${h.tp}"></i><i style="flex:${aut}"></i></div><div class="tl"><div><span><i class="t"></i>${L`Travail`}</span><b>${mmss(h.tw)}</b></div><div><span><i class="p"></i>${L`Pauses`}</span><b>${mmss(h.tp)}</b></div><div><span><i></i>${L`Autre`}</span><b>${mmss(aut)}</b></div></div></section>`
    : '';
  const moy = (e) => {
    const w = e.s.filter((q) => q.w != null),
      p = e.s.filter((q) => q.p != null),
      m = (l, k) => mmss(l.reduce((a, q) => a + q[k], 0) / l.length);
    return w.length
      ? `<span class="mo">${p.length ? L`Série ${m(w, 'w')}, pause ${m(p, 'p')} en moyenne` : L`Série ${m(w, 'w')} en moyenne`}</span>`
      : '';
  };
  li = LI();
  n = li.filter((q) => q.up).length;
  return `<div class="scr"><header class="bande haut"><p>${nomH(h)}, ${jourL(h.t)}</p><h1>${n ? (LANGUE === 'fr' ? `${MOTS[n] || n} charge${n > 1 ? 's' : ''} à monter la prochaine fois` : plur(n, 'charge à monter la prochaine fois')) : h.ex.some((e) => monte(EX[e.id], uSerie(EX[e.id], e.s[0]))) ? L`Mêmes charges la prochaine fois` : L`Séance enregistrée`}</h1><p>${duree(h.dur)}, ${plur(ns, 'série')}</p></header>${tps}${corps2(h)}<h2 class="tb">${L`Exercices`}</h2><div class="bls">${li.map((q) => q.h).join('')}</div>${V.neuf && rappel() ? `<section class="sauv"><b>${L`Pense à sauvegarder`}</b><p>${etatSauv()} ${L`Garde une copie dans iCloud ou ailleurs.`}</p><button class="gris" data-a="exporter">${L`Sauvegarder`}</button></section>` : ''}<div class="bas"><button class="gros" data-a="nav" data-v="${V.neuf ? 'acc' : 'hist'}">${V.neuf ? L`Retour à l’accueil` : L`Retour à l’historique`}</button><button class="lien fin" data-a="suppr" data-v="${V.i}">${L`Supprimer cette séance`}</button></div></div>`;
}
/* correction d'une séance terminée, comme dans la version perso : les séries et leurs baisses en liste, rien n'est écrit avant « Enregistrer ».
   Les charges proposées se calculent depuis l'historique, donc la séance suivante suit la valeur corrigée. */
let CH = null;
function ouvrirCorrection(i, ie) {
  const h = S.hist[i],
    e = h.ex[ie],
    x = EX[e.id],
    l = [];
  e.s.forEach((q, n) => {
    const t = (q.i == null ? n : q.i) + 1;
    [q, ...(q.d || [])].forEach((m, k) => {
      const v = vueSerie(x, m);
      l.push({
        ref: m,
        t: k
          ? L`Série ${t}` + ', ' + L`Dégressive, baisse ${k}`.toLowerCase()
          : L`Série ${t}`,
        kg: v.kg,
        reps: m.reps,
        ...(k ? {} : { u: m.u, sec: m.sec, m: m.m, int: m.int })
      });
    });
  });
  CH = { id: e.id, l, j: 0, z: slotDe(e.k) };
  ouvrir({
    html: `<h2>${L`Corriger ${x.n}`}</h2><p>${L`Touche la série à corriger.`}</p><div id="hsaisie">${saisieCorrection()}</div><div class="hbas"><button class="gros" data-a="henr">${L`Enregistrer la correction`}</button><button class="gris" data-a="mno">${L`Annuler`}</button></div>`
  });
}
const ligneCorrection = (q) =>
  `<span>${q.t}</span><b>${setTxt(CH.id, { ...q, kg: q.kg || 0 })}</b>`;
function saisieCorrection() {
  const q = CH.l[CH.j],
    id = CH.id;
  return `<div class="hliste">${CH.l.map((x, j) => `<button data-a="hserie" data-v="${j}" aria-pressed="${j === CH.j}">${ligneCorrection(x)}</button>`).join('')}</div>${saisie(id, uSerie(EX[id], q), CH.z, q, 'h')}`;
}
const majLigne = () => {
  const b = $('.hliste [aria-pressed=true]');
  if (b) b.innerHTML = ligneCorrection(CH.l[CH.j]);
};
const montrerSerie = (j) => {
  CH.j = j;
  $('#hsaisie').innerHTML = saisieCorrection();
  $('.hliste [aria-pressed=true]').focus();
};
/* la case en cours doit contenir une charge et une valeur possibles avant de changer de série ou d'enregistrer */
function chargeLisible() {
  const q = CH.l[CH.j],
    c = EX[CH.id].c;
  if (c && !sansKg(c) && !(q.kg != null && (q.kg > 0 || zero(c)))) {
    refuser(
      $('#hkg'),
      zero(c)
        ? L`Entre une charge, ou 0.`
        : L`Entre une charge au-dessus de 0 kg.`
    );
    return false;
  }
  if (!(q.reps > 0)) {
    const f = $('#hv-reps');
    if (f) refuser(f, refusValeur(f, CH.id));
    return false;
  }
  return true;
}
/* chaque charge anormale est confirmée à son tour ; q.sur retient celle qui l'a été */
function enregistrerCorrection() {
  if (!chargeLisible()) return;
  const x = EX[CH.id],
    c = x.c,
    lv = sansKg(c),
    j =
      lv || !c
        ? -1
        : CH.l.findIndex(
            (q) =>
              q.kg !== q.ref.kg && q.sur !== q.kg && suspect(q.kg, q.ref.kg, c)
          );
  /* biome-ignore format: single-line layout asserted by tests/alerte.test.js */
  if (j >= 0) { const q = CH.l[j], html = $('#modale .feuille').innerHTML, retour = () => { ouvrir({ html }); montrerSerie(j); }; return ouvrir({ inverse: 1, t: L`${fmtKg(q.kg)} kg, c’est bien ça ?`, p: q.t + ' : ' + L`Tu avais validé ${fmtKg(q.ref.kg)} kg.`, ok: L`Oui, ${fmtKg(q.kg)} kg`, no: L`Corriger`, fn: () => { q.sur = q.kg; retour(); enregistrerCorrection(); }, non: retour }); }
  for (const q of CH.l) {
    if (lv) {
      if (q.kg) q.ref.lv = q.kg;
    } else if (c) q.ref.kg = q.kg;
    q.ref.reps = q.reps;
    for (const k of ['sec', 'm', 'int'])
      if (q[k] != null) q.ref[k] = q[k];
      else delete q.ref[k];
  }
  CH = null;
  fermer();
  garder();
  dessiner(false);
}
function pHist() {
  if (!S.hist.length)
    return `<div class="scr"><div class="page"><h1>${L`Historique`}</h1><div class="rienh"><img src="${img('squat')}" alt=""><b>${L`Rien pour l’instant`}</b><p>${L`Après ta première séance, tu verras ici tes charges, tes progrès et la charge conseillée pour la fois suivante.`}</p></div></div>${nav('hist')}</div>`;
  const vus = [...new Set(S.hist.flatMap((h) => h.ex.map((e) => e.id)))];
  if (!vus.includes(FX)) FX = S.hist[S.hist.length - 1].ex[0].id;
  const pts = [];
  S.hist.forEach((h, i) => {
    const e = h.ex.find((q) => q.id === FX);
    if (e) pts.push({ i, t: h.t, s: places(e), k: e.k, sid: h.sid });
  });
  const x = EX[FX],
    c = x.c,
    der = pts[pts.length - 1],
    sl = slotDe(der.k) || LIBRE,
    fait = premiere(der.s),
    u = uSerie(x, fait),
    dur = monte(x, u);
  /* ce qui se suit dans le temps : la charge, le niveau ou la hauteur ; sans charge, le temps, la distance ou les calories de la série 1 */
  const vk = (q) => (c ? q.kg || 0 : q.reps),
    un = pts.filter((q) => q.s[0] && (c || uSerie(x, q.s[0]) === u)),
    cb = un.length ? un : pts,
    l = cb.slice(-10),
    v = l.map((q) => vk(premiere(q.s))),
    fin = v[v.length - 1],
    dif = r2(fin - vk(premiere(cb[0].s)));
  const tot = (k) =>
      c === 'elastique' ? niveauTxt(k) : c ? kgTxt(c, k) : valTxt(FX, x, u, k),
    bref = (k) =>
      c === 'elastique'
        ? k + '/5'
        : c
          ? fmtKg(k)
          : u === 's'
            ? mmss(k)
            : u === 'm' && enKm(x, FX)
              ? fmtKg(k / 1000)
              : String(k);
  const mx = Math.max(...v, 1),
    larg = Math.min(46, 340 / l.length - 6),
    X = (i) => 10 + i * (340 / l.length) + (340 / l.length - larg) / 2,
    H = (k) => (k / mx) * 150;
  const pile = (k, i) => {
    const d = c && !sansKg(c) ? cote(x, k) : null,
      X0 = X(i),
      gain = c && c !== 'aide' && i ? Math.max(0, k - v[i - 1]) : 0;
    let y = 184;
    const bloc = (kg, f) => {
      y -= H(kg);
      return `<rect x="${X0}" y="${y}" width="${larg}" height="${H(kg)}" fill="${f}" stroke="var(--fond)" stroke-width="2"/>`;
    };
    return (
      (d
        ? (c === 'barre' ? bloc(20, '#8f9aa4') : '') +
          d
            .map((q) => bloc(c === 'disques_cote' ? q : q * 2, 'var(--pile)'))
            .join('')
        : k
          ? bloc(k, 'var(--pile)')
          : '') +
      (gain
        ? `<rect x="${X0}" y="${y}" width="${larg}" height="${Math.max(5, H(gain))}" fill="var(--c)"/>`
        : '') +
      (l.length < 7 || i === 0 || i === l.length - 1
        ? `<text class="n" x="${X0 + larg / 2}" y="${y - 8}" text-anchor="middle">${bref(k)}</text>`
        : '')
    );
  };
  const tick = l
    .map((q, i) => i)
    .filter((i) => l.length < 5 || i % Math.ceil(l.length / 4) === 0);
  const nl = V.nl || 12,
    nm = V.nm || 40,
    vues = pts.slice().reverse().slice(0, nl),
    ns = Math.max(3, sl.s.length, ...vues.map((q) => q.s.length)),
    col = Array.from({ length: ns }, (_, i) => i),
    d0 = sl.k
      ? dernierIci(FX, sl)
      : dernier(FX); /* null : l'objectif a changé, aucune charge à reprendre */
  /* trois séries par ligne ; les suivantes passent dessous, alignées */
  const cs = col.map((i) =>
      d0 && i < Math.max(3, sl.s.length)
        ? conseil(sl, c, d0.s, i, S.reg, !dur)
        : null
    ),
    cases = (g) =>
      col.map((i) => (i && i % 3 === 0 ? '<span></span>' : '') + g(i)).join('');
  const cel = (q) =>
    q ? (c ? setTxt(FX, q) : valTxt(FX, x, uSerie(x, q), q.reps)) : '';
  const ecart =
    c === 'elastique'
      ? String(Math.abs(dif))
      : c === 'hauteur'
        ? Math.abs(dif) + ' cm'
        : c
          ? fmtKg(Math.abs(dif)) + ' kg'
          : valTxt(FX, x, u, Math.abs(dif));
  return `<div class="scr"><div class="page"><h1>${L`Historique`}</h1><div class="sel"><select id="fx" aria-label="${L`Exercice`}">${vus.map((id) => `<option value="${id}" ${id === FX ? 'selected' : ''}>${EX[id].n}</option>`).join('')}</select><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--texte)" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9l8 8 8-8"/></svg></div>
  <div class="grand"><div><span>${!un.length ? (c ? L`Dernière charge` : L`Dernière séance`) : c === 'aide' ? L`Aide en série 1` : L`Série ${1}`}</span><b>${c === 'aide' ? fmtKg(fin) + ' kg' : enGrand(tot(fin))}</b></div>${cb.length > 1 ? `<div class="dr"><strong>${dif > 0 ? '+' : dif < 0 ? '−' : ''}${ecart}</strong><span>${L`depuis le ${jourC(cb[0].t)}`}</span></div>` : ''}</div>
  <svg class="graph" viewBox="0 0 370 214" role="img" aria-label="${c ? L`Charge de la série 1 au fil des séances` : L`Résultat de la série 1 au fil des séances`}">${v.map(pile).join('')}<path d="M0 184H370" stroke="var(--texte)" stroke-width="3"/>${tick.map((i) => `<text x="${X(i) + larg / 2}" y="206" text-anchor="middle">${jourC(l[i].t)}</text>`).join('')}</svg>
  ${c && c !== 'aide' && l.length > 1 ? `<p class="aide sous">${L`En rouge, ce que tu as gagné depuis la séance d’avant.`}</p>` : ''}<div class="tab"><div class="th"><span>${L`Séance`}</span>${cases((i) => `<span>${L`Série ${i + 1}`}</span>`)}</div>${!c ? '' : `<div class="tp"><span>${L`Prochaine`}</span>${d0 ? cases((i) => (cs[i] ? `<span class="${cs[i].up ? 'u' : ''}">${cs[i].up ? '↑ ' : ''}${kgCourt(c, cs[i].kg)}${sansKg(c) ? '' : ' kg'}</span>` : '<span></span>')) : `<span style="grid-column:2/-1">${L`À choisir`}</span>`}</div>`}${vues.map((q) => `<button class="tr" data-a="bilan" data-v="${q.i}"><span>${jourC(q.t)}</span>${cases((i) => `<span>${cel(q.s[i])}</span>`)}</button>`).join('')}</div>${pts.length > nl ? `<button class="gris suite2" data-a="suiteH" data-v="nl" data-i="12">${L`Voir la suite`}</button>` : ''}
  <h2>${L`Séances`}</h2>${S.hist
    .map((h, i) => [h, i])
    .reverse()
    .slice(0, nm)
    .map(
      ([h, i]) =>
        `<button class="se" data-a="bilan" data-v="${i}"><b>${nomH(h)}</b><span>${jourC(h.t)}, ${duree(h.dur)}</span>${ico.sui}</button>`
    )
    .join(
      ''
    )}${S.hist.length > nm ? `<button class="gris suite2" data-a="suiteH" data-v="nm" data-i="40">${L`Voir la suite`}</button>` : ''}</div>${nav('hist')}</div>`;
}
function pReg() {
  const g = S.reg,
    st = (k, n) =>
      `<div class="opt"><span>${n}</span><button class="pm" data-a="pas" data-k="${k}" data-v="-1" aria-label="${L`Diminuer, ${n}`}">−</button><b>${k === 'aide' ? '−' : '+'}${fmtKg(g[k])} kg</b><button class="pm" data-a="pas" data-k="${k}" data-v="1" aria-label="${L`Augmenter, ${n}`}">+</button></div>`;
  const sw = (k, n) =>
    `<button class="opt" role="switch" aria-checked="${g[k]}" data-a="bascule" data-v="${k}"><span>${n}</span><i class="sw"><i></i></i></button>`;
  return `<div class="scr"><div class="page"><h1>${L`Paramètres`}</h1><label class="txt">${L`Ton prénom`}<input id="nom" type="text" maxlength="20" autocomplete="given-name" autocapitalize="words" enterkeyhint="done" value="${g.nom}"></label><p class="aide">${L`Il s’affiche sur l’accueil.`}</p><h2>${L`Langue`}</h2><div role="radiogroup" aria-label="${L`Langue`}">${Object.entries(
    LANGUES
  )
    .map(
      ([k, t]) =>
        `<button class="rad" role="radio" lang="${k}" aria-checked="${LANGUE === k}" data-a="langue" data-v="${k}"><i></i><span>${t}</span></button>`
    )
    .join('')}</div><h2>${L`Personnage des images`}</h2><div class="deux">${[
    ['h', L`Homme`],
    ['f', L`Femme`]
  ]
    .map(
      (q) =>
        `<button class="perso" data-a="sexe" data-v="${q[0]}" aria-pressed="${g.sexe === q[0]}"><img src="img/squat_${q[0]}.webp" alt=""><span>${q[1]}</span></button>`
    )
    .join('')}</div>
  <h2>${L`Quand l’objectif est atteint`}</h2>${st('barre', L`Barre, disques ou lest`)}${st('haltere', L`Par haltère`)}${st('machine', L`Machine à poids`)}${st('aide', L`Aide aux tractions`)}<h2>${L`Ton poids`}</h2><p class="aide">${L`Il sert à calculer les tractions lestées et assistées.`}</p>${champ('poids', g.poids ? fmtKg(g.poids) : '')}<h2>${L`Pendant la séance`}</h2>${sw('ech', L`Séries d’échauffement`)}${sw('son', L`Alarme en fin de pause`)}${g.son ? sw('fort', L`Sonner même en mode silencieux`) : ''}${sw('eveil', L`Garder l’écran allumé`)}<p class="aide sous">${L`Téléphone verrouillé, l’alarme ne peut pas sonner : garde l’écran allumé. Il s’éteint quand même après 10 minutes sans toucher.`}${g.fort ? ' ' + L`En mode silencieux, l’alarme peut couper ta musique un instant.` : ''}</p>${g.son ? `<button class="gris" data-a="essai">${L`Tester l’alarme`}</button>` : ''}
  <h2>${L`Sauvegarde`}</h2><p class="aide">${L`Un seul fichier garde tous tes programmes, tes charges, ta progression et tes réglages. Restaure-le ici si tu changes d’appareil ou si tu réinstalles l’app.`}</p><p class="aide">${etatSauv()}</p><div class="deux"><button class="gris" data-a="exporter">${L`Sauvegarder`}</button><button class="gris" data-a="importer">${L`Restaurer`}</button></div><button class="lien fin" data-a="nouveautes">${L`Version ${VERSION}`}, ${min1(L`Nouveautés`)}</button></div>${nav('reg')}</div>`;
}
/* ce qui distingue un écran d'un autre : s'il change, on anime le passage */
let AFF = null;
function ecran() {
  const w = W(),
    p = V.p,
    sid =
      p === 'voir'
        ? V.v
        : V.s
          ? V.s + (V.k || '')
          : p === 'bilan'
            ? S.hist[V.i].sid
            : ['set', 'rest', 'plan'].includes(p)
              ? w.sid
              : null,
    s = p === 'set' ? w.cur.s : 0;
  return {
    p,
    sid,
    s,
    neuf: V.neuf,
    carte: V.carte,
    k: [p, sid, s, V.id || '', p === 'bilan' ? V.i : ''].join()
  };
}
function dessiner(...haut0) {
  if (FIGE) {
    FIGE.suite = haut0;
    return;
  }
  const [haut] = haut0;
  if (['set', 'rest', 'plan'].includes(V.p) && !W()) V = { p: DEPART };
  if (V.p === 'rest' && !W().rest) V = { p: 'set' };
  /* fin de séance : l'encart s'ouvre sur le dernier écran, le résumé vient après */
  if (V.fete) {
    const f = V.fete;
    delete V.fete;
    return EncartFin.montrer(f).then(() => dessiner());
  }
  const p = {
    acc: pAccueil,
    home: pHome,
    voir: pVoir,
    set: pSet,
    rest: pRest,
    plan: pPlan,
    bilan: pBilan,
    hist: pHist,
    reg: pReg,
    ...ECRANS_E
  }[V.p];
  const avant = AFF,
    ici = ecran();
  AFF = ici;
  const f = document.activeElement,
    choix =
      f && f.closest('#app') && f.dataset.a
        ? { ...f.dataset, gros: f.matches('.gros') }
        : null;
  const bouger =
    avant && avant.k !== ici.k && haut !== false && !calme
      ? passage(avant, ici)
      : null;
  $('#app').innerHTML = p();
  animer();
  viser(avant && avant.k !== ici.k, choix);
  if (haut !== false) window.scrollTo(0, 0);
  Aide3D.proposer(
    premiereSerie() ? $('.vis .an') : null,
    W() && W().t,
    L`Astuce : fais glisser un doigt sur le personnage pour le voir sous un autre angle.`,
    calme
  );
  Defile.poser();
  teinter();
  battre();
  if (bouger) bouger();
  if (finBlocs) finBlocs();
  if (bouger && ici.neuf) finBlocs = blocs();
}
/* tant qu'aucune série n'est validée : l'aide montre que le personnage se tourne du doigt */
const premiereSerie = () => {
  const w = W();
  return (
    V.p === 'set' &&
    !w.fin &&
    !w.retour &&
    w.cur.i === 0 &&
    !echauffe(w.cur.s) &&
    !w.slots.some((s) => s.data.some((d) => d.some((q) => q.done)))
  );
};
/* l'écran est refait à chaque affichage : la sélection (VoiceOver, clavier) reste sur le même bouton, ou va au titre d'un nouvel écran */
function viser(neuf, c) {
  if (!neuf && !c) return;
  const l = neuf
      ? []
      : [...document.querySelectorAll('#app [data-a]:not(:disabled)')],
    e =
      l.find((b) =>
        ['a', 'v', 'k', 'x', 'i'].every((q) => b.dataset[q] === c[q])
      ) ||
      (!neuf && c.gros && l.filter((b) => b.matches('.gros')).pop()) ||
      $('#app h1');
  if (e) {
    if (e.matches('h1')) e.tabIndex = -1;
    e.focus({ preventScroll: true });
  }
}
const teinter = () =>
  Pont.teinte(
    document.documentElement.classList.contains('nuit') ? '#000000' : '#161616'
  );
window.teinterEcran = teinter;
/* fenêtres */
function ouvrir(m) {
  M = m;
  m.t0 = performance.now();
  const d = $('#modale');
  d.innerHTML = m.html
    ? `<div class="feuille" tabindex="-1" autofocus>${m.html}</div>`
    : `<div class="feuille" tabindex="-1" autofocus><h2>${m.t}</h2><p>${m.p}</p><button class="gros" data-a="${m.inverse ? 'mno' : 'mok'}">${m.inverse ? m.no : m.ok}</button><button class="gris" data-a="${m.inverse ? 'mok' : 'mno'}">${m.inverse ? m.ok : m.no || L`Annuler`}</button>${m.alt ? `<button class="lien fin" data-a="malt">${m.alt}</button>` : ''}</div>`;
  d.setAttribute('role', m.html ? 'dialog' : 'alertdialog');
  d.setAttribute('aria-labelledby', 'mt');
  d.querySelector('h2').id = 'mt';
  d.hidden = false;
  if (!d.open) d.showModal();
  animer();
}
/* ce qui a changé : une fois après chaque mise à jour, jamais par-dessus une séance en cours ; à relire depuis Paramètres */
function montrerNouveautes(l, titre) {
  ouvrir({
    html: `<h2>${titre}</h2>${l.map((n) => `<h3>${L`Version ${n.v}`}</h3><ul>${n.l.map((t) => `<li>${t}</li>`).join('')}</ul>`).join('')}<button class="gros" data-a="mno">${L`Compris`}</button>`
  });
}
function annoncer() {
  if (S.vu === VERSION || W()) return;
  const l = nouveautesDepuis(S.vu);
  S.vu = VERSION;
  garder();
  if (l.length) montrerNouveautes(l, L`L’app a été mise à jour`);
}
function fermer() {
  M = null;
  const d = $('#modale');
  rangerFeuille(d);
  d.close();
  d.hidden = true;
  d.innerHTML = '';
  animer();
}
function technique(id) {
  const e = EX[id];
  ouvrir({
    html: `${anim(id, 'grand3')}<h2>${e.n}</h2><p class="mus">${e.m}</p>${e.t ? `<ol>${e.t.map((q) => `<li>${q}</li>`).join('')}</ol>` : ''}<button class="gris" data-a="mno">${L`Fermer`}</button>`
  });
}

/* ---------- Chrono ---------- */
/* 3, 2, 1 : le chrono passe au rouge ; petit tic sur Android si l'alarme est activée (l'iPhone n'a pas de vibration pour le web) */
let TIC = 0;
function battre() {
  const w = W();
  if (!w || FIGE) return;
  const e = $('#trv'),
    c = $('#chr');
  if (c) c.textContent = mmss(Math.floor(ecoule(w) / 1000));
  if (e && w.deb) e.textContent = mmss(Math.floor((Date.now() - w.deb) / 1000));
  if (!w.rest) return;
  const s = (w.rest.end - Date.now()) / 1000,
    fini = s <= 0,
    t = $('#tps'),
    a = $('#arc'),
    p = $('#pill'),
    d = $('#dps'),
    h = $('#pt');
  if (t) {
    t.textContent = fini ? '+' + mmss(Math.floor(-s)) : mmss(s);
    t.parentNode.classList.toggle('fini', fini);
    t.parentNode.dataset.l = t.textContent.length;
  }
  const tic = !fini && s <= 3 ? Math.ceil(s) : 0;
  if (t) t.parentNode.classList.toggle('proche', tic > 0);
  if (tic && tic !== TIC && t && S.reg.son && !document.hidden)
    try {
      navigator.vibrate && navigator.vibrate(40);
    } catch {}
  TIC = tic;
  if (h) h.textContent = fini ? L`Pause finie` : L`Pause`;
  if (d) d.textContent = mmss(Math.floor((Date.now() - w.rest.deb) / 1000));
  if (p) p.textContent = pilule();
  if (a)
    a.style.strokeDashoffset = fini
      ? 0
      : -TOUR * (1 - Math.min(1, s / w.rest.total));
}
let touche = Date.now(),
  allume = null;
function veiller() {
  const v = !!(W() && S.reg.eveil && Date.now() - touche < 6e5);
  if (v !== allume) {
    allume = v;
    Pont.eveil(v);
  }
}
document.addEventListener(
  'pointerdown',
  () => {
    touche = Date.now();
    veiller();
  },
  true
);
setInterval(() => {
  battre();
  veiller();
}, 250);
setInterval(() => {
  if (!document.hidden) oubliee();
}, 5000);
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    const i = V.but === 'imp' || ['import', 'apercu'].includes(V.p);
    if (attente || i || S.ou) {
      S.ou = i ? Date.now() : 0;
      garder();
    }
  } else {
    battre();
    if (['acc', 'home', 'reg'].includes(V.p) && !M) dessiner(false);
    oubliee();
  }
});

/* ---------- Actions ---------- */
/* borne des − et + : des reps, ou des secondes pour un exercice tenu */
const MAXR = (p) => BORNES[visee(p).u] || 600;
const A = Object.assign(
  {},
  ACTIONS_E,
  {
    nav(v) {
      V = { p: v };
      dessiner();
    },
    voir(v) {
      if (W() && W().sid === v) return A.reprendre();
      V = { p: 'voir', v, ...(V.p === 'acc' ? { de: 'acc' } : {}) };
      dessiner();
    },
    demarrer(v) {
      if (W()) {
        const n = W().def.n;
        return ouvrir({
          t: L`${n} est en cours`,
          p: L`Si tu commences une autre séance, celle-ci s’arrête là. Ses séries déjà validées sont gardées dans l’historique.`,
          ok: L`Terminer et commencer l’autre`,
          fn: () => {
            terminer(false);
            demarrer(v);
          }
        });
      }
      demarrer(v);
    },
    reprendre() {
      V = { p: W().rest ? 'rest' : 'set' };
      dessiner();
      oubliee();
    },
    reprise() {
      fermer();
      repartir();
    },
    oubfin() {
      fermer();
      terminer();
    },
    corr() {
      V.corr = !V.corr;
      if (V.corr) {
        const a = serie(W().rest.ref);
        V.avant = { kg: a.kg, reps: a.reps };
        for (const k of ['sec', 'm', 'int'])
          if (a[k] != null) V.avant[k] = a[k];
      }
      dessiner(false);
      if (V.corr) {
        const c = $('.corr');
        if (c) c.scrollIntoView({ block: 'center' });
      }
    },
    annulercorr() {
      const a = serie(W().rest.ref);
      for (const k of ['sec', 'm', 'int', 'plus']) delete a[k];
      Object.assign(a, V.avant);
      corrige();
      V.corr = false;
      dessiner(false);
    },
    ckilos(v) {
      secouer();
      const f = W().rest.ref,
        a = serie(f),
        c = EX[exId(f.s, f.x, f.i)].c,
        n = Math.min(999, Math.max(0, r2(a.kg + v * pas(c, S.reg))));
      if (n === a.kg || (n <= 0 && !zero(c))) return;
      a.kg = n;
      accepter($('#ckg'));
      $('#ckg').value = fmtKg(n);
      corrige();
    },
    versrepos() {
      V = { p: 'rest' };
      dessiner();
    },
    voirseance() {
      V = { p: 'set' };
      dessiner();
    },
    plan() {
      V = { p: 'plan' };
      dessiner();
    },
    quitplan() {
      V = { p: W().rest ? 'rest' : 'set' };
      dessiner();
    },
    tech: technique,
    ouvrirw(v, b) {
      const q = W()
        .slots[W().cur.s].data[0].filter((y) => y.done)
        .pop();
      choisir(v, b.dataset.on, 'altw', q && nomV(q.v || b.dataset.on));
    },
    ouvriralt(v, b) {
      choisir(v, b.dataset.on, 'alt');
    },
    alt(v, b) {
      fermer();
      S.alts[b.dataset.k] = v;
      garder();
      dessiner(false);
    },
    altw(v) {
      fermer();
      const w = W(),
        s = w.cur.s,
        sl = w.slots[s];
      if (sl.alt === v) return;
      if (sl.data[0].some((q) => q.done))
        sl.data[0].forEach((q) => {
          if (q.done && !q.v) q.v = sl.alt;
        });
      else sl.warm = null;
      sl.alt = v;
      S.alts[sl.k] = v;
      const i = sl.data[0].findIndex((q) => !q.done);
      aller({ s, x: 0, i: i < 0 ? 0 : i });
      if (w.rest) alarme();
      garder();
      dessiner(false);
    },
    slot(v, b) {
      const carte =
        b && b.matches('.pb')
          ? [...document.querySelectorAll('.pb')].indexOf(b)
          : -1;
      const w = W(),
        s = +v,
        o = ordre(w.slots[s]),
        q = o.find((y) => !w.slots[s].data[y.x][y.i].done);
      if (q) aller(Object.assign({ s }, q));
      else ouvrirSerie(Object.assign({ s }, o[0]));
      if (w.rest) alarme();
      V = { p: 'set', ...(carte < 0 ? {} : { carte }) };
      garder();
      dessiner();
    },
    /* rien juste après un + ou un −, ni quand le clavier vient de faire bouger l'écran */
    serie(v, b) {
      if (Date.now() - secousse < 600) return secouer();
      if (!arme || arme.el !== b || Date.now() - arme.le > 4000)
        return armer(b);
      desarmer();
      const w = W(),
        o = { s: w.cur.s, x: +b.dataset.x, i: +v },
        r = w.retour && w.retour.cur;
      if (r && pareille(r, o)) revenir();
      else ouvrirSerie(o);
      garder();
      dessiner(false);
    },
    annulserie() {
      revenir();
      garder();
      dessiner(false);
    },
    kilos(v) {
      secouer();
      const f = $('#kg'),
        o = W().cur,
        k = lireKg(W().buf.kg);
      if (k == null)
        return f.focus(); /* case vide : rien à augmenter, on tape la charge */
      const n = Math.min(
        999,
        Math.max(0, r2(k + v * pas(EX[exId(o.s, o.x, o.i)].c, S.reg)))
      );
      if (n === k) return;
      accepter(f);
      f.value = W().buf.kg = fmtKg(n);
      if (!echauffe(o.s)) rec();
      garderBientot();
    },
    reps(v) {
      secouer();
      const b = W().buf;
      b.reps = Math.min(MAXR(''), Math.max(1, b.reps + +v));
      $('#repsv').textContent = b.reps;
      $('#repsv').classList.toggle('cent', b.reps > 99);
      rec();
      garderBientot();
    },
    creps(v) {
      secouer();
      const f = W().rest.ref,
        a = serie(f);
      a.reps = Math.min(MAXR('c'), Math.max(1, a.reps + +v));
      $('#crepsv').textContent = a.reps;
      $('#crepsv').classList.toggle('cent', a.reps > 99);
      corrige();
    },
    valider() {
      avecCoche();
    },
    val(v, b) {
      valPas('', b);
    },
    cval(v, b) {
      valPas('c', b);
    },
    hval(v, b) {
      valPas('h', b);
    },
    noter() {
      noterAussi('');
    },
    cnoter() {
      noterAussi('c');
    },
    hnoter() {
      noterAussi('h');
    },
    stopfin() {
      apres();
    },
    passerech() {
      const w = W(),
        sl = w.slots[w.cur.s];
      sl.warm = Object.assign(sl.warm || {}, { fini: true });
      remplir();
      if (w.rest) alarme();
      garder();
      dessiner();
    },
    plus() {
      const w = W(),
        sl = w.slots[w.cur.s];
      sl.data.forEach((d) => {
        d.push({ done: false });
      });
      if (serie(w.cur).done)
        aller({ s: w.cur.s, x: 0, i: sl.data[0].length - 1 });
      garder();
      dessiner(false);
    },
    moins() {
      const w = W(),
        sl = w.slots[w.cur.s],
        n = sl.data[0].length;
      if (n < 2) return;
      const f = () => {
        sl.data.forEach((d) => {
          d.pop();
        });
        if (
          w.rest &&
          w.rest.ref.s != null &&
          w.rest.ref.s === w.cur.s &&
          w.rest.ref.i >= n - 1
        )
          w.rest.ref = { libre: true };
        if (w.cur.i >= n - 1) {
          const o = ordre(sl);
          const q = o.find((y) => !sl.data[y.x][y.i].done);
          const nx = q
            ? Object.assign({ s: w.cur.s }, q)
            : suivante(w.slots, w.cur.s, 0, n - 2) ||
              Object.assign({ s: w.cur.s }, o[o.length - 1]);
          aller(nx);
        }
        garder();
        dessiner(false);
      };
      if (sl.data.some((d) => d[n - 1].done))
        return ouvrir({
          t: L`Retirer la série ${n} ?`,
          p: L`Elle est déjà validée. Son poids et ses reps seront effacés.`,
          ok: L`Retirer la série`,
          fn: f
        });
      f();
    },
    finir() {
      const n = reste();
      ouvrir({
        t: L`Terminer la séance ?`,
        p: n
          ? L`Il reste ${plur(n, 'série')}. Seules les séries validées seront gardées.`
          : L`Toutes les séries sont faites.`,
        ok: L`Terminer et enregistrer`,
        alt: L`Abandonner sans rien garder`,
        no: L`Continuer la séance`,
        fn: terminer,
        falt: () => {
          const f = () => {
              Pont.stop();
              S.w = null;
              V = { p: DEPART };
              garder();
              dessiner();
            },
            k = W().slots.reduce(
              (t, sl) =>
                t +
                sl.data.reduce((u, d) => u + d.filter((q) => q.done).length, 0),
              0
            );
          if (!k) return f();
          ouvrir({
            t: L`Tout effacer ?`,
            p:
              k > 1
                ? L`Tes ${k} séries validées seront perdues.`
                : L`Ta série validée sera perdue.`,
            ok: L`Effacer la séance`,
            no: L`Continuer la séance`,
            fn: f
          });
        }
      });
    },
    sec(v) {
      const r = W().rest;
      r.end =
        v > 0
          ? Math.max(Date.now(), r.end) + v * 1000
          : Math.max(Date.now(), r.end + v * 1000);
      r.total = Math.max(r.total, (r.end - Date.now()) / 1000);
      alarme();
      garder();
      battre();
    },
    finpause() {
      finPause(Date.now());
    },
    commencer() {
      const w = W();
      w.deb = Date.now();
      Pont.serie();
      garder();
      dessiner(false);
    },
    essai() {
      Pont.essai(S.reg.fort);
    },
    pose() {
      S.pose = 1;
      garder();
      dessiner(false);
    },
    suiteH(v, b) {
      V[v] = (V[v] || +b.dataset.i) + +b.dataset.i;
      dessiner(false);
    },
    bilan(v) {
      V = { p: 'bilan', i: +v };
      dessiner();
    },
    hcorr(v) {
      ouvrirCorrection(V.i, +v);
    },
    hserie(v) {
      if (chargeLisible()) montrerSerie(+v);
    },
    hkilos(v) {
      const q = CH.l[CH.j],
        c = EX[CH.id].c,
        k = q.kg;
      if (k == null) return $('#hkg').focus();
      const n = Math.min(999, Math.max(0, r2(k + v * pas(c, S.reg))));
      if (n === k || (n <= 0 && !zero(c))) return;
      q.kg = n;
      accepter($('#hkg'));
      $('#hkg').value = fmtKg(n);
      majLigne();
    },
    hreps(v) {
      const q = CH.l[CH.j];
      q.reps = Math.min(MAXR('h'), Math.max(1, q.reps + +v));
      $('#hrepsv').textContent = q.reps;
      $('#hrepsv').classList.toggle('cent', q.reps > 99);
      majLigne();
    },
    henr() {
      enregistrerCorrection();
    },
    suppr(v) {
      ouvrir({
        t: L`Supprimer cette séance ?`,
        p: L`Ses charges ne compteront plus dans ton historique ni dans les suggestions. C’est définitif.`,
        ok: L`Supprimer`,
        fn: () => {
          S.hist.splice(+v, 1);
          garder();
          V = { p: 'hist' };
          dessiner();
        }
      });
    },
    /* les textes sont choisis au chargement de la page ; ceux que la personne a tapés ne changent pas */
    langue(v) {
      if (v === LANGUE) return;
      S.reg.langue = v;
      if (S.w) S.w.langue = 1;
      garder();
      location.reload();
    },
    sexe(v) {
      S.reg.sexe = v;
      garder();
      dessiner(false);
      Pont.horsLigne(v);
    },
    pas(v, b) {
      const k = b.dataset.k;
      S.reg[k] = Math.min(20, Math.max(0.5, r2(S.reg[k] + v * 0.5)));
      garder();
      dessiner(false);
    },
    bascule(v) {
      S.reg[v] = !S.reg[v];
      garder();
      dessiner(false);
    },
    plustard() {
      S.plus = Date.now();
      garder();
      dessiner(false);
    },
    exporter() {
      const t = JSON.stringify({
          app: 'gym-ready',
          version: 2,
          hist: S.hist,
          reg: S.reg,
          exos: S.exos,
          progs: S.progs,
          prog: S.prog,
          alts: S.alts
        }),
        n = 'gym-ready-' + new Date().toLocaleDateString('sv') + '.json';
      Pont.exporter(n, t);
    },
    importer() {
      Pont.importer();
    },
    nouveautes() {
      montrerNouveautes(NOUVEAUTES, L`Nouveautés`);
    }
  },
  /* biome-ignore format: single-line layout asserted by tests/alerte.test.js */
  { mok() { const f = M.fn; fermer(); f && f(); }, malt() { const f = M.falt; fermer(); f && f(); }, mno() { const f = M && M.non; fermer(); f && f(); } }
);
window.recuFichier = (t) => {
  const c = lireReponse(t);
  if (
    c
      ? c.format === FORMAT ||
        (V.p === 'import' && !Array.isArray(c.hist) && !Array.isArray(c.progs))
      : V.p === 'import'
  )
    return recevoirI(t);
  let brut = null;
  try {
    brut = JSON.parse(t);
  } catch {}
  const o = lireSauvegarde(t);
  if (!o)
    return ouvrir({
      t: L`Fichier non reconnu`,
      p: L`Choisis un fichier exporté depuis cette app.`,
      ok: L`Compris`,
      no: L`Fermer`
    });
  const q = lireProgrammes(brut),
    perdus =
      brut && Array.isArray(brut.progs)
        ? brut.progs.length - q.progs.length
        : 0,
    np = q.progs.length,
    nh = o.hist.length,
    ec = [
      ...direEcarts(o.ecarte),
      ...(perdus
        ? [plur(perdus, 'programme illisible', 'programmes illisibles')]
        : [])
    ],
    av = ec.length ? L`Ne sera pas repris : ${ec.join(' ; ')}.` : '';
  if (!nh && !np)
    return ouvrir({
      t: L`Rien à importer`,
      p:
        (av || L`Ce fichier ne contient ni séance ni programme.`) +
        ' ' +
        L`Rien n’a changé.`,
      ok: L`Compris`,
      no: L`Fermer`
    });
  const quoi = [nh ? plur(nh, 'séance') : '', np ? plur(np, 'programme') : '']
    .filter(Boolean)
    .join(' ' + L`et` + ' ');
  ouvrir({
    t: L`Restaurer ${quoi} ?`,
    p:
      [
        nh && S.hist.length
          ? L`L’historique du fichier remplace le tien (${plur(S.hist.length, 'séance')}).`
          : '',
        np && S.progs.length ? L`Tes autres programmes restent.` : '',
        av
      ]
        .filter(Boolean)
        .join(' ') || L`Le contenu du fichier sera ajouté à l’app.`,
    ok: L`Restaurer`,
    fn: () => {
      const neuf = !S.hist.length && !S.progs.length;
      if (nh || neuf) {
        const nom = o.reg.nom || S.reg.nom;
        S.hist = o.hist;
        S.reg = S.reg.langue ? { ...o.reg, langue: S.reg.langue } : o.reg;
        S.reg.nom = nom;
      }
      Object.assign(S.exos, q.exos);
      installerExos();
      for (const p of q.progs) {
        const i = S.progs.findIndex((x) => x.id === p.id);
        if (i < 0) S.progs.push(p);
        else S.progs[i] = p;
      }
      if (brut.prog && prog(brut.prog)) S.prog = brut.prog;
      for (const [k, v] of Object.entries(
        brut.alts && typeof brut.alts === 'object' ? brut.alts : {}
      ))
        if (/^\w{1,20}$/.test(k) && Object.prototype.hasOwnProperty.call(EX, v))
          S.alts[k] = v;
      maj2();
      if (neuf) S.exp = Date.now();
      garder();
      V = { p: nh ? 'hist' : 'progs' };
      dessiner();
    }
  });
};
window.exportFini = (ok) => {
  if (ok) {
    S.exp = Date.now();
    S.plus = 0;
    garder();
    dessiner(false);
  }
  ouvrir({
    t: ok ? L`Sauvegarde enregistrée` : L`Export non terminé`,
    p: ok
      ? L`Garde ce fichier ailleurs que sur ce téléphone, par exemple dans iCloud Drive.`
      : L`Le fichier n’a pas pu être enregistré. Réessaie.`,
    ok: L`Compris`,
    no: L`Fermer`
  });
};

/* biome-ignore format: single-line layout asserted by tests/alerte.test.js */
$('#modale').addEventListener('cancel', (e) => { e.preventDefault(); A.mno(); }); /* touche Échap */
/* biome-ignore format: single-line layout asserted by tests/alerte.test.js */
document.addEventListener('click', (e) => { if (FIGE) return; if (e.target.id === 'modale') return A.mno(); const b = e.target.closest('[data-a]'); if (b && !b.disabled && !tropTot(b.dataset.a) && !oubliee()) A[b.dataset.a](b.dataset.v, b); });
/* « Oui, … kg » tombe là où était « Valider » : le second appui d'un double appui ne doit pas confirmer */
/* biome-ignore format: single-line layout asserted by tests/alerte.test.js */
const tropTot = (a) => a === 'mok' && !!M && !!M.inverse && performance.now() - M.t0 < 600;
/* + et − laissent le clavier ouvert : sans cela l'écran descend et l'appui suivant tombe sur une série */
document.addEventListener('mousedown', (e) => {
  if (
    e.target.closest(
      '.compte button,.charge button,.saisie .noter,[data-a="annulercorr"],.rang,.multi .li button'
    )
  )
    e.preventDefault();
});
(window.visualViewport || window).addEventListener('resize', secouer);
document.addEventListener('focusin', (e) => {
  if (e.target.matches('.champ input')) {
    setTimeout(() => e.target.select(), 0);
    visible();
  }
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && e.target.matches('.champ input,#nom')) {
    e.preventDefault();
    e.target.blur();
  }
});
document.addEventListener('input', (e) => {
  const t = e.target;
  if (t.id === 'nom') {
    S.reg.nom = propre(t.value, 20);
    garderBientot();
    return;
  }
  if (!t.matches('.champ input') || FIGE) return;
  if (t.dataset.k) {
    const p = t.dataset.p,
      u = t.dataset.u,
      k = t.dataset.k,
      v = t.value.replace(u === 's' ? /[^0-9:.,]/g : /[^0-9.,]/g, '');
    if (v !== t.value) t.value = v;
    accepter(t);
    const x = visee(p),
      km = u === 'm' && enKm(EX[x.id], x.id),
      lu =
        u === 's' ? lireDuree(v) : km ? lireKg(v) : /^\d+$/.test(v) ? +v : null,
      n = lu == null ? null : Math.round(km ? lu * 1000 : lu);
    if (v && lu == null)
      t.closest('.champ').classList.add(
        'faux'
      ); /* « 2,5 » mètres ou reps : rien n'est retenu, plutôt que d'arrondir sans le dire */
    if (n > 0 && n <= BORNES[u]) x.q[k] = n;
    else if (k === 'reps') x.q[k] = 0;
    else delete x.q[k];
    majAllure(p, x);
    return suivre(p);
  }
  const v = t.value
    .replace(/[.,]/, DEC)
    .replace(DEC === ',' ? /[^0-9,]/g : /[^0-9.]/g, '');
  if (v !== t.value) t.value = v;
  accepter(t);
  const kg = lireKg(v);
  if (t.id === 'poids') {
    S.reg.poids = kg >= 30 && kg <= 250 ? kg : 0;
    garder();
    return;
  }
  if (t.id === 'hkg') {
    if (CH) {
      CH.l[CH.j].kg = kg;
      majLigne();
    }
    return;
  }
  if (t.id === 'ckg') {
    const f = W().rest.ref,
      c = EX[exId(f.s, f.x, f.i)].c;
    if (kg != null && (kg > 0 || zero(c)) && !suspect(kg, avantCorr, c)) {
      serie(f).kg = kg;
      corrige();
    }
    return;
  }
  const w = W();
  w.buf.kg = v;
  const o = w.cur,
    h = echauffe(o.s);
  if (!h) rec();
  garderBientot();
});
/* correction pendant le repos : confirmation si la valeur paraît fausse */
let avantCorr = 0;
document.addEventListener('focusin', (e) => {
  if (e.target.id === 'ckg') avantCorr = serie(W().rest.ref).kg;
});
document.addEventListener('focusout', (e) => {
  if (e.target.id !== 'ckg' || !W() || !W().rest) return;
  const f = W().rest.ref,
    c = EX[exId(f.s, f.x, f.i)].c,
    kg = lireKg(e.target.value),
    mettre = () => {
      const i = $('#ckg');
      if (i) i.value = fmtKg(serie(f).kg);
      if ($('#cm')) {
        corrige();
        alarme();
      }
    };
  if (kg == null || (kg <= 0 && !zero(c))) return mettre();
  /* biome-ignore format: single-line layout asserted by tests/alerte.test.js */
  if (suspect(kg, avantCorr, c)) return ouvrir({ inverse: 1, t: L`${fmtKg(kg)} kg, c’est bien ça ?`, p: L`Tu avais validé ${fmtKg(avantCorr)} kg.`, ok: L`Oui, ${fmtKg(kg)} kg`, no: L`Corriger`, fn: () => { serie(f).kg = kg; mettre(); }, non: () => { const i = $('#ckg'); if (i) i.focus(); } });
  serie(f).kg = kg;
  mettre();
});
document.addEventListener('change', (e) => {
  const t = e.target;
  if (t.id === 'poids' && t.value && !S.reg.poids)
    refuser(
      t,
      L`Entre un poids entre 30 et 250 kg. Celui-ci n’est pas enregistré.`
    );
  if (e.target.id === 'fx') {
    FX = e.target.value;
    dessiner(false);
  }
});
/* le clavier ne doit pas cacher le bouton de validation */
function visible() {
  const f = () => {
    const i = document.activeElement;
    if (!i || !i.matches('.champ input')) return;
    const z = i.closest('section'),
      b = z && (z.querySelector('.gros') || z.querySelector('#cm'));
    if (b) {
      const r = b.getBoundingClientRect(),
        h = window.visualViewport ? visualViewport.height : innerHeight;
      if (r.bottom > h - 10) window.scrollBy(0, r.bottom - h + 14);
    }
  };
  setTimeout(f, 60);
  setTimeout(f, 350);
}
window.addEventListener('resize', visible);

if (W() && !W().def) S.w = null;
migrerSeance(W(), EX);
if (W() && !W().buf) remplir();
/* langue changée pendant une séance : noms et consignes repris du programme, décimales réécrites */
if (W() && W().langue) {
  const w = W(),
    z = TOUTES.find((q) => q.id === w.sid);
  delete w.langue;
  if (z) {
    w.def.n = z.n;
    w.def.jour = z.jour;
    for (const q of w.def.slots) {
      const y = z.slots.find((x) => x.k === q.k);
      if (y) q.note = y.note;
    }
  }
  for (const b of [w.buf, w.retour && w.retour.buf])
    if (b && lireKg(b.kg) != null) b.kg = fmtKg(lireKg(b.kg));
}
if (W()) {
  if (W().rest && !W().rest.deb)
    W().rest.deb = W().rest.end - W().rest.total * 1000;
  V = { p: W().rest ? 'rest' : DEPART };
}
/* app rechargée pendant un import : retour au même endroit */
if (S.imp.p && toutS(S.imp.p).every((c) => !c.id || EX[c.id])) IMP = S.imp.p;
else delete S.imp.p;
if (!W() && Date.now() - S.ou < 36e5) V = { p: IMP ? 'apercu' : 'import' };
Defile.regler({ bloque: () => !!M || !!document.querySelector('.fantome') });
noterProg();
dessiner();
annoncer();
oubliee();
if (abime)
  ouvrir({
    t: L`Données illisibles`,
    p: L`L’app n’a pas pu relire tes données et repart de zéro. Enregistre la copie d’origine avant de continuer.`,
    ok: L`Enregistrer la copie`,
    no: L`Fermer`,
    fn: () => Pont.exporter('gym-ready-copie.txt', abime)
  });
alarme();
veiller();
setTimeout(() => Pont.horsLigne(S.reg.sexe), 3000);
if (navigator.storage && navigator.storage.persist)
  navigator.storage.persist().catch(() => {});
