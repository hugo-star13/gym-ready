/* règles du streak ; à lancer aussi avec TZ=Europe/Zurich, changements d'heure compris */
const { test } = require('node:test');
test('streak', () => {
  const A = require('assert'),
    { calculStreak, lundiDe } = require('../streak.js');
  const J = 864e5,
    now = new Date(2026, 11, 24, 12, 36).getTime(),
    lun = (n) =>
      lundiDe(
        lundiDe(now) - n * 7 * J + 4 * J - 3 * J
      ); /* lundi d'il y a n semaines */
  const sem = (n, k, sid = 'A', de = 0) =>
    Array.from({ length: k }, (_, i) => {
      const d = new Date(lun(n));
      d.setDate(d.getDate() + de + i);
      d.setHours(18);
      return { sid, t: d.getTime() };
    });
  const c = (h, o = {}) =>
    calculStreak(h, {
      prevues: (s) => ({ A: 3, L: 3, z: 5 })[s] || null,
      duProgramme: (s) => s === 'A' || s === 'L',
      objectif: 3,
      now,
      ...o
    });
  const S = (...l) =>
    l.flatMap((k, i) =>
      sem(l.length - 1 - i, k)
    ); /* séances par semaine, la dernière est celle en cours */
  const v = (r) => [r.semaines, r.pct, r.pauses, r.faites];
  A.deepEqual(v(c([])), [0, null, 1, 0]);
  A(c([]).debut);
  A.deepEqual(v(c(S(1))), [
    0,
    null,
    1,
    1
  ]); /* première semaine en cours : jamais de reproche */
  A.deepEqual(
    v(c(S(3, 3, 3, 1))),
    [3, 100, 1, 1]
  ); /* la semaine en cours ne casse rien */
  A.deepEqual(v(c(S(3, 3, 3, 3))), [4, 100, 1, 3]);
  A.deepEqual(v(c(S(3, 3, 2, 0))), [2, 100, 0, 0]);
  A(c(S(3, 3, 2, 0)).protegee); /* pause : garde le streak, hors du % */
  A.equal(c(S(3, 3, 0, 2, 0)).semaines, 0);
  A.equal(
    c(S(3, 3, 0, 2, 0)).pct,
    Math.round(800 / 9)
  ); /* deuxième semaine manquée : casse */
  A.equal(c(S(3, 2, 3, 3, 3, 3, 0)).pauses, 1);
  A.equal(c(S(3, 2, 3, 3, 3, 0)).pauses, 0);
  A.equal(
    c(S(3, 2, 3, 3, 3, 3, 1, 0)).semaines,
    5
  ); /* la pause revient après 4 semaines */
  A.equal(c(S(1, 0, 0, 0)).pct, 11);
  A.equal(c(S(2, 2, 2, 0)).pct, 67);
  A.equal(c(S(5, 3, 0)).pct, 100); /* rien au-delà du prévu */
  A.equal(c(S(5, 1, 0)).record, 1);
  A.deepEqual(
    v(c([...sem(2, 2, 'A', 4), ...sem(1, 3)])),
    [2, 100, 1, 0]
  ); /* commencé un vendredi : deux séances suffisent */
  A.deepEqual(
    v(c([...sem(2, 5, 'z'), ...sem(1, 3), ...sem(0, 1)])),
    [2, 100, 1, 1]
  ); /* autre programme : le streak continue, le % repart */
  A.equal(
    c([...sem(3, 4, 'z'), ...sem(1, 3)]).semaines,
    1
  ); /* l’ancien programme en demandait cinq : semaine manquée */
  A.equal(c([...sem(2, 3, 'supprime'), ...sem(1, 3)]).semaines, 2);
  A.equal(
    c([{ sid: 'A', t: now + 9 * J }]).debut,
    true
  ); /* une date future ne compte pas */
  A.equal(
    c(S(...Array(60).fill(3), 0)).semaines,
    60
  ); /* un an et plus, deux changements d'heure */
  A.equal(
    c([...sem(1, 1, 'L'), ...sem(1, 1, 'A', 1), ...sem(1, 1, 'L', 2)]).semaines,
    1
  ); /* ordre et séance libres */
  /* programme modifié depuis : la séance garde le nombre prévu ce jour-là */
  A.equal(
    c(
      S(3, 3, 0).map((h) => ({ ...h, pv: 3 })),
      { prevues: (s, h) => h.pv || 5, objectif: 5 }
    ).semaines,
    2
  );
});
