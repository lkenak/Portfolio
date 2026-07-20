import { ImageResponse } from "next/og";
import { OgCard, OG_SIZE } from "@/lib/og";
import { Language } from "@/lib/i18n";
import { projects } from "@/data/projects";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Case study";

interface Props {
  params: Promise<{ lang: Language; slug: string }>;
}

export default async function Image({ params }: Props) {
  const { lang, slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  const content = project?.content[lang];

  return new ImageResponse(
    (
      <OgCard
        title={content?.title ?? "Project"}
        subtitle={content?.description}
        tag={lang === "fr" ? "Étude de cas" : "Case study"}
        hue={project?.accentHue}
      />
    ),
    size
  );
}
