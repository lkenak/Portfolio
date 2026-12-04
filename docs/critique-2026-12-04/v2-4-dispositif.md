# La forme fait-elle sens ? Seconde lecture, après les corrections du 4 décembre

*Même regard d'atelier, même exigence. Sources : `dev.html`, `js/app.js`, `js/story.js`, `js/cartel.js`, `js/modes/photo.js`, `carnet.html`, `data/points.js`, captures `shots2/` (sans fond Google ; je l'ai rétabli mentalement à partir de `shots/`). Rapport précédent : `docs/critique-2026-12-04/4-dispositif.md` (12/20).*

---

## 0. Verdict d'entrée

Le groupe a fait le ménage, et il l'a bien fait. Les contresens de **texte** ont disparu : « la vraie ville » est devenue « la ville selon Google, sans date », il n'y a plus de filigrane mensonger, le verso est signé du groupe, le code couleur décoratif a été retiré. Surtout, le projet a trouvé **sa phrase** : « Ici, rien ne dure tout seul », appuyée sur la question « Qui fait durer ? ». C'est une vraie pensée du temps, celle de la maintenance, et elle est supérieure à la réponse précédente.

Mais une seule des nouveautés est une **forme** : la ligne du temps proportionnelle des stories. Le reste relève encore de l'étiquette. Le vol affiche « 1 h 37 plus tard » et dure exactement autant que « 1 min plus tard ». Les « deux horloges » tiennent dans 10 px de mono, en bas à droite, et disparaissent quand une photo s'ouvre, c'est-à-dire au moment précis où les deux temps se superposent. Et la nouvelle thèse rend plus visible encore la grande faiblesse du dispositif : **un site qui affirme que rien ne dure tout seul, et qui, lui, dure tout seul.** Rien ne s'y use, rien n'y demande d'entretien, rien ne change d'une visite à l'autre.

---

## 1. Contradictions et trivialités du premier rapport : où en est-on ?

### 1.1 Contradictions

| # | Contradiction (rapport du 4 déc.) | État | Commentaire |
|---|---|---|---|
| 1 | « La vraie ville en 3D » contre la contrainte « les représentations » | **Résolue** (texte) | Carnet : « Pas "la vraie ville" : une représentation sans date et sans événement, sous des photos datées à la minute. » C'est exact et bien écrit. Crédits PC : « Le fond : la ville selon Google, des images sans date ». Il reste un résidu : le tampon « Google 3D : dure » est toujours sur l'écran du 23 octobre. On peut le défendre comme une décision d'époque. |
| 2 | Le vol aérien contre la marche, et l'effacement du temps réel | **Atténuée, à peine** | L'écart réel est désormais **écrit** (« 9 h 59 · 1 min plus tard »), mais le vol dure toujours 2,2 s sur téléphone et 3,6 s sur PC quel que soit l'écart (`story.js` l. 192, `app.js` l. 280). Le grand numéro « 03 » occupe encore la moitié de l'écran (`tel-03-vol`) et l'heure n'est qu'un sous-titre. Le texte dit « 1 h 37 », le mouvement dit « pareil » : **la forme dément l'étiquette.** On reste au-dessus des toits. |
| 3 | Filigrane « tirage argentique » contre « le fait d'abord » | **Résolue** | « Arts et Métiers · 6.11.2026 » est vrai. C'est neutre et décoratif, mais ce n'est plus faux. Le carnet avoue l'erreur (« Relire contre nous-mêmes »), ce qui est élégant. |
| 4 | Le N&B « intemporel » face aux traces d'hier soir | **Atténuée** (texte) | Regard du *Chemiseur* : « La photo est belle, et c'est ce qui nous gêne ». Carnet : « Le noir et blanc rend cette casse belle : c'est un risque ». La gêne est dite, ce qui est honnête. La phrase-clé, « la photo est ce qui fait durer ce qui passe », manque toujours. Elle tomberait pourtant parfaitement dans « Qui fait durer ? » : *nous aussi, en photographiant*. |
| 5 | Une carte qui fige face à un sujet qui passe | **Intacte, et aggravée** par la nouvelle thèse | Rien ne vieillit, rien ne s'use, rien ne change d'un visiteur à l'autre. « Rien ne dure tout seul » est affirmé par un objet qui dure tout seul. |
| 6 | Le minium (antirouille) assigné à « passe » | **Atténuée, mais devenue incohérente** | Les choix justes : le minium marque le lieu regardé et « Qui fait durer ? » au dos, et le CSS le dit : « ce qui fait durer le métal ». Mais le titre peint toujours **« CE QUI PASSE »** en minium (`h1 .passe`), tout comme « Ce qui est passé », les ratures, et « personne » dans l'écran « Qui fait durer ? ». Le minium marque donc à la fois le soin et l'abandon. Ce n'est plus une inversion, c'est **une polysémie non pensée**. Le paradoxe qui sauverait tout (« une couche provisoire posée pour que le métal dure : ce qui passe protège ce qui dure ») n'est écrit nulle part. |
| 7 | La signature du lieu sous le texte du groupe | **Résolue** | « — Alban, Antoine, Hugo, Sofiane · Vert-bois ». Il faudrait aller plus loin : les quatre noms tombent juste sous « Qui fait durer ? » sans que la forme ose la réponse, *eux*. |

### 1.2 Neutre ou décoratif

| Élément | État |
|---|---|
| Code couleur des étiquettes sans légende | **Résolu** (retiré ; le champ `statut` dort dans les données, sans conséquence). |
| Grand numéro pendant le vol | **Intact.** C'est toujours l'élément dominant de la transition. |
| Tampon minium | **Atténué.** Avec « Qui fait durer ? », la lecture *archiver, c'est faire durer* devient disponible, mais elle n'est pas formulée. |
| « Consommation API » visible du public | **Résolu** (pupitre caché, sauf `?pupitre`). |

### 1.3 Ce que j'avais relevé ailleurs

- **La lumière suit le périmètre administratif, pas la marche** : **intact**. Le trajet n'est toujours pas tracé.
- **Positions estimées affichées au mètre** : **intact**. Rien ne distingue les six repères sans GPS.
- **Le passage couleur → N&B** (le meilleur geste) : **toujours pas nommé**. Pire, la seule ligne qui nomme les deux temps (`.credit`) est masquée quand une fiche s'ouvre (`body[data-open] .credit { visibility: hidden }`), donc au moment exact où le geste a lieu.
- **Le dos « trop propre »** (mono composée, voix de cartel) : **intact**.

### 1.4 Trivialités

- **Grammaire « web narratif 2020-2026 »** : **atténuée sur un point**. La barre des stories est devenue une ligne du temps, voir 2.1. Le reste (« Commencer · 11 photos · 5 min », toucher les bords, gros numéro, scroll-snap) est inchangé.
- **Uniforme « éditorial brutaliste »** : **intact**. Sa défense n'est toujours pas formulée.
- **« Et vous, qu'avez-vous vu ? »** : **intact**. Le dispositif reste fermé, la question promet ce que la forme refuse. Elle sonne même plus faux après « rien ne dure tout seul » : on demande au visiteur ce qu'il a vu, jamais ce qu'il fait durer.
- **La carte Google en « wow »** : **atténuée** par la mention « sans date », mais la carte reste montrée, pas retournée contre elle-même.

---

## 2. Les nouveautés pensent-elles le temps ?

### 2.1 La ligne du temps proportionnelle : oui, c'est une forme
C'est la seule correction qui transforme une forme empruntée en forme pensée. Sur `tel-02-photo08-*` et `tel-04-fin`, on lit sans un mot : une photo isolée à 8 h 57, une grappe vers 10 h, une autre vers 10 h 45, **le grand blanc de midi**, deux photos à la fin. La story, forme de l'éphémère, retrouve son temps. C'est exactement ce que je demandais.

Il y a deux limites :
- le blanc n'est pas nommé (« au CNAM, en cours ») ;
- la ligne n'existe que sur téléphone. La visite PC, celle de la projection, n'a qu'un compteur « 07 / 11 ».

Défaut mineur : en verso, les heures de la ligne transparaissent au-dessus du dos du tirage (`tel-02-photo08-verso`).

### 2.2 « 1 min plus tard », « 1 h 37 plus tard » : une étiquette
Bonne idée, mal incarnée : la phrase est vraie, la durée du vol est fausse. Tant que le mouvement ne change pas avec l'écart, c'est un sous-titre posé sur un générique. Sur PC, l'information se perd dans le bouton central (« Vers 03 · Arrêt de bus · 1 min plus tard »).

### 2.3 Les « deux horloges » des crédits : une note de bas de page
La formule est juste (« la ville selon Google, des images sans date »). Mais le décalage entre les deux temps est **énoncé une fois, en petit, au repos**. Il n'est jamais **mis en scène** à l'instant où la photo du 6 novembre se pose sur le gris de Google. Sur téléphone, il figure dans l'accueil, puis disparaît. L'idée A demandait que la forme pense le décalage ; ici, c'est une légende qui le mentionne.

### 2.4 Le minium sur le lieu regardé
C'est cohérent avec l'obscurité (on éclaire ce qu'on regarde) et avec l'antirouille (on regarde, donc on fait durer). Mais c'est la logique de **l'ancienne** réponse, « ce qui dure, c'est ce qu'on choisit de regarder », que le carnet déclare elle-même « passée ». La nouvelle réponse, la maintenance, ne se retrouve que dans la ligne « Qui fait durer ? » du verso. Elle est forte, mais c'est du texte.

### 2.5 Le dos du tirage
Il est vrai, signé, et la ligne « Qui fait durer ? » est le meilleur ajout éditorial depuis le recto/verso : « « J'ai faim » : personne » est une vraie phrase. Formellement, rien n'a bougé : même papier immaculé, même mono, même tampon.

### 2.6 Les photos entières
Le cadre carré des photographes est respecté, ce qui est juste sur le plan éthique. Formellement, cela donne deux bandes noires sur téléphone : c'est neutre.

### 2.7 Le carnet
- « Qui fait durer ? » (triptyque) est le meilleur écran de la version soutenance. Il est clair, montré, et le minium y joue enfin un rôle de sens… sauf qu'il colore « personne », c'est-à-dire l'abandon (voir 1.1, n° 6).
- « Relire contre nous-mêmes » applique la thèse au projet, avec honnêteté. Risque à l'oral : faire entendre que la critique, comme le code, vient de l'IA. Il faut insister sur « vérifiée sur nos photos ».
- « Ici, rien ne dure tout seul. » est une bonne réponse, nette, sans emphase. Elle oblige désormais la forme à suivre.

---

## 3. Nouvelles faiblesses

1. **La thèse contre le dispositif.** « Rien ne dure tout seul » est la phrase de la maintenance (Denis et Pontille). Le site, lui, n'a besoin de personne : mêmes images, même état, pour chaque visiteur et pour toujours. C'est la contradiction n° 5 du premier rapport, devenue centrale parce que la thèse la désigne.
2. **Le vol qui ment sur sa durée** : un texte qui dit « 1 h 37 » sur un mouvement de 2,2 s. Avant, le vol effaçait le temps sans rien dire. Maintenant, il l'efface en le disant.
3. **Le minium à deux sens** (soin et abandon, lieu regardé et titre « ce qui passe ») sans règle formulée. Un jury attentif demandera : « Que veut dire votre rouge ? »
4. **Les deux horloges masquées au moment où elles comptent** (fiche ouverte). Elles sont absentes sur téléphone après l'accueil.
5. **Une asymétrie PC / téléphone** : la ligne du temps, seule forme temporelle neuve, est absente de la version projetée.

---

## 4. Note : **14 / 20** (contre 12)

**Ce qui fait monter (+2)** :
- tous les contresens de texte sont corrigés (« vraie ville », filigrane, signature, code couleur, pupitre) ;
- la ligne du temps proportionnelle est une forme réelle ;
- « Qui fait durer ? » et « Ici, rien ne dure tout seul » donnent enfin un **concept** au projet, et rendent lisibles après coup le tampon (l'archive) et le minium (l'antirouille).

**Ce qui empêche 15** :
- l'idée A n'est appliquée qu'aux deux tiers, et surtout dans sa partie la plus facile (les mots) : le vol n'est pas devenu le temps, le décalage Google / marche n'est pas mis en scène ;
- l'idée B (seconde date, irréversibilité) n'est pas faite ;
- le cœur du dispositif (survol, carte figée, repères immobiles) n'a pas été repensé à partir de la question. Il a seulement été légendé.

Le temps est **mieux dit** qu'avant. Il n'est **formé** qu'à un seul endroit.

---

## 5. Ce qui manque pour 17 / 20

Pour atteindre 17, il faut que la forme obéisse à la thèse : **quelque chose doit s'user, et le site doit avoir une seconde date**. À mon estimation, l'IA seule peut amener le projet à 16. La dernière marche demande le groupe.

### (a) Réalisable par l'IA seule, dans le code, en quelques heures

Classé par rapport gain / coût.

1. **La troisième horloge : « aujourd'hui »** (30 min, risque nul).
   - Calculer au chargement le nombre de jours écoulés depuis le 6.11.2026.
   - Ajouter une seconde ligne au tampon du dos (`cartel.js`, `versoHTML`) : « Regardé le 4.12.2026 · 28 jours après ».
   - Ajouter au crédit et à l'accueil (`dev.html`, `.credit` et `.i-temps`) : « Vous regardez 28 jours après ».
   - Effet : le « aujourd'hui » de la question devient mesurable, et chaque visite date la photo. C'est le premier pas vers la seconde date, sans terrain.

2. **Le vol devient l'horloge** (2 h, risque faible).
   - `story.js` (`flyTo`) et `app.js` (`tour.go`) : rendre la durée du vol fonction de l'écart réel, par exemple `1,2 s + 1,5 s × log2(1 + dt/5)`, plafonnée à environ 7 s (1 min ≈ 1,5 s ; 1 h 37 ≈ 7 s).
   - Remplacer le grand numéro par **les minutes qui défilent** (`9 h 58 → 9 h 59`, compteur en `requestAnimationFrame`, même typographie).
   - Pour le blanc de midi : la caméra s'arrête au-dessus du CNAM avec « 10 h 48 → 12 h 25 · en cours, au CNAM ».
   - Garder `reduced` à 0. Faire la même chose sur PC.
   - Effet : la contradiction n° 2 passe d'« atténuée » à « retournée ».

3. **Les tirages pâlissent quand on les regarde** (variante de l'idée B, 2 à 3 h, risque moyen). C'est la seule forme qui incarne « rien ne dure tout seul ».
   - Un compteur de regards par photo (`localStorage`, dans le même `store` que `app.js`). À chaque ouverture et chaque retournement, un voile s'ajoute : `filter: sepia() contrast() brightness()` plus un léger jaune, plafonné vers 35 % pour garder la lisibilité. Il s'applique dans `story.js` (`photo()`), `modes/photo.js` (`frame()`) **et sur les vignettes de la carte** (`app.js`, `vignette()`, à redessiner selon le compteur).
   - Effet : la carte change pendant la visite. C'est la réponse à « une carte qui fige ».
   - Au dos : « Regardée 3 fois ». À la fin, la question « Et vous, qu'avez-vous vu ? » cède la place à « Ce que vous avez regardé a pâli. Ici, rien ne dure tout seul : ni nos images. »
   - Risques :
     - en amphi, chacun découvre les photos une seule fois, il faut donc que l'usure se voie dès la deuxième ouverture et au « Revoir » ;
     - prévoir `?neuf` pour le poste de projection, et le dire dans le carnet ;
     - **c'est un choix d'auteur sur leurs propres photos : le groupe doit le valider.**
   - Variante collective (4 à 6 h, risque élevé à J-1 : fonction Vercel et stockage KV, trente téléphones à la fois) : les images pâlissent pour tous, et un geste « repasser une couche » les restaure. La maintenance devient partagée. C'est magnifique sur le papier, mais je la déconseille avant la soutenance.

4. **Nommer le passage d'un temps à l'autre** (30 min, risque nul).
   - Quand une fiche s'ouvre et que la carte vire au gris, afficher sur la carte une ligne mono : « Google, sans date → nous, 6.11.2026 · 10 h 47 ».
   - Ne plus masquer `.credit` pendant la fiche.
   - Effet : le meilleur geste du site devient explicite au bon instant.

5. **Tracer la marche** (1 à 2 h, risque faible).
   - Dans `app.js`, un `Polyline3DElement` relie les onze lieux dans l'ordre, d'un trait d'encre fin.
   - Pointillé sur les segments dont une extrémité est estimée, **interruption** entre 10 h 48 et 12 h 25.
   - Repères estimés : vignette sans bord blanc, ou « ≈ » sur l'étiquette.
   - Mention « trajet reconstitué ».
   - Effet : la lumière et la ligne parlent enfin de la marche, pas seulement de la préfecture.

6. **Montrer le froissement, en vrai** (1,5 à 2 h, risque moyen).
   - Le code de la maquette alu existe : `docs/archives/ProjetMap-backup-2026-11-06.tgz` contient `js/app.js` (fonction `fold`, uniforme `crumple`) et `data/quartier.js`.
   - Méthode : extraire l'archive dans un dossier temporaire, servir la page, faire glisser le curseur Temps de 0 à 1 en 5 s sous Playwright (`recordVideo`), puis compresser en webm d'environ 1 à 2 Mo.
   - Intégration : `<video autoplay muted loop playsinline poster="carnet/alu.jpg">` dans l'écran « Une maquette en aluminium » du carnet, et éventuellement en fond de l'écran « bilan ».
   - Risque : la vieille version peut dépendre de tuiles Google désormais refusées. Vérifier qu'elle tourne sur la maquette OSM.
   - **Ne pas fabriquer une fausse boucle** à partir de `alu.jpg` (filtre SVG de déplacement) en la présentant comme la v7 : ce serait refaire l'erreur du « tirage argentique ». Si l'on doit simuler, écrire « reconstitution ».

7. **Arbitrer le minium par écrit** (15 min).
   - Une phrase dans le carnet (écran du 23 oct., « Ce qu'il en reste ») : « Le minium est une couche provisoire, posée pour que le métal dure : ce qui passe protège ce qui dure. C'est pour cela qu'il colore à la fois "ce qui passe" et "qui fait durer". »
   - Effet : la polysémie devient une thèse au lieu d'une inconstance.

8. **Ligne du temps sur PC** (1 h). Reprendre `.st-prog` en bas de la fiche PC et dans la visite, avec le blanc de midi légendé.

Gain estimé si 1 à 5 et 7 sont faits : environ 16. Le n° 3 compte pour moitié.

### (b) Nécessitant le groupe

1. **« Un mois après »** (une matinée à deux ou quatre, avant la soutenance). Refaire les onze cadrages, ajouter un champ `apres` dans `data/points.js` et un second tirage glissé sous le premier, avec un second tampon (« Revu le 5.12.2026 · 9 h 02 »). L'intégration, ensuite, est à la portée de l'IA (2 à 4 h). **C'est ce qui fait passer de 16 à 17 ou 18** : la seule vraie seconde date, celle qui transforme « dire le temps » en « mesurer le temps ». La thèse s'y prête idéalement : l'aggloméré est-il retiré ? « J'ai faim » est-il effacé ? Par qui ?
2. **Valider la variante « pâlir »** (a-3). C'est leur image qu'on abîme, la décision leur revient.
3. **Une main sur le dos** : la ligne « Qui fait durer ? » ou les initiales écrites au crayon, scannées (une heure, quatre personnes). Le dos cesse d'être un cartel de musée.
4. **Situer les six positions estimées et le trajet réel**, de mémoire, carte en main (30 min) : préalable honnête au tracé a-5.
5. **À l'oral** : la feuille d'alu froissée devant le public, ou tenue déjà froissée. Il faut aussi la phrase qui manque toujours : « La photo aussi fait durer ce qui passe. Au dos de chaque tirage, à la question "qui fait durer ?", il y a nos quatre noms. »

---

*En une ligne : le projet a trouvé sa thèse, « rien ne dure tout seul », mais sa forme dure encore toute seule. Qu'une image s'use ou qu'une seconde date apparaisse, et la forme dira enfin ce que disent les textes.*
