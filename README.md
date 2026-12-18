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
3. **Valider** : vue au télescope, recul jusqu'à la Terre ; la constellation brille au-dessus d'un paysage né des mots. Elle est enregistrée aussitôt. En bas : « Nouvelle constellation », « Modifier », « Image ».
4. **Mes constellations** : icône en haut à droite (à côté de ♪ et ?). Liste par mois ; la flèche ‹ revient à la constellation en cours. Une constellation ouverte : Modifier (bandeau « Modification » + Annuler ; la constellation en cours est gardée de côté), Revoir les paysages, Image, Supprimer. « Sélectionner » pour en supprimer plusieurs. Chaque suppression propose « Annuler » pendant 6 s.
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

Plein écran : le ciel occupe toute la hauteur. Quand le clavier s'ouvre, la barre de saisie monte avec lui et le champ d'étoiles glisse ; la page ne défile pas. Son coupé par défaut (icône ♪ barrée).

Exporter : dans « Mes constellations », bouton « Exporter ». Fichier Markdown daté (mots, liens, paysage, mots qui reviennent) à donner à une IA, ou JSON brut. Pas d'images. Le fichier reste sur l'appareil.

Étoiles à cueillir : pendant la saisie, une quarantaine de mots d'état flottent dans le ciel, du plus calme (haut) au plus chargé (bas). Un toucher en fait une étoile. Le bouton ✦ à gauche du champ les affiche ou les masque. Les mots que l'on utilise souvent passent devant ; ses propres mots fréquents apparaissent en pastilles.

Le ciel de ce soir : curseur facultatif à la fin (clair → orageux, 0 à 100). Le paysage se couvre en direct. Valeur ajoutée à l'export.

Mon ciel : onglet Ciel / Liste dans « Mes constellations ». Toutes les constellations sur une carte qui grandit ; toucher une étoile allume ses retours.

Retour sur soi : une fois par mois, à l'ouverture, une carte résume le mois précédent (mots qui reviennent, ciel par semaine). Aucune notification.

Lisibilité : les mots se poussent doucement pour ne pas se chevaucher (faible déplacement). Le champ dézoome tout seul quand les mots débordent ; pincement à deux doigts ou molette pour zoomer, « Tout voir » pour revenir au cadrage auto. La constellation finale grandit avec le nombre de mots, et les étiquettes s'écartent si elles se touchent.

Retirer un mot : appui long dessus, puis « Retirer ». Disposition (bouton en haut à gauche pendant la saisie) : mots flottants ou fixes, et rangement en cercle, spirale ou nuage, appliqué une fois puis ajustable à la main.
