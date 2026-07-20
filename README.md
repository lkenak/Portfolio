# Portfolio — Hugo Dimitrijevic

Portfolio de **Hugo Dimitrijevic**, Designer UI/UX & Développeur Front-End — refonte « immersive générative » : fond flow-field interactif, curseur custom, transitions de page, études de cas bilingues et Lab d'outils interactifs.

**Stack** : Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · [Motion](https://motion.dev) · Zustand · Radix UI. Déployé sur Vercel.

## Fonctionnalités

- **Fond génératif interactif** — flow-field de particules Canvas 2D (moteur maison dans `lib/generative/`), réagissant au pointeur, statique sous `prefers-reduced-motion`
- **i18n FR/EN propre** — segments statiques `/fr` et `/en`, redirection par cookie + `Accept-Language` (`proxy.ts`), hreflang, toggle persistant
- **Études de cas riches** — visuels SVG génératifs déterministes, bandeau de faits marquants, navigation projet précédent/suivant
- **Pages À propos & Contact** — timeline de parcours, grilles de compétences
- **Lab** — 9 mini-outils interactifs avec mode plein écran, dont le Flow Field Studio (le moteur du fond exposé en outil) et un éditeur de courbes d'easing
- **Motion** — transitions de page, apparitions au scroll, cartes spotlight, curseur custom — le tout respectant `prefers-reduced-motion`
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
    layout.tsx            # <html lang>, fond génératif, curseur, Header/Footer
    template.tsx          # Transition d'entrée à chaque navigation
    page.tsx              # Accueil
    projects/[slug]/      # Études de cas
    about/  contact/  lab/[slug]/
components/
  background/GenerativeBackground.tsx
  lab/                    # Un composant React par experiment + LabStage (plein écran)
data/
  site.ts                 # Identité & coordonnées (⚠️ remplacer les placeholders)
  projects.ts  lab.ts     # Contenu bilingue (fr/en) par slug
  about.ts                # Bio, timeline, compétences
lib/
  i18n.ts                 # Locales, helpers de chemins, libellés d'interface
  generative/             # Bruit + moteur flow-field (fond du site & Lab)
  og.tsx                  # Carte OpenGraph commune
```

## Ajouter un projet

Ajouter un objet dans `data/projects.ts` avec le contenu dans les deux langues :

```ts
{
  slug: "mon-projet",            // URL : /fr/projects/mon-projet
  year: 2026,
  tags: ["UI/UX"],
  accentHue: 250,                // teinte du visuel génératif (0-360)
  visual: "grid",                // "waves" | "grid" | "nodes"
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
