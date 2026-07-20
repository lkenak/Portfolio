import Link from "next/link";
import { Language, localePath, uiCopy } from "@/lib/i18n";
import { Project } from "@/types";

interface ProjectPaginationProps {
  prev: Project;
  next: Project;
  language: Language;
}

/** Navigation projet précédent / suivant en pied d'étude de cas (bouclante). */
export default function ProjectPagination({ prev, next, language }: ProjectPaginationProps) {
  const copy = uiCopy[language];

  return (
    <nav className="grid sm:grid-cols-2 gap-5 mt-20" aria-label={`${copy.prevProject} / ${copy.nextProject}`}>
      <Link
        href={localePath(language, `/projects/${prev.slug}`)}
        className="group rounded-2xl glass-panel p-6 smooth-lift hover:border-white/15"
      >
        <span className="block text-[11px] font-medium tracking-[0.3em] uppercase text-white/30 mb-2">
          ← {copy.prevProject}
        </span>
        <span className="text-base font-semibold text-white/70 group-hover:text-white/95 transition-colors leading-snug">
          {prev.content[language].title}
        </span>
      </Link>
      <Link
        href={localePath(language, `/projects/${next.slug}`)}
        className="group rounded-2xl glass-panel p-6 smooth-lift hover:border-white/15 sm:text-right"
      >
        <span className="block text-[11px] font-medium tracking-[0.3em] uppercase text-white/30 mb-2">
          {copy.nextProject} →
        </span>
        <span className="text-base font-semibold text-white/70 group-hover:text-white/95 transition-colors leading-snug">
          {next.content[language].title}
        </span>
      </Link>
    </nav>
  );
}
