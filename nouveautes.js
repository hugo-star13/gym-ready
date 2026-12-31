'use strict';
/* ---------- Nouveautés ----------
   Une entrée par version, la plus récente en haut, écrite pour la personne qui s'entraîne. Même contenu que CHANGELOG.md (tests/ le vérifie).
   Au premier lancement après une mise à jour, l'app montre tout ce qui est arrivé depuis la dernière version vue. */
const NOUVEAUTES = [
  {
    v: '0.1.9',
    l: [
      L`À l’accueil, les exercices de ta prochaine séance défilent : tu peux aussi les faire glisser du doigt, dans les deux sens.`,
      L`L’écran Séances écrit tous les exercices de chaque séance.`,
      L`S’il n’y a qu’une séance, sa grande tuile fait défiler tous les exercices.`,
      L`Le texte à copier pour l’IA liste tous les exercices de l’app et dit comment noter les charges.`
    ]
  },
  {
    v: '0.1.8',
    l: [
      L`Change l’ordre des exercices et des séances en glissant la poignée.`,
      L`Un lien copie les séries, les reps et la pause sur tous les exercices d’une séance.`,
      L`Pendant la pause : « Nouvel exercice » quand tu changes, et le chrono rouge sur les 3 dernières secondes.`,
      L`Machines à disques : note maintenant la charge d’un seul côté. Tes anciennes charges, demandées au total, ont été divisées par deux.`,
      L`La bibliothèque complète : plus de 1 000 exercices, avec leurs consignes revues.`,
      L`Selon l’exercice, tu notes des reps, un temps, une distance, des calories, une hauteur ou un élastique.`,
      L`Course à pied : vise un temps et une allure, l’app calcule l’allure que tu as tenue.`,
      L`Dans un programme, règle l’objectif, l’intensité visée et les côtés : ensemble, l’un puis l’autre ou en alternant.`,
      L`L’aperçu d’un import dit ce qui n’est pas repris, et « à choisir » t’y amène.`,
      L`Si tu quittes le choix des exercices avec des cases cochées, l’app te propose de les ajouter.`
    ]
  },
  {
    v: '0.1.7',
    l: [
      L`Pendant la pause, la série que tu viens de faire est en haut, et la suivante juste au-dessus du bouton.`,
      L`11 exercices de plus, dont les machines convergentes et les portefeuilles lestés, et 32 mouvements redessinés.`,
      L`Le personnage reste à l’angle où tu le laisses et s’incline dans la fiche technique ; sur l’accueil, il ne se tourne plus.`,
      L`Les 14 derniers exercices sans image l’ont maintenant, avec leur mouvement en 3D.`,
      L`L’accueil te salue par ton prénom : ajoute-le dans les paramètres.`,
      L`La recherche d’exercices comprend les surnoms, les muscles, le matériel et les fautes de frappe.`,
      L`Pendant la pause, la correction d’une série a des boutons − et + et un « Annuler ».`,
      L`Plus de place pour la recherche d’exercices, et plusieurs défauts corrigés.`,
      L`Dans le résumé d’une séance, « Corriger » permet de revoir les charges et les reps d’un exercice.`,
      L`Une séance restée plus de 4 h sans série validée peut être reprise ou terminée, sans compter l’absence dans sa durée.`
    ]
  },
  {
    v: '0.1.6',
    l: [
      L`Presque tous les exercices ont maintenant leur mouvement en 3D.`,
      L`La presse assise est séparée en deux : siège fixe (chaîne ouverte) ou siège mobile (chaîne fermée).`,
      L`Des machines sont mieux dessinées, et les haltères ne disparaissent plus pendant le mouvement.`
    ]
  },
  {
    v: '0.1.5',
    l: [
      L`555 exercices de plus ont leur image, et leur mouvement en 3D pendant la séance.`,
      L`À la fin d’une séance, un encart montre ta semaine et ton streak, avec des étincelles.`,
      L`La barre de l’accueil a un nouveau dessin : trois gros disques quand la semaine est complète.`
    ]
  },
  {
    v: '0.1.4',
    l: [
      L`146 exercices de plus sont animés.`,
      L`Le personnage de l’accueil et des séances est en 3D : fais-le tourner avec le doigt.`,
      L`Change la charge avec les boutons − et +, sans ouvrir le clavier.`,
      L`Série validée, « Voir tout » et bilan sont plus animés.`,
      L`Chaque programme suit ses propres charges ; celles d’un autre sont seulement montrées.`
    ]
  },
  {
    v: '0.1.3',
    l: [
      L`La recherche « extension triceps basse » trouve maintenant les extensions nuque.`
    ]
  },
  {
    v: '0.1.2',
    l: [
      L`Créer un programme va plus vite : coche plusieurs exercices d’un coup, et règle les reps en un appui.`
    ]
  },
  {
    v: '0.1.1',
    l: [
      L`L’app est livrée sans programme : importe le tien ou crée-le. Ton historique est conservé.`
    ]
  },
  {
    v: '0.1',
    l: [
      L`Première version : programmes à créer ou à importer, exercices animés et streak.`
    ]
  }
];
const plusRecente = (a, b) => {
  const x = a.split('.'),
    y = b.split('.');
  for (let i = 0; i < Math.max(x.length, y.length); i++) {
    const d = (+x[i] || 0) - (+y[i] || 0);
    if (d) return d > 0;
  }
  return false;
};
/* rien pour une première installation : tout y est nouveau */
const nouveautesDepuis = (vu, l = NOUVEAUTES) =>
  vu ? l.filter((n) => plusRecente(n.v, vu)) : [];
if (typeof module !== 'undefined')
  module.exports = { NOUVEAUTES, plusRecente, nouveautesDepuis };
