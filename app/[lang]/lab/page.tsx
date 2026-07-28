import type { Metadata } from "next";
import SectionWrapper from "@/components/SectionWrapper";
import PageHeader from "@/components/PageHeader";
import LabCard from "@/components/LabCard";
import ContactCta from "@/components/ContactCta";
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
      <PageHeader
        index={3}
        title={copy.navLab}
        intro={copy.labIntro}
        count={{ value: labItems.length, unit: copy.experimentCount }}
      />
      <div className="grid sm:grid-cols-2 gap-5">
        {labItems.map((item, index) => (
          <Reveal key={item.slug} delay={(index % 2) * 0.08} className="h-full">
            <LabCard item={item} language={language} />
          </Reveal>
        ))}
      </div>
      <ContactCta language={language} />
    </SectionWrapper>
  );
}
