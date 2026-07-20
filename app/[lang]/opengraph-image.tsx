import { ImageResponse } from "next/og";
import { OgCard, OG_SIZE } from "@/lib/og";
import { Language } from "@/lib/i18n";
import { site } from "@/data/site";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = `${site.name} — ${site.role}`;

interface Props {
  params: Promise<{ lang: Language }>;
}

export default async function Image({ params }: Props) {
  const { lang } = await params;
  return new ImageResponse(
    (
      <OgCard
        title={site.name}
        subtitle={
          lang === "fr"
            ? "Designer UI/UX & Développeur Front-End — expériences digitales adaptatives."
            : "UI/UX Designer & Front-End Developer — adaptive digital experiences."
        }
        tag="Portfolio"
      />
    ),
    size
  );
}
