import { LabItem } from "@/types";

/**
 * Source de vérité du Lab. L'ordre d'affichage est dérivé ci-dessous, pas
 * ici : `labItems` est trié par année décroissante à l'export, sinon la
 * date affichée sur les cartes ressemblait à un oubli de tri.
 */
const items: LabItem[] = [
  {
    slug: "flow-field-studio",
    year: 2026,
    tags: ["Generative", "Canvas", "Tool", "Export"],
    component: "FlowFieldStudio",
    content: {
      en: {
        title: "Flow Field Studio",
        description:
          "Generative particle engine built from scratch (custom value noise + Canvas 2D): live-tune noise, speed and trails, reroll seeds, react to the pointer, and export your composition as PNG.",
      },
      fr: {
        title: "Flow Field Studio",
        description:
          "Moteur de particules génératif écrit from scratch (value noise maison + Canvas 2D) : réglez bruit, vitesse et traînées en direct, rejouez des seeds, perturbez le champ au pointeur et exportez votre composition en PNG.",
      },
    },
  },
  {
    slug: "easing-curve-editor",
    year: 2026,
    tags: ["Motion", "CSS", "Tool", "Design System"],
    component: "EasingCurveEditor",
    content: {
      en: {
        title: "Easing Curve Editor",
        description:
          "Visual cubic-bezier editor with draggable handles, curated presets, live translate/scale/opacity previews, and copy-ready CSS or Motion output.",
      },
      fr: {
        title: "Easing Curve Editor",
        description:
          "Éditeur cubic-bezier visuel avec poignées draggables, presets choisis, preview live (translation, échelle, opacité) et sortie CSS ou Motion prête à copier.",
      },
    },
  },
  {
    slug: "ascii-image-studio",
    year: 2026,
    tags: ["Tool", "ASCII", "Canvas", "Animation", "Export", "Video"],
    component: "AsciiImageStudio",
    content: {
      en: {
        title: "ASCII Art & Media Generator",
        description:
          "Highly performant image & video to ASCII art generator with real-time Canvas rendering, colour mode, customisable character sets, animation controls, and export to PNG, WebP, GIF & MP4.",
      },
      fr: {
        title: "ASCII Art & Media Generator",
        description:
          "Générateur ASCII image & vidéo très performant : rendu Canvas temps réel, mode couleur, jeux de caractères personnalisés, contrôles d'animation et export PNG, WebP, GIF & MP4.",
      },
    },
  },
  {
    slug: "kanban-board",
    year: 2025,
    tags: ["Tool", "Productivity", "React", "Drag & Drop"],
    component: "KanbanBoard",
    content: {
      en: {
        title: "Kanban Board",
        description:
          "Production-grade interactive board with drag-and-drop, card creation, priority badges, inline editing, and smooth state handling without external dependencies.",
      },
      fr: {
        title: "Kanban Board",
        description:
          "Tableau interactif de niveau production avec glisser-déposer, création de cartes, badges de priorité, édition en ligne et gestion d'état fluide sans dépendances externes.",
      },
    },
  },
  {
    slug: "color-palette-generator",
    year: 2024,
    tags: ["Tool", "Color", "Design System", "Front-End"],
    component: "ColorPaletteGenerator",
    content: {
      en: {
        title: "Color Palette Generator",
        description: "Advanced palette studio with harmony modes, tuning controls, and design-ready color token export.",
      },
      fr: {
        title: "Color Palette Generator",
        description:
          "Studio de palettes avancé avec modes d'harmonie, réglages fins et export de tokens couleur prêts pour le design.",
      },
    },
  },
  {
    slug: "css-animation-playground",
    year: 2024,
    tags: ["CSS", "Animation", "Experiment"],
    component: "CssAnimationPlayground",
    content: {
      en: {
        title: "CSS Animation Playground",
        description:
          "Advanced motion playground to design, tune, and preview CSS keyframe animations in real time with immediate visual feedback.",
      },
      fr: {
        title: "CSS Animation Playground",
        description:
          "Playground motion avancé pour concevoir, ajuster et prévisualiser des animations CSS keyframes en temps réel avec retour visuel immédiat.",
      },
    },
  },
  {
    slug: "typography-tester",
    year: 2023,
    tags: ["Typography", "Tool", "Front-End"],
    component: "TypographyTester",
    content: {
      en: {
        title: "Typography Tester",
        description:
          "Design-focused typography workspace to evaluate font pairings, hierarchy scales, spacing rhythm, and line-heights directly in the browser.",
      },
      fr: {
        title: "Typography Tester",
        description:
          "Espace typographique orienté design pour évaluer associations de polices, échelles hiérarchiques, rythme d'espacement et interlignes directement dans le navigateur.",
      },
    },
  },
  {
    slug: "pomodoro-timer",
    year: 2025,
    tags: ["Productivity", "Tool", "React"],
    component: "PomodoroTimer",
    content: {
      en: {
        title: "Pomodoro Timer",
        description:
          "Complete productivity timer with focus sessions, short and long breaks, session tracking, and clear interaction states for daily deep-work routines.",
      },
      fr: {
        title: "Pomodoro Timer",
        description:
          "Un timer productivité complet avec sessions de concentration, pauses courtes et longues, suivi des sessions et états d'interaction clairs pour le travail en profondeur.",
      },
    },
  },
  {
    slug: "markdown-previewer",
    year: 2025,
    tags: ["Tool", "Markdown", "Front-End"],
    component: "MarkdownPreviewer",
    content: {
      en: {
        title: "Markdown Previewer",
        description:
          "Developer-friendly writing studio with side-by-side Markdown editing, live HTML rendering, and a custom zero-dependency parser for precise output control.",
      },
      fr: {
        title: "Markdown Previewer",
        description:
          "Studio d'écriture orienté développeur avec édition Markdown côte à côte, rendu HTML en direct et parseur custom sans dépendance pour un contrôle précis du rendu.",
      },
    },
  },
];

/** Plus récent d'abord ; Array.sort est stable, l'ordre source départage. */
export const labItems: LabItem[] = [...items].sort((a, b) => b.year - a.year);
