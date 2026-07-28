import type { Metadata } from "next";
import SectionWrapper from "@/components/SectionWrapper";
import Timeline from "@/components/about/Timeline";
import SkillGrid from "@/components/about/SkillGrid";
import ContactCta from "@/components/ContactCta";
import Reveal from "@/components/Reveal";
import { aboutContent } from "@/data/about";
import { Language, languageAlternates, uiCopy } from "@/lib/i18n";

interface AboutPageProps {
  params: Promise<{ lang: Language }>;
}

export async function generateMetadata({ params }: AboutPageProps): Promise<Metadata> {
  const { lang } = await params;
  return {
    title: lang === "fr" ? "À propos" : "About",
    description: aboutContent[lang].intro[0],
    alternates: { languages: languageAlternates("/about") },
  };
}

export default async function AboutPage({ params }: AboutPageProps) {
  const { lang: language } = await params;
  const copy = uiCopy[language];
  const content = aboutContent[language];

  return (
    <SectionWrapper>
      <div className="max-w-3xl mb-20">
        <span className="block bp-label text-faint mb-3 fade-up">02 — {copy.aboutTitle}</span>
        <h1 className="text-4xl font-semibold text-paper tracking-tight mb-8 fade-up">{copy.aboutTitle}</h1>
        <div className="space-y-5">
          {content.intro.map((paragraph, index) => (
            <p
              key={index}
              className={`text-lg leading-relaxed text-paper/60 ${index === 0 ? "fade-up-delay" : "fade-up-delay-2"}`}
            >
              {paragraph}
            </p>
          ))}
        </div>
      </div>

      <div className="mb-20">
        <Reveal>
          <div className="flex items-baseline gap-4 mb-10">
            <span className="font-mono text-xs text-accent">01</span>
            <h2 className="text-xl sm:text-2xl font-semibold text-paper/90 tracking-tight">{copy.aboutTimelineTitle}</h2>
            <span className="bp-rule flex-1" aria-hidden="true" />
          </div>
        </Reveal>
        <Timeline entries={content.timeline} />
      </div>

      <div>
        <Reveal>
          <div className="flex items-baseline gap-4 mb-10">
            <span className="font-mono text-xs text-accent">02</span>
            <h2 className="text-xl sm:text-2xl font-semibold text-paper/90 tracking-tight">{copy.aboutSkillsTitle}</h2>
            <span className="bp-rule flex-1" aria-hidden="true" />
          </div>
        </Reveal>
        <SkillGrid groups={content.skillGroups} />
      </div>

      <ContactCta language={language} />
    </SectionWrapper>
  );
}
