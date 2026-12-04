# Ce qui dure, ce qui passe

Projet de groupe de l'atelier créatif, M2 Information-Communication, CNAM (Paris), décembre 2026.
Hugo, Antoine, Alban et Sofiane.

> *Entre ce qui dure et ce qui passe, que raconte le quartier des Arts-et-Métiers aujourd'hui ?*

Une carte 3D du quartier des Arts-et-Métiers (Paris 3e) et onze photographies en noir et blanc, prises pendant une marche le 6 novembre 2026. Chaque photo a une légende factuelle ; au dos, quand on retourne le tirage, notre regard, et une ligne : qui fait durer ce qu'on voit ?

- **Le site** : https://dimitrijevic.fr
- **Le carnet de route** (la démarche, les pistes gardées et abandonnées) : https://dimitrijevic.fr/carnet.html

## Ce qu'on peut voir en ligne

| Page | Contenu |
| --- | --- |
| [dimitrijevic.fr](https://dimitrijevic.fr) | La carte. Sur ordinateur : on ouvre une photo depuis la carte, on la retourne, ou on suit la visite guidée. Sur téléphone : un récit photo par photo, comme des stories, avec un vol au-dessus du quartier entre deux photos. |
| [carnet.html](https://dimitrijevic.fr/carnet.html) | Le carnet de route : six semaines de projet racontées avec notre propre question (ce qui est passé, ce qui a duré), la part de l'IA, nos consignes, ce qu'on a appris. Interrupteur en haut à droite : version courte (celle de la soutenance) ou complète. |
| [/#qr](https://dimitrijevic.fr/#qr) | L'écran projeté pendant la soutenance : QR code et adresse du site. |

## Le dépôt en un coup d'œil

| Chemin | Contenu |
| --- | --- |
| `index.html` | Le site, généré à partir de `dev.html` et `js/` (voir « Lancer en local »). |
| `data/points.js` | Les onze photos : lieu, heure, position, légende, notre regard, « qui fait durer ». Les versions précédentes des textes sont à côté (`*.archive.js`). |
| `photos/` | Les onze photos (et leurs vignettes dans `photos/v/`). |
| `js/` | Le code de la carte (`app.js`), du récit téléphone (`story.js`), de la fiche photo (`modes/photo.js`, `cartel.js`) et de l'écran QR (`presente.js`). `google.js`, `marqueurs.js`, `visite.js` et `streetview.js` sont l'ancienne carte (maquette en aluminium, Street View), gardée pour l'historique. |
| `carnet.html`, `carnet/` | Le carnet de route et ses images (captures des versions successives, planche contact des 19 photos). |
| `maquettes/` | Les trois directions de la version téléphone, comparées avant d'en choisir une. |
| `comparatif.html`, `assets/` | Une des premières pistes : la ville en 3D face au plan de Turgot (1739). |
| `data/quartier.js`, `data/limite.js`, `data-raw/`, `tools/` | Les données du quartier (OpenStreetMap) et les scripts qui les préparent ; `tools/bundle.py` génère `index.html`. |
| `docs/` | La documentation du projet (ci-dessous). Non publiée sur le site. |

## La démarche, en détail (`docs/`)

| Fichier | Contenu |
| --- | --- |
| [`CONTEXTE.md`](docs/CONTEXTE.md) | Le projet de bout en bout : chronologie des choix, les photos retenues et écartées, l'architecture du site. Le meilleur point d'entrée. |
| [`NOTES.md`](docs/NOTES.md) | Le journal de travail daté, du 23 octobre à la soutenance. |
| [`critique-2026-12-04/`](docs/critique-2026-12-04/0-SYNTHESE.md) | Une critique du projet sous quatre regards (photographie, philosophie de l'image, ergonomie, direction artistique), puis une seconde lecture après corrections. [`textes-avant-apres.md`](docs/critique-2026-12-04/textes-avant-apres.md) montre l'évolution de nos textes. |
| [`HISTORIQUE-DEMANDES.md`](docs/HISTORIQUE-DEMANDES.md) | Toutes les consignes données à l'IA pendant le projet, dans l'ordre, telles qu'écrites. |
| `archives/` | Les sauvegardes complètes des anciennes versions du site (maquette en aluminium, images générées puis retirées, son des lieux, Street View). |

## L'usage de l'IA

Le site a été codé avec Claude Code (Anthropic), à partir de nos consignes. L'IA a aussi servi de regard extérieur pour challenger nos idées et nos textes, et a proposé des premiers jets que nous avons repris. La question, la marche, les photos, le choix des onze et la validation de chaque texte publié sont les nôtres. Le carnet de route (écran « La part de l'IA ») et `docs/HISTORIQUE-DEMANDES.md` le documentent sans retouche.

## Lancer en local

```sh
python3 -m http.server 8765
# puis http://localhost:8765/index.html  (ou dev.html : la version de travail, modules séparés)
```

La carte a besoin d'une clé Google Maps (Maps JavaScript API) : copier `config.example.js` en `config.js` et y mettre la clé, ou la saisir dans la page. Sans clé, les photos et le carnet restent consultables. Après toute modification de `dev.html`, `js/` ou `photos/`, régénérer le site avec `python3 tools/bundle.py`.

Le site est publié par Vercel à chaque mise à jour de la branche `main` ; la clé y est fournie par une variable d'environnement, jamais par le dépôt.

## Crédits

Photographies : le groupe, 6 novembre 2026. Fond de carte : Google Maps 3D. Bâti et rues : © contributeurs OpenStreetMap (ODbL). Plan de Turgot (1739) : domaine public (Kyoto University, Wikimedia Commons). Polices : Archivo et IBM Plex Mono (SIL Open Font License).
