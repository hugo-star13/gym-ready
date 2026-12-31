'use strict';
/* ---------- Encart de fin de séance ----------
   La séance est enregistrée d'abord, puis : EncartFin.montrer({ avant, apres }).then(() => afficher le résumé).
   avant, apres : résultats de calculStreak sans, puis avec la séance. S'ouvre une fois, juste après la séance, jamais depuis l'historique.
   Fermer d'une façon ou d'une autre (bouton, retour du téléphone, Échap) mène toujours au résumé. Animations réduites : tout est affiché dans son état final. */
/* biome-ignore lint/correctness/noUnusedVariables: shared global used by app.js */
const EncartFin = (() => {
  let d = null,
    finir = null,
    minute = 0,
    barre = null;
  /* la phrase sous la barre : ce que cette séance change */
  function phrase({ faites, prevues, semaines }) {
    const r = prevues - faites;
    if (r < 0) return L`Semaine déjà complète, ${plur(-r, 'séance')} en plus`;
    if (!r) return L`Semaine complète`;
    return semaines
      ? L`Encore ${plur(r, 'séance')} pour passer à ${semaines + 1}`
      : L`Encore ${plur(r, 'séance')} pour lancer ton streak`;
  }
  const semaine = (e) => L`${Math.min(e.faites, e.prevues)} sur ${e.prevues}`,
    unite = (n) =>
      plur(n, 'semaine de suite', 'semaines de suite').replace(/^\d+ /, '');
  function fermer() {
    if (!finir) return false;
    const f = finir;
    finir = null;
    clearTimeout(minute);
    barre.arreter();
    d.close();
    d.remove();
    d = null;
    f();
    return true;
  }
  function montrer({ avant, apres }) {
    if (finir) return Promise.resolve();
    const calme = matchMedia('(prefers-reduced-motion:reduce)').matches;
    d = document.createElement('dialog');
    d.className = 'encart-fin';
    d.setAttribute('aria-labelledby', 'ef-t');
    d.setAttribute('aria-describedby', 'ef-d');
    /* le lecteur d'écran a tout de suite le résultat final ; ce qui bouge lui est caché */
    d.innerHTML = `<div class="ef"><h2 id="ef-t">${L`Séance terminée`}</h2><p id="ef-d" class="ef-lu">${L`Cette semaine`}${DP}${semaine(apres)}. ${L`Ton streak`}${DP}${apres.semaines} ${unite(apres.semaines)}. ${phrase(apres)}.</p>
      <div class="ef-barre" aria-hidden="true"><canvas></canvas></div>
      <div class="ef-textes" aria-hidden="true"><p class="ef-sem"><span>${L`Cette semaine`}</span><b></b></p><p class="ef-streak"><span>${L`Ton streak`}</span><strong></strong><b></b></p><p class="ef-suite"></p></div>
      <button type="button" class="gros" autofocus>${L`Voir le résumé`}</button></div>`;
    document.body.append(d);
    const $ = (s) => d.querySelector(s),
      ici = d;
    const ecrire = (e) => {
      $('.ef-sem b').textContent = semaine(e);
      $('.ef-streak strong').textContent = e.semaines;
      $('.ef-streak b').textContent = unite(e.semaines);
      $('.ef-suite').textContent = phrase(e);
    };
    barre = barreAnimee($('canvas'));
    $('.gros').addEventListener('click', fermer);
    d.addEventListener('cancel', (e) => {
      e.preventDefault();
      fermer();
    });
    d.addEventListener('close', () => {
      if (d === ici) fermer();
    }); /* fermé par le navigateur : le résumé quand même */
    d.showModal();
    const p = new Promise((ok) => {
      finir = ok;
    });
    if (calme) {
      barre.montrer(apres.faites, apres.prevues);
      ecrire(apres);
      d.classList.add('fait');
      return p;
    }
    /* faites au-delà du prévu : la barre pleine se lève et retombe */
    barre.montrer(apres.faites - 1, apres.prevues);
    ecrire(avant);
    const arrivee = () => {
      if (d !== ici) return;
      ecrire(apres);
      d.classList.add('fait');
      if (avant.semaines !== apres.semaines) d.classList.add('gagne');
    };
    minute = setTimeout(
      () => barre.jouer(apres.faites, apres.prevues).then(arrivee),
      550
    ); /* le temps que l'encart soit en place */
    return p;
  }
  return {
    montrer,
    fermer,
    get ouvert() {
      return !!finir;
    }
  };
})();
