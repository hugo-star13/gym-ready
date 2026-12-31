'use strict';
/* ---------- Programme préparé avec un outil d'IA ----------
   La personne copie texteClaude(), le colle dans son outil d'IA avec son programme, puis rapporte la réponse ici.
   Tout ce qui revient est une donnée non fiable : textes passés par propre(), nombres bornés, exercices cherchés dans EX.
   Rien n'est écarté en silence : chaque écart est dit dans l'aperçu, et un exercice non reconnu attend un choix.
   Partie sans interface, testable seule : lireReponse, analyser, reconnaitre, construire. */
const FORMAT = 'programme-muscu',
  FORMAT_V = 2,
  LUES = [1, 2]; /* la version 1 (reps et secondes seules) reste lue */
/* pour un exercice absent de l'app : de quoi remplir sa fiche */
const MATERIELS = {
  barre: 'barre',
  halteres: 'haltere',
  haltere: 'haltere',
  machine: 'machine',
  poulie: 'machine',
  disques: 'disques',
  poids_du_corps: 'lest',
  assistance: 'aide'
};
const CHARGES = { meme: 'class', lourd_puis_leger: 'top', croissante: 'pyr' };
const str = (v) =>
  typeof v === 'string' ? v : typeof v === 'number' ? String(v) : '';
const plageDe = (id, u) =>
  objectifDefaut(EX[id], uniteDe(EX[id], u)); /* objectif par défaut */
/* « 5 km », « 20 min » : ramenés aux unités de l'app. null si l'unité n'est pas connue */
const UNITES_LUES = [
  [/^(rep|pow)/, 'reps', 1],
  [/^min/, 's', 60],
  [/^(s$|sec|sek)/, 's', 1],
  [/^(km|kilom)/, 'm', 1000],
  [/^(m$|met)/, 'm', 1],
  [/^(cal|kcal|kal)/, 'cal', 1]
];
const uniteLue = (t) =>
  t ? UNITES_LUES.find((q) => q[0].test(t)) || null : UNITES_LUES[0];
/* « 5:30 », « 5'30 /km » ou 5,5 minutes : en secondes par kilomètre ; null si illisible ou hors limites */
function allureLue(v) {
  const t = str(v)
      .trim()
      .toLowerCase()
      .replace(/\s*(min)?\s*\/\s*km$/, ''),
    m = /^(\d{1,2})\s*(?::|'|’|min|m)\s*([0-5]\d)?$/.exec(t),
    s = m
      ? +m[1] * 60 + +(m[2] || 0)
      : /^\d{1,2}([.,]\d+)?$/.test(t)
        ? Math.round(+t.replace(',', '.') * 60)
        : 0;
  return s >= ALLURE[0] && s <= ALLURE[1] ? s : null;
}
const FORCES_I = ['tres_leger', 'leger', 'moyen', 'fort', 'tres_fort'];
const platI = (t) =>
  String(t)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/œ/g, 'oe')
    .replace(/ł/g, 'l')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
const VIDES = new Set(
  'a au aux la le les l de du des d un une avec en sur et the with on to of z ze na w do i o za przy'.split(
    ' '
  )
);
/* un même exercice a plusieurs noms : on ramène le nom lu et ceux de l'app à la même écriture */
const SYN = [
  ['presses? a jambes', 'presse cuisse'],
  ['developpes? nuque|behind the neck press|btn press', 'developpe nuque'],
  ['shrugs?|haussements? d epaules?', 'haussement'],
  ['front raises?|elevations? avant', 'elevation frontale'],
  ['(?:side )?lateral raises?', 'elevation laterale'],
  ['front squats?', 'squat avant'],
  ['box squats?', 'squat caisse'],
  ['caissons?|box', 'caisse'],
  ['(?:au )?poids du corps|bodyweight|pdc', 'sans charge'],
  ['air squats?', 'squat sans charge'],
  ['cables?', 'poulie'],
  ['hyper ?extensions?|bancs? a lombaires', 'extension banc 45'],
  ['poussees? de hanches?|glute thrust', 'hip thrust'],
  ['(?:mains? rapprochees?|close grip|prise etroite)', 'prise serree'],
  ['(?:au dessus de|derriere) la tete|overhead triceps? extensions?', 'nuque'],
  ['triceps nuque', 'extension nuque'],
  ['extensions? triceps nuque', 'extension nuque'],
  ['(?:triceps? )?pushdowns?', 'extension triceps poulie haute'],
  ['crunches', 'crunch'],
  ['wrist curls?|curls? (?:des )?poignets?', 'flexion poignet'],
  ['skull ?crushers?', 'barre front'],
  ['reverse lunges?', 'fente arriere'],
  ['lunges?', 'fente'],
  ['walking', 'marchee'],
  ['chin ups?', 'traction supination'],
  ['rack pulls?', 'tirage butee'],
  ['drag curls?', 'curl glisse long buste'],
  ['floor press', 'developpe sol'],
  ['close stance', 'pied serre'],
  ['lat pull down', 'tirage vertical'],
  ['lat pulldown', 'tirage vertical'],
  ['romanian deadlift', 'rdl'],
  ['souleves? de terre roumain', 'rdl'],
  ['souleves? de terre', 'deadlift'],
  ['sdt', 'deadlift'],
  ['overhead press', 'ohp'],
  ['shoulder press', 'ohp'],
  ['developpes? (?:militaire|epaules?)', 'ohp'],
  ['dm', 'ohp'],
  ['dc', 'developpe couche'],
  ['di', 'developpe incline'],
  ['bench press', 'developpe couche'],
  ['squats? bulgares?', 'fente bulgare'],
  ['split squats? bulgares?', 'fente bulgare'],
  ['pec deck', 'butterfly'],
  ['reverse butterfly', 'butterfly inverse'],
  ['face pull', 'tirage visage'],
  ['mollets? debout', 'mollet genou tendu'],
  ['mollets? assis', 'mollet genou flechi'],
  ['curls? marteaux?', 'curl marteau'],
  ['pull ?ups?', 'traction'],
  ['push ?ups?', 'pompe'],
  ['chinups?', 'traction supination'],
  ['fl(?:yes?|ies)', 'fly'],
  ['pec?k ?deck|pec fly', 'butterfly'],
  ['skull ?crushers?', 'barre front'],
  ['roulettes?', 'roue'],
  ['leg press', 'presse cuisse'],
  ['presse a (?:disques|poids reglables)', 'presse cuisse'],
  ['allonge', 'couche'],
  ['dumbbells?|db|halt', 'haltere'],
  ['barbell|bb', 'barre'],
  ['kb', 'kettlebell'],
  ['row', 'rowing']
].map(([x, y]) => [new RegExp('\\b(?:' + x + ')\\b', 'g'), y]);
/* noms trop courts pour être tranchés : l'exercice le plus courant est proposé en premier */
const COURANTS = {
  'tapis incline': 'tapis_incl',
  'tapis roulant incline': 'tapis_incl',
  'marche inclinee': 'tapis_incl',
  'incline treadmill': 'tapis_incl',
  'presse horizontale': 'presse_m',
  'presse assise': 'presse_m',
  'seated leg press': 'presse_m',
  squat: 'squat',
  'squat arriere': 'squat',
  'barre front': 'front_ez',
  skullcrusher: 'front_ez',
  'curl pupitre': 'pupitre_ez',
  'curl larry scott': 'pupitre_ez',
  'developpe militaire': 'ohp',
  'developpe epaules machine': 'ohp_mp',
  'developpe machine': 'couche_mp',
  'chest press': 'couche_mp',
  'rowing barre': 'rowing_barre',
  traction: 'tractions',
  'tirage horizontal': 'tirage_h',
  ecarte: 'ecarte_halt',
  'ecarte poulie': 'croise_milieu',
  'curl biceps': 'curl_halt',
  'curl biceps barre': 'curl_barre',
  'extension mollet': 'mollets_de',
  'squat barre': 'squat',
  'back squat': 'squat',
  planche: 'planche',
  gainage: 'planche',
  'extension triceps poulie haute': 'tri_barre',
  'extension triceps poulie': 'tri_barre',
  'triceps poulie haute': 'tri_barre',
  'triceps poulie': 'tri_barre',
  'triceps pushdown': 'tri_barre',
  'fente arriere': 'fente_arr',
  'fente marchee': 'marchees_halt',
  'fente bulgare': 'bulgares',
  'split squat': 'bulgares',
  dips: 'dips',
  'dips barre': 'dips',
  'gainage ventral': 'planche',
  'gainage frontal': 'planche',
  'gainage coude': 'planche',
  'planche haute': 'planche_haute',
  'gainage lateral': 'laterale',
  'releve bassin': 'pont',
  'tirage menton': 'menton_barre',
  'developpe serre': 'serre_barre',
  'mountain climber': 'grimpeur',
  'releve jambe': 'jambes_susp',
  'shrug': 'shrug_halt',
  'hip thrust': 'hip_thrust',
  'crunch': 'crunch',
  'butterfly': 'pecdeck',
  'pec deck': 'pecdeck'
};
/* noms que l'app a portés avant : reconnus à l'identique, pour les programmes écrits avec eux */
const ANCIENS = {
  'presse a poids reglables': 'presse_m',
  'presse assise poids reglables': 'presse_m'
};
/* autres noms d'usage, sans ambiguïté ; un nom qui peut désigner plusieurs exercices va dans COURANTS */
const ALIAS = {
  presse_m: ['Presse à poids réglables', 'Presse assise, poids réglables'],
  tractions: ['Tractions pronation', 'Tractions prise pronation'],
  tract_lat: [
    'Tirage poitrine',
    'Tirage poitrine poulie haute',
    'Tirage vertical',
    'Tirage vertical poulie haute',
    'Lat pulldown',
    'Tirage poitrine prise large'
  ],
  tirage_h: [
    'Tirage horizontal poulie',
    'Tirage assis',
    'Tirage assis poulie',
    'Rowing poulie basse',
    'Rowing assis poulie',
    'Cable row',
    'Tirage poulie basse'
  ],
  croise_milieu: [
    'Cable crossover',
    'Cross over',
    'Crossover',
    'Écarté poulie vis à vis',
    'Écarté debout poulie'
  ],
  pecdeck: ['Écarté machine', 'Pec fly machine'],
  oiseau: [
    'Oiseau',
    'Oiseau haltères',
    'Rear delt fly',
    'Oiseau assis haltères'
  ],
  reverse_pec: ['Reverse fly machine', 'Oiseau machine', 'Rear delt machine'],
  ohp_ar: ['Développé Arnold', 'Arnold'],
  concentre: ['Curl concentration'],
  rowing_supi: ['Rowing yates', 'Yates row'],
  roue: ['Roue abdominale', 'Ab wheel', 'Ab roller', 'Roulette abdos'],
  hyper45: ['Extension lombaires', 'Banc à lombaires'],
  russe: ['Russian twist', 'Twist russe'],
  swing: ['Swing kettlebell', 'Kettlebell swing'],
  legext: [
    'Extension de jambes',
    'Extension des jambes',
    'Extension quadriceps machine'
  ],
  legcurl: ['Flexion de jambes couché', 'Leg curl allongé'],
  legcurl_as: ['Flexion de jambes assis'],
  mollets_de: ['Mollets debout', 'Mollets debout machine'],
  mollets_as: ['Mollets assis', 'Mollets assis machine'],
  abd_mach: ['Abducteurs', 'Hip abduction machine', 'Abduction machine'],
  add_mach: ['Adducteurs', 'Hip adduction machine', 'Adduction machine'],
  tri_corde: [
    'Triceps corde',
    'Triceps poulie corde',
    'Pushdown corde',
    'Rope pushdown'
  ],
  crunch_poulie: ['Crunch poulie', 'Cable crunch'],
  grimpeur: ['Mountain climbers', 'Grimpeur'],
  grimpeur_croise: ['Grimpeur croisé'],
  grimpeur_glisse: ['Grimpeur glissé']
};
/* noms d'usage propres à la langue choisie */
if (DICO[LANGUE]) {
  const d = DICO[LANGUE],
    autres = { ...COURANTS };
  for (const k in COURANTS) delete COURANTS[k];
  Object.assign(COURANTS, d.courants, autres);
  for (const k in d.alias) ALIAS[k] = [...(ALIAS[k] || []), ...d.alias[k]];
}
const cleI = (m) => [...m].sort().join(' ');
const motsI = (t) =>
  new Set(
    SYN.reduce((q, [x, y]) => q.replace(x, y), platI(t))
      .split(' ')
      .filter((m) => m && !VIDES.has(m))
      .map((m) => (m.length > 3 ? m.replace(/[sx]$/, '') : m))
  );

/* la liste des noms donnée à l'outil d'IA, condensée : « Adduction {à la poulie;élastique} » vaut deux noms (un seul niveau, jamais de case vide) */
function condenser(noms) {
  const mots = (n) => n.split(' ');
  const faire = (l, p) => {
    if (l.length === 1) return l[0];
    const seul = l.filter((n) => mots(n).length === p),
      suite = l.filter((n) => mots(n).length > p),
      t = new Map();
    for (const n of suite) {
      const k = mots(n)[p];
      if (!t.has(k)) t.set(k, []);
      t.get(k).push(n);
    }
    if (!seul.length && t.size === 1) return faire(l, p + 1);
    const fendu = [
        ...seul,
        ...[...t.values()].map((g) => faire(g, p + 1))
      ].join('\n'),
      tete = mots(l[0]).slice(0, p).join(' ');
    if (suite.length < 2) return fendu;
    const groupe = [
      ...seul,
      tete + ' {' + suite.map((n) => mots(n).slice(p).join(' ')).join(';') + '}'
    ].join('\n');
    return groupe.length < fendu.length ? groupe : fendu;
  };
  const t = new Map();
  for (const n of noms) {
    const k = mots(n)[0];
    if (!t.has(k)) t.set(k, []);
    t.get(k).push(n);
  }
  return [...t.values()].map((g) => faire(g, 1)).join('\n');
}
function texteClaude() {
  const noms = Object.values(EX)
      .filter((e) => !e.perso && !e.retire)
      .map((e) => e.n)
      .sort((a, b) => a.localeCompare(b, LANGUE)),
    d = DICO[LANGUE];
  if (d)
    return d.prompt({
      FORMAT,
      FORMAT_V,
      LIM,
      pec: MUSCLES.pec,
      muscles: Object.values(MUSCLES).join(' ; '),
      noms: condenser(noms)
    });
  return `Tu prépares un programme de musculation pour l'importer dans mon application. Si mon programme n'est pas encore dans la discussion, réponds seulement : « Envoie-moi ton programme : texte, photo ou PDF. »

Quand tu l'as, traduis-le sans rien inventer. N'ajoute, ne retire et n'améliore aucun exercice. S'il manque une information indispensable, comme le nombre de séries, pose-moi une seule question courte. Sinon, réponds avec un seul bloc de code JSON complet, sans texte autour.

Forme exacte :
{
  "format": "${FORMAT}",
  "version": ${FORMAT_V},
  "nom": "Nom du programme",
  "seances": [
    {
      "nom": "Haut du corps",
      "jour": "lundi",
      "exercices": [
        {
          "nom": "Développé couché haltères",
          "texte_origine": "DC halt. 3x8-12",
          "materiel": "halteres",
          "muscle": "${MUSCLES.pec}",
          "unite": "reps",
          "series": [{ "min": 8, "max": 12 }, { "min": 8, "max": 12 }, { "min": 8, "max": 12 }],
          "intensite": null,
          "hauteur_cm": null,
          "elastique": null,
          "cote": null,
          "pause_bas": null,
          "allure": null,
          "pause": 90,
          "charge": "meme",
          "echauffement": false,
          "degressive": false,
          "superset": null,
          "note": ""
        }
      ]
    }
  ],
  "remarques": []
}

Règles :
- La liste des noms, à la fin, est condensée : « Adduction {à la poulie;élastique} » désigne deux exercices, « Adduction à la poulie » et « Adduction élastique ». Écris toujours un nom entier, sans accolades ni point-virgule.
- "nom" d'un exercice : copie exactement un nom de la liste ci-dessous si c'est le même exercice avec le même matériel. Sinon, écris son nom français habituel avec le matériel. Ne choisis jamais un exercice seulement ressemblant.
- "texte_origine" : ce qui est écrit dans mon programme, 80 caractères au plus.
- "materiel" : "barre", "halteres", "machine" (machine à poids ou poulie), "disques" (machine à charger avec des disques), "poids_du_corps" ou "assistance" (machine qui aide). Le plus proche.
- "muscle" : le muscle principal, choisi dans cette liste : ${Object.values(MUSCLES).join(' ; ')}.
- "unite" : ce que compte une série. "reps" ; "secondes" pour un exercice tenu ou une durée (20 min = 1200) ; "metres" pour une distance (5 km = 5000) ; "calories". Une seule par exercice : si mon programme en donne deux, garde celle qui fixe l'objectif et mets l'autre dans "note".
- "intensite" : pour du cardio seulement, l'intensité visée de 0 à 10, sinon null.
- "hauteur_cm" : la hauteur d'une caisse pour un saut ou une montée, en centimètres, sinon null.
- "elastique" : la force d'un élastique, "tres_leger", "leger", "moyen", "fort" ou "tres_fort", sinon null.
- "cote" : pour un exercice à un bras ou une jambe, "un_cote" (toutes les reps d'un côté puis de l'autre) ou "alterne" (en changeant de côté à chaque rep), null si rien n'est dit.
- "pause_bas" : secondes d'arrêt en bas de chaque rep (« squat pause 2 s » donne 2), sinon null.
- "allure" : pour la course à pied seulement, l'allure visée en minutes par kilomètre, écrite "5:30", sinon null. « 30 min à 5:30/km » donne "unite": "secondes", min et max 1800, "allure": "5:30". Une vitesse en km/h se convertit en allure.
- Des intervalles comme « 8 × 500 m » font huit séries de 500 m, la récupération dans "pause". Un échauffement ou un retour au calme en cardio est un exercice avec une seule série.
- Reps « par jambe » ou « par bras » : écris les reps d'un seul côté, avec « Par côté » dans "note".
- "series" : un élément par série de travail, ${LIM.series} au plus, "min" et "max" dans l'unité choisie. « 3x10 » donne trois fois { "min": 10, "max": 10 }. « Au maximum » donne { "min": 1, "max": 30 }, avec « Maximum de reps » dans "note". Ne compte pas les séries d'échauffement.
- "pause" : en secondes, de 0 à 600. Si elle n'est pas indiquée, mets 90 et dis-le dans "remarques".
- "charge" : "meme" (même charge à chaque série), "lourd_puis_leger" ou "croissante". Mets "meme" si rien n'est dit.
- "echauffement" : true si des séries d'échauffement sont prévues avant cet exercice.
- "degressive" : true si la dernière série est dégressive (drop set).
- "superset" : null, ou { "nom": "...", "texte_origine": "...", "materiel": "...", "muscle": "..." } pour le deuxième exercice enchaîné sans pause. Il suit les mêmes séries et les mêmes reps, et ne figure pas une deuxième fois dans "exercices". À partir de trois exercices enchaînés, ou si leurs reps diffèrent, écris-les séparément et dis-le dans "remarques".
- "note" : 60 caractères au plus. Mets-y le tempo, le RPE ou la charge prévue s'il y en a.
- Charges : l'application n'importe aucun poids chiffré. Si mon programme en prévoit un, écris-le dans "note" en disant ce qu'il compte. Machine à disques : les disques d'un seul côté (« 40 kg par côté ») ; si mon programme précise que c'est le total des disques, divise par deux. Haltères ou kettlebells : le poids d'un seul. Barre : le total, barre comprise. Si mon programme ne précise pas, recopie le nombre sans le changer.
- "jour" : un jour en minuscules, ou null.
- ${LIM.seances} séances et ${LIM.places} exercices par séance au plus. Nom du programme : 30 caractères au plus. Nom d'une séance : 18 au plus. Si le programme change selon les semaines, prépare la première semaine et dis-le dans "remarques".
- "remarques" : phrases courtes sur ce que tu n'as pas pu lire, deviné ou traduit. Laisse la liste vide s'il n'y a rien.

Exercices connus de l'application :
${condenser(noms)}`;
}

/* réponse collée entière, avec ou sans texte autour ; null si aucun objet lisible */
function lireReponse(t) {
  t = String(t || '');
  if (t.length > 300000) return null;
  const bloc = /```(?:json)?\s*([\s\S]*?)```/i.exec(t),
    l = [bloc && bloc[1], t.slice(t.indexOf('{'), t.lastIndexOf('}') + 1)];
  const droit = (s) =>
    s
      .replace(/[“”]/g, '"')
      .replace(
        /\u00a0/g,
        ' '
      ); /* défauts courants des outils d'IA : guillemets courbes, virgule en trop */
  for (const s of l)
    if (s)
      for (const v of [s, droit(s), droit(s).replace(/,(\s*[}\]])/g, '$1')])
        try {
          const o = JSON.parse(v);
          if (o && typeof o === 'object' && !Array.isArray(o)) return o;
        } catch {}
  return null;
}

/* { id } si le nom désigne un seul exercice ; sinon les plus proches, à proposer sans choisir à la place de la personne */
function reconnaitre(nom) {
  const p = platI(nom),
    m = motsI(nom),
    cle = cleI(m),
    pareils = [],
    proches = [];
  if (!m.size) return { id: '', sug: [] };
  if (ANCIENS[p] && EX[ANCIENS[p]]) return { id: ANCIENS[p], sug: [] };
  for (const [id, e] of Object.entries(EX)) {
    if (platI(e.n) === p) return { id, sug: [] };
    let s = 0;
    e.mots =
      e.mots ||
      [e.n, e.fr, e.en, ...(ALIAS[id] || [])].filter(Boolean).map(motsI);
    for (const x of e.mots) {
      let c = 0;
      for (const k of m) if (x.has(k)) c++;
      s = Math.max(s, (2 * c) / (m.size + x.size));
      if (cleI(x) === cle && !pareils.includes(id)) pareils.push(id);
    }
    if (s > 0.34)
      proches.push([
        s + (e.v1 > 1 ? 0 : 0.12),
        e.v1 || 0,
        id
      ]); /* à ressemblance égale, le plus courant */
  }
  const c = Object.entries(COURANTS)
    .filter(([k, id]) => cleI(motsI(k)) === cle && EX[id])
    .slice(0, 1)
    .map((q) => q[1]);
  if (pareils.length === 1 && (!c.length || c[0] === pareils[0]))
    return { id: pareils[0], sug: [] };
  return {
    id: '',
    sug: [
      ...new Set([
        ...c,
        ...pareils,
        ...proches.sort((a, b) => b[0] - a[0] || a[1] - b[1]).map((q) => q[2])
      ])
    ].slice(0, 6)
  };
}

/* contrôle tout et prépare l'aperçu. { erreur } si rien n'est utilisable */
function analyser(o) {
  if (!o)
    return {
      erreur: L`Je ne trouve pas de programme dans ce texte. Copie la réponse de l’outil d’IA en entier, du premier { au dernier }.`
    };
  if (Array.isArray(o.hist))
    return {
      erreur: L`C’est une sauvegarde de l’app. Importe-la depuis Paramètres.`
    };
  const nombre = (v) =>
    typeof v === 'number' || (typeof v === 'string' && /^\s*\d+\s*$/.test(v))
      ? Math.round(Number(v))
      : NaN;
  if (o.format !== FORMAT)
    return {
      erreur: L`Ce fichier n’est pas un programme préparé pour l’app. Reprends le texte à coller dans ton outil d’IA.`
    };
  if (!LUES.includes(nombre(o.version)))
    return {
      erreur: L`Ce programme a été préparé pour une autre version de l’app. Copie de nouveau le texte pour ton outil d’IA.`
    };
  const liste = (v) => (Array.isArray(v) ? v : []),
    obj = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
  const dans = (v, a, b) => v >= a && v <= b;
  const averts = [],
    coupe = (v, n, quoi, l) => {
      const t = propre(str(v), 500);
      if (t.length > n) l.push(quoi);
      return t.slice(0, n).trim();
    };
  const max = (l, n, quoi) => {
    if (l.length > n)
      averts.push(
        L`${quoi} : ${l.length} au lieu de ${n} au plus, les derniers ne sont pas repris`
      );
    return l.slice(0, n);
  };
  const seances = max(liste(o.seances), LIM.seances, L`Séances`).map(
    (z0, i) => {
      const z = obj(z0),
        n =
          coupe(z.nom, 18, L`Nom de séance raccourci`, averts) ||
          L`Séance ${'ABCDEFG'[i]}`,
        jt = platI(str(z.jour)),
        j =
          JOURS.findIndex((_, a) =>
            Object.values(JOURS_TOUS).some((q) => platI(q[a]) === jt)
          ) + 1;
      if (jt && !j) averts.push(L`${n} : jour non reconnu`);
      return {
        n,
        j,
        ex: max(liste(z.exercices), LIM.places, L`${n}, exercices`).map(
          (e0) => {
            const e = obj(e0),
              av = [],
              un = platI(str(e.unite)),
              lue = uniteLue(un),
              [, u, fois] = lue || UNITES_LUES[0],
              maxi = BORNES[u],
              l0 = liste(e.series);
            if (l0.length > LIM.series)
              av.push(L`${l0.length} séries prévues, ${LIM.series} gardées`);
            /* 1,5 km s'écrit avec une virgule : arrondi après la conversion */
            const valeur = (v) =>
              fois === 1
                ? nombre(v)
                : typeof v === 'number' ||
                    (typeof v === 'string' && /^\s*\d+([.,]\d+)?\s*$/.test(v))
                  ? Math.round(Number(String(v).replace(',', '.')) * fois)
                  : NaN;
            let s = l0
              .slice(0, LIM.series)
              .map((x) => [valeur(obj(x).min), valeur(obj(x).max)])
              .map(([a, b]) => {
                if (!dans(a, 1, maxi)) a = b;
                if (!dans(b, 1, maxi)) b = a;
                return a > b ? [b, a] : [a, b];
              });
            if (s.some((x) => !dans(x[0], 1, maxi))) {
              av.push(L`Objectif illisible, à vérifier`);
              s = s.map((x) => (dans(x[0], 1, maxi) ? x : null));
            }
            const vide = !s.length;
            if (vide) {
              av.push(L`Séries absentes, 3 séries mises par défaut`);
              s = [null, null, null];
            }
            let r = nombre(e.pause);
            if (dans(r, 601, 3600)) {
              r = 600;
              av.push(L`Pause ramenée à 10 min, le maximum`);
            } else if (!dans(r, 0, 600)) {
              r = 90;
              av.push(L`Pause absente ou illisible, 1 min 30 mise par défaut`);
            }
            if (!lue) av.push(L`Unité non reconnue, comptée en reps`);
            /* précisions facultatives : gardées seulement si l'exercice choisi les accepte */
            const entre = (v, a, b) => {
                const n = nombre(v);
                return dans(n, a, b) ? n : null;
              },
              force =
                FORCES_I.indexOf(platI(str(e.elastique)).replace(/ /g, '_')) +
                  1 || entre(e.elastique, 1, 5);
            const plus = {
              int: entre(e.intensite, 0, 10),
              haut: entre(e.hauteur_cm, 1, KG0.hauteur),
              force,
              cote: ['un_cote', 'alterne'].includes(str(e.cote))
                ? str(e.cote)
                : null,
              pb: entre(e.pause_bas, 1, 10),
              al: allureLue(e.allure)
            };
            if (str(e.allure).trim() && plus.al == null)
              av.push(L`Allure illisible, non reprise`);
            /* une précision écrite mais hors de ce que l'app accepte est dite, pas jetée en silence */
            for (const [brut, lu1, dit] of [
              [e.intensite, plus.int, L`Intensité illisible, non reprise`],
              [e.hauteur_cm, plus.haut, L`Hauteur illisible, non reprise`],
              [e.elastique, plus.force, L`Élastique illisible, non repris`],
              [e.cote, plus.cote, L`Côtés illisibles, non repris`],
              [e.pause_bas, plus.pb, L`Pause en bas illisible, non reprise`]
            ])
              if (
                brut != null &&
                str(String(brut)).trim() &&
                lu1 == null &&
                brut !== 0
              )
                av.push(dit);
            const ch = str(e.charge),
              mode = Object.prototype.hasOwnProperty.call(CHARGES, ch)
                ? CHARGES[ch]
                : 'class',
              nom = propre(str(e.nom), 60),
              sup =
                typeof e.superset === 'string'
                  ? { nom: e.superset }
                  : obj(e.superset),
              nss = propre(str(sup.nom), 60);
            if (ch && !Object.prototype.hasOwnProperty.call(CHARGES, ch))
              av.push(L`Type de charge non reconnu, même charge partout`);
            const cible = (nm, x) =>
              Object.assign(
                {
                  nom: nm || L`Exercice sans nom`,
                  orig: propre(str(x.texte_origine), 80),
                  c: Object.prototype.hasOwnProperty.call(
                    MATERIELS,
                    str(x.materiel)
                  )
                    ? MATERIELS[str(x.materiel)]
                    : '',
                  mu:
                    Object.keys(MUSCLES).find((k) =>
                      Object.values(MUSCLES_TOUS).some(
                        (q) => platI(q[k]) === platI(str(x.muscle))
                      )
                    ) || ''
                },
                reconnaitre(nm)
              );
            return Object.assign(cible(nom, e), {
              s,
              u,
              ...(vide ? { vide: 1 } : {}),
              ...plus,
              r,
              mode,
              note: coupe(e.note, 60, L`Note raccourcie`, av),
              warm: e.echauffement === true ? 1 : 0,
              fin: e.degressive === true ? 'drop' : '',
              ss: nss ? cible(nss, sup) : null,
              av
            });
          }
        )
      };
    }
  );
  if (!seances.some((z) => z.ex.length))
    return { erreur: L`Ce programme ne contient aucun exercice.` };
  return {
    n:
      coupe(o.nom, 30, L`Nom du programme raccourci`, averts) ||
      L`Programme importé`,
    seances,
    averts,
    rem: liste(o.remarques)
      .filter((x) => typeof x === 'string')
      .slice(0, 20)
      .map((x) => propre(x, 200))
      .filter(Boolean)
  };
}

/* écarts qui dépendent de l'exercice choisi, à montrer sous sa ligne */
const memeUnite = (a, b, u) => uniteDe(EX[a], u) === uniteDe(EX[b], u);
const lieI = (e) =>
  !!(
    e.ss &&
    !e.ss.non &&
    e.ss.id &&
    e.ss.id !== e.id &&
    memeUnite(e.id, e.ss.id, e.u)
  );
function ecartsI(e) {
  const une = e.vide && e.id && EX[e.id].ms === 'cardio',
    l = e.av.map((t) =>
      une && t === L`Séries absentes, 3 séries mises par défaut`
        ? L`Séries absentes, 1 série mise par défaut`
        : t
    );
  if (!e.id) return l;
  const u = uniteDe(EX[e.id], e.u),
    x = EX[e.id];
  if (u !== e.u)
    l.push(
      u === 's' && x.ms !== 'cardio'
        ? L`Compté en secondes dans l’app : objectif remis à 20-40 s`
        : u === 'reps'
          ? L`Compté en reps dans l’app : objectif remis à 8-12 reps`
          : L`L’app compte cet exercice autrement : objectif à vérifier`
    );
  if (e.ss && e.ss.id && !memeUnite(e.id, e.ss.id, e.u))
    l.push(
      L`Deux exercices qui ne comptent pas la même chose ne s’enchaînent pas : exercices séparés, objectif du deuxième à vérifier`
    );
  if (e.ss && e.ss.id === e.id)
    l.push(L`Superset avec le même exercice : mis à la suite`);
  if (e.al && !(x.al && u !== 'cal'))
    l.push(L`Allure non reprise pour cet exercice`);
  if (e.int != null && x.ms !== 'cardio')
    l.push(L`Intensité non reprise pour cet exercice`);
  if (e.haut && x.c !== 'hauteur')
    l.push(L`Hauteur non reprise pour cet exercice`);
  if (e.force && x.c !== 'elastique')
    l.push(L`Élastique non repris pour cet exercice`);
  if (
    e.cote &&
    !coteAdmis(x, e.cote, u) &&
    !(x.cote && e.cote === 'un_cote' && u === 'reps')
  )
    l.push(L`Côtés non repris pour cet exercice`);
  if (e.pb && u !== 'reps')
    l.push(L`Pause en bas non reprise pour cet exercice`);
  if (e.fin && (u !== 'reps' || lieI(e)))
    l.push(L`Dégressive non reprise pour cet exercice`);
  if (e.warm && u !== 'reps')
    l.push(L`Échauffement non repris pour cet exercice`);
  return l;
}
const aChoisir = (p) =>
  p.seances.reduce(
    (a, z) =>
      a +
      z.ex.reduce(
        (b, e) =>
          b +
          (e.non
            ? 0
            : (e.id ? 0 : 1) + (e.ss && !e.ss.non && !e.ss.id ? 1 : 0)),
        0
      ),
    0
  );
const seriesI = (e, id) => {
  const u = uniteDe(EX[id], e.u),
    defaut = plageDe(id, u),
    bon = u === e.u;
  return (e.vide && EX[id].ms === 'cardio' ? e.s.slice(0, 1) : e.s).map((x) =>
    bon && x ? x.slice() : defaut.slice()
  );
};
/* un réglage de côté ne se garde que si l'exercice le propose ; « un côté » est déjà le réglage d'un exercice à un côté */
const coteAdmis = (x, c, u) =>
  u === 'reps' && (x.ct === 'libre' || (x.ct === 'un_cote' && c === 'alterne'));
/* les précisions que cet exercice accepte */
function precisionsI(e, id) {
  const x = EX[id],
    u = uniteDe(x, e.u),
    p = {},
    kg0 = x.c === 'hauteur' ? e.haut : x.c === 'elastique' ? e.force : null;
  if (u !== cibles(x)[0]) p.u = u;
  if (x.ms === 'cardio' && e.int != null) p.int = e.int;
  if (kg0 != null) p.kg0 = kg0;
  if (e.cote && coteAdmis(x, e.cote, u)) p.cote = e.cote;
  if (e.pb && u === 'reps') p.pb = e.pb;
  if (e.al && x.al && u !== 'cal') p.al = e.al;
  return p;
}
/* le programme prêt à enregistrer, avec des identifiants neufs : ni l'historique ni les autres programmes ne sont touchés */
function construire(p) {
  const pris = new Set(),
    neuf = (q) => {
      let k;
      do k = neufId(q);
      while (pris.has(k));
      pris.add(k);
      return k;
    };
  return {
    id: neuf('p'),
    n: p.n,
    seances: p.seances.map((z) => ({
      id: neuf('s'),
      n: z.n,
      j: z.j,
      places: z.ex
        .filter((e) => !e.non && e.id)
        .flatMap((e) => {
          const ss = e.ss && !e.ss.non && e.ss.id,
            lie = lieI(e),
            place = (id, plus) => {
              const q = {
                k: neuf('k'),
                id,
                s: seriesI(e, id),
                r: e.r,
                mode: uniteDe(EX[id], e.u) === 'reps' ? e.mode : 'class',
                note: e.note,
                warm: 0,
                fin: '',
                ss: ''
              };
              return Object.assign(q, plus, precisionsI(e, id));
            },
            reps = uniteDe(EX[e.id], e.u) === 'reps';
          return [
            place(e.id, {
              warm: reps ? e.warm : 0,
              fin: lie || !reps ? '' : e.fin,
              ss: lie ? ss : ''
            }),
            ...(ss && !lie ? [place(ss)] : [])
          ];
        })
    }))
  };
}
/* un superset séparé prend deux places : la séance peut dépasser la limite, on le dit au lieu de couper */
const tropI = (p) =>
  construire(p).seances.find((z) => z.places.length > LIM.places);
/* ---------- Écrans ---------- */
let IMP = null,
  erreurI = '';
const cibleI = (v) => {
  const [i, j, s] = v.split('.'),
    e = IMP.seances[i].ex[j];
  return s ? e.ss : e;
};
/* exercice absent de l'app, gardé avec ce que l'outil d'IA en a dit */
const gardable = (c) =>
  !!(
    c.c &&
    c.mu &&
    !c.id &&
    !c.non
  ); /* même pour une distance : le matériel rempli dit que la fiche est complète */
const uniteI = (v) => {
  const [i, j] = v.split('.');
  return IMP.seances[i].ex[j].u;
};
const toutS = (p) =>
  p.seances.flatMap((z) => z.ex.flatMap((e) => [e, ...(e.ss ? [e.ss] : [])]));
const toutI = () =>
  IMP.seances.flatMap((z, i) =>
    z.ex.flatMap((e, j) =>
      e.non
        ? []
        : [[e, i + '.' + j], ...(e.ss ? [[e.ss, i + '.' + j + '.s']] : [])]
    )
  );
/* fiche d'après ce que l'outil d'IA a dit : une distance ou des calories ne portent pas de charge */
const ficheDe = (u) =>
  u === 's'
    ? { d: 1 }
    : u === 'm'
      ? { c: '', ms: 'distance' }
      : u === 'cal'
        ? { c: '', ms: 'cardio' }
        : {};
function garderI(v) {
  const c = cibleI(v),
    k = neufId('x');
  S.exos[k] = Object.assign(
    { n: c.nom.slice(0, 40), c: c.c, mu: c.mu },
    ficheDe(uniteI(v))
  );
  installerExos();
  placerI(v, k);
}
const memesI = (c) =>
  toutS(IMP).filter(
    (x) => x === c || (!x.id && !x.non && platI(x.nom) === platI(c.nom))
  );
/* biome-ignore lint/correctness/noUnusedVariables: shared global used by editeur.js */
function pImport() {
  return `<div class="scr">${tete(L`Importer un programme`, L`Avec l’outil d’IA de ton choix`)}<div class="edit">${IMP ? `<button class="gris" data-a="reprendreI">${L`Reprendre la vérification de « ${IMP.n} »`}</button>` : ''}<h2>${L`1. Copie le texte pour l’outil d’IA`}</h2><p class="aide">${L`Colle-le dans une discussion avec l’outil d’IA, puis envoie ton programme : texte, photo ou PDF.`}</p><button class="gros" data-a="copiertexte" id="cpt">${L`Copier le texte`}</button><div id="manuel"></div>
  <h2>${L`2. Rapporte sa réponse`}</h2><p class="aide">${L`Copie toute la réponse de l’outil d’IA et colle-la ici. Tu vérifieras tout avant d’enregistrer.`}</p><label class="txt">${L`Réponse de l’outil d’IA`}<textarea id="rep" rows="5" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false">${(S.imp.rep || '').replace(/&/g, '&amp;').replace(/</g, '&lt;')}</textarea></label><p class="faute" id="err" role="alert">${erreurI}</p><button class="gros" data-a="verifier">${L`Vérifier le programme`}</button><button class="lien fin" data-a="importer">${L`Choisir un fichier`}</button></div></div>`;
}
function ligneI(c, v, e, deux) {
  const x = EX[c.id],
    but = e.s.map((q) => q || [0, 0]),
    lisible = !e.vide && e.s.every(Boolean),
    p = x ? precisionsI(e, c.id) : {},
    plus = x
      ? precisTxt(p, c.id)
          .map((t) => `<span>${t}</span>`)
          .join('')
      : '';
  const dit = `${deux ? L`En superset` : (x ? resume(c.id, seriesI(e, c.id), uniteDe(x, e.u), p.al) : lisible ? plages(but) + ' ' + { reps: L`reps`, s: L`sec`, m: 'm', cal: 'kcal' }[e.u] : plur(e.s.length, 'série')) + ', ' + L`repos ${texteRepos(e.r)}`}`,
    lu = c.orig || (x && platI(x.n) !== platI(c.nom) ? c.nom : '');
  if (c.non)
    return `<div class="ci non"><div><b>${c.nom}</b><span>${L`Ne sera pas repris`}</span></div><button class="outil" data-a="remettreI" data-v="${v}">${L`Remettre`}</button></div>`;
  if (x)
    return `<div class="li ci"><button data-a="choisirI" data-v="${v}" aria-label="${L`${x.n}, changer d’exercice`}">${vignette(c.id)}<div><b>${x.n}</b><span>${dit}</span>${plus}${lu ? `<span>${L`Lu : ${lu}`}</span>` : ''}</div>${ico.sui}</button></div>`;
  return `<div class="ci inc"><div><b>${c.nom}</b><span>${dit}</span>${c.orig ? `<span>${L`Lu : ${c.orig}`}</span>` : ''}<strong>${c.sug.length ? L`Lequel est-ce ?` : L`Absent de l’app : garde-le tel quel ou cherche-le.`}</strong></div>${c.sug
    .slice(0, 4)
    .map(
      (id) =>
        `<button class="prop" data-a="prendreI" data-v="${v}" data-id="${id}">${vignette(id)}<span>${EX[id].n}</span></button>`
    )
    .join(
      ''
    )}<div class="deux"><button class="gris" data-a="choisirI" data-v="${v}">${L`Chercher`}</button><button class="gris" data-a="garderI" data-v="${v}">${L`Garder tel quel`}</button></div><button class="lien fin" data-a="retirerI" data-v="${v}">${L`Ne pas reprendre`}</button></div>`;
}
/* biome-ignore lint/correctness/noUnusedVariables: shared global used by editeur.js */
function pApercu() {
  const p = IMP,
    nus = new Set(
      toutI()
        .filter(([c]) => gardable(c) && !c.sug.length)
        .map(([c]) => platI(c.nom))
    ).size,
    n = aChoisir(p),
    trop = tropI(p),
    vide = !construire(p).seances.some((z) => z.places.length),
    info = [...p.averts, ...p.rem];
  const mot = n
    ? L`${plur(n, 'exercice')} à choisir`
    : trop
      ? L`${trop.n} : ${LIM.places} exercices au plus`
      : vide
        ? L`Aucun exercice à ajouter`
        : L`Ajouter ce programme`;
  return `<div class="scr">${tete(L`Vérifie le programme`, L`Rien n’est encore enregistré`)}<div class="edit"><label class="txt">${L`Nom du programme`}<input id="impn" maxlength="30" autocomplete="off" enterkeyhint="done" value="${p.n}"></label>${info.length ? `<h2>${L`À savoir`}</h2><ul class="info">${info.map((t) => `<li>${t}</li>`).join('')}</ul>` : ''}
  ${nus > 1 ? `<p class="aide" style="margin-top:20px">${L`${nus} exercices sont absents de l’app. Gardés tels quels, ils auront un historique et des muscles comptés, sans image.`}</p><button class="gris" data-a="gardertousI">${L`Garder ces ${nus} exercices tels quels`}</button>` : ''}
  ${p.seances.map((z, i) => `<h2>${z.n}${z.j ? ', ' + JOURS[z.j - 1].toLowerCase() : ''}</h2>${z.ex.map((e, j) => `<div class="bi${e.ss && !e.non ? ' grp' : ''}${aChoisir({ seances: [{ ex: [e] }] }) ? ' faire' : ''}">` + ligneI(e, i + '.' + j, e) + (e.non ? '' : (e.ss ? ligneI(e.ss, i + '.' + j + '.s', e, 1) : '') + [...ecartsI(e), ...(e.note ? [L`Note : ${e.note}`] : []), ...(e.mode !== 'class' ? [MODES[e.mode][0]] : [])].map((t) => `<p class="ec">${t}</p>`).join('')) + '</div>').join('') || `<p class="aide">${L`Aucun exercice dans cette séance.`}</p>`}`).join('')}<p class="aide fin2">${L`Touche un exercice pour le changer. Séries, reps et pauses se modifient ensuite dans le programme.`}</p></div><div class="bas colle"><button class="gros" data-a="${n ? 'suivantI' : 'ajouterI'}" ${!n && (trop || vide) ? 'disabled' : ''}>${mot}</button></div></div>`;
}
/* t : texte collé ou contenu d'un fichier */
function recevoirI(t) {
  const r = analyser(lireReponse(t));
  if (r.erreur) {
    erreurI = r.erreur;
    if (V.p !== 'import') {
      V = { p: 'import' };
      dessiner();
    } else $('#err').textContent = erreurI;
    const e = $('#err');
    if (e) e.scrollIntoView({ block: 'center' });
    return;
  }
  IMP = S.imp.p = r;
  S.imp.lu = t.slice(0, 300000);
  garder();
  erreurI = '';
  V = { p: 'apercu' };
  dessiner();
}
const placerI = (v, id) => {
  for (const c of memesI(cibleI(v))) {
    c.id = id;
    c.non = 0;
  }
};
/* biome-ignore lint/correctness/noUnusedVariables: shared global used by editeur.js */
const retourI = () => {
  const y = V.y || 0;
  V = { p: 'apercu' };
  dessiner();
  window.scrollTo(0, y);
};
/* biome-ignore lint/correctness/noUnusedVariables: shared global used by editeur.js */
const ACTIONS_I = {
  importprog() {
    erreurI = '';
    V = { p: 'import' };
    dessiner();
  },
  garderI(v) {
    const c = cibleI(v);
    if (gardable(c)) {
      garderI(v);
      garder();
      return dessiner(false);
    }
    V = { p: 'choix', but: 'imp', v, y: window.scrollY, q: '' };
    dessiner();
    ficheExo('');
  },
  gardertousI() {
    for (const [c, v] of toutI()) if (gardable(c) && !c.sug.length) garderI(v);
    garder();
    dessiner(false);
  },
  async copiertexte() {
    const t = texteClaude();
    try {
      await navigator.clipboard.writeText(t);
      const b = $('#cpt');
      if (b) {
        b.textContent = L`Texte copié`;
        setTimeout(() => {
          b.textContent = L`Copier le texte`;
        }, 2500);
      }
    } catch {
      const m = $('#manuel');
      if (!m) return;
      m.innerHTML = `<label class="txt">${L`Copie impossible ici : sélectionne tout ce texte et copie-le`}<textarea id="tx" rows="5" readonly></textarea></label>`;
      $('#tx').value = t;
      $('#tx').select();
    }
  },
  verifier() {
    const t = $('#rep').value;
    if (!t.trim()) {
      erreurI = L`Colle d’abord la réponse de l’outil d’IA.`;
      $('#err').textContent = erreurI;
      return $('#rep').focus();
    }
    if (IMP && S.imp.lu === t) {
      V = { p: 'apercu' };
      return dessiner();
    }
    recevoirI(t);
  },
  suivantI() {
    const l = [...document.querySelectorAll('.bi.faire')],
      e = l.find((x) => x.getBoundingClientRect().top > 90) || l[0];
    if (e) e.scrollIntoView({ block: 'start' });
  },
  prendreI(v, b) {
    placerI(v, b.dataset.id);
    garder();
    dessiner(false);
  },
  retirerI(v) {
    cibleI(v).non = 1;
    garder();
    dessiner(false);
  },
  remettreI(v) {
    cibleI(v).non = 0;
    garder();
    dessiner(false);
  },
  reprendreI() {
    V = { p: 'apercu' };
    dessiner();
  },
  choisirI(v) {
    V = { p: 'choix', but: 'imp', v, y: window.scrollY, q: '' };
    dessiner();
  },
  ajouterI() {
    const p = construire(IMP);
    if (aChoisir(IMP) || tropI(IMP)) return;
    S.progs.push(p);
    IMP = null;
    S.imp = {};
    maj2();
    V = { p: 'prog', id: p.id };
    dessiner();
  }
};
if (typeof document !== 'undefined')
  document.addEventListener('change', (e) => {
    if (e.target.id === 'impn' && IMP) {
      IMP.n = propre(e.target.value, 30) || IMP.n;
      e.target.value = IMP.n;
      garder();
    }
  });
/* la réponse collée et les choix restent si l'iPhone recharge l'app pendant un passage dans l'outil d'IA */
if (typeof document !== 'undefined')
  document.addEventListener('input', (e) => {
    if (e.target.id === 'rep') {
      S.imp.rep = e.target.value.slice(0, 300000);
      garderBientot();
    }
  });
if (typeof module !== 'undefined')
  module.exports = {
    ALIAS,
    COURANTS,
    FORMAT,
    FORMAT_V,
    texteClaude,
    lireReponse,
    reconnaitre,
    analyser,
    ecartsI,
    aChoisir,
    construire,
    tropI
  };
