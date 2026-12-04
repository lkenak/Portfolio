# CLAUDE.md — Ce qui dure, ce qui passe (dimitrijevic.fr)

Site du projet CNAM (M2 Infocom, atelier créatif) : carte 3D du quartier des Arts-et-Métiers + 11 photos N&B. **Lire d'abord [`docs/CONTEXTE.md`](docs/CONTEXTE.md)** (projet, chronologie, architecture, pièges, préférences), puis [`docs/SOUTENANCE.md`](docs/SOUTENANCE.md) si la question touche la soutenance.

## Règles

- Ce dépôt est **public** : aucune clé API, aucun email, aucune donnée privée dans un fichier commité. La clé Google vient de la variable Vercel `GMAPS_KEY` (build → `config.js`, ignoré par git).
- Ce dépôt est la **source unique** du site (plus de copie depuis `~/ProjetMap`).
- Push sur `main` = mise en production (Vercel, ~30 s). Ne pousser que quand Hugo dit « pousse ». Vérifier ensuite avec `curl` sur https://dimitrijevic.fr.
- Ne jamais supprimer l'historique des pistes abandonnées (`docs/`, `*.archive.js`, `maquettes/`, `docs/archives/`) : matière de la soutenance.
- Textes « Notre regard » (`data/points.js`, champ `regard`) : ce sont les textes du groupe. Ne les modifier qu'avec l'accord de Hugo, et toujours montrer l'avant/après.
- Répondre en français, court. Proposer des directions avant de refaire un design.

## Commandes

```sh
python3 tools/bundle.py            # régénère index.html (après toute modif de dev.html, js/ ou photos/)
python3 -m http.server 8765        # puis http://localhost:8765/dev.html (sources) ou /index.html (bundle)
cp config.example.js config.js     # y mettre une clé Google pour la carte en local (jamais commité)
```

Vérification visuelle : Playwright (Chromium) en headless avec `--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader` pour la carte 3D ; injecter la clé via `localStorage.setItem('gmapsKey', …)` dans un script d'init. Les repères peuvent mettre 25 s à apparaître en headless. Tester les tailles 1920×1080, 1440×900, 390×844 (portrait) et 844×390 (paysage).

## Où est quoi

- `dev.html`, `js/` → `index.html` (généré). `data/points.js` : les 11 photos (séparé, pas besoin de rebundler).
- `carnet.html` + `carnet/` : Carnet de route (versions Soutenance / Complet).
- `js/presente.js` : écran QR (`#qr`). `?photo=<id>` ouvre une photo.
- `docs/` : contexte, notes datées, soutenance, rapports d'agents, historique des demandes, archives. Non servi.
- `vercel.json` : build qui écrit `config.js` depuis `GMAPS_KEY`. `.vercelignore` : ce qui n'est pas servi.
