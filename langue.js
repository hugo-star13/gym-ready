'use strict';
/* ---------- Langue ----------
   Le français est écrit dans le code ; les autres langues sont dans langues/, une par fichier.
   L`Passe à ${x}` cherche « Passe à {0} » dans le dictionnaire, et garde le français s'il n'y est pas (tests/ le vérifie).
   Langue choisie dans Paramètres, sinon celle du téléphone, sinon l'anglais. Elle est lue au chargement : en changer recharge la page.
   Les textes tapés par la personne ne sont jamais traduits, et les identifiants ne changent pas. */
const LANGUES = { fr: 'Français', en: 'English', pl: 'Polski' };
const LANGUE = (() => {
  let v = ''; try { v = (JSON.parse(localStorage.getItem('gym-ready')) || {}).reg.langue; } catch (e) {}
  if (Object.prototype.hasOwnProperty.call(LANGUES, v)) return v;
  try { for (const l of navigator.languages) { const c = l.slice(0, 2).toLowerCase(); if (Object.prototype.hasOwnProperty.call(LANGUES, c)) return c; } } catch (e) {}
  return 'en';
})();
globalThis.DICO = globalThis.DICO || {};
const LOCALE = { fr: 'fr-FR', en: 'en-GB', pl: 'pl-PL' }[LANGUE], DEC = LANGUE === 'en' ? '.' : ',', DP = LANGUE === 'fr' ? ' : ' : ': ';
function L(s, ...v) { const d = LANGUE !== 'fr' && DICO[LANGUE], t = d && d.t[s.reduce((a, x, i) => a + '{' + (i - 1) + '}' + x)]; return t ? t.replace(/\{(\d)\}/g, (_, i) => v[i]) : s.reduce((a, x, i) => a + v[i - 1] + x); }
/* nombre et mot accordé ; le polonais a trois formes : 1 seria, 2 serie, 5 serii */
function plur(n, un, des = un + 's') {
  if (LANGUE === 'fr' || !DICO[LANGUE]) return n + ' ' + (n > 1 ? des : un); const f = DICO[LANGUE].p[un];
  return n + ' ' + f[n === 1 ? 0 : LANGUE === 'pl' && !(n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14)) ? 2 : 1];
}
/* jours et muscles dans toutes les langues : un programme importé peut avoir été préparé dans une autre que celle de l'app */
const JOURS_TOUS = { fr: ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'], en: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], pl: ['Poniedziałek', 'Wtorek', 'Środa', 'Czwartek', 'Piątek', 'Sobota', 'Niedziela'] };
const MUSCLES_TOUS = { fr: { ...MUSCLES },
  en: { pec: 'Chest', delt_ant: 'Front delts', delt_lat: 'Side delts', delt_post: 'Rear delts', trap: 'Traps', dos: 'Lats', lombaires: 'Lower back', abdos: 'Abs', biceps: 'Biceps', triceps: 'Triceps', avant_bras: 'Forearms', fessiers: 'Glutes', quadris: 'Quads', ischios: 'Hamstrings', mollets: 'Calves', obliques: 'Obliques', adducteurs: 'Adductors', moyen_fessier: 'Glute medius', coiffe: 'Rotator cuff', tibial: 'Tibialis anterior', cou: 'Neck', flechisseurs_hanche: 'Hip flexors', dentele: 'Serratus anterior' },
  pl: { pec: 'Klatka piersiowa', delt_ant: 'Barki, przód', delt_lat: 'Barki, bok', delt_post: 'Barki, tył', trap: 'Czworoboczny grzbietu', dos: 'Najszerszy grzbietu', lombaires: 'Dolna część pleców', abdos: 'Brzuch', biceps: 'Biceps', triceps: 'Triceps', avant_bras: 'Przedramiona', fessiers: 'Pośladki', quadris: 'Czworogłowe uda', ischios: 'Dwugłowe uda', mollets: 'Łydki', obliques: 'Skośne brzucha', adducteurs: 'Przywodziciele', moyen_fessier: 'Pośladkowy średni', coiffe: 'Stożek rotatorów', tibial: 'Piszczelowy przedni', cou: 'Szyja', flechisseurs_hanche: 'Zginacze bioder', dentele: 'Zębaty przedni' } };
/* exercices : e.fr garde le nom français, pour reconnaître un programme préparé en français.
   Traduction à la demande (traduireExo), en indexant les consignes dans l'ordre canonique de data.js puis CATALOGUE. */
const { traduireExo, traduireTout, synchroniserCatalogueLangue } = (() => {
  const traduits = new Set();
  let vus = null, cat = typeof CATALOGUE !== 'undefined' ? CATALOGUE : null, catIndexe = false;
  if (LANGUE !== 'fr' && DICO[LANGUE]) {
    Object.assign(MUSCLES, MUSCLES_TOUS[LANGUE]);
    if (typeof document !== 'undefined' && document.documentElement) document.documentElement.lang = LANGUE;
  }
  const indexer = () => {
    const D = DICO[LANGUE];
    if (!vus) {
      vus = new Map();
      for (const e of Object.values(EX)) if (e && !e.perso && e.t) for (const t of e.t) if (!vus.has(t)) vus.set(t, D.c[vus.size]);
      if (cat) catIndexe = true;
    } else if (!catIndexe && cat) {
      for (const x of Object.values(cat)) if (x.t) for (const t of x.t) if (!vus.has(t)) vus.set(t, D.c[vus.size]);
      catIndexe = true;
    }
  };
  function traduireExo(id) {
    const e = EX[id];
    if (LANGUE === 'fr' || !DICO[LANGUE] || !e || e.perso || !e.t || traduits.has(id)) return e;
    indexer();
    const D = DICO[LANGUE], x = cat && cat[id] || {};
    e.fr = e.n; e.n = D.n[id] || e.n; e.t = e.t.map((t) => vus.get(t) || t);
    for (const k of ['v', 'u']) if (e[k]) e[k] = D.v[e[k]] || e[k];
    if (e.sens) e.sens = D.t[e.sens] || e.sens;
    if (x.n) { e.m = [...x.p, ...(x.s || []).slice(0, 1)].map((k, i) => i ? MUSCLES[k].toLowerCase() : MUSCLES[k]).join(', '); e.o = x.o.map((i) => D.o[i]).join(' '); } else e.m = D.m[e.m] || e.m;
    traduits.add(id);
    return e;
  }
  function traduireTout() {
    if (LANGUE === 'fr' || !DICO[LANGUE]) return;
    for (const id of Object.keys(EX)) traduireExo(id);
  }
  function synchroniserCatalogueLangue(c) {
    if (!cat) cat = c || (typeof CATALOGUE !== 'undefined' ? CATALOGUE : null);
    if (LANGUE === 'fr' || !DICO[LANGUE]) return;
    if (vus && !catIndexe && cat) indexer();
    const D = DICO[LANGUE];
    for (const id of traduits) { const e = EX[id]; if (e && e.sens) e.sens = D.t[e.sens] || e.sens; }
  }
  return { traduireExo, traduireTout, synchroniserCatalogueLangue };
})();
if (typeof module !== 'undefined') module.exports = { LANGUES, LANGUE, LOCALE, DEC, DP, L, plur, JOURS_TOUS, MUSCLES_TOUS, traduireExo, traduireTout, synchroniserCatalogueLangue };
