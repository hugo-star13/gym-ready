'use strict';
/* ---------- Programmes : liste, création à la main, exercices ajoutés ----------
   Chaque changement est enregistré tout de suite. Une séance commencée garde le contenu qu'elle avait au départ. */
const progs = () => S.progs,
  prog = (id) => progs().find((p) => p.id === id);
const seanceE = () => prog(V.id).seances.find((z) => z.id === V.s),
  placeE = () => seanceE().places.find((q) => q.k === V.k);
/* biome-ignore lint/correctness/noUnusedVariables: shared global used by app.js and import.js */
const plages = (s) => {
  const l = s.map((x) => (x[0] === x[1] ? x[0] : x[0] + '-' + x[1]));
  return s.length + ' × ' + (l.every((x) => x === l[0]) ? l[0] : l.join(', '));
};
function maj2() {
  const p = installerProgrammes(S.progs, S.prog);
  if (p) S.prog = p.id;
  S.mod = Date.now();
  garder();
}
/* un exercice ajouté par la personne : pas d'image, mais des muscles comptés dans le bilan */
function installerExos() {
  for (const [k, x] of Object.entries(S.exos)) {
    EX[k] = {
      n: x.n,
      c: x.c,
      m: MUSCLES[x.mu],
      mu: x.mu,
      alt: [],
      f: [x.mu],
      perso: 1,
      ...(x.d ? { d: 1 } : {}),
      ...(x.ms ? { ms: x.ms } : {})
    };
    TRAVAIL[k] = { p: [x.mu], s: [] };
  }
}

const tete = (titre, sous, ret) =>
  `<header class="bande seance ed"><div class="hl"><button class="ret" data-a="${ret || 'remonter'}" aria-label="${L`Retour`}">${ico.ret}</button></div><h1>${titre}</h1>${sous ? `<p>${sous}</p>` : ''}</header>`;
const ligneE = (a, v, corps, n, nom) =>
  `<div class="li" data-glisse="${a}"><button data-a="${a}" data-v="${v}">${corps}</button>${n > 1 ? `<button class="mt poignee" data-a="deplacer" data-v="${v}" data-g="${a}" aria-label="${L`Déplacer ${nom}`}">${Glisser.ico}</button>` : ''}</div>`;
/* l'ordre d'une liste (séances d'un programme ou exercices d'une séance) : en glissant la poignée, ou par la feuille « Monter / Descendre » */
const listeE = (g) => (g === 'seanceE' ? prog(V.id).seances : seanceE().places);
function deplacerE(g, de, vers) {
  const l = listeE(g);
  l.splice(vers, 0, l.splice(de, 1)[0]);
  maj2();
  dessiner(false);
}
function feuilleDeplacer(g, v) {
  const l = listeE(g),
    i = l.findIndex((q) => (g === 'seanceE' ? q.id : q.k) === v),
    nom = g === 'seanceE' ? l[i].n : EX[l[i].id].n,
    b = (sens, t, classe, non) =>
      `<button class="${classe}" data-a="bouge" data-g="${g}" data-v="${v}" data-s="${sens}" ${non ? 'disabled' : ''}>${t}</button>`;
  ouvrir({
    html: `<h2>${L`Déplacer ${nom}`}</h2><p class="aide" role="status">${L`Place ${i + 1} sur ${l.length}`}</p>${b(-1, L`Monter`, 'gris', !i)}${b(1, L`Descendre`, 'gris', i === l.length - 1)}<button class="gros" data-a="mno">${L`Terminé`}</button>`
  });
}
Glisser.brancher((de, vers, g) => deplacerE(g, de, vers));

function pProgs() {
  return `<div class="scr">${tete(L`Programmes`, '', 'accueil')}<div class="edit">${progs().length ? '' : `<p class="aide">${L`Aucun programme pour l’instant. Importe le tien ou crée-le.`}</p>`}${progs()
    .map(
      (p) =>
        `<div class="li"><button data-a="prog" data-v="${p.id}"><div><b>${p.n}</b><span>${plur(p.seances.length, 'séance')}</span></div>${p.id === PROGRAMME.id ? `<em>${L`Utilisé`}</em>` : ''}${ico.sui}</button></div>`
    )
    .join(
      ''
    )}</div><div class="bas colle"><button class="gros" data-a="importprog">${L`Importer avec un outil d’IA`}</button><button class="gris" data-a="creerprog">${L`Créer un programme`}</button>${S.progs.length ? `<button class="lien fin" data-a="exporter">${L`Sauvegarder tous mes programmes`}</button>` : ''}</div></div>`;
}
function pProg() {
  const p = prog(V.id),
    pret = compiler(p).length,
    actif = PROGRAMME.id === p.id;
  const det = (z) =>
    z.places.length
      ? z.places.map((q) => EX[q.id].n).join(', ')
      : L`Aucun exercice`;
  return `<div class="scr">${tete(p.n, actif ? L`Programme utilisé` : '')}<div class="edit"><label class="txt">${L`Nom du programme`}<input data-c="prog" maxlength="30" autocomplete="off" enterkeyhint="done" value="${p.n}"></label>
  <h2>${L`Séances`}</h2>${p.seances.map((z, i) => ligneE('seanceE', z.id, `<div><b>${z.n}${z.j ? ', ' + JOURS[z.j - 1].toLowerCase() : ''}</b><span>${det(z)}</span></div>`, p.seances.length, z.n)).join('') || `<p class="aide">${L`Ajoute une première séance, puis ses exercices.`}</p>`}
  <button class="gris" data-a="ajseance" ${p.seances.length >= LIM.seances ? 'disabled' : ''}>${L`Ajouter une séance`}</button><button class="lien fin" data-a="copierprog">${L`Copier ce programme`}</button><button class="lien fin" data-a="supprog">${L`Supprimer ce programme`}</button></div>${actif ? '' : `<div class="bas colle"><button class="gros" data-a="utiliser" ${pret ? '' : 'disabled'}>${pret ? L`Utiliser ce programme` : L`Ajoute un exercice pour l’utiliser`}</button></div>`}</div>`;
}
const vignette = (id) => `<img src="${img(id)}" alt="" loading="lazy">`;
/* écran d'une séance : la liste d'abord, puis « Terminé » ou la séance suivante */
const nomSeance = (p) => L`Séance ${'ABCDEFG'[p.seances.length]}`;
function pSeanceE() {
  const p = prog(V.id),
    z = seanceE(),
    n = z.places.length,
    plein = n >= LIM.places;
  const corps = (q) =>
    `${vignette(q.id)}<div><b>${EX[q.id].n}</b><span>${resume(q.id, q.s, uniteDe(EX[q.id], q.u), q.al)}, ${L`repos ${texteRepos(q.r)}`}</span>${precisTxt(q, q.id).length ? `<span>${precisTxt(q, q.id).join(', ')}</span>` : ''}${q.ss ? `<span>${L`En superset`}${DP}${EX[q.ss].n}</span>` : ''}</div>`;
  return `<div class="scr">${tete(z.n, p.n)}<div class="edit">${COPIE && COPIE.z === z ? noteCopie() : ''}${n ? `<p class="aide">${L`Touche un exercice pour régler séries, reps et pause.`}</p>` : ''}${z.places.map((q, i) => ligneE('placeE', q.k, corps(q), n, EX[q.id].n)).join('') || `<p class="aide">${L`Aucun exercice pour l’instant.`}</p>`}${n ? `<button class="gris" data-a="ajplace" ${plein ? 'disabled' : ''}>${L`Ajouter des exercices`}</button>` : ''}
  <label class="txt" style="margin-top:24px">${L`Nom de la séance`}<input data-c="seance" maxlength="18" autocomplete="off" enterkeyhint="done" value="${z.n}"></label><label class="txt">${L`Jour`}<select data-c="jour"><option value="0">${L`Pas de jour fixe`}</option>${JOURS.map((j, i) => `<option value="${i + 1}" ${z.j === i + 1 ? 'selected' : ''}>${j}</option>`).join('')}</select></label><button class="lien fin" data-a="supseance">${L`Supprimer cette séance`}</button></div><div class="bas colle">${n ? `<button class="gros" data-a="finiS">${L`Terminé`}</button>${p.seances.length < LIM.seances ? `<button class="lien fin" data-a="ajseance">${L`Ajouter : ${nomSeance(p)}`}</button>` : ''}` : `<button class="gros" data-a="ajplace">${L`Ajouter des exercices`}</button>`}</div></div>`;
}
/* ce que la case d'une série attend : reps, secondes, minutes, mètres, kilomètres ou calories */
const sorte = (u, e, id) =>
  u === 'reps'
    ? 'reps'
    : u === 's'
      ? e.ms === 'cardio'
        ? 'min'
        : 'sec'
      : u === 'm'
        ? enKm(e, id)
          ? 'km'
          : 'm'
        : 'kcal';
const PLAGES = {
  reps: [
    [3, 5],
    [6, 8],
    [8, 12],
    [12, 15],
    [15, 20]
  ],
  sec: [
    [20, 20],
    [30, 30],
    [45, 45],
    [60, 60]
  ],
  min: [
    [600, 600],
    [900, 900],
    [1200, 1200],
    [1800, 1800]
  ],
  m: [
    [20, 20],
    [30, 30],
    [40, 40],
    [50, 50]
  ],
  km: [
    [1000, 1000],
    [2000, 2000],
    [5000, 5000],
    [10000, 10000]
  ],
  kcal: [
    [10, 10],
    [15, 15],
    [20, 20],
    [30, 30]
  ],
  m_cardio: [
    [500, 500],
    [1000, 1000],
    [2000, 2000],
    [5000, 5000]
  ]
};
const UNITES = { reps: L`Reps`, s: L`Durée`, m: L`Distance`, cal: L`Calories` };
const dansCase = (v, k) =>
  k === 'min' ? (v % 60 ? mmss(v) : v / 60) : k === 'km' ? fmtKg(v / 1000) : v;
/* 0 : illisible ou hors bornes, la valeur précédente reste */
function lireCase(t, k, u) {
  /* rien n'est deviné : « 2,5 » dans une case en mètres ou « 5km » dans une case de reps sont refusés, pas tronqués */
  const s = String(t).trim(),
    m = /^(\d+(?:[.,]\d+)?)\s*(km|m|s)?$/i.exec(s),
    v = m ? +m[1].replace(',', '.') : NaN,
    un = m && m[2] ? m[2].toLowerCase() : '',
    entier = m && !/[.,]/.test(m[1]);
  const n =
    k === 'min'
      ? lireDuree(s)
      : k === 'km'
        ? m && un !== 's'
          ? Math.round(v * (un === 'm' ? 1 : 1000))
          : 0
        : k === 'm'
          ? un === 'km'
            ? Math.round(v * 1000)
            : entier && un !== 's'
              ? v
              : 0
          : k === 'sec'
            ? /[:]/.test(s)
              ? lireDuree(s)
              : entier && (un === 's' || !un)
                ? v
                : 0
            : entier && !un
              ? v
              : 0;
  return n >= 1 && n <= BORNES[u] ? n : 0;
}
const REFUS = {
  reps: L`Écris un nombre entier de reps.`,
  sec: L`Écris des secondes (45) ou une durée (1:30).`,
  min: L`Écris des minutes (10) ou une durée (8:30).`,
  m: L`Écris des mètres, en chiffres seulement (400).`,
  km: L`Écris des kilomètres (2,5).`,
  kcal: L`Écris un nombre entier de calories.`
};
function refuserE(apres, message) {
  const p = $('#refus');
  if (p) p.remove();
  if (message)
    apres.insertAdjacentHTML(
      'afterend',
      `<p class="faute" id="refus" role="alert">${message}</p>`
    );
}
function reglageSeries(q) {
  const e = EX[q.id],
    n = q.s.length,
    meme = q.s.every((x) => x[0] === q.s[0][0] && x[1] === q.s[0][1]),
    det = V.det || !meme;
  const u = uniteDe(e, q.u),
    k = sorte(u, e, q.id),
    lib = {
      reps: L`reps`,
      sec: L`sec`,
      min: 'min',
      m: 'm',
      km: 'km',
      kcal: 'kcal'
    }[k],
    nom = {
      reps: L`Reps`,
      sec: L`Secondes`,
      min: L`Minutes`,
      m: L`Mètres`,
      km: L`Kilomètres`,
      kcal: L`Calories`
    }[k];
  const champ = (c, i, x, dit) =>
    `<input data-c="${c}" data-i="${i}" inputmode="${k === 'min' || k === 'km' ? 'decimal' : 'numeric'}" maxlength="${k === 'm' ? 6 : 5}" enterkeyhint="done" aria-label="${dit}" value="${dansCase(x, k)}">`;
  const ligne = (i, x, t) =>
    `<div class="sr"><span>${t}</span>${champ('lo', i, x[0], i === 'tout' ? L`${lib} au minimum` : L`Série ${i + 1}, ${lib} au minimum`)}<span>${L`à`}</span>${champ('hi', i, x[1], i === 'tout' ? L`${lib} au maximum` : L`Série ${i + 1}, ${lib} au maximum`)}<span>${i === 'tout' && k !== 'min' && k !== 'm' && k !== 'km' && k !== 'kcal' ? '' : lib}</span></div>`;
  return `<div class="opt"><span>${L`Nombre de séries`}</span><button class="pm" data-a="serieE" data-v="-1" ${n < 2 ? 'disabled' : ''} aria-label="${L`Retirer une série`}">−</button><b>${n}</b><button class="pm" data-a="serieE" data-v="1" ${n >= LIM.series ? 'disabled' : ''} aria-label="${L`Ajouter une série`}">+</button></div>
  <div class="puces" role="group" aria-label="${nom}">${(k === 'm' && e.ms === 'cardio' ? PLAGES.m_cardio : PLAGES[k]).map(([a, b]) => `<button data-a="plageE" data-v="${a}-${b}" aria-pressed="${meme && q.s[0][0] === a && q.s[0][1] === b}">${a === b ? valTxt(q.id, e, u, a) : a + '-' + b}</button>`).join('')}</div>
  ${det ? q.s.map((x, i) => ligne(i, x, L`Série ${i + 1}`)).join('') : ligne('tout', q.s[0], nom) + (n > 1 ? `<button class="lien fin" data-a="detailE">${L`Régler série par série`}</button>` : '')}`;
}
const titreSeries = (k) =>
  ({
    reps: L`Séries et reps`,
    sec: L`Séries et secondes`,
    min: L`Séries et minutes`,
    m: L`Séries et mètres`,
    km: L`Séries et kilomètres`,
    kcal: L`Séries et calories`
  })[k];
const radios = (titre, action, choix, actuel) =>
  `<h2>${titre}</h2><div role="radiogroup" aria-label="${titre}">${choix.map(([v, t]) => `<button class="rad" role="radio" aria-checked="${actuel === v}" data-a="${action}" data-v="${v}"><i></i><span>${t}</span></button>`).join('')}</div>`;
/* une valeur entre − et +, comme la pause */
const rang = (nom, action, pas, valeur, moins, plus) =>
  `<div class="opt"><span>${nom}</span><button class="pm" data-a="${action}" data-v="-${pas}" aria-label="${moins}">−</button><b>${valeur}</b><button class="pm" data-a="${action}" data-v="${pas}" aria-label="${plus}">+</button></div>`;
/* « Mêmes réglages pour toute la séance » : nombre de séries, reps et pause sont copiés sur les autres exercices en reps, rien d'autre.
   « Annuler » rend les anciens, sauf sur un exercice modifié entre-temps. */
let COPIE = null;
const enReps = (q) => uniteDe(EX[q.id], q.u) === 'reps',
  reglage = (q) => JSON.stringify([q.s, q.r]);
const noteCopie = () =>
  `<div class="copie" role="status"><span>${L`Réglages copiés sur ${plur(COPIE.avant.length, 'exercice')}.`}</span><button class="lien" data-a="annulcopie">${L`Annuler`}</button></div>`;
function copieE(q) {
  if (!enReps(q) || !seanceE().places.some((x) => x !== q && enReps(x)))
    return '';
  return COPIE && COPIE.z === seanceE() && COPIE.de === q.k
    ? noteCopie()
    : `<button class="lien fin" data-a="copiereglage">${L`Mêmes réglages pour toute la séance`}</button>`;
}
function pPlaceE() {
  const q = placeE(),
    e = EX[q.id],
    u = uniteDe(e, q.u),
    sw = (c, t) =>
      `<button class="opt" role="switch" aria-checked="${!!q[c]}" data-a="optE" data-v="${c}"><span>${t}</span><i class="sw"><i></i></i></button>`;
  return `<div class="scr">${tete(e.n, seanceE().n)}<div class="edit"><div class="vis"><button class="nu" data-a="tech" data-v="${q.id}" aria-label="${L`Voir la technique, ${e.n}`}">${anim(q.id)}</button><div><b>${e.m}</b><button class="outil" data-a="changerE">${L`Changer d’exercice`}</button>${e.perso ? `<button class="outil" data-a="editexo" data-v="${q.id}">${L`Modifier sa fiche`}</button>` : ''}</div></div>
  ${
    cibles(e).length > 1
      ? radios(
          L`Objectif en`,
          'uniteE',
          ['reps', 's', 'm', 'cal']
            .filter((x) => cibles(e).includes(x))
            .map((x) => [x, UNITES[x]]),
          u
        )
      : ''
  }${u === 'reps' && e.ct ? radios(jambe(q.id) ? L`Jambes` : L`Bras`, 'coteE', [...(e.ct === 'libre' ? [['', L`Les deux en même temps`]] : []), [e.ct === 'libre' ? 'un_cote' : '', unCoteTxt(q.id)], ['alterne', L`En alternant à chaque rep`]], e.ct !== 'libre' && q.cote !== 'alterne' ? '' : q.cote || '') : ''}
  <h2>${titreSeries(sorte(u, e, q.id))}</h2>${reglageSeries(q)}
  ${e.al && u !== 'cal' ? `<h2>${L`Allure visée, facultative`}</h2>${rang(L`Par kilomètre`, 'alE', 5, `<input data-c="allure" inputmode="decimal" maxlength="5" enterkeyhint="done" autocomplete="off" aria-label="${L`Allure visée, minutes et secondes par kilomètre`}" placeholder="${L`Aucune`}" value="${q.al ? mmss(q.al) : ''}">`, L`Allure : 5 secondes de moins`, L`Allure : 5 secondes de plus`)}` : ''}${e.ms === 'cardio' ? `<h2>${L`Intensité visée, facultative`}</h2>${rang(L`De 0 à 10`, 'intE', 1, q.int == null ? L`Aucune` : q.int + '/10', L`Intensité : moins`, L`Intensité : plus`)}` : ''}
  <h2>${L`Pause après chaque série`}</h2>${rang(L`Durée`, 'reposE', 15, texteRepos(q.r), L`15 secondes de moins`, L`15 secondes de plus`)}${q.pb && u === 'reps' ? rang(L`En bas de chaque rep`, 'pbE', 1, q.pb + '\u00a0s', L`Une seconde de moins en bas`, L`Une seconde de plus en bas`) : ''}${copieE(q)}
  ${
    sansKg(e.c)
      ? `<h2>${e.c === 'elastique' ? L`Élastique` : L`Hauteur de la caisse`}</h2><p class="aide">${e.c === 'elastique' ? L`Tu choisis son niveau pendant la séance, de « Très léger » à « Très fort ». L’app reprend le dernier utilisé.` : L`Tu choisis la hauteur pendant la séance, par pas de 5 cm. L’app reprend la dernière utilisée.`}</p>${rang(L`Première séance`, 'kg0E', e.c === 'elastique' ? 1 : 5, !q.kg0 ? L`Au choix` : e.c === 'elastique' ? niveauTxt(q.kg0) : q.kg0 + '\u00a0cm', e.c === 'elastique' ? L`Élastique moins fort` : L`5 centimètres de moins`, e.c === 'elastique' ? L`Élastique plus fort` : L`5 centimètres de plus`)}`
      : monte(e, u)
        ? radios(
            L`Charge`,
            'modeE',
            Object.entries(MODES).map(([k, t]) => [k, t[0]]),
            q.mode
          )
        : ''
  }
  <h2>${L`Options`}</h2>${u === 'reps' && e.c && !sansKg(e.c) ? sw('warm', L`Séries d’échauffement avant`) + (q.ss ? '' : sw('fin', L`Dégressive après la dernière série`)) : ''}<button class="opt" data-a="${q.ss ? 'ssoff' : 'sson'}"><span>${q.ss ? L`Superset : ${EX[q.ss].n}` : L`Enchaîner un deuxième exercice`}</span>${q.ss ? `<u>${L`Retirer`}</u>` : ico.sui}</button>
  <label class="txt" style="margin-top:20px">${L`Note, facultative`}<input data-c="note" maxlength="60" autocomplete="off" enterkeyhint="done" value="${q.note}"></label><button class="lien fin" data-a="supplace">${L`Retirer de la séance`}</button></div><div class="bas colle"><button class="gros" data-a="remonter">${L`Terminé`}</button></div></div>`;
}
/* choix d'un exercice : recherche sans accents, filtre par muscle */
const GR = [
  [L`Pectoraux`, ['pec', 'dentele']],
  [L`Dos`, ['dos', 'trap', 'lombaires']],
  [L`Épaules`, ['delt_ant', 'delt_lat', 'delt_post', 'coiffe']],
  [L`Bras`, ['biceps', 'triceps', 'avant_bras']],
  [L`Cuisses`, ['quadris', 'ischios', 'adducteurs', 'flechisseurs_hanche']],
  [L`Fessiers`, ['fessiers', 'moyen_fessier']],
  [L`Mollets et tibias`, ['mollets', 'tibial']],
  [L`Abdos`, ['abdos', 'obliques']],
  [L`Cou`, ['cou']]
];
const PAGE = 60; /* les exercices courants d'abord, puis la suite à la demande */
/* index refait quand un exercice personnel change ; ceux déjà pratiqués montent un peu */
let CHERCHE = null,
  SIGNE = '';
function trouver(q, garde) {
  const s = Object.entries(EX)
    .map(([id, e]) => id + (e.perso ? e.n : ''))
    .join();
  if (s !== SIGNE) {
    SIGNE = s;
    CHERCHE = chercheur(
      Object.entries(EX).map(([id, e]) => ({
        id,
        n: e.n,
        en: e.en,
        m: [e.m, e.o].filter(Boolean),
        r: [e.r, e.fr].filter(Boolean)
      }))
    );
  }
  const faits = new Set(S.hist.flatMap((h) => h.ex.map((e) => e.id)));
  return CHERCHE(q, {
    garde,
    plus: (id) => (EX[id].perso ? 4 : 0) + (faits.has(id) ? 3 : 0)
  });
}
function resultats() {
  const g = V.g === '' || V.g == null ? null : GR[V.g][1],
    non =
      V.but === 'ss'
        ? placeE().id
        : V.but === 'imp' && V.v.endsWith('.s')
          ? cibleI(V.v.slice(0, -2)).id
          : '';
  const uNon = !non
    ? ''
    : V.but === 'imp'
      ? uniteI(V.v.slice(0, -2))
      : placeE().u;
  const garde = (id) =>
    id !== non &&
    !EX[id].retire &&
    (!non || memeCompte(non, id, uNon)) &&
    (!g || EX[id].f.some((m) => g.includes(m)));
  const vide = !plier(V.q),
    r = vide ? { ids: [] } : trouver(V.q, garde),
    l = vide
      ? Object.keys(EX)
          .filter(garde)
          .sort(
            (a, b) =>
              (EX[b].perso || 0) - (EX[a].perso || 0) ||
              EX[a].v1 - EX[b].v1 ||
              EX[a].n.localeCompare(EX[b].n, LANGUE)
          )
      : r.ids,
    n = V.nb || PAGE;
  return (
    (l.length
      ? `<p class="aide combien">${r.proche ? L`Est-ce que tu cherchais…` : plur(l.length, 'exercice')}</p>`
      : '') +
      l
        .slice(0, n)
        .map(
          (id) =>
            `<div class="li"><button data-a="prendreE" data-v="${id}" ${V.sel ? `aria-pressed="${V.sel.includes(id)}"` : ''}>${vignette(id)}<div><b>${EX[id].n}</b><span>${EX[id].m}</span></div>${V.sel ? `<i class="coche" aria-hidden="true">${coche}</i>` : ''}</button></div>`
        )
        .join('') +
      (l.length > n
        ? `<button class="gris suite2" data-a="suite">${L`Voir la suite`}</button>`
        : '') ||
    `<p class="aide" style="padding-top:18px">${L`Aucun exercice trouvé. Tu peux créer le tien.`}</p>`
  );
}
const coche =
  '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5 5L20 6.5"/></svg>';
const placesLibres = () => LIM.places - seanceE().places.length - V.sel.length;
function barreChoix() {
  const creer = (c) =>
    `<button class="${c}" data-a="editexo" data-v="">${L`Créer un exercice`}</button>`;
  if (!V.sel || !V.sel.length) return creer('gris');
  return `${placesLibres() ? '' : `<p class="aide">${L`Maximum atteint : ${LIM.places} exercices par séance.`}</p>`}<button class="gros" data-a="ajsel">${L`Ajouter ${plur(V.sel.length, 'exercice')}`}</button>${creer('lien fin')}`;
}
function pChoix() {
  return `<div class="scr">${tete(V.but === 'ss' ? L`Exercice à enchaîner` : V.sel ? L`Choisis tes exercices` : L`Choisis un exercice`, V.but === 'imp' ? L`Pour : ${cibleI(V.v).nom}` : seanceE().n)}<div class="cherche"><label class="txt"><input id="qe" type="search" placeholder="${L`Rechercher`}" autocomplete="off" enterkeyhint="search" aria-label="${L`Rechercher un exercice`}" value="${propre(V.q, 40)}"></label><label class="txt"><select id="ge" aria-label="${L`Muscle`}"><option value="">${L`Tous les muscles`}</option>${GR.map((q, i) => `<option value="${i}" ${String(i) === V.g ? 'selected' : ''}>${q[0]}</option>`).join('')}</select></label></div><div class="choix${V.sel ? ' multi' : ''}" id="le">${resultats()}</div><div class="bas colle" id="bc">${barreChoix()}</div></div>`;
}
const compte2 = (x) => (x.ms === 'cardio' ? 'c' : x.ms ? 'm' : x.d ? '1' : '');
function ficheExo(id) {
  const x = id
      ? S.exos[id]
      : V.but === 'imp'
        ? {
            n: cibleI(V.v).nom.slice(0, 40),
            c: cibleI(V.v).c || 'machine',
            mu: cibleI(V.v).mu || 'pec',
            ...ficheDe(uniteI(V.v)),
            ...(cibleI(V.v).c ? { c: cibleI(V.v).c } : {})
          }
        : { n: '', c: 'machine', mu: 'pec' },
    fige = id && S.hist.some((h) => h.ex.some((e) => e.id === id)),
    T = {
      machine: L`Machine ou poulie, poids affiché`,
      haltere: L`Haltères, poids d’un seul`,
      barre: L`Barre de 20 kg comprise`,
      disques: L`Machine à disques, total`,
      lest: L`Poids du corps, lest possible`,
      aide: L`Machine qui aide, comme les tractions`
    };
  ouvrir({
    html: `<h2>${id ? L`Modifier la fiche` : L`Créer un exercice`}</h2><label class="txt">${L`Nom`}<input id="xn" maxlength="40" autocomplete="off" enterkeyhint="done" value="${x.n}"></label><label class="txt">${L`Charge`}<select id="xc" ${fige ? 'disabled' : ''}>${Object.entries(
      T
    )
      .map(
        ([k, t]) =>
          `<option value="${k}" ${x.c === k ? 'selected' : ''}>${t}</option>`
      )
      .join(
        ''
      )}</select></label>${fige ? `<p>${L`La charge ne change plus : cet exercice a déjà un historique.`}</p>` : ''}<label class="txt">${L`Compté en`}<select id="xd" ${id ? 'disabled' : ''}>${[
      ['', L`Reps`],
      ['1', L`Secondes`],
      ['m', L`Mètres`],
      ['c', L`Cardio : temps, distance ou calories`]
    ]
      .map(
        ([v, t]) =>
          `<option value="${v}" ${compte2(x) === v ? 'selected' : ''}>${t}</option>`
      )
      .join(
        ''
      )}</select></label><label class="txt">${L`Muscle principal`}<select id="xm">${Object.entries(
      MUSCLES
    )
      .map(
        ([k, t]) =>
          `<option value="${k}" ${x.mu === k ? 'selected' : ''}>${t}</option>`
      )
      .join(
        ''
      )}</select></label><button class="gros" data-a="gardexo" data-v="${id}">${L`Enregistrer`}</button><button class="gris" data-a="mno">${L`Annuler`}</button>`
  });
}
/* biome-ignore lint/correctness/noUnusedVariables: shared global used by app.js */
const ECRANS_E = {
  import: pImport,
  apercu: pApercu,
  progs: pProgs,
  prog: pProg,
  seanceE: pSeanceE,
  placeE: pPlaceE,
  choix: pChoix
};
/* biome-ignore lint/correctness/noUnusedVariables: shared global used by app.js */
const reglerProfondeur = () =>
  Object.assign(PROF, {
    progs: 1,
    prog: 2,
    import: 2,
    apercu: 3,
    seanceE: 3,
    placeE: 4,
    choix: 5
  });
/* où mène la flèche de retour */
const dessus = () =>
  V.but === 'imp'
    ? { p: 'apercu' }
    : {
        import: { p: 'progs' },
        apercu: { p: 'import' },
        progs: { p: 'home' },
        prog: { p: 'progs' },
        seanceE: { p: 'prog', id: V.id },
        placeE: { p: 'seanceE', id: V.id, s: V.s },
        choix: V.k
          ? { p: 'placeE', id: V.id, s: V.s, k: V.k }
          : { p: 'seanceE', id: V.id, s: V.s }
      }[V.p];

/* biome-ignore lint/correctness/noUnusedVariables: shared global used by app.js */
const ACTIONS_E = {
  ...ACTIONS_I,
  suite() {
    V.nb = (V.nb || PAGE) + PAGE;
    $('#le').innerHTML = resultats();
  },
  accueil() {
    V = { p: 'home' };
    dessiner();
  },
  remonter() {
    if (V.but === 'imp') return retourI();
    /* séance ouverte pour y choisir des exercices, puis quittée sans rien prendre : on n'en garde pas de coquille vide */
    if (V.p === 'choix' && V.sel && V.sel.length && !V.but)
      return ouvrir({
        t: L`Ajouter ${plur(V.sel.length, 'exercice')} ?`,
        p: L`Tu les as cochés sans les ajouter.`,
        ok: L`Ajouter`,
        fn: () => ACTIONS_E.ajsel(),
        no: L`Continuer à choisir`,
        alt: L`Ne rien ajouter`,
        falt: () => {
          V.sel = [];
          ACTIONS_E.remonter();
        }
      });
    if (V.vide && !seanceE().places.length) {
      const p = prog(V.id);
      p.seances = p.seances.filter((z) => z.id !== V.s);
      if (V.vide.prog) S.progs = S.progs.filter((x) => x !== p);
      V = V.vide.de;
      maj2();
      return dessiner();
    }
    if (V.p === 'seanceE') COPIE = null;
    V = dessus();
    dessiner();
  },
  progs() {
    V = { p: 'progs' };
    dessiner();
  },
  prog(v) {
    V = { p: 'prog', id: v };
    dessiner();
  },
  seanceE(v) {
    V = { p: 'seanceE', id: V.id, s: v };
    dessiner();
  },
  placeE(v) {
    V = { p: 'placeE', id: V.id, s: V.s, k: v };
    dessiner();
  },
  creerprog() {
    let n = L`Mon programme`,
      i = 2;
    while (progs().some((p) => p.n === n)) n = L`Mon programme` + ' ' + i++;
    const p = { id: neufId('p'), n, seances: [] };
    S.progs.push(p);
    CREE = p.id;
    ouvrirSeance(p, true);
  },
  copierprog() {
    const o = prog(V.id),
      p = copierProgramme(o, propre(L`Copie de ${o.n}`, 30));
    S.progs.push(p);
    maj2();
    V = { p: 'prog', id: p.id };
    dessiner();
  },
  supprog() {
    const p = prog(V.id);
    ouvrir({
      t: L`Supprimer « ${p.n} » ?`,
      p: L`Tes séances déjà faites restent dans l’historique.`,
      ok: L`Supprimer`,
      fn: () => {
        S.progs = S.progs.filter((q) => q !== p);
        if (S.prog === p.id) S.prog = '';
        maj2();
        V = { p: 'progs' };
        dessiner();
      }
    });
  },
  utiliser() {
    const m = S.mod;
    S.prog = V.id;
    maj2();
    S.mod = m;
    garder();
    Pont.horsLigne(S.reg.sexe);
    V = { p: 'home' };
    dessiner();
  },
  ajseance() {
    ouvrirSeance(prog(V.id));
  },
  finiS() {
    COPIE = null;
    if (CREE === V.id && PROGRAMME.id === V.id) {
      CREE = '';
      V = { p: 'acc' };
    } else V = { p: 'prog', id: V.id };
    dessiner();
  },
  supseance() {
    const z = seanceE(),
      f = () => {
        const p = prog(V.id);
        p.seances = p.seances.filter((q) => q !== z);
        maj2();
        V = { p: 'prog', id: V.id };
        dessiner();
      };
    if (!z.places.length) return f();
    ouvrir({
      t: L`Supprimer « ${z.n} » ?`,
      p: L`Elle disparaît du programme. Tes séances déjà faites restent dans l’historique.`,
      ok: L`Supprimer`,
      fn: f
    });
  },
  deplacer(v, b) {
    feuilleDeplacer(b.dataset.g, v);
  },
  bouge(v, b) {
    const g = b.dataset.g,
      i = listeE(g).findIndex((q) => (g === 'seanceE' ? q.id : q.k) === v);
    deplacerE(g, i, i + +b.dataset.s);
    feuilleDeplacer(g, v);
  },
  ajplace() {
    V = { p: 'choix', id: V.id, s: V.s, sel: [] };
    dessiner();
  },
  changerE() {
    V = { p: 'choix', id: V.id, s: V.s, k: V.k };
    dessiner();
  },
  sson() {
    V = { p: 'choix', id: V.id, s: V.s, k: V.k, but: 'ss' };
    dessiner();
  },
  ssoff() {
    placeE().ss = '';
    maj2();
    dessiner(false);
  },
  prendreE(v, b) {
    if (V.sel) {
      const i = V.sel.indexOf(v);
      if (i >= 0) V.sel.splice(i, 1);
      else if (placesLibres() > 0) V.sel.push(v);
      else return;
      if (!b) {
        V.q = '';
        return dessiner(false);
      } /* exercice tout juste créé : la liste est refaite, il est en tête */
      b.setAttribute('aria-pressed', String(i < 0));
      $('#bc').innerHTML = barreChoix();
      const c = $('#qe');
      if (document.activeElement === c) c.select();
      return;
    }
    if (V.but === 'imp') {
      placerI(V.v, v);
      garder();
      return retourI();
    }
    if (V.but === 'ss') Object.assign(placeE(), { ss: v, fin: '' });
    /* autre exercice : nouvelle place, pour ne pas mélanger deux historiques */ else if (
      V.k
    ) {
      const q = placeE();
      if (q.id !== v) {
        const avant = uniteDe(EX[q.id], q.u),
          u = uniteDe(EX[v], avant);
        if (u !== avant) {
          q.s = q.s.map(() => plageDe(v, u));
          Object.assign(q, { ss: '', fin: '', warm: 0, mode: 'class' });
        }
        for (const c of PLUS) delete q[c];
        if (u !== cibles(EX[v])[0]) q.u = u;
        q.id = v;
        q.k = neufId('k');
        if (q.ss === v) q.ss = '';
        V.k = q.k;
      }
    }
    maj2();
    V = { p: 'placeE', id: V.id, s: V.s, k: V.k };
    dessiner();
  },
  ajsel() {
    const z =
      seanceE(); /* un cardio se fait en général d'une traite : une seule série */
    for (const id of V.sel) {
      const e = EX[id];
      z.places.push({
        k: neufId('k'),
        id,
        s: (e.ms === 'cardio' ? [0] : [0, 0, 0]).map(() => plageDe(id)),
        r: 90,
        mode: 'class',
        note: '',
        warm:
          !z.places.length &&
          uniteDe(e) === 'reps' &&
          e.c &&
          e.c !== 'lest' &&
          !sansKg(e.c)
            ? 1
            : 0,
        fin: '',
        ss: ''
      });
    }
    maj2();
    V = { p: 'seanceE', id: V.id, s: V.s };
    dessiner();
  },
  plageE(v) {
    const q = placeE(),
      x = v.split('-').map(Number);
    q.s = q.s.map(() => x.slice());
    maj2();
    dessiner(false);
  },
  detailE() {
    V.det = 1;
    dessiner(false);
  },
  serieE(v) {
    const s = placeE().s;
    if (+v > 0) s.push(s[s.length - 1].slice());
    else s.pop();
    maj2();
    dessiner(false);
  },
  reposE(v) {
    const q = placeE();
    q.r = Math.min(600, Math.max(0, q.r + +v));
    maj2();
    dessiner(false);
  },
  modeE(v) {
    placeE().mode = v;
    maj2();
    dessiner(false);
  },
  /* un autre objectif : les séries repartent sur une valeur de cette unité, ce qui ne s'y applique pas s'efface */
  uniteE(v) {
    const q = placeE(),
      e = EX[q.id];
    if (v === uniteDe(e, q.u)) return;
    if (v === cibles(e)[0]) delete q.u;
    else q.u = v;
    q.s = q.s.map(() => objectifDefaut(e, v).slice());
    if (v === 'cal') delete q.al;
    if (v !== 'reps') {
      delete q.cote;
      delete q.pb;
      Object.assign(q, { fin: '', warm: 0, mode: 'class' });
    }
    if (q.ss && !memeCompte(q.id, q.ss, q.u)) q.ss = '';
    V.det = 0;
    maj2();
    dessiner(false);
  },
  coteE(v) {
    const q = placeE();
    if (v) q.cote = v;
    else delete q.cote;
    maj2();
    dessiner(false);
  },
  kg0E(v) {
    const q = placeE(),
      c = EX[q.id].c,
      pas1 = c === 'elastique' ? 1 : 5,
      n = !q.kg0 ? (+v > 0 ? (c === 'elastique' ? 3 : 40) : 0) : q.kg0 + +v;
    if (n < pas1) delete q.kg0;
    else q.kg0 = Math.min(KG0[c], n);
    maj2();
    dessiner(false);
  },
  copiereglage() {
    const q = placeE(),
      cibles_ = seanceE().places.filter((x) => x !== q && enReps(x));
    COPIE = {
      z: seanceE(),
      de: q.k,
      apres: reglage(q),
      avant: cibles_.map((x) => [x.k, reglage(x)])
    };
    for (const x of cibles_) {
      x.s = q.s.map((s) => s.slice());
      x.r = q.r;
    }
    maj2();
    dessiner(false);
  },
  annulcopie() {
    if (COPIE)
      for (const [k, avant] of COPIE.avant) {
        const x = COPIE.z.places.find((p) => p.k === k);
        if (x && reglage(x) === COPIE.apres) [x.s, x.r] = JSON.parse(avant);
      }
    COPIE = null;
    maj2();
    dessiner(false);
  },
  intE(v) {
    const q = placeE(),
      n = q.int == null ? (+v > 0 ? 5 : null) : q.int + +v;
    if (n == null || n < 0) delete q.int;
    else q.int = Math.min(10, n);
    maj2();
    dessiner(false);
  },
  alE(v) {
    const q = placeE(),
      n = q.al ? q.al + +v : +v > 0 ? 360 : 0;
    if (n < ALLURE[0]) delete q.al;
    else q.al = Math.min(ALLURE[1], n);
    maj2();
    dessiner(false);
  },
  pbE(v) {
    const q = placeE(),
      n = (q.pb || 0) + +v;
    if (n < 1) delete q.pb;
    else q.pb = Math.min(10, n);
    maj2();
    dessiner(false);
  },
  optE(v) {
    const q = placeE();
    q[v] = q[v] ? '' : v === 'fin' ? 'drop' : 1;
    maj2();
    dessiner(false);
  },
  supplace() {
    const z = seanceE(),
      q = placeE();
    ouvrir({
      t: L`Retirer cet exercice ?`,
      p: L`${EX[q.id].n} ne sera plus dans cette séance. Ton historique ne change pas.`,
      ok: L`Retirer`,
      fn: () => {
        z.places = z.places.filter((x) => x !== q);
        maj2();
        V = { p: 'seanceE', id: V.id, s: V.s };
        dessiner();
      }
    });
  },
  editexo: ficheExo,
  gardexo(id) {
    const n = propre($('#xn').value, 40);
    if (!n) {
      $('#xn').style.borderColor = 'var(--ca)';
      return $('#xn').focus();
    }
    const k = id || neufId('x'),
      v = id ? compte2(S.exos[id]) : $('#xd').value,
      c = $('#xc').value,
      charge = c !== 'lest' && c !== 'aide';
    /* cardio : aucune charge ; distance : chargée seulement si le type de charge porte un poids */
    S.exos[k] = {
      n,
      c: v === 'c' || (v === 'm' && !charge) ? '' : c,
      mu: $('#xm').value,
      ...(v === '1'
        ? { d: 1 }
        : v === 'm'
          ? { ms: charge ? 'charge_distance' : 'distance' }
          : v === 'c'
            ? { ms: 'cardio' }
            : {})
    };
    installerExos();
    fermer();
    if (id) {
      maj2();
      dessiner(false);
    } else ACTIONS_E.prendreE(k);
  }
};
/* une séance neuve s'ouvre directement sur le choix des exercices */
let CREE = '';
function ouvrirSeance(p, neuf) {
  const z = { id: neufId('s'), n: nomSeance(p), j: 0, places: [] },
    de = V;
  p.seances.push(z);
  maj2();
  V = { p: 'choix', id: p.id, s: z.id, sel: [], vide: { de, prog: neuf } };
  dessiner();
}
/* un titre qui passe d'une à deux lignes déplace la page : on attend la fin de l'appui en cours */
const titrer = (n) => {
  const h = $('#app h1');
  setTimeout(() => {
    h.textContent = n;
  }, 300);
};
/* champs de l'éditeur : l'écran n'est pas redessiné, sinon le bouton touché juste après serait perdu */
document.addEventListener('change', (e) => {
  const t = e.target,
    c = t.dataset.c;
  if (t.id === 'ge') {
    V.g = t.value;
    V.nb = 0;
    $('#le').innerHTML = resultats();
    return;
  }
  if (!c || !V.id) return;
  if (c === 'prog') {
    const p = prog(V.id);
    p.n = propre(t.value, 30) || p.n;
    t.value = p.n;
    titrer(p.n);
  } else if (c === 'seance') {
    const z = seanceE();
    z.n = propre(t.value, 18) || z.n;
    t.value = z.n;
    titrer(z.n);
  } else if (c === 'jour') seanceE().j = +t.value;
  else if (c === 'note') {
    placeE().note = propre(t.value, 60);
    t.value = placeE().note;
  } else if (c === 'allure') {
    const q = placeE(),
      n = lireDuree(t.value),
      vide = !t.value.trim(),
      bon = n >= ALLURE[0] && n <= ALLURE[1];
    if (vide) delete q.al;
    else if (bon) q.al = n;
    refuserE(
      t.closest('.opt'),
      vide || bon
        ? ''
        : L`Écris une allure par kilomètre, entre 1:30 et 30:00 (4:30).`
    );
    t.value = q.al ? mmss(q.al) : '';
  } else {
    const q = placeE(),
      u = uniteDe(EX[q.id], q.u),
      k = sorte(u, EX[q.id], q.id),
      i = t.dataset.i,
      x = i === 'tout' ? q.s[0].slice() : q.s[+i],
      n = lireCase(t.value, k, u),
      l = c === 'lo' ? 0 : 1;
    refuserE(t.closest('.sr'), n ? '' : REFUS[k]);
    if (n) {
      /* objectif unique (10 à 10) : la première case le change tout entier, la seconde en fait une plage */ if (
        l === 0 &&
        x[0] === x[1]
      )
        x[1] = n;
      x[l] = n;
      if (x[0] > x[1]) x[1 - l] = n;
      if (i === 'tout') q.s = q.s.map(() => x.slice());
    }
    t.closest('.sr')
      .querySelectorAll('input')
      .forEach((y, j) => {
        y.value = dansCase(x[j], k);
      });
    t.closest('.edit')
      .querySelectorAll('.puces button')
      .forEach((b) => {
        b.setAttribute(
          'aria-pressed',
          String(q.s.every((y) => y.join('-') === b.dataset.v))
        );
      });
  }
  maj2();
});
document.addEventListener('input', (e) => {
  if (e.target.id === 'qe') {
    V.q = e.target.value;
    V.nb = 0;
    $('#le').innerHTML = resultats();
  }
});
/* clavier ouvert pendant une recherche : en-tête réduit, pour voir plus de résultats ; « Ajouter » reste au-dessus du clavier, qui recouvre la page sur iPhone */
let pousse = 0;
const HAUT0 = Math.max(innerHeight, 1);
function serrer() {
  clearTimeout(pousse);
  const q = $('#qe'),
    s = q && q.closest('.scr');
  if (!s) return;
  const v = window.visualViewport,
    h = v ? v.height : innerHeight;
  s.style.setProperty(
    '--clavier',
    Math.max(0, innerHeight - h - (v ? v.offsetTop : 0)) + 'px'
  );
  if (document.activeElement === q && h < Math.max(HAUT0, innerHeight) * 0.8)
    s.classList.add('tape');
  else
    pousse = setTimeout(() => {
      s.classList.remove('tape');
      s.style.removeProperty('--clavier');
    }, 350);
}
for (const n of ['focusin', 'focusout']) document.addEventListener(n, serrer);
window.addEventListener('resize', serrer);
if (window.visualViewport) {
  visualViewport.addEventListener('resize', serrer);
  visualViewport.addEventListener('scroll', serrer);
}
document.addEventListener('focusin', (e) => {
  if (e.target.matches('.sr input,.opt input,#qe') && e.target.value)
    setTimeout(() => e.target.select(), 0);
});
document.addEventListener('keydown', (e) => {
  if (
    e.key === 'Enter' &&
    e.target.matches('.txt input,.sr input,.opt input')
  ) {
    e.preventDefault();
    e.target.blur();
  }
});
