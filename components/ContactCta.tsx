import Link from "next/link";
import { Language, localePath, uiCopy } from "@/lib/i18n";

interface ContactCtaProps {
  language: Language;
}

/** Relance de fin de page : aucune page ne doit se terminer en cul-de-sac. */
export default function ContactCta({ language }: ContactCtaProps) {
  const copy = uiCopy[language];

  return (
    <div className="bp-panel bp-corners mt-20 p-8 sm:p-10">
      <span className="bp-corners-b" aria-hidden="true" />
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-lg">
          <h2 className="text-2xl font-semibold tracking-tight text-paper">{copy.ctaFooterTitle}</h2>
          <p className="mt-3 leading-relaxed text-muted">{copy.ctaFooterBody}</p>
        </div>
        <Link
          href={localePath(language, "/contact")}
          className="bp-label inline-flex shrink-0 items-center border border-accent px-5 py-3 text-accent transition-colors duration-300 hover:bg-accent hover:text-ink"
        >
          {copy.ctaFooterAction}
        </Link>
      </div>
    </div>
  );
}
