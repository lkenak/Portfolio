export const locales = ["fr", "en"] as const;

export type Language = (typeof locales)[number];

export const defaultLocale: Language = "fr";

export function isLanguage(value: string): value is Language {
  return (locales as readonly string[]).includes(value);
}

/** Préfixe un chemin interne avec la locale : localePath("fr", "/projects") → "/fr/projects" */
export function localePath(language: Language, path: string) {
  return `/${language}${path === "/" ? "" : path}`;
}

export function otherLanguage(language: Language): Language {
  return language === "fr" ? "en" : "fr";
}

/** Bloc alternates.languages (hreflang) pour une page donnée. */
export function languageAlternates(path: string) {
  return {
    fr: localePath("fr", path),
    en: localePath("en", path),
    "x-default": localePath(defaultLocale, path),
  };
}

export const uiCopy = {
  en: {
    navHome: "Home",
    navProjects: "Projects",
    navLab: "Lab",
    heroRole: "UI/UX Designer & Front-End Developer",
    heroTitle: "Hi, I'm Hugo Dimitrijevic.",
    heroAccent: "I design and build adaptive digital experiences.",
    heroDescription:
      "UI/UX Designer and Front-End Developer, I combine design thinking with implementation to create user-centered interfaces. I'm currently completing a Master in Transition numérique et Codesign at CNAM Paris and working in apprenticeship at GRDF, with a strong focus on generative AI, Adaptive UI, and design systems.",
    ctaProjects: "View Projects",
    ctaLab: "Explore the Lab →",
    selectedWork: "Selected Work",
    allProjects: "All projects →",
    labSubtitle: "Interactive experiments & mini-tools",
    allExperiments: "All experiments →",
    projectsIntro: "A curated selection of design and front-end work.",
    labIntro:
      "Interactive experiments, mini-tools and front-end playgrounds. Each project is self-contained and ready to explore.",
    backToProjects: "← Back to Projects",
    backToLab: "← Back to Lab",
    projectSummary: "Project Summary",
    role: "Role",
    year: "Year",
    problem: "The Problem",
    process: "The Process",
    solution: "The Solution",
    impact: "The Impact",
    liveDemo: "Live Demo →",
    comingSoon: "Interactive experience coming soon",
    comingSoonDescription:
      "This mini-project is being built. Drop in a React component here to make it interactive.",
    footerRole: "UI/UX Designer",
    navAbout: "About",
    navContact: "Contact",
    aboutTitle: "About",
    aboutTimelineTitle: "Journey",
    aboutSkillsTitle: "Skills & Tools",
    contactTitle: "Let's talk",
    contactIntro:
      "A project, an opportunity, or just a question about my work? I'd love to hear from you.",
    contactEmailCta: "Send me an email",
    contactAvailability: "Currently in apprenticeship at GRDF, completing a Master's degree at CNAM Paris.",
    prevProject: "Previous project",
    nextProject: "Next project",
    fullscreenEnter: "Fullscreen",
    fullscreenExit: "Exit fullscreen",
    notFoundTitle: "Page not found",
    notFoundBody: "The page you're looking for doesn't exist or has moved.",
    notFoundCta: "Back to home",
    metricsTitle: "Key facts",
    skipToContent: "Skip to content",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    mainNavLabel: "Main navigation",
    projectNavLabel: "Project navigation",
    languageLabel: "Language",
    experimentCount: "experiments",
    projectCount: "projects",
    ctaFooterTitle: "Something in mind?",
    ctaFooterBody: "I'm always up for talking about a project, a role, or an idea.",
    ctaFooterAction: "Get in touch →",
  },
  fr: {
    navHome: "Accueil",
    navProjects: "Projets",
    navLab: "Lab",
    heroRole: "Designer UI/UX & Développeur Front-End",
    heroTitle: "Salut, moi c'est Hugo Dimitrijevic.",
    heroAccent: "Je conçois et développe des expériences digitales adaptatives.",
    heroDescription:
      "Designer UI/UX et développeur Front-End, je combine réflexion design et implémentation pour créer des interfaces centrées utilisateur. Je termine actuellement un Master en Transition numérique et Codesign au CNAM Paris et je suis en alternance chez GRDF, avec un fort intérêt pour l'IA générative, l'Adaptive UI et les design systems.",
    ctaProjects: "Voir les projets",
    ctaLab: "Explorer le Lab →",
    selectedWork: "Sélection de projets",
    allProjects: "Tous les projets →",
    labSubtitle: "Expériences interactives & mini-outils",
    allExperiments: "Toutes les expériences →",
    projectsIntro: "Une sélection de projets design et front-end.",
    labIntro:
      "Expériences interactives, mini-outils et playgrounds front-end. Chaque projet est autonome et prêt à être exploré.",
    backToProjects: "← Retour aux projets",
    backToLab: "← Retour au Lab",
    projectSummary: "Résumé du projet",
    role: "Rôle",
    year: "Année",
    problem: "Le problème",
    process: "Le processus",
    solution: "La solution",
    impact: "L'impact",
    liveDemo: "Démo live →",
    comingSoon: "Expérience interactive bientôt disponible",
    comingSoonDescription:
      "Ce mini-projet est en cours de développement. Ajoutez un composant React ici pour le rendre interactif.",
    footerRole: "Designer UI/UX",
    navAbout: "À propos",
    navContact: "Contact",
    aboutTitle: "À propos",
    aboutTimelineTitle: "Parcours",
    aboutSkillsTitle: "Compétences & outils",
    contactTitle: "Discutons",
    contactIntro:
      "Un projet, une opportunité, ou simplement une question sur mon travail ? Écrivez-moi.",
    contactEmailCta: "M'envoyer un email",
    contactAvailability: "Actuellement en alternance chez GRDF, en Master au CNAM Paris.",
    prevProject: "Projet précédent",
    nextProject: "Projet suivant",
    fullscreenEnter: "Plein écran",
    fullscreenExit: "Quitter le plein écran",
    notFoundTitle: "Page introuvable",
    notFoundBody: "La page que vous cherchez n'existe pas ou a été déplacée.",
    notFoundCta: "Retour à l'accueil",
    metricsTitle: "En bref",
    skipToContent: "Aller au contenu",
    menuOpen: "Ouvrir le menu",
    menuClose: "Fermer le menu",
    mainNavLabel: "Navigation principale",
    projectNavLabel: "Navigation entre projets",
    languageLabel: "Langue",
    experimentCount: "expériences",
    projectCount: "projets",
    ctaFooterTitle: "Une idée en tête ?",
    ctaFooterBody: "Je suis toujours partant pour parler d'un projet, d'un poste ou d'une idée.",
    ctaFooterAction: "Me contacter →",
  },
} as const;
