import { ImageResponse } from "next/og";
import { OgCard, OG_SIZE } from "@/lib/og";
import { Language } from "@/lib/i18n";
import { site } from "@/data/site";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = site.name;

interface Props {
  params: Promise<{ lang: Language }>;
}

export default async function Image({ params }: Props) {
  const { lang } = await params;
  return new ImageResponse(
    (
      <OgCard
        title={lang === "fr" ? "À propos" : "About"}
        subtitle={site.name + " — " + site.role}
        tag={lang === "fr" ? "Parcours & compétences" : "Journey & skills"}
      />
    ),
    size
  );
}
