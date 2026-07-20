import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { labItems } from "@/data/lab";
import { locales, localePath } from "@/lib/i18n";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = ["/", "/projects", "/about", "/lab", "/contact"];
  const detailPaths = [
    ...projects.map((p) => `/projects/${p.slug}`),
    ...labItems.map((i) => `/lab/${i.slug}`),
  ];

  return [...staticPaths, ...detailPaths].map((path) => ({
    url: `${site.url}${localePath("fr", path)}`,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.7,
    alternates: {
      languages: Object.fromEntries(locales.map((lang) => [lang, `${site.url}${localePath(lang, path)}`])),
    },
  }));
}
