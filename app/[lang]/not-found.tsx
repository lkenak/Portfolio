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
      <p className="text-[11px] font-medium tracking-[0.35em] uppercase text-[rgba(var(--accent),0.6)] mb-6">404</p>
      <h1 className="text-3xl sm:text-4xl font-bold text-white/95 mb-4">{copy.notFoundTitle}</h1>
      <p className="text-white/45 mb-10">{copy.notFoundBody}</p>
      <Link
        href={localePath(language, "/")}
        className="inline-block px-5 py-2.5 rounded-xl border border-white/15 hover:border-white/30 text-neutral-200 text-sm font-medium transition-all duration-300 bg-white/5 backdrop-blur-sm smooth-lift"
      >
        {copy.notFoundCta}
      </Link>
    </section>
  );
}
