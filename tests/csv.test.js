/* node --test : export CSV Strong, import CSV Strong/Hevy, conversions d'unités et fusion d'historique. */
const test = require('node:test'), ok = require('node:assert/strict');
global.localStorage = { getItem: () => '{"reg":{"langue":"fr"}}' };
Object.assign(global, require('../data.js'), require('../corps.js'));
Object.assign(global, require('../catalogue.js'));
require('../langues/en.js'); require('../langues/pl.js');
Object.assign(global, require('../langue.js'));
const P = require('../programmes.js'), Lg = require('../logic.js');
Object.assign(global, P, Lg, { r2: (n) => Math.round(n * 100) / 100 });
const I = require('../import.js');
Object.assign(global, I, { platI: (t) => String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/œ/g, 'oe').replace(/ł/g, 'l').replace(/[^a-z0-9]+/g, ' ').trim() });
const C = require('../csv.js');

test('export CSV Strong : en-têtes, séries, dégressives, RPE et protection formules', () => {
  const t = new Date(2025, 0, 24, 10, 30, 0).getTime();
  const hist = [{
    sid: 's1', n: '=SUM(A1:A2)', t, dur: 4500, f: 2,
    ex: [
      { id: 'couche', k: '', s: [{ kg: 80, reps: 8, int: 8, d: [{ kg: 60, reps: 10 }] }] },
      { id: 'planche', k: '', s: [{ kg: 0, reps: 45 }] }
    ]
  }];
  const X = { ...EX, couche: { ...EX.couche, n: '+Bench, "Flat"' } };
  const csv = C.exporterCsv(hist, X);
  const { rows } = C.lireCsv(csv);
  ok.deepEqual(rows[0], C.ENTETES_STRONG);
  ok.equal(rows.length, 4);
  /* formule échappée par apostrophe */
  ok.equal(rows[1][1], "'=SUM(A1:A2)");
  ok.equal(rows[1][2], '1h 15m');
  ok.equal(rows[1][3], "'+Bench, \"Flat\"");
  ok.equal(rows[1][4], '1');
  ok.equal(rows[1][5], '80');
  ok.equal(rows[1][6], '8');
  ok.equal(rows[1][11], '8');
  /* série dégressive */
  ok.equal(rows[2][4], 'D');
  ok.equal(rows[2][5], '60');
  ok.equal(rows[2][6], '10');
  /* exercice en secondes */
  ok.equal(rows[3][6], '');
  ok.equal(rows[3][8], '45');
  /* caractères dangereux en début de texte : -, @ */
  ok.equal(C.celluleCsv('-2+3', true), "'-2+3");
  ok.equal(C.celluleCsv('@cmd', true), "'@cmd");
});

test('parseur RFC 4180 : virgule, point-virgule, BOM, guillemets et retours ligne', () => {
  const txt = '\ufeffDate;Workout Name;Exercise Name;Weight;Reps\r\n"2025-01-24 10:00:00";"Haut; ""A""";"Bench\nPress";82,5;10\r\n';
  const { delim, rows } = C.lireCsv(txt);
  ok.equal(delim, ';');
  ok.equal(rows.length, 2);
  ok.equal(rows[1][1], 'Haut; "A"');
  ok.equal(rows[1][2], 'Bench\nPress');
  ok.equal(rows[1][3], '82,5');
});

test('import Strong CSV (virgule et point-virgule, lbs -> kg, dégressives, échauffement)', () => {
  const strongLbs = [
    'Date,Workout Name,Duration,Exercise Name,Set Order,Weight (lbs),Reps,Distance (miles),Seconds,Notes,Workout Notes,RPE',
    '2025-01-24 10:00:00,Push Day,1h 5m,Développé couché haltères,W,50,10,,,,,',
    '2025-01-24 10:00:00,Push Day,1h 5m,Développé couché haltères,1,100,8,,,,,8',
    '2025-01-24 10:00:00,Push Day,1h 5m,Développé couché haltères,D,60,12,,,,,',
    '2025-01-24 10:00:00,Push Day,1h 5m,Exercice Inconnu XYZ,1,20,15,,,,,'
  ].join('\n');
  ok.equal(C.estCsv(strongLbs), true);
  const r = C.analyserCsv(strongLbs);
  ok.ok(!r.erreur);
  ok.equal(r.format, 'strong');
  ok.equal(r.seances.length, 1);
  ok.equal(r.seances[0].dur, 3900);
  ok.equal(r.exos.length, 2);
  /* l'exercice inconnu attend un choix, l'exercice connu est reconnu */
  ok.equal(C.aChoisirCsv(r), 1);
  const connu = r.exos.find((e) => e.id === 'couche_h');
  ok.ok(connu);
  const inconnu = r.exos.find((e) => !e.id);
  ok.equal(inconnu.nom, 'Exercice Inconnu XYZ');
  /* conversion lbs -> kg arrondie avec r2 */
  const s0 = r.seances[0].ex[0].s[0];
  ok.equal(s0.kg, 45.36);
  ok.equal(s0.reps, 8);
  ok.equal(s0.int, 8);
  ok.equal(s0.d.length, 1);
  ok.equal(s0.d[0].kg, 27.22);
  ok.equal(s0.d[0].reps, 12);
  /* l'inconnu écarté explicitement, on construit des séances valides */
  inconnu.non = 1;
  ok.equal(C.aChoisirCsv(r), 0);
  const built = C.construireCsv(r);
  ok.equal(built.length, 1);
  ok.equal(built[0].f, 2);
  ok.equal(built[0].ex.length, 1);
  /* vérifie la compatibilité avec lireSauvegarde */
  const verif = Lg.lireSauvegarde(JSON.stringify({ hist: built }));
  ok.equal(verif.hist.length, 1);
  ok.equal(verif.ecarte.seances, 0);
  ok.equal(verif.ecarte.series, 0);

  /* variante Strong européenne au point-virgule et virgule décimale */
  const strongSemi = [
    'Date;Workout Name;Duration;Exercise Name;Set Order;Weight;Reps;Distance;Seconds;Notes;Workout Notes;RPE',
    '2025-02-01 09:00:00;Jambes;45m;High bar squat;1;102,5;5;;;;;'
  ].join('\n');
  const r2 = C.analyserCsv(strongSemi);
  ok.equal(r2.seances[0].ex[0].s[0].kg, 102.5);
  ok.equal(r2.seances[0].dur, 2700);
});

test('import Hevy CSV : dates, weight_lbs, distance_miles, distance_km, duration_seconds, dropset', () => {
  const hevy = [
    'title,start_time,end_time,description,exercise_title,superset_id,exercise_notes,set_index,set_type,weight_lbs,reps,distance_miles,duration_seconds,rpe',
    'Upper A,"24 Jan 2025, 10:00","24 Jan 2025, 11:00",,Développé couché haltères,,,0,warmup,40,10,,,',
    'Upper A,"24 Jan 2025, 10:00","24 Jan 2025, 11:00",,Développé couché haltères,,,1,normal,110,8,,,8.5',
    'Upper A,"24 Jan 2025, 10:00","24 Jan 2025, 11:00",,Développé couché haltères,,,2,dropset,70,10,,,',
    'Upper A,"24 Jan 2025, 10:00","24 Jan 2025, 11:00",,Course sur tapis,,,0,normal,,,1,600,'
  ].join('\n');
  ok.equal(C.estCsv(hevy), true);
  const r = C.analyserCsv(hevy);
  ok.ok(!r.erreur);
  ok.equal(r.format, 'hevy');
  ok.equal(r.seances.length, 1);
  ok.equal(r.seances[0].dur, 3600);
  ok.equal(r.seances[0].ex[0].s[0].kg, 49.9);
  ok.equal(r.seances[0].ex[0].s[0].int, 9);
  ok.equal(r.seances[0].ex[0].s[0].d[0].kg, 31.75);
  /* 1 mile = 1609 m, 600 s */
  ok.equal(r.seances[0].ex[1].s[0].m, 1609);
  ok.equal(r.seances[0].ex[1].s[0].sec, 600);
  ok.equal(r.averts.length, 2);

  /* Hevy métrique : weight_kg et distance_km */
  const hevyKm = [
    'title,start_time,end_time,exercise_title,set_index,set_type,weight_kg,reps,distance_km,duration_seconds,rpe',
    'Run,"25 Jan 2025, 08:00","25 Jan 2025, 08:30",Course sur tapis,0,normal,,,5.5,1800,'
  ].join('\n');
  const rk = C.analyserCsv(hevyKm);
  ok.equal(rk.seances[0].ex[0].s[0].m, 5500);
  ok.equal(rk.seances[0].ex[0].s[0].sec, 1800);
});

test('bornes de validation CSV : lignes hors limites écartées et signalées, balises nettoyées', () => {
  const csv = [
    'Date,Workout Name,Duration,Exercise Name,Set Order,Weight,Reps,Distance,Seconds,Notes,Workout Notes,RPE',
    '2025-01-24 10:00:00,<b>Push</b>,30m,Développé couché haltères,1,1500,8,,,,,',
    '2025-01-24 10:00:00,<b>Push</b>,30m,Développé couché haltères,2,60,999,,,,,',
    '2025-01-24 10:00:00,<b>Push</b>,30m,Développé couché haltères,3,60,10,,,,,',
    'date-invalide,Push,30m,Développé couché haltères,1,60,10,,,,,'
  ].join('\n');
  const r = C.analyserCsv(csv);
  ok.equal(r.seances.length, 1);
  ok.equal(r.seances[0].n, 'bPush/b');
  ok.equal(r.seances[0].ex[0].s.length, 1);
  ok.equal(r.ecarte.lignes, 3);
  ok.ok(r.averts.length >= 1);
  ok.ok(C.analyserCsv('foo,bar\n1,2').erreur);
  ok.ok(C.analyserCsv('').erreur);
});

test('fusionnerHistorique : conserve l’existant, déduplique par fenêtre et signature, trie par date', () => {
  const t1 = new Date(2025, 0, 10, 10, 0, 0).getTime();
  const t2 = new Date(2025, 0, 15, 10, 0, 0).getTime();
  const t3 = new Date(2025, 0, 20, 10, 0, 0).getTime();
  const s = (sid, t, ex) => ({ sid, n: 'S', t, dur: 1800, ex, f: 2 });
  const local = [
    s('a', t2, [{ id: 'couche', k: '', s: [{ kg: 80, reps: 8 }, { kg: 80, reps: 8 }] }])
  ];
  const imp = [
    s('b', t3, [{ id: 'squat', k: '', s: [{ kg: 100, reps: 5 }] }]),
    /* doublon dans la fenêtre de 5 min avec même signature */
    s('c', t2 + 90000, [{ id: 'couche', k: '', s: [{ kg: 80, reps: 8 }, { kg: 80, reps: 8 }] }]),
    /* séance plus ancienne */
    s('d', t1, [{ id: 'deadlift', k: '', s: [{ kg: 120, reps: 5 }] }]),
    /* même horaire que t2 mais exercice différent : gardée */
    s('e', t2 + 60000, [{ id: 'tractions', k: '', s: [{ kg: 0, reps: 10 }] }])
  ];
  const res = Lg.fusionnerHistorique(local, imp);
  ok.equal(res.hist.length, 4);
  ok.equal(res.ajoutes, 3);
  ok.equal(res.ignores, 1);
  ok.deepEqual(res.hist.map((h) => h.sid), ['d', 'a', 'e', 'b']);

  /* aller-retour export CSV -> import CSV -> fusion : aucun doublon ajouté */
  const csv = C.exporterCsv(res.hist, EX);
  const parsed = C.analyserCsv(csv);
  ok.equal(C.aChoisirCsv(parsed), 0);
  const rebuilt = C.construireCsv(parsed);
  const res2 = Lg.fusionnerHistorique(res.hist, rebuilt);
  ok.equal(res2.hist.length, 4);
  ok.equal(res2.ajoutes, 0);
  ok.equal(res2.ignores, 4);
});
