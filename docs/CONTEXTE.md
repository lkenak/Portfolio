# Ce qui dure, ce qui passe — contexte complet du projet

À lire en premier pour reprendre le projet (humain ou Claude Code). État au 4 décembre 2026.

## Le projet en bref

- **Quoi** : projet de groupe de l'atelier créatif, M2 Information-Communication, CNAM (Paris). Un site web : carte 3D Google du quartier des Arts-et-Métiers (Paris 3e) avec 11 photos noir et blanc prises lors d'une marche. Chaque photo a une légende factuelle et, au dos (on retourne le tirage), « Notre regard », l'interprétation du groupe.
- **Problématique** : « Entre ce qui dure et ce qui passe, que raconte le quartier des Arts-et-Métiers aujourd'hui ? »
- **Mots imposés par l'atelier** : texture « aluminium », mot « contraste », image « friche », contrainte « les représentations ». Aluminium et friche ont quitté le visuel du site mais restent dans trois textes « Notre regard » (Arrêt de bus, Arboricole, Façades) : ne pas les dire « abandonnés ».
- **Groupe** : Hugo (développement avec Claude Code), Antoine, Alban, Sofiane.
- **En ligne** : https://dimitrijevic.fr (Vercel, déploiement continu depuis la branche `main` de ce dépôt).
- **Soutenance** : 5 minutes en amphi. Déroulé, texte intégral, questions du jury et plan B : [`SOUTENANCE.md`](SOUTENANCE.md).

## Les pages du site

| Adresse | Ce que c'est |
| --- | --- |
| `/` (index.html) | La carte. PC : fiche photo + légende, « Notre regard » au dos, visite guidée, pupitre. Téléphone : « le récit », une photo par écran comme des stories, vol de caméra entre deux photos. |
| `/#qr` | Écran de présentation : QR code géant + « dimitrijevic.fr ». Touche Q depuis la carte. → enchaîne sur le carnet en version Soutenance. |
| `/?photo=vert-bois` | Ouvre directement une photo (id de `data/points.js`). Sert à l'accroche de la soutenance. |
| `/carnet.html` | Carnet de route : la démarche racontée avec la question du projet. Interrupteur Soutenance (6 écrans) / Complet (25 écrans), touche M. Touche C depuis la carte. |
| `/carnet.html?soutenance` | Le carnet directement en version Soutenance. |

## Chronologie (ce qui est passé, ce qui a duré)

| Date | Étape | Verdict |
| --- | --- | --- |
| 23 oct. | Maquette 3D en aluminium (bâti OSM, three.js), curseur « Temps » qui froisse sans retour, curseur « Lumière » | Passé (code couleur noir / minium gardé) |
| 23 oct. | Comparatif Google 3D / plan de Turgot 1739 (`comparatif.html`) | Google gardé, gravure passée |
| 23 oct. | Fiche à deux voix « ce que le lieu affiche » / « notre lecture », 12 lieux tirés de Wikipédia | Passé |
| 26 oct. | Maquette alu retirée ; visite guidée en Street View accéléré | Passé (remplacé par un survol) |
| 6 nov. | Son des lieux ; variante « deux voix » rejetée le jour même ; photos Midjourney retirées (fictives) | Passé (son retiré le 3 déc.) |
| 6 nov. | **La marche** : 19 photos N&B, de 9 h 57 à 13 h 37 (heures affichées) | Duré : le cœur du projet |
| 1er déc. | Recentrage du groupe : la question + le contraste du N&B ; ton entre réflexion, art et création | Duré |
| 1er déc. | Fiche en trois temps : photo, légende factuelle, « Notre regard » ; fin du cartel d'inventaire | Duré |
| 1er déc. | Tuiles 3D Google bloquées pour les comptes européens → passage à Map3DElement (Maps JS « 3D Maps ») | Duré (subi) |
| 1er déc. | Version mobile v1 rejetée → recherche + audit + 3 maquettes (`maquettes/directions-mobile.html`) → direction A « le récit » | Duré |
| 1er déc. | Repères = petits tirages photo sur la carte ; bouton de recentrage ; mise en ligne sur dimitrijevic.fr | Duré |
| 1er–3 déc. | « Notre regard » au dos du tirage (carte qui se retourne) ; textes du groupe ; 11 photos ; heures et lieux | Duré |
| 3 déc. | Écran QR ; Carnet de route ; version Soutenance ; agents (recherche, jury, critique) ; retouches de textes | Duré |
| 4 déc. | Critique en 5 regards par agents IA (photo, philo, UX, dispositif, oral : `docs/critique-2026-12-04/`), puis deux réécritures « en prenant des libertés » (demande de Hugo) et une seconde critique (`v2-*.md`) | **À valider par le groupe** |
| 4 déc. | Thèse « qui fait durer, qui efface ? » → réponse « Ici, rien ne dure tout seul » ; ligne « Qui fait durer ? » au dos de chaque photo ; fin de parcours sur PC ; ligne du temps et vol-horloge au téléphone ; page d'accueil à 88 Ko | À valider |

Détail technique daté : [`NOTES.md`](NOTES.md). Demandes de Hugo dans l'ordre : [`HISTORIQUE-DEMANDES.md`](HISTORIQUE-DEMANDES.md).

## Les photos (data/points.js)

11 photos, dans l'ordre de la marche (heures affichées = EXIF des originaux **+ 1 h**, décalage demandé par Hugo le 4 déc., écarts inchangés ; ci-dessous les heures EXIF) : Rue boisée 8 h 57, Coworking 9 h 58, Arrêt de bus 9 h 59, Le Chemiseur 10 h 02 (ex-Fashion Week, id `fashion-week`), Temple 10 h 04, Arboricole 10 h 05, Barricade 10 h 45, Vert-bois 10 h 47, Pavé 10 h 48, Tournée 12 h 25 (ex-Sens unique, id `sens-unique`), Façades 12 h 37.

- **Écartées** (8 sur 19) : Fonte des glaces (« ridicule »), Chemins (panneau intérieur du CNAM), Statues, Mosaïque (Hugo n'aime pas), Salomon de Caus, Charcuterie, Portail, Tour & tag (même lieu que Vert-bois ; tag sensible lisible).
- **Positions** : GPS quand il existe ; sinon estimées (Coworking, Barricade, Vert-bois, Pavé, Sens unique, Façades), marquées dans le fichier.
- **Originaux** : sur le PC Windows de Hugo (`Téléchargements/photos_projet`), pas dans le dépôt. Attention, ces fichiers ont été ré-exportés avec une date fausse (22-23 oct.) : les vraies heures sont celles de `points.js`.
- **Textes** : légendes = premier jet de l'IA corrigé par le groupe ; « Notre regard » = textes du groupe, retouchés le 3 déc., puis **réécrits deux fois avec l'IA le 4 déc.** à la demande de Hugo (v4 en ligne ; trois états côte à côte : `docs/critique-2026-12-04/textes-avant-apres.md` ; archives `data/points-v2-…`, `data/points-v3-…`). Champ `soin` = ligne « Qui fait durer ? » au dos. Le texte de fin (PC et téléphone) est `FIN_TXT` dans `js/cartel.js`.

## Architecture du code

- Site statique, sans framework ni dépendance npm. `dev.html` + `js/` (modules ES) en développement ; `index.html` est **généré** par `python3 tools/bundle.py` (modules embarqués ; depuis le 4 déc. les photos restent des fichiers, `photos/` et vignettes `photos/v/` : 88 Ko au lieu de 7,5 Mo). Le même script écrit `index-horsligne.html` (photos embarquées, pour `file://`, plan B ; ignoré par git, non servi). **Relancer le bundle après toute modification de `dev.html`, `js/` ou `photos/`.** `data/points.js` reste un fichier séparé (pas besoin de rebundler pour un texte).
- `js/app.js` : carte Map3DElement, caméra (`homeCam`, `HOME`, bornes), repères (canvas → WebP, un `Marker3DInteractiveElement` recréé à chaque changement d'état), fiche PC, visite guidée, clavier.
- `js/story.js` : récit téléphone (stories, vol, carte qui se retourne, retour du téléphone via `history.pushState`).
- `js/modes/photo.js` : fiche PC (tirage qui se retourne). `js/cartel.js` : légende et dos du tirage (`versoHTML`). `js/presente.js` : écran QR (SVG généré une fois avec segno). `js/conso.js` : compteur d'appels API. `js/visite.js` : visite guidée.
- `js/son.js` n'existe plus dans le dépôt (son retiré) ; ancienne version dans `docs/archives/`.
- `carnet.html` : page autonome (CSS/JS inline), images dans `carnet/`. Sections `data-court="ordre"` = version Soutenance ; `.court-only` = écran QR final ; textes alternatifs `data-court-k`.
- `tools/build_data.py` + `data-raw/osm.json` → `data/quartier.js` (bâti OSM). `tools/build_limite.py` → `data/limite.js` (obscurité hors du quartier).
- `maquettes/`, `comparatif.html`, `dev.html`, `docs/`, `tools/`, `data-raw/`, `soutenance/` : dans le dépôt mais **pas servis** (`.vercelignore`).

## Clé Google Maps et déploiement

- Variable d'environnement Vercel `GMAPS_KEY` (Production) → le build écrit `config.js` (`window.GMAPS_KEY=…`). Jamais de clé dans le dépôt (il est public). En local : copier `config.example.js` en `config.js`, ou saisir la clé dans le pupitre (gardée en localStorage, prioritaire sur `config.js`).
- Côté Google Cloud : clé restreinte par référent HTTP (`dimitrijevic.fr/*`, localhost pour le dev) et à la Maps JavaScript API.
- Déployer : commit + push sur `main` → Vercel construit en environ 30 s. Vérifier ensuite avec `curl https://dimitrijevic.fr/...`.
- Dépôt : `github.com/lkenak/Portfolio` (ancien nom `tfezduayhd/Portfolio`, redirigé). L'ancien portfolio Next.js est conservé sous le tag `portfolio-nextjs-final`.
- Avant le 4 déc., la source était `~/ProjetMap` sur le PC de Hugo et on copiait vers ce dépôt (rsync). **Désormais ce dépôt est la source unique.**

## Pièges connus (Map3D et autres)

- Un marqueur Map3D ne relit pas son `<template>` : recréer le marqueur à chaque changement d'état.
- Image de marqueur : `<svg width height><image href=dataURI>` (une `<img>` s'affiche à sa taille réelle). Data URI de plus de ~200 Ko → « Maximum call stack size exceeded » dans maps3d.js : WebP, échelle ×2.
- Altitude du centre caméra : 40 m (le sol du 3e est vers 35 m) ; à 0, la cible paraît trop haute.
- Seuils téléphone identiques en CSS et JS : `(max-width: 760px), (max-height: 500px)`.
- Captures headless (Playwright + swiftshader) : lentes ; les repères mettent jusqu'à 25 s à apparaître ; ne pas juger un timing sur une capture.
- Dans le carnet, `html { scroll-behavior: smooth }` : pour un saut instantané, `scrollIntoView({ behavior: 'instant' })`.
- Ne pas nommer une classe `.verso` (collision avec `.st.verso` du récit) : le dos du tirage est `.dos`.

## Préférences de Hugo (façon de travailler)

- Communique en français ; réponses courtes, style télégraphique.
- Proposer des directions (maquettes) **avant** d'implémenter un changement de design ; rejette le style « IA générique » (violet, verre, lueurs).
- Montrer des mesures et des captures avant/après ; pour les textes, montrer l'avant/après.
- Déployer seulement quand Hugo dit « pousse ».
- Ne jamais effacer l'historique des pistes abandonnées : c'est la matière de la soutenance (archiver, pas supprimer).
- Ne pas surinterpréter les photos : décrire simplement, laisser le sens au groupe.

## Ce qui reste à faire

- [ ] **Groupe** : relire les textes v4 (`textes-avant-apres.md`), en refuser ou changer au moins un, valider « Ici, rien ne dure tout seul » et le texte de fin ; remplir les ⚠ de `SOUTENANCE.md` (événement de la veille, qui a pris et écrit quoi).
- [ ] **Groupe** : retourner sur les lieux (Vert-bois, Coworking, Barricade) et photographier les mêmes cadres ; redévelopper les N&B depuis les originaux (réglage commun). C'est ce qui manque pour 17 côté photo (voir `docs/critique-2026-12-04/v2-1-photo.md`).
- [ ] Commiter `photos/v/` (vignettes) avec le reste avant tout push : sinon les repères sont vides en ligne.
- [ ] Répéter au chronomètre ; tester sur plusieurs téléphones ; vérifier la consigne IA auprès de l'enseignant.
- [ ] Optionnel : `www.dimitrijevic.fr` (DNS), Barricade (« interpelle la police » jugé euphémisant par le jury simulé).
- Idées en réserve : frise de la démarche imprimable, objet physique (carte imprimée sur alu).

## Ressources hors dépôt

- Document de soutenance (Claude Docs, privé) : https://claude.ai/artifact/E5XEkLCZVj9uG6wGwS2a7V — copie dans `SOUTENANCE.md`.
- Version 7 avec la maquette alu (artifact claude.ai, privé) : https://claude.ai/artifact/J84ovgC9Cm8zZEBs31io3V — captures dans `carnet/alu.jpg` et `carnet/ia.jpg`.
- Sauvegardes complètes des anciennes versions : `docs/archives/ProjetMap-backup-2026-11-06.tgz` (version avec photos IA, son, Street View) et `…-2026-12-01.tgz` (v1 avant le recentrage).
