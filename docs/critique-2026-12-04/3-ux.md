# Rendu et ergonomie : « Ce qui dure, ce qui passe »

Regard de designer d'interaction et d'enseignant en design numérique, comme un jury qui note. Je me suis appuyé sur environ 95 captures (PC 1440 × 900 et 1920 × 1080, téléphone 390 × 844 en portrait et 844 × 390 en paysage, carnet) et sur une lecture du code : `dev.html`, `js/app.js`, `js/story.js`, `js/modes/photo.js`, `js/cartel.js`, `js/presente.js`, `carnet.html`, `tools/bundle.py`, `data/points.js`. Je ne juge ni la fluidité ni la netteté de la 3D, car les captures sont faites en rendu logiciel (swiftshader). Les contrastes indiqués sont calculés selon la formule WCAG à partir des valeurs CSS ; ce ne sont pas des estimations à l'œil.

---

## 0. Verdict en une phrase

Ce projet a une vraie direction artistique : un système typographique tenu (Archivo condensé et IBM Plex Mono), un seul accent (le minium), une métaphore du tirage qu'on retourne, appliquée jusqu'au bout. Sur téléphone, le récit est un format juste pour un amphi. Mais trois choses le fragilisent le jour J : le poids de la page (7,5 Mo, qui bloquent le chargement), des défauts de calque sur la version téléphone (× invisible, barre de progression illisible, recadrages qui coupent ce dont le texte parle) et des éléments de coulisse laissés sur la page publique.

---

## 1. Premier contact (5 secondes)

### PC (`pc-01-accueil`)
- **Ce qu'on comprend** : le titre est très fort (capitales condensées, la seconde ligne en minium, sur un cartouche papier). Le sous-titre dit le quoi (« Onze photographies prises le 6 novembre 2026, dans l'ordre de notre marche »). Les repères sont de petits tirages posés de travers sur la carte : c'est l'idée graphique la plus réussie du site, on comprend tout de suite qu'il y a des photos à ouvrir. Le voile sombre hors du quartier (`app.js:103-111`) concentre bien le regard.
- **Ce qu'il faut faire** : c'est clair, mais **dit deux fois**. Il y a deux boutons noirs « Visite guidée », l'un dans le pupitre, l'autre dans la barre du bas. La hiérarchie se dilue : en bas à gauche, le pupitre est le bloc le plus lourd de l'écran, et c'est un panneau de contrôle (« Présenter · QR code », « Consommation API »), pas une invitation.
- **Pourquoi c'est intéressant** : la question est posée, mais l'enjeu (« ce qui dure / ce qui passe », visible en noir et minium sur les étiquettes des repères) n'est expliqué nulle part sur la carte. Voir §2.5.
- Bruit : le kicker « PARIS 3ᴱ, QUARTIER N°9 » (`dev.html:263`). « Quartier n°9 » est le numéro donné par l'atelier, du jargon pour un visiteur.

### Téléphone (`tel-01-intro`)
- C'est **le meilleur écran du site**. Le titre est en haut, la carte avec les tirages au milieu, et un seul bloc d'action en bas : une phrase, le gros bouton « COMMENCER · 11 photos · 5 min », puis un lien secondaire « ou explorer le plan ». L'annonce de la durée (5 min) est une excellente idée pour un amphi. On comprend en 3 secondes.
- Limites : le bloc d'accueil masque la moitié sud des repères. Les repères 02 et 07 à 11 s'empilent en un tas illisible et le 01 est caché. Le contexte (atelier, CNAM) disparaît sur téléphone (`.kicker { display: none }`, `dev.html:216`). Ce n'est pas grave pour l'amphi, mais un visiteur tardif ne saura pas d'où vient le projet.

---

## 2. Parcours

### 2.1 Téléphone : accueil → photo → regard → suivante → fin → carnet
Le parcours est **bien construit et complet**. Il a un début (« Commencer »), un milieu rythmé (vol de caméra avec un grand numéro, `tel-03-vol`, puis la photo, puis son dos) et une vraie fin (`tel-04-fin` : « Et vous, qu'avez-vous vu ? », avec trois sorties : Explorer le plan, Revoir, Lire notre carnet de route). Le bouton retour du téléphone est géré (`history.pushState`, `story.js:170, 200-201`). C'est du travail de professionnel.

Frictions :
1. **« Notre regard » est bien découvert** : c'est le bouton principal noir du recto (`story.js:146`). En revanche, sur le recto, **il n'y a pas de bouton « Suivante »**. On ne passe à la photo suivante qu'en touchant le bord droit (34 % de la largeur, `story.js:27-28`) ou en glissant. L'indice « ← toucher les bords → » ne s'affiche qu'une fois, 2,6 s, au centre d'une photo en train d'apparaître en fondu (`story.js:155-159`). Ceux qui connaissent les stories le savent ; les autres sont forcés de passer par le dos. Le parcours dirigé n'est pas un problème, mais il faut le savoir.
2. **Un toucher involontaire sur le bord droit déclenche un vol complet** (au moins 1,6 s, `story.js:179`) et on ne peut pas l'interrompre (`busy`, `story.js:185`). Sur 11 photos, le récit impose une dizaine de vols incompressibles. En 4G dans un amphi, avec des tuiles 3D qui chargent mal, ces vols risquent d'afficher une bouillie grise sous un grand numéro. Je recommande de **permettre de passer le vol d'un toucher**.
3. Le geste du coin corné (`st-ear`, en bas à gauche) est une jolie seconde affordance, mais elle est invisible sur une photo claire (`tel-02-photo09-recto`, coin papier sur pavés gris clair).
4. Le mode Plan (`tel-05-plan`) est une impasse douce : les repères se chevauchent en grappe, les numéros sont illisibles et il est difficile de viser du doigt un tirage en particulier. La barre « COMMENCER · 11 PHOTOS → » sauve l'écran.

### 2.2 PC : accueil → fiche → regard → suivante → fin
- On ouvre une photo en cliquant sur un repère, avec « Visite guidée » ou avec les flèches. Le gris qui recouvre la carte et le temps d'arrivée de la photo puis de la légende (`photo.js:149-153`) sont élégants.
- **« Notre regard » est mal découvert sur PC** (`pc-02-*-recto`). C'est une ligne de pied de fiche en mono 11 px, séparée par un filet, avec un ↻ à l'autre bout (`dev.html:134`, `cartel.js:18`). On dirait un accordéon secondaire, pas l'action centrale du projet. Sur téléphone, c'est le bouton principal plein : **l'incohérence entre PC et téléphone est flagrante**. Le coin corné de la photo est raffiné mais confidentiel.
- **Une fois le tirage retourné, le libellé ne change pas** (`pc-02-photo01-verso`) : on lit toujours « NOTRE REGARD », seule l'icône pivote. Sur téléphone, il devient « ↺ La photo ». Il faut aligner.
- **Il n'y a pas de fin sur PC.** En navigation libre, après 11 vient 01 (`app.js:217`, modulo). La visite guidée se termine sans un mot et revient à la vue d'ensemble (`app.js:236, 251-254`). Le récit téléphone se termine sur une question et une invitation au carnet ; le PC tourne en boucle. Pour un jury qui verrait la démonstration sur l'écran projeté, c'est la scène finale qui manque.
- Pendant la visite guidée, impossible de revenir en arrière : ← est masqué (`dev.html:116`) et ArrowLeft ignoré (`app.js:262-266`).
- La barre du bas change de largeur selon le titre (min-width 150 px, `dev.html:114`). Les flèches se déplacent d'environ 20 px d'une photo à l'autre (`pc-02-photo04` → `05` → `06`). Quand on clique plusieurs fois au même endroit, on rate parfois la flèche.

### 2.3 Le carnet
C'est un très bon objet éditorial : 6 ou 25 écrans aimantés au défilement, une progression en tirets et des tampons « PASSE / DURE » qui appliquent la question au projet lui-même. Il est accessible depuis le PC (touche C, pupitre) et depuis la fin du récit téléphone. Seul défaut de parcours : **aucun lien vers le carnet n'apparaît sur l'écran d'accueil du téléphone ni sur la fiche PC**. On ne le découvre qu'à la fin.

### 2.4 Cohérence entre PC et téléphone
Le langage est commun (papier, encre, minium, dos du tirage), et c'est un acquis. Les divergences gênantes : l'importance donnée à « Notre regard », l'état de fin et la visibilité des coulisses (pupitre caché sur téléphone, visible sur PC).

### 2.5 Le code couleur n'est pas expliqué
Les étiquettes des repères sont en encre (« dure »), en minium (« passe ») ou en encre soulignée de minium (« deux ») (`app.js:142-144`, `data/points.js`). **Cette lecture n'est expliquée nulle part sur le site** : ni légende, ni mention dans la fiche. On ne l'apprend que dans le carnet (`carnet-complet-04` : « Noir pour ce qui dure, rouge minium pour ce qui passe »). Le cœur conceptuel du projet est donc codé par la couleur seule et reste invisible pour un visiteur. Soit on l'explique en une ligne, soit on l'abandonne (voir le recoupement avec le rapport philo en fin de document).

---

## 3. Rendu

### 3.1 Typographie
- **Choix** : Archivo à graisse et largeur variables, poussé en capitales condensées pour les titres, avec IBM Plex Mono pour les métadonnées. Le couple est juste : l'esthétique « document d'inventaire » sert le propos sans tomber dans le style « IA générique ». C'est ce qui fait le plus « fini ».
- **Tailles** : titres de fiche à 30 px sur PC et 40 px sur téléphone, légende à 15 et 16-16,5 px. C'est confortable. Dos du tirage : `clamp(16px, 1.5vw, 21px)` sur PC (`photo.js:18`), soit environ 21 px à 1440, et à peu près 18 px sur téléphone. Très bon.
- **Longueur de ligne** : sur le dos PC (`pc-02-photo03-verso`), environ 75 à 80 caractères par ligne, la limite haute. Sur téléphone, environ 40 caractères, idéal. Sur le PC, une marge intérieure un peu plus large au dos (ou `max-width: 60ch` sur `.v-txt`) aiderait.
- **Le mono en capitales espacées 11 px** (méta, kickers, pupitre) est beau, mais on en abuse. À cette taille et en gris `--ink-3`, il passe sous le seuil de contraste (§4).
- **Typographie française** : il manque des espaces insécables. On le voit sur les captures :
  - `tel-02-photo06-recto` : « · 10 / H 05 » coupé en fin de ligne ;
  - `tel-02-photo07-recto` : « « Elle / mutile » » coupé à l'intérieur des guillemets ;
  - `carnet-complet-22` : un « « » orphelin en fin de ligne (« mesurable : « / compris en 2 secondes »).
  Les textes de `data/points.js` passent par `esc()` (`cartel.js:4`, `story.js:86`), qui ne pose aucune insécable.
- **Césure de titre** : « LES REPRÉ- / SENTATIONS » (`carnet-soutenance-01`). Une césure dans une capitale d'affichage fait amateur.

### 3.2 Couleurs
Le système noir, minium et papier est sobre, signifiant et appliqué partout (même l'écran QR et le carnet). Le dos du tirage reste en papier clair même en thème sombre (`dev.html:147-148`) : c'est une attention rare. Le minium sert à la fois d'accent d'interface (étape en cours, survols, contours de focus) et de signifiant « ce qui passe ». Le mélange est discutable mais tolérable.

### 3.3 Grille, alignements, densité
- **PC, fiche ouverte** (`pc-02-*`, `pc1920-photo-vert-bois`) : la composition est **déséquilibrée**. La photo est centrée dans la colonne `1fr` et la fiche collée à droite dans une colonne de 380 px (`photo.js:9-10`). Résultat : environ 170 px de vide entre les deux à 1440, environ 320 px à 1920. La fiche flotte au bord de l'écran, sans lien avec le tirage. Surtout, **la photo chevauche le titre et le pupitre**, encore visibles à travers un voile à 78 % (`photo.js:9, 38`, seul `.sub` est masqué). On lit « CE QUI D[photo] » et « PRÉSENTER · QR C[photo] » : c'est le défaut de finition le plus visible sur PC.
- **La fiche** saute verticalement d'une photo à l'autre (haut à y = 270, 281 ou 300 selon la longueur de la légende). Ce n'est pas grave.
- **Téléphone** : la bande papier du bas varie de hauteur selon la longueur de la méta, si bien que la photo fait de 1 180 à 1 320 px de haut selon les fiches. C'est acceptable.
- **Dos du tirage sur téléphone** : le tampon en haut, le texte au milieu (`margin: auto`), la signature en bas. C'est juste et ça évoque bien un dos de tirage. Sur PC, le même dos de 720 × 720 px laisse un grand vide au-dessus du texte, assumé.
- **Fin du récit** (`tel-04-fin`) : un tiers vide en haut, un tiers vide en bas. Une planche contact des 11 vignettes (cliquables pour rouvrir une photo) remplirait l'écran et servirait de sommaire.
- **Carnet** : une grille à 4 colonnes propre (`carnet-soutenance-01`, `carnet-complet-22`), de grandes marges et un rythme constant. Dans `carnet-soutenance-05`, l'étiquette « NOTRE RÉPONSE » est placée **sous** la phrase : l'ordre de lecture est inversé.

### 3.4 Qualité des photos à l'écran
- Les sources font 1 400 × 1 400 px en carré (Temple : 1 295 × 1 400) et sont affichées à environ 700 px sur PC (880 px à 1920). La netteté est bonne. Le cadre blanc de 10 px et l'ombre en font de vrais tirages : c'est réussi.
- **Recadrage sur téléphone** : c'est le problème le plus sérieux du rendu mobile. En portrait, la zone photo fait environ 390 × 600 px, et `object-fit: cover` sur une image carrée (`story.js:25`) **coupe près de 40 % de la largeur**, au centre. Le code prévoit un champ `cadrage` (`story.js:153`, `object-position`), mais **aucune photo ne le renseigne** (vérifié dans `data/points.js`). Conséquences visibles :
  - **Vert-bois** (`tel-02-photo08-recto`) : le « J'ai faim », dont tout le texte du dos parle (« deux mots : “J'ai faim” »), **est hors cadre**, on ne voit que « J' » au bord droit. C'est le bug de contenu le plus grave du site, et c'est la photo de l'accroche de la soutenance (`?photo=vert-bois`).
  - **Coworking** (`tel-02-photo02-recto`) : l'homme, sujet de l'image, est coupé au bord gauche.
  - **Fashion Week** : les deux bustes latéraux sont coupés, alors que la légende parle de « trois chemises ».
  - **Barricade** : « QUE FAIT LA » touche le bord gauche.
  Le bouton ⤢ « photo entière » existe, mais c'est un petit carré gris en bas à droite, sans libellé.
- **Compression** : le JPEG est correct et sans artefact visible à cette échelle. Le traitement N&B très contrasté (Barricade, Vert-bois) donne à l'écran un rendu « HDR » qui peut sembler synthétique. Je laisse ce point au rapport photo.

### 3.5 États de chargement
- Sur PC, un fondu en trois temps : photo, puis légende, puis regard au clic. Sur téléphone, un fondu de l'image (`.load`). C'est bien.
- **Il n'y a aucun état de chargement global** : pendant le téléchargement des 7,5 Mo, le bouton « Commencer » est déjà affiché mais **ne répond pas**, car le module `app.js` ne s'exécute qu'après le script de 7,4 Mo en ligne (§4.6).
- **Échec de la carte** (`app.js:58-62`) : le site montre « Clé Google Maps requise » et **un champ de mot de passe pour une clé API**, y compris sur téléphone (`dev.html:227`). Pour un visiteur, c'est une page cassée. Pourtant, le récit fonctionne sans carte : `flyTo` se résout immédiatement si `map` est nul (`app.js:180`).

### 3.6 Ce qui fait « fini » / « amateur »
- **Fini** : le système typographique, les repères en tirages, le retournement 3D, le récit mobile, l'écran QR (`pc-05-qr`, très lisible, avec l'URL en grand), le carnet, le thème sombre, les cibles tactiles généreuses.
- **Amateur** : le chevauchement photo / titre / pupitre sur PC, le × invisible et la barre de progression illisible sur téléphone, « Consommation API » sur la page publique, le double « Visite guidée », les césures et guillemets orphelins, le vide entre photo et fiche à 1920.

---

## 4. Accessibilité

### 4.1 Contrastes (calcul WCAG à partir du CSS)

| Paire | Ratio | Usage | Verdict |
| --- | --- | --- | --- |
| `--ink-3` #6f6f6c sur papier #e6e5e1 | **4,0:1** | méta du récit mobile (`.st-k`, 11 px), kicker PC, `.k` du carnet | **Échec AA** (texte < 18 px) |
| `--ink-3` sur panneau #f2f1ee | 4,46:1 | méta de fiche PC (`.f-meta`, 11 px) | Limite, échec de justesse |
| `--minium` #d23a16 sur papier | **3,82:1** | « NOTRE REGARD · 01 / 11 » (11 px, `story.js:137`) | **Échec AA** (OK pour le H1 géant) |
| Tampon minium à 85 % d'opacité sur le dos | **3,5:1** | tampon N° / date (`dev.html:152`) | Échec, mais décoratif |
| `#6d6c68` sur dos #f2f0ea | 4,61:1 | « NOTRE REGARD », signature | OK de justesse |
| `--ink-2` #4a4a48 sur papier | 7,05:1 | sous-titres | OK |
| Filigrane du dos (opacité .05) | 1,1:1 | décor | Invisible, **ne gêne pas la lecture** (bien dosé ; il n'existe presque plus au vidéoprojecteur) |
| Barre de progression blanche ou #fff à 35 % sur la photo | n.d. | `story.js:33-34` | **Invisible sur les photos claires** (`tel-02-photo04`, `-10`, `-03`), et en conflit avec l'enseigne « Coworking » (`-02`) |
| × blanc sur le dos papier (verso téléphone) | environ 1,1:1 | `story.js:35` | **Invisible** (`tel-02-photo01-verso` et tous les versos) |

Correction simple : `--ink-3: #5e5e5b` (5,2:1 sur le papier, 5,8:1 sur le panneau), et un minium foncé `#b3300f` (5:1) réservé au petit texte.

### 4.2 Cibles tactiles
Elles sont excellentes sur téléphone : 52 à 56 px pour les boutons (`story.js:41`, `dev.html:221, 229`), un × de 52 px, des zones de bord de 34 % de largeur, un coin corné de 52 px. Sur PC, « Voir le lieu sur la carte » fait 32 px, la ligne « Notre regard » environ 30 px et le bouton « Pupitre » environ 20 px. C'est acceptable à la souris.

### 4.3 Clavier et focus
- C'est un bon point de départ : flèches, Échap, Q (QR), C (carnet), M (version du carnet). Des boutons `.sr-only` doublent les repères Map3D pour le clavier et les lecteurs d'écran (`app.js:195-199`) et deviennent visibles au focus (`dev.html:48`). Les contours `:focus-visible` sont nets (3 px minium).
- **La fiche PC n'est pas un dialogue** : il n'y a ni `role="dialog"` ni `aria-modal` (`photo.js:121-124`), **le focus n'est pas déplacé dans la fiche à l'ouverture** et le fond n'est pas `inert`. On le voit sur `pc-04-visite-2/3` : le contour de focus reste sur « VISITE GUIDÉE » dans le pupitre, sous le voile. Tab parcourt les repères et le pupitre derrière la photo. Le récit téléphone a `role="dialog"` (`story.js:92`), mais il ne déplace pas le focus non plus. L'écran QR, lui, le fait correctement (`presente.js:54-62`) : il suffit de reprendre ce modèle.
- La touche C quitte la page vers le carnet depuis n'importe où (`app.js:268`). Un appui accidentel pendant la démonstration fait perdre l'état.

### 4.4 ARIA et alternatives textuelles
- `aria-pressed` sur le bouton de retournement, et `aria-hidden` du dos qui bascule avec la face : c'est bien pensé.
- Le `alt` des photos est `nom — légende` (`photo.js:87`, `story.js:152`). Il est factuel et cohérent avec le dispositif, mais il **double** la légende visible (le lecteur d'écran la lit deux fois). Mieux : `alt` court (le nom), ou `alt=""` avec la photo rattachée à la légende par `aria-describedby`. Dans `photo.js:87`, l'`alt` n'est pas échappé (`esc` absent) : un guillemet dans une légende casserait le HTML.
- Les vignettes Map3D sont dessinées dans un canvas, avec un `title` (`app.js:165`). Couplées aux boutons `.sr-only`, c'est suffisant.
- La règle CSS `prefers-reduced-motion` de `dev.html:254` vise `.sheet` et `.pin`, des classes mortes. Elle est sans effet, mais trompeuse.

### 4.5 `prefers-reduced-motion`
**Il est bien couvert** : les vols de caméra passent à 0 ms (`app.js:182`), les délais de fiche à 0 (`photo.js:152-153`), le retournement et le grand numéro ne sont plus animés (`story.js:82`, `photo.js:79-81`), l'écran QR non plus (`presente.js:34`). Seule exception : les animations de glissement `.sw-l/.sw-r` (`photo.js:65`). C'est au-dessus de la moyenne des projets étudiants.

### 4.6 Poids de la page : le vrai risque du jour J
- `index.html` pèse 7,5 Mo, dont **une seule ligne de 7,43 Mo** : `window.PHOTOS = {…base64…}` (ligne 302). Elle est générée par `tools/bundle.py:43-44` et placée **avant** le module de l'application. Le base64 ajoute 33 % ; la compression gzip ou brotli de Vercel en récupère une partie, mais il reste à peu près 5,5 Mo à transférer **avant que le moindre bouton réponde**.
- **En amphi** : 30 à 60 téléphones scannent en même temps, sur la même cellule 4G ou le même Wi-Fi d'établissement. À 2 à 5 Mbit/s effectifs par appareil, cela fait **10 à 25 s** de page morte, avant même la Maps JS API et les tuiles 3D (plusieurs Mo supplémentaires). Pendant ce temps, le titre et « Commencer » sont affichés mais inertes. C'est exactement le moment où l'amphi décroche.
- Le commentaire du bundle explique l'embarquement par `file://` (« le WebGL refuse les images locales »). Cette contrainte **n'existe pas en ligne**. Le dossier `photos/` est d'ailleurs déjà déployé (il n'est pas dans `.vercelignore`), et `photoSrc()` retombe sur `photos/<id>.jpg` si `window.PHOTOS` est absent (`cartel.js:7`, `app.js:13`).
- Seconde dépense inutile : les repères chargent **la photo pleine résolution** pour en tirer une vignette de 44 px (`app.js:126-139`).
- Les polices Google Fonts (Archivo variable avec deux axes) ajoutent environ 100 à 200 Ko. C'est raisonnable.

---

## 5. Le pupitre et les éléments de coulisse

Sur la page publique PC (`pc-01-accueil`), le pupitre (`dev.html:269-279`) affiche :
- **le titre « PUPITRE »** : un terme de régie, sans sens pour un visiteur ;
- **« Visite guidée »** : utile, mais déjà présent au centre de la barre du bas ;
- **« Présenter · QR code — touche Q »** : un outil d'orateur. En public, il expose la régie de la soutenance ;
- **« Carnet de route — touche C »** : légitime pour le public. C'est le seul élément qui mérite d'y rester ;
- **« ▸ Consommation API »** (`dev.html:277`, `js/conso.js`) : il compte les chargements de carte Google « dans ce navigateur ». Il n'a **aucune place sur la page publique** : il signale le coût et la technique, pas le propos, et un jury peut s'y arrêter (« Pourquoi me montrez-vous votre facture ? ») ;
- **le champ de clé API** (`dev.html:275`) : masqué sauf en cas d'échec. Dans ce cas, c'est pire : une page publique qui demande « Clé Google Maps (AIza…) » ressemble à un site cassé.

**Ma recommandation** : sur la page publique, supprimer le pupitre comme bloc. Garder « Visite guidée » dans la barre du bas et un lien texte discret « Carnet de route → » sous le sous-titre ou près des crédits. Ne montrer « Présenter », « Consommation API » et le champ de clé qu'avec `?pupitre` (ou en local, via `window.BROUILLON`, qui existe déjà). La touche Q continue de fonctionner pour l'orateur ; c'est d'ailleurs ce que prévoit le déroulé de soutenance.

---

## 6. Bugs et défauts visibles sur les captures

| # | Défaut | Capture | Origine |
| --- | --- | --- | --- |
| 1 | Le × de fermeture est **invisible** au verso (blanc sur papier) | `tel-02-photo01-verso`, `-02-verso`, `-05-verso` | `story.js:35` (aucune règle `.st.verso .st-x`) |
| 2 | La barre de progression **disparaît** sur les photos claires et entre en conflit avec l'enseigne | `tel-02-photo10-recto`, `-04`, `-03`, `-02` | `story.js:32-34` (pas de dégradé de fond) |
| 3 | « J'ai faim » **hors cadre** sur téléphone, alors que le dos en parle | `tel-02-photo08-recto` | `story.js:25, 153` + `cadrage` absent de `data/points.js` |
| 4 | Sujet coupé (homme de Coworking, bustes de Fashion Week) | `tel-02-photo02-recto`, `-04` | idem |
| 5 | La photo **chevauche le titre et le pupitre** sur PC | tous les `pc-02-*`, `pc04-*`, `pc1920-*` | `photo.js:9-10, 38` |
| 6 | Grand vide entre photo et fiche, fiche collée au bord | `pc1920-photo-vert-bois` (environ 320 px) | `photo.js:9-10` |
| 7 | Le libellé « Notre regard » ne change pas au verso PC | `pc-02-photo01-verso` | `photo.js:139-143` |
| 8 | Double « Visite guidée » | `pc-01-accueil` | `dev.html:272` et `:284` |
| 9 | Le repère 01 chevauche le sous-titre ; le 05 est coupé au bord droit | `pc-01-accueil`, `pc-03` | caméra `HOME` / largeur de `.sub` |
| 10 | Repères empilés et illisibles (accueil et plan téléphone) | `tel-01-intro`, `tel-05-plan` | `collisionBehavior: 'REQUIRED'` à cette distance |
| 11 | Coupures « 10 / H 05 » et « « Elle / mutile » » | `tel-02-photo06`, `-07`, `carnet-complet-22` | `esc()` sans insécables |
| 12 | Les flèches de la barre se déplacent d'une photo à l'autre | `pc-02-photo04` → `05` | `dev.html:114` (min-width 150 px) |
| 13 | Le contour de focus reste dans le pupitre sous le voile | `pc-04-visite-2`, `-3` | focus non déplacé |
| 14 | Avertissements console : `outerCoordinates/innerCoordinates` obsolètes | `console-pc.txt` | `app.js:108-109` (à remplacer par `path` / `innerPaths`). Le chargement en `v: 'beta'` (`app.js:56`) est un risque : une mise à jour bêta peut casser la carte le jour J |
| 15 | Texte « Arrêt de bus » : « Comme l'aluminium froissé… », une référence à la maquette abandonnée, opaque pour le public | `pc-02-photo03-verso` | `data/points.js:28` |
| 16 | Césure « REPRÉ-SENTATIONS » ; étiquette « NOTRE RÉPONSE » sous la phrase | `carnet-soutenance-01`, `-05` | `carnet.html` |

(Comme annoncé, `pc-02-photo02-verso` et `pc-02-photo05-verso` sont des artefacts de capture, que je n'ai pas comptés.)

---

## 7. Note : **15/20** (rendu et ergonomie)

Une direction artistique rare à ce niveau (système typographique, tirage retourné, récit téléphone avec une vraie fin, accessibilité réfléchie : mouvement réduit, cibles de 52 px, thème sombre) place le projet nettement au-dessus de la moyenne d'un atelier de M2.
Ce qui coûte des points : 7,5 Mo bloquants pour un public qui scanne en 4G, trois défauts de calque sur téléphone (×, progression, recadrages qui trahissent le texte), une fiche PC qui chevauche l'interface et n'a pas de fin, et des coulisses laissées en façade.
Les cinq premières corrections ci-dessous tiennent en une demi-journée et amènent le projet à 16,5 ou 17.

---

## 8. Top 10 des corrections (classées par rapport impact / effort)

### 1. Ne plus embarquer les photos en ligne (impact critique, environ 1 h 30)
- **Problème** : 7,4 Mo de base64 en ligne bloquent toute interaction (§4.6).
- **Où** : `tools/bundle.py:43-44`, `index.html` ligne 302.
- **Correction** : produire deux sorties. `index.html` (en ligne) **sans** `window.PHOTOS` : `photoSrc()` lit alors `photos/<id>.jpg`, déjà déployé. `index-horsligne.html`, avec les photos embarquées, sert de plan B sur clé USB. Ensuite, réexporter les 11 photos en 1 200 px, JPEG ou WebP qualité 78 (environ 150-250 Ko chacune au lieu de 315-720 Ko). Générer des vignettes `photos/v/<id>.webp` de 120 px pour les repères (`app.js:129`). Vérifier ensuite : `curl -sI https://dimitrijevic.fr | grep -i content-length`.

### 2. Calques du récit téléphone : × et progression lisibles (impact fort, 15 min)
- **Problème** : le × est invisible au verso et la progression invisible sur les photos claires (`tel-02-photo01-verso`, `tel-02-photo10-recto`).
- **Où** : `story.js:32-35`.
- **Correction** :
  ```css
  .st-front::before { content:""; position:absolute; inset:0 0 auto; height:96px; z-index:1; pointer-events:none;
    background:linear-gradient(#0b0b0bb3, #0b0b0b00); }
  .st.verso .st-x { color:var(--ink); text-shadow:none; }
  .st-prog i { box-shadow:0 0 0 .5px #0006; }
  ```

### 3. Recadrer les photos sur téléphone avec le champ `cadrage` déjà prévu (impact fort, 30 min)
- **Problème** : le recadrage au centre coupe « J'ai faim » (Vert-bois, la photo de l'accroche !), l'homme de Coworking et les bustes de Fashion Week (`tel-02-photo08`, `-02`, `-04`).
- **Où** : `data/points.js` (champ `cadrage`, lu par `story.js:153`).
- **Correction** : par exemple `cadrage: "85% 50%"` pour Vert-bois, `"22% 50%"` pour Coworking. Vérifier chaque photo sur un vrai téléphone. Pour Fashion Week, où les trois chemises comptent, envisager `object-fit: contain` (photo entière sur fond noir). Donner un libellé au bouton ⤢ (« Photo entière »).

### 4. Fiche PC : ne plus chevaucher l'interface, rapprocher photo et fiche (impact fort, 20 min)
- **Problème** : la photo chevauche le titre et le pupitre ; il y a 170 à 320 px de vide avant la fiche (`pc-02-*`, `pc1920-*`).
- **Où** : `photo.js:9-10, 38`.
- **Correction** :
  ```css
  body[data-open="photo"] .desk, body[data-open="photo"] .head { visibility:hidden; }
  .ph-view { justify-content:flex-end; padding-right:40px; }
  .ph-side { justify-content:center; }
  ```
  (Sinon, porter le voile à 92 %.) La photo et la fiche forment alors un seul bloc.

### 5. « Notre regard » au même niveau sur PC que sur téléphone (impact fort, 30 min)
- **Problème** : c'est le geste central du projet, mais il est rendu comme une ligne de pied de fiche, et son libellé ne change pas au verso (`pc-02-photo01-recto/-verso`).
- **Où** : `dev.html:134`, `cartel.js:18`, `photo.js:139-143`.
- **Correction** : faire de `.f-regard-btn` un bouton plein (`background: var(--ink); color: var(--paper); min-height: 48px; justify-content: center`) qui reprend « ↻ Notre regard ». Dans `turn()`, basculer le texte vers « ↺ La photo » quand `on` est vrai. Ajouter sous la fiche un bouton « Suivante → », comme sur téléphone.

### 6. Sortir les coulisses de la page publique (impact moyen à fort, 45 min)
- **Problème** : « Pupitre », « Présenter · QR code » et « Consommation API » sont visibles par le public. En cas d'échec, le site affiche un champ de clé API, y compris sur téléphone (§5).
- **Où** : `dev.html:269-279`, `app.js:58-62`, `dev.html:227`.
- **Correction** : `.desk` masqué sauf si `?pupitre` ou `window.BROUILLON`. Le lien « Carnet de route → » passe sous le sous-titre (`.sub`). Dans `fail()`, en ligne, ne pas montrer le champ de clé : afficher « Carte indisponible : le récit photo fonctionne quand même » et garder « Commencer » actif (le récit marche sans carte).

### 7. Expliquer le code couleur des repères, ou l'abandonner (impact moyen, 20 min)
- **Problème** : la distinction encre / minium / « deux » n'est expliquée nulle part sur le site (§2.5).
- **Où** : `dev.html:265` (sous-titre PC), `dev.html:293` (accueil téléphone), éventuellement `cartel.js:13`.
- **Correction** : une ligne de légende : « ■ encre : ce qui dure · ■ minium : ce qui passe · les deux ». Et dans la fiche : `03 / 11 · ce qui passe`. Ou bien, si le groupe suit la critique philosophique (le code impose une lecture avant la légende), passer toutes les étiquettes en encre.

### 8. Donner une fin à la version PC (impact moyen, environ 1 h 30)
- **Problème** : après 11 vient 01 (`app.js:217`), et la visite guidée s'arrête sans un mot (`app.js:236`). Le téléphone, lui, a une vraie fin (`tel-04-fin`).
- **Où** : `app.js:216-223, 233-255, 269`.
- **Correction** : au-delà de 11, au lieu de boucler, ouvrir une carte de fin dans `#stage`. Elle reprend le contenu de `story.js:123-127` : « Et vous, qu'avez-vous vu ? », [Explorer le plan] [Revoir] [Lire notre carnet de route →]. Pendant la visite guidée, réactiver ←.

### 9. Contrastes et typographie française (impact moyen, 30 min)
- **Problème** : la méta mono 11 px est à 4,0:1 ; le minium en petit texte à 3,8:1 ; il y a des coupures à l'intérieur des guillemets et des heures (`tel-02-photo06`, `-07`, `carnet-complet-22`).
- **Où** : `dev.html:15` (`--ink-3`), `story.js:137`, `cartel.js:4`, `story.js:86`, `carnet.html:18`.
- **Correction** : `--ink-3: #5e5e5b` ; un `--minium-txt: #b3300f` pour le texte de moins de 18 px. Dans `esc()`, ajouter :
  ```js
  .replace(/« /g,'« ').replace(/ ([»:;?!])/g,' $1').replace(/(\d) h (\d)/g,'$1 h $2')
  ```
  Dans le carnet, `hyphens: manual` sur les titres et des `&nbsp;` dans les guillemets.

### 10. Fiche PC accessible au clavier, vol de caméra interruptible sur téléphone (impact moyen, environ 1 h)
- **Problème** : la fiche PC n'est pas un dialogue, le focus reste derrière le voile (`pc-04-visite-2`). Sur téléphone, un toucher involontaire impose un vol non interruptible.
- **Où** : `photo.js:121-129`, `app.js:216-230`, `story.js:172-189`.
- **Correction** : `root.setAttribute('role','dialog')`, `aria-modal="true"`, `aria-labelledby` vers le `h2` de la fiche. À l'ouverture, `root.querySelector('.ph-close').focus()` ; à la fermeture, rendre le focus à l'élément d'origine (le modèle existe dans `presente.js:54-62`). Ajouter `inert` sur `.head`, `.desk`, `#pins` et `.tour` pendant l'ouverture, sauf si la barre de navigation doit rester utilisable : dans ce cas, la placer dans la fiche. Dans `story.js`, pendant `busy`, un toucher sur `vol` ou sur la page appelle directement `show(k)`.

### Hors top 10 (petits gestes, si le temps le permet)
- Largeur fixe pour `.tour .count` (`min-width: 280px`, `dev.html:114`), pour que les flèches ne bougent plus.
- Supprimer « quartier n°9 » du kicker (`dev.html:263`).
- Remplacer « Comme l'aluminium froissé » (`data/points.js:28`), opaque pour le public.
- Remplacer `outerCoordinates/innerCoordinates` par `path/innerPaths` (`app.js:108-109`), et, si possible, charger une version non bêta de l'API (`app.js:56`).
- Sur l'écran de fin du téléphone, une planche des 11 vignettes cliquables.
- Ajouter un lien « Carnet » discret sur l'accueil du téléphone.
- Supprimer la règle CSS morte `dev.html:254`.

---

## 9. Recoupement avec les rapports photo et philo

- **Accord avec le rapport photo** : le dispositif tirage / dos est la vraie force du rendu, et « Comme l'aluminium froissé » est opaque pour le visiteur. Le rapport photo regrette que « J'ai faim » soit relégué dans un coin du cadre ; sur téléphone, c'est pire, **le recadrage automatique le supprime** (correction 3). Le traitement « HDR » qu'il relève (Barricade, Vert-bois) se voit aussi à l'écran PC et donne un rendu un peu synthétique.
- **Accord partiel avec le rapport philo** : il juge que la couleur dure / passe « impose une lecture avant même la légende ». J'ajoute qu'elle est en plus **inexpliquée**. Imposée et illisible, c'est le pire des deux : il faut trancher (légende ou abandon, correction 7).
- **Désaccord** : les deux rapports notent le propos et les images à 11 et 13/20. Je note l'objet interactif plus haut (15/20), parce que l'ergonomie et la direction artistique compensent en partie la faiblesse du propos. Mais je rejoins le rapport philo sur un point : l'accroche par « J'ai faim » met une détresse au service d'une démonstration d'interface. Si cette photo reste l'accroche, il faut au minimum qu'elle s'affiche entière.
