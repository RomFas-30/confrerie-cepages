# La Confrérie des Cépages

Jeu de dégustation à l’aveugle entre amis, hébergé sur GitHub Pages avec Firebase Realtime Database.

## Principe

- L’hôte crée une soirée, déclare sa bouteille et partage le code ou le lien.
- Chaque invité rejoint la soirée et déclare sa bouteille (appellation, domaine et année obligatoires ; cépages libres avec autocomplétion).
- Un bouton « Chercher sur Internet » peut remplir un résumé de la bouteille (Vivino, sinon Wikipedia), affiché à la révélation.
- L’hôte lance la soirée à partir de 2 bouteilles. Chacun clique sur « Je suis prêt ».
- Les vins passent dans un ordre aléatoire. Le propriétaire du vin ne joue pas sur sa bouteille : il peut envoyer un indice, suit le nombre de réponses et rèvèle le vin.

## Réponse d’un participant

- 1 à 3 arômes (au survol, les cépages correspondants s’affichent).
- 1 à 5 cépages, une appellation et une année. Le domaine est optionnel.

## Barème

- Appellation exacte : 5 points ; sinon bonne région : 2 points.
- 1 point par arôme correct, +2 si tous les arômes choisis sont corrects.
- Année exacte : +2. Domaine exact : +2.

## Limites connues

- Les règles Firebase (`database.rules.json`) sont ouvertes : les données d’une soirée sont lisibles et modifiables par quiconque connaît le code. Ne pas y stocker d’informations sensibles.
- Les inscriptions sont fermées après le lancement de la soirée.

## Déploiement

Site statique : fichiers HTML, CSS et JS à la racine. Configurer `js/firebase-config.js` avec les clés Firebase du projet.
