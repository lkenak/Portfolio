import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import SectionWrapper from "@/components/SectionWrapper";
import Tag from "@/components/Tag";
import Reveal from "@/components/Reveal";
import ProjectVisual from "@/components/ProjectVisual";
import MetricStrip from "@/components/MetricStrip";
import ProjectPagination from "@/components/ProjectPagination";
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
          className="inline-flex items-center gap-2 text-sm text-neutral-400 hover:text-white transition-colors duration-300 mb-10"
        >
          {copy.backToProjects}
        </Link>

        {/* Hero visuel généré */}
        <div className="relative rounded-3xl overflow-hidden border border-white/[0.08] mb-12 fade-up">
          <ProjectVisual
            slug={project.slug}
            variant={project.visual}
            hue={project.accentHue}
            className="w-full h-56 sm:h-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f]/85 via-transparent to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10">
            <div className="flex flex-wrap gap-2 mb-4">
              {project.tags.map((tag) => (
                <Tag key={tag} label={tag} />
              ))}
            </div>
            <h1 className="text-3xl sm:text-5xl font-bold text-white leading-tight text-glow">{content.title}</h1>
          </div>
        </div>

        <header className="max-w-3xl mb-10 fade-up-delay">
          <p className="text-neutral-300 text-lg leading-relaxed">{content.description}</p>
          <p className="text-sm text-white/40 mt-4">
            {copy.role} : <span className="text-white/70">{content.role}</span>
            <span className="mx-3 text-white/20">•</span>
            {copy.year} : <span className="text-white/70">{project.year}</span>
          </p>
        </header>

        {/* Bandeau de faits marquants */}
        <div className="mb-16">
          <Reveal>
            <h2 className="text-sm font-semibold uppercase tracking-widest text-white/50 mb-6">{copy.metricsTitle}</h2>
          </Reveal>
          <MetricStrip metrics={content.metrics} hue={project.accentHue} />
        </div>

        {/* Sections de l'étude de cas */}
        <div className="max-w-3xl space-y-16">
          {content.sections.map((section, sectionIndex) => (
            <Reveal key={section.id}>
              <section>
                <span className="block text-[11px] font-medium tracking-[0.35em] uppercase text-white/30 mb-3">
                  {String(sectionIndex + 1).padStart(2, "0")}
                </span>
                <h2 className="text-3xl sm:text-4xl font-semibold text-white mb-5">{section.heading}</h2>
                <p className="text-neutral-300 text-lg leading-relaxed">{section.body}</p>
                {section.bullets && (
                  <ul className="mt-5 space-y-2.5">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3 text-neutral-400">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 rounded-full shrink-0"
                          style={{ backgroundColor: `hsla(${project.accentHue}, 85%, 70%, 0.8)` }}
                        />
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
                className="px-5 py-2.5 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white text-sm font-medium transition-all duration-300 smooth-lift"
              >
                {copy.liveDemo}
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-xl border border-white/15 hover:border-white/30 text-neutral-200 text-sm font-medium transition-all duration-300 bg-white/5 backdrop-blur-sm smooth-lift"
              >
                GitHub
              </a>
            )}
          </div>
        )}

        <ProjectPagination prev={prev} next={next} language={language} />
      </div>
    </SectionWrapper>
  );
}
