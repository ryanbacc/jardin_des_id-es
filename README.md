# Jardin d'idées

App mobile (390×844) pour une séance du soir : se concentrer, déposer ses pensées, les relier, puis s'évader.

## Lancer
1. Ouvrir `index.html` dans Chrome, Edge ou Firefox (double-clic suffit).
2. Vue mobile : F12, puis mode appareil (Ctrl+Maj+M).

## Installer comme application
1. Publier le dépôt avec GitHub Pages (Settings › Pages › branche `main`, dossier `/`).
2. Ouvrir l'adresse Pages dans Chrome (ordinateur ou Android), puis menu › « Installer Jardin d'idées » (ou « Ajouter à l'écran d'accueil »). Sur iPhone : Safari › Partager › « Sur l'écran d'accueil ».
3. Après la première ouverture, l'app marche hors ligne (`sw.js`). À chaque mise à jour, changer `VERSION` dans `sw.js`.

L'installation ne marche pas depuis un fichier ouvert en double-clic : Chrome exige une adresse https.

## Parcours
1. **Accueil** : un paysage terrestre la nuit ; toucher n'importe où : on met l'œil au télescope, le champ se resserre et s'ouvre sur le ciel.
2. **Les mots** : le ciel respire en fond (4 s inspiration, 6 s expiration). Chaque mot tapé ou dessin devient une étoile. Glisser une étoile sur une autre les relie. Appui long : laisser partir une étoile.
3. **Valider** : vue au télescope. Le champ circulaire vise la constellation et grossit, puis le grossissement baisse jusqu'à la vue de la Terre, et l'oculaire s'ouvre. La forme de la constellation ne change pas ; la constellation reste dans le ciel, au-dessus d'un paysage né des mots. L'étoile la plus reliée brille plus fort. La constellation est enregistrée aussitôt. « Modifier » revient aux mots (la même constellation est mise à jour) ; « Nouvelle constellation » repart d’un ciel vide.
4. **Mes constellations** : chaque constellation, et « Revoir les paysages » pour revoir les paysages. « Sélectionner » permet de cocher des nuits puis de les supprimer (deux appuis pour confirmer). Une nuit ouverte a aussi un bouton « Supprimer ».
5. **♪** (en haut) : musique d’ambiance générée en direct (nappes lentes, et vagues qui montent à l’inspiration et se retirent à l’expiration), coupée par défaut. Le choix est mémorisé.
6. **?** (en haut) : l'aide.

## Plan-séquence
Un seul mouvement, sans coupure, comme au télescope : la Terre (accueil), le ciel (les mots), puis le recul jusqu’au sol, où la constellation brille au-dessus d’un paysage né des mots.

## Saisie
Propositions de mots pendant la frappe : vos mots des nuits passées d'abord (✦), puis un dictionnaire de 6 000 mots français.

## Paysages
mer, forêt, sommets, grand nord, désert, braise, ville endormie, cosmos, collines douces.
Les mots-clés de chaque paysage sont dans `themes()` (`app.js`). Sans mot reconnu, le paysage est choisi à partir des mots eux-mêmes (toujours le même pour les mêmes mots).

## Données
Dans le navigateur (localStorage, clé `jardin-nuits`). Elles ne passent pas d'un navigateur à l'autre.

## Fichiers
- `index.html` : page hôte (polices Google Fonts, repli système hors ligne).
- `app.js` : toute l'app (Preact + htm, sans build).
- `vendor/` : htm 3.1.1 + Preact 10 (Apache-2.0 / MIT).
