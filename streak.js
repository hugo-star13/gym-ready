'use strict';
/* ---------- Streak ----------
   Calcul à partir de l'historique seul, rien n'est enregistré en plus. Règles :
   une semaine (lundi à dimanche) est complète quand elle a autant de séances que le programme en prévoit, dans n'importe quel ordre ;
   le streak compte les semaines complètes de suite ; la semaine en cours ne le casse jamais avant d'être finie ;
   une semaine manquée est protégée par une pause s'il en reste une ; la pause revient après 4 semaines complètes ;
   la part de séances faites va du début du programme suivi à aujourd'hui, sans les pauses ni les séances en plus. */
/* 0 galère, 1 régulier, 2 facile */
const niveauDe = (pct) => (pct == null ? 1 : pct >= 80 ? 2 : pct >= 50 ? 1 : 0);
const MOUVEMENTS = ['squat', 'couche', 'deadlift'],
  JOUR = 864e5;
const lundiDe = (t) => {
  const d = new Date(t);
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
  return d.getTime();
};
/* hist : [{ t, sid }] ; prevues(sid, séance) : séances par semaine du programme de cette séance, null si inconnu ;
   duProgramme(sid) : séance du programme suivi ; objectif : séances par semaine de ce programme ; now : maintenant */
function calculStreak(hist, { prevues, duProgramme, objectif, now }) {
  const ici = lundiDe(now),
    l = hist.filter((h) => h.t <= now).sort((a, b) => a.t - b.t),
    par = new Map(),
    but = Math.max(1, objectif || 1);
  for (const h of l) {
    const k = lundiDe(h.t);
    if (!par.has(k)) par.set(k, []);
    par.get(k).push(h);
  }
  const fait = (par.get(ici) || []).length,
    vide = {
      semaines: 0,
      record: 0,
      pct: null,
      faites: fait,
      prevues: but,
      debut: !l.length,
      pauses: 1,
      protegee: false,
      mouvement: MOUVEMENTS[Math.round(ici / JOUR / 7) % 3]
    };
  if (!l.length) return vide;
  const depart = lundiDe(l[0].t),
    p0 = l.find((h) => duProgramme(h.sid)),
    dep = p0 ? lundiDe(p0.t) : null,
    S = [];
  for (let k = depart; k <= ici; k = lundiDe(k + 7.5 * JOUR)) {
    /* une semaine peut faire une heure de plus ou de moins */
    const q = par.get(k) || [],
      connus = q.map((h) => prevues(h.sid, h)).filter((n) => n > 0);
    let n =
      k === ici
        ? but
        : connus.length
          ? connus[connus.length - 1]
          : S.length
            ? S[S.length - 1].plein
            : but;
    const plein = n;
    if (k === depart && k !== ici)
      n = Math.max(
        1,
        Math.ceil((n * (7 - ((new Date(l[0].t).getDay() + 6) % 7))) / 7)
      ); /* commencé en fin de semaine : seulement ce qui restait possible */
    S.push({
      k,
      faites: q.length,
      prevues: n,
      plein,
      encours: k === ici,
      pause: false
    });
  }
  let semaines = 0,
    record = 0,
    pauses = 1,
    suite = 0;
  for (const s of S) {
    if (s.faites >= s.prevues) {
      semaines++;
      record = Math.max(record, semaines);
      if (!pauses && ++suite >= 4) {
        pauses = 1;
        suite = 0;
      }
    } else if (s.encours) continue;
    else if (semaines && pauses) {
      s.pause = true;
      pauses = 0;
      suite = 0;
    } else {
      semaines = 0;
      suite = 0;
    }
  }
  const avant = S[S.length - 2];
  return Object.assign(vide, {
    semaines,
    record,
    pauses,
    pct: dep == null ? null : suivi(S.filter((s) => s.k >= dep)),
    protegee: !!(avant && avant.pause && semaines)
  });
}
/* Part du programme suivie depuis son début. semaines : [{ faites, prevues, pause, encours }], de la première à celle en cours.
   Pas compté : les semaines de pause, les séances au-delà du prévu, et ce qui reste à faire cette semaine. null la première semaine : mouvement solide. */
function suivi(semaines) {
  let f = 0,
    p = 0;
  if (!semaines.some((s) => !s.encours && !s.pause)) return null;
  for (const s of semaines)
    if (!s.pause) {
      const n = Math.min(s.faites, s.prevues);
      f += n;
      p += s.encours ? n : s.prevues;
    }
  return p ? Math.round((100 * f) / p) : null;
}
/* Personnage : feuilles PLANCHES[mouvement_sexe], 14 images de 110 px, 5 par ligne.
   dessinerStreak(canvas, image, mouvement, niveau, t en secondes) ; niveau 0 galère, 1 régulier, 2 facile. */
/* hauteur de la barre, 0 en bas, 1 en haut */
const doux = (x) => x * x * (3 - 2 * x),
  trajet = (pts, t) => {
    for (let i = 1; i < pts.length; i++)
      if (t <= pts[i][0]) {
        const [a, u] = pts[i - 1],
          [b, v] = pts[i];
        return u + (v - u) * doux((t - a) / (b - a));
      }
    return pts[pts.length - 1][1];
  };
const REPS = [
  /* descente rapide, la barre emporte le personnage, puis montée très difficile avec blocage et rechute */
  {
    d: 7.2,
    p: [
      [0, 1],
      [0.5, 1],
      [0.86, 0],
      [1.3, 0],
      [2.3, 0.24],
      [2.6, 0.14],
      [3.6, 0.44],
      [4, 0.48],
      [4.3, 0.36],
      [4.9, 0.5],
      [5.2, 0.47],
      [6.3, 1],
      [7.2, 1]
    ],
    force: [1.2, 6.2]
  },
  {
    d: 2.4,
    p: [
      [0, 1],
      [0.3, 1],
      [1.15, 0],
      [1.3, 0],
      [2.1, 1],
      [2.4, 1]
    ]
  },
  {
    d: 0.9,
    p: [
      [0, 1],
      [0.42, 0],
      [0.48, 0],
      [0.84, 1],
      [0.9, 1]
    ]
  }
];
/* centre des deux disques [x, y gauche, x, y droite] sur chacune des 14 images, mesuré sur les feuilles */
const DISQUES = {
  squat: [
    [29, 11, 71, 32],
    [29, 11, 70, 32],
    [29, 12, 70, 33],
    [29, 13, 71, 34],
    [29, 15, 70, 36],
    [29, 18, 70, 38],
    [29, 20, 70, 41],
    [29, 23, 70, 43],
    [30, 25, 71, 46],
    [29, 28, 70, 49],
    [29, 30, 70, 51],
    [29, 32, 70, 52],
    [29, 33, 71, 53],
    [29, 33, 70, 54]
  ],
  couche: [
    [38, 15, 79, 35],
    [38, 15, 79, 35],
    [38, 16, 79, 36],
    [38, 17, 78, 37],
    [38, 18, 78, 39],
    [38, 20, 78, 40],
    [37, 22, 78, 43],
    [37, 25, 77, 45],
    [37, 27, 77, 47],
    [36, 29, 77, 49],
    [36, 30, 77, 50],
    [36, 31, 76, 52],
    [36, 32, 76, 52],
    [36, 32, 76, 53]
  ],
  deadlift: [
    [25, 82, 70, 58],
    [24, 80, 69, 58],
    [24, 78, 68, 56],
    [23, 76, 68, 54],
    [23, 74, 68, 52],
    [23, 70, 68, 49],
    [23, 68, 67, 45],
    [23, 63, 67, 42],
    [24, 60, 67, 39],
    [26, 58, 68, 36],
    [26, 56, 69, 34],
    [26, 54, 70, 32],
    [26, 53, 70, 31],
    [26, 52, 70, 30]
  ]
};
/* lignes de vitesse, niveau facile : un trait par colonne, derrière le disque dans le sens opposé au mouvement, plus long quand la barre va plus vite.
   Jamais par-dessus le corps ni le matériel : seulement sur le vide et le sol clair. */
function lignesVitesse(c, mv, f, dy) {
  if (Math.abs(dy) < 1.2) return;
  const im = c.getImageData(0, 0, 110, 110),
    d = im.data,
    sens = dy > 0 ? -1 : 1,
    q = DISQUES[mv][f];
  for (const [x, y] of [
    [q[0], q[1]],
    [q[2], q[3]]
  ])
    for (const [dx, part, gris] of [
      [-7, 0.55, 1],
      [-4, 0.9, 0],
      [0, 1, 1],
      [3, 0.7, 0],
      [7, 0.85, 0]
    ]) {
      const long = Math.min(26, Math.abs(dy) * 4.2) * part,
        bord = y + sens * Math.round(10 * Math.sqrt(1 - (dx / 9) ** 2) + 3);
      for (let i = 0; i < long; i++) {
        const Y = bord + sens * i,
          X = x + dx;
        if (Y < 0 || Y > 109) break;
        const k = (Y * 110 + X) * 4;
        if (d[k + 3] && Math.min(d[k], d[k + 1], d[k + 2]) < 196) continue;
        const v = gris
          ? [110, 114, 123]
          : !d[k + 3] && document.documentElement.classList.contains('nuit')
            ? [230, 232, 235]
            : [14, 14, 16];
        d[k] = v[0];
        d[k + 1] = v[1];
        d[k + 2] = v[2];
        d[k + 3] = 255;
      }
    }
  c.putImageData(im, 0, 0);
}
/* biome-ignore lint/correctness/noUnusedVariables: shared global used by app.js */
function dessinerStreak(cv, im, mv, niv, t, direct) {
  const r = REPS[niv],
    u = t % r.d,
    c = cv.getContext('2d'),
    dur = r.force && u > r.force[0] && u < r.force[1];
  let h = trajet(r.p, u);
  if (dur) h += (Math.floor(t * 12) % 2 ? 0.05 : -0.05) * (h < 0.9 ? 1 : 0);
  const f = Math.max(
    0,
    Math.min(13, Math.round((mv === 'deadlift' ? h : 1 - h) * 13))
  );
  if (!direct || !direct((mv === 'deadlift' ? h : 1 - h) * 13)) {
    c.imageSmoothingEnabled = false;
    c.clearRect(0, 0, 110, 110);
    c.drawImage(
      im,
      (f % 5) * 110,
      Math.floor(f / 5) * 110,
      110,
      110,
      0,
      0,
      110,
      110
    );
  }
  if (niv === 2) {
    const y = (v) => {
      const p = (mv === 'deadlift' ? trajet(r.p, v) : 1 - trajet(r.p, v)) * 13,
        i = Math.floor(p),
        a = DISQUES[mv];
      return a[i][1] + (a[Math.min(13, i + 1)][1] - a[i][1]) * (p - i);
    };
    lignesVitesse(c, mv, f, y(u) - y(Math.max(0, u - 0.05)));
  }
  if (niv) return;
  /* gouttes de sueur : elles partent de la tête, en blanc cerné de noir */
  const k = 1 - h,
    tete =
      mv === 'squat'
        ? [44, 17 + 27 * k]
        : mv === 'couche'
          ? [70, 36]
          : [
              41 + 2 * k - 5 * Math.max(0, Math.min(1, (k - 0.28) * 10)),
              33 - 26 * h
            ];
  if (u < 1.2 || u > 6) return;
  for (const [dec, dx, dy] of [
    [0, 1, -13],
    [0.4, -0.35, -17],
    [0.8, 0.8, -18],
    [1.2, 1.25, -8]
  ]) {
    const v = ((u + dec) % 1.6) / 0.9;
    if (v > 1) continue;
    const x = Math.round(
        tete[0] +
          dx * (7 + 13 * v) +
          (mv === 'deadlift' ? (dx < 0 ? -7 : 6) : 0)
      ),
      y = Math.round(
        tete[1] + (mv === 'deadlift' ? 2 : -5) + dy * v + 13 * v * v
      );
    if (y < 2) continue;
    c.fillStyle = '#0E0E10';
    c.fillRect(x - 1, y - 2, 3, 7);
    c.fillRect(x - 2, y, 5, 4);
    c.fillStyle = '#fff';
    c.fillRect(x, y - 1, 1, 5);
    c.fillRect(x - 1, y + 1, 3, 2);
  }
}
if (typeof module !== 'undefined')
  module.exports = { niveauDe, suivi, calculStreak, lundiDe };
