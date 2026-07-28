import type { Metadata } from "next";
import Link from "next/link";
import SectionWrapper from "@/components/SectionWrapper";
import ProjectCard from "@/components/ProjectCard";
import LabCard from "@/components/LabCard";
import Parallax from "@/components/Parallax";
import ContactCta from "@/components/ContactCta";
import Reveal from "@/components/Reveal";
import { projects } from "@/data/projects";
import { labItems } from "@/data/lab";
import { Language, languageAlternates, localePath, uiCopy } from "@/lib/i18n";

interface HomePageProps {
  params: Promise<{ lang: Language }>;
}

export async function generateMetadata({ params }: HomePageProps): Promise<Metadata> {
  const { lang } = await params;
  return {
    title: lang === "fr" ? "Portfolio — Designer UI/UX" : "Portfolio — UI/UX Designer",
    description:
      lang === "fr"
        ? "Designer UI/UX & Développeur Front-End. Des expériences digitales intuitives et adaptatives."
        : "UI/UX Designer & Front-End Developer crafting intuitive digital experiences.",
    alternates: { languages: languageAlternates("/") },
  };
}

export default async function HomePage({ params }: HomePageProps) {
  const { lang: language } = await params;
  const copy = uiCopy[language];
  const featuredProjects = projects.slice(0, 2);
  const featuredLab = labItems.slice(0, 2);

  return (
    <>
      {/* ── Hero : plan de titre, parallax au scroll ───────────── */}
      <section className="relative min-h-[88vh] flex items-center border-b border-line">
        <div className="max-w-6xl mx-auto w-full px-6 sm:px-8 py-24">
          <Parallax amount={-30}>
            <p className="bp-label text-accent mb-8 fade-up">{copy.heroRole}</p>

            <h1 className="fade-up-delay">
              <span className="block text-[clamp(2.6rem,7vw,5.6rem)] font-semibold leading-[1.02] tracking-tight text-paper">
                {copy.heroTitle}
              </span>
              <span className="block mt-4 text-[clamp(1.2rem,2.6vw,1.9rem)] font-normal leading-snug text-muted max-w-3xl">
                {copy.heroAccent}
              </span>
            </h1>

            <div className="flex items-center gap-4 mt-12 mb-10 fade-up-delay-2" aria-hidden="true">
              <span className="bp-rule w-24" />
              <span className="font-mono text-[10px] tracking-[0.2em] text-faint">GRDF × CNAM PARIS</span>
              <span className="bp-rule flex-1 max-w-xs" />
            </div>

            <p className="text-sm sm:text-base leading-relaxed text-muted max-w-xl fade-up-delay-2">
              {copy.heroDescription}
            </p>

            <div className="flex gap-4 mt-10 fade-up-delay-3">
              <Link
                href={localePath(language, "/projects")}
                className="bp-label px-5 py-3 border border-accent text-accent hover:bg-accent hover:text-ink transition-colors duration-300"
              >
                {copy.ctaProjects}
              </Link>
              <Link
                href={localePath(language, "/lab")}
                className="bp-label px-5 py-3 border border-line text-muted hover:text-paper hover:border-line-strong transition-colors duration-300"
              >
                {copy.ctaLab}
              </Link>
            </div>
          </Parallax>
        </div>

        {/* Cote verticale décorative */}
        <div className="hidden lg:flex absolute right-8 top-1/2 -translate-y-1/2 flex-col items-center gap-3" aria-hidden="true">
          <span className="w-px h-24 bg-line" />
          <span className="font-mono text-[10px] tracking-[0.25em] text-faint" style={{ writingMode: "vertical-rl" }}>
            88VH
          </span>
          <span className="w-px h-24 bg-line" />
        </div>
      </section>

      {/* ── Projets en avant ───────────────────────────────────── */}
      <SectionWrapper>
        <Reveal>
          {/* flex-wrap : à 390px le titre et le lien se chevauchaient */}
          <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3 mb-10">
            <div>
              <span className="block bp-label text-faint mb-2">01</span>
              <h2 className="text-xl sm:text-2xl font-semibold text-paper/90 tracking-tight">{copy.selectedWork}</h2>
            </div>
            <Link
              href={localePath(language, "/projects")}
              className="bp-label inline-flex items-center min-h-[44px] text-muted hover:text-accent transition-colors duration-300"
            >
              {copy.allProjects}
            </Link>
          </div>
        </Reveal>
        <div className="grid sm:grid-cols-2 gap-5">
          {featuredProjects.map((project, index) => (
            <Reveal key={project.slug} delay={index * 0.1} className="h-full">
              <ProjectCard project={project} language={language} index={index} />
            </Reveal>
          ))}
        </div>
      </SectionWrapper>

      {/* ── Lab en avant ───────────────────────────────────────── */}
      <SectionWrapper>
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3 mb-10">
            <div>
              <span className="block bp-label text-faint mb-2">02</span>
              <h2 className="text-xl sm:text-2xl font-semibold text-paper/90 tracking-tight">Lab</h2>
              <p className="font-mono text-xs text-faint mt-1">{copy.labSubtitle}</p>
            </div>
            <Link
              href={localePath(language, "/lab")}
              className="bp-label inline-flex items-center min-h-[44px] text-muted hover:text-accent transition-colors duration-300"
            >
              {copy.allExperiments}
            </Link>
          </div>
        </Reveal>
        <div className="grid sm:grid-cols-2 gap-5">
          {featuredLab.map((item, index) => (
            <Reveal key={item.slug} delay={index * 0.1} className="h-full">
              <LabCard item={item} language={language} />
            </Reveal>
          ))}
        </div>

        <ContactCta language={language} />
      </SectionWrapper>
    </>
  );
}
