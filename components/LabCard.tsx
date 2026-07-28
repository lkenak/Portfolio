import Link from "next/link";
import Tag from "./Tag";
import { LabItem } from "@/types";
import { Language, localePath } from "@/lib/i18n";

interface LabCardProps {
  item: LabItem;
  language: Language;
}

export default function LabCard({ item, language }: LabCardProps) {
  const content = item.content[language];

  return (
    <Link
      href={localePath(language, `/lab/${item.slug}`)}
      className="group flex h-full flex-col bp-panel bp-panel-hover bp-corners p-6"
    >
      <span className="bp-corners-b" aria-hidden="true" />
      <div className="flex items-start justify-between gap-4 mb-1.5">
        <span className="bp-label text-faint">▶ {item.year}</span>
      </div>
      <h3 className="text-lg font-semibold text-paper/85 group-hover:text-paper transition-colors leading-snug mb-2">
        {content.title}
      </h3>
      <p className="text-sm text-muted mb-4 leading-relaxed">{content.description}</p>
      {/* mt-auto : les tags se calent en bas, les rangées s'alignent */}
      <div className="mt-auto flex flex-wrap gap-2">
        {item.tags.map((tag) => (
          <Tag key={tag} label={tag} />
        ))}
      </div>
    </Link>
  );
}
