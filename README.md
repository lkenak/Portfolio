# Ce qui dure, ce qui passe

En ligne : https://dimitrijevic.fr · Carnet de route : https://dimitrijevic.fr/carnet.html

**Reprendre le projet** : lire [`docs/CONTEXTE.md`](docs/CONTEXTE.md) (tout le contexte), puis [`docs/SOUTENANCE.md`](docs/SOUTENANCE.md) (déroulé et texte de la soutenance). Avec Claude Code, [`CLAUDE.md`](CLAUDE.md) est chargé automatiquement.

Projet de groupe CNAM : carte 3D interactive du quartier des Arts-et-Métiers (Paris 3e). Onze photographies en noir et blanc prises le 6 novembre 2026, une légende factuelle, puis « Notre regard ». Sur téléphone, un récit photo par photo ; sur ordinateur, une carte et une visite guidée.

Problématique : *Entre ce qui dure et ce qui passe, que raconte le quartier des Arts et Métiers aujourd'hui ?*

## Lancer en local

```sh
python3 -m http.server 8765
# puis http://localhost:8765/dev.html (version de travail, modules séparés)
# ou   http://localhost:8765/index.html
```

`index.html` est **généré** : ne pas le modifier à la main. Après toute modification de `dev.html`, `js/` ou `photos/` :

```sh
python3 tools/bundle.py
```

## Clé Google Maps

La carte utilise la Maps JavaScript API (Google 3D Maps). La clé est lue dans `window.GMAPS_KEY`, défini par un `config.js` (modèle : `config.example.js`, jamais commité). Sans `config.js`, la page demande la clé et la garde dans le navigateur.

## Déploiement

Vercel, site statique (`vercel.json`). Chaque push sur `main` part en production, chaque autre branche donne une preview. Au build, la variable d'environnement `GMAPS_KEY` produit `config.js`. La clé reste visible dans le navigateur : la restreindre au domaine (référents HTTP) et à la seule Maps JavaScript API dans Google Cloud.

## Documentation (`docs/`, non servie)

| Fichier | Contenu |
| --- | --- |
| `CONTEXTE.md` | Le projet, la chronologie des choix, l'architecture, les pièges, ce qui reste à faire |
| `SOUTENANCE.md` | Déroulé de 5 min, texte intégral à 4 voix, questions du jury, plan B, retouches de textes |
| `soutenance-rapports-agents.md` | Recherche (sources), jury simulé, critique du plan |
| `NOTES.md` | Journal technique daté depuis le 23 octobre 2026 |
| `HISTORIQUE-DEMANDES.md` | Les demandes faites à Claude Code, dans l'ordre (clés masquées) |
| `archives/` | Sauvegardes des anciennes versions (alu, photos IA, son, Street View), ancien module son |

Aussi dans le dépôt, non servis : `maquettes/` (directions mobiles), `comparatif.html` (Google / Turgot), `data-raw/` (OSM brut pour `tools/`), `soutenance/` (vidéo de secours).
