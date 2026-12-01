# Ce qui dure, ce qui passe

Projet de groupe CNAM : carte 3D interactive du quartier des Arts-et-Métiers (Paris 3e). Sept photographies en noir et blanc prises le 6 novembre 2026, une légende factuelle, puis « Notre regard ». Sur téléphone, un récit photo par photo ; sur ordinateur, une carte et une visite guidée.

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
