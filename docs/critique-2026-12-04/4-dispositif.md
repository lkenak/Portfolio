# La forme fait-elle sens ? Direction artistique et dispositif de « Ce qui dure, ce qui passe »

*Regard d'atelier (M2 Infocom, CNAM). Je juge la direction artistique et le sens du dispositif, pas l'ergonomie. Sources : captures du site en ligne (PC, téléphone, carnet), `docs/CONTEXTE.md`, `docs/NOTES.md`, `carnet.html`, `carnet/*.jpg`, `js/cartel.js`, `data/points.js`, `data/limite.js`.*

---

## 0. Verdict d'entrée

Le site est **soigné, sobre, cohérent graphiquement**, et il contient trois ou quatre gestes formels réellement intelligents. Mais son dispositif central (carte 3D Google, vol de caméra, récit en stories) a été **adopté pour des raisons d'usage ou de contrainte, puis jamais repensé à partir de la question**. Résultat : le temps est *dit* (dans les textes, les heures, le carnet) bien plus qu'il n'est *mis en forme*. Et l'écart le plus riche du projet, celui entre le temps lisse de Google et le matin agité du 6 novembre, est là, à l'écran, sans que le site en fasse quoi que ce soit. Le carnet le nie même : il range Google 3D sous « La vraie ville en 3D ».

---

## 1. Inventaire des choix formels et de ce qu'ils signifient

### 1.1 La vue Google 3D
- **Ce qu'elle est** : une photogrammétrie, c'est-à-dire un maillage texturé reconstitué par une machine à partir de prises de vue aériennes faites à une date que Google ne donne pas. Sur `tel-03-vol`, on voit nettement les façades fondues, les toits mous, les arbres en pâte : c'est une **représentation**, et une représentation qui a ses défauts.
- **Ce qu'elle montre** : une ville sans passants, sans événement, sans barricade, sans vitrine brisée. Un **présent éternel et sans date**. Sur les captures, les vitrines de la rue boisée ne sont pas murées et l'abribus n'est pas éventré.
- **Ce que le site en fait** : rien de conscient. Le carnet écrit : « La vraie ville en 3D » (colonne « Ce qui a duré ») et « Google 3D : dure / Gravure : passe ». C'est le contresens central du projet, parce que **la contrainte imposée est précisément « les représentations »**. Google n'est pas la vraie ville. C'est la représentation la plus puissante et la plus normative qui existe aujourd'hui, celle que tout le monde prend pour le réel.
- **Superposer le temps de Google et le temps de la marche ?** Le site le fait sans le vouloir : il pose des tirages du 6 novembre (ville abîmée, protégée, en attente) sur une ville captée à une autre date, intacte. **C'est la thèse du projet à l'état brut**, mais rien ne la signale au visiteur : pas de date du fond, pas de mention du décalage, pas de jeu avec. Le visiteur reçoit Google comme un simple décor.
- **Un vrai bon geste, quand même** : à l'ouverture d'une photo, la carte **passe de la couleur au noir et blanc** (captures `pc-02-*`, `pc-04-visite-*`). C'est le meilleur moment formel du site : on quitte le temps de Google (couleur, continu, machinique) pour entrer dans le temps de la marche (N&B, daté à la minute, humain). Encore faut-il le nommer, le travailler et l'assumer comme un passage d'un temps à l'autre. Pour l'instant, c'est un effet de mise en avant de la photo.

### 1.2 L'obscurité hors du quartier
- **Ce qu'elle signifie** : la lumière de l'attention (« Ce qui dure, c'est ce qu'on choisit de regarder », dit leur réponse provisoire). C'est cohérent : on éclaire ce qu'on regarde, le reste sombre dans le hors-champ. Le fondu progressif avec la distance est juste (un projecteur, pas une découpe).
- **La limite** : la lumière suit le **périmètre administratif** (quartier n° 9), pas **la marche**. Or la marche est, selon leurs propres mots, « le cœur du projet ». Le trajet réel du 6 novembre n'est dessiné nulle part sur la carte. La lumière éclaire la circonscription de la préfecture, pas le chemin du groupe. Une fois encore, on éclaire une représentation officielle en croyant éclairer son propre regard.

### 1.3 Les repères en petits tirages posés de travers
- **Bon choix.** Des photos N&B jetées sur une maquette en couleur : on retrouve le geste de la table d'atelier, des tirages étalés sur un plan. Deux régimes d'image (photo humaine contre rendu machine) se touchent physiquement. C'est le choix le plus juste du site sur la contrainte « les représentations ».
- **Le problème** : six positions sur onze sont estimées (pas de GPS). La carte affiche une précision au mètre qu'elle n'a pas. C'est un détail, mais il touche la question des représentations : la carte « fait vrai ». Signaler les positions incertaines (un tirage légèrement flou, un repère sans pied) serait plus honnête et plus intéressant.
- **Le code couleur des étiquettes** (encre = dure, minium = passe, souligné = les deux) est **illisible pour le visiteur** depuis que la légende a été retirée, et six lieux sur onze sont « les deux ». Le code existe dans les données, pas dans l'expérience. En l'état, il est décoratif.

### 1.4 Le tirage recto/verso
- **Le geste est juste.** Retourner un tirage, c'est le geste de l'archive familiale : au dos, on écrit la date, le lieu, qui est sur la photo. Séparer le fait (recto, légende sans adjectif) de l'interprétation (verso, « Notre regard ») est une **éthique de la forme** claire, défendable en soutenance. Le visiteur se fait son idée avant de lire la leur. C'est le meilleur choix éditorial du projet.
- **Juste ou nostalgique ?** Les deux, et c'est là qu'il faut être exigeant. Les photos sont vraisemblablement prises au téléphone (le GPS figure dans l'EXIF de certaines), en N&B numérique, au format carré. Or le dos du tirage porte un **filigrane « tirage argentique »** (`js/cartel.js`, `.dos`, visible sur `tel-02-photo08-verso`). **C'est faux, littéralement.** Un projet dont la contrainte est « les représentations », et dont la règle morale est « le fait d'abord », appose sur ses images une mention matérielle mensongère. C'est le cœur du problème de la nostalgie : on emprunte l'aura de l'argentique (lenteur, durée, unicité) pour des images numériques d'un matin. Soit on retire la mention, soit on en fait un sujet (« tirage numérique, simulé » : la photo qui se déguise pour durer).
- Le dos est par ailleurs **trop propre** : papier immaculé, texte composé en Archivo. Un dos de tirage porte du crayon, des ratures, une écriture. Ici, le verso a la voix d'un cartel de musée, ce qui contredit le « nous » des textes.

### 1.5 Le tampon, le filigrane, la signature
- **Le tampon minium** (n°, date, heure) est le geste de l'institution qui enregistre, inventorie, archive. Lecture possible et forte : *archiver, c'est faire durer*. Le groupe tamponne son propre regard comme l'État a « conservé et restauré » la fontaine du Vertbois « suivant le vœu des antiquaires parisiens » (photo 08). Si c'est voulu, c'est brillant. Mais rien ne dit que ce soit pensé : c'est plutôt l'accessoire d'ambiance « papier photo ».
- **La signature** : « — Arrêt de bus, Boulevard de Sébastopol ». Le texte du groupe est **signé par le lieu**. C'est exactement ce que le groupe reprochait à l'ancien cartel (« il parlait à la place du quartier »). Le verso dit « nous », mais il est signé du nom de la rue. Il faut trancher : signer du groupe (initiales, « H., A., A., S. ») ou assumer que le lieu « répond ».
- **Le filigrane** : voir 1.4. À supprimer ou à retourner contre lui-même.

### 1.6 Le vol de caméra
- **Ce qu'il signifie objectivement** : le survol, le point de vue du drone, de l'urbaniste, du promoteur ou de la publicité immobilière. C'est l'inverse exact de la marche, qui se fait au ras du trottoir, au pas, à hauteur d'homme. Les photos sont prises à hauteur d'œil, et le dispositif les relie par un regard aérien.
- **Ce qu'il efface** : le temps. Le vol dure 2,2 s entre 9 h 58 et 9 h 59 comme entre 10 h 48 et 12 h 25 (une heure trente-sept au CNAM, invisible). La transition, qui pourrait être **le lieu du temps qui passe**, est un temps mort spectaculaire. Le grand numéro « 03 » au centre de l'écran relève du générique de série.
- La piste abandonnée du **Street View accéléré** était, paradoxalement, plus juste : elle restait au sol et suivait les rues. Elle a été perdue pour raison réglementaire, et le survol l'a remplacée par défaut, pas par choix de sens.

### 1.7 Les stories
- **Ont-ils pensé l'éphémère ?** Non. Le carnet le dit franchement : la direction A a été choisie après une veille UX (NYT, StoryMaps, Bloomberg Connects) pour des raisons d'ergonomie dans un amphi. « Comme des stories » y est une référence d'usage, pas une référence de sens.
- **Ce que la forme dit malgré eux** : la story est *la* forme de l'éphémère numérique (24 h puis disparition), avec ses barres de progression qui égrènent le temps. Utiliser cette forme pour des images qui, elles, restent et sont « tamponnées » crée une ironie forte. C'est même une contradiction féconde, à condition de l'exploiter. Ici, les onze segments sont égaux : la barre compte des photos, pas des minutes. La forme la plus temporelle du web est vidée de son temps.

### 1.8 Le minium contre le noir
- **Le choix de départ** : le minium est la couleur de l'apprêt antirouille, la peinture qui protège le métal. C'est donc **la couleur de ce qui fait durer**. L'assigner à « ce qui passe » (titre, étiquettes, colonne barrée du carnet) est, au premier degré, une **inversion**.
- **Le second degré, qui sauverait tout** : le minium est une *couche provisoire*, un apprêt destiné à être recouvert. Il passe pour que le métal dure. C'est exactement ce que montre la photo 01 : l'aggloméré vissé sur les vitrines, provisoire, protège ce qui doit durer. *Ce qui passe protège ce qui dure.* Si le groupe formule cela, le minium devient le concept chromatique du projet. S'il ne le formule pas, c'est un rouge « éditorial » de plus (le rouge des affiches suisses, de Libération, de tout portfolio de graphiste en 2026).
- Le noir/blanc/papier (#e6e5e1) avec un seul accent est maîtrisé, sans faute de goût. Il est aussi très attendu.

### 1.9 Le carnet barré, « Ce qui est passé / Ce qui a duré »
- **C'est l'objet le plus intelligent du projet.** La thèse est appliquée au projet lui-même : neuf pistes barrées en minium, huit éléments restés. La forme (la rature) incarne le sens (ce qui est passé reste lisible sous le trait, comme un palimpseste). Les tampons « Écran : passe / Textes : dure » sur les mots imposés sont drôles et justes.
- **Les faiblesses** : la colonne « duré » contient « La vraie ville en 3D » (voir 1.1) et « Le récit sur téléphone ». Ces éléments n'ont pas « duré », ils sont simplement la version actuelle. Six semaines ne suffisent pas pour savoir ce qui dure. La symétrie passé/duré est en réalité une symétrie *abandonné/gardé*. C'est honnête comme bilan de projet, moins comme pensée du temps.
- La partie « prompts » (6 écrans) est hors sujet pour la direction artistique. Elle sert l'évaluation pédagogique, mais elle dilue le carnet en tutoriel.

### 1.10 L'écran QR
- Neutre, fonctionnel, très bien exécuté (le point minium de « dimitrijevic.fr » est une jolie signature). Il ne porte aucun sens et n'a pas à en porter. Une remarque tout de même : le projet collectif est hébergé sous un nom propre. Ce n'est pas un problème de direction artistique, mais un jury peut le relever.

---

## 2. Cohérences et contradictions

### Là où la forme redouble le fond
1. **Couleur → noir et blanc à l'ouverture d'une photo.** Changer de régime d'image, c'est changer de temps. C'est le geste le plus juste du site.
2. **Recto factuel / verso interprétatif.** Une éthique de lecture (le fait, puis le regard) rendue par un geste physique.
3. **Le carnet barré.** La question appliquée à sa propre fabrication, avec la rature comme forme du passé encore lisible.
4. **Les tirages posés sur la 3D.** Deux représentations qui se touchent, la photo humaine et le rendu machine.
5. **L'obscurité progressive.** L'attention comme lumière, ce qu'on choisit de regarder.

### Là où la forme contredit le fond
1. **« La vraie ville en 3D »** face à la contrainte « les représentations ». C'est le contresens majeur.
2. **Le vol aérien face à la marche.** Le dispositif relie des images prises au sol par un regard de drone, et efface le temps réel entre les prises.
3. **Le filigrane « tirage argentique »** face au « fait d'abord ». Le support ment sur sa propre nature.
4. **Le N&B « intemporel » face aux traces d'hier soir.** Le noir et blanc transforme les vitrines brisées et les panneaux d'aggloméré en Atget ou en 68 : il fait *durer* ce qui *passe*, il esthétise l'événement. C'est peut-être la vraie réponse à la question (*la photo est ce qui fait durer ce qui passe*), mais le groupe ne la formule pas, alors que c'est la phrase qui manque à leur soutenance.
5. **Une carte qui fige face à un sujet qui passe.** Rien sur la carte ne change, ne s'use, ne vieillit. Ni le fond, ni les repères, ni la visite d'un visiteur à l'autre.
6. **Le minium (antirouille) assigné à « passe »**, sans que le paradoxe soit formulé (voir 1.8).
7. **La signature du lieu sous le texte du groupe** (voir 1.5).

### Là où la forme est neutre ou décorative
- Le code couleur des étiquettes, sans légende (1.3).
- Le grand numéro pendant le vol.
- Le tampon, tant qu'il n'est pas pensé (1.5).
- Le pupitre PC avec la ligne **« Consommation API »** visible du public : c'est un artefact de développement dans l'interface publique, qui casse la fiction du tirage et du carnet.

---

## 3. Le trivial : ce qui « fait projet étudiant »

- **La grammaire « web narratif 2020-2026 » appliquée sans nécessité** : barres de progression en haut, « Commencer · 11 photos · 5 min », toucher les bords pour avancer, gros numéro sur le vol, scroll-snap plein écran dans le carnet. Chaque élément est bien fait, mais l'ensemble est une **interface de média**, pas une forme d'auteur.
- **L'« éditorial brutaliste »** : Archivo condensé extra-gras en capitales, IBM Plex Mono en petites capitales espacées pour les métadonnées, fond papier gris chaud, un seul rouge. C'est l'uniforme 2024-2026 des portfolios de designers et des projets de master. C'est propre, mais ce n'est pas une signature. Une défense est possible (la mono comme voix de l'inventaire, de la machine, de l'archive), mais elle n'est pas formulée.
- **« Et vous, qu'avez-vous vu ? »** invite à participer, alors que le dispositif est **fermé** : le visiteur ne peut rien déposer, rien laisser, rien changer. La question finale promet ce que la forme refuse.
- **Le tampon et le coin corné** : des accessoires « papier » de skeuomorphisme décoratif, déjà vus dans mille sites « carnet de voyage ».
- **La carte 3D Google elle-même**, prise au premier degré, relève du « wow » technique. C'est ce que leur propre note du 23 octobre redoutait : « le jury retient une jolie carte et oublie la thèse ». Le diagnostic était juste, et le remède (*la retourner contre elle-même*) a été abandonné avec l'alu sans être remplacé.

---

## 4. Les mots imposés : aluminium et friche

**Le constat, image à l'appui (`carnet/alu.jpg`)** : la capture de la v7 montre une maquette OSM gris clair, mate, lisse. Elle ressemble davantage à de l'argile grise qu'à de l'aluminium (aucun reflet, aucune brillance). **Le froissement n'est jamais montré**, ni dans le carnet ni ailleurs : il est seulement raconté (« un curseur Temps froissait la feuille d'alu, sans retour possible »). Le jury ne verra donc jamais la seule idée formelle du projet qui incarnait le temps.

**Était-ce une perte ?** Oui, et je le dis nettement : **le curseur qui ne recule pas était la seule forme du projet où le temps était une opération irréversible accomplie par le visiteur.** C'est rare et précieux dans une interface numérique, où tout est réversible par nature (Ctrl+Z, bouton retour, rechargement). Avec ce curseur, la forme *pensait* l'irréversible : on ne pouvait pas « défroisser ». Sa parenté avec *Agrippa* (William Gibson, 1992, le poème sur disquette qui se chiffre après une seule lecture) en dit la valeur.

**Mais l'abandon était défendable** : la maquette parlait du quartier sans le groupe, et sur 12 lieux tirés de Wikipédia. Le recentrage sur la marche et les photos était le bon choix de contenu. L'erreur est d'avoir jeté **le principe** (l'irréversible dans l'interface) avec **le matériau** (la maquette alu).

**Le carnet suffit-il à les réintégrer ?** Non :
- Dans les textes, les mots sont **posés comme des cases à cocher** : « Comme l'aluminium froissé, ce verre ne reviendra pas en arrière » (Arrêt de bus) se défend, parce que c'est la même idée d'irréversible ; « On pense à l'aluminium » (Façades) relève du tampon de conformité ; « l'inverse d'une friche » (Arboricole) est une pirouette par la négative. Un jury le verra.
- Le carnet *raconte* l'alu, il ne le *montre* pas en action.

**Ce qui suffirait, à peu de frais** :
- Une **boucle vidéo de 5 s du froissement** dans l'écran « Une maquette en aluminium » du carnet (l'artifact v7 existe encore). Coût : 1 à 2 h.
- Pour l'oral : **une feuille d'alu imprimée de la carte, froissée devant le public**, ou tenue déjà froissée. Le mot imposé redevient un geste, à la seconde où se joue l'attention du jury. Coût : une demi-journée, et c'était déjà dans leurs « idées en réserve ».
- **Réinjecter le principe d'irréversibilité dans le site actuel** (voir l'idée B ci-dessous) : c'est la vraie réintégration.

La **friche**, elle, est réellement perdue visuellement (le squelette rouge de la Gaîté Lyrique a disparu avec la v1). Mais on peut soutenir que les photos 01, 03 et 07 montrent des *friches de l'instant* : des vitrines désaffectées pour une nuit. C'est un argument à formuler à l'oral, pas une forme à réinventer.

---

## 5. Références (seulement ce qui sert)

- **Clement Valla, *Postcards from Google Earth* (2010-)** : les ponts fondus et les façades molles de la photogrammétrie Google, collectionnés comme autant d'aveux que le modèle *n'est pas* la ville. C'est la référence qui corrige « La vraie ville en 3D ».
- **Jon Rafman, *The Nine Eyes of Google Street View* (2008-)** et **Michael Wolf, *A Series of Unfortunate Events* (2010)** : la machine de Google capte parfois l'événement par hasard (une arrestation, une chute) dans son présent sans fin. Ici, c'est l'inverse : Google ne voit **aucun** événement, et ce sont les photos du groupe qui l'apportent. Le dispositif est un *anti-Rafman* sans le savoir. **Doug Rickard, *A New American Picture* (2010)** pose la question de qui regarde, de quelle hauteur, et pour qui.
- **Georges Perec, *Lieux* (projet 1969-1975)** : douze lieux parisiens décrits chaque année, une fois sur place et une fois de mémoire, les textes scellés dans des enveloppes datées. Le but était de saisir le vieillissement des lieux, de l'écriture et de la mémoire. C'est **le modèle exact** d'un recto in situ et d'un verso réflexif, répétés dans le temps. Voir aussi ***Tentative d'épuisement d'un lieu parisien* (1974)** pour le relevé horodaté de « ce qui se passe quand il ne se passe rien ».
- **Rephotographie** : **Camilo José Vergara, *Tracking Time*** (les mêmes façades américaines photographiées pendant des décennies), **Mark Klett, *Third View***, et **Ed Ruscha**, qui refait Hollywood Boulevard en 1973 puis en 2004. Ce sont des références pour l'idée A.
- **Eugène Atget** : le Paris qui va disparaître, en documents. Le N&B du groupe tire leurs images vers lui, ce qui est une force à assumer ou une nostalgie à surveiller.
- **Forensic Architecture** (déjà cité dans leurs notes de v1) : on synchronise l'horodatage des images avec un modèle 3D pour reconstituer un événement. C'est **la méthode qu'ils ont sous la main et qu'ils n'utilisent pas** : photos horodatées à la minute, modèle 3D, événement (la nuit du 5 au 6 novembre).
- **Web-documentaire *Gaza/Sderot* (Arte, 2008)** : le temps synchronisé comme principe de navigation. **Sophie Calle** pour le protocole (marche, heures, contrainte) et la part autobiographique.
- **William Gibson, *Agrippa* (1992)** : l'irréversible dans un support numérique. C'est la référence pour défendre le curseur alu, et l'idée B.

---

## 6. Deux idées formelles fortes et réalisables

### Idée A. « Deux horloges » : faire apparaître le temps de Google face au temps de la marche
**Principe** : rendre visible le décalage que le site montre déjà sans le dire.
1. Sur la vue d'ensemble, une ligne discrète en mono : *Fond : Google, images non datées · Photos : 6 nov. 2026, 8 h 57 – 12 h 37.* Le mot « non datées » suffit à faire de Google une représentation, un autre temps. En option, l'**API de métadonnées Street View** (gratuite, elle renvoie l'année et le mois du dernier passage de la voiture) permettrait d'écrire au pied de chaque tirage : *Google est passé ici en mai 2024 ; nous, le 6 novembre 2026 à 9 h 59.* Il faut être honnête : c'est la date de Street View, pas celle du maillage 3D, et il faut vérifier les conditions d'usage pour un affichage texte seul.
2. **Pendant le vol**, remplacer le grand numéro par l'**horloge de la marche qui tourne** : 9 h 58 → 9 h 59 en un éclair, 10 h 48 → 12 h 25 plus longuement, avec la mention « 1 h 37 au CNAM ». Le vol cesse d'être un temps mort et devient le temps qui passe.
3. **Barre des stories proportionnelle au temps** (8 h 57 → 12 h 37) au lieu de onze segments égaux : on voit les grappes (9 h 58-10 h 05, 10 h 45-10 h 48) et le grand trou de midi. La forme de l'éphémère retrouve son temps.

**Coût** : une demi-journée à une journée de développement pour 2 et 3, une heure pour la ligne de 1, un peu plus avec l'API Street View. **Risque faible**, aucune donnée nouvelle. **Gain** : la forme pense enfin le décalage entre les deux temps, et la contrainte « les représentations » devient visible à l'écran.

### Idée B. « Un mois après » : retourner sur place, et laisser le temps abîmer le site
**Principe** : refaire les onze photos, même cadrage, dans l'ordre de la marche, une matinée avant la soutenance (nous sommes le 4 décembre). Le panneau d'aggloméré est-il retiré ? L'abribus réparé ? Le « J'ai faim » effacé ?
- **Forme** : un **second tirage, plus petit, glissé sous le premier** (posé de travers, légèrement décalé). On le découvre en soulevant le premier, ou au verso, sous le texte, avec un second tampon : *Revu le 5.12.2026 · 9 h 02*. Si rien n'a changé, c'est la réponse : *ça a duré*. Si tout a changé, c'est la réponse : *c'est passé*. **Le projet cesse de dire le temps et commence à le mesurer**, à la manière de Perec dans *Lieux* et de la rephotographie.
- **Variante irréversible, qui réintègre le principe alu** : chaque tirage regardé **pâlit un peu pour ce visiteur** (localStorage, un pourcentage d'opacité ou un léger voile jaune à chaque ouverture), sans retour possible. On use les images en les regardant, comme une épreuve laissée au soleil. La question finale « Et vous, qu'avez-vous vu ? » prend alors un sens : ce que vous avez vu, vous l'avez usé.

**Coût** : une matinée de terrain (deux à quatre personnes, deux à trois heures en se répartissant les lieux) et deux à quatre heures d'intégration. Un champ `apres` dans `data/points.js` suffit ; les premières versions avaient déjà un champ `avant` avec un curseur de comparaison. La variante « pâlir » coûte deux à trois heures. **Le risque est surtout de calendrier**, pas technique. **Gain** : c'est la seule idée qui donne au projet une seconde date, c'est-à-dire *du temps* au sens propre. C'est la plus forte, et celle que je recommande en priorité.

*(En complément, à coût presque nul : retirer le filigrane « tirage argentique », signer le verso du groupe, cacher « Consommation API » au public, renommer « La vraie ville en 3D » en « La ville selon Google », et formuler le paradoxe du minium à l'oral : ce qui passe protège ce qui dure.)*

---

## 7. Note : **12 / 20** (direction artistique et sens du dispositif)

Une exécution graphique propre et maîtrisée, et quatre gestes réellement signifiants : le passage couleur → N&B, le recto factuel / verso du regard, les tirages posés sur la 3D, le carnet barré. Mais le dispositif central (Google 3D, vol, stories) est **subi ou emprunté, jamais retourné vers la question**. Le temps est dit et non formé, et le contresens « La vraie ville en 3D » touche directement la contrainte « les représentations ». Avec l'idée A ou l'idée B, le projet passerait à 14 ou 15 sans rien changer à son esthétique.

---

## 8. Accords et désaccords avec les collègues

- **Accords forts.** Nous relevons tous les trois, chacun de son côté, le même contresens « La vraie ville en 3D » : Google comme ville sans événement posée sous les photos d'un lendemain. Avec le collègue philosophe, je recommande en priorité le **retour sur les lieux un mois après**. Avec le collègue photo, je constate que le N&B fait *durer* et esthétise ce qui passe (pour lui, « les images sont pleines d'adjectifs »), et que les mots imposés sont placés dans les textes pour cocher la case.
- **Convergence utile.** La piste « qui fait durer ? » (maintenance, Denis et Pontille) du collègue philosophe **donne son sens au minium** : l'antirouille *est* la peinture de la maintenance. Le code couleur pourrait devenir « entretenu / en attente de réparation ». Le collègue photo note que *Pavé* ressemble à de l'aluminium froissé : c'est le meilleur pont pour réintroduire le mot imposé sans le plaquer.
- **Désaccords.** Le collègue philosophe voit dans le vol de caméra une « bonne intuition qui rend le temps du trajet ». Je pense l'inverse : le vol dure 2,2 s quel que soit l'écart réel, et sa propre référence à De Certeau (la ville vue d'en haut contre la ville des marcheurs) plaide contre le survol. Il estime aussi que le code couleur impose une lecture avant la légende ; je le juge plutôt illisible, donc décoratif, depuis le retrait de la légende. Nos conclusions se rejoignent : il faut le supprimer ou le réaffecter. Enfin, je concède au collègue photo que Sophie Calle n'est pas indispensable ici.
