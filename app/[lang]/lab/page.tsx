import type { Metadata } from "next";
import SectionWrapper from "@/components/SectionWrapper";
import LabCard from "@/components/LabCard";
import Reveal from "@/components/Reveal";
import { labItems } from "@/data/lab";
import { Language, languageAlternates, uiCopy } from "@/lib/i18n";

interface LabPageProps {
  params: Promise<{ lang: Language }>;
}

export async function generateMetadata({ params }: LabPageProps): Promise<Metadata> {
  const { lang } = await params;
  return {
    title: "Lab",
    description: uiCopy[lang].labIntro,
    alternates: { languages: languageAlternates("/lab") },
  };
}

export default async function LabPage({ params }: LabPageProps) {
  const { lang: language } = await params;
  const copy = uiCopy[language];

  return (
    <SectionWrapper>
      <div className="mb-12">
        <span className="block bp-label text-faint mb-3 fade-up">{String(labItems.length).padStart(2, "0")} — Lab</span>
        <h1 className="text-4xl font-semibold text-paper tracking-tight mb-3 fade-up">{copy.navLab}</h1>
        <p className="text-muted text-lg fade-up-delay">{copy.labIntro}</p>
      </div>
      <div className="grid sm:grid-cols-2 gap-5">
        {labItems.map((item, index) => (
          <Reveal key={item.slug} delay={(index % 2) * 0.08}>
            <LabCard item={item} language={language} />
          </Reveal>
        ))}
      </div>
    </SectionWrapper>
  );
}
