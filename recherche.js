'use strict';
/* ---------- Recherche d'exercices, commune aux trois apps ----------
   const R = chercheur(fiches), fiches : [{ id, n nom affiché, en nom anglais, m muscles et matériel tels qu'affichés, r autres mots }]
   R(texte, { garde, plus }) rend { ids, proche } : identifiants du plus au moins pertinent ; proche si rien ne correspond à tous les mots (« Est-ce que tu cherchais… »).
     garde(id) : filtre de l'écran ; plus(id) : points en plus, par exemple 3 pour un exercice déjà pratiqué.
   Accents, majuscules, pluriels, ordre des mots, mots collés ou séparés et fautes de frappe ne comptent pas. Les mots-clés viennent de mots-cles.js. */
const { chercheur, plier } = (() => {
const plier = (t) => String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/œ/g, 'oe').replace(/ł/g, 'l').replace(/[^a-z0-9]+/g, ' ').trim();
const OUTILS = new Set('a au aux la le les l de du des d un une avec en sur et ou pour dans the with on of to and z ze na w do i'.split(' '));
const racine = (m) => m.length > 3 ? m.replace(/[sx]$/, '') : m;
const decouper = (t) => { const l = plier(t).split(' ').filter(Boolean), u = l.filter((m) => !OUTILS.has(m)); return (u.length ? u : l).map(racine); };
/* mots gardés avec leurs accents : « épaulé » n'est pas « épaule » */
const accents = (t) => String(t || '').toLowerCase().normalize('NFC').split(/[^\p{L}\p{N}]+/u).filter(Boolean).map(racine);
/* mots de position dans un nom (« à un bras », « dos au mur ») : la zone du corps passe devant */
const PARTIES = new Set(['dos', 'jambe', 'bras', 'main', 'pied', 'genou', 'corp']);
/* grands mouvements de base : leur nom seul (« soulevé de terre », « squat », « rowing ») les donne en premier, quels que soient leur nom affiché et la langue */
const BASES = new Set(['squat', 'deadlift', 'couche', 'incline', 'ohp', 'tractions', 'rowing_barre', 'rdlbarre', 'squat_avant', 'dips', 'hip_thrust', 'curl_barre', 'pompe', 'planche', 'presse', 'tract_lat', 'laterales', 'fentes']);
/* nombre de fautes entre deux mots, deux lettres inversées comptant pour une ; s'arrête au-delà de max */
let dCap = 64, dPP = new Uint16Array(dCap), dP = new Uint16Array(dCap), dC = new Uint16Array(dCap);
function fautes(a, b, max) {
  const la = a.length, lb = b.length;
  if (Math.abs(la - lb) > max) return max + 1;
  if (lb >= dCap) { dCap = Math.max(dCap * 2, lb + 1); dPP = new Uint16Array(dCap); dP = new Uint16Array(dCap); dC = new Uint16Array(dCap); }
  let pp = dPP, p = dP, c = dC;
  for (let j = 0; j <= lb; j++) p[j] = j;
  for (let i = 1; i <= la; i++) {
    c[0] = i; let min = i;
    const ai = a.charCodeAt(i - 1), ai2 = i > 1 ? a.charCodeAt(i - 2) : -1;
    for (let j = 1; j <= lb; j++) {
      const bj = b.charCodeAt(j - 1);
      let v = p[j] + 1;
      const ins = c[j - 1] + 1; if (ins < v) v = ins;
      const sub = p[j - 1] + (ai === bj ? 0 : 1); if (sub < v) v = sub;
      if (i > 1 && j > 1 && ai === b.charCodeAt(j - 2) && ai2 === bj) { const tr = pp[j - 2] + 1; if (tr < v) v = tr; }
      c[j] = v; if (v < min) min = v;
    }
    if (min > max) return max + 1;
    const tmp = pp; pp = p; p = c; c = tmp;
  }
  return p[lb];
}
const masque = (w) => { let m = 0; for (let i = 0; i < w.length; i++) m |= 1 << (w.charCodeAt(i) & 31); return m; };
function chercheur(fiches, mots = MOTS_CLES, cles = CLES_EXOS) {
  const vocab = new Set(), postings = new Map(), entier = (t) => plier(t).split(' ').map(racine);
  const preparer = (t) => {
    const p = plier(t), parts = p.split(' '), u = parts.map(racine);
    const l0 = p ? parts : [], filt = l0.filter((m) => !OUTILS.has(m)), l = (filt.length ? filt : l0).map(racine);
    const k = u.length < 3 ? u : l, s = k.join(' '), bigrams = [];
    for (let i = 0; i + 1 < l.length; i++) { const b = l[i] + l[i + 1]; if (!/\d/.test(b)) bigrams.push(b); }
    return { l, u, s, ss: ' ' + s, colle: k.join(''), bigrams, t };
  };
  const decoupes = mots.map(preparer);
  const index = fiches.map((f, idx) => {
    const [noms, classe, reste] = (cles[f.id] || '3').split('/'), [v, ...a] = noms.split(' '), num = (l) => l.map((x) => parseInt(x, 36));
    const nom = preparer(f.n);
    const ex = [{ d: nom, p: 10, sorte: 'nom' }];
    for (const i of num(a)) ex.push({ d: decoupes[i], p: 8, sorte: 'autre' });
    if (f.en) ex.push({ d: preparer(f.en), p: 7, sorte: 'autre' });
    if (classe) for (const i of num(classe.split(' '))) ex.push({ d: decoupes[i], p: 6, sorte: 'classe' });
    if (reste) for (const i of num(reste.split(' '))) ex.push({ d: decoupes[i], p: 4, sorte: 'classe' });
    for (const t of [].concat(f.m || [], f.r || [])) ex.push({ d: preparer(t), p: 4, sorte: 'app' });
    const poids = new Map(), poser = (m, p) => { if ((poids.get(m) || 0) < p) poids.set(m, p); };
    let estTirage = false, estRowing = false;
    for (const e of ex) {
      const { l, u, bigrams } = e.d, p = e.p, estNom = e.sorte === 'nom';
      if (l.length === 1) { if (l[0] === 'tirage') estTirage = true; else if (l[0] === 'rowing') estRowing = true; }
      for (let i = 0; i < u.length; i++) { const m = u[i]; poser(m, estNom && PARTIES.has(m) ? 5 : p); }
      const pb = p * 0.9;
      for (let i = 0; i < bigrams.length; i++) poser(bigrams[i], pb);
    }
    for (const [m, p] of poids) {
      vocab.add(m);
      let list = postings.get(m);
      if (!list) postings.set(m, list = []);
      list.push(idx, p);
    }
    const nomMots = [...nom.l];
    for (let i = 1; i < nom.l.length; i++) nomMots.push(nom.l[i - 1] + nom.l[i]);
    return { id: f.id, idx, v: +v, tirage: estTirage, rowing: estRowing && !estTirage, taille: nom.l.length, nomMots, brut: new Set(accents(f.n)), ex };
  });
  const connus = [...vocab].sort();
  let maxLen = 0;
  for (let i = 0; i < connus.length; i++) if (connus[i].length > maxLen) maxLen = connus[i].length;
  const byLenW = new Array(maxLen + 1), byLenM = new Array(maxLen + 1);
  for (let i = 0; i < connus.length; i++) {
    const w = connus[i], len = w.length;
    if (!byLenW[len]) { byLenW[len] = []; byLenM[len] = []; }
    byLenW[len].push(w);
    byLenM[len].push(masque(w));
  }
  const N = index.length;
  const totals = new Float64Array(N), counts = new Uint16Array(N), best = new Float64Array(N);
  const seenToken = new Uint32Array(N), seenCall = new Uint32Array(N);
  const touched = new Int32Array(N), tokenTouched = new Int32Array(N);
  let callGen = 0, tokGen = 0;
  /* mots de l'index auxquels répond un mot tapé, avec la qualité de la réponse */
  const memoire = new Map();
  const reponses = (m, flou, fini) => {
    const k = m + (flou ? '~' : '') + (fini ? '.' : ''); if (memoire.has(k)) return memoire.get(k); if (memoire.size > 300) memoire.clear();
    const r = new Map(); let sur = false; memoire.set(k, r);
    const ml = m.length;
    if (vocab.has(m)) { r.set(m, 1); sur = true; }
    if (ml > 1 || !fini) {
      let lo = 0, hi = connus.length;
      while (lo < hi) { const mid = (lo + hi) >> 1; if (connus[mid] < m) lo = mid + 1; else hi = mid; }
      for (let i = lo; i < connus.length; i++) {
        const w = connus[i];
        if (!w.startsWith(m)) break;
        if (w !== m) { r.set(w, 0.6 + 0.2 * ml / w.length); sur = true; }
      }
    }
    const maskM = ml > 3 ? masque(m) : 0;
    if (ml > 4) {
      for (let len = ml + 1; len <= maxLen; len++) {
        const ws = byLenW[len]; if (!ws) continue;
        const ms = byLenM[len];
        for (let i = 0; i < ws.length; i++) {
          if ((maskM & ~ms[i]) !== 0) continue;
          const w = ws[i];
          if (!r.has(w) && w.includes(m)) r.set(w, 0.5 * ml / len);
        }
      }
    }
    if ((!sur || flou) && ml > 3) {
      let max = ml > 6 ? 2 : 1; const t = [];
      const lenHi = ml > 4 ? maxLen : Math.min(maxLen, ml + max);
      for (let len = Math.max(3, ml - max); len <= lenHi; len++) {
        const ws = byLenW[len]; if (!ws) continue;
        const ms = byLenM[len];
        const checkFull = Math.abs(ml - len) <= max, checkPref = ml > 4 && len > ml;
        for (let i = 0; i < ws.length; i++) {
          let diff = maskM & ~ms[i];
          if (diff) {
            diff &= diff - 1;
            if (diff && (max === 1 || (diff & (diff - 1)))) continue;
          }
          const w = ws[i];
          let d = checkFull ? fautes(m, w, max) : max + 1;
          if (d > max && checkPref) d = fautes(m, w.slice(0, ml), max);
          if (d <= max) {
            t.push([w, d]);
            if (d < max && d > 0 && !flou) max = d;
          }
        }
      }
      for (const [w, d] of t) if (d <= max && !r.has(w)) r.set(w, 0.55 - 0.1 * d);
    }
    return r;
  };
  const noter = (q, entierQ, rep, plus, min, precis) => {
    const s = q.join(' '), colle = q.join(''), spaceS = ' ' + s, hasPrecis = precis.length > 0, qHasParties = q.some((m) => PARTIES.has(m)), l = [];
    if (++callGen === 0xffffffff) { seenCall.fill(0); callGen = 1; }
    let touchedLen = 0;
    for (let ri = 0; ri < rep.length; ri++) {
      const r = rep[ri]; if (!r.size) continue;
      if (++tokGen === 0xffffffff) { seenToken.fill(0); tokGen = 1; }
      let tokLen = 0;
      for (const [w, k] of r) {
        const post = postings.get(w); if (!post) continue;
        for (let i = 0; i < post.length; i += 2) {
          const idx = post[i], score = post[i + 1] * k;
          if (seenToken[idx] !== tokGen) { seenToken[idx] = tokGen; best[idx] = score; tokenTouched[tokLen++] = idx; }
          else if (score > best[idx]) best[idx] = score;
        }
      }
      for (let i = 0; i < tokLen; i++) {
        const idx = tokenTouched[i];
        if (seenCall[idx] !== callGen) { seenCall[idx] = callGen; totals[idx] = best[idx]; counts[idx] = 1; touched[touchedLen++] = idx; }
        else { totals[idx] += best[idx]; counts[idx]++; }
      }
    }
    for (let ti = 0; ti < touchedLen; ti++) {
      const idx = touched[ti];
      if (counts[idx] < min) continue;
      const x = index[idx], t = totals[idx];
      let bonus = 0, zone = 0, sien = false, exact = false;
      for (let ei = 0; ei < x.ex.length; ei++) {
        const e = x.ex[ei], d = e.d;
        const juste = d.s === s || d.s === entierQ || d.colle === colle;
        const b = juste ? 1.6 : d.s.startsWith(s) || d.colle.startsWith(colle) ? 0.8 : d.ss.includes(spaceS) ? 0.5 : 0;
        if (b * e.p > bonus) bonus = b * e.p;
        if (juste && e.sorte === 'classe' && e.p > zone) zone = e.p;
        if (juste && (e.sorte === 'nom' || e.sorte === 'autre')) {
          sien = true;
          if (hasPrecis && !exact) { const a = accents(d.t); if (precis.some((m) => a.includes(m))) exact = true; }
        }
      }
      /* mots tapés présents dans le nom affiché */
      let vu = 0;
      if (zone && !qHasParties) {
        const nm = x.nomMots;
        for (let ri = 0; ri < rep.length; ri++) { const r = rep[ri]; for (let ni = 0; ni < nm.length; ni++) if (r.has(nm[ni])) { vu++; break; } }
      }
      l.push({ id: x.id, x, note: (zone ? zone * 3.5 + (vu === q.length && !qHasParties ? 2 : 0) : min < q.length ? t : t / q.length + bonus) + (exact || (hasPrecis && precis.some((m) => x.brut.has(m))) ? 8 : 0) + (sien && BASES.has(x.id) ? 10 : 0) + (4 - x.v) * 1.5 - 0.15 * x.taille + (plus ? plus(x.id) || 0 : 0) });
    }
    if (l.length > 1) l.sort((a, b) => a.x.idx - b.x.idx);
    /* « tirage dos », « tirage machine » : les rowings passent après les tirages ; « tirage haltère », qu'aucun tirage ne fait, garde les rowings devant */
    if (q.some((m) => m.length > 3 && 'tirage'.startsWith(m)) && l.some((e) => e.x.tirage)) for (const e of l) if (e.x.rowing) e.note -= 16;
    return l;
  };
  return (texte, { garde, plus } = {}) => {
    const q = decouper(texte); if (!q.length) return { ids: [], proche: false };
    const precis = accents(texte).filter((m) => m !== plier(m) && !OUTILS.has(plier(m)));
    const essai = (flou, moins) => {
      const tous = new Map(), formes = [q];
      for (let i = 0; i + 1 < q.length; i++) if (vocab.has(racine(q[i] + q[i + 1]))) formes.push([...q.slice(0, i), racine(q[i] + q[i + 1]), ...q.slice(i + 2)]);
      for (const f of formes) for (const x of noter(f, f === q ? entier(texte).join(' ') : '', f.map((m, i) => reponses(m, flou, i < f.length - 1)), plus, moins ? f.length < 3 ? 1 : Math.ceil(f.length * 0.6) : f.length, precis)) if ((!garde || garde(x.id)) && (!tous.has(x.id) || tous.get(x.id).note < x.note)) tous.set(x.id, x);
      return [...tous.values()].sort((a, b) => b.note - a.note);
    };
    let l = essai(false, 0), proche = false;
    if (!l.length) l = essai(true, 0);
    if (!l.length && q.length > 1) { l = essai(true, 1); l = l.filter((x) => x.note > l[0].note * 0.7).slice(0, 20); proche = l.length > 0; }
    return { ids: l.map((x) => x.id), proche };
  };
}
return { chercheur, plier };
})();
if (typeof module !== 'undefined') module.exports = { chercheur, plier };
