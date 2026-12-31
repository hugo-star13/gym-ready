'use strict';
/* ---------- Programmes ----------
   Un programme : { id, n, seances:[{ id, n, j, places:[{ k, id, s, r, mode, note, warm, fin, ss }] }] }
     k     identifiant de la place, unique et définitif : l'historique y est rattaché
     s     plage de reps de chaque série, [[8,12],…] ; r = pause en secondes ; j = jour, 1 à 7, facultatif
     mode  class = même charge partout ; top = série lourde puis on allège ; pyr = la charge monte
   L'app est livrée sans programme : ceux que la personne importe ou crée restent dans le téléphone. */
const JOURS = JOURS_TOUS[LANGUE];
const MODES = { class: [L`Même charge à chaque série`, L`Garde la même charge sur toutes les séries`], top: [L`Lourd d’abord, puis plus léger`, L`Série lourde, puis environ 10 % de moins`], pyr: [L`De plus en plus lourd`, L`Monte la charge à chaque série`] };
const LIM = { seances: 7, places: 15, series: 20 };

/* ---------- Ce que compte un exercice ----------
   reps, secondes ('s'), mètres ('m') ou calories ('cal'). e.ms est la mesure du catalogue ; sans elle, reps ou secondes (e.d). La première unité est celle par défaut */
const CIBLES = { duree: ['s'], charge_duree: ['s'], lest_duree: ['s'], distance: ['m'], charge_distance: ['m'], reps_duree: ['reps', 's'], reps_distance: ['reps'], cardio: ['s', 'cal', 'm'] };
const cibles = (e) => CIBLES[e.ms] || (e.d ? ['s'] : ['reps']);
const uniteDe = (e, u) => cibles(e).includes(u) ? u : cibles(e)[0];
/* plus grande valeur admise, et objectif proposé quand rien n'est dit */
const BORNES = { reps: 600, s: 86400, m: 200000, cal: 20000 };
const objectifDefaut = (e, u = uniteDe(e)) => e.ms === 'cardio' ? { s: [600, 600], cal: [15, 15], m: [1000, 1000] }[u] : { reps: [8, 12], s: [20, 40], m: e.ms === 'charge_distance' ? [20, 20] : [500, 500] }[u];
/* rangés dans la colonne de la charge : niveau d'élastique de 1 à 5, hauteur de caisse en cm */
const KG0 = { elastique: 5, hauteur: 200 };
/* course à pied (e.al) : en plus du temps ou de la distance, une allure visée en secondes par kilomètre */
const ALLURE = [90, 1800];
const allureTxt = (s) => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0') + ' /km';

/* ce que lisent les écrans de séance ; les deux restent les mêmes objets, seul leur contenu change */
const SEANCES = [], PROGRAMME = {};
let TOUTES = [];   /* séances de tous les programmes, pour relire l'historique */

const neufId = (p) => p + Date.now().toString(36).slice(-6) + Math.random().toString(36).slice(2, 5);
/* un texte tapé par la personne finit dans la page : rien qui puisse y devenir une balise */
const propre = (t, n) => String(t == null ? '' : t).replace(/[<>"`\u0000-\u001f]/g, '').replace(/&(?=[#\w])/g, '& ').replace(/'/g, '’').replace(/\s+/g, ' ').trim().slice(0, n);
/* champs facultatifs d'une place : u unité (si ce n'est pas celle par défaut), int intensité visée (cardio), kg0 niveau ou hauteur de départ, cote 'un_cote' ou 'alterne', pb secondes de pause en bas, al allure visée */
const PLUS = ['u', 'int', 'kg0', 'cote', 'pb', 'al'];
const plusDe = (q) => Object.fromEntries(PLUS.filter((k) => q[k] != null).map((k) => [k, q[k]]));
/* superset : les deux exercices comptent la même chose */
const memeCompte = (a, b, u) => uniteDe(EX[a], u) === uniteDe(EX[b], u);
const compilerSeance = (z) => ({ id: z.id, n: z.n, j: z.j, jour: z.j ? JOURS[z.j - 1] : '', slots: z.places.filter((q) => EX[q.id]).map((q) => { const u = uniteDe(EX[q.id], q.u); return { k: q.k, alt: [q.id, ...(EX[q.id].alt || []).filter((a) => a !== q.ss && EX[a] && cibles(EX[a]).includes(u))], s: q.s, r: q.r, mode: q.mode, note: q.note || MODES[q.mode][1], warm: q.warm, fin: q.ss || u !== 'reps' ? undefined : q.fin, ss: EX[q.ss] && memeCompte(q.id, q.ss, q.u) ? q.ss : undefined, ...plusDe(q) }; }) });
const compiler = (p) => p.seances.map(compilerSeance).filter((z) => z.slots.length);
/* à rappeler après chaque changement de programme */
function installerProgrammes(progs, actif) {
  /* sans choix de la personne, le premier qui a des exercices sert */
  const p = progs.find((q) => q.id === actif) || progs.find((q) => compiler(q).length);
  SEANCES.splice(0, SEANCES.length, ...(p ? compiler(p) : [])); PROGRAMME.id = p ? p.id : ''; PROGRAMME.n = p ? p.n : ''; PROGRAMME.semaine = SEANCES.length;
  TOUTES = progs.flatMap(compiler); return p;
}
/* copie avec de nouveaux identifiants : l'historique de l'original ne bouge pas */
const copierProgramme = (p, n) => ({ id: neufId('p'), n, seances: p.seances.map((z) => Object.assign({}, z, { id: neufId('s'), places: z.places.map((q) => Object.assign({}, q, { k: neufId('k'), s: q.s.map((x) => x.slice()) })) })) });
/* programmes et exercices lus dans un fichier : tout ce qui n'est pas conforme est laissé de côté */
function lireProgrammes(o) {
  const ent = (v, a, b) => Number.isInteger(v) && v >= a && v <= b, id = (v) => typeof v === 'string' && /^[a-z0-9]{2,20}$/.test(v), cle = (l, k) => typeof k === 'string' && Object.prototype.hasOwnProperty.call(l, k), exos = {}, progs = [];
  if (o && o.exos && typeof o.exos === 'object') for (const [k, x] of Object.entries(o.exos)) if (/^x[a-z0-9]{5,15}$/.test(k) && x && propre(x.n, 40) && ['', 'barre', 'haltere', 'lest', 'machine', 'disques', 'aide'].includes(x.c) && cle(MUSCLES, x.mu) && (x.c || cle(CIBLES, x.ms))) exos[k] = { n: propre(x.n, 40), c: x.c, mu: x.mu, ...(x.d === 1 ? { d: 1 } : {}), ...(cle(CIBLES, x.ms) ? { ms: x.ms } : {}) };
  const connu = (k) => cle(EX, k) || cle(exos, k), ficheDe = (k) => cle(EX, k) ? EX[k] : exos[k];
  const bornes = (q) => { const max = BORNES[uniteDe(ficheDe(q.id), q.u)]; return q.s.every((x) => Array.isArray(x) && ent(x[0], 1, max) && ent(x[1], x[0], max)); };
  const facultatifs = (q) => { const e = ficheDe(q.id), p = {}; if (cibles(e).includes(q.u) && q.u !== cibles(e)[0]) p.u = q.u; if (e.ms === 'cardio' && ent(q.int, 0, 10)) p.int = q.int; if (KG0[e.c] && ent(q.kg0, 1, KG0[e.c])) p.kg0 = q.kg0; if (q.cote === 'un_cote' || q.cote === 'alterne') p.cote = q.cote; if (ent(q.pb, 1, 10)) p.pb = q.pb; if (e.al && uniteDe(e, q.u) !== 'cal' && ent(q.al, ...ALLURE)) p.al = q.al; return p; };
  if (o && Array.isArray(o.progs)) for (const p of o.progs.slice(0, 1000)) {
    if (!p || !id(p.id) || !propre(p.n, 30) || !Array.isArray(p.seances)) continue;
    const seances = p.seances.slice(0, LIM.seances).filter((z) => z && id(z.id) && Array.isArray(z.places)).map((z) => ({ id: z.id, n: propre(z.n, 18) || L`Séance`, j: ent(z.j, 1, 7) ? z.j : 0, places: z.places.slice(0, LIM.places).filter((q) => q && id(q.k) && connu(q.id) && Array.isArray(q.s) && q.s.length && q.s.length <= LIM.series && bornes(q))
      .map((q) => ({ k: q.k, id: q.id, s: q.s.map((x) => [x[0], x[1]]), r: ent(q.r, 0, 600) ? q.r : 90, mode: cle(MODES, q.mode) ? q.mode : 'class', note: propre(q.note, 60), warm: q.warm ? 1 : 0, fin: q.fin === 'drop' ? 'drop' : '', ss: connu(q.ss) ? q.ss : '', ...facultatifs(q) })) }));
    progs.push({ id: p.id, n: propre(p.n, 30), seances });
  }
  return { progs, exos };
}
/* ---------- Programmes prêts à l'emploi ----------
   Quatre programmes complets bâtis uniquement sur des exercices du catalogue, copiés avec des identifiants neufs à l'installation. */
const _pl = (k, id, n, lo, hi, r = 90, warm = 0) => ({ k, id, s: Array.from({ length: n }, () => [lo, hi]), r, mode: 'class', note: '', warm, fin: '', ss: '' });
const MODELES = [
  { id: 'mfullbody', n: L`Full Body 3x`, desc: L`3 séances complètes pour tout le corps, barre et haltères.`, seances: [
    { id: 'mfb1', n: L`Full Body A`, j: 1, places: [_pl('mfb1a', 'squat', 3, 6, 8, 120, 1), _pl('mfb1b', 'couche', 3, 8, 10, 120, 1), _pl('mfb1c', 'rowing_barre', 3, 8, 12, 90), _pl('mfb1d', 'ohp_h', 3, 8, 12, 90), _pl('mfb1e', 'planche', 3, 30, 45, 60)] },
    { id: 'mfb2', n: L`Full Body B`, j: 3, places: [_pl('mfb2a', 'rdlbarre', 3, 8, 10, 120, 1), _pl('mfb2b', 'incline_h', 3, 8, 12, 90), _pl('mfb2c', 'tract_lat', 3, 8, 12, 90), _pl('mfb2d', 'laterales', 3, 12, 15, 60), _pl('mfb2e', 'curl_halt', 3, 10, 12, 60)] },
    { id: 'mfb3', n: L`Full Body C`, j: 5, places: [_pl('mfb3a', 'presse', 3, 10, 12, 120, 1), _pl('mfb3b', 'couche_h', 3, 8, 12, 90), _pl('mfb3c', 'tirage_h', 3, 8, 12, 90), _pl('mfb3d', 'fentes', 3, 10, 12, 90), _pl('mfb3e', 'tri_corde', 3, 10, 15, 60)] }
  ] },
  { id: 'mupperlower', n: L`Haut / Bas 4x`, desc: L`4 séances alternant haut et bas du corps.`, seances: [
    { id: 'mul1', n: L`Haut A`, j: 1, places: [_pl('mul1a', 'couche', 4, 6, 8, 120, 1), _pl('mul1b', 'rowing_barre', 4, 8, 10, 90), _pl('mul1c', 'ohp_h', 3, 8, 12, 90), _pl('mul1d', 'tract_lat', 3, 8, 12, 90), _pl('mul1e', 'curl_halt', 3, 10, 12, 60), _pl('mul1f', 'tri_corde', 3, 10, 12, 60)] },
    { id: 'mul2', n: L`Bas A`, j: 2, places: [_pl('mul2a', 'squat', 4, 6, 8, 150, 1), _pl('mul2b', 'rdlbarre', 3, 8, 10, 120), _pl('mul2c', 'legext', 3, 10, 15, 90), _pl('mul2d', 'legcurl', 3, 10, 15, 90), _pl('mul2e', 'mollets_de', 3, 12, 15, 60), _pl('mul2f', 'planche', 3, 30, 45, 60)] },
    { id: 'mul3', n: L`Haut B`, j: 4, places: [_pl('mul3a', 'incline_h', 3, 8, 12, 90, 1), _pl('mul3b', 'tirage_h', 3, 8, 12, 90), _pl('mul3c', 'dips', 3, 8, 12, 90), _pl('mul3d', 'face_pull', 3, 12, 15, 60), _pl('mul3e', 'laterales', 3, 12, 15, 60), _pl('mul3f', 'marteau', 3, 10, 12, 60)] },
    { id: 'mul4', n: L`Bas B`, j: 5, places: [_pl('mul4a', 'deadlift', 3, 5, 6, 150, 1), _pl('mul4b', 'presse', 3, 10, 12, 120), _pl('mul4c', 'bulgares', 3, 8, 12, 90), _pl('mul4d', 'legcurl_as', 3, 10, 15, 90), _pl('mul4e', 'mollets_as', 3, 12, 15, 60), _pl('mul4f', 'crunch', 3, 12, 20, 60)] }
  ] },
  { id: 'mppl', n: L`Push / Pull / Legs 3x`, desc: L`3 séances ciblées : poussée, tirage et jambes.`, seances: [
    { id: 'mppl1', n: L`Push`, j: 1, places: [_pl('mppl1a', 'couche', 4, 6, 8, 120, 1), _pl('mppl1b', 'incline_h', 3, 8, 12, 90), _pl('mppl1c', 'ohp_h', 3, 8, 12, 90), _pl('mppl1d', 'laterales', 3, 12, 15, 60), _pl('mppl1e', 'tri_corde', 3, 10, 15, 60)] },
    { id: 'mppl2', n: L`Pull`, j: 3, places: [_pl('mppl2a', 'tractions', 3, 6, 10, 120), _pl('mppl2b', 'rowing_barre', 4, 8, 10, 90, 1), _pl('mppl2c', 'tirage_h', 3, 10, 12, 90), _pl('mppl2d', 'face_pull', 3, 12, 15, 60), _pl('mppl2e', 'curl_halt', 3, 10, 12, 60), _pl('mppl2f', 'marteau', 3, 10, 12, 60)] },
    { id: 'mppl3', n: L`Legs`, j: 5, places: [_pl('mppl3a', 'squat', 4, 6, 8, 150, 1), _pl('mppl3b', 'rdlbarre', 3, 8, 10, 120), _pl('mppl3c', 'presse', 3, 10, 12, 120), _pl('mppl3d', 'legcurl', 3, 10, 15, 90), _pl('mppl3e', 'mollets_de', 3, 12, 15, 60), _pl('mppl3f', 'planche', 3, 30, 45, 60)] }
  ] },
  { id: 'mmaison', n: L`Maison poids du corps 3x`, desc: L`3 séances sans matériel, à faire chez soi.`, seances: [
    { id: 'mma1', n: L`Corps entier A`, j: 1, places: [_pl('mma1a', 'air_squat', 3, 12, 20, 60), _pl('mma1b', 'pompe', 3, 8, 15, 60), _pl('mma1c', 'pont', 3, 12, 20, 60), _pl('mma1d', 'superman', 3, 10, 15, 60), _pl('mma1e', 'planche', 3, 30, 45, 60)] },
    { id: 'mma2', n: L`Corps entier B`, j: 3, places: [_pl('mma2a', 'fente_corps', 3, 10, 15, 60), _pl('mma2b', 'pompe_diamant', 3, 8, 12, 60), _pl('mma2c', 'pike', 3, 8, 12, 60), _pl('mma2d', 'dips_banc', 3, 10, 15, 60), _pl('mma2e', 'crunch', 3, 15, 20, 60)] },
    { id: 'mma3', n: L`Corps entier C`, j: 5, places: [_pl('mma3a', 'bulgares_corps', 3, 10, 15, 60), _pl('mma3b', 'pompe_incl', 3, 10, 15, 60), _pl('mma3c', 'pont_uni', 3, 10, 15, 60), _pl('mma3d', 'mollets_corps', 3, 15, 20, 60), _pl('mma3e', 'grimpeur', 3, 15, 20, 60)] }
  ] }
];
/* convertir une séance libre enregistrée en programme réutilisable */
function programmeDepuisSeance(h, nom) {
  const places = (h && Array.isArray(h.ex) ? h.ex : []).filter((e) => EX[e.id] && Array.isArray(e.s) && e.s.length).slice(0, LIM.places).map((e) => {
    const x = EX[e.id], u = uniteDe(x, e.s[0].u || (x.d ? 's' : 'reps')), def = objectifDefaut(x, u);
    const max = BORNES[u], o = Array.isArray(e.o) && e.o.length === 2 && Number.isInteger(e.o[0]) && Number.isInteger(e.o[1]) && e.o[0] >= 1 && e.o[1] >= e.o[0] && e.o[1] <= max ? e.o.slice() : def.slice();
    const s = e.s.slice(0, LIM.series).map(() => o.slice()), q = { k: neufId('k'), id: e.id, s, r: 90, mode: 'class', note: '', warm: 0, fin: '', ss: '' };
    if (u !== cibles(x)[0]) q.u = u;
    return q;
  });
  return { id: neufId('p'), n: propre(nom || h && h.n, 30) || L`Séance libre`, seances: [{ id: neufId('s'), n: propre(h && h.n, 18) || L`Séance libre`, j: 0, places }] };
}
if (typeof module !== 'undefined') module.exports = { JOURS, LIM, MODES, MODELES, CIBLES, cibles, uniteDe, BORNES, objectifDefaut, KG0, ALLURE, allureTxt, neufId, SEANCES, PROGRAMME, propre, compilerSeance, compiler, installerProgrammes, copierProgramme, lireProgrammes, programmeDepuisSeance, get TOUTES() { return TOUTES; } };
