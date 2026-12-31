/* clair ou sombre selon le téléphone, dès le premier affichage puis à chaque changement */
const choixNuit = matchMedia('(prefers-color-scheme:dark)');
function theme() { document.documentElement.classList.toggle('nuit', choixNuit.matches); if (window.teinterEcran) teinterEcran(); }
theme(); choixNuit.addEventListener('change', theme);
