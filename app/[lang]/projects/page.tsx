import type { Metadata } from "next";
import SectionWrapper from "@/components/SectionWrapper";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";
import { Language, languageAlternates, uiCopy } from "@/lib/i18n";

interface ProjectsPageProps {
  params: Promise<{ lang: Language }>;
}

export async function generateMetadata({ params }: ProjectsPageProps): Promise<Metadata> {
  const { lang } = await params;
  return {
    title: uiCopy[lang].navProjects,
    description: uiCopy[lang].projectsIntro,
    alternates: { languages: languageAlternates("/projects") },
  };
}

export default async function ProjectsPage({ params }: ProjectsPageProps) {
  const { lang: language } = await params;
  const copy = uiCopy[language];

  return (
    <SectionWrapper>
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-white mb-3 fade-up">{copy.navProjects}</h1>
        <p className="text-neutral-300 text-lg fade-up-delay">{copy.projectsIntro}</p>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} language={language} />
        ))}
      </div>
    </SectionWrapper>
  );
}
