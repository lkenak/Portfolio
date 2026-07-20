"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { isLanguage, localePath, uiCopy } from "@/lib/i18n";

export default function NotFound() {
  const pathname = usePathname();
  const maybeLang = pathname.split("/")[1];
  const language = isLanguage(maybeLang) ? maybeLang : "fr";
  const copy = uiCopy[language];

  return (
    <section className="max-w-6xl mx-auto px-6 sm:px-8 py-32 text-center">
      <p className="bp-label text-accent mb-6">404</p>
      <h1 className="text-3xl sm:text-4xl font-semibold text-paper mb-4">{copy.notFoundTitle}</h1>
      <p className="text-muted mb-10">{copy.notFoundBody}</p>
      <Link
        href={localePath(language, "/")}
        className="bp-label inline-block px-5 py-3 border border-line text-muted hover:text-paper hover:border-line-strong transition-colors duration-300"
      >
        {copy.notFoundCta}
      </Link>
    </section>
  );
}
