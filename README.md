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

## Notation de fin de manche

- Après la révélation, chaque joueur (sauf le propriétaire du vin) note le vin de 0 à 10 : note globale, qualité/prix, nez et goût, avec un commentaire facultatif.
- Les moyennes et les commentaires sont visibles par toute la table. Ces notes ne comptent pas dans le score du jeu.
- Le classement final affiche la note moyenne de chaque vin.

## Archive

- Les notes et les vins révélés restent enregistrés dans Firebase (`soirees/CODE`).
- La page `historique.html` liste les soirées jouées sur l’appareil et permet d’ouvrir une soirée avec son code : classement, moyennes, notes et commentaires de chacun.
- Un export CSV (séparateur point-virgule) est disponible pour chaque soirée.
- Les vins non révélés ne sont jamais affichés dans l’archive.

## Limites connues

- Les règles Firebase (`database.rules.json`) sont ouvertes : les données d’une soirée sont lisibles et modifiables par quiconque connaît le code. Ne pas y stocker d’informations sensibles.
- La liste « Mes soirées » est mémorisée dans le navigateur : sur un autre appareil, il faut saisir le code de la soirée.
- Les inscriptions sont fermées après le lancement de la soirée.

## Déploiement

Site statique : fichiers HTML, CSS et JS à la racine. Configurer `js/firebase-config.js` avec les clés Firebase du projet.
