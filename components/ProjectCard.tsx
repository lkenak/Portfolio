import Link from "next/link";
import Tag from "./Tag";
import ProjectVisual from "./ProjectVisual";
import { Project } from "@/types";
import { Language, localePath } from "@/lib/i18n";

interface ProjectCardProps {
  project: Project;
  language: Language;
  /** Numéro d'ordre affiché en cartouche (01, 02…). */
  index?: number;
}

export default function ProjectCard({ project, language, index }: ProjectCardProps) {
  const content = project.content[language];

  return (
    <Link
      href={localePath(language, `/projects/${project.slug}`)}
      className="group flex h-full flex-col bp-panel bp-panel-hover bp-corners overflow-hidden"
    >
      <span className="bp-corners-b" aria-hidden="true" />
      <div className="relative h-40 shrink-0 overflow-hidden border-b border-line">
        <ProjectVisual
          slug={project.slug}
          variant={project.visual}
          className="absolute inset-0 h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-4 mb-1.5">
          <span className="bp-label text-faint">
            {index !== undefined ? `${String(index + 1).padStart(2, "0")} /` : "→"} {project.year}
          </span>
        </div>
        <h3 className="text-lg font-semibold text-paper/85 group-hover:text-paper transition-colors leading-snug mb-2">
          {content.title}
        </h3>
        <p className="text-sm text-muted mb-4 leading-relaxed">{content.description}</p>
        {/* mt-auto : les tags se calent en bas, les rangées s'alignent */}
        <div className="mt-auto flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <Tag key={tag} label={tag} />
          ))}
        </div>
      </div>
    </Link>
  );
}
