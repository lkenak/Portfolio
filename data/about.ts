import { Language } from "@/lib/i18n";

export interface TimelineEntry {
  period: string;
  title: string;
  org: string;
  description: string;
}

export interface SkillGroup {
  title: string;
  skills: string[];
}

interface AboutContent {
  intro: string[];
  timeline: TimelineEntry[];
  skillGroups: SkillGroup[];
}

export const aboutContent: Record<Language, AboutContent> = {
  fr: {
    intro: [
      "Designer UI/UX et développeur Front-End, je combine réflexion design et implémentation pour créer des interfaces centrées utilisateur. Je crois aux produits qui se comprennent d'eux-mêmes : des parcours clairs, des interactions justes, et le souci du détail jusque dans le code.",
      "Je termine actuellement un Master en Transition numérique et Codesign au CNAM Paris, en alternance chez GRDF, avec un fort intérêt pour l'IA générative, l'Adaptive UI et les design systems. Le Lab de ce portfolio est mon terrain de jeu : chaque outil y est conçu, développé et affiné à la main.",
    ],
    timeline: [
      {
        period: "Depuis 2025",
        title: "UI/UX Designer & Développeur Front-End (alternance)",
        org: "GRDF",
        description:
          "Refonte et création d'interfaces pour l'application interne SIRSE : audit UX, maquettes Figma, puis intégration front-end des nouveaux écrans.",
      },
      {
        period: "Depuis 2024",
        title: "Master Transition numérique et Codesign",
        org: "CNAM Paris",
        description:
          "Recherche et conception autour des usages numériques : prototypage, codesign, et travail d'exploration sur les IA génératives d'images.",
      },
      {
        period: "2024",
        title: "Designer Web",
        org: "Seine-et-Marne Attractivité — Programme LEADER",
        description:
          "Amélioration des outils de communication du programme européen LEADER : refonte de supports numériques et création de contenus visuels.",
      },
    ],
    skillGroups: [
      {
        title: "Design",
        skills: ["UI Design", "UX Research & Audit", "Figma", "Prototypage", "Design Systems", "Typographie"],
      },
      {
        title: "Front-End",
        skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Motion & animations", "Canvas 2D"],
      },
      {
        title: "Exploration",
        skills: ["IA générative", "Adaptive UI", "Codesign", "Art génératif"],
      },
    ],
  },
  en: {
    intro: [
      "UI/UX Designer and Front-End Developer, I combine design thinking with implementation to create user-centered interfaces. I believe in products that explain themselves: clear flows, precise interactions, and attention to detail all the way down to the code.",
      "I'm currently completing a Master in Digital Transition and Codesign at CNAM Paris while working in apprenticeship at GRDF, with a strong focus on generative AI, Adaptive UI, and design systems. The Lab section of this portfolio is my playground: every tool there is designed, built and polished by hand.",
    ],
    timeline: [
      {
        period: "Since 2025",
        title: "UI/UX Designer & Front-End Developer (apprenticeship)",
        org: "GRDF",
        description:
          "Redesign and creation of interfaces for the internal SIRSE application: UX audit, Figma mockups, then front-end integration of the new screens.",
      },
      {
        period: "Since 2024",
        title: "Master in Digital Transition and Codesign",
        org: "CNAM Paris",
        description:
          "Research and design around digital usage: prototyping, codesign, and exploratory work on generative image AI.",
      },
      {
        period: "2024",
        title: "Web Designer",
        org: "Seine-et-Marne Attractivité — LEADER Program",
        description:
          "Improved the communication tools of the European LEADER program: redesigned digital materials and created visual content.",
      },
    ],
    skillGroups: [
      {
        title: "Design",
        skills: ["UI Design", "UX Research & Audit", "Figma", "Prototyping", "Design Systems", "Typography"],
      },
      {
        title: "Front-End",
        skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Motion & animation", "Canvas 2D"],
      },
      {
        title: "Exploration",
        skills: ["Generative AI", "Adaptive UI", "Codesign", "Generative art"],
      },
    ],
  },
};
