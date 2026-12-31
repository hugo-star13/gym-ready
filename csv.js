'use strict';
/* ---------- Export CSV (format Strong) et import CSV (Strong / Hevy) ----------
   Aucune dépendance externe : analyseur RFC 4180, détection de format, conversion impérial -> métrique,
   protection contre l'injection de formules tableur et écran d'aperçu guidé. */
const ENTETES_STRONG = ['Date', 'Workout Name', 'Duration', 'Exercise Name', 'Set Order', 'Weight', 'Reps', 'Distance', 'Seconds', 'Notes', 'Workout Notes', 'RPE'];
const LBS_EN_KG = 0.45359237, MILES_EN_M = 1609.344;
const MOIS_EN = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11 };

/* protège contre l'injection de formules (=, +, -, @, tab, CR) et applique le guillemettage RFC 4180 */
function celluleCsv(v, texte = false) {
  let s = v == null ? '' : String(v);
  if (texte && (/^[\t\r ]*[=+\-@]/.test(s) || /^[\t\r]/.test(s))) s = "'" + s;
  return /[",\r\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}
function dateCsv(t) {
  const d = new Date(t), p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`;
}
function dureeCsv(s) {
  if (!(s > 0)) return '';
  const r = Math.round(s), h = Math.floor(r / 3600), m = Math.floor((r % 3600) / 60), sec = r % 60;
  if (h) return m ? `${h}h ${m}m` : `${h}h`;
  return m ? `${m}m` : `${sec}s`;
}
function exporterCsv(hist, X = EX, nomFn) {
  const lignes = [ENTETES_STRONG.map((h) => celluleCsv(h, false)).join(',')];
  const ligne = (cols) => lignes.push(cols.map(([v, txt]) => celluleCsv(v, txt)).join(','));
  for (const h of hist || []) {
    if (!h || !Array.isArray(h.ex)) continue;
    const dt = dateCsv(h.t), wn = nomFn ? nomFn(h) : (h.n || L`Séance importée`), dur = dureeCsv(h.dur);
    for (const e of h.ex) {
      if (!e || !Array.isArray(e.s)) continue;
      const x = X[e.id] || {}, exNom = x.n || e.id, avecKg = !!x.c && !sansKg(x.c);
      e.s.forEach((q, idx) => {
        const u = uSerie(x, q);
        const kg = avecKg && q.kg != null ? r2(q.kg) : '';
        const reps = u === 'reps' ? q.reps : '';
        const dist = u === 'm' ? q.reps : q.m > 0 ? q.m : '';
        const sec = u === 's' ? q.reps : q.sec > 0 ? q.sec : '';
        const notes = u === 'cal' ? q.reps + ' kcal' : '';
        const rpe = q.int != null ? q.int : '';
        ligne([[dt, false], [wn, true], [dur, false], [exNom, true], [idx + 1, false], [kg, false], [reps, false], [dist, false], [sec, false], [notes, true], ['', true], [rpe, false]]);
        if (Array.isArray(q.d)) for (const ds of q.d) {
          const dkg = avecKg && ds.kg != null ? r2(ds.kg) : '';
          ligne([[dt, false], [wn, true], [dur, false], [exNom, true], ['D', false], [dkg, false], [ds.reps, false], ['', false], ['', false], ['', true], ['', true], ['', false]]);
        }
      });
    }
  }
  return lignes.join('\n');
}

/* ---------- Analyseur RFC 4180 ---------- */
function detecterDelim(txt) {
  let guil = false, vir = 0, pv = 0;
  for (let i = 0; i < txt.length; i++) {
    const c = txt[i];
    if (c === '"') { if (guil && txt[i + 1] === '"') i++; else guil = !guil; }
    else if (!guil && (c === '\n' || c === '\r')) break;
    else if (!guil && c === ',') vir++;
    else if (!guil && c === ';') pv++;
  }
  return pv > vir ? ';' : ',';
}
function lireCsv(txt) {
  const s = String(txt || '').replace(/^\ufeff/, '');
  if (!s.trim()) return { delim: ',', rows: [] };
  const delim = detecterDelim(s), rows = [];
  let row = [], cell = '', guil = false;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (guil) {
      if (c === '"') { if (s[i + 1] === '"') { cell += '"'; i++; } else guil = false; }
      else cell += c;
    } else if (c === '"' && !cell.length) {
      guil = true;
    } else if (c === delim) {
      row.push(cell); cell = '';
    } else if (c === '\r' || c === '\n') {
      if (c === '\r' && s[i + 1] === '\n') i++;
      row.push(cell); cell = '';
      if (row.some((x) => x.trim() !== '')) rows.push(row);
      row = [];
    } else {
      cell += c;
    }
  }
  row.push(cell);
  if (row.some((x) => x.trim() !== '')) rows.push(row);
  return { delim, rows };
}

/* ---------- Détection Strong / Hevy et lecture des champs ---------- */
function detecterCsv(entetes) {
  if (!Array.isArray(entetes) || entetes.length < 3) return null;
  const norm = entetes.map((h) => String(h || '').trim().toLowerCase().replace(/\s+/g, ' '));
  const idx = (re) => norm.findIndex((h) => re.test(h));
  const hevyStart = idx(/^start_time$/), hevyEx = idx(/^exercise_title$/);
  if (hevyStart >= 0 && hevyEx >= 0) {
    const wKg = idx(/^weight_kg$/), wLbs = idx(/^weight_lbs$/);
    const dKm = idx(/^distance_km$/), dMi = idx(/^distance_miles$/);
    return {
      format: 'hevy', date: hevyStart, endDate: idx(/^end_time$/), workout: idx(/^title$/), duration: -1,
      exercise: hevyEx, setOrder: idx(/^set_index$/), setType: idx(/^set_type$/),
      weight: wKg >= 0 ? wKg : wLbs, weightUnit: wKg >= 0 ? 'kg' : wLbs >= 0 ? 'lbs' : 'kg',
      reps: idx(/^reps$/),
      distance: dKm >= 0 ? dKm : dMi, distUnit: dKm >= 0 ? 'km' : dMi >= 0 ? 'miles' : 'm',
      seconds: idx(/^duration_seconds$/), rpe: idx(/^rpe$/)
    };
  }
  const stDate = idx(/^date$/), stEx = idx(/^exercise name$/);
  if (stDate >= 0 && stEx >= 0) {
    const wCol = idx(/^weight(?:\s*\([^)]*\))?$/);
    const dCol = idx(/^distance(?:\s*\([^)]*\))?$/);
    const wHdr = wCol >= 0 ? norm[wCol] : '', dHdr = dCol >= 0 ? norm[dCol] : '';
    return {
      format: 'strong', date: stDate, endDate: -1, workout: idx(/^workout name$/), duration: idx(/^duration$/),
      exercise: stEx, setOrder: idx(/^set order$/), setType: -1,
      weight: wCol, weightUnit: /\blbs?\b/.test(wHdr) ? 'lbs' : 'kg',
      reps: idx(/^reps$/),
      distance: dCol, distUnit: /\bmiles?\b|\(mi\)/.test(dHdr) ? 'miles' : /\bkm\b/.test(dHdr) ? 'km' : 'm',
      seconds: idx(/^seconds$/), rpe: idx(/^rpe$/)
    };
  }
  return null;
}
function estCsv(txt) {
  const s = String(txt || '').replace(/^\ufeff/, '').trim();
  if (!s || s[0] === '{' || s[0] === '[') return false;
  const fin = s.search(/\r?\n/);
  const premiere = fin >= 0 ? s.slice(0, fin) : s;
  const { rows } = lireCsv(premiere);
  return !!(rows.length && detecterCsv(rows[0]));
}
function lireDateCsv(v) {
  const s = String(v || '').trim();
  if (!s) return null;
  /* YYYY-MM-DD HH:MM(:SS) sans fuseau : heure locale, cohérente avec exporterCsv */
  let m = /^(\d{4})-(\d{1,2})-(\d{1,2})(?:[ T](\d{1,2}):(\d{2})(?::(\d{2}))?)?$/.exec(s);
  if (m) {
    const t = new Date(+m[1], +m[2] - 1, +m[3], +(m[4] || 0), +(m[5] || 0), +(m[6] || 0)).getTime();
    return isFinite(t) && t >= 0 && t <= 4e12 ? t : null;
  }
  /* Hevy : "24 Jan 2025, 10:00" ou "24 Jan 2025, 10:00:00" */
  m = /^(\d{1,2})\s+([A-Za-z]{3})\s+(\d{4}),?\s+(\d{1,2}):(\d{2})(?::(\d{2}))?$/.exec(s);
  if (m && Object.prototype.hasOwnProperty.call(MOIS_EN, m[2].toLowerCase())) {
    const t = new Date(+m[3], MOIS_EN[m[2].toLowerCase()], +m[1], +m[4], +m[5], +(m[6] || 0)).getTime();
    return isFinite(t) && t >= 0 && t <= 4e12 ? t : null;
  }
  /* Hevy variante US : "Jan 24, 2025, 10:00" */
  m = /^([A-Za-z]{3})\s+(\d{1,2}),?\s+(\d{4}),?\s+(\d{1,2}):(\d{2})(?::(\d{2}))?$/.exec(s);
  if (m && Object.prototype.hasOwnProperty.call(MOIS_EN, m[1].toLowerCase())) {
    const t = new Date(+m[3], MOIS_EN[m[1].toLowerCase()], +m[2], +m[4], +m[5], +(m[6] || 0)).getTime();
    return isFinite(t) && t >= 0 && t <= 4e12 ? t : null;
  }
  const t = Date.parse(s);
  return isFinite(t) && t >= 0 && t <= 4e12 ? t : null;
}
function lireDureeCsv(v) {
  const s = String(v || '').trim().toLowerCase();
  if (!s) return 0;
  let m = /^(\d+):(\d{2})(?::(\d{2}))?$/.exec(s);
  if (m) { const sec = m[3] != null ? +m[1] * 3600 + +m[2] * 60 + +m[3] : +m[1] * 60 + +m[2]; return sec <= 1e6 ? sec : 0; }
  if (/[hms]/.test(s)) {
    let sec = 0, ok = false;
    for (const q of s.matchAll(/(\d+)\s*(h|hr|hrs|m|min|mins|s|sec|secs)\b/g)) {
      ok = true;
      const n = +q[1], u = q[2][0];
      sec += u === 'h' ? n * 3600 : u === 'm' ? n * 60 : n;
    }
    if (ok) return sec >= 0 && sec <= 1e6 ? sec : 0;
  }
  const n = Number(s.replace(',', '.'));
  return isFinite(n) && n >= 0 && n <= 1e6 ? Math.round(n) : 0;
}
function lireNombreCsv(v) {
  const s = String(v == null ? '' : v).trim();
  if (!s) return { vide: true, n: 0 };
  const c = s.replace(',', '.');
  if (!/^-?\d+(\.\d+)?$|^-?\.\d+$/.test(c)) return { vide: false, n: NaN };
  return { vide: false, n: parseFloat(c) };
}

/* ---------- Analyse et regroupement en séances ---------- */
function analyserCsv(txt) {
  const { rows } = lireCsv(txt);
  if (rows.length < 2) return { erreur: L`Ce fichier CSV est vide ou illisible.` };
  const det = detecterCsv(rows[0]);
  if (!det) return { erreur: L`Format CSV non reconnu. Exporte ton historique depuis Strong ou Hevy.` };
  const ecarte = { lignes: 0, seances: 0 };
  const sessionsMap = new Map(), exosMap = new Map();
  let convLbs = false, convMiles = false, totalSeries = 0;
  const col = (r, i) => i >= 0 && i < r.length ? r[i] : '';

  for (let i = 1; i < rows.length; i++) {
    const r = rows[i];
    const t = lireDateCsv(col(r, det.date));
    if (t == null) { ecarte.lignes++; continue; }
    const nomEx = propre(col(r, det.exercise), 60);
    if (!nomEx) { ecarte.lignes++; continue; }
    const setOrder = col(r, det.setOrder).trim(), setType = col(r, det.setType).trim();
    /* échauffements et notes Strong/Hevy : non stockés dans S.hist */
    if (det.format === 'strong' && /^(w|warmup|warm-up|rest timer|note)$/i.test(setOrder)) continue;
    if (det.format === 'hevy' && /^(warmup|warm-up)$/i.test(setType)) continue;
    const isDrop = det.format === 'strong' ? /^d(rop)?$/i.test(setOrder) : /^drop/i.test(setType);

    const wRaw = lireNombreCsv(col(r, det.weight));
    const rRaw = lireNombreCsv(col(r, det.reps));
    const sRaw = lireNombreCsv(col(r, det.seconds));
    const dRaw = lireNombreCsv(col(r, det.distance));
    const rpeRaw = lireNombreCsv(col(r, det.rpe));
    if ((!wRaw.vide && isNaN(wRaw.n)) || (!rRaw.vide && isNaN(rRaw.n)) || (!sRaw.vide && isNaN(sRaw.n)) || (!dRaw.vide && isNaN(dRaw.n))) {
      ecarte.lignes++; continue;
    }

    let kg = wRaw.vide ? 0 : wRaw.n;
    if (!wRaw.vide && det.weightUnit === 'lbs') { kg = r2(kg * LBS_EN_KG); if (wRaw.n > 0) convLbs = true; }
    else kg = r2(kg);
    const reps = rRaw.vide ? 0 : Math.round(rRaw.n);
    const sec = sRaw.vide ? 0 : Math.round(sRaw.n);
    let m = dRaw.vide ? 0 : dRaw.n;
    if (!dRaw.vide) {
      if (det.distUnit === 'miles') { m = Math.round(m * MILES_EN_M); if (dRaw.n > 0) convMiles = true; }
      else if (det.distUnit === 'km') m = Math.round(m * 1000);
      else m = Math.round(m);
    }
    if (kg < 0 || kg > 999 || reps < 0 || reps > 600 || sec < 0 || sec > 86400 || m < 0 || m > 200000) {
      ecarte.lignes++; continue;
    }
    if (!(reps > 0 || sec > 0 || m > 0)) { ecarte.lignes++; continue; }
    const int = !rpeRaw.vide && isFinite(rpeRaw.n) && rpeRaw.n >= 0 && rpeRaw.n <= 10 ? Math.round(rpeRaw.n) : null;

    const nomS = propre(col(r, det.workout), 18) || L`Séance importée`;
    const sKey = t + '|' + nomS;
    let sess = sessionsMap.get(sKey);
    if (!sess) {
      let dur = det.duration >= 0 ? lireDureeCsv(col(r, det.duration)) : 0;
      if (!dur && det.endDate >= 0) {
        const fin = lireDateCsv(col(r, det.endDate));
        if (fin != null && fin > t) { const d = Math.round((fin - t) / 1000); if (d <= 1e6) dur = d; }
      }
      sess = { n: nomS, t, dur, ex: [] };
      sessionsMap.set(sKey, sess);
    }

    const cle = platI(nomEx) || nomEx.toLowerCase();
    let exInfo = exosMap.get(cle);
    if (!exInfo) {
      exInfo = Object.assign({ cle, nom: nomEx, seances: new Set(), series: 0, u: 'reps', non: 0 }, reconnaitre(nomEx));
      exosMap.set(cle, exInfo);
    }
    exInfo.seances.add(sKey);
    exInfo.series++;
    if (reps > 0) exInfo.u = 'reps';
    else if (exInfo.u !== 'reps' && sec > 0) exInfo.u = 's';
    else if (exInfo.u !== 'reps' && exInfo.u !== 's' && m > 0) exInfo.u = 'm';
    totalSeries++;

    let exEntry = sess.ex[sess.ex.length - 1];
    if (!exEntry || exEntry.cle !== cle) { exEntry = { cle, nom: nomEx, s: [] }; sess.ex.push(exEntry); }
    const prec = exEntry.s[exEntry.s.length - 1];
    if (isDrop && prec && reps > 0 && prec.reps > 0) {
      prec.d = prec.d || [];
      prec.d.push({ kg, reps });
    } else {
      const serie = { kg, reps, sec, m };
      if (int != null) serie.int = int;
      exEntry.s.push(serie);
    }
  }

  const seances = [];
  for (const s of sessionsMap.values()) {
    if (s.ex.length) seances.push(s); else ecarte.seances++;
  }
  if (!seances.length) return { erreur: L`Aucune séance exploitable trouvée dans ce fichier CSV.` };
  seances.sort((a, b) => a.t - b.t);

  const exos = [...exosMap.values()].map((e) => ({ cle: e.cle, nom: e.nom, nbSeances: e.seances.size, series: e.series, u: e.u, id: e.id, sug: e.sug, non: 0 }));
  /* les exercices à choisir d'abord, puis ceux déjà reconnus */
  exos.sort((a, b) => (a.id ? 1 : 0) - (b.id ? 1 : 0) || b.series - a.series);

  const averts = [];
  if (convLbs) averts.push(L`Les charges en livres (lbs) ont été converties en kilos.`);
  if (convMiles) averts.push(L`Les distances en miles ont été converties en mètres.`);
  if (ecarte.lignes) averts.push(L`Ne sera pas repris : ${plur(ecarte.lignes, 'série illisible', 'séries illisibles')}.`);
  if (ecarte.seances) averts.push(L`Ne sera pas repris : ${plur(ecarte.seances, 'séance illisible ou vide', 'séances illisibles ou vides')}.`);
  return { format: det.format, seances, exos, ecarte, averts, totalSeries };
}

const aChoisirCsv = (p) => p.exos.filter((e) => !e.non && !e.id).length;

function construireCsv(p, X = EX) {
  const map = new Map(p.exos.map((e) => [e.cle, e]));
  const pris = new Set();
  const neufSid = () => { let k; do k = neufId('i'); while (pris.has(k)); pris.add(k); return k; };
  const out = [];
  for (const z of p.seances) {
    const ex = [];
    for (const item of z.ex) {
      const m = map.get(item.cle);
      if (!m || m.non || !m.id || !X[m.id]) continue;
      const def = X[m.id], u0 = uniteSimple(def), noKg = sansKg(def.c);
      const sets = [];
      for (const q of item.s) {
        let u, val, sec = 0, dist = 0;
        if (q.reps > 0) { u = 'reps'; val = q.reps; sec = q.sec; dist = q.m; }
        else if (q.sec > 0) { u = 's'; val = q.sec; dist = q.m; }
        else if (q.m > 0) { u = 'm'; val = q.m; }
        else continue;
        const y = { kg: noKg ? 0 : r2(q.kg || 0), reps: val };
        if (u !== u0) y.u = u;
        if (sec > 0 && u !== 's') y.sec = sec;
        if (dist > 0 && u !== 'm') y.m = dist;
        if (q.int != null) y.int = q.int;
        if (Array.isArray(q.d) && q.d.length) y.d = q.d.map((ds) => ({ kg: noKg ? 0 : r2(ds.kg || 0), reps: ds.reps }));
        sets.push(y);
      }
      if (sets.length) ex.push({ id: m.id, k: '', s: sets });
    }
    if (ex.length) out.push({ sid: neufSid(), n: z.n, t: z.t, dur: z.dur, ex, f: 2 });
  }
  return out;
}

/* ---------- Écran d'aperçu guidé ---------- */
let CSV_IMP = null;
const cibleCsv = (v) => CSV_IMP.exos[+v];
const placerCsv = (v, id) => { const e = cibleCsv(v); if (e) { e.id = id; e.non = 0; } };
const retourCsv = () => { const y = V.y || 0; V = { p: 'apercuCsv' }; dessiner(); window.scrollTo(0, y); };

function ligneCsv(e, i) {
  const x = EX[e.id], dit = `${plur(e.nbSeances, 'séance')}, ${plur(e.series, 'série')}`;
  if (e.non) return `<div class="ci non"><div><b>${e.nom}</b><span>${L`Ne sera pas repris`}</span></div><button class="outil" data-a="remettreCsv" data-v="${i}">${L`Remettre`}</button></div>`;
  if (x) {
    const lu = platI(x.n) !== platI(e.nom) ? e.nom : '';
    return `<div class="li ci"><button data-a="choisirCsv" data-v="${i}" aria-label="${L`${x.n}, changer d’exercice`}">${vignette(e.id)}<div><b>${x.n}</b><span>${dit}</span>${lu ? `<span>${L`Lu : ${lu}`}</span>` : ''}</div>${ico.sui}</button></div>`;
  }
  return `<div class="ci inc"><div><b>${e.nom}</b><span>${dit}</span><strong>${e.sug.length ? L`Lequel est-ce ?` : L`Absent de l’app : crée-le ou cherche-le.`}</strong></div>${e.sug.slice(0, 4).map((id) => `<button class="prop" data-a="prendreCsv" data-v="${i}" data-id="${id}">${vignette(id)}<span>${EX[id].n}</span></button>`).join('')}<div class="deux"><button class="gris" data-a="choisirCsv" data-v="${i}">${L`Chercher`}</button><button class="gris" data-a="creerCsv" data-v="${i}">${L`Créer un exercice`}</button></div><button class="lien fin" data-a="retirerCsv" data-v="${i}">${L`Ne pas reprendre`}</button></div>`;
}

function pApercuCsv() {
  const p = CSV_IMP, n = aChoisirCsv(p), pr = construireCsv(p), nbS = pr.length;
  const src = p.format === 'hevy' ? 'Hevy' : 'Strong';
  const deb = jourC(p.seances[0].t), fin = jourC(p.seances[p.seances.length - 1].t);
  const plageDate = deb === fin ? deb : `${deb} – ${fin}`;
  const resumeTxt = `${src} · ${plur(p.seances.length, 'séance')}, ${plur(p.totalSeries, 'série')} (${plageDate})`;
  const mot = n ? L`${plur(n, 'exercice')} à choisir` : !nbS ? L`Aucune séance à importer` : L`Importer ${plur(nbS, 'séance')}`;
  return `<div class="scr">${tete(L`Importer l’historique`, L`Rien n’est encore enregistré`)}<div class="edit"><p class="aide">${resumeTxt}</p>${p.averts.length ? `<h2>${L`À savoir`}</h2><ul class="info">${p.averts.map((t) => `<li>${t}</li>`).join('')}</ul>` : ''}
  <h2>${L`Exercices`}</h2>${p.exos.map((e, i) => `<div class="bi${!e.non && !e.id ? ' faire' : ''}">${ligneCsv(e, i)}</div>`).join('')}
  <p class="aide fin2">${L`Les séances déjà présentes dans ton historique ne seront pas dupliquées.`}</p></div><div class="bas colle"><button class="gros" data-a="${n ? 'suivantCsv' : 'importerCsv'}" ${!n && !nbS ? 'disabled' : ''}>${mot}</button></div></div>`;
}

function recevoirCsv(t) {
  const r = analyserCsv(t);
  if (r.erreur) return ouvrir({ t: L`Fichier non reconnu`, p: r.erreur, ok: L`Compris`, no: L`Fermer` });
  CSV_IMP = r;
  V = { p: 'apercuCsv' };
  dessiner();
}

const ACTIONS_CSV = {
  suivantCsv() { const l = [...document.querySelectorAll('.bi.faire')], e = l.find((x) => x.getBoundingClientRect().top > 90) || l[0]; if (e) e.scrollIntoView({ block: 'start' }); },
  prendreCsv(v, b) { placerCsv(v, b.dataset.id); dessiner(false); },
  retirerCsv(v) { cibleCsv(v).non = 1; dessiner(false); },
  remettreCsv(v) { cibleCsv(v).non = 0; dessiner(false); },
  choisirCsv(v) { V = { p: 'choix', but: 'csv', v, y: window.scrollY, q: '' }; dessiner(); },
  creerCsv(v) { V = { p: 'choix', but: 'csv', v, y: window.scrollY, q: '' }; dessiner(); ficheExo(''); },
  importerCsv() {
    if (!CSV_IMP || aChoisirCsv(CSV_IMP)) return;
    const seances = construireCsv(CSV_IMP);
    if (!seances.length) return;
    const res = fusionnerHistorique(S.hist, seances);
    S.hist = ranger(res.hist);
    CSV_IMP = null;
    garder();
    V = { p: 'hist' };
    dessiner();
    if (res.ignores) ouvrir({ t: L`Historique importé`, p: L`${plur(res.ajoutes, 'séance')} ajoutée(s), ${plur(res.ignores, 'doublon')} ignoré(s).`, ok: L`Compris`, no: L`Fermer` });
  }
};

if (typeof module !== 'undefined') module.exports = { ENTETES_STRONG, celluleCsv, exporterCsv, lireCsv, detecterCsv, estCsv, lireDateCsv, lireDureeCsv, analyserCsv, aChoisirCsv, construireCsv };
