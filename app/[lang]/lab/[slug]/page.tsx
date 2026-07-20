import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import SectionWrapper from "@/components/SectionWrapper";
import Tag from "@/components/Tag";
import LabComponentRenderer from "@/components/lab/LabComponentRenderer";
import { labItems } from "@/data/lab";
import { Language, localePath, uiCopy } from "@/lib/i18n";

interface Props {
  params: Promise<{ lang: Language; slug: string }>;
}

export async function generateStaticParams() {
  return labItems.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  const item = labItems.find((i) => i.slug === slug);
  if (!item) return {};
  const content = item.content[lang];
  return {
    title: content.title,
    description: content.description,
  };
}

export default async function LabDetailPage({ params }: Props) {
  const { lang: language, slug } = await params;
  const copy = uiCopy[language];
  const item = labItems.find((i) => i.slug === slug);
  if (!item) notFound();
  const content = item.content[language];

  return (
    <SectionWrapper>
      <Link
        href={localePath(language, "/lab")}
        className="inline-flex items-center gap-2 text-sm text-neutral-400 hover:text-white transition-colors duration-300 mb-10"
      >
        {copy.backToLab}
      </Link>

      <header className="mb-10">
        <div className="flex flex-wrap gap-2 mb-4">
          {item.tags.map((tag) => (
            <Tag key={tag} label={tag} />
          ))}
        </div>
        <h1 className="text-4xl font-bold text-white mb-3">{content.title}</h1>
        <p className="text-neutral-300 text-lg">{content.description}</p>
        <span className="text-sm text-neutral-500 mt-4 block">{copy.year}: {item.year}</span>
      </header>

      {/* Composant interactif */}
      <div className="rounded-2xl glass-panel p-6 sm:p-8">
        <LabComponentRenderer name={item.component} />
      </div>
    </SectionWrapper>
  );
}
