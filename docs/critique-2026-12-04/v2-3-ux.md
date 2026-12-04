# Rendu et ergonomie, seconde lecture (4 décembre, après corrections)

Même regard, même exigence que dans `docs/critique-2026-12-04/3-ux.md`. Sources : le diff de `dev.html`, `js/app.js`, `js/story.js`, `js/modes/photo.js`, `js/cartel.js`, `tools/bundle.py`, `carnet.html`, `.vercelignore`, puis une relecture complète des fichiers modifiés (pas seulement des hunks). J'ai aussi regardé les captures `shots2/` (servies sans clé Google, donc sans carte) et les ai comparées à `shots/`. Contrastes calculés selon la formule WCAG.

---

## 1. Le top 10, point par point

| # | Correction demandée | Verdict | Preuve |
| --- | --- | --- | --- |
| 1 | Ne plus embarquer les photos | **Faite** (l'essentiel) | `index.html` fait 88 Ko, sans `window.PHOTOS =` (la seule occurrence restante est le test `app.js:13`). `bundle.py:41-51` produit deux sorties. Vignettes de 7 à 12 Ko (`app.js:144`). Restes : les photos ne sont pas réexportées (315 à 718 Ko chacune), aucune préfiguration pendant le vol, vignettes faites à la main (aucun script), et `photos/v/` **non suivi par git** (`?? photos/v/`), alors qu'un push sur `main` = la production. |
| 2 | × et progression lisibles (téléphone) | **Faite, avec un défaut nouveau** | × sur fond `#0b0b0bcc` (`story.js:41`), lisible au verso (`tel-02-photo01-verso`). Progression : la ligne du temps est posée sur la bande noire, donc lisible. Mais les points 02 à 06 et 07 à 09 se fondent en pâtés, et le point courant est **recouvert par ses voisins** (`tel-02-photo04-recto` : le point minium est à moitié caché). Les `<i>` sont peints dans l'ordre, et `.cur` n'a pas de `z-index` (`story.js:37`). |
| 3 | Recadrage téléphone | **Faite** (`contain`), **défaut nouveau** | « J'ai faim » est visible (`tel-02-photo08-recto`), les trois chemises aussi (`-04`). Mais le coin corné et ⤢ restent collés aux coins de la **zone** et non de la photo : ils flottent sur la bande noire, environ 95 px sous le tirage (`tel-02-photo08-recto`, coin à y ≈ 1 100-1 160 px en 2x, photo qui finit à 970). En portrait, ⤢ « en grand » affiche la même largeur, 390 px : le bouton ne sert à rien. |
| 4 | Fiche PC sans chevauchement, photo rapprochée | **Faite à 1440, partielle à 1920** | `.head` et `.credit` masqués (`dev.html:120`), pupitre caché, écart de 28 px (`photo.js:10, 25`) : `pc-02-photo01-recto` est propre. À 1920 (`pc1920-photo-vert-bois`), le vide est passé du milieu à la gauche (environ 610 px) : le bloc photo + fiche est décentré par rapport à la barre du bas (centre de la barre à 960, centre du bloc vers 1 245). |
| 5 | « Notre regard » plein, libellé qui change, « Suivante » | **Faite** | `dev.html:69-74`, `cartel.js:13-17`, `photo.js:144` ; `pc-02-photo01-verso` affiche « La photo ». Réserve : au survol, le texte papier sur minium fait 3,82:1 à 12 px (`dev.html:70`). |
| 6 | Coulisses hors de la page publique | **Faite, message à reprendre** | `.desk` caché sauf `?pupitre` ou `file:` (`dev.html:31`, `app.js:29-30`) ; panne publique (`app.js:71`). Mais le texte de panne (`dev.html:135`) cite « Visite guidée » **et** « Commencer » sur les deux appareils (le PC n'a pas de « Commencer », le téléphone pas de « Visite guidée »). Il laisse un « « » orphelin en fin de ligne (`pc-01-accueil` : « ou « / Commencer »), car le HTML statique ne passe pas par `esc`. Il reste aussi affiché pendant la carte de fin (`dev.html:133` ne couvre pas cet état). |
| 7 | Code couleur expliqué ou abandonné | **Faite** (abandonné) | `app.js:157` : étiquette noire, minium pour le lieu ouvert seulement. Le carnet est mis en cohérence (`carnet.html:268`). C'est la bonne décision. |
| 8 | Fin sur PC | **Faite**, ← en visite **non faite** | Carte de fin (`app.js:244-260`, `pc-03-fin`), aussi en fin de visite (`app.js:273`), plus de modulo. Mais ← reste masqué pendant la visite (`dev.html:118`) et ArrowLeft y est ignoré (`app.js:299-303`). |
| 9 | Contrastes, typographie française | **Partielle** | `--ink-3` #5e5e5b : 5,16:1 sur le papier, 5,76:1 sur le panneau (OK). `esc` pose des insécables (`cartel.js:20-21`, vérifié octet par octet : U+00A0), et `story.js` l'utilise. **Non fait** : un minium foncé pour le petit texte (`story.js:149`, en style inline, toujours 3,82:1) ; les chaînes en dur échappent à `esc` (`app.js:251`, `dev.html:129, 135, 136`). Dans le carnet, la césure « repré-sentations » est toujours là (`carnet.html:229`), et « Notre réponse » est toujours **sous** la phrase (`carnet.html:531-532`, `carnet-soutenance-06`). |
| 10 | Fiche PC en dialogue, focus ; vol interruptible | **Partielle** | `role="dialog"`, `aria-modal`, `aria-labelledby` et le focus sur × sont faits (`photo.js:124, 130` ; contour visible dans `pc-02-photo01-recto`). Masquer `.head`, `#pins` et `.credit` avec `visibility` les sort aussi de la tabulation, ce qui est un effet heureux. **Non fait** : rendre le focus à la fermeture (`photo.js:159`), déplacer le focus dans le récit téléphone, et rendre le vol interruptible (`story.js:197-198`, `busy`). |

Bilan : 6 corrections faites, 4 partielles, aucune ignorée. C'est un travail sérieux. Mais trois des corrections ont amené un défaut nouveau (points 2, 3 et 6).

---

## 2. Bugs et régressions introduits

| # | Gravité | Défaut | Preuve | Cause |
| --- | --- | --- | --- | --- |
| R1 | **Forte** (visible) | **Paysage** : les heures de la ligne du temps (« 8 h 57 ») chevauchent la méta « 01 / 11 · BOULEVARD… » au recto | `paysage-02-photo01-recto` (et au verso dans les captures, corrigé depuis par `story.js:40`, qui ne vaut **que** pour le verso) | `.st-prog em` à 28 px (`story.js:38, 81`) ; le bandeau commence à 30 px (`story.js:76`) |
| R2 | **Forte** (clavier) | Sur PC, en navigation libre, « Suivante » **perd le focus** : le bouton est détruit par `side.innerHTML = …` (`photo.js:133`), le focus retombe sur `body`, et la tabulation suivante repart du haut du document | lecture de `photo.js:129-136` | la fiche n'est pas recréée (`fresh` faux), seul son contenu l'est |
| R3 | Moyenne | Coin corné et ⤢ détachés de la photo (sur la bande noire) | `tel-02-photo08-recto`, `-04` | `story.js:21, 29` positionnés sur `.st-front` ; image en `contain` (`story.js:25`), `objectPosition` forcé à `center` (`story.js:165`) |
| R4 | Moyenne | Ligne du temps : point courant recouvert, pâtés illisibles | `tel-02-photo04-recto`, `tel-04-fin` | `story.js:36-37` : points de 8 px pour des écarts de 1 à 3 px |
| R5 | Moyenne | Sans carte, le vol affiche un grand numéro **blanc sur papier** (illisible) et impose 1,6 s d'attente vide, dix fois | `tel-03-vol` | `story.js:61, 192` : la minuterie tourne même si `map` est nul |
| R6 | Faible | ← visible mais **mort** à l'accueil et sur la photo 01 (avant, à l'accueil, il ouvrait la 11) | `pc-01-accueil`, `pc-02-photo01-recto` | `app.js:307, 311` sans état désactivé |
| R7 | Faible | Après la fin de la visite, `#next` garde l'`aria-label` « Terminer la visite », alors qu'il relance la photo 01 | `app.js:245` (`fin()` ne remet pas l'étiquette, contrairement à `quit()`, `app.js:289`) | |
| R8 | Faible | Carte de fin PC : « « J'ai faim » » avec des espaces sécables ; titre à veuve (« ICI, RIEN NE DURE TOUT / SEUL. ») ; pas d'`aria-modal` ; focus perdu après « Explorer le plan » ; ← depuis la fin ne revient pas à la 11 (le téléphone, si : `story.js:205`) | `pc-03-fin`, `app.js:251, 255, 307`, `dev.html:124` | |
| R9 | Faible | Décentrage à 1920 | `pc1920-photo-vert-bois` | `photo.js:10` `justify-content: flex-end` sans borne de largeur |
| R10 | Faible | Thème sombre : en paysage et en fin de récit, le rail de la ligne du temps est codé en dur `#14141433`, donc invisible sur le papier sombre | `story.js:58, 82` | |
| R11 | Risque de mise en ligne | `photos/v/` n'est pas suivi par git : en production, les repères seraient des carrés vides (`loadImg` renvoie `null` sans erreur). `index-horsligne.html` (7,3 Mo, non suivi) risque d'être commité dans un dépôt public. | `git status` | |
| R12 | Faible | Plan B sur clé USB (`file://`) : le pupitre s'affiche d'office et une carte en panne y montre le **champ de clé**, pas le message public. Sur l'écran projeté, ce sont les coulisses qui reviennent. | `app.js:29, 72-74` | |

Vérifié sans régression : `?photo=` (il passe par `startMap().then`, qui se résout aussi en cas de panne, donc la photo s'ouvre même sans carte, sur PC comme sur téléphone) ; la visite guidée (« Suivante » → `step(1)` → `tour.next()`, « Terminer » → `fin()`) ; Échap sur la fin ; le bundle hors ligne (les vignettes lisent `p.photo` en base64, le canvas n'est pas « souillé ») ; le mouvement réduit (rien de neuf n'anime hors de `transition`) ; les contrastes du dos (`.v-soin b` #b3300f, 5,5:1).

---

## 3. Nouvelle note : **16,5 / 20** (avant : 15)

**Ce qui fait monter la note.** Le risque n° 1 du jour J (7,5 Mo bloquants) est levé. Le téléphone montre enfin les photos entières : la fin de « J'ai faim » tronqué, c'est le bug de contenu le plus grave qui disparaît. Les coulisses ne sont plus en façade, et la panne de carte est un message, plus un formulaire. La fiche PC est nette à 1440 et « Notre regard » y est enfin l'action principale. Le PC a une vraie fin. Les insécables sont traités à la source. L'abandon du code couleur, enfin, rend le système plus honnête : le minium ne signifie plus qu'une chose (« ici »).

**Ce qui la retient sous 17.** Deux régressions visibles le jour J : le paysage (R1) et le coin corné qui flotte (R3). La ligne du temps est une belle idée, mais elle est mal dessinée : un indicateur dont le point courant disparaît sous ses voisins manque sa fonction première. Le clavier PC perd le focus à chaque « Suivante » (R2). Le cas sans carte reste brut (R5, R6, texte de panne). Et les petits restes de la première critique sont toujours là : minium en petit texte, vol non interruptible, ← en visite, « Notre réponse » sous la phrase.

---

## 4. Ce qui manque pour 17 / 20

Les huit premiers points suffisent pour 17. Ils représentent environ 2 h de travail.

1. **Paysage, chevauchement (R1)** : `story.js:81`, ajouter `.st-prog em { display: none; }` dans le bloc `@media (orientation: landscape)` (la méta du bandeau donne déjà l'heure). Sinon, `story.js:76` : `padding-top: calc(48px + env(safe-area-inset-top))`.
2. **Photo ancrée en bas, coin corné sur le tirage (R3)** : `story.js:25`, `object-position: 50% 100%` ; `story.js:165`, `img.style.objectPosition = p.cadrage || '50% 100%';`. La bande noire passe en haut, sous la ligne du temps, et le coin corné et ⤢ tombent sur les coins de la photo. En portrait, masquer ⤢, qui n'agrandit rien : `@media (orientation: portrait) { .st-full { display: none; } }`.
3. **Ligne du temps lisible (R4)** : `story.js:36-37`, remplacer les points par des traits (`width: 2px; height: 10px; margin-left: -1px; border-radius: 0; box-shadow: none;`), et `.st-prog i.cur { z-index: 1; width: 4px; height: 14px; top: 0; }`. Les grappes se lisent alors comme des grappes, et le point courant reste devant.
4. **Focus clavier de la fiche PC (R2 et point 10)** : `photo.js:129-136`, avant `side.innerHTML`, `const keep = side.contains(document.activeElement);` et après : `if (keep) side.querySelector('.f-suite').focus();`. À l'ouverture (`fresh`), mémoriser `opener = document.activeElement` ; dans `hide()` (`photo.js:159`), `opener?.isConnected && opener.focus();`.
5. **Panne adaptée à l'appareil, et absente de la fin (point 6)** : `app.js:71`, `$('panne').textContent = phone ? 'La carte 3D ne s'affiche pas ici. Les onze photos, elles, sont là : touchez « Commencer ».' : 'La carte 3D ne s'affiche pas ici. Les onze photos, elles, sont là : lancez la « Visite guidée », en bas.'` (insécables via `esc` ou ` `). `dev.html:133`, ajouter `body:has(.pc-fin) .panne`. En `file://`, montrer aussi la panne publique, sauf `?pupitre` explicite (`app.js:29` : retirer `|| location.protocol === 'file:'` de la condition qui masque la panne).
6. **Vol sans carte (R5)** : passer `noMap: () => !map` dans le contexte du récit (`app.js:363`), puis `story.js:192` : `setTimeout(r, ctx.reduced || ctx.noMap() ? 0 : 1600)`. Filet de sécurité : `body[data-fail] .st-vol { color: var(--ink); text-shadow: none; }`.
7. **Navigation PC sans bouton mort, ← en visite, fin cohérente (R6, R7, R8, point 8)** :
   - dans `setCount()` (`app.js:220`), `$('prev').disabled = !tour.active && current <= 0 && !finEl;` et `.tour button:disabled { opacity: .3; cursor: default; }` ;
   - supprimer `dev.html:118` ; `app.js:301`, ajouter `if (e.key === 'ArrowLeft') step(-1);` ;
   - `app.js:307` : `if (e.key === 'ArrowLeft') finEl ? open(POINTS.length - 1) : current > 0 && open(current - 1);` ;
   - `app.js:245`, `$('next').setAttribute('aria-label', 'Lieu suivant');` ;
   - `app.js:248`, `aria-modal="true"`, et dans `fermeFin()`, `$('count').focus()` ;
   - `app.js:251`, `«&nbsp;J'ai faim&nbsp;»` ;
   - `dev.html:124`, `text-wrap: balance;`.
8. **Minium en petit texte (point 9)** : `dev.html:15`, ajouter `--minium-txt: #b3300f;` (thème sombre : `#ff7a5c`) ; `story.js:149`, `style="color:var(--minium-txt)"` ; `dev.html:70`, au survol, `color: #fff` (4,8:1 au lieu de 3,8:1).

Ensuite, pour consolider (ce qui ferait passer de 17 à 17,5) :

9. **Vol interruptible** : `story.js:189`, après `vol.hidden = false`, ajouter `vol.onclick = () => { if (my !== token) return; ++token; vol.hidden = true; busy = false; show(k); };` et `story.js:61`, `pointer-events: auto` sur `.st-vol`.
10. **Chargement des photos** : précharger pendant le vol, en tête de `flyTo` (`story.js:185`) : `new Image().src = ctx.photoSrc(POINTS[k]);`. Réexporter `photos/*.jpg` en 1 200 px, qualité 78 (de 315-718 Ko à environ 200 Ko). Générer `photos/v/` dans `bundle.py` (Pillow, 160 px) pour que les vignettes ne divergent pas des photos.
11. **Mise en ligne (R11)** : `git add photos/v/` avant le push ; `index-horsligne.html` dans `.gitignore`.
12. **Centrage à 1920 (R9)** : `photo.js:9`, ajouter `padding-inline: max(0px, calc((100vw - 1560px) / 2));` à `.ph` (le × absolu reste au bord de l'écran).
13. **Carnet** : `carnet.html:229`, « Les représentations » sans `&shy;`, en réduisant la taille de `.mot b` si besoin ; `carnet.html:530-532`, placer `<p class="k">Notre réponse</p>` **avant** `.rep-txt`.
14. **Petits restes** : rail sombre en dur (`story.js:58, 82` → `color-mix(in srgb, var(--ink) 20%, transparent)`) ; « quartier n°9 » (`dev.html:290`) ; insécables dans le HTML statique (`dev.html:129, 136` : « Nos photos&nbsp;: ») ; `alt` non échappé et redondant (`photo.js:87`, `alt="${ctx.esc(p.nom)}"` suffit) ; un lien « Carnet » sur l'accueil du téléphone ; un bouton « Suivante » au recto du récit téléphone, à côté de « Notre regard ».
