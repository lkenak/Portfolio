import type { Metadata } from "next";
import SectionWrapper from "@/components/SectionWrapper";
import PageHeader from "@/components/PageHeader";
import ProjectCard from "@/components/ProjectCard";
import ContactCta from "@/components/ContactCta";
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
      <PageHeader
        index={1}
        title={copy.navProjects}
        intro={copy.projectsIntro}
        count={{ value: projects.length, unit: copy.projectCount }}
      />
      <div className="grid sm:grid-cols-2 gap-5">
        {projects.map((project, index) => (
          <Reveal key={project.slug} delay={(index % 2) * 0.08} className="h-full">
            <ProjectCard project={project} language={language} index={index} />
          </Reveal>
        ))}
      </div>
      <ContactCta language={language} />
    </SectionWrapper>
  );
}
