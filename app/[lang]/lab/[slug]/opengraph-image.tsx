import { ImageResponse } from "next/og";
import { OgCard, OG_SIZE } from "@/lib/og";
import { Language } from "@/lib/i18n";
import { labItems } from "@/data/lab";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Lab experiment";

interface Props {
  params: Promise<{ lang: Language; slug: string }>;
}

export default async function Image({ params }: Props) {
  const { lang, slug } = await params;
  const item = labItems.find((i) => i.slug === slug);
  const content = item?.content[lang];

  return new ImageResponse(
    (
      <OgCard
        title={content?.title ?? "Lab"}
        subtitle={content?.description}
        tag="Lab"
        hue={item?.accentHue}
      />
    ),
    size
  );
}
