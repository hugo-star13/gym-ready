'use strict';
/* ---------- Langue ----------
   Le français est écrit dans le code ; les autres langues sont dans langues/, une par fichier.
   L`Passe à ${x}` cherche « Passe à {0} » dans le dictionnaire, et garde le français s'il n'y est pas (tests/ le vérifie).
   Langue choisie dans Paramètres, sinon celle du téléphone, sinon l'anglais. Elle est lue au chargement : en changer recharge la page.
   Les textes tapés par la personne ne sont jamais traduits, et les identifiants ne changent pas. */
globalThis.DICO = globalThis.DICO || {};
const LANGUES = { fr: 'Français', en: 'English', pl: 'Polski' };
const LANGUE = (() => {
  let v = ''; try { v = (JSON.parse(localStorage.getItem('gym-ready')) || {}).reg.langue; } catch (e) {}
  if (Object.prototype.hasOwnProperty.call(LANGUES, v)) return v;
  try { for (const l of navigator.languages) { const c = l.slice(0, 2).toLowerCase(); if (Object.prototype.hasOwnProperty.call(LANGUES, c)) return c; } } catch (e) {}
  return 'en';
})();
const LOCALE = { fr: 'fr-FR', en: 'en-GB', pl: 'pl-PL' }[LANGUE], DEC = LANGUE === 'en' ? '.' : ',', DP = LANGUE === 'fr' ? ' : ' : ': ';
function L(s, ...v) { const t = LANGUE !== 'fr' && DICO[LANGUE] && DICO[LANGUE].t[s.reduce((a, x, i) => a + '{' + (i - 1) + '}' + x)]; return t ? t.replace(/\{(\d)\}/g, (_, i) => v[i]) : s.reduce((a, x, i) => a + v[i - 1] + x); }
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
/* chargement à la demande d'un script, une seule fois ; ordonne = true garde l'ordre d'exécution malgré le téléchargement en parallèle */
const SCRIPTS = {};
function chargerScript(src, ordonne) {
  if (SCRIPTS[src]) return SCRIPTS[src];
  return SCRIPTS[src] = new Promise((ok, ko) => {
    const s = document.createElement('script');
    s.src = src;
    if (ordonne) s.async = false;
    s.onload = () => ok();
    s.onerror = () => { delete SCRIPTS[src]; ko(new Error(src)); };
    document.head.append(s);
  });
}
/* exercices : e.fr garde le nom français, pour reconnaître un programme préparé en français */
function appliquerLangue() {
  if (LANGUE === 'fr' || !DICO[LANGUE] || appliquerLangue.fait) return;
  appliquerLangue.fait = 1;
  const D = DICO[LANGUE], vus = new Map(), phrase = (t) => { if (!vus.has(t)) vus.set(t, D.c[vus.size]); return vus.get(t) || t; }, mus = Object.assign(MUSCLES, MUSCLES_TOUS[LANGUE]);
  for (const [id, e] of Object.entries(EX)) {
    const x = CATALOGUE[id] || {}; e.fr = e.n; e.n = D.n[id] || e.n; e.t = e.t.map(phrase);
    for (const k of ['v', 'u']) if (e[k]) e[k] = D.v[e[k]] || e[k];
    if (e.sens) e.sens = D.t[e.sens] || e.sens;
    if (x.n) { e.m = [...x.p, ...(x.s || []).slice(0, 1)].map((k, i) => i ? mus[k].toLowerCase() : mus[k]).join(', '); e.o = x.o.map((i) => D.o[i]).join(' '); } else e.m = D.m[e.m] || e.m;
  }
  document.documentElement.lang = LANGUE;
}
let pretLangue = Promise.resolve();
if (LANGUE !== 'fr') {
  if (DICO[LANGUE]) appliquerLangue();
  else if (typeof document !== 'undefined' && document.createElement && document.head) pretLangue = chargerScript('langues/' + LANGUE + '.js').then(appliquerLangue);
}
if (typeof module !== 'undefined') module.exports = { LANGUES, LANGUE, LOCALE, DEC, DP, L, plur, JOURS_TOUS, MUSCLES_TOUS, chargerScript, appliquerLangue, pretLangue };
