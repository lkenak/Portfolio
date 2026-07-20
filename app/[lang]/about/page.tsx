import type { Metadata } from "next";
import SectionWrapper from "@/components/SectionWrapper";
import Timeline from "@/components/about/Timeline";
import SkillGrid from "@/components/about/SkillGrid";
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
        <h1 className="text-4xl font-bold text-white mb-8 fade-up">{copy.aboutTitle}</h1>
        <div className="space-y-5">
          {content.intro.map((paragraph, index) => (
            <p key={index} className={`text-lg leading-relaxed text-white/60 ${index === 0 ? "fade-up-delay" : "fade-up-delay-2"}`}>
              {paragraph}
            </p>
          ))}
        </div>
      </div>

      <div className="mb-20">
        <Reveal>
          <span className="block text-[11px] font-medium tracking-[0.35em] uppercase text-white/40 mb-2">01</span>
          <h2 className="text-xl sm:text-2xl font-semibold text-white/90 tracking-tight mb-10">{copy.aboutTimelineTitle}</h2>
        </Reveal>
        <Timeline entries={content.timeline} />
      </div>

      <div>
        <Reveal>
          <span className="block text-[11px] font-medium tracking-[0.35em] uppercase text-white/40 mb-2">02</span>
          <h2 className="text-xl sm:text-2xl font-semibold text-white/90 tracking-tight mb-10">{copy.aboutSkillsTitle}</h2>
        </Reveal>
        <SkillGrid groups={content.skillGroups} />
      </div>
    </SectionWrapper>
  );
}
