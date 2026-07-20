"use client";

import { usePathname, useRouter } from "next/navigation";
import { Language, locales } from "@/lib/i18n";

interface LanguageToggleProps {
  current: Language;
}

function persistLanguage(language: Language) {
  document.cookie = `lang=${language};path=/;max-age=31536000;samesite=lax`;
}

export default function LanguageToggle({ current }: LanguageToggleProps) {
  const pathname = usePathname();
  const router = useRouter();

  function switchTo(next: Language) {
    if (next === current) return;
    persistLanguage(next);
    const rest = pathname.replace(/^\/(fr|en)(?=\/|$)/, "");
    router.push(`/${next}${rest}`);
  }

  return (
    <div className="flex items-center rounded-md border border-white/[0.06] bg-white/[0.03] p-0.5">
      {locales.map((option) => (
        <button
          key={option}
          type="button"
          onClick={() => switchTo(option)}
          aria-pressed={current === option}
          className={`px-2 py-1 text-[11px] font-semibold uppercase tracking-wider rounded transition-colors duration-300 ${
            current === option
              ? "bg-white/10 text-white/80"
              : "text-white/25 hover:text-white/50"
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
