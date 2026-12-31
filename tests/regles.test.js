/* node --test : règles, programmes, fichiers, version. Aucune dépendance. */
const test = require('node:test'), ok = require('node:assert/strict'), fs = require('fs'), path = require('path'), R = path.join(__dirname, '..');
global.localStorage = { getItem: () => '{"reg":{"langue":"fr"}}' };
Object.assign(global, require('../data.js'), require('../corps.js')); Object.assign(global, require('../catalogue.js')); require('../langues/en.js'); require('../langues/pl.js'); Object.assign(global, require('../langue.js')); const P = require('../programmes.js'), L = require('../logic.js');
const lire = (f) => fs.readFileSync(path.join(R, f), 'utf8');
const fx = (k, id) => ({ k, id, s: [[8, 12], [8, 12], [8, 12]], r: 90, mode: 'class', note: '' });
const ESSAI = { id: 'pessai', n: 'Essai', seances: ['base1', 'base2', 'base3'].map((s, i) => ({ id: s, n: 'S' + i, j: 0, places: [fx('k' + i, ['goblet', 'rdl', 'presse'][i])] })) };
test('livrée sans programme ; le premier programme avec des exercices sert par défaut', () => {
  ok.equal(P.installerProgrammes([], 'base'), undefined); ok.equal(P.SEANCES.length, 0); ok.equal(P.PROGRAMME.id, '');
  ok.equal(P.installerProgrammes([{ id: 'pvide', n: 'V', seances: [] }, ESSAI], '').id, 'pessai'); ok.equal(P.SEANCES.length, 3);
  ok.equal(P.installerProgrammes([{ id: 'pvide', n: 'V', seances: [] }, ESSAI], 'pvide').id, 'pvide'); ok.equal(P.SEANCES.length, 0);
});
test('chaque exercice a ses images, ses muscles et ses variantes', () => {
  for (const [id, e] of Object.entries(EX)) { ok.ok(TRAVAIL[id], id); ok.ok(e.t.length, id); for (const a of e.alt) ok.ok(EX[a] && a !== id && P.uniteDe(EX[a]) === P.uniteDe(e), id + a); if (e.a) for (const s of ['h', 'f']) for (const d of ['img', 'anim']) ok.ok(fs.existsSync(path.join(R, d, `${id}_${s}.webp`)), id); }
});
test('programme choisi introuvable ou séance vide', () => {
  ok.equal(P.installerProgrammes([ESSAI], 'zzz').id, 'pessai'); P.installerProgrammes([{ id: 'pa', n: 'A', seances: [{ id: 'sa', n: 'Vide', places: [] }] }], 'pa'); ok.equal(P.SEANCES.length, 0);
});
test('copie : nouveaux identifiants, original intact', () => {
  const c = P.copierProgramme(ESSAI, 'Moi'), a = new Set(ESSAI.seances.flatMap((z) => z.places.map((q) => q.k))); ok.ok(c.seances.every((z) => z.places.every((q) => !a.has(q.k)))); c.seances[0].places[0].s[0][0] = 1; ok.notEqual(ESSAI.seances[0].places[0].s[0][0], 1);
});
test('aucune balise ne passe par un nom ou un fichier', () => {
  ok.equal(P.propre('<img src=x onerror="a">', 40), 'img src=x onerror=a'); ok.equal(P.propre('Push & pull', 40), 'Push & pull'); ok.equal(P.propre('&lt;b', 40), '& lt;b');
  const q = P.lireProgrammes({ exos: { xabcdef: { n: '<b>Dips', c: 'lest', mu: 'pec' }, 'x"><': { n: 'a', c: 'lest', mu: 'pec' }, xzzzzzz: { n: 'a', c: 'or', mu: 'pec' } }, progs: [{ id: 'pa', n: '<i>Moi', seances: [{ id: 's"1', n: 'a', places: [] }, { id: 's1', n: 'b', places: [{ k: 'k1', id: 'xabcdef', s: [[8, 12]], r: 60, mode: 'constructor' }, { k: 'k2', id: '__proto__', s: [[8, 12]] }, { k: 'k3', id: 'squat', s: [[12, 8]] }] }] }] });
  ok.deepEqual(Object.keys(q.exos), ['xabcdef']); ok.equal(q.exos.xabcdef.n, 'bDips'); ok.equal(q.progs[0].seances.length, 1); ok.deepEqual(q.progs[0].seances[0].places.map((x) => [x.k, x.mode]), [['k1', 'class']]);
});
test('sauvegarde : une séance d’un programme absent est gardée', () => {
  const o = L.lireSauvegarde(JSON.stringify({ hist: [{ sid: 'zz', n: 'Jambes', t: 1e12, dur: 60, ex: [{ id: 'squat', k: 'k9', s: [{ kg: 80, reps: 8 }] }] }, { sid: 'A"', t: 1e12, ex: [] }] })); ok.equal(o.hist.length, 1); ok.equal(o.hist[0].n, 'Jambes'); ok.equal(L.lireSauvegarde('x'), null);
});
test('séance suivante : les autres programmes ne comptent pas', () => { P.installerProgrammes([ESSAI], ''); ok.equal(L.apresSeance([{ sid: 'base1' }, { sid: 'autre' }]), 'base2'); ok.equal(L.apresSeance([{ sid: 'base3' }]), 'base1'); ok.equal(L.apresSeance([]), null); });
test('hors ligne : même version partout, tous les fichiers de la page sont gardés', () => {
  const sw = lire('sw.js'), v = /VERSION = '([\d.]+)'/.exec(sw)[1]; ok.equal(v, /VERSION = '([\d.]+)'/.exec(lire('app.js'))[1]); const l = eval(/FICHIERS = (\[.*?\]);/s.exec(sw)[1]);
  for (const f of l) if (f !== './') ok.ok(fs.existsSync(path.join(R, f)), f); for (const m of lire('index.html').matchAll(/(?:src|href)="([^"]+)"/g)) ok.ok(l.includes(m[1]), m[1]);
});
test('série faite en avance : on finit l’exercice avant de passer au suivant', () => {
  const f = (...l) => ({ data: [l.map((done) => ({ done: !!done }))] });
  ok.deepEqual(L.suivante([f(1, 0, 1), f(0, 0)], 0, 0, 2), { s: 0, x: 0, i: 1, done: false });
  ok.deepEqual(L.suivante([f(1, 1, 1), f(0, 0)], 0, 0, 1), { s: 1, x: 0, i: 0, done: false });
  ok.deepEqual(L.suivante([f(1, 0), f(1, 1)], 1, 0, 1), { s: 0, x: 0, i: 1, done: false });
  ok.equal(L.suivante([f(1, 1)], 0, 0, 1), null);
});
test('catalogue : charge connue, muscles nommés, nom unique', () => {
  const n = new Set(); for (const [id, e] of Object.entries(EX)) { if (e.c === null) ok.ok(['cardio', 'distance', 'reps_distance'].includes(e.ms), id); else ok.match(e.c, /^(barre|haltere|lest|machine|disques|disques_cote|aide|kb|total|hauteur|elastique|disques_cote)$/, id); ok.ok(e.f.length && e.f.every((m) => MUSCLES[m]), id); ok.ok(!/[<>"`&]/.test(e.n + e.t.join('')), id); ok.ok(!n.has(e.n), e.n); n.add(e.n); }
});

/* ---------- Import d'un programme préparé avec un outil d'IA ---------- */
Object.assign(global, { propre: P.propre, JOURS: P.JOURS, LIM: P.LIM, neufId: P.neufId, cibles: P.cibles, uniteDe: P.uniteDe, BORNES: P.BORNES, objectifDefaut: P.objectifDefaut, KG0: P.KG0, ALLURE: P.ALLURE, allureTxt: P.allureTxt }); const I = require('../import.js');
const ex = (nom, plus) => Object.assign({ nom, texte_origine: '', unite: 'reps', series: [{ min: 8, max: 12 }, { min: 8, max: 12 }], pause: 90, charge: 'meme', echauffement: false, degressive: false, superset: null, note: '' }, plus);
const progI = (exercices, plus) => Object.assign({ format: I.FORMAT, version: 1, nom: 'Test', seances: [{ nom: 'Haut', jour: 'lundi', exercices }], remarques: [] }, plus);
test('texte pour l’outil d’IA : exemple reconnu, taille raisonnable, exemple importable', () => {
  const t = I.texteClaude(); ok.ok(t.length < 30000, t.length); /* tous les noms d'exercices y sont, condensés */ const o = I.lireReponse(t.slice(t.indexOf('Forme exacte'), t.indexOf('Règles :'))), r = I.analyser(o); ok.ok(r.seances[0].ex[0].id); ok.deepEqual(r.averts, []); ok.equal(I.aChoisir(r), 0);
});
test('chaque nom donné à l’outil d’IA revient au bon exercice', () => { const l = I.texteClaude().split('Exercices connus de l\'application :\n')[1].split('\n').flatMap((l) => { const m = l.match(/^(.*) \{(.*)\}$/); return m ? m[2].split(';').map((s) => m[1] + ' ' + s) : [l]; }); ok.equal(new Set(l).size, Object.values(EX).filter((e) => !e.perso && !e.retire).length); ok.ok(l.length > 1000, l.length); for (const n of l) ok.equal(EX[I.reconnaitre(n).id].n, n); });
test('réponse lisible avec du texte autour, un bloc de code ou des guillemets courbes', () => {
  const j = JSON.stringify(progI([ex('Dips')])); for (const t of [j, 'Voici :\n```json\n' + j + '\n```\nBonne séance {ok}', 'Voici ' + j + ' fin', j.replace(/"/g, '”'), j.replace(/\}/g, ',\n}').replace(/\]/g, ', ]')]) ok.equal(I.lireReponse(t).nom, 'Test');
  for (const t of ['', 'bonjour', '{', '[1]', 'null', j.slice(0, -9), '{}'.padEnd(300002, ' ')]) ok.equal(I.lireReponse(t), null);
});
test('fichier étranger, sauvegarde, autre version, programme vide : refusés avec une raison', () => {
  for (const o of [null, {}, { hist: [] }, progI([], { version: 3 }), progI([]), { format: I.FORMAT, version: 1 }, progI([], { seances: 'x' })]) ok.ok(I.analyser(o).erreur);
});
test('version écrite en texte : acceptée', () => ok.ok(!I.analyser(progI([ex('Dips')], { version: '1' })).erreur));
test('exercice inconnu : jamais deviné ni écarté en silence', () => {
  const r = I.analyser(progI([ex('Machin bidule du futur'), ex('developpe COUCHE halteres'), ex('Développé couché')])); ok.equal(r.seances[0].ex[0].id, ''); ok.equal(EX[r.seances[0].ex[1].id].n, 'Développé couché haltères'); ok.ok(r.seances[0].ex[2].id || r.seances[0].ex[2].sug.length); ok.ok(I.aChoisir(r) >= 1); ok.equal(r.seances[0].ex.length, 3);
});
test('noms courants : reconnus, ou bon exercice proposé', () => {
  const r = (n) => { const q = I.reconnaitre(n); return (q.id ? [q.id] : q.sug.slice(0, 4)).map((k) => EX[k].n); };
  for (const [n, v] of [['RDL barre', 'Romanian deadlift barre'], ['Soulevé de terre', 'Deadlift'], ['Tirage vertical prise large', 'Lat pull-down prise large'], ['Développé militaire barre debout', 'Overhead press barre debout'], ['Squat bulgare', 'Fentes bulgares'], ['DC haltères', 'Développé couché haltères'], ['Squat', 'High bar squat'], ['Pec deck', 'Butterfly'], ['Mollets debout', 'Mollets machine genoux tendus'], ['Leg curl allongé', 'Leg curl couché'], ['Presse à cuisses', 'Presse à disques'], ['Développé couché', 'Développé couché barre']]) ok.ok(r(n).includes(v), n + ' : ' + r(n));
});
test('fiche préremplie pour un exercice absent', () => {
  const q = (p) => I.analyser(progI([ex('Zzyx', p)])).seances[0].ex[0], a = q({ materiel: 'poids_du_corps', muscle: MUSCLES.biceps.toUpperCase() }); ok.deepEqual([a.c, a.mu], ['lest', 'biceps']); const b = q({ materiel: '__proto__', muscle: 5 }); ok.deepEqual([b.c, b.mu], ['', '']);
});
test('valeurs absurdes : bornées et signalées', () => {
  const r = I.analyser(progI([ex('Dips', { series: [{ min: 12, max: 8 }, { min: -1, max: 'x' }, null], pause: 9999, charge: { toString: 1 }, unite: { toString: 1 }, note: 'a'.repeat(99) }), ex({ toString: 1 }), 5, ex('Dips', { series: Array(30).fill({ min: '5', max: '5' }) }), ex('Dips', { series: [], charge: 'zigzag' })])), l = r.seances[0].ex;
  ok.deepEqual(l[0].s, [[8, 12], null, null]); ok.equal(l[0].r, 90); ok.equal(l[0].note.length, 60); ok.equal(l[0].av.length, 3); ok.equal(l[3].s.length, 20); ok.deepEqual(l[3].s[0], [5, 5]); ok.equal(l[4].av.length, 2); ok.equal(l.length, 5);
  for (const k of ['__proto__', 'constructor', 'toString']) ok.equal(I.analyser(progI([ex('Dips', { charge: k })])).seances[0].ex[0].mode, 'class');
  const g = I.analyser(progI(Array(20).fill(ex('Dips')), {})); ok.equal(g.seances[0].ex.length, 15); ok.equal(g.averts.length, 1);
});
test('aucune balise importée', () => {
  const m = '<img src=x onerror="a">&lt;', r = I.analyser(progI([ex(m, { texte_origine: m, note: m, superset: { nom: m, texte_origine: m } })], { nom: m, remarques: [m, 3] })); r.seances[0].n = I.analyser({ ...progI([ex('Dips')]), seances: [{ nom: m, exercices: [ex('Dips')] }] }).seances[0].n;
  ok.ok(!/[<>"`]|&\w/.test(JSON.stringify(r).replace(/"/g, ''))); 
});
test('programme construit : conforme à la sauvegarde, identifiants neufs, supersets et secondes', () => {
  const d = Object.keys(EX).find((k) => EX[k].d), nd = EX[d].n, r = I.analyser(progI([ex('Dips aux barres parallèles', { superset: { nom: 'Développé couché haltères' }, degressive: true }), ex(nd, { echauffement: true }), ex(nd, { unite: 'secondes', series: [{ min: 30, max: 45 }] }), ex('Dips aux barres parallèles', { superset: { nom: nd } })])); ok.equal(I.aChoisir(r), 0);
  const c = I.construire(r), l = c.seances[0].places; ok.equal(l.length, 5); ok.ok(l[0].ss && !l[0].fin); ok.deepEqual(l[1].s[0], [20, 40]); ok.equal(l[1].warm, 0); ok.deepEqual(l[2].s, [[30, 45]]); ok.equal(l[3].ss, ''); ok.equal(l[4].id, d); ok.ok(r.seances[0].ex.filter((e) => I.ecartsI(e).length).length === 3);
  ok.equal(new Set(l.map((q) => q.k)).size, 5); ok.deepEqual(P.lireProgrammes(JSON.parse(JSON.stringify({ progs: [c] }))).progs[0], c); P.installerProgrammes([c], c.id); ok.equal(P.SEANCES[0].slots.length, 5); P.installerProgrammes([], 'base');
});
test('fiche en secondes gardée dans la sauvegarde', () => { const q = P.lireProgrammes({ exos: { xabcdef: { n: 'L-sit', c: 'lest', mu: 'abdos', d: 1 }, xabcdeg: { n: 'B', c: 'lest', mu: 'abdos', d: 'x' } } }).exos; ok.equal(q.xabcdef.d, 1); ok.ok(!('d' in q.xabcdeg)); });
test('noms d’usage, français et anglais : reconnus ou proposés, jamais confondus', () => {
  const l = [["Tractions", "tractions"], ["Tractions pronation", "tractions"], ["Pullups", "tractions"], ["Pushups", "pompe"], ["Tirage poitrine", "tract_lat"], ["Tirage poitrine poulie haute", "tract_lat"], ["Tirage nuque", "tirage_nuque"], ["Tirage horizontal", "tirage_h"], ["Tirage horizontal poulie", "tirage_h"], ["Tirage assis", "tirage_h"], ["Rowing poulie basse", "tirage_h"], ["Rowing haltère", "rowing_halt"], ["Rowing un bras haltère", "rowing_halt"], ["Rowing barre", "rowing_barre"], ["Bent over row", "rowing_barre"], ["T-bar row", "tbar"], ["Rowing T bar", "tbar"], ["Pullover haltère", "pullover_halt"], ["Tirage bras tendus", "bras_tendus"], ["Développé couché", "couche"], ["Développé couché haltère", "couche_h"], ["Développé incliné", "incline"], ["Développé incliné haltère", "incline_h"], ["Développé décliné", "decline_barre"], ["Écarté couché", "ecarte_halt"], ["Écartés haltères", "ecarte_halt"], ["Écarté à la poulie", "croise_milieu"], ["Écarté poulie vis à vis", "croise_milieu"], ["Cross over", "croise_milieu"], ["Peck deck", "pecdeck"], ["Pec fly machine", "pecdeck"], ["Chest press", "couche_mp"], ["Développé machine", "couche_mp"], ["Dips", "dips"], ["Dips lestés", "dips"], ["Dips banc", "dips_banc"], ["Pompes diamant", "pompe_diamant"], ["Élévation latérale haltère", "laterales"], ["Élévations latérales poulie", "lat_poulie"], ["Oiseau", "oiseau"], ["Oiseau haltères", "oiseau"], ["Rear delt fly", "oiseau"], ["Reverse pec deck", "reverse_pec"], ["Reverse fly machine", "reverse_pec"], ["Développé militaire", "ohp"], ["Développé militaire haltères", "ohp_h"], ["Développé épaules machine", "ohp_mp"], ["Développé Arnold", "ohp_ar"], ["Rowing menton", "menton_barre"], ["Shrugs haltères", "shrug_halt"], ["Face pull corde", "face_pull"], ["Curl barre", "curl_barre"], ["Curl biceps haltères", "curl_halt"], ["Curl EZ", "curl_ez"], ["Curl pupitre", "pupitre_ez"], ["Curl larry scott", "pupitre_ez"], ["Curl marteau haltères", "marteau"], ["Hammer curl", "marteau"], ["Curl poulie", "curl_poulie"], ["Curl poulie basse", "curl_poulie"], ["Curl incliné", "curl"], ["Extension triceps poulie", "tri_barre"], ["Triceps corde", "tri_corde"], ["Triceps poulie corde", "tri_corde"], ["Pushdown corde", "tri_corde"], ["Barre au front", "front_ez"], ["Skullcrusher", "front_ez"], ["Extension triceps nuque haltère", "nuque_halt"], ["Kickback triceps", "kick_halt"], ["Développé couché prise serrée", "serre_barre"], ["Squat", "squat"], ["Back squat", "squat"], ["Squat arrière", "squat"], ["Front squat", "squat_avant"], ["Goblet squat", "goblet"], ["Squat bulgare", "bulgares"], ["Bulgarian split squat", "bulgares"], ["Presse à cuisses", "presse"], ["Presse inclinée", "presse"], ["Leg press", "presse"], ["Presse horizontale", "presse_m"], ["Fentes marchées", "marchees_halt"], ["Fentes marchées haltères", "marchees_halt"], ["Fentes avant", "fentes"], ["Fentes arrière", "fente_arr"], ["Leg curl allongé", "legcurl"], ["Leg extension", "legext"], ["Soulevé de terre", "deadlift"], ["Deadlift", "deadlift"], ["Soulevé de terre sumo", "sdt_sumo"], ["SDT jambes tendues", "sdt_jt"], ["Soulevé de terre roumain", "rdlbarre"], ["RDL haltères", "rdl"], ["Hip thrust", "hip_thrust"], ["Good morning", "good_morning"], ["Extension lombaires", "hyper45"], ["Hyperextensions", "hyper45"], ["Mollets debout", "mollets_de"], ["Mollets debout machine", "mollets_de"], ["Mollets assis", "mollets_as"], ["Mollets presse", "mollets_presse"], ["Abducteurs", "abd_mach"], ["Machine abducteurs", "abd_mach"], ["Adducteurs", "add_mach"], ["Hip abduction machine", "abd_mach"], ["Crunch", "crunch"], ["Crunch poulie", "crunch_poulie"], ["Crunch poulie haute", "crunch_poulie"], ["Relevés de jambes suspendu", "jambes_susp"], ["Gainage", "planche"], ["Planche", "planche"], ["Gainage latéral", "laterale"], ["Russian twist", "russe"], ["Ab wheel", "roue"], ["Roulette abdos", "roue"], ["Mountain climbers", "grimpeur"], ["Hack squat", "hack"], ["Kettlebell swing", "swing"], ["Thruster", "thruster"], ["Haussements kettlebell", "shrug_kb"], ["Good morning haltères", "good_halt"], ["Hip thrust kettlebell", "hip_thrust_kb"], ["Skullcrusher kettlebell", "front_kb"]];
  for (const [n, id] of l) { ok.ok(EX[id], id); const r = I.reconnaitre(n); if (r.id) ok.equal(r.id, id, n + ' : ' + EX[r.id].n); else ok.ok(r.sug.slice(0, 4).includes(id), n); }
});
test('anciens noms : reconnus directement', () => { for (const n of ['Presse à poids réglables', 'Presse assise, poids réglables']) ok.equal(I.reconnaitre(n).id, 'presse_m', n); });
test('autres noms : chacun désigne un exercice qui existe', () => { for (const id of [...Object.keys(I.ALIAS), ...Object.values(I.COURANTS)]) ok.ok(EX[id], id); });
test('nom qui peut désigner plusieurs exercices : le choix reste à la personne', () => { for (const n of ['Barre au front', 'Squat', 'Développé militaire', 'Curl biceps', 'Développé couché']) ok.equal(I.reconnaitre(n).id, '', n); });
test('images au format pixelisé, sans fichier en trop', () => {
  const taille = (f) => { const b = fs.readFileSync(path.join(R, f)); ok.equal(b.toString('latin1', 12, 16), 'VP8L', f); const v = b.readUInt32LE(21); return [(v & 16383) + 1, (v >> 14 & 16383) + 1].join(); }, a = Object.values(EX).filter((e) => e.a).length;
  /* trois.js : les exercices en 3D sans planche ; le dernier chiffre dit qu'ils ont une image fixe */
  const T = Object.entries(JSON.parse(/Object\.entries\((\{.*?\})\)\) \{/s.exec(lire('trois.js'))[1])); for (const [id] of T) ok.ok(EX[id] && !EX[id].a, id);
  for (const [d, s, n] of [['img', '110,110', (a + T.filter(([, x]) => x[3]).length) * 2], ['anim', '550,330', a * 2]]) { const l = fs.readdirSync(path.join(R, d)); ok.equal(l.length, n); for (const f of l) ok.equal(taille(d + '/' + f), d === 'anim' ? '550,' + Math.ceil((EX[f.slice(0, -7)].i || 14) / 5) * 110 : s, f); }
});

/* ---------- Charges proposées ---------- */
const G = { barre: 2.5, haltere: 1, machine: 5, aide: 2.5, poids: 0 }, place = (n, lo, hi, mode = 'class') => ({ mode, s: Array.from({ length: n }, () => [lo, hi]) }), faites = (kg, ...r) => r.map((reps) => ({ kg, reps }));
test('charge : elle monte seulement quand l’objectif est tenu partout', () => {
  const c = (z, s) => { const q = L.conseil(z, 'barre', s, 0, G); return [q.kg, q.up]; };
  for (const [z, s, v] of [
    [place(5, 5, 5), faites(100, 3, 3, 3, 3, 3), [100, false]], [place(5, 5, 5), faites(100, 5, 5, 5, 5, 4), [100, false]], [place(5, 5, 5), faites(100, 5, 5, 5, 5, 5), [102.5, true]],
    [place(3, 10, 10), faites(60, 8, 8, 8), [60, false]], [place(3, 10, 10), faites(60, 10, 10, 10), [62.5, true]],
    [place(3, 8, 12), faites(60, 10, 10, 10), [62.5, true]], [place(3, 8, 12), faites(60, 12, 12, 9), [60, false]], [place(3, 8, 9), faites(60, 7, 7, 7), [60, false]],
    [place(3, 8, 12), faites(60, 12, 12), [60, false]]
  ]) ok.deepEqual(c(z, s), v, JSON.stringify([z.s, s]));
  ok.equal(L.conseil(place(3, 8, 12), 'barre', [{ kg: 60, reps: 12 }, { kg: 55, reps: 12 }, { kg: 55, reps: 12 }], 0, G).up, false); ok.equal(L.conseil(place(3, 8, 12), 'barre', [], 0, G), null);
  ok.equal(L.conseil(place(2, 8, 12, 'top'), 'barre', faites(60, 11, 12), 0, G).up, false); ok.equal(L.conseil(place(2, 8, 12, 'top'), 'barre', faites(60, 11, 12), 1, G).up, true);
});
test('charge : jamais reprise d’un objectif trop différent', () => {
  for (const [vu, reps, z, v] of [[[5, 5], 5, [5, 5], true], [[8, 12], 5, [8, 12], true], [[5, 5], 5, [8, 12], false], [[8, 12], 10, [5, 5], false], [[8, 12], 10, [6, 10], true], [[5, 8], 5, [8, 12], false], [undefined, 5, [8, 12], false], [undefined, 10, [8, 12], true], [undefined, 12, [5, 5], false]]) ok.equal(L.memeObjectif(vu, reps, z), v, JSON.stringify([vu, reps, z]));
});
test('charge : baisse, première série, saisie suspecte, échauffement', () => {
  ok.equal(L.baisse(100, 'barre', G), 75); ok.equal(L.baisse(20, 'barre', G), 20); ok.equal(L.depart(place(3, 8, 12), 'barre', null, G), null); ok.equal(L.depart(place(3, 8, 12), 'barre', 80, G), 80);
  ok.ok(L.suspect(135, 100, 'barre')); ok.ok(!L.suspect(105, 100, 'barre')); ok.ok(L.suspect(210, 0, 'barre'));
  const m = L.montees(100); ok.ok(m.every((q, i) => q.kg < 100 && (!i || q.kg > m[i - 1].kg))); ok.deepEqual(L.montees(20), []);
});
test('sauvegarde : l’objectif du jour est gardé, un objectif absurde écarté', () => {
  const o = L.lireSauvegarde(JSON.stringify({ hist: [{ sid: 'zz', t: 1e12, ex: [{ id: 'squat', k: 'k', o: [5, 5], s: [{ kg: 80, reps: 5 }] }, { id: 'squat', k: 'k', o: ['a'], s: [{ kg: 80, reps: 5 }] }] }] })).hist[0].ex; ok.deepEqual(o[0].o, [5, 5]); ok.ok(!('o' in o[1]));
});
test('images : LOT suit leur contenu, le même dans sw.js et iphone.js', () => {
  const h = require('crypto').createHash('sha1'); for (const d of ['anim', 'img', 'gestes3d']) for (const f of fs.readdirSync(path.join(R, d)).sort()) h.update(d + '/' + f).update(fs.readFileSync(path.join(R, d, f)));
  const v = h.digest('hex').slice(0, 8); for (const f of ['sw.js', 'iphone.js']) ok.equal(/LOT = '(\w+)'/.exec(lire(f))[1], v, f + ' : mettre LOT à ' + v);
});
test('aucun exercice ne disparaît d’une version à l’autre', () => { for (const id of require('./exercices.json')) ok.ok(EX[id], id + ' : des historiques l’utilisent'); });
test('prénom : gardé par la sauvegarde, sans balise', () => {
  const o = L.lireSauvegarde(JSON.stringify({ hist: [], reg: { nom: '<img src=x>"Zoé' + 'a'.repeat(40) } }));
  ok.ok(!/[<>"]/.test(o.reg.nom)); ok.equal(o.reg.nom.length, 20); ok.equal(L.lireSauvegarde(JSON.stringify({ hist: [] })).reg.nom, '');
});
test('version 2 : distances, temps, calories, hauteur, élastique, côtés et pause en bas', () => {
  Object.assign(EX, { tstram: { n: 'Rameur test', ms: 'cardio', c: null, alt: [], f: [] }, tstbox: { n: 'Saut test', c: 'hauteur', ms: 'reps_hauteur', alt: [], f: [] }, tstel: { n: 'Tirage élastique test', c: 'elastique', ms: 'elastique_reps', cote: 1, ct: 'un_cote', alt: [], f: [] }, tstsled: { n: 'Traîneau test', c: 'total', ms: 'charge_distance', alt: [], f: [] } });
  try {
    const r = I.analyser(progI([ex('Rameur test', { unite: 'mètres', intensite: 7, series: [{ min: 500, max: 500 }] }), ex('Rameur test', { unite: 'minutes', series: [{ min: 20, max: 20 }] }), ex('Rameur test', { unite: 'km', series: [{ min: '1,5', max: '1,5' }] }), ex('Rameur test', { unite: 'kcal', series: [{ min: 15, max: 15 }] }),
      ex('Saut test', { hauteur_cm: 60, intensite: 7 }), ex('Tirage élastique test', { elastique: 'fort', cote: 'alterne', pause_bas: 2 }), ex('Traîneau test', { unite: 'metres', charge: 'croissante', degressive: true, echauffement: true, superset: { nom: 'Saut test' } }), ex('Dips aux barres parallèles', { unite: 'calories', series: [{ min: 15, max: 15 }] })], { version: 2 }));
    ok.equal(I.aChoisir(r), 0); const c = I.construire(r), l = c.seances[0].places;
    ok.deepEqual(l.slice(0, 4).map((q) => [q.u, q.s[0][0], q.int]), [['m', 500, 7], [undefined, 1200, undefined], ['m', 1500, undefined], ['cal', 15, undefined]]);
    ok.deepEqual([l[4].kg0, l[4].int, l[4].u], [60, undefined, undefined]); ok.deepEqual([l[5].kg0, l[5].cote, l[5].pb], [4, 'alterne', 2]);
    ok.deepEqual([l[6].mode, l[6].warm, l[6].fin, l[6].ss, l[7].id], ['class', 0, '', '', 'tstbox']); /* mètres et reps ne s’enchaînent pas */
    ok.deepEqual([l[8].id, l[8].s[0]], [I.reconnaitre('Dips aux barres parallèles').id, [8, 12]]); ok.ok(I.ecartsI(r.seances[0].ex[7]).length);
    ok.deepEqual(P.lireProgrammes(JSON.parse(JSON.stringify({ progs: [c] }))).progs[0], c, 'gardé dans la sauvegarde');
    P.installerProgrammes([c], c.id); ok.equal(P.SEANCES[0].slots[0].u, 'm'); P.installerProgrammes([], 'base');
  } finally { for (const k of ['tstram', 'tstbox', 'tstel', 'tstsled']) delete EX[k]; }
});
test('course : allure facultative en plus du temps ou de la distance', () => {
  const o = { format: 'programme-muscu', version: 2, nom: 'Course', seances: [{ nom: 'a', exercices: [ex('Course à pied', { unite: 'secondes', series: [{ min: 1800, max: 1800 }], allure: '5:30' }), ex('Course à pied', { unite: 'metres', series: [{ min: 10000, max: 10000 }], allure: "4'45 /km" }), ex('Course à pied', { unite: 'calories', series: [{ min: 300, max: 300 }], allure: '5:00' }), ex('Rameur', { unite: 'secondes', series: [{ min: 600, max: 600 }], allure: '2:00' }), ex('Course à pied', { unite: 'secondes', series: [{ min: 600, max: 600 }], allure: 'vite' })] }] };
  const p = I.analyser(o), pl = I.construire(p).seances[0].places; ok.deepEqual(pl.map((q) => q.al), [330, 285, undefined, undefined, undefined]); ok.ok(p.seances[0].ex[4].av.some((t) => /Allure illisible/.test(t))); ok.ok(I.ecartsI(p.seances[0].ex[3]).some((t) => /Allure non reprise/.test(t)));
  ok.equal(P.allureTxt(330), '5:30 /km'); const lu = P.lireProgrammes({ progs: [{ id: 'pab', n: 'C', seances: [{ id: 'sab', n: 'a', places: [...pl, { k: 'kzz', id: 'course', s: [[600, 600]], al: 20 }] }] }] }); ok.deepEqual(lu.progs[0].seances[0].places.map((q) => q.al), [330, 285, undefined, undefined, undefined, undefined]);
});
test('version 1 : toujours lue', () => { const r = I.analyser(progI([ex('Dips aux barres parallèles')])); ok.ok(!r.erreur); ok.deepEqual(I.construire(r).seances[0].places[0].s[0], [8, 12]); });

test('machines à disques notées par côté : les anciennes charges, notées au total, sont divisées par deux, une seule fois', () => {
  const G = require('../logic.js'), X = { m: { c: 'disques_cote' }, t: { c: 'disques' } }, s = () => [{ sid: 's', t: 1, ex: [{ id: 'm', s: [{ kg: 80, reps: 8, d: [{ kg: 45, reps: 6 }] }] }, { id: 't', s: [{ kg: 80, reps: 8 }] }] }];
  const h = G.migrer(s(), X); ok.deepEqual([h[0].ex[0].s[0].kg, h[0].ex[0].s[0].d[0].kg, h[0].ex[0].s[0].kga, h[0].ex[1].s[0].kg, h[0].f], [40, 22.5, 80, 80, 2]); ok.equal(G.migrer(h, X)[0].ex[0].s[0].kg, 40);
  const w = { def: { slots: [{ ss: 't' }] }, buf: { kg: '80' }, slots: [{ alt: 'm', warm: { cible: 80, list: [{ kg: 40, reps: 6 }] }, data: [[{ kg: 80, reps: 8, done: true }, { done: false }], [{ kg: 50, reps: 8, done: true }]] }] };
  G.migrerSeance(w, X); G.migrerSeance(w, X); ok.deepEqual([w.slots[0].data[0][0].kg, w.slots[0].data[1][0].kg, w.slots[0].warm.cible, w.slots[0].warm.list[0].kg, w.buf], [40, 50, 40, 20, undefined]);
});

test('durée tapée : un chiffre après la virgule est une fraction de minute, deux chiffres ou « : » sont des secondes', () => {
  const G = require('../logic.js'); ok.deepEqual(['10', '1,5', '0,5', '1:30', '1:5', '4,30', '1:75'].map(G.lireDuree), [600, 90, 30, 90, 65, 270, null]);
});

test('« Tapis incliné » propose la marche inclinée sur tapis en premier', () => { for (const n of ['Tapis incliné', 'Marche inclinée', 'Incline treadmill']) { const q = I.reconnaitre(n); ok.equal(q.id || q.sug[0], 'tapis_incl', n); } });

test('charge effective : chaque catégorie de matériel et exclusions', () => {
  const g = { ...L.REGLAGES, poids: 80 };
  ok.equal(L.chargeEff('barre', 100, g), 100);
  ok.equal(L.chargeEff('haltere', 24, g), 24);
  ok.equal(L.chargeEff('machine', 65, g), 65);
  ok.equal(L.chargeEff('disques', 120, g), 120);
  ok.equal(L.chargeEff('total', 90, g), 90);
  ok.equal(L.chargeEff('kb', 20, g), 20);
  ok.equal(L.chargeEff('disques_cote', 40, g), 80);
  ok.equal(L.chargeEff('lest', 15, g), 95);
  ok.equal(L.chargeEff('lest', 0, g), 80);
  ok.equal(L.chargeEff('lest', 10, { ...L.REGLAGES, poids: 0 }), 85); /* 75 kg par défaut */
  ok.equal(L.chargeEff('aide', 20, g), 60);
  ok.equal(L.chargeEff('aide', 95, g), 0);
  ok.equal(L.chargeEff('elastique', 4, g), 0);
  ok.equal(L.chargeEff('hauteur', 60, g), 0);
  ok.equal(L.chargeEff(null, 50, g), 0);
});

test('1RM estimé (Epley) : 1 rep, plusieurs reps, plafond à 30 reps et unités exclues', () => {
  ok.equal(L.e1rm(100, 1), 100);
  ok.equal(L.e1rm(100, 6), 120);
  ok.equal(L.e1rm(100, 30), 200);
  ok.equal(L.e1rm(100, 50), 200); /* plafonné à 30 reps */
  ok.equal(L.e1rm(0, 10), 0);
  ok.equal(L.e1rm(100, 0), 0);
  const g = { ...L.REGLAGES, poids: 80 };
  ok.equal(L.e1rmSerie({ c: 'disques_cote' }, { kg: 50, reps: 6 }, g), 120);
  ok.equal(L.e1rmSerie({ c: 'elastique' }, { kg: 3, reps: 10 }, g), 0);
  ok.equal(L.e1rmSerie({ c: 'hauteur' }, { kg: 60, reps: 10 }, g), 0);
  ok.equal(L.e1rmSerie({ c: 'barre' }, { kg: 60, reps: 45, u: 's' }, g), 0);
  ok.equal(L.e1rmSerie({ c: 'lest', d: 1 }, { kg: 10, reps: 45 }, g), 0);
});

test('volume exercice et tonnage séance : inclut les dégressives, exclut élastique/hauteur/non-reps', () => {
  const g = { ...L.REGLAGES, poids: 80 };
  const X = {
    couche: { c: 'barre' },
    presse: { c: 'disques_cote' },
    dips: { c: 'lest' },
    band: { c: 'elastique' },
    box: { c: 'hauteur' },
    planche: { c: 'lest', d: 1 }
  };
  /* 80*8 + 80*8 + drop(60*6 + 40*10) = 640 + 640 + 360 + 400 = 2040 */
  ok.equal(L.volumeExo(X.couche, [{ kg: 80, reps: 8 }, { kg: 80, reps: 8, d: [{ kg: 60, reps: 6 }, { kg: 40, reps: 10 }] }], g), 2040);
  /* disques_cote: 40*2 * 10 = 800 */
  ok.equal(L.volumeExo(X.presse, [{ kg: 40, reps: 10 }], g), 800);
  /* lest: (80+10)*8 = 720 */
  ok.equal(L.volumeExo(X.dips, [{ kg: 10, reps: 8 }], g), 720);
  ok.equal(L.volumeExo(X.band, [{ kg: 3, reps: 12 }], g), 0);
  ok.equal(L.volumeExo(X.box, [{ kg: 60, reps: 10 }], g), 0);
  ok.equal(L.volumeExo(X.planche, [{ kg: 10, reps: 60 }], g), 0);
  const h = {
    ex: [
      { id: 'couche', s: [{ kg: 80, reps: 8, d: [{ kg: 60, reps: 6 }] }] },
      { id: 'presse', s: [{ kg: 40, reps: 10 }] },
      { id: 'band', s: [{ kg: 3, reps: 15 }] }
    ]
  };
  ok.equal(L.tonnageSeance(h, X, g), 1800); /* 640 + 360 + 800 */
});

test('détection de records (PR) : première séance exclue, comparaisons antérieures, aides et corrections rétroactives', () => {
  const g = { ...L.REGLAGES, poids: 80 };
  const X = { couche: { c: 'barre' }, aide_tr: { c: 'aide' } };
  const h1 = { sid: 's1', t: 1000, ex: [{ id: 'couche', s: [{ kg: 80, reps: 8 }] }, { id: 'aide_tr', s: [{ kg: 20, reps: 8 }] }] };
  const h2 = { sid: 's1', t: 2000, ex: [{ id: 'couche', s: [{ kg: 85, reps: 6 }, { kg: 80, reps: 10 }] }, { id: 'aide_tr', s: [{ kg: 15, reps: 8 }] }] };
  const hist = [h1, h2];
  /* Première séance : jamais de PR */
  ok.deepEqual(L.prsSeance(h1, hist, X, g), { total: 0, parExo: [[], []] });
  ok.deepEqual(L.prsSerie('couche', { kg: 100, reps: 5 }, [], X.couche, g), []);
  /* Deuxième séance : 85x6 bat kg (85>80) et e1rm (102>101.33) mais pas vol (510<640) ; 80x10 bat e1rm (106.67) et vol (800>640) */
  ok.deepEqual(L.prsSerie('couche', h2.ex[0].s[0], [h1], X.couche, g), ['kg', 'e1rm']);
  ok.deepEqual(L.prsSerie('couche', h2.ex[0].s[1], [h1], X.couche, g), ['e1rm', 'vol']);
  /* Exercice assisté : 15 kg d'aide -> 65 kg effectifs > 60 kg -> PR kg, e1rm, vol */
  ok.deepEqual(L.prsSerie('aide_tr', h2.ex[1].s[0], [h1], X.aide_tr, g), ['kg', 'e1rm', 'vol']);
  ok.deepEqual(L.prsSeance(h2, hist, X, g), { total: 6, parExo: [['kg', 'e1rm', 'vol'], ['kg', 'e1rm', 'vol']] });
  /* Correction rétroactive : on augmente h1 à 90x10, h2 ne bat plus aucun record sur couche */
  h1.ex[0].s[0] = { kg: 90, reps: 10 };
  ok.deepEqual(L.prsSeance(h2, hist, X, g).parExo[0], []);
  /* Records tout temps et filtre de période */
  const recs = L.recordsExo('couche', hist, X.couche, g);
  ok.equal(recs.kg.v, 90); ok.equal(recs.kg.brut, 90); ok.equal(recs.e1rm.v, 120); ok.equal(recs.vol.v, 900);
  const J = 864e5, now = 500 * J;
  const pts = Array.from({ length: 15 }, (_, i) => ({ t: now - (14 - i) * 30 * J }));
  ok.equal(L.filtrerPeriode(pts, '10', now).length, 10);
  ok.equal(L.filtrerPeriode(pts, '3m', now).length, 4); /* 0, 30, 60, 90 jours */
  ok.equal(L.filtrerPeriode(pts, '1y', now).length, 13);
  ok.equal(L.filtrerPeriode(pts, 'all', now).length, 15);
});
