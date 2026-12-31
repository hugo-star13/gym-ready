'use strict';
/* Déplacer une ligne en la tirant par sa poignée. Autonome, sans dépendance, sans feuille de style injectée.
   HTML : des lignes sœurs <div data-glisse="groupe">… <button class="poignee" data-v="id" aria-label="Déplacer X">Glisser.ico</button></div>
   CSS à fournir : .poignee{touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;cursor:grab}
                   et, pour la ligne soulevée, [data-glisse].glisse{background:…;box-shadow:…}
   JS : Glisser.brancher((ancienne, nouvelle, groupe, id) => { déplacer dans les données, redessiner });
   Seule la poignée prend le doigt : la page défile partout ailleurs.
   Appui simple : le clic reste à l'app (par exemple une feuille « Monter / Descendre ») ; après un glisser, il est avalé.
   Clavier : flèches haut et bas sur la poignée ; elle garde le focus après le redessin. */
/* biome-ignore lint/correctness/noUnusedVariables: shared global used by editeur.js */
const Glisser = (() => {
  const ico =
    '<svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M3 6h16M3 11h16M3 16h16"/></svg>';
  let fini = null,
    G = null,
    avale = false;
  const lignes = (l) =>
    [...l.parentElement.children].filter(
      (x) => x.dataset.glisse === l.dataset.glisse
    );
  const zone = (e) => {
    for (let p = e.parentElement; p; p = p.parentElement)
      if (
        p.scrollHeight > p.clientHeight &&
        /auto|scroll/.test(getComputedStyle(p).overflowY)
      )
        return p;
    return document.scrollingElement;
  };

  /* la ligne suit le doigt, les autres s'écartent */
  function placer() {
    const { ls, r, i } = G,
      dy = Math.max(
        r[0].m - r[i].m,
        Math.min(r[r.length - 1].m - r[i].m, G.y - G.y0 + G.z.scrollTop - G.s0)
      ),
      milieu = r[i].m + dy; /* la ligne ne sort pas de la liste */
    let j = i; /* on change de place à mi-chemin entre deux lignes */
    while (j + 1 < ls.length && milieu > (r[j].m + r[j + 1].m) / 2) j++;
    while (j > 0 && milieu < (r[j].m + r[j - 1].m) / 2) j--;
    ls.forEach((x, k) => {
      x.style.transform =
        k === i
          ? `translateY(${dy}px)`
          : k > i && k <= j
            ? `translateY(${-r[i].h}px)`
            : k < i && k >= j
              ? `translateY(${r[i].h}px)`
              : '';
    });
    G.j = j;
  }
  /* près d'un bord, la liste défile */
  function defiler() {
    if (!G || !G.parti) return;
    const haut = 90,
      bas = innerHeight - 110,
      fait = G.z.scrollTop - G.s0,
      { r } = G,
      f = r[r.length - 1];
    /* jamais au-delà de la liste */
    const v =
      G.y < haut && r[0].m - r[0].h / 2 - fait < haut
        ? (G.y - haut) / 6
        : G.y > bas && f.m + f.h / 2 - fait > bas
          ? (G.y - bas) / 6
          : 0;
    if (v) {
      G.z.scrollTop += v;
      placer();
    }
    requestAnimationFrame(defiler);
  }
  function partir() {
    G.ls = lignes(G.l);
    G.i = G.j = G.ls.indexOf(G.l);
    G.s0 = G.z.scrollTop;
    G.r = G.ls.map((x) => {
      const q = x.getBoundingClientRect();
      return { h: q.height, m: q.top + q.height / 2 };
    });
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
      for (const x of G.ls)
        if (x !== G.l) x.style.transition = 'transform .15s';
    G.l.classList.add('glisse');
    G.l.style.position = 'relative';
    G.l.style.zIndex = 5;
    G.parti = true;
    requestAnimationFrame(defiler);
  }
  function finir(annule) {
    if (!G) return;
    const { parti, ls, l, i, j, p } = G;
    G = null;
    if (!parti) return;
    for (const x of ls) x.style.transform = x.style.transition = '';
    l.classList.remove('glisse');
    l.style.position = l.style.zIndex = '';
    avale = true;
    setTimeout(() => {
      avale = false;
    }, 50);
    if (!annule && j !== i && fini) fini(i, j, l.dataset.glisse, p.dataset.v);
  }

  if (typeof document !== 'undefined') {
    document.addEventListener('pointerdown', (e) => {
      const p = e.target.closest('.poignee'),
        l = p && p.closest('[data-glisse]');
      if (!l || e.button || !e.isPrimary) return;
      avale = false;
      G = {
        id: e.pointerId,
        p,
        l,
        y0: e.clientY,
        y: e.clientY,
        z: zone(l),
        parti: false
      };
      p.setPointerCapture(e.pointerId);
    });
    document.addEventListener('pointermove', (e) => {
      if (!G || e.pointerId !== G.id) return;
      G.y = e.clientY;
      if (!G.parti) {
        if (Math.abs(G.y - G.y0) < 6) return;
        partir();
      }
      placer();
    });
    document.addEventListener('pointerup', (e) => {
      if (G && e.pointerId === G.id) finir(false);
    });
    for (const n of ['pointercancel', 'lostpointercapture'])
      document.addEventListener(n, (e) => {
        if (G && e.pointerId === G.id) finir(true);
      });
    document.addEventListener(
      'click',
      (e) => {
        if (avale && e.target.closest('.poignee')) {
          e.preventDefault();
          e.stopImmediatePropagation();
        }
      },
      true
    );
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && G) return finir(true);
      const p =
          (e.key === 'ArrowUp' || e.key === 'ArrowDown') &&
          e.target.closest('.poignee'),
        l = p && p.closest('[data-glisse]');
      if (!l) return;
      e.preventDefault();
      const ls = lignes(l),
        i = ls.indexOf(l),
        j = i + (e.key === 'ArrowUp' ? -1 : 1),
        g = l.dataset.glisse,
        v = p.dataset.v;
      if (j < 0 || j >= ls.length || !fini) return;
      fini(i, j, g, v);
      const q = document.querySelector(
        `[data-glisse="${CSS.escape(g)}"] .poignee[data-v="${CSS.escape(v)}"]`
      );
      if (q) q.focus();
    });
  }
  return {
    ico,
    brancher: (f) => {
      fini = f;
    }
  };
})();
