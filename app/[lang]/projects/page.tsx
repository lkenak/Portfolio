import type { Metadata } from "next";
import SectionWrapper from "@/components/SectionWrapper";
import ProjectCard from "@/components/ProjectCard";
import Reveal from "@/components/Reveal";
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
        <span className="block bp-label text-faint mb-3 fade-up">{String(projects.length).padStart(2, "0")} — {copy.navProjects}</span>
        <h1 className="text-4xl font-semibold text-paper tracking-tight mb-3 fade-up">{copy.navProjects}</h1>
        <p className="text-muted text-lg fade-up-delay">{copy.projectsIntro}</p>
      </div>
      <div className="grid sm:grid-cols-2 gap-5">
        {projects.map((project, index) => (
          <Reveal key={project.slug} delay={(index % 2) * 0.08}>
            <ProjectCard project={project} language={language} index={index} />
          </Reveal>
        ))}
      </div>
    </SectionWrapper>
  );
}
