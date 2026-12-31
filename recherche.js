'use strict';
/* ---------- Recherche d'exercices, commune aux trois apps ----------
   const R = chercheur(fiches), fiches : [{ id, n nom affiché, en nom anglais, m muscles et matériel tels qu'affichés, r autres mots }]
   R(texte, { garde, plus }) rend { ids, proche } : identifiants du plus au moins pertinent ; proche si rien ne correspond à tous les mots (« Est-ce que tu cherchais… »).
     garde(id) : filtre de l'écran ; plus(id) : points en plus, par exemple 3 pour un exercice déjà pratiqué.
   Accents, majuscules, pluriels, ordre des mots, mots collés ou séparés et fautes de frappe ne comptent pas. Les mots-clés viennent de mots-cles.js. */
const { chercheur, plier } = (() => {
  const plier = (t) =>
    String(t || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/œ/g, 'oe')
      .replace(/ł/g, 'l')
      .replace(/[^a-z0-9]+/g, ' ')
      .trim();
  const OUTILS = new Set(
    'a au aux la le les l de du des d un une avec en sur et ou pour dans the with on of to and z ze na w do i'.split(
      ' '
    )
  );
  const racine = (m) => (m.length > 3 ? m.replace(/[sx]$/, '') : m);
  const decouper = (t) => {
    const l = plier(t).split(' ').filter(Boolean),
      u = l.filter((m) => !OUTILS.has(m));
    return (u.length ? u : l).map(racine);
  };
  /* mots gardés avec leurs accents : « épaulé » n'est pas « épaule » */
  const accents = (t) =>
    String(t || '')
      .toLowerCase()
      .normalize('NFC')
      .split(/[^\p{L}\p{N}]+/u)
      .filter(Boolean)
      .map(racine);
  /* mots de position dans un nom (« à un bras », « dos au mur ») : la zone du corps passe devant */
  const PARTIES = new Set([
    'dos',
    'jambe',
    'bras',
    'main',
    'pied',
    'genou',
    'corp'
  ]);
  /* grands mouvements de base : leur nom seul (« soulevé de terre », « squat », « rowing ») les donne en premier, quels que soient leur nom affiché et la langue */
  const BASES = new Set([
    'squat',
    'deadlift',
    'couche',
    'incline',
    'ohp',
    'tractions',
    'rowing_barre',
    'rdlbarre',
    'squat_avant',
    'dips',
    'hip_thrust',
    'curl_barre',
    'pompe',
    'planche',
    'presse',
    'tract_lat',
    'laterales',
    'fentes'
  ]);
  /* nombre de fautes entre deux mots, deux lettres inversées comptant pour une ; s'arrête au-delà de max */
  function fautes(a, b, max) {
    if (Math.abs(a.length - b.length) > max) return max + 1;
    let pp = [],
      p = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      const c = [i];
      let min = i;
      for (let j = 1; j <= b.length; j++) {
        c[j] = Math.min(
          p[j] + 1,
          c[j - 1] + 1,
          p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)
        );
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1])
          c[j] = Math.min(c[j], pp[j - 2] + 1);
        if (c[j] < min) min = c[j];
      }
      if (min > max) return max + 1;
      pp = p;
      p = c;
    }
    return p[b.length];
  }
  function chercheur(fiches, mots = MOTS_CLES, cles = CLES_EXOS) {
    const vocab = new Set(),
      entier = (t) => plier(t).split(' ').map(racine),
      decoupes = mots.map((t) => [decouper(t), entier(t)]);
    const index = fiches.map((f) => {
      const [noms, classe, reste] = (cles[f.id] || '3').split('/'),
        [v, ...a] = noms.split(' '),
        num = (l) => l.map((x) => parseInt(x, 36)),
        suite = (l, p) =>
          num(l ? l.split(' ') : []).map((i) => [
            ...decoupes[i],
            p,
            mots[i],
            'classe'
          ]),
        dit = (t, p, sorte) => [decouper(t), entier(t), p, t, sorte];
      const ex = [
        dit(f.n, 10, 'nom'),
        ...num(a).map((i) => [...decoupes[i], 8, mots[i], 'autre']),
        ...(f.en ? [dit(f.en, 7, 'autre')] : []),
        ...suite(classe, 6),
        ...suite(reste, 4),
        ...[].concat(f.m || [], f.r || []).map((t) => dit(t, 4, 'app'))
      ];
      const poids = new Map(),
        poser = (m, p) => {
          if ((poids.get(m) || 0) < p) poids.set(m, p);
          vocab.add(m);
        };
      for (const [l, u, p, , sorte] of ex) {
        u.forEach((m) => {
          poser(m, sorte === 'nom' && PARTIES.has(m) ? 5 : p);
        });
        l.forEach((m, i) => {
          if (l[i + 1] && !(m + l[i + 1]).match(/\d/))
            poser(m + l[i + 1], p * 0.9);
        });
      }
      /* un nom court se compare avec tous ses mots, « l-sit » n'est pas « sit » */
      const seul = (m) => ex.some(([l]) => l.length === 1 && l[0] === m);
      return {
        id: f.id,
        v: +v,
        tirage: seul('tirage'),
        rowing: seul('rowing') && !seul('tirage'),
        poids,
        taille: ex[0][0].length,
        brut: new Set(accents(f.n)),
        ex: ex.map(([l, u, p, t, sorte]) => {
          const k = u.length < 3 ? u : l;
          return {
            s: k.join(' '),
            colle: k.join(''),
            l: [...l, ...l.slice(1).map((m, i) => l[i] + m)],
            p,
            t,
            sorte
          };
        })
      };
    });
    const connus = [...vocab];
    /* mots de l'index auxquels répond un mot tapé, avec la qualité de la réponse */
    const memoire = new Map();
    const reponses = (m, flou, fini) => {
      const k = m + (flou ? '~' : '') + (fini ? '.' : '');
      if (memoire.has(k)) return memoire.get(k);
      if (memoire.size > 300) memoire.clear();
      const r = new Map();
      let sur = false;
      memoire.set(k, r);
      for (const w of connus) {
        if (w === m) {
          r.set(w, 1);
          sur = true;
        } else if (w.startsWith(m) && (m.length > 1 || !fini)) {
          r.set(w, 0.6 + (0.2 * m.length) / w.length);
          sur = true;
        } else if (m.length > 4 && w.includes(m))
          r.set(w, (0.5 * m.length) / w.length);
      }
      if ((!sur || flou) && m.length > 3) {
        let max = m.length > 6 ? 2 : 1;
        const t = [];
        for (const w of connus) {
          if (w.length < 3) continue;
          let d = fautes(m, w, max);
          if (d > max && m.length > 4 && w.length > m.length)
            d = fautes(m, w.slice(0, m.length), max);
          if (d <= max) t.push([w, d]);
          if (d < max && d > 0 && !flou) max = d;
        }
        for (const [w, d] of t)
          if (d <= max && !r.has(w)) r.set(w, 0.55 - 0.1 * d);
      }
      return r;
    };
    const noter = (q, entierQ, rep, plus, min, precis) => {
      const s = q.join(' '),
        colle = q.join(''),
        l = [];
      for (const x of index) {
        let t = 0,
          n = 0;
        const forts = [];
        rep.forEach((r) => {
          let b = 0;
          for (const [w, k] of r) {
            const p = x.poids.get(w);
            if (p && p * k > b) b = p * k;
          }
          if (b) n++;
          t += b;
          forts.push(b);
        });
        if (n < min) continue;
        let bonus = 0;
        let zone = 0,
          sien = false,
          exact = false;
        for (const e of x.ex) {
          const juste = e.s === s || e.s === entierQ || e.colle === colle,
            b = juste
              ? 1.6
              : e.s.startsWith(s) || e.colle.startsWith(colle)
                ? 0.8
                : (' ' + e.s).includes(' ' + s)
                  ? 0.5
                  : 0;
          if (b * e.p > bonus) bonus = b * e.p;
          if (juste && e.sorte === 'classe' && e.p > zone) zone = e.p;
          if (juste && (e.sorte === 'nom' || e.sorte === 'autre')) {
            sien = true;
            const a = accents(e.t);
            if (precis.some((m) => a.includes(m))) exact = true;
          }
        }
        /* mots tapés présents dans le nom affiché */
        const dans = (m) => rep.filter((r) => m.some((w) => r.has(w))).length,
          vu = dans(x.ex[0].l);
        l.push({
          id: x.id,
          x,
          note:
            (zone
              ? zone * 3.5 +
                (vu === q.length && !q.some((m) => PARTIES.has(m)) ? 2 : 0)
              : min < q.length
                ? t
                : t / q.length + bonus) +
            (exact || precis.some((m) => x.brut.has(m)) ? 8 : 0) +
            (sien && BASES.has(x.id) ? 10 : 0) +
            (4 - x.v) * 1.5 -
            0.15 * x.taille +
            (plus ? plus(x.id) || 0 : 0)
        });
      }
      /* « tirage dos », « tirage machine » : les rowings passent après les tirages ; « tirage haltère », qu'aucun tirage ne fait, garde les rowings devant */
      if (
        q.some((m) => m.length > 3 && 'tirage'.startsWith(m)) &&
        l.some((e) => e.x.tirage)
      )
        for (const e of l) if (e.x.rowing) e.note -= 16;
      return l;
    };
    return (texte, { garde, plus } = {}) => {
      const q = decouper(texte);
      if (!q.length) return { ids: [], proche: false };
      const precis = accents(texte).filter(
        (m) => m !== plier(m) && !OUTILS.has(plier(m))
      );
      const essai = (flou, moins) => {
        const tous = new Map(),
          formes = [q];
        for (let i = 0; i + 1 < q.length; i++)
          if (vocab.has(racine(q[i] + q[i + 1])))
            formes.push([
              ...q.slice(0, i),
              racine(q[i] + q[i + 1]),
              ...q.slice(i + 2)
            ]);
        for (const f of formes)
          for (const x of noter(
            f,
            f === q ? entier(texte).join(' ') : '',
            f.map((m, i) => reponses(m, flou, i < f.length - 1)),
            plus,
            moins ? (f.length < 3 ? 1 : Math.ceil(f.length * 0.6)) : f.length,
            precis
          ))
            if (
              (!garde || garde(x.id)) &&
              (!tous.has(x.id) || tous.get(x.id).note < x.note)
            )
              tous.set(x.id, x);
        return [...tous.values()].sort((a, b) => b.note - a.note);
      };
      let l = essai(false, 0),
        proche = false;
      if (!l.length) l = essai(true, 0);
      if (!l.length && q.length > 1) {
        l = essai(true, 1);
        l = l.filter((x) => x.note > l[0].note * 0.7).slice(0, 20);
        proche = l.length > 0;
      }
      return { ids: l.map((x) => x.id), proche };
    };
  }
  return { chercheur, plier };
})();
if (typeof module !== 'undefined') module.exports = { chercheur, plier };
