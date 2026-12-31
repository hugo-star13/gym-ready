# Gym ready

Web app de suivi de musculation pour iPhone : séances, charges, pauses avec alarme, exercices animés, historique et muscles travaillés. L'app est livrée sans programme : chacun importe le sien après passage dans un outil d'IA (ChatGPT, Claude, Gemini…), ou le crée à la main.

- Installation : ouvrir la page dans Safari, Partager, puis « Sur l'écran d'accueil ». L'app fonctionne ensuite sans réseau, avec toutes les images du personnage choisi.
- Aucun compte, aucun serveur : les séances et les programmes restent sur le téléphone. Paramètres > Sauvegarder écrit un seul fichier (programmes, charges, progression, réglages) à restaurer sur un autre appareil. Un rappel s'affiche sur l'accueil quand la dernière sauvegarde a plus d'une semaine et qu'il y a du nouveau.
- iPhone verrouillé, l'alarme de fin de pause ne peut pas sonner (limite des pages web). L'app garde donc l'écran allumé pendant la séance (iOS 18.4 ou plus récent une fois installée).
- HTML, CSS et JavaScript simples, sans compilation. Hébergement : GitHub Pages, branche `main`, dossier racine.

## Langues

Français, anglais et polonais. L'app prend la langue de l'iPhone, ou l'anglais s'il est réglé dans une autre ; on la change dans Paramètres. Le texte à coller dans l'outil d'IA suit la langue choisie, et un programme préparé dans l'une des trois se lit dans les autres. Le français est écrit dans le code sous la forme L`texte` ; `langues/en.js` et `langues/pl.js` contiennent les traductions. `node --test` signale tout texte sans traduction.

## Fichiers

| Fichier                               | Rôle                                                                                                          |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `data.js`, `corps.js`                 | Exercices, muscles, silhouette. Ne jamais renommer un identifiant : l'historique y est rattaché               |
| `catalogue.js`                        | Catalogue complet des exercices et de leurs variantes                                                         |
| `langue.js`, `langues/`               | Choix de la langue, traductions                                                                               |
| `programmes.js`                       | Lecture et contrôle des programmes                                                                            |
| `editeur.js`                          | Écrans de création d'un programme                                                                             |
| `import.js`                           | Import d'un programme préparé avec un outil d'IA : texte à coller, format, contrôle, aperçu                   |
| `logic.js`                            | Règles de charge, sauvegarde                                                                                  |
| `nouveautes.js`, `CHANGELOG.md`       | Nouveautés de chaque version, montrées une fois après une mise à jour                                         |
| `app.js`, `passages.js`               | Écrans de séance, transitions                                                                                 |
| `streak.js`, `accueil.css`, `barres/` | Écran d'accueil : semaines de suite, personnage, barre de la semaine. Règles du calcul en tête de `streak.js` |
| `iphone.js`, `iphone.css`             | Alarme, écran allumé, fichiers, encoche                                                                       |
| `sw.js`                               | Copie hors ligne                                                                                              |

## Nouvelle version

1. Changer `VERSION` dans `app.js` et dans `sw.js`, par petits pas : 0.1, 0.1.1, 0.1.2…
2. Écrire les nouveautés en tête de `nouveautes.js` et de `CHANGELOG.md`, puis leurs traductions. L'app les montre au premier lancement après la mise à jour.
3. `LOT` ne change que si une image change : les téléphones gardent alors leurs images pendant une mise à jour.
4. Lancer `node --test tests/*.test.js`. Sans changement de `VERSION`, les téléphones gardent l'ancienne version. Ajouter à `FICHIERS`, dans `sw.js`, tout nouveau fichier de la page.

## Images

`img/<exercice>_h.webp` et `_f.webp` : une image de 110 × 110 pixels, homme et femme. `anim/` : les 14 images du mouvement sur une feuille de 550 × 330, 5 par ligne ; 28 images sur 550 × 660 quand `catalogue.js` porte `i: 28`. Pour en remplacer une, déposer le nouveau fichier sous le même nom, changer `VERSION`, puis `LOT` dans `sw.js` et `iphone.js` : les tests donnent la valeur attendue. Elles s'agrandissent sans lissage, d'un nombre entier de points de l'écran (`caler()` dans `app.js`).

## Crédits

Police Archivo (licence SIL Open Font License 1.1). Personnages créés avec MakeHuman / MPFB et rendus avec Blender.
