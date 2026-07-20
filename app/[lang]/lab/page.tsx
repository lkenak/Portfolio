import type { Metadata } from "next";
import SectionWrapper from "@/components/SectionWrapper";
import LabCard from "@/components/LabCard";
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
        <h1 className="text-4xl font-bold text-white mb-3 fade-up">{copy.navLab}</h1>
        <p className="text-neutral-300 text-lg fade-up-delay">
          {copy.labIntro}
        </p>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        {labItems.map((item) => (
          <LabCard key={item.slug} item={item} language={language} />
        ))}
      </div>
    </SectionWrapper>
  );
}
