/**
 * Coordonnées et identité du site, centralisées.
 * ⚠️ `url` est encore l'URL Vercel de préversion : elle sert de metadataBase,
 * donc elle apparaît dans le sitemap, les hreflang et les images OG absolues.
 * À remplacer par le domaine définitif.
 */
export const site = {
  name: "Hugo Dimitrijevic",
  shortName: "Hd.",
  role: "UI/UX Designer & Front-End Developer",
  url: "https://portfolio-tfezduayhd.vercel.app",
  email: "hugo@dimitrijevic.fr",
  github: "https://github.com/tfezduayhd",
  linkedin: "https://www.linkedin.com/in/hugo-dimitrijevic",
} as const;
