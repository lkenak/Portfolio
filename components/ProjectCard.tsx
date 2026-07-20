import Link from "next/link";
import Tag from "./Tag";
import SpotlightCard from "./SpotlightCard";
import ProjectVisual from "./ProjectVisual";
import { Project } from "@/types";
import { Language, localePath } from "@/lib/i18n";

interface ProjectCardProps {
  project: Project;
  language: Language;
}

export default function ProjectCard({ project, language }: ProjectCardProps) {
  const content = project.content[language];

  return (
    <SpotlightCard>
      <Link
        href={localePath(language, `/projects/${project.slug}`)}
        className="group block rounded-2xl glass-panel overflow-hidden smooth-lift hover:border-white/15"
      >
        <div className="relative h-40 overflow-hidden border-b border-white/[0.06]">
          <ProjectVisual
            slug={project.slug}
            variant={project.visual}
            hue={project.accentHue}
            className="absolute inset-0 h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        </div>
        <div className="p-6">
          <div className="flex items-start justify-between gap-4 mb-3">
            <h3 className="text-base font-semibold text-white/75 group-hover:text-white/95 transition-colors leading-snug">
              {content.title}
            </h3>
            <span className="text-[11px] text-white/20 shrink-0 mt-1 tracking-wider">{project.year}</span>
          </div>
          <p className="text-sm text-white/30 mb-4 leading-relaxed">{content.description}</p>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <Tag key={tag} label={tag} />
            ))}
          </div>
        </div>
      </Link>
    </SpotlightCard>
  );
}
