/* Règles du programme, sans interface : testables seules. */
const REGLAGES = { sexe:'h', barre:2.5, haltere:1, machine:5, aide:2.5, poids:0, nom:'', ech:true, son:true, fort:false, eveil:true };
const PLATES = [25,20,15,10,5,2.5,1.25];
const BARRE = 20;
const r2 = (n) => Math.round(n * 100) / 100;
const fmtKg = (n) => String(r2(n)).replace('.', DEC);
function lireKg(t){ const s = String(t).trim().replace(',', '.'); if (!/^\d+(\.\d+)?$|^\d+\.$|^\.\d+$/.test(s)) return null; const n = parseFloat(s); return isFinite(n) ? r2(n) : null; }
const pas = (c, g) => c === 'haltere' ? g.haltere : c === 'machine' ? g.machine : c === 'aide' ? g.aide : c === 'kb' ? 4 : c === 'disques_cote' ? g.barre / 2 : g.barre;
/* poids du corps : 75 kg tant qu'il n'est pas renseigné */
const corps = (g) => g.poids || 75;
/* un cran plus dur : la charge monte, l'aide baisse */
const monter = (kg, c, g) => c === 'aide' ? Math.max(0, r2(kg - pas(c, g))) : r2(kg + pas(c, g));
const arrondi = (n, p) => r2(Math.round(n / p) * p);
/* disques par côté, null si impossible */
function disques(kg, vide = BARRE){ let r = r2((kg - vide) / 2); if (!(r >= 0)) return null; const l = []; for (const d of PLATES) while (r >= d - 0.001) { l.push(d); r = r2(r - d); } return r > 0.001 ? null : l; }
/* ---------- Ce qui se note ----------
   Une série garde sa valeur principale dans reps : des reps, des secondes, des mètres ou des calories selon u.
   Sans u, l'unité est la plus simple : secondes pour un exercice tenu, reps sinon (tout l'historique d'avant la 0.1.8).
   En plus, selon le cas : sec (durée) ou m (distance) notées en plus de l'objectif, int (intensité ressentie de 0 à 10).
   Élastique et hauteur : le niveau de 1 à 5 ou les centimètres sont dans lv dans l'historique, et dans kg tant que la séance est en cours. */
const sansKg = (c) => c === 'elastique' || c === 'hauteur';
const uniteSimple = (e) => e.d ? 's' : 'reps';
const uSerie = (e, q) => q.u || uniteSimple(e);
/* la série telle que les écrans la lisent : la charge, le niveau ou la hauteur dans kg */
const vueSerie = (e, q) => q && sansKg(e.c) ? { ...q, kg: q.lv || 0 } : q;
/* une hausse de charge n'est proposée que là où elle a un sens : une charge en kilos, comptée en reps ou tenue en secondes */
const monte = (e, u) => !!e.c && !sansKg(e.c) && (u === 'reps' || u === 's' && !!e.d && e.ms !== 'cardio');
/* allure réalisée en secondes par kilomètre, quand le temps et la distance sont notés */
const allureFaite = (q, u) => { const t = u === 's' ? q.reps : q.sec, d = u === 'm' ? q.reps : q.m; return t > 0 && d > 0 ? Math.round(t / (d / 1000)) : null; };
/* le cardio se compte en kilomètres, sauf là où la machine ou le bassin affiche des mètres */
const EN_METRES = ['rameur', 'skierg', 'nage_crawl', 'nage_brasse', 'nage_dos', 'nage_papillon', 'navette', 'sprint', 'sprint_cote', 'escalier', 'stepper', 'jacob'];
const enKm = (e, id) => e.ms === 'cardio' && !EN_METRES.includes(id);
const dureeTxt = (s) => { const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), r = s % 60, d = (n) => String(n).padStart(2, '0'); return h ? h + '\u00a0h\u00a0' + d(m) + (r ? '\u00a0min\u00a0' + d(r) : '') : m ? m + '\u00a0min' + (r ? '\u00a0' + d(r) : '') : r + '\u00a0s'; };
const distTxt = (v, km) => km && v >= 1000 && v % 10 === 0 ? fmtKg(v / 1000) + '\u00a0km' : Number(v).toLocaleString(LOCALE) + '\u00a0m';
const valTxt = (id, e, u, v) => u === 'reps' ? String(v) : u === 's' ? (e.ms === 'cardio' || v >= 600 ? dureeTxt(v) : v + '\u00a0s') : u === 'cal' ? v + '\u00a0kcal' : distTxt(v, enKm(e, id));
const niveauTxt = (n) => [L`Très léger`, L`Léger`, L`Moyen`, L`Fort`, L`Très fort`][n - 1] || '';
/* pas des boutons − et + pour la valeur principale */
const pasValeur = (e, id, u, v) => u === 's' ? (v < 60 ? 5 : v < 180 ? 15 : 60) : u === 'm' ? (enKm(e, id) || EN_METRES.includes(id) ? 100 : 5) : u === 'cal' ? 5 : 1;
/* durée tapée : « 10 » (minutes), « 1:30 » ou « 1,30 » (deux chiffres = des secondes), « 1,5 » (une minute et demie). Le clavier de chiffres n'a pas toujours les deux points */
const lireDuree = (t) => { const m = /^(\d{1,4})(?:([:.,])(\d{1,2})?)?$/.exec(String(t).trim()); if (!m) return null; const f = m[3] || '', s = f.length === 2 || m[2] === ':' ? +f : f ? +f * 6 : 0; return s > 59 ? null : +m[1] * 60 + s; };
/* plage de la série i ; une série ajoutée reprend la dernière plage */
const plage = (slot, i) => slot.s[Math.min(i, slot.s.length - 1)];
/* montée en charge avant la première série lourde */
function montees(cible, c = 'barre'){
  const out = [], b = c === 'barre', p = c === 'haltere' ? 2 : c === 'kb' ? 4 : 5; if (!(cible > (b ? BARRE : 0))) return out;
  if (b) out.push({ kg: BARRE, reps: 10 });
  for (const [q, r] of [...(b ? [] : [[.3,10]]),[.5,5],[.7,3],[.9,1]]) { const k = arrondi(cible * q, p); if (k > (out.length ? out[out.length-1].kg : 0) && k < cible) out.push({ kg:k, reps:r }); }
  return out;
}
/* reps à atteindre pour monter : les 3 dernières de la plage, jamais moins que son minimum (5 × 5 demande 5 reps) */
const seuil = (slot, i) => { const [lo, hi] = plage(slot, i); return Math.max(lo, hi - 2); };
/* une charge passée vaut-elle pour cet objectif ? vu : la plage prévue ce jour-là. Même plage : oui, même après une mauvaise séance.
   Sinon les plages se touchent et les reps faites suffisent presque. large : mètres, calories ou longues durées, à un quart près. */
const memeObjectif = (vu, reps, [lo, hi], large) => vu && vu[0] === lo && vu[1] === hi || (large ? reps >= lo * .75 && (vu ? vu[0] <= hi * 1.25 && lo <= vu[1] * 1.25 : reps <= hi * 1.25) : reps >= lo - 2 && (vu ? vu[0] <= hi && lo <= vu[1] : reps <= hi + 2));
/* objectif atteint ? classique : toutes les séries prévues au seuil, même charge */
function classeOk(slot, sets){ const n = slot.s.length; if (sets.length < n) return false; const k = sets[0].kg; return sets.slice(0, n).every((x, i) => x.kg === k && x.reps >= seuil(slot, i)); }
/* conseil pour la série i d'après la dernière fois ; null sans historique */
function conseil(slot, c, sets, i, g, fixe){
  if (!sets || !sets.length) return null;
  /* rien à monter : on reprend la dernière valeur, de la même série ou de la plus proche */
  if (fixe || !c || sansKg(c)) { let s = sets[i]; if (!s) for (let j = 0; j < sets.length; j++) if (sets[j] && (!s || Math.abs(j - i) < Math.abs(s.j - i))) s = { ...sets[j], j }; return s ? { kg: s.kg, up: false, last: sets[i] || null } : null; }
  if (slot.mode === 'class') { const s = sets[Math.min(i, sets.length-1)]; const ok = classeOk(slot, sets); return { kg: ok ? monter(s.kg, c, g) : s.kg, up: ok, last: sets[i] || null }; }
  /* série jamais faite avec cette variante : on part de la plus proche */
  if (!sets[i]) { let s = null; for (let j = 0; j < sets.length; j++) if (sets[j] && (!s || Math.abs(j - i) < Math.abs(s.j - i))) s = { j, kg: sets[j].kg }; return s && { kg: s.kg, up:false, last:null }; }
  const ok = sets[i].reps >= plage(slot, i)[1];
  return { kg: ok ? monter(sets[i].kg, c, g) : sets[i].kg, up: ok, last: sets[i] };
}
/* première fois : part de la série précédente de la séance */
function depart(slot, c, prec, g){
  if (prec == null) return null;
  if (slot.mode === 'class' || slot.mode === 'pyr' || sansKg(c)) return prec;
  if (c === 'lest') return Math.max(0, arrondi((corps(g) + prec) * .9 - corps(g), 2.5));
  if (c === 'aide') return arrondi(corps(g) - (corps(g) - prec) * .9, pas(c, g));
  return arrondi(prec * .9, c === 'barre' ? 2.5 : pas(c, g));
}
const baisse = (kg, c, g) => { if (!c || sansKg(c)) return kg; const p = c === 'barre' ? 5 : pas(c, g); const k = arrondi(kg * .75, p); const m = c === 'barre' ? BARRE : 0; return Math.max(m, k >= kg ? r2(kg - p) : k); };
/* saisie suspecte : plus de 30 % d'écart, ou hors norme sans historique */
function suspect(kg, ref, c){ if (!c || c === 'elastique') return false; if (c === 'hauteur') return ref > 0 ? Math.abs(kg - ref) > 20 : kg > 120; if (ref > 0) { const d = Math.abs(kg - ref); return d / ref > .3 && d > (c === 'haltere' || c === 'kb' ? 4 : 10); } return kg > ({ barre:200, haltere:50, machine:150, lest:60, disques:250, disques_cote:150, aide:90, kb:48, total:200 })[c]; }
/* ordre des séries d'un exercice (superset : on alterne) */
function ordre(sl){ const o = []; const n = Math.max(...sl.data.map((d) => d.length)); for (let i = 0; i < n; i++) sl.data.forEach((d, x) => { if (i < d.length) o.push({ x, i }); }); return o; }
/* prochaine série à faire après (s,x,i) : finir d'abord cet exercice, même fait dans le désordre, puis la suite, puis la première oubliée */
function suivante(slots, s, x, i){
  const all = []; slots.forEach((sl, a) => ordre(sl).forEach((o) => all.push({ s:a, x:o.x, i:o.i, done: sl.data[o.x][o.i].done })));
  const at = all.findIndex((o) => o.s === s && o.x === x && o.i === i);
  const ap = all.slice(at + 1), ici = (o) => !o.done && o.s === s;
  return ap.find(ici) || all.find(ici) || ap.find((o) => !o.done) || all.find((o) => !o.done) || null;
}
/* vérifie et nettoie une sauvegarde importée ; ecarte = tout ce qui n'a pas pu être repris */
function lireSauvegarde(txt){
  let o; try { o = JSON.parse(txt); } catch (e) { return null; }
  if (!o || typeof o !== 'object' || !Array.isArray(o.hist)) return null;
  const num = (v, a, b) => typeof v === 'number' && isFinite(v) && v >= a && v <= b, net = (v) => String(v).replace(/[^\w-]/g, '?').slice(0, 30);
  const E = { seances:0, exos:Object.create(null), series:0, temps:0, reglages:0 }, plus = (l, k) => { l[k] = (l[k] || 0) + 1; };
  const temps = (v, m) => { if (num(v, 0, m)) return true; if (v != null) E.temps++; return false; };
  const X = Object.assign({}, EXR(), PGS().lireProgrammes(o).exos), hist = [], sidOk = (v) => typeof v === 'string' && /^\w{1,20}$/.test(v);
  const BORNE = { reps: 600, s: 86400, m: 200000, cal: 20000 };
  const serie = (x, e) => {
    const u = x && Object.prototype.hasOwnProperty.call(BORNE, x.u) ? x.u : uniteSimple(e), max = u === 'reps' ? 600 : BORNE[u];
    if (!x || !num(x.kg,0,999) || !num(x.reps,0,max)) { E.series++; return null; }
    const y = { kg:x.kg, reps:Math.round(x.reps) };
    if (u !== uniteSimple(e)) y.u = u;
    if (num(x.lv, 1, 200)) y.lv = Math.round(x.lv); if (num(x.kga, 0, 999)) y.kga = x.kga;
    if (num(x.sec, 1, 86400)) y.sec = Math.round(x.sec); if (num(x.m, 1, 200000)) y.m = Math.round(x.m); if (num(x.int, 0, 10)) y.int = Math.round(x.int);
    if (Array.isArray(x.d)) y.d = x.d.filter((z) => { const ok = z && num(z.kg,0,999) && num(z.reps,0,600); if (!ok) E.series++; return ok; }).map((z) => ({ kg:z.kg, reps:Math.round(z.reps) })); else if (x.d != null) E.series++;
    if (num(x.i, 0, 50)) y.i = Math.round(x.i);
    for (const k of ['w','p']) if (temps(x[k], 86400)) y[k] = x[k];
    return y;
  };
  for (const h of o.hist) {
    if (!h || !num(h.t, 0, 4e12) || !Array.isArray(h.ex)) { E.seances++; continue; }
    if (!sidOk(h.sid)) { E.seances++; continue; }
    const ex = [];
    for (const e of h.ex) {
      if (!e || !Array.isArray(e.s)) { E.series++; continue; }
      if (!Object.prototype.hasOwnProperty.call(X, e.id)) { plus(E.exos, net(e.id)); continue; }
      const s = e.s.map((q) => serie(q, X[e.id])).filter(Boolean); if (s.length) ex.push({ id:e.id, k:/^\w{1,20}$/.test(e.k) ? String(e.k) : '', ...(Array.isArray(e.o) && e.o.length === 2 && e.o.every((v) => num(v, 1, 200000)) ? { o:e.o } : {}), s });
    }
    if (!ex.length) { E.seances++; continue; }
    const y = { sid:h.sid, n:PGS().propre(h.n, 18) || L`Séance importée`, t:h.t, dur: temps(h.dur, 1e6) ? h.dur : 0 }; for (const k of ['tw','tp']) if (temps(h[k], 1e6)) y[k] = h[k]; if (num(h.pv, 1, 7)) y.pv = Math.round(h.pv); y.ex = ex; if (/^[a-z0-9]{2,20}$/.test(h.pg)) y.pg = h.pg; if (h.f === 2) y.f = 2; hist.push(y);
  }
  const g = Object.assign({}, REGLAGES), q = o.reg || {}, reg = (k, ok) => { if (ok) g[k] = q[k]; else if (q[k] != null && q[k] !== REGLAGES[k]) E.reglages++; };
  reg('sexe', q.sexe === 'f' || q.sexe === 'h'); for (const k of ['barre','haltere','machine','aide']) reg(k, num(q[k], .5, 20)); reg('poids', num(q.poids, 30, 250)); g.nom = PGS().propre(q.nom, 20); for (const k of ['ech','son','fort','eveil']) reg(k, typeof q[k] === 'boolean');
  return { hist: ranger(migrer(hist, X).sort((a, b) => a.t - b.t)), reg: g, ecarte: E };
}
/* avant la 0.1.8, élastique et saut sur caisse se notaient en kilos : ces kilos sont mis de côté (kga), pour ne pas les lire comme un niveau ou des centimètres.
   f = 2 marque une séance écrite au nouveau format. */
function migrer(hist, X){
  for (const h of hist) if (h.f !== 2) { for (const e of h.ex) for (const q of e.s) for (const s of [q, ...(q.d || [])]) anciennesCharges(s, X[e.id]); h.f = 2; }
  return hist;
}
/* une série d'avant la 0.1.8. Machines à disques : le total des deux côtés était demandé, on note maintenant un côté. kga garde l'ancien nombre */
function anciennesCharges(s, x){
  if (!x || !s.kg) return;
  if (sansKg(x.c)) { s.kga = s.kg; s.kg = 0; } else if (x.c === 'disques_cote') { s.kga = s.kg; s.kg = r2(s.kg / 2); }
}
/* la même chose pour une séance commencée avant la mise à jour : séries, montées et saisie en cours */
function migrerSeance(w, X){
  if (!w || w.f === 2 || !w.def) return;
  w.slots.forEach((sl, i) => {
    sl.data.forEach((d, x) => d.forEach((q) => { const e = X[x ? w.def.slots[i].ss : q.v || sl.alt]; if (q.kg != null) for (const s of [q, ...(q.d || [])]) anciennesCharges(s, e); }));
    const e = X[sl.alt], m = sl.warm; if (m && e && e.c === 'disques_cote') { if (m.cible) m.cible = r2(m.cible / 2); for (const q of m.list || []) q.kg = r2(q.kg / 2); }
  });
  delete w.buf; delete w.retour; w.f = 2;
}
/* ce qui a été écarté, en phrases courtes ; liste vide si tout est repris */
function direEcarts(E){
  const l = [],  som = (o) => Object.values(o).reduce((a, b) => a + b, 0), x = som(E.exos);
  if (E.seances) l.push(plur(E.seances, 'séance illisible ou vide', 'séances illisibles ou vides'));
  if (x) l.push(plur(x, 'passage sur un exercice inconnu', 'passages sur un exercice inconnu') + ' (' + Object.keys(E.exos).join(', ') + ')');
  if (E.series) l.push(plur(E.series, 'série illisible', 'séries illisibles'));
  if (E.temps) l.push(plur(E.temps, 'durée illisible', 'durées illisibles'));
  if (E.reglages) l.push(plur(E.reglages, 'réglage remis par défaut', 'réglages remis par défaut'));
  return l;
}
/* séries par muscle : directes quand il est principal, indirectes quand il aide */
function parMuscle(ex, travail){ const o = {}; for (const e of ex) { const t = travail[e.id]; if (!t) continue; for (const [k, l] of [['d', t.p], ['i', t.s]]) for (const m of l) { o[m] = o[m] || { d:0, i:0 }; o[m][k] += e.s.length; } } return o; }
/* séance suivante : celle qui suit, dans la liste, la dernière faite de ce programme */
function apresSeance(hist){ const l = PRG().SEANCES; const d = hist.filter((h) => l.some((s) => s.id === h.sid)).pop(), i = d ? l.findIndex((s) => s.id === d.sid) : -1; return i < 0 ? null : l[(i + 1) % l.length].id; }
/* remise en ordre d'un ancien historique, propre au programme */
const ranger = (hist) => { const p = PRG().PROGRAMME; return p.ranger ? p.ranger(hist) : hist; };
/* ---------- Suivi de charge : charge effective, 1RM estimé (Epley), volume et records ---------- */
const aAnalytique = (e, u) => !!e && !!e.c && !sansKg(e.c) && (u || uniteSimple(e)) === 'reps';
const estPondere = (e, q) => !!q && aAnalytique(e, uSerie(e, q)) && q.reps > 0;
function chargeEff(c, kg, g){
  if (!c || sansKg(c)) return 0;
  const k = Math.max(0, kg || 0);
  if (c === 'disques_cote') return k > 0 ? r2(k * 2) : 0;
  if (c === 'lest') return r2(corps(g || REGLAGES) + k);
  if (c === 'aide') return Math.max(0, r2(corps(g || REGLAGES) - k));
  return k > 0 ? r2(k) : 0;
}
function e1rm(load, reps){
  if (!(load > 0) || !(reps > 0)) return 0;
  if (reps === 1) return r2(load);
  return r2(load * (1 + Math.min(reps, 30) / 30));
}
function e1rmSerie(e, q, g){
  if (!estPondere(e, q)) return 0;
  return e1rm(chargeEff(e.c, q.kg, g), q.reps);
}
function volumeSerie(e, q, g){
  if (!estPondere(e, q)) return 0;
  return r2(chargeEff(e.c, q.kg, g) * q.reps);
}
function volumeExo(e, sets, g){
  if (!e || !e.c || sansKg(e.c) || !Array.isArray(sets)) return 0;
  let tot = 0;
  for (const q of sets) {
    if (!q || uSerie(e, q) !== 'reps') continue;
    if (q.reps > 0) tot += chargeEff(e.c, q.kg, g) * q.reps;
    if (Array.isArray(q.d)) for (const d of q.d) if (d && d.reps > 0) tot += chargeEff(e.c, d.kg, g) * d.reps;
  }
  return r2(tot);
}
function tonnageSeance(h, X, g){
  if (!h || !Array.isArray(h.ex)) return 0;
  let tot = 0;
  for (const ex of h.ex) tot += volumeExo(X[ex.id], ex.s, g);
  return r2(tot);
}
/* meilleurs chiffres sur les séances strictement antérieures à avantT (toutes si avantT est absent) */
function recordsAvant(id, hist, e, g, avantT){
  const r = { n: 0, kg: 0, e1rm: 0, vol: 0 };
  if (!e || !e.c || sansKg(e.c) || !Array.isArray(hist)) return r;
  for (const h of hist) {
    if (avantT != null && !(h.t < avantT)) continue;
    const ex = h.ex && h.ex.find((x) => x.id === id);
    if (!ex || !Array.isArray(ex.s)) continue;
    let vu = false;
    for (const q of ex.s) {
      if (!estPondere(e, q)) continue;
      for (const s of [q, ...(q.d || [])]) {
        if (!s || !(s.reps > 0)) continue;
        const load = chargeEff(e.c, s.kg, g);
        if (!(load > 0)) continue;
        vu = true;
        if (load > r.kg) r.kg = load;
        const e1 = e1rm(load, s.reps); if (e1 > r.e1rm) r.e1rm = e1;
        const vol = r2(load * s.reps); if (vol > r.vol) r.vol = vol;
      }
    }
    if (vu) r.n++;
  }
  return r;
}
function prsSerie(id, q, hist, e, g, avantT){
  if (!estPondere(e, q)) return [];
  const av = recordsAvant(id, hist, e, g, avantT);
  if (!av.n) return [];
  let kg = false, e1 = false, vol = false;
  for (const s of [q, ...(q.d || [])]) {
    if (!s || !(s.reps > 0)) continue;
    const load = chargeEff(e.c, s.kg, g);
    if (!(load > 0)) continue;
    if (load > av.kg) kg = true;
    if (e1rm(load, s.reps) > av.e1rm) e1 = true;
    if (r2(load * s.reps) > av.vol) vol = true;
  }
  return [kg && 'kg', e1 && 'e1rm', vol && 'vol'].filter(Boolean);
}
function prsExo(id, sets, hist, e, g, avantT){
  if (!e || !e.c || sansKg(e.c) || !Array.isArray(sets)) return [];
  const av = recordsAvant(id, hist, e, g, avantT);
  if (!av.n) return [];
  let kg = false, e1 = false, vol = false;
  for (const q of sets) {
    if (!estPondere(e, q)) continue;
    for (const s of [q, ...(q.d || [])]) {
      if (!s || !(s.reps > 0)) continue;
      const load = chargeEff(e.c, s.kg, g);
      if (!(load > 0)) continue;
      if (load > av.kg) kg = true;
      if (e1rm(load, s.reps) > av.e1rm) e1 = true;
      if (r2(load * s.reps) > av.vol) vol = true;
    }
  }
  return [kg && 'kg', e1 && 'e1rm', vol && 'vol'].filter(Boolean);
}
function prsSeance(h, hist, X, g){
  if (!h || !Array.isArray(h.ex)) return { total: 0, parExo: [] };
  const avant = Array.isArray(hist) ? hist.filter((x) => x !== h && x.t < h.t) : [];
  const parExo = h.ex.map((ex) => prsExo(ex.id, ex.s, avant, X[ex.id], g));
  return { total: parExo.reduce((a, l) => a + l.length, 0), parExo };
}
function recordsExo(id, hist, e, g){
  if (!e || !e.c || sansKg(e.c) || !Array.isArray(hist)) return null;
  let kg = null, e1 = null, vol = null;
  for (const h of hist) {
    const ex = h.ex && h.ex.find((x) => x.id === id);
    if (!ex || !Array.isArray(ex.s)) continue;
    for (const q of ex.s) {
      if (!estPondere(e, q)) continue;
      for (const s of [q, ...(q.d || [])]) {
        if (!s || !(s.reps > 0)) continue;
        const load = chargeEff(e.c, s.kg, g);
        if (!(load > 0)) continue;
        if (!kg || load > kg.v) kg = { v: load, brut: s.kg, t: h.t };
        const m1 = e1rm(load, s.reps); if (!e1 || m1 > e1.v) e1 = { v: m1, t: h.t };
        const mv = r2(load * s.reps); if (!vol || mv > vol.v) vol = { v: mv, t: h.t };
      }
    }
  }
  return kg ? { kg, e1rm: e1, vol } : null;
}
function filtrerPeriode(pts, periode, now = Date.now()){
  if (!Array.isArray(pts)) return [];
  if (periode === '10') return pts.slice(-10);
  if (periode === '3m') return pts.filter((p) => p.t >= now - 90 * 864e5);
  if (periode === '1y') return pts.filter((p) => p.t >= now - 365 * 864e5);
  return pts;
}
function EXR(){ return typeof EX !== 'undefined' ? EX : require('./data.js').EX; }
const PGS = () => typeof lireProgrammes !== 'undefined' ? { lireProgrammes, propre } : require('./programmes.js');
function PRG(){ return typeof SEANCES !== 'undefined' ? { SEANCES, PROGRAMME } : require('./programmes.js'); }
if (typeof module !== 'undefined') module.exports = { sansKg, uniteSimple, uSerie, vueSerie, monte, allureFaite, enKm, dureeTxt, distTxt, valTxt, niveauTxt, pasValeur, lireDuree, migrer, migrerSeance, REGLAGES, lireKg, fmtKg, disques, corps, monter, plage, seuil, memeObjectif, montees, classeOk, conseil, depart, baisse, suspect, ordre, suivante, lireSauvegarde, parMuscle, apresSeance, ranger, direEcarts, aAnalytique, estPondere, chargeEff, e1rm, e1rmSerie, volumeSerie, volumeExo, tonnageSeance, recordsAvant, prsSerie, prsExo, prsSeance, recordsExo, filtrerPeriode };
