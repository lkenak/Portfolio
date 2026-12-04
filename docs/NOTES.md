# Ce qui dure, ce qui passe — carte du quartier des Arts-et-Métiers

Prototype de rendu, atelier créatif CNAM. Texture : aluminium. Mot : contraste. Image : friche. Contrainte : les représentations.

## Lancer

- **Double-clic sur `index.html`** : fonctionne tel quel. Il faut seulement une connexion internet, pour three.js et les polices.
- `index.html` est **généré** : il embarque les modules JS et les photos. Après toute modification de `dev.html`, `js/` ou `photos/`, relancer `python3 tools/bundle.py`.
- Pour développer : `python3 -m http.server 8765`, puis ouvrir http://localhost:8765/dev.html. Cette version charge les fichiers séparés.
- Mises en scène : un fichier par mode dans `js/modes/` (photo + cartel par défaut, dans la maquette, diptyque, panneau). La photo froissée et le squelette de la friche ont été retirés le 2026-10-23. Le cartel commun est dans `js/cartel.js`.

## Ajouter vos photos

- **À faire sur le terrain** : pour chaque lieu, relever ce qu'il affiche de lui-même, mot pour mot. Le renseigner dans le champ `affiche: { texte, ou }`.

- Déposer `photos/<id>.jpg`, où `<id>` est celui de `data/points.js`. Sans photo, la fiche affiche une case hachurée.
- Paire avant/après : ajouter `avant: "photos/xxx-avant.jpg"` au point. Un curseur de comparaison apparaît alors dans la fiche.
- Les points `a-vous-1` et `a-vous-2` sont des emplacements pour vos photos de tags et de vitrines. Leur position est provisoire : remplacer `lat`/`lon` en faisant un clic droit sur Google Maps puis en copiant les coordonnées.
- L'ordre du tableau donne l'ordre du parcours. C'est le récit : il compte plus que la carte.

## Le dispositif

| Élément | Ce qu'il porte |
|---|---|
| Maquette 3D lisse en alu (bâti OpenStreetMap) | L'image officielle du quartier, propre comme Apple Maps |
| Curseur **Temps** | Froisse la maquette comme une feuille d'alu. Il **ne recule pas** : irréversible |
| Curseur **Lumière** (heure) | Ombres rasantes le soir. Le contraste passe littéralement par la lumière |
| Quartier poli / hors-champ mat | Contraste entre le territoire étudié et le reste |
| Noir = dure · rouge minium = passe · demi-demi = les deux | Un seul accent, la peinture anti-rouille des friches et la bombe des tags |
| Fiche : « Ce que le lieu affiche » puis « Notre lecture » | La contrainte, à deux voix : la parole du lieu (plaque, enseigne, tag, relevés mot pour mot sur place) puis votre lecture. Un jury vous reprochera de parler à la place du quartier si vous ne citez que votre lecture |
| Froissement pondéré par lieu | Le temps froisse fort autour de ce qui passe et à peine autour de ce qui dure |
| Gaîté Lyrique en squelette rouge (`friche: true`) | La friche visible sur la carte, pas seulement dans le texte |

## Avis sur le choix « carte 3D façon Apple »

Bon choix, à une condition : **la retourner contre elle-même.** Une carte Apple Maps, c'est la neutralité lisse et commerciale, soit l'inverse de la friche. Prise au premier degré, elle devient un gadget : le jury retient une « jolie carte » et oublie la thèse. Détournée, la même maquette lisse devient la représentation officielle, et le temps, l'éphémère et les tags viennent la froisser. C'est ce que fait ce prototype.

Les risques restent réels :
- **Effet catalogue.** Les points cliquables ne disent rien sans un ordre de lecture, d'où le parcours numéroté. Si possible, réduire à 8 lieux forts.
- **Une carte montre l'espace, pas le temps.** La thèse porte sur la durée. Le curseur Temps et les paires avant/après compensent ce biais. Le mieux serait de photographier les mêmes vitrines à deux dates.
- **Le contenu fait le travail.** Les photos et les textes comptent plus que la 3D. Ne pas passer plus de temps sur le code.
- **Faits.** Les textes viennent de Wikipédia FR (source indiquée dans chaque fiche). À relire et à recouper. Points incertains : la date d'arrivée de la communauté chinoise rue au Maire, la légende du fiacre au passage de l'Ancre. Aucun lien vérifié entre l'aluminium et un lieu du quartier : le métro Schuiten est en **cuivre**. L'alu reste donc la matière du dispositif, pas une anecdote.

## Autres rendus possibles

1. **Scroll unique, du durable vers l'éphémère.** Une seule rue (Saint-Martin), défilée de Saint-Martin-des-Champs jusqu'aux vitrines barricadées. Le récit est maîtrisé, mais linéaire.
2. **Paires en curseur avant/après.** De 6 à 8 lieux, sur le modèle pierre / contreplaqué / tag. C'est le contraste le plus littéral et le plus léger à produire. Le prototype l'intègre déjà dans les fiches.
3. **Objet physique.** La carte imprimée sur une feuille d'alu, que le public froisse réellement, et des QR codes vers les fiches. Le geste est le plus fort, car la texture imposée devient l'interface. On peut le coupler à cette version web.
4. **Atlas typologique.** Une grille de photos triée par matière (pierre, alu, contreplaqué, bombe). Le filtre « dure / passe » réorganise la grille. Le procédé est fort sur les représentations, mais on perd l'espace.

Recommandation : garder cette carte comme pièce principale et ajouter l'objet physique (3) pour la présentation orale, si vous en avez le temps.

## Références

- Isometric NYC — https://isometric.nyc : un style graphique tient lieu de données 3D.
- OldNYC — https://www.oldnyc.org : un point égale une photo et une légende.
- IGN Remonter le temps — https://remonterletemps.ign.fr : le curseur avant/après.
- Guide psychogéographique de Paris (Debord, 1957) : la carte subjective en fragments.
- Forensic Architecture, « Zineb Redouane » : la 3D comme témoin d'un moment social éphémère.
- visionscarto / Philippe Rekacewicz : une cartographie assumée comme point de vue.
- Archive des Régions Naturelles — https://www.archive-arn.fr : le classement par motifs.

## Données

Bâti, voies et limite du quartier : © contributeurs OpenStreetMap (ODbL), via Overpass le 2026-10-23. Pour régénérer : `python3 tools/build_data.py data-raw/osm.json data/quartier.js`.

## Comparatif Google / gravure (`comparatif.html`)

- Séparation à faire glisser. À gauche, les tuiles photoréalistes Google : il faut une clé API avec « Map Tiles API » activée, saisie dans la page et gardée dans le navigateur. À droite, la maquette rendue en gravure, ou le plan de Turgot de 1739 superposé.
- Ce côté gauche ne peut pas fonctionner sur la version en ligne (claude.ai), qui bloque les requêtes vers Google. Il marche seulement en local.
- Turgot : mosaïque des planches 9, 10, 13 et 14 (Kyoto University, Wikimedia Commons, domaine public), dans `assets/turgot-arts-metiers.jpg`. Le calage se fait par homographie sur 8 repères (`assets/turgot-calage.json`, copié dans `.js` pour le double-clic). Comme la vue de Turgot est cavalière, la superposition reste approximative, à environ 25 px près.
- Orientation des tuiles Google : demi-tour autour de Y, déduit de la documentation de la bibliothèque et pas encore vérifié avec une vraie clé. Le sol est recalé automatiquement par lancer de rayon.

## Fond Google dans la carte principale (validé le 2026-10-23)

- Le menu **Fond** du pupitre propose « Google 3D » ou « Alu ». La clé est demandée une seule fois, puis gardée dans le navigateur. Elle est partagée avec `comparatif.html`.
- Le code est dans `js/google.js`. Dans le quartier, le niveau de détail est forcé à 4 m d'erreur. Rien n'est chargé au-delà de 1,1 km, et l'extérieur est désaturé et assombri. Le froissement du curseur Temps et le filtre Dure / Passe sont recalculés dans le shader des tuiles.
- La page revient seule sur l'alu sans clé, en cas d'échec, et sur la version en ligne claude.ai, qui bloque Google.
- three.js est passé en 0.170, la version exigée par `3d-tiles-renderer` 0.5.3.
- Coût : un chargement de page compte pour une requête facturable, avec 1 000 gratuites par mois. Les tuiles téléchargées pendant une session de 3 h ne sont pas facturées.

## Simplification (2026-10-23, fin de journée)

- Il ne reste qu'une mise en scène : **Photo + cartel** (`js/modes/photo.js`). Les modes maquette, diptyque et panneau sont supprimés, ainsi que le curseur Temps : la carte n'est plus froissée.
- Les **marqueurs sont dessinés dans la scène 3D** (`js/marqueurs.js`, des sprites). Avant, c'étaient des éléments HTML posés par-dessus la carte. Ils sont maintenant rendus dans la même image que Google et ne peuvent plus se décaler pendant un déplacement ou un zoom.
  - Ils sont ancrés sur la surface réelle (rue ou toit) par un lancer de rayon toutes les 1,5 s, et non plus à chaque image.
  - Au survol, une info-bulle affiche le nom ; un clic ouvre la fiche. Une liste de boutons hors écran reste accessible au clavier.
- `TilesFadePlugin` est retiré : il écrasait l'assombrissement hors quartier.

## Visite guidée et retrait de l'alu (2026-10-26)

- **Maquette alu retirée.** La carte ne s'affiche plus qu'avec Google, et la page demande la clé si elle manque. Le lien claude.ai, qui bloque Google, n'a donc plus de carte : il reste figé à la version 7 (avec l'alu).
- **Bouton « Visite guidée »** en haut du pupitre (`js/visite.js`) :
  - d'abord une descente vers le lieu 01 ;
  - puis, pour chaque lieu, un vol rasant à 30 m au-dessus de la chaussée, selon le plus court chemin dans les rues OSM, en 3 à 7,5 s ;
  - à l'arrivée, la fiche Photo + cartel s'ouvre ;
  - les tuiles du trajet suivant se préchargent pendant la lecture de la fiche.
- **Commandes pendant la visite** : « Vers 02 → » (ou → / Entrée), Pause (Espace, pendant un vol), Quitter (Échap). En sortie, la carte se recentre sur le dernier lieu visité.
- Réglages dans `js/visite.js` : `H` (hauteur de vol), `LOOK` (regard devant), `STOP` (arrêt avant le lieu).

## Visite en Street View (2026-10-26)

- **Hyperlapse** (`js/visite.js` et `js/streetview.js`) : l'itinéraire suit les rues OSM. Un point est pris tous les 8 m, puis traduit en panoramas Street View pris par la voiture Google (les photos de particuliers sont écartées). On passe d'un panorama au suivant en fondu enchaîné, à environ 48 m/s. À l'arrivée, la caméra se tourne vers le lieu, puis la fiche s'ouvre. Le vol rasant dans la 3D reste en secours.
- **Testé sur les 11 trajets** : tous passent en Street View, et un panorama indisponible est simplement sauté.
- **Coût** : une visite complète consomme environ 1 700 tuiles Street View (100 000 gratuites par mois, soit environ 55 visites). Les recherches de panoramas et les métadonnées ne sont pas facturées. La carte 3D compte une session par chargement de page.
- **Réutilisation, dans le respect des règles Google** :
  - les identifiants de panorama et les itinéraires sont gardés sans limite dans le navigateur, ce que Google autorise explicitement ;
  - les tuiles et les métadonnées restent en mémoire 1 h, durée fixée par leur Cache-Control : un trajet repassé dans l'heure ne coûte rien ;
  - le jeton de session est réutilisé jusqu'à son expiration.
  - Il est interdit de stocker les images au-delà de cette heure, ou de pré-rendre une vidéo.
- **Compteur** : le pupitre a une section « Consommation API », par mois et propre à ce navigateur. Il compte toute requête de tuiles 3D comme facturée et peut donc surestimer. Le total réel est dans la console Google Cloud.
- Réglages dans `RUE` (`js/visite.js`) : pas d'échantillonnage, vitesse, résolution en mouvement et à l'arrêt.

## Son des lieux (2026-11-06)

- Quand une fiche s'ouvre, le son du lieu est joué : `sons/<id>.mp3`, ou le chemin indiqué dans le champ `son`. Le champ `sonDate: "AAAA-MM"` est facultatif. Le pupitre a un choix **Son : Activé / Coupé**. Code : `js/son.js` ; le lecteur et son oscillogramme sont sous le cartel.
- Tant que l'enregistrement manque, une maquette sonore générée est jouée et signalée comme telle : cloche et bourdon pour ce qui dure, rumeur et bombe pour ce qui passe.
- `tools/bundle.py` embarque les mp3 dans `index.html`.
- À faire : environ 20 s enregistrées sur place pour chaque lieu.
- Une variante « deux voix » (Street View contre photo, mode « voix du lieu ») a été essayée puis abandonnée le même jour. Seul le son a été gardé.

## Photos IA retirées (2026-11-06)

- Les 7 images générées (Midjourney) sont supprimées, ainsi que les champs `ia` et l'avant/après de la Gaîté qui en dépendait. Toutes les fiches affichent maintenant la case « Photo à venir ». Les originaux restent dans `~/ProjetMap-backup-2026-11-06.tgz`.

## Version 2 : nos photos, notre regard (2026-12-01)

**Recentrage décidé par le groupe.** On garde la problématique (ce qui dure, ce qui passe) et le contraste, porté par nos photos en noir et blanc. L'aluminium et la friche sont abandonnés. Le ton visé se situe entre réflexion, art et création.

**Rien n'est effacé, pour la soutenance** : les 12 lieux d'origine (textes Wikipédia, alu, friche) sont dans `data/points-v1-12-lieux.archive.js`. Le projet complet d'avant le changement est dans `~/ProjetMap-backup-2026-12-01.tgz`, les photos IA dans `~/ProjetMap-backup-2026-11-06.tgz`. Les sections ci-dessus restent l'historique de la démarche.

- **Sélection** : 7 photos sur 19, prises le 6 novembre 2026 (Rue boisée, Coworking, Arrêt de bus, Fashion Week, Barricade, Vert-bois, Pavé). L'ordre du parcours suit l'heure des prises de vue, c'est-à-dire notre marche ce matin-là. Écartées en cours de tri : Chemins (simple panneau intérieur du CNAM), Fonte des glaces, Tour & tag (même endroit que Vert-bois), Mosaïque.
- **Une fiche en trois temps** (`js/modes/photo.js`, `js/cartel.js`) :
  1. la carte Google, en couleur, s'éteint en noir et blanc, puis la photo apparaît seule ;
  2. la légende factuelle arrive ensuite (lieu, date, heure), sans adjectif ;
  3. « Notre regard » reste caché jusqu'au clic : le visiteur se fait d'abord sa propre idée.
- **À faire par le groupe** : écrire le champ `regard` de chaque lieu dans `data/points.js` (2 à 4 phrases, au « nous », plutôt « on y voit » que « cela signifie »). Vérifier les positions estimées (Coworking, Barricade, Vert-bois, Pavé n'ont pas de GPS) et la rue de Fashion Week.
- Retirés de l'interface : le filtre Dure / Passe, le cartel d'inventaire, « ce que le lieu affiche ». Les infobulles des marqueurs indiquent le lieu au lieu de « Ce qui dure / passe ».
- Photos dans `photos/<id>.jpg` (1400 px, niveaux de gris). Les originaux sont dans `Téléchargements/photos_projet`.

## Carte : passage à Google 3D Maps (2026-12-01)

- **Pourquoi** : la Map Tiles API renvoie une erreur 403 sur les tuiles 3D (« not available for your account and region »). Depuis le 8 juillet 2025, Google ne fournit plus ces tuiles aux comptes facturés dans l'Espace économique européen. Street View passait encore, mais ces mêmes règles interdisent de l'afficher à côté d'une carte.
- **Solution** : la Maps JavaScript API, avec son composant 3D Maps (`Map3DElement`), c'est-à-dire l'alternative indiquée par Google. Elle fonctionne avec la même clé, y compris en double-clic sur `index.html`. La clé doit avoir « Maps JavaScript API » activée.
- `js/app.js` est réécrit, sans three.js. Les marqueurs numérotés sont ceux de Google. La caméra vole vers le lieu à l'ouverture d'une fiche et revient à la vue d'ensemble à la fermeture.
- **Visite guidée** : un survol en couleur d'un lieu à l'autre, dans la direction de la marche. À l'arrivée, la carte passe en noir et blanc et la fiche s'ouvre. → ou Entrée pour continuer, Échap pour quitter.
- Le logo et les mentions Google sont obligatoires : le pupitre et la barre de parcours ont été remontés pour les laisser visibles.
- L'ancienne carte (`google.js`, `marqueurs.js`, `visite.js`, `streetview.js`, `data/quartier.js`) est gardée pour l'historique mais n'est plus chargée. Le compteur du pupitre compte maintenant les chargements de carte. Le tarif est dans la console Google Cloud.
- **Obscurité hors quartier, rétablie** : un voile sombre (`Polygon3DElement`) est posé à 35 m au-dessus du sol, juste au-dessus des toits. Il est percé de la zone éclairée : le périmètre du quartier, plus un disque de 75 m autour de chaque lieu (le n° 4, Fashion Week, est hors périmètre). Le voile ne fait qu'assombrir : la 3D de Google ne permet pas de désaturer l'extérieur comme le faisait l'ancienne carte. Réglages `VOILE` (opacité) et `H_VOILE` (hauteur) en haut de `js/app.js`. Après avoir déplacé un lieu, relancer `tools/build_limite.py` (shapely requis) pour régénérer `data/limite.js`.
- **Obscurité, 2e version (demande de Hugo)** : les disques autour des lieux sont supprimés, tous les lieux étant de toute façon dans le périmètre. La lumière suit la rue de bordure (périmètre + 12 m). Dix nappes sombres sans parois sont empilées à 35 m de haut. Les cinq premières, sur 75 m, adoucissent la frontière. Les cinq suivantes, de 140 à 800 m, assombrissent de plus en plus avec la distance. Réglages : `FONDU` et `LOIN` (opacités) dans `js/app.js`, distances dans `tools/build_limite.py`.
- **Caméra (2026-12-01)** : la vue d'arrivée montre le quartier entier, centré sur son périmètre, nord en haut. En portrait (mobile), elle est tournée de 90° pour que la longueur du quartier tienne en hauteur, et le pupitre est replié d'office. On ne peut pas reculer au-delà de cette vue (+10 %). La liberté de déplacement dépend du zoom : presque nulle à la vue d'arrivée, jusqu'à environ 170 m autour du quartier une fois descendu près des toits. Fondu de frontière réduit à environ 40 m. Vérifié en simulant molette et glissés : dézoom bloqué à 1 595 m, centre maintenu sur le quartier, déplacement libre une fois zoomé.

### Vue d'arrivée fixée par le groupe (2026-12-01)
Hugo a cadré la vue à la main sur un écran 16:9 : centre 48.866013 / 2.356285, range 1019, tilt 42, heading 0. Elle remplace le cadrage calculé (centre de la bbox, range 1450). Écran moins large (ratio < 1,4) : range 1265. Portrait inchangé. Recul max = range × 1,1.

## Version mobile (2026-12-01) — prioritaire : c'est elle que le public utilisera à la soutenance (QR code)
Soutenance : 5 min en amphi. Courte intro, puis QR code + lien en grand (nom de domaine à brancher), puis la démarche et ce qu'on a appris, pas une démo de la carte (le public teste lui-même, ~20-30 téléphones).
Seuils « téléphone » : largeur ≤ 760 px, ou hauteur ≤ 500 px (paysage). Mêmes seuils en CSS et en JS (`phone`).
- Accueil : la question (masquée sur mobile avant) + « Commencer la visite » / « Explorer la carte librement ».
- Pupitre masqué (il ne revient que si la clé manque) ; son coupé d'office (30 téléphones en amphi) ; bouton Son/Muet en haut à droite.
- Barre du bas pour le pouce (56 px) : bouton central = « ▶ Visite guidée » au repos, n° du lieu en fiche, « Revoir la photo » quand on regarde le lieu sur la carte ; ⌂ = vue d'ensemble / quitter la visite (il n'y a pas d'Échap sur un téléphone).
- Fiche : photo bord à bord, toucher = plein écran, glisser ←→ = photo voisine (indice affiché à la 1re fiche), « Voir le lieu sur la carte », « Notre regard » en 52 px. Paysage : photo à gauche sur toute la hauteur, texte à droite.
- Caméra sur un lieu : altitude 40 m (le sol est à ~35 m) ; à 0, le lieu remontait vers le haut de l'écran.
- Mise en ligne : sans config.js, chaque visiteur devrait saisir la clé. Mettre `config.js` (modèle config.example.js) sur le serveur, clé restreinte au domaine.
Vérifié en headless (390×844, 360×740, 844×390, 1440×900) : pas de débordement, toutes les cibles ≥ 44 px sur téléphone, glisser / revoir / ⌂ / visite OK.

## Mobile v2 : « le récit » (direction A, choisie le 2026-12-01)
Hugo n'a pas aimé la v1 mobile (retouches de la fiche bureau). Démarche : recherche UX (NYT, WaPo, Esri StoryMaps, Mapbox Storytelling, Bloomberg Connects, Apple Maps) + audit par un agent « UI mobile » indépendant → 3 directions maquettées (maquettes/directions-mobile.html : A récit, B feuille à crans, C rail) → Hugo choisit A.
- js/story.js : une photo par écran, comme des stories. Recto = photo + n°, titre, légende ; toucher les bords / glisser = suivante/précédente ; « Notre regard » = verso papier, texte en grand ; entre deux photos, la carte reprend l'écran, vol 2,2 s + grand numéro ; fin = « Et vous, qu'avez-vous vu ? ».
- Portrait : photo (cover) en haut, bandeau papier en bas, ⤢ = photo entière. Paysage : photo carrée à gauche sur toute la hauteur, texte à droite. On peut tourner le téléphone à tout moment (vue d'arrivée recalculée).
- Plan (carte libre) : légende des couleurs à la place du kicker, un seul bouton « Commencer » / « Reprendre · 05 … ». Toucher un repère = vol puis photo.
- Bouton retour du téléphone = ferme le récit (history.pushState), ne quitte plus le site.
- Brouillon : en local (file://) ou ?brouillon, un « regard » vide affiche une note pour le groupe ; en ligne, pas de bouton tant que le texte est vide (idem fiche bureau).
- Pas de son sur téléphone tant qu'il n'y a pas de vrais enregistrements (le bouton n'apparaît qu'avec body[data-sons], à brancher quand sons/ sera rempli).
- Bureau inchangé (fiche + visite).

### Repères en tirages, vue plongeante, recentrage (2026-12-01)
- Repères : la photo en petit tirage (cadre papier, posé de travers, ombre) + étiquette n° (encre = dure, minium = passe, encre soulignée minium = les deux) ; lieu ouvert = cadre minium, plus grand. Dessinés en canvas, passés à Map3D dans un <svg> (un <img> s'affiche à sa taille en pixels, trop grand).
- Pièges Map3D : il ne relit pas l'image d'un repère déjà posé → on pose un repère neuf à chaque changement d'état. Au-delà de ~200 Ko d'image (data URI), « Maximum call stack size exceeded » dans maps3d.js → WebP (PNG 2x sur Safari, ~40 Ko).
- Légende des couleurs retirée (jugée inutile par Hugo).
- Téléphone : vue d'arrivée plus plongeante (tilt 25), centrée à mi-chemin entre le quartier et nos 7 photos (toutes au nord-ouest), altitude 40 m ; paysage range 1500. Bureau inchangé (vue de Hugo, tilt 42).
- Bouton ⌖ « vue d'ensemble » (bas droite, bureau et téléphone) : remet la caméra d'arrivée, sans perdre le lieu « à reprendre ».

## « Notre regard » au dos du tirage (2026-12-01)
- Le regard n'est plus un accordéon : la photo se **retourne** (carte 3D, rotateY) et le texte est écrit au dos du tirage — papier photo clair (même en thème sombre), tampon minium n° / date / heure, filigrane « tirage argentique », signature lieu.
- Markup partagé : `versoHTML()` dans js/cartel.js (passé par ctx), styles `.dos` dans dev.html. Ne pas nommer `.verso` : collision avec `.st.verso` du récit.
- Téléphone (story.js) : bouton « ↻ Notre regard », ou le coin corné en bas à gauche de la photo ; toucher le dos = retourner. Le recto ⇄ verso ne recharge pas la photo (`flip()`). Paysage : la légende remplit la colonne de droite au verso.
- PC (modes/photo.js) : bouton de la fiche, coin corné en bas à droite du tirage, clic sur le dos.
- **Textes en lorem ipsum provisoire** dans data/points.js (longueurs variées pour tester le débordement) : à remplacer.

## 2026-12-03 : 11 photos, textes définitifs, son retiré
- Textes « Notre regard » du groupe dans data/points.js ; ajout de Temple, Façades, Arboricole, Sens unique (ordre = heure EXIF). Façades et Sens unique : positions estimées ; heures manquantes pour les 4 nouvelles.
- **Son retiré** à la demande (lecteur sous la fiche, ligne « Son » du pupitre, bouton mobile, embarquement des mp3 dans bundle.py). `js/son.js` reste dans ~/ProjetMap, non importé (supprimé du dépôt Portfolio).
- Heures : EXIF des originaux (6 nov. 2026, relevé de la 1re session) ; les fichiers de Téléchargements/photos_projet ont été ré-exportés avec une date fausse (22-23 oct.), ne pas s'y fier. Temple 10 h 04, Arboricole 10 h 05, Sens unique 12 h 25, Façades 12 h 37 → ordre chronologique.
- Lieux les plus probables (rue OSM la plus proche du GPS, ou déduction) : Fashion Week rue Notre-Dame-de-Nazareth ; Temple près de République ; Arboricole rue de Turbigo vers rue Volta ; Coworking déplacé côté Sébastopol (1 min avant l'arrêt de bus) ; Sens unique et Façades « abords du CNAM » (vers midi et demi, après la matinée au CNAM).

## Écran « Présenter » (2026-12-03)
- js/presente.js : QR code géant (SVG généré une fois avec segno, aucune dépendance réseau) + « dimitrijevic.fr ». Ouverture : bouton du pupitre, touche Q, URL `#qr`. Fermeture : ×, Échap, Q ; les autres touches sont bloquées tant qu'il est ouvert.
- Vérifié : QR décodé (OpenCV) = https://dimitrijevic.fr en 1920×1080 et 1440×900.

## Carnet de route (2026-12-03, v1 à itérer)
- `carnet.html` (page autonome, pas de bundle) + images dans `carnet/`. Accès : bouton du pupitre, touche C sur la carte, lien en fin de récit (téléphone), URL /carnet.html.
- PC : un écran par étape (scroll-snap), → / Espace / ↓ avancer, ← / ↑ revenir, Échap = carte. Téléphone : page qui défile.
- Contenu : couverture (Hugo, Antoine, Alban, Sofiane) → point de départ (4 mots, tampons dure/passe) → 11 étapes datées → la part de l'IA (réflexion = nous, code = IA) → 6 prompts « ce qu'on a écrit / prompt optimisé » (bouton Copier) → 4 règles d'une bonne consigne → 4 leçons → chiffres + liens.
- Captures de la v7 alu et de la fiche IA refaites depuis l'artifact claude.ai (J84ovgC9…) servi en local ; planche contact des 19 photos (11 gardées nettes).
- La session du 23 octobre n'est plus dans l'historique : le prompt de départ n'a pas été repris tel quel.
- **Version soutenance** (`carnet.html?soutenance`, 8 écrans ≈ 4 min) : couverture → 4 mots → bilan « passé / duré » en un écran → la marche → part de l'IA → 1 prompt (mobile) → 4 leçons → fin. Sections marquées `data-court`, textes alternatifs `data-court-k`. Enchaînement : sur l'écran QR (#qr), → / Espace / Entrée ouvre la version soutenance ; ← sur son 1er écran revient au QR. Le carnet complet (24 écrans, avec le bilan) reste pour les profs.
- 2026-12-03 : la version soutenance n'est plus cachée derrière l'URL : interrupteur **Soutenance (8) | Complet (24)** en haut à droite du carnet (ou touche M), bascule sans recharger, reste sur le même écran (sinon le plus proche avant). `?soutenance` reste l'adresse d'arrivée depuis l'écran QR. Lien « Lire le carnet complet » retiré (remplacé par l'interrupteur).
- 2026-12-03 : correction — aluminium et friche ne sont pas abandonnés : sortis de la DA, ils restent dans nos textes (Arrêt de bus, Arboricole, Façades). Carnet mis à jour (point de départ, bilan, recentrage).

## Soutenance, déroulé final (2026-12-03)
- 3 agents (recherche, jury simulé ~14,5/20, critique du plan) → déroulé 5 min : accroche sur le site (Vert-bois, on retourne la photo) → QR → carnet Soutenance 6 écrans (départ → marche → bilan 3+3 → IA → réponse → QR final). Texte intégral, questions du jury, plan B et corrections proposées : doc « Soutenance — Ce qui dure, ce qui passe » (https://claude.ai/artifact/E5XEkLCZVj9uG6wGwS2a7V).
- `?photo=<id>` ouvre directement une photo (fiche PC, récit téléphone). Vidéo de secours : soutenance/secours-vert-bois.webm (25 s, non déployée).
- Carnet : `data-court="ordre"`, écran « Notre réponse » (phrase provisoire « Ce qui dure, c'est ce qu'on choisit de regarder », à valider par le groupe), écran QR final `.court-only`. Légendes = premier jet IA, corrigées par nous (corrigé dans « la part de l'IA »).

## 2026-12-04 : critique en cinq regards, deux réécritures (à valider par le groupe)
- Critique par 5 agents (photo, philo, UX, dispositif, oral), puis seconde critique après corrections : `docs/critique-2026-12-04/` (`0-SYNTHESE.md`, `1-…5-…md`, `v2-…md`). Notes de départ ≈ 13-14/20 ; après corrections, plafonds annoncés sans le groupe : photo 15-15,5 (N&B et images inchangés), oral 16-16,5.
- Textes : `data/points.js` v4 (archives v2 et v3), champ `soin` (« Qui fait durer ? ») au dos ; Fashion Week → Le Chemiseur, Sens unique → Tournée (ids inchangés). Avant/après : `textes-avant-apres.md`.
- Site : fin de parcours sur PC (`fin()`, `.pc-fin`) au lieu de reboucler ; texte de fin commun `FIN_TXT` (`js/cartel.js`) ; ← désactivé sur la photo 01 ; focus suivi (« Suivante », retour à l'élément d'origine) ; message de panne de carte selon l'appareil ; minium foncé `--minium-txt` pour le petit texte ; crédits « Nos photos : 6 nov. 2026 / Le fond : la ville selon Google, des images sans date ».
- Téléphone : ligne du temps réelle (traits placés à l'heure de chaque photo, 8 h 57 → 12 h 37) ; le vol est une horloge (durée selon l'écart réel, l'heure défile) ; pas de vol sans carte ; photo calée en bas en portrait.
- `index.html` n'embarque plus les photos (88 Ko) ; vignettes `photos/v/` (160 px) ; `index-horsligne.html` pour le plan B (gitignore).
- Carnet : écran 03 « Qui fait durer ? » (triptyque), section « 4 déc. Relire contre nous-mêmes » (Ukeles, la question appliquée au site), écran IA honnête (la question vient de la critique de l'IA), réponse + phrase dialectique.
- Tests : Playwright local sans clé Google (la carte affiche son message de panne) ; PC 1440×900, téléphone 390×844 et 844×390 ; aucune erreur JS.

## Après la soutenance (décembre 2026)
- Dépôt ouvert à l'enseignante. Retirés (restent dans l'historique git) : `docs/SOUTENANCE.md` et son archive du 3 déc., `docs/soutenance-rapports-agents.md`, les rapports d'oral `critique-2026-12-04/5-soutenance.md` et `v2-5-soutenance.md`, la vidéo `soutenance/`. README réécrit en guide du dépôt. Puis retirés aussi : les critiques `docs/critique-2026-12-04/` (dont `textes-avant-apres.md`). `HISTORIQUE-DEMANDES.md` réécrit proprement (orthographe, sans messages techniques ni clés). Carnet : changer de version (Soutenance / Complet, touche M) repart toujours du premier écran.
