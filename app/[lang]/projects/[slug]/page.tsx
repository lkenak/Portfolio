import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import SectionWrapper from "@/components/SectionWrapper";
import Tag from "@/components/Tag";
import Reveal from "@/components/Reveal";
import Parallax from "@/components/Parallax";
import ProjectVisual from "@/components/ProjectVisual";
import MetricStrip from "@/components/MetricStrip";
import ProjectPagination from "@/components/ProjectPagination";
import ContactCta from "@/components/ContactCta";
import { projects } from "@/data/projects";
import { Language, languageAlternates, localePath, uiCopy } from "@/lib/i18n";

interface Props {
  params: Promise<{ lang: Language; slug: string }>;
}

// Slug inconnu → aucune tentative de rendu : 404 globale directement
export const dynamicParams = false;

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  const content = project.content[lang];
  return {
    title: content.title,
    description: content.description,
    alternates: { languages: languageAlternates(`/projects/${slug}`) },
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { lang: language, slug } = await params;
  const copy = uiCopy[language];
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const project = projects[index];
  const content = project.content[language];
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  return (
    <SectionWrapper>
      <div className="mx-auto max-w-5xl">
        <Link
          href={localePath(language, "/projects")}
          className="bp-label inline-flex items-center gap-2 min-h-[44px] text-muted hover:text-accent transition-colors duration-300 mb-6"
        >
          {copy.backToProjects}
        </Link>

        {/* Cartouche d'identification */}
        <header className="mb-8 fade-up">
          {/* « NN / TT » : élément NN d'une collection de TT — la forme
              réservée aux collections, distincte du « NN » des sections. */}
          <div className="flex items-baseline gap-4 mb-4">
            <span className="font-mono text-sm text-accent">
              {String(index + 1).padStart(2, "0")}
              <span className="text-faint"> / {String(projects.length).padStart(2, "0")}</span>
            </span>
            <span className="bp-rule flex-1" aria-hidden="true" />
            <span className="font-mono text-xs text-faint">{project.year}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-semibold text-paper leading-tight tracking-tight mb-5">
            {content.title}
          </h1>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <Tag key={tag} label={tag} />
            ))}
          </div>
        </header>

        {/* Plan du projet, avec parallax */}
        <div className="overflow-hidden border border-line mb-12 fade-up-delay">
          <Parallax amount={26}>
            <ProjectVisual slug={project.slug} variant={project.visual} className="w-full h-64 sm:h-96 scale-110" />
          </Parallax>
        </div>

        <div className="max-w-3xl mb-14 fade-up-delay-2">
          <p className="text-lg leading-relaxed text-paper/70">{content.description}</p>
          <p className="font-mono text-xs text-muted mt-5">
            {copy.role} — <span className="text-paper/70">{content.role}</span>
          </p>
        </div>

        {/* Bandeau de faits marquants */}
        <div className="mb-16">
          <Reveal>
            <h2 className="bp-label text-muted mb-6">{copy.metricsTitle}</h2>
          </Reveal>
          <MetricStrip metrics={content.metrics} />
        </div>

        {/* Sections de l'étude de cas */}
        <div className="max-w-3xl space-y-16">
          {content.sections.map((section, sectionIndex) => (
            <Reveal key={section.id}>
              <section>
                <div className="flex items-baseline gap-4 mb-4">
                  <span className="font-mono text-xs text-accent">{String(sectionIndex + 1).padStart(2, "0")}</span>
                  <span className="bp-rule flex-1 max-w-16" aria-hidden="true" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-semibold text-paper mb-5 tracking-tight">{section.heading}</h2>
                <p className="text-paper/60 text-lg leading-relaxed">{section.body}</p>
                {section.bullets && (
                  <ul className="mt-5 space-y-2.5">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3 text-muted">
                        <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 bg-accent shrink-0" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            </Reveal>
          ))}
        </div>

        {(project.liveUrl || project.githubUrl) && (
          <div className="max-w-3xl flex gap-4 mt-14">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bp-label px-5 py-3 border border-accent text-accent hover:bg-accent hover:text-ink transition-colors duration-300"
              >
                {copy.liveDemo}
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bp-label px-5 py-3 border border-line text-muted hover:text-paper hover:border-line-strong transition-colors duration-300"
              >
                GitHub
              </a>
            )}
          </div>
        )}

        <ProjectPagination prev={prev} next={next} language={language} />
        <ContactCta language={language} />
      </div>
    </SectionWrapper>
  );
}
