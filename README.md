# Portfolio — Hugo Dimitrijevic

Portfolio de **Hugo Dimitrijevic**, Designer UI/UX & Développeur Front-End — direction artistique **« blueprint technique »** : encre sombre, trame de plan, un accent orange signal, typographie Space Grotesk + IBM Plex Mono, curseur-réticule avec relevé de coordonnées et parallax au scroll.

**Stack** : Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · [Motion](https://motion.dev) · Zustand · Radix UI. Déployé sur Vercel.

## Fonctionnalités

- **DA blueprint** — trame de plan en fond (CSS pur), panneaux à coins cotés, labels mono, cotes et repères ; visuels de projets générés en SVG façon wireframe/plan
- **Curseur-réticule** — lignes de construction pleine page + relevé de coordonnées, uniquement sur pointeur fin et sans `prefers-reduced-motion`
- **Parallax & motion** — décalages au scroll (hero, visuels), transitions de page, apparitions à l'entrée du viewport
- **i18n FR/EN propre** — segments statiques `/fr` et `/en`, redirection par cookie + `Accept-Language` (`proxy.ts`), hreflang, toggle persistant
- **Études de cas riches** — visuels SVG déterministes, bandeau de faits marquants, navigation projet précédent/suivant
- **Pages À propos & Contact** — timeline de parcours, grilles de compétences
- **Lab** — 9 mini-outils interactifs avec mode plein écran, dont un studio d'art génératif flow-field (`lib/generative/`, export PNG) et un éditeur de courbes d'easing
- **SEO** — metadata localisées, images OpenGraph générées (`next/og`), sitemap et robots

## Démarrer

```bash
git clone https://github.com/tfezduayhd/Portfolio.git
cd Portfolio
npm install
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000) (redirige vers `/fr` ou `/en`).

| Commande | Description |
|----------|-------------|
| `npm run dev` | Serveur de développement |
| `npm run build` | Build de production (tout doit rester SSG) |
| `npm run start` | Serveur de production |
| `npm run lint` | ESLint |

## Architecture

```
proxy.ts                  # Redirection de locale (cookie → Accept-Language → fr)
app/
  globals.css             # Design system "cinematic dark" + utilitaires
  sitemap.ts / robots.ts  # SEO
  [lang]/                 # Tout le site vit sous /fr ou /en (SSG)
    layout.tsx            # <html lang>, fonts, fond blueprint, curseur, Header/Footer
    template.tsx          # Transition d'entrée à chaque navigation
    page.tsx              # Accueil
    projects/[slug]/      # Études de cas
    about/  contact/  lab/[slug]/
components/
  background/BlueprintBackground.tsx
  lab/                    # Un composant React par experiment + LabStage (plein écran)
data/
  site.ts                 # Identité & coordonnées (⚠️ remplacer les placeholders)
  projects.ts  lab.ts     # Contenu bilingue (fr/en) par slug
  about.ts                # Bio, timeline, compétences
lib/
  i18n.ts                 # Locales, helpers de chemins, libellés d'interface
  generative/             # Bruit + moteur flow-field (lab Flow Field Studio)
  og.tsx                  # Carte OpenGraph commune
```

## Ajouter un projet

Ajouter un objet dans `data/projects.ts` avec le contenu dans les deux langues :

```ts
{
  slug: "mon-projet",            // URL : /fr/projects/mon-projet
  year: 2026,
  tags: ["UI/UX"],
  visual: "grid",                // style du visuel : "waves" | "grid" | "nodes"
  content: {
    fr: { title, description, role, metrics: [...], sections: [...] },
    en: { ... },
  },
}
```

## Ajouter un experiment au Lab

1. Créer le composant dans `components/lab/MonExperiment.tsx` (`"use client"`)
2. L'enregistrer dans `components/lab/LabComponentRenderer.tsx`
3. Ajouter l'entrée bilingue dans `data/lab.ts` (`component: "MonExperiment"`)

## Accessibilité

Toutes les animations (fond, curseur, transitions, reveals) sont désactivées ou remplacées par un rendu statique quand `prefers-reduced-motion: reduce` est actif, y compris en cas de changement de préférence en cours de session.

## Déploiement

Pousser sur GitHub puis importer le repo sur [vercel.com](https://vercel.com) — la configuration par défaut suffit. Renseigner ensuite l'URL réelle, l'email et le LinkedIn dans `data/site.ts`.
