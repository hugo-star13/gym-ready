/* node --test : traductions complètes, noms uniques, import dans chaque langue. Aucune dépendance. */
const test = require('node:test'),
  ok = require('node:assert/strict'),
  fs = require('fs'),
  path = require('path'),
  vm = require('vm'),
  R = path.join(__dirname, '..');
const lire = (f) => fs.readFileSync(path.join(R, f), 'utf8'),
  LISTE = [...lire('index.html').matchAll(/<script src="([^"]+)"/g)]
    .map((m) => m[1])
    .filter(
      (f) =>
        !/^(passages|iphone|editeur|app|perso3d|anim3d|defile)\.js$/.test(f)
    );
/* la page sans ses écrans, dans la langue choisie */
function page(langue, langues = ['de-DE']) {
  const c = vm.createContext({
    localStorage: {
      getItem: () => JSON.stringify(langue ? { reg: { langue } } : {})
    },
    navigator: { languages: langues },
    module: undefined,
    console
  });
  vm.runInContext(
    'var document = { documentElement: {}, addEventListener() {} };',
    c
  );
  for (const f of LISTE) vm.runInContext(lire(f), c, { filename: f });
  return (code) => vm.runInContext(code, c);
}
const FR = page('fr'),
  AUTRES = { en: page('en'), pl: page('pl') },
  json = (p, x) => JSON.parse(p(`JSON.stringify(${x})`));
/* clés des textes L`…` : le texte français, avec {0}, {1}… à la place des valeurs */
function cles(t) {
  const o = [];
  const saute = (j) => {
      for (j++; t[j] !== '`'; j++)
        if (t[j] === '$' && t[j + 1] === '{') j = trou(j) - 1;
      return j + 1;
    },
    trou = (j) => {
      let p = 1;
      j += 2;
      while (p) {
        if (t[j] === '`') {
          j = saute(j);
          continue;
        }
        if (t[j] === '{') p++;
        if (t[j] === '}') p--;
        j++;
      }
      return j;
    };
  for (let i = t.indexOf('L`', 0); i >= 0; i = t.indexOf('L`', i + 2)) {
    if (/[\w$]/.test(t[i - 1])) continue;
    let j = i + 2,
      k = '',
      n = 0;
    while (t[j] !== '`')
      if (t[j] === '$' && t[j + 1] === '{') {
        k += '{' + n++ + '}';
        j = trou(j);
      } else k += t[j++];
    o.push(k);
  }
  return o;
}
const CODE = [
    'app.js',
    'editeur.js',
    'fin.js',
    'import.js',
    'logic.js',
    'programmes.js',
    'nouveautes.js'
  ],
  TEXTES = new Set([
    ...CODE.flatMap((f) => cles(lire(f))),
    ...json(FR, 'SENS')
  ]),
  reperes = (s) => (s.match(/\{\d\}/g) || []).sort().join();
for (const [k, p] of Object.entries(AUTRES)) {
  const D = json(p, `(({prompt,...d}) => d)(DICO.${k})`);
  test(k + ' : tous les textes des écrans, avec les mêmes valeurs', () => {
    ok.ok(TEXTES.size > 350);
    for (const t of TEXTES) {
      ok.ok(D.t[t], t);
      ok.equal(reperes(D.t[t]), reperes(t), t);
    }
    for (const t in D.t) ok.ok(TEXTES.has(t), 'inutile : ' + t);
  });
  test(k + ' : mots accordés', () => {
    const l = new Set(
      CODE.flatMap((f) =>
        [...lire(f).matchAll(/plur\((?:[^,()]|\([^()]*\))+?, '([^']+)'/g)].map(
          (m) => m[1]
        )
      )
    );
    ok.ok(l.size > 8);
    for (const m of l) ok.equal(D.p[m].length, k === 'pl' ? 3 : 2, m);
  });
  test(k + ' : noms, consignes, muscles et matériel', () => {
    const a = json(FR, 'EX'),
      b = json(p, 'EX'),
      n = new Set();
    ok.equal(D.c.length, new Set(Object.values(a).flatMap((e) => e.t)).size);
    for (const id in a) {
      ok.equal(b[id].fr, a[id].n);
      ok.equal(b[id].t.length, a[id].t.length, id);
      ok.ok(
        b[id].t.every((t, i) => t && t !== a[id].t[i]),
        id
      );
      ok.ok(
        !/[<>"`&]/.test(b[id].n + b[id].t.join('') + b[id].m + b[id].o),
        id
      );
      const q = p(`platI(${JSON.stringify(b[id].n)})`);
      ok.ok(!n.has(q), q);
      n.add(q);
      if (a[id].v) ok.ok(D.v[a[id].v], id);
      if (!json(FR, `CATALOGUE['${id}'].n || 0`)) ok.ok(D.m[a[id].m], a[id].m);
    }
    ok.equal(
      json(
        p,
        'Object.keys(MUSCLES_TOUS).map((l) => Object.keys(MUSCLES_TOUS[l]).sort().join())'
      ).filter((x, i, l) => l.indexOf(x) === i).length,
      1
    );
  });
  test(k + ' : texte pour l’outil d’IA', () => {
    const t =
      p(
        'texteClaude()'
      ); /* la liste porte tous les exercices de l'app, condensés : sans elle, l'outil d'IA invente des noms et l'app doit demander lequel */
    ok.ok(t.length < 30000, t.length);
    ok.ok(!/undefined|\$\{/.test(t));
    const i = t.indexOf('{\n  "format"'),
      o = t.slice(i, t.indexOf('\n}\n', i) + 2),
      r = json(p, `analyser(lireReponse(${JSON.stringify(o)}))`);
    ok.equal(r.seances[0].ex[0].id, 'couche_h');
    ok.equal(r.seances[0].ex[0].mu, 'pec');
    ok.equal(r.seances[0].j, 1);
    ok.deepEqual(r.averts, []);
    ok.deepEqual(r.seances[0].ex[0].av, []);
    const noms = t
      .slice(t.lastIndexOf('\n\n') + 2)
      .split('\n')
      .slice(1)
      .flatMap((l) => {
        const m = l.match(/^(.*) \{(.*)\}$/);
        return m ? m[2].split(';').map((s) => m[1] + ' ' + s) : [l];
      });
    ok.ok(noms.length > 1000, noms.length);
    for (const n of noms)
      ok.equal(p(`(EX[reconnaitre(${JSON.stringify(n)}).id] || {}).n`), n);
  });
  test(k + ' : un programme préparé en français se lit aussi', () => {
    const e = (nom, muscle) => ({
        nom,
        muscle,
        materiel: 'halteres',
        unite: 'secondes',
        series: [{ min: 30, max: 40 }],
        pause: 60,
        charge: 'meme'
      }),
      r = json(
        p,
        `analyser(${JSON.stringify({ format: 'programme-muscu', version: 1, nom: 'x', seances: [{ nom: 'a', jour: 'mercredi', exercices: [e('Planche avant-bras', 'Épaules, avant')] }] })})`
      );
    ok.equal(r.seances[0].j, 3);
    ok.equal(r.seances[0].ex[0].id, 'planche');
    ok.equal(r.seances[0].ex[0].mu, 'delt_ant');
  });
}
test('langue du téléphone, sinon anglais ; valeur inconnue ignorée', () => {
  for (const [l, n, x] of [
    ['', ['pl-PL'], 'pl'],
    ['', ['fr-CH', 'en'], 'fr'],
    ['', ['de-DE', 'pl'], 'pl'],
    ['', ['de-DE'], 'en'],
    ['constructor', ['fr'], 'fr'],
    ['pl', ['fr'], 'pl']
  ])
    ok.equal(page(l, n)('LANGUE'), x);
});
test('nombres accordés et décimales', () => {
  const pl = AUTRES.pl;
  ok.deepEqual(
    [0, 1, 2, 4, 5, 12, 14, 21, 22, 25, 112].map((n) =>
      pl(`plur(${n}, 'série')`)
    ),
    [
      '0 serii',
      '1 seria',
      '2 serie',
      '4 serie',
      '5 serii',
      '12 serii',
      '14 serii',
      '21 serii',
      '22 serie',
      '25 serii',
      '112 serii'
    ]
  );
  ok.deepEqual(
    [0, 1, 2].map((n) => AUTRES.en(`plur(${n}, 'série')`)),
    ['0 sets', '1 set', '2 sets']
  );
  ok.deepEqual(
    [1, 2].map((n) => FR(`plur(${n}, 'série')`)),
    ['1 série', '2 séries']
  );
  ok.equal(AUTRES.en('fmtKg(2.5)'), '2.5');
  ok.equal(pl('fmtKg(2.5)'), '2,5');
  ok.equal(AUTRES.en('lireKg("2,5")'), 2.5);
});
test('noms courants en polonais et en anglais : reconnus ou proposés', () => {
  const v = (p, n, id) => {
    const q = json(p, `reconnaitre(${JSON.stringify(n)})`);
    ok.ok(
      q.id === id || (!q.id && q.sug.slice(0, 4).includes(id)),
      n + ' : ' + (q.id || q.sug.join())
    );
  };
  for (const [n, id] of [
    ['Przysiad', 'squat'],
    ['Przysiady ze sztangą', 'squat'],
    ['Wyciskanie na ławce płaskiej', 'couche'],
    ['Martwy ciąg', 'deadlift'],
    ['Podciąganie', 'tractions'],
    ['Wiosłowanie sztangą', 'rowing_barre'],
    ['Wznosy bokiem', 'laterales'],
    ['Ściąganie drążka', 'tract_lat'],
    ['Pompki', 'pompe'],
    ['Deska', 'planche'],
    ['Wyciskanie żołnierskie', 'ohp'],
    ['Hip thrust', 'hip_thrust'],
    ['Rozpiętki', 'ecarte_halt'],
    ['Bench press', 'couche']
  ])
    v(AUTRES.pl, n, id);
  for (const [n, id] of [
    ['Bench press', 'couche'],
    ['Squat', 'squat'],
    ['Deadlift', 'deadlift'],
    ['Pull-ups', 'tractions'],
    ['Barbell row', 'rowing_barre'],
    ['Lateral raises', 'laterales'],
    ['Lat pulldown', 'tract_lat'],
    ['Plank', 'planche'],
    ['Leg press', 'presse'],
    ['Bicep curl', 'curl_halt'],
    ['Développé couché haltères', 'couche_h']
  ])
    v(AUTRES.en, n, id);
  ok.equal(AUTRES.pl('reconnaitre("Machin bidule").id'), '');
});
