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
        className="group bp-panel bp-panel-hover bp-corners p-6"
      >
        <span className="bp-corners-b" aria-hidden="true" />
        <span className="block bp-label text-faint mb-2">← {copy.prevProject}</span>
        <span className="text-base font-semibold text-paper/70 group-hover:text-paper transition-colors leading-snug">
          {prev.content[language].title}
        </span>
      </Link>
      <Link
        href={localePath(language, `/projects/${next.slug}`)}
        className="group bp-panel bp-panel-hover bp-corners p-6 sm:text-right"
      >
        <span className="bp-corners-b" aria-hidden="true" />
        <span className="block bp-label text-faint mb-2">{copy.nextProject} →</span>
        <span className="text-base font-semibold text-paper/70 group-hover:text-paper transition-colors leading-snug">
          {next.content[language].title}
        </span>
      </Link>
    </nav>
  );
}
