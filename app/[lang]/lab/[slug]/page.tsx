import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import SectionWrapper from "@/components/SectionWrapper";
import Tag from "@/components/Tag";
import LabStage from "@/components/lab/LabStage";
import { labItems } from "@/data/lab";
import { Language, languageAlternates, localePath, uiCopy } from "@/lib/i18n";

interface Props {
  params: Promise<{ lang: Language; slug: string }>;
}

// Slug inconnu → aucune tentative de rendu : 404 globale directement
export const dynamicParams = false;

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
    alternates: { languages: languageAlternates(`/lab/${slug}`) },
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
        className="bp-label inline-flex items-center gap-2 min-h-[44px] text-muted hover:text-accent transition-colors duration-300 mb-6"
      >
        {copy.backToLab}
      </Link>

      <header className="mb-10">
        <div className="flex items-baseline gap-4 mb-4">
          <span className="font-mono text-sm text-accent">Lab</span>
          <span className="bp-rule flex-1" aria-hidden="true" />
          <span className="font-mono text-xs text-faint">{item.year}</span>
        </div>
        <h1 className="text-4xl font-semibold text-paper tracking-tight mb-3">{content.title}</h1>
        <p className="text-muted text-lg max-w-3xl">{content.description}</p>
        <div className="flex flex-wrap gap-2 mt-5">
          {item.tags.map((tag) => (
            <Tag key={tag} label={tag} />
          ))}
        </div>
      </header>

      {/* Composant interactif */}
      <LabStage
        name={item.component}
        labels={{ enter: copy.fullscreenEnter, exit: copy.fullscreenExit }}
      />
    </SectionWrapper>
  );
}
