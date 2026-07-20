import { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "application-sirse-grdf",
    year: 2025,
    tags: ["UI/UX", "Audit UX", "Figma", "Front-End"],
    accentHue: 250,
    visual: "grid",
    content: {
      fr: {
        title: "Application SIRSE (GRDF)",
        description:
          "Refonte et création d'interfaces pour l'application interne SIRSE dans le cadre de mon alternance.",
        role: "Designer UI/UX & Développeur Front-End",
        metrics: [
          { value: "Audit UX", label: "Point de départ de la refonte" },
          { value: "Figma", label: "Maquettes & parcours cibles" },
          { value: "Front-End", label: "Intégration des nouveaux écrans" },
        ],
        sections: [
          {
            id: "problem",
            heading: "Le problème",
            body: "L'application SIRSE nécessitait des interfaces plus claires et cohérentes pour améliorer l'expérience des utilisateurs internes.",
          },
          {
            id: "process",
            heading: "Le processus",
            body: "Audit UX de l'existant, conception de maquettes sur Figma, puis intégration front-end des nouvelles interfaces.",
            bullets: [
              "Audit UX de l'application existante",
              "Conception des maquettes et parcours sur Figma",
              "Intégration front-end des nouveaux écrans",
            ],
          },
          {
            id: "solution",
            heading: "La solution",
            body: "Mise en place de parcours rationalisés et d'écrans modernisés, alignés avec les besoins métiers et les usages terrain.",
          },
          {
            id: "impact",
            heading: "L'impact",
            body: "Amélioration de la lisibilité de l'outil et meilleure fluidité d'usage pour les équipes internes.",
          },
        ],
      },
      en: {
        title: "SIRSE Application (GRDF)",
        description:
          "Redesign and creation of interfaces for the internal SIRSE application as part of my apprenticeship.",
        role: "UI/UX Designer & Front-End Developer",
        metrics: [
          { value: "UX Audit", label: "Starting point of the redesign" },
          { value: "Figma", label: "Mockups & target flows" },
          { value: "Front-End", label: "Integration of the new screens" },
        ],
        sections: [
          {
            id: "problem",
            heading: "The Problem",
            body: "The SIRSE application needed clearer and more consistent interfaces to improve the experience for internal users.",
          },
          {
            id: "process",
            heading: "The Process",
            body: "UX audit of the existing product, Figma mockup design, then front-end integration of the new interfaces.",
            bullets: [
              "UX audit of the existing application",
              "Mockup and flow design in Figma",
              "Front-end integration of the new screens",
            ],
          },
          {
            id: "solution",
            heading: "The Solution",
            body: "Implemented streamlined user flows and modernized screens aligned with business needs and field usage.",
          },
          {
            id: "impact",
            heading: "The Impact",
            body: "Improved tool readability and smoother usage for internal teams.",
          },
        ],
      },
    },
  },
  {
    slug: "ia-generatives-images-prouesse-controverse",
    year: 2026,
    tags: ["Prototypage", "Figma", "IA Générative", "UX Research"],
    accentHue: 285,
    visual: "nodes",
    content: {
      fr: {
        title: "IA Génératives d'Images : Entre Prouesse et Controverse",
        description:
          "Conception d'un site web interactif sur Figma explorant les impacts créatifs et éthiques de l'IA générative d'images.",
        role: "UI/UX Designer & Chercheur",
        metrics: [
          { value: "CNAM", label: "Projet de Master" },
          { value: "Figma", label: "Prototype interactif" },
          { value: "Recherche", label: "Cadrage documentaire & UX" },
        ],
        sections: [
          {
            id: "problem",
            heading: "Le problème",
            body: "Le débat autour de l'IA générative reste complexe, avec un besoin de médiation pédagogique entre innovation, usages et enjeux éthiques.",
          },
          {
            id: "process",
            heading: "Le processus",
            body: "Recherche documentaire, cadrage UX, structuration des contenus, puis prototypage interactif sur Figma dans le cadre du Master au CNAM.",
            bullets: [
              "Recherche documentaire sur les IA génératives d'images",
              "Cadrage UX et structuration des contenus",
              "Prototypage interactif sur Figma",
            ],
          },
          {
            id: "solution",
            heading: "La solution",
            body: "Création d'une expérience web interactive qui met en perspective opportunités, limites et controverses liées à la génération d'images par IA.",
          },
          {
            id: "impact",
            heading: "L'impact",
            body: "Production d'un support de sensibilisation favorisant la compréhension des enjeux de l'IA générative auprès d'un public étudiant et design.",
          },
        ],
      },
      en: {
        title: "Generative Image AI: Between Prowess and Controversy",
        description:
          "Design of an interactive website in Figma exploring the creative and ethical impacts of generative image AI.",
        role: "UI/UX Designer & Researcher",
        metrics: [
          { value: "CNAM", label: "Master's project" },
          { value: "Figma", label: "Interactive prototype" },
          { value: "Research", label: "Desk research & UX framing" },
        ],
        sections: [
          {
            id: "problem",
            heading: "The Problem",
            body: "The debate around generative AI remains complex, with a need for educational mediation between innovation, usage, and ethics.",
          },
          {
            id: "process",
            heading: "The Process",
            body: "Desk research, UX framing, content structuring, then interactive prototyping in Figma as part of my Master's program at CNAM.",
            bullets: [
              "Desk research on generative image AI",
              "UX framing and content structuring",
              "Interactive prototyping in Figma",
            ],
          },
          {
            id: "solution",
            heading: "The Solution",
            body: "Created an interactive web experience that puts opportunities, limitations, and controversies of AI image generation into perspective.",
          },
          {
            id: "impact",
            heading: "The Impact",
            body: "Produced an educational support that helps students and designers better understand generative AI challenges.",
          },
        ],
      },
    },
  },
  {
    slug: "programme-leader-seine-et-marne-attractivite",
    year: 2024,
    tags: ["Communication", "Web Design"],
    accentHue: 205,
    visual: "waves",
    content: {
      fr: {
        title: "Programme LEADER (Seine-et-Marne Attractivité)",
        description:
          "Amélioration des outils de communication et d'information du programme européen LEADER.",
        role: "Designer Web",
        metrics: [
          { value: "LEADER", label: "Programme européen" },
          { value: "Web", label: "Refonte des supports numériques" },
          { value: "Visuels", label: "Supports adaptés aux publics" },
        ],
        sections: [
          {
            id: "problem",
            heading: "Le problème",
            body: "Les supports numériques existants ne facilitaient pas suffisamment l'accès à l'information pour les porteurs de projets et partenaires locaux.",
          },
          {
            id: "process",
            heading: "Le processus",
            body: "Analyse des besoins de communication, proposition de pistes de refonte web, puis création de supports visuels adaptés aux publics cibles.",
          },
          {
            id: "solution",
            heading: "La solution",
            body: "Conception de contenus et interfaces web plus lisibles et attractifs, orientés vers la clarté des messages et la valorisation du programme.",
          },
          {
            id: "impact",
            heading: "L'impact",
            body: "Renforcement de la visibilité du programme et amélioration de la qualité perçue des supports d'information.",
          },
        ],
      },
      en: {
        title: "LEADER Program (Seine-et-Marne Attractivité)",
        description: "Improvement of communication and information tools for the European LEADER program.",
        role: "Web Designer",
        metrics: [
          { value: "LEADER", label: "European program" },
          { value: "Web", label: "Digital material redesign" },
          { value: "Visuals", label: "Audience-tailored assets" },
        ],
        sections: [
          {
            id: "problem",
            heading: "The Problem",
            body: "Existing digital materials did not make information sufficiently accessible for project holders and local partners.",
          },
          {
            id: "process",
            heading: "The Process",
            body: "Analyzed communication needs, proposed website redesign directions, then created visual assets adapted to target audiences.",
          },
          {
            id: "solution",
            heading: "The Solution",
            body: "Designed clearer and more attractive web content and interfaces focused on message clarity and program visibility.",
          },
          {
            id: "impact",
            heading: "The Impact",
            body: "Strengthened program visibility and improved perceived quality of information materials.",
          },
        ],
      },
    },
  },
];
