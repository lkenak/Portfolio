# Critique complète du site et de la soutenance — 4 décembre 2026

> Après la soutenance : les documents de préparation de l'oral (`SOUTENANCE.md`, rapports 5 et v2-5) ont été retirés du dépôt. Les mentions ci-dessous sont gardées telles quelles ; ces fichiers restent dans l'historique git.

Cinq critiques indépendants (agents spécialisés), chacun avec son angle, puis vérification croisée par l'orchestrateur. Matériel : le site en ligne (97 captures PC 1440/1920, téléphone portrait et paysage, carnet complet et soutenance), le code, `data/points.js`, les 11 photos originales du dépôt, `docs/`.

| # | Regard | Note | Rapport |
| --- | --- | --- | --- |
| 1 | Critique photographique (images + textes) | **13/20** | [1-photo.md](1-photo.md) |
| 2 | Philosophie, sémiologie (le propos) | **11/20** | [2-philo.md](2-philo.md) |
| 3 | Ergonomie, rendu, accessibilité | **15/20** | [3-ux.md](3-ux.md) |
| 4 | Direction artistique (la forme fait-elle sens ?) | **12/20** | [4-dispositif.md](4-dispositif.md) |
| 5 | Jury de soutenance (oral, argumentation) | **13/20** → 16 atteignable | rapport retiré après la soutenance |

## Verdict

**Un site beau et bien fait, au propos sage.** Le savoir-faire est au-dessus d'un atelier de M2 : système graphique tenu partout, récit téléphone bien pensé pour un amphi, accessibilité au-dessus de la moyenne. La pensée reste en dessous. Le site *dit* le temps (dans les textes, les heures, le carnet) plus qu'il ne lui *donne une forme*. Et presque tous les textes reposent sur une seule figure : « l'ancien et le neuf dans le même cadre ».

Ce que le site dit vraiment, une fois les intentions mises de côté : *au lendemain de violences urbaines, la pierre tient et le verre casse ; chacun y verra ce qu'il veut.* La dernière moitié de cette phrase (« Notre regard, et le vôtre », « ce qu'on choisit de regarder ») annule la première.

## Ce qui est fort (les critiques convergent)

- **Le recto/verso : le fait, puis le regard.** C'est la meilleure idée du projet, et une vraie réponse à la contrainte « les représentations ». Les légendes jouent bien leur rôle d'ancrage (Barthes) ; « Pavés descellés et fissurés » en est le modèle.
- **Le passage de la carte en N&B quand une photo s'ouvre** : on change de régime d'image, donc de temps. C'est le meilleur geste formel.
- **Le carnet barré « Ce qui est passé / Ce qui a duré »** : la question appliquée au projet lui-même, avec une rature qui garde lisible ce qui est passé.
- **Quatre ou cinq images qui tiennent seules** : Fashion Week, Barricade, Coworking (la seule vraie photo de rue), Rue boisée (l'enseigne « L'art d'habiller vos fenêtres »), et le trio Barricade / Vert-bois / Pavé.
- **Une phrase de « Notre regard » qui est un vrai relais** : « La fontaine donnait de l'eau. Le mur, lui, porte aujourd'hui le cri d'un autre manque. » « Le temps de la réparation » (Coworking) et Temple vont aussi dans le bon sens.
- **La transparence** sur les pistes abandonnées et sur l'IA.

## Ce qui est trivial

1. **Le contraste réduit à « ancien contre neuf ».** 7 textes sur 11 reposent sur cette figure : « Trois époques se croisent », « Ce qui passe et ce qui dure tiennent dans le même cadre », « partagent le même mur », « Trois immeubles, trois âges », « La ville se lit en couches ». Le champ `statut: dure | passe | deux` range les objets en deux colonnes au lieu de poser une question.
2. **Le même gabarit d'un texte à l'autre** : une phrase qui redécrit l'image, puis une maxime qui recopie la problématique (« C'est l'éphémère qui s'organise », « tout ce qui dure n'est pas en pierre »). Cinq phrases commencent par « Ici ». Le quartier est personnifié (« le quartier se nomme lui-même »), ce qui efface les acteurs réels : la Ville, l'État en 1882, le vitrier, les éboueurs.
3. **« Ce qui passe » réduit à la casse.** Cinq images sur onze montrent du verre brisé ou sa protection, dont trois de suite entre 9 h 58 et 10 h 02. On ne voit jamais un visage, un intérieur ou l'entrée du CNAM.
4. **Les emprunts de forme non retournés vers la question** : le vol de caméra et les stories. Le vol dure 2,2 s, que l'écart réel entre deux photos soit d'une minute ou d'1 h 37 : il efface le temps. Les stories, forme de l'éphémère par excellence (elles disparaissent en 24 h), sont reprises sans que cela soit pensé.
5. **Un style éditorial-brutaliste attendu** (Archivo condensé, Plex Mono, un seul rouge). Il est propre, mais c'est la forme par défaut des sites culturels en 2026.

## Ce qui est mauvais (à corriger, vérifié)

**Erreurs factuelles et contradictions** (vérifiées sur les fichiers et les photos) :

| Où | Problème |
| --- | --- |
| `SOUTENANCE.md:84` | « des pierres qui tiennent depuis **huit siècles** » : 1140 → 2026 = près de **neuf** siècles. |
| `points.js`, Vert-bois | « restauration **au nom des** antiquaires » : la plaque dit « **suivant le vœu des** antiquaires parisiens ». |
| `points.js`, Barricade | « Les passants, eux, continuent leur chemin » : sur la photo, **une personne est arrêtée face à l'inscription**, deux passent. « Une inscription interpelle la police » euphémise « Elle mutile ». La façade est celle du CNAM, votre école, et ce n'est jamais dit. |
| `points.js`, Rue boisée / Coworking | Chronologie de la manifestation contradictoire : panneaux posés « en prévision » d'une part, « la trace d'hier soir » d'autre part. Il faut trancher. |
| `points.js`, Vert-bois | Classé « dure », alors que son tag est l'inscription la plus éphémère de la série et que le texte en fait « le contraste le plus nu ». → « deux ». |
| `points.js`, Sens unique | « le temps n'y va que dans un sens » : contresens, puisque les sacs reviennent chaque matin. C'est un cycle, pas une flèche. |
| `points.js`, légendes | « murées » (ce sont des panneaux, pas de la maçonnerie), « un impact » (il y en a au moins deux), « outils » (ce sont deux mallettes fermées). |
| `dev.html:149` | Filigrane « **TIRAGE ARGENTIQUE** » au dos du tirage, alors que les photos ne sont pas argentiques. C'est un mensonge du dispositif, et un jury le relèvera. |
| `carnet.html:243, 268` | « **La vraie ville** en 3D » : un contresens avec la contrainte « les représentations ». Google 3D est une représentation lisse, non datée, sans événement. |
| `carnet.html:370` | « **La réflexion est à nous. Le code, à l'IA.** » est contredit par `HISTORIQUE-DEMANDES.md` : l'IA a fait le premier tri des photos, retouché les textes « Notre regard » (avec accord) et rédigé le texte de la soutenance et la phrase-réponse provisoire. Un jury qui pose la question met le groupe en difficulté. |
| `SOUTENANCE.md:20` | « Environ 750 mots » : le texte mesuré en fait **≈ 520**, soit **3 min 40 de parole** et ≈ 4 min 20 avec les manipulations. Le risque n'est pas de dépasser, c'est de finir tôt sur un propos mince. |

**Défauts de rendu** (vérifiés sur les captures) :

- **Téléphone, Vert-bois** (`tel-02-photo08-recto`) : le recadrage au centre coupe « J'ai faim », seul « J' » reste visible au bord. C'est la photo d'accroche de la soutenance. Le champ `cadrage` existe dans `story.js` mais n'est renseigné pour aucune photo.
- **Téléphone, verso** : la croix blanche tombe sur le papier clair et se voit à peine. Sur les photos claires, la barre de progression disparaît.
- **PC** : la fiche chevauche le titre et le pupitre, le bouton « Notre regard » ressemble à un pied de fiche, et la navigation boucle de 11 à 01 sans écran de fin (`app.js:217`).
- **Page publique** : « Consommation API » et le champ de clé y sont visibles. C'est de la coulisse.
- **Poids** : `index.html` ≈ 7,5 Mo, avec les photos embarquées en base64 avant le code. En 4G d'amphi partagée par 20 à 30 téléphones, « Commencer » ne répond pas pendant 10 à 25 s.
- **N&B** : le traitement est inégal et forcé (15 à 18 % de noir pur sur Arboricole, Barricade et Sens unique). Barricade a un rendu HDR avec des halos, presque synthétique. C'est gênant dans un projet qui a retiré ses images Midjourney par principe : les images dramatisent alors que vos légendes s'interdisent l'adjectif.

## Les trois idées sur lesquelles les critiques convergent

Ces idées sont proposées indépendamment par plusieurs critiques. Ce sont les signaux les plus forts.

1. **« Ici, rien ne dure tout seul »** (philosophie, soutenance, et la direction artistique via le minium). C'est le déplacement qui fait passer le projet de l'illustration à la pensée : ce qui dure, c'est ce dont quelqu'un prend soin. La pierre a ses restaurateurs (plaque de 1882), le verre ses vitriers (Coworking, 9 h 58), « J'ai faim » n'a personne. Ce n'est plus une propriété des choses, c'est un travail et un pouvoir. Références : Riegl, Denis et Pontille (*Le Soin des choses*). Le minium, la couleur de l'antirouille qui fait durer le métal, prend alors tout son sens. Cela remplace « Ce qui dure, c'est ce qu'on choisit de regarder », une phrase que les photos démentent : la tour dure sans qu'on la regarde, et le tag regardé sera effacé.
2. **Retourner sur les lieux** (philosophie, dispositif, soutenance). Refaire 4 ou 5 cadrages, voire les 11, un mois après, et ajouter un second tampon daté au dos de chaque tirage : le tag est-il effacé, la vitre remplacée, les panneaux encore là ? « Aujourd'hui » devient une durée mesurée, et la réponse un résultat plutôt qu'une maxime. Coût : une matinée de terrain et 2 à 4 h d'intégration. C'est la meilleure chute possible pour la soutenance.
3. **Assumer le politique.** Nommer l'événement de la veille, écrire « Elle mutile » en clair, dire « notre école ». Préparer une phrase sur l'esthétisation avant que le jury ne la pose (Rosler, *The Bowery in Two Inadequate Descriptive Systems*). Ouvrir la soutenance sur « J'ai faim » pour montrer un geste d'interface est éthiquement fragile si ce n'est pas tenu.

## Désaccords entre critiques

- **Le vol de caméra** : le philosophe y voit une bonne intuition ; le directeur artistique y voit un regard de drone qui contredit la marche (de Certeau joue contre le survol). Mon avis : le garder, mais lui faire porter le temps réel, par exemple une horloge qui avance de « +1 h 37 » pendant le vol.
- **La note d'ensemble** : l'ergonome monte à 15, parce que la forme compense en partie le propos ; le philosophe descend à 11. La moyenne, autour de 13, est honnête : un bon projet, qui n'a pas encore trouvé sa pensée.

## Plan d'action proposé

**A. Corrections sans débat (≈ une demi-journée, gain sûr)**
1. Corriger les erreurs factuelles du tableau ci-dessus (neuf siècles, vœu, « obturées », mallettes, impacts) et le filigrane « tirage argentique ». Supprimer ou remplacer « la vraie ville » dans le carnet.
2. Renseigner `cadrage` dans `points.js`, en commençant par Vert-bois, pour que « J'ai faim » soit dans le cadre sur téléphone. Rendre la croix lisible au verso.
3. Publier un `index.html` sans photos embarquées : le dossier `photos/` est déjà servi. Réexporter les photos à environ 1200 px.
4. Retirer « Consommation API » et le champ de clé de la page publique.
5. Corriger le chronométrage dans `SOUTENANCE.md` (≈ 520 mots).

**B. Décisions du groupe** (touchent vos textes et votre propos : à décider avec Antoine, Alban et Sofiane)
6. La phrase-réponse : « Ici, rien ne dure tout seul » est la proposition recommandée, mais c'est à vous de la choisir.
7. Réécrire Barricade, Vert-bois (statut), Sens unique et Rue boisée. Les pistes avant/après sont dans [1-photo.md](1-photo.md) et [2-philo.md](2-philo.md).
8. Restructurer la soutenance : l'œuvre d'abord (démonstration sur 3 photos), la fabrication ensuite, puis la réponse adossée aux photos. Placer le QR à la fin et le laisser à l'écran pendant les questions. Un texte à 4 voix réécrit (≈ 500 mots, ≈ 4 min) est dans [5-soutenance.md](5-soutenance.md) § 12.
9. Rendre la part de l'IA exacte et la faire porter par Hugo, sous forme de principe : « l'IA fabrique l'outil, jamais l'image du quartier », sous réserve que ce soit vrai. Ce point est à arbitrer avec le groupe.

**C. Si vous avez une matinée**
10. Le retour sur les lieux (second tampon daté). C'est l'action qui rapporte le plus en propos comme en soutenance.
11. Une boucle vidéo de 5 s de la maquette en aluminium qui se froisse (dans le carnet), ou une vraie feuille d'aluminium froissée à l'oral. C'était la seule forme qui donnait corps à l'irréversible.

## Limites de cette critique

- Les captures ont été faites en headless, avec un rendu 3D logiciel : la fluidité et les temps de chargement de la carte ne sont pas jugés. Les captures `pc-02-photo02-verso` et `pc-02-photo05-verso` montrent le recto, car le clic du script de capture a échoué (pas forcément un bug du site).
- Les 8 photos écartées n'ont été vues que par la planche du carnet ; les originaux pleine résolution ne sont pas dans le dépôt.
- Les textes « Notre regard » sont ceux du groupe : les rapports proposent des pistes de reformulation, mais aucun texte n'a été modifié.
